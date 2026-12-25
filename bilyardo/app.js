{let i=r=>r&&r.nodeType===3?r.parentElement:r,t=r=>!!i(r)?.closest?.("input,textarea"),e=r=>!!i(r)?.closest?.("a,button,label,select,summary,[role=button],[onclick]"),n=document.createElement("style");n.textContent="*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}",document.head.append(n);for(let r of["selectstart","contextmenu","dragstart"])document.addEventListener(r,a=>{t(a.target)||a.preventDefault()},!0);document.addEventListener("selectionchange",()=>{let r=getSelection();r&&!r.isCollapsed&&!t(document.activeElement)&&!t(r.anchorNode)&&r.removeAllRanges()});let s=0;document.addEventListener("touchend",r=>{let a=r.timeStamp-s;s=r.timeStamp,a<400&&r.cancelable&&!t(r.target)&&!e(r.target)&&getComputedStyle(i(r.target)).cursor!=="pointer"&&r.preventDefault()},{passive:!1})}var bm=0,pf=1,Sm=2;var Dd=1,wm=2,Gi=3,os=0,zn=1,dn=2,rs=0,Rr=1,Jo=2,mf=3,gf=4,Tm=5,Ls=100,Em=101,Am=102,Rm=103,Cm=104,Im=200,Pm=201,Lm=202,Dm=203,Wc=204,Xc=205,Um=206,Nm=207,zm=208,Fm=209,Om=210,Bm=211,km=212,Vm=213,Hm=214,qc=0,$c=1,Yc=2,Lr=3,Zc=4,Jc=5,Kc=6,jc=7,Ud=0,Gm=1,Wm=2,Ai=0,Xm=1,qm=2,$m=3,Ym=4,Zm=5,Jm=6,Km=7,xf="attached",jm="detached",Nd=300,Dr=301,Ur=302,Sa=303,Qc=304,Tl=306,$n=1e3,Ns=1001,th=1002,qn=1003,Qm=1004;var go=1005;var Un=1006,ac=1007;var zs=1008;var qi=1009,zd=1010,Fd=1011,wa=1012,pu=1013,$i=1014,Xn=1015,Xs=1016,mu=1017,gu=1018,Nr=1020,Od=35902,Bd=1021,kd=1022,Nn=1023,Vd=1024,Hd=1025,Cr=1026,zr=1027,xu=1028,vu=1029,Gd=1030,_u=1031;var yu=1033,Xo=33776,qo=33777,$o=33778,Yo=33779,eh=35840,nh=35841,ih=35842,sh=35843,rh=36196,ah=37492,oh=37496,lh=37808,ch=37809,hh=37810,uh=37811,fh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,vh=37818,_h=37819,yh=37820,Mh=37821,Zo=36492,bh=36494,Sh=36495,Wd=36283,wh=36284,Th=36285,Eh=36286;var Ko=2300,Ah=2301,oc=2302,vf=2400,_f=2401,yf=2402;var t0=3200,e0=3201;var Xd=0,n0=1,Ei="",an="srgb",Ii="srgb-linear",El="linear",Ie="srgb";var ur=7680;var Mf=519,i0=512,s0=513,r0=514,qd=515,a0=516,o0=517,l0=518,c0=519,bf=35044;var Sf="300 es",Wi=2e3,jo=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,Rh=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function fn(i,t,e){return Math.max(t,Math.min(e,i))}function h0(i,t){return(i%t+t)%t}function cc(i,t,e){return(1-e)*i+e*t}function ca(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],M=s[4],y=s[7],b=s[2],E=s[5],C=s[8];return r[0]=a*x+o*_+l*b,r[3]=a*m+o*M+l*E,r[6]=a*p+o*y+l*C,r[1]=c*x+h*_+u*b,r[4]=c*m+h*M+u*E,r[7]=c*p+h*y+u*C,r[2]=d*x+f*_+g*b,r[5]=d*m+f*M+g*E,r[8]=d*p+f*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(hc.makeScale(t,e)),this}rotate(t){return this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new ie;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function u0(){let i=Qo("canvas");return i.style.display="block",i}var wf={};function va(i){i in wf||(wf[i]=!0,console.warn(i))}function f0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function d0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function p0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _e={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?El:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tf=[.64,.33,.3,.6,.15,.06],Ef=[.2126,.7152,.0722],Af=[.3127,.329],Rf=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[Ii]:{primaries:Tf,whitePoint:Af,transfer:El,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:Ef,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Tf,whitePoint:Af,transfer:Ie,toXYZ:Rf,fromXYZ:Cf,luminanceCoefficients:Ef,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var fr,Ch=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fr===void 0&&(fr=Qo("canvas")),fr.width=t.width,fr.height=t.height;let n=fr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,tl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,pn=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ns,s=Ns,r=Un,a=zs,o=Nn,l=qi,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=qs(),this.name="",this.source=new tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case th:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case th:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Nd;pn.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,b=(p+1)/2,E=(h+d)/4,C=(u+x)/4,L=(g+m)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=C/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=L/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=C/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ih=class extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new tl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},el=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ph=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let b=Math.sqrt(M),E=Math.atan2(b,p*_);m=Math.sin(m*E)/b,o=Math.sin(o*E)/b}let y=o*_;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new F,If=new Yn,Ri=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ha),vo.subVectors(this.max,ha),dr.subVectors(t.a,ha),pr.subVectors(t.b,ha),mr.subVectors(t.c,ha),Qi.subVectors(pr,dr),ts.subVectors(mr,pr),Ts.subVectors(dr,mr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!dc(e,dr,pr,mr,vo)||(e=[1,0,0,0,1,0,0,0,1],!dc(e,dr,pr,mr,vo))?!1:(_o.crossVectors(Qi,ts),e=[_o.x,_o.y,_o.z],dc(e,dr,pr,mr,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Oi=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,xo=new Ri,dr=new F,pr=new F,mr=new F,Qi=new F,ts=new F,Ts=new F,ha=new F,vo=new F,_o=new F,Es=new F;function dc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var x0=new Ri,ua=new F,pc=new F,xn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):x0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(pc)),this.expandByPoint(ua.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new F,mc=new F,yo=new F,es=new F,gc=new F,Mo=new F,xc=new F,Fr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mc.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),es.copy(this.origin).sub(mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yo),o=es.dot(this.direction),l=-es.dot(yo),c=es.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mc).addScaledVector(yo,d),f}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){gc.subVectors(e,t),Mo.subVectors(n,t),xc.crossVectors(gc,Mo);let a=this.direction.dot(xc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;es.subVectors(this.origin,t);let l=o*this.direction.dot(Mo.crossVectors(es,Mo));if(l<0)return null;let c=o*this.direction.dot(gc.cross(es));if(c<0||l+c>a)return null;let h=-o*es.dot(xc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,_0)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ns.crossVectors(n,Gn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ns.crossVectors(n,Gn)),ns.normalize(),bo.crossVectors(Gn,ns),s[0]=ns.x,s[4]=bo.x,s[8]=Gn.x,s[1]=ns.y,s[5]=bo.y,s[9]=Gn.y,s[2]=ns.z,s[6]=bo.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],M=n[7],y=n[11],b=n[15],E=s[0],C=s[4],L=s[8],S=s[12],v=s[1],I=s[5],W=s[9],N=s[13],q=s[2],z=s[6],D=s[10],k=s[14],O=s[3],nt=s[7],K=s[11],lt=s[15];return r[0]=a*E+o*v+l*q+c*O,r[4]=a*C+o*I+l*z+c*nt,r[8]=a*L+o*W+l*D+c*K,r[12]=a*S+o*N+l*k+c*lt,r[1]=h*E+u*v+d*q+f*O,r[5]=h*C+u*I+d*z+f*nt,r[9]=h*L+u*W+d*D+f*K,r[13]=h*S+u*N+d*k+f*lt,r[2]=g*E+x*v+m*q+p*O,r[6]=g*C+x*I+m*z+p*nt,r[10]=g*L+x*W+m*D+p*K,r[14]=g*S+x*N+m*k+p*lt,r[3]=_*E+M*v+y*q+b*O,r[7]=_*C+M*I+y*z+b*nt,r[11]=_*L+M*W+y*D+b*K,r[15]=_*S+M*N+y*k+b*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,y=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,b=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,E=e*_+n*M+s*y+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=_*C,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*C,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*C,t[4]=M*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*C,t[8]=y*C,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*C,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=b*C,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*C,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*C,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,_=l*c,M=l*h,y=l*u,b=n.x,E=n.y,C=n.z;return s[0]=(1-(x+p))*b,s[1]=(f+y)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+M)*C,s[9]=(m-_)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),o=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);let c=1/r,h=1/a,u=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===Wi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,g,x;if(o===Wi)g=(a+r)*u,x=-2*u;else if(o===jo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gr=new F,di=new Qt,v0=new F(0,0,0),_0=new F(1,1,1),ns=new F,bo=new F,Gn=new F,Pf=new Qt,Lf=new Yn,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Df=new F,xr=new Yn,ki=new Qt,So=new F,fa=new F,M0=new F,b0=new Yn,Uf=new F(1,0,0),Nf=new F(0,1,0),zf=new F(0,0,1),Ff={type:"added"},S0={type:"removed"},vr={type:"childadded",child:null},vc={type:"childremoved",child:null},Fn=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Zn,n=new Yn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new ie}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(zf,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(fa,So,this.up):ki.lookAt(So,fa,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(ki),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ff),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ff),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new F(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new F,Vi=new F,_c=new F,Hi=new F,_r=new F,yr=new F,Of=new F,yc=new F,Mc=new F,bc=new F,Sc=new ue,wc=new ue,Tc=new ue,Ds=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Vi.subVectors(n,e),_c.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(Vi),l=pi.dot(_c),c=Vi.dot(Vi),h=Vi.dot(_c),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(wc,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Vi.subVectors(t,e),pi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_r.subVectors(s,n),yr.subVectors(r,n),yc.subVectors(t,n);let l=_r.dot(yc),c=yr.dot(yc);if(l<=0&&c<=0)return e.copy(n);Mc.subVectors(t,s);let h=_r.dot(Mc),u=yr.dot(Mc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(_r,a);bc.subVectors(t,r);let f=_r.dot(bc),g=yr.dot(bc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(yr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Of.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Of,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(_r,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=h0(t,1),e=fn(e,0,1),n=fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ec(a,r,t+1/3),this.g=Ec(a,r,t),this.b=Ec(a,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return _e.fromWorkingColorSpace(Mn.copy(this),t),Math.round(fn(Mn.r*255,0,255))*65536+Math.round(fn(Mn.g*255,0,255))*256+Math.round(fn(Mn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=an){_e.fromWorkingColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(wo);let n=cc(is.h,wo.h,e),s=cc(is.s,wo.s,e),r=cc(is.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new $t;$t.NAMES=Yd;var w0=0,cs=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=qs(),this.name="",this.blending=Rr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Xc&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qn=class extends cs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new F,To=new Mt,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bf,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ca(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ca(e,this.array)),e}setX(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ca(e,this.array)),e}setY(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ca(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ca(e,this.array)),e}setW(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array),s=Dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array),s=Dn(s,this.array),r=Dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bf&&(t.usage=this.usage),t}};var nl=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var il=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},T0=0,jn=new Qt,Ac=new Fn,Mr=new F,Wn=new Ri,da=new Ri,un=new F,Ge=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?il:nl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Wn.min,da.min),Wn.expandByPoint(un),un.addVectors(Wn.max,da.max),Wn.expandByPoint(un)):(Wn.expandByPoint(da.min),Wn.expandByPoint(da.max))}Wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),un.add(Mr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;let c=new F,h=new F,u=new F,d=new Mt,f=new Mt,g=new Mt,x=new F,m=new F;function p(L,S,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[L].add(x),o[S].add(x),o[v].add(x),l[L].add(m),l[S].add(m),l[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,S=_.length;L<S;++L){let v=_[L],I=v.start,W=v.count;for(let N=I,q=I+W;N<q;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new F,y=new F,b=new F,E=new F;function C(L){b.fromBufferAttribute(s,L),E.copy(b);let S=o[L];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(E,S);let I=y.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,I)}for(let L=0,S=_.length;L<S;++L){let v=_[L],I=v.start,W=v.count;for(let N=I,q=I+W;N<q;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bf=new Qt,As=new Fr,Eo=new xn,kf=new F,Ao=new F,Ro=new F,Co=new F,Rc=new F,Io=new F,Vf=new F,Po=new F,se=class extends Fn{constructor(t=new Ge,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Rc.fromBufferAttribute(u,t),a?Io.addScaledVector(Rc,h):Io.addScaledVector(Rc.sub(e),h))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Eo.containsPoint(As.origin)===!1&&(As.intersectSphere(Eo,kf)===null||As.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(Bf.copy(r).invert(),As.copy(t.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=M;y<b;y+=3){let E=o.getX(y),C=o.getX(y+1),L=o.getX(y+2);s=Lo(this,p,t,n,c,h,u,E,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Lo(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=M;y<b;y+=3){let E=y,C=y+1,L=y+2;s=Lo(this,p,t,n,c,h,u,E,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,M=m+1,y=m+2;s=Lo(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function E0(i,t,e,n,s,r,a,o){let l;if(t.side===zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;Po.copy(o),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Lo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ao),i.getVertexPosition(l,Ro),i.getVertexPosition(c,Co);let h=E0(i,t,e,n,Ao,Ro,Co,Vf);if(h){let u=new F;Ds.getBarycoord(Vf,Ao,Ro,Co,u),s&&(h.uv=Ds.getInterpolatedAttribute(s,o,l,c,u,new Mt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,o,l,c,u,new Mt)),a&&(h.normal=Ds.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ds.getNormal(Ao,Ro,Co,d.normal),h.face=d,h.barycoord=u}return h}var hs=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(x,m,p,_,M,y,b,E,C,L,S){let v=y/C,I=b/L,W=y/2,N=b/2,q=E/2,z=C+1,D=L+1,k=0,O=0,nt=new F;for(let K=0;K<D;K++){let lt=K*I-N;for(let ht=0;ht<z;ht++){let Rt=ht*v-W;nt[x]=Rt*_,nt[m]=lt*M,nt[p]=q,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(ht/C),u.push(1-K/L),k+=1}}for(let K=0;K<L;K++)for(let lt=0;lt<C;lt++){let ht=d+lt+z*K,Rt=d+lt+z*(K+1),tt=d+(lt+1)+z*(K+1),dt=d+(lt+1)+z*K;l.push(ht,Rt,dt),l.push(Rt,tt,dt),O+=6}o.addGroup(f,O,S),f+=O,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Or(i[e]);for(let s in n)t[s]=n[s]}return t}function A0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var R0={clone:Or,merge:En},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends cs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=A0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sl=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new F,Hf=new Mt,Gf=new Mt,bn=class extends sl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rh*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Gf),e.subVectors(Gf,Hf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,Sr=1,Lh=class extends Fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(br,Sr,t,e);s.layers=this.layers,this.add(s);let r=new bn(br,Sr,t,e);r.layers=this.layers,this.add(r);let a=new bn(br,Sr,t,e);a.layers=this.layers,this.add(a);let o=new bn(br,Sr,t,e);o.layers=this.layers,this.add(o);let l=new bn(br,Sr,t,e);l.layers=this.layers,this.add(l);let c=new bn(br,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},rl=class extends pn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Dr,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dh=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:rs});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===zs&&(e.minFilter=Un),new Lh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Cc=new F,P0=new F,L0=new ie,mi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new xn,Do=new F,Ea=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],_=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+h,m+g,y+_).normalize(),n[3].setComponents(l-a,d-h,m-g,y-_).normalize(),n[4].setComponents(l-o,d-u,m-x,y-M).normalize(),e===Wi)n[5].setComponents(l+o,d+u,m+x,y+M).normalize();else if(e===jo)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function D0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ci=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let M=0;M<c;M++){let y=M*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let M=_+c*p,y=_+c*(p+1),b=_+1+c*(p+1),E=_+1+c*p;f.push(M,y,E),f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,tv=`#define NORMAL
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
}`,ev=`#define PHONG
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
}`,nv=`#define PHONG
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,av=`#define TOON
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
}`,ov=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:U0,alphahash_pars_fragment:N0,alphamap_fragment:z0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:k0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:$0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:j0,color_fragment:Q0,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:vg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:bg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ug,lights_fragment_end:Ng,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:$g,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:jg,normal_pars_fragment:Qg,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ex,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Ix,uv_vertex:Px,worldpos_vertex:Lx,background_vert:Dx,background_frag:Ux,backgroundCube_vert:Nx,backgroundCube_frag:zx,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:kx,distanceRGBA_vert:Vx,distanceRGBA_frag:Hx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:$x,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:tv,meshphong_vert:ev,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:av,points_vert:ov,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:uv,sprite_frag:fv},Lt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ti={basic:{uniforms:En([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:En([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:En([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:En([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:En([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:En([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:En([Lt.points,Lt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:En([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:En([Lt.common,Lt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:En([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:En([Lt.sprite,Lt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:En([Lt.common,Lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:En([Lt.lights,Lt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ti.physical={uniforms:En([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Uo={r:0,b:0,g:0},Cs=new Zn,dv=new Qt;function pv(i,t,e,n,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function x(_){let M=!1,y=g(_);y===null?p(o,l):y&&y.isColor&&(p(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===Tl)?(h===void 0&&(h=new se(new hs(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Or(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(M.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(Cs)),h.material.toneMapped=_e.getTransfer(y.colorSpace)!==Ie,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new se(new Ci(2,2),new Jn({name:"BackgroundMaterial",uniforms:Or(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_e.getTransfer(y.colorSpace)!==Ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Uo,Zd(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:m}}function mv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,I,W,N,q){let z=!1,D=u(N,W,I);r!==D&&(r=D,c(r.object)),z=f(v,N,W,q),z&&g(v,N,W,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(v,I,W,N),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,I,W){let N=W.wireframe===!0,q=n[v.id];q===void 0&&(q={},n[v.id]=q);let z=q[I.id];z===void 0&&(z={},q[I.id]=z);let D=z[N];return D===void 0&&(D=d(l()),z[N]=D),D}function d(v){let I=[],W=[],N=[];for(let q=0;q<e;q++)I[q]=0,W[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,I,W,N){let q=r.attributes,z=I.attributes,D=0,k=W.getAttributes();for(let O in k)if(k[O].location>=0){let K=q[O],lt=z[O];if(lt===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),K===void 0||K.attribute!==lt||lt&&K.data!==lt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(v,I,W,N){let q={},z=I.attributes,D=0,k=W.getAttributes();for(let O in k)if(k[O].location>=0){let K=z[O];K===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let lt={};lt.attribute=K,K&&K.data&&(lt.data=K.data),q[O]=lt,D++}r.attributes=q,r.attributesNum=D,r.index=N}function x(){let v=r.newAttributes;for(let I=0,W=v.length;I<W;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let W=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;W[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),q[v]!==I&&(i.vertexAttribDivisor(v,I),q[v]=I)}function _(){let v=r.newAttributes,I=r.enabledAttributes;for(let W=0,N=I.length;W<N;W++)I[W]!==v[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function M(v,I,W,N,q,z,D){D===!0?i.vertexAttribIPointer(v,I,W,q,z):i.vertexAttribPointer(v,I,W,N,q,z)}function y(v,I,W,N){x();let q=N.attributes,z=W.getAttributes(),D=I.defaultAttributeValues;for(let k in z){let O=z[k];if(O.location>=0){let nt=q[k];if(nt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),nt!==void 0){let K=nt.normalized,lt=nt.itemSize,ht=t.get(nt);if(ht===void 0)continue;let Rt=ht.buffer,tt=ht.type,dt=ht.bytesPerElement,Tt=tt===i.INT||tt===i.UNSIGNED_INT||nt.gpuType===pu;if(nt.isInterleavedBufferAttribute){let it=nt.data,Ct=it.stride,V=nt.offset;if(it.isInstancedInterleavedBuffer){for(let U=0;U<O.locationSize;U++)p(O.location+U,it.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let U=0;U<O.locationSize;U++)m(O.location+U);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let U=0;U<O.locationSize;U++)M(O.location+U,lt/O.locationSize,tt,K,Ct*dt,(V+lt/O.locationSize*U)*dt,Tt)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)p(O.location+it,nt.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<O.locationSize;it++)m(O.location+it);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let it=0;it<O.locationSize;it++)M(O.location+it,lt/O.locationSize,tt,K,lt*dt,lt/O.locationSize*it*dt,Tt)}}else if(D!==void 0){let K=D[k];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(O.location,K);break;case 3:i.vertexAttrib3fv(O.location,K);break;case 4:i.vertexAttrib4fv(O.location,K);break;default:i.vertexAttrib1fv(O.location,K)}}}}_()}function b(){L();for(let v in n){let I=n[v];for(let W in I){let N=I[W];for(let q in N)h(N[q].object),delete N[q];delete I[W]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let W in I){let N=I[W];for(let q in N)h(N[q].object),delete N[q];delete I[W]}delete n[v.id]}function C(v){for(let I in n){let W=n[I];if(W[v.id]===void 0)continue;let N=W[v.id];for(let q in N)h(N[q].object),delete N[q];delete W[v.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function gv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===Xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Xn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:b,maxSamples:E}}function vv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,y=p.clippingState||null;l.value=y,y=h(g,d,M,f);for(let b=0;b!==M;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function _v(i){let t=new WeakMap;function e(a,o){return o===Sa?a.mapping=Dr:o===Qc&&(a.mapping=Ur),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sa||o===Qc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Dh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Aa=class extends sl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Er=4,Wf=[.125,.215,.35,.446,.526,.582],Us=20,Ic=new Aa,Xf=new $t,Pc=null,Lc=0,Dc=0,Uc=!1,Ps=(1+Math.sqrt(5))/2,wr=1/Ps,qf=[new F(-Ps,wr,0),new F(Ps,wr,0),new F(-wr,0,Ps),new F(wr,0,Ps),new F(0,Ps,-wr),new F(0,Ps,wr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pc,Lc,Dc),this._renderer.xr.enabled=Uc,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dr||t.mapping===Ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Xs,format:Nn,colorSpace:Ii,depthBuffer:!1},s=$f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=Mv(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Ic)}_sceneToCubeUV(t,e,n,s){let o=new bn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xf),h.toneMapping=Ai,h.autoClear=!1;let f=new Qn({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),g=new se(new hs,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Xf),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;No(s,_*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Dr||t.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ic)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qf[(s-r-1)%qf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new se(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);let p=[],_=0;for(let C=0;C<Us;++C){let L=C/x,S=Math.exp(-L*L/2);p.push(S),C===0?_+=S:C<m&&(_+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let y=this._sizeLods[s],b=3*y*(s>M-Er?s-M+Er:0),E=4*(this._cubeSize-y);No(e,b,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Ic)}};function yv(i){let t=[],e=[],n=[],s=i,r=i-Er+1+Wf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Er?l=Wf[a-i+Er-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,L=E>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];_.set(S,x*g*E),M.set(d,m*g*E);let v=[E,E,E,E,E,E];y.set(v,p*g*E)}let b=new Ge;b.setAttribute("position",new He(_,x)),b.setAttribute("uv",new He(M,m)),b.setAttribute("faceIndex",new He(y,p)),t.push(b),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $f(i,t,e){let n=new gi(i,t,e);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mv(i,t,e){let n=new Float32Array(Us),s=new F(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Yf(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Zf(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function bv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Sa||l===Qc,h=l===Dr||l===Ur;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Br(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Br(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Sv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&va("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wv(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let M=0,y=_.length;M<y;M+=3){let b=_[M+0],E=_[M+1],C=_[M+2];d.push(b,E,E,C,C,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let b=M+0,E=M+1,C=M+2;d.push(b,E,E,C,C,b)}}else return;let m=new($d(d)?il:nl)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ev(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Av(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*b*4*u),C=new el(E,y,b,u);C.type=Xn,C.needsUpdate=!0;let L=M*4;for(let v=0;v<u;v++){let I=m[v],W=p[v],N=_[v],q=y*b*4*v;for(let z=0;z<I.count;z++){let D=z*L;f===!0&&(s.fromBufferAttribute(I,z),E[q+D+0]=s.x,E[q+D+1]=s.y,E[q+D+2]=s.z,E[q+D+3]=0),g===!0&&(s.fromBufferAttribute(W,z),E[q+D+4]=s.x,E[q+D+5]=s.y,E[q+D+6]=s.z,E[q+D+7]=0),x===!0&&(s.fromBufferAttribute(N,z),E[q+D+8]=s.x,E[q+D+9]=s.y,E[q+D+10]=s.z,E[q+D+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Mt(y,b)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var kr=class extends pn{constructor(t,e,n,s,r,a,o,l,c,h=Cr){if(h!==Cr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cr&&(n=$i),n===void 0&&h===zr&&(n=Nr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kd=new pn,Jf=new kr(1,1),jd=new el,Qd=new Ph,tp=new rl,Kf=[],jf=[],Qf=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function Xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),ln(e,n)}}function Uv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),ln(e,n)}}function Nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),ln(e,n)}}function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function kv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jf.compareFunction=qd,r=Jf):r=Kd,e.setTexture2D(t||r,s)}function Xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}function qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tp,s)}function $v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jd,s)}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return zv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return Vv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return $v}}function Zv(i,t){i.uniform1fv(this.addr,t)}function Jv(i,t){let e=Xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Kv(i,t){let e=Xr(t,this.size,3);i.uniform3fv(this.addr,e)}function jv(i,t){let e=Xr(t,this.size,4);i.uniform4fv(this.addr,e)}function Qv(i,t){let e=Xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t_(i,t){let e=Xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e_(i,t){let e=Xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n_(i,t){i.uniform1iv(this.addr,t)}function i_(i,t){i.uniform2iv(this.addr,t)}function s_(i,t){i.uniform3iv(this.addr,t)}function r_(i,t){i.uniform4iv(this.addr,t)}function a_(i,t){i.uniform1uiv(this.addr,t)}function o_(i,t){i.uniform2uiv(this.addr,t)}function l_(i,t){i.uniform3uiv(this.addr,t)}function c_(i,t){i.uniform4uiv(this.addr,t)}function h_(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Kd,r[a])}function u_(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qd,r[a])}function f_(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tp,r[a])}function d_(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jd,r[a])}function p_(i){switch(i){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function nd(i,t){i.seq.push(t),i.map[t.id]=t}function m_(i,t,e){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nd(e,c===void 0?new Uh(o,i,t):new Nh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new zh(o),nd(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);m_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function id(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g_=37297,x_=0;function v_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var sd=new ie;function __(i){_e._getMatrix(sd,_e.workingColorSpace,i);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case El:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v_(i.getShaderSource(t),a)}else return s}function y_(i,t){let e=__(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M_(i,t){let e;switch(t){case Xm:e="Linear";break;case qm:e="Reinhard";break;case $m:e="Cineon";break;case Ym:e="ACESFilmic";break;case Jm:e="AgX";break;case Km:e="Neutral";break;case Zm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new F;function b_(){_e.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function w_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _a(i){return i!==""}function ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(E_,R_)}var A_=new Map;function R_(i,t){let e=re[t];if(e===void 0){let n=A_.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fh(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(C_,I_)}function I_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function P_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function L_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Dr:case Ur:t="ENVMAP_TYPE_CUBE";break;case Tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ur&&(t="ENVMAP_MODE_REFRACTION"),t}function U_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ud:t="ENVMAP_BLENDING_MULTIPLY";break;case Gm:t="ENVMAP_BLENDING_MIX";break;case Wm:t="ENVMAP_BLENDING_ADD";break}return t}function N_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P_(e),c=L_(e),h=D_(e),u=U_(e),d=N_(e),f=S_(e),g=w_(r),x=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_a).join(`
`),p.length>0&&(p+=`
`)):(m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),p=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?re.tonemapping_pars_fragment:"",e.toneMapping!==Ai?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,y_("linearToOutputTexel",e.outputColorSpace),b_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=Fh(a),a=ad(a,e),a=od(a,e),o=Fh(o),o=ad(o,e),o=od(o,e),a=ld(a),o=ld(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+a,y=_+p+o,b=id(s,s.VERTEX_SHADER,M),E=id(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(b).trim(),q=s.getShaderInfoLog(E).trim(),z=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,E);else{let k=rd(s,b,"vertex"),O=rd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+k+`
`+O)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(N===""||q==="")&&(D=!1);D&&(I.diagnostics={runnable:z,programLog:W,vertexShader:{log:N,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(b),s.deleteShader(E),L=new Pr(s,x),S=T_(s,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,g_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var F_=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=F_++,this.code=t,this.usedTimes=0}};function O_(i,t,e,n,s,r,a){let o=new Ta,l=new Oh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,W,N){let q=W.fog,z=N.geometry,D=S.isMeshStandardMaterial?W.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),O=k&&k.mapping===Tl?k.image.height:null,nt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,lt=K!==void 0?K.length:0,ht=0;z.morphAttributes.position!==void 0&&(ht=1),z.morphAttributes.normal!==void 0&&(ht=2),z.morphAttributes.color!==void 0&&(ht=3);let Rt,tt,dt,Tt;if(nt){let Me=Ti[nt];Rt=Me.vertexShader,tt=Me.fragmentShader}else Rt=S.vertexShader,tt=S.fragmentShader,l.update(S),dt=l.getVertexShaderID(S),Tt=l.getFragmentShaderID(S);let it=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),V=N.isInstancedMesh===!0,U=N.isBatchedMesh===!0,X=!!S.map,P=!!S.matcap,G=!!k,R=!!S.aoMap,ft=!!S.lightMap,Z=!!S.bumpMap,at=!!S.normalMap,ot=!!S.displacementMap,xt=!!S.emissiveMap,ct=!!S.metalnessMap,A=!!S.roughnessMap,w=S.anisotropy>0,J=S.clearcoat>0,rt=S.dispersion>0,pt=S.iridescence>0,st=S.sheen>0,Et=S.transmission>0,yt=w&&!!S.anisotropyMap,St=J&&!!S.clearcoatMap,Bt=J&&!!S.clearcoatNormalMap,gt=J&&!!S.clearcoatRoughnessMap,wt=pt&&!!S.iridescenceMap,Ft=pt&&!!S.iridescenceThicknessMap,Wt=st&&!!S.sheenColorMap,Ut=st&&!!S.sheenRoughnessMap,ee=!!S.specularMap,Kt=!!S.specularColorMap,me=!!S.specularIntensityMap,H=Et&&!!S.transmissionMap,It=Et&&!!S.thicknessMap,et=!!S.gradientMap,ut=!!S.alphaMap,At=S.alphaTest>0,Dt=!!S.alphaHash,Yt=!!S.extensions,qe=Ai;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(qe=i.toneMapping);let gn={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:tt,defines:S.defines,customVertexShaderID:dt,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:U,batchingColor:U&&N._colorsTexture!==null,instancing:V,instancingColor:V&&N.instanceColor!==null,instancingMorph:V&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ii,alphaToCoverage:!!S.alphaToCoverage,map:X,matcap:P,envMap:G,envMapMode:G&&k.mapping,envMapCubeUVHeight:O,aoMap:R,lightMap:ft,bumpMap:Z,normalMap:at,displacementMap:d&&ot,emissiveMap:xt,normalMapObjectSpace:at&&S.normalMapType===n0,normalMapTangentSpace:at&&S.normalMapType===Xd,metalnessMap:ct,roughnessMap:A,anisotropy:w,anisotropyMap:yt,clearcoat:J,clearcoatMap:St,clearcoatNormalMap:Bt,clearcoatRoughnessMap:gt,dispersion:rt,iridescence:pt,iridescenceMap:wt,iridescenceThicknessMap:Ft,sheen:st,sheenColorMap:Wt,sheenRoughnessMap:Ut,specularMap:ee,specularColorMap:Kt,specularIntensityMap:me,transmission:Et,transmissionMap:H,thicknessMap:It,gradientMap:et,opaque:S.transparent===!1&&S.blending===Rr&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:At,alphaHash:Dt,combine:S.combine,mapUv:X&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:ft&&x(S.lightMap.channel),bumpMapUv:Z&&x(S.bumpMap.channel),normalMapUv:at&&x(S.normalMap.channel),displacementMapUv:ot&&x(S.displacementMap.channel),emissiveMapUv:xt&&x(S.emissiveMap.channel),metalnessMapUv:ct&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:yt&&x(S.anisotropyMap.channel),clearcoatMapUv:St&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(S.sheenRoughnessMap.channel),specularMapUv:ee&&x(S.specularMap.channel),specularColorMapUv:Kt&&x(S.specularColorMap.channel),specularIntensityMapUv:me&&x(S.specularIntensityMap.channel),transmissionMapUv:H&&x(S.transmissionMap.channel),thicknessMapUv:It&&x(S.thicknessMap.channel),alphaMapUv:ut&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(at||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(X||ut),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:X&&S.map.isVideoTexture===!0&&_e.getTransfer(S.map.colorSpace)===Ie,decodeVideoTextureEmissive:xt&&S.emissiveMap.isVideoTexture===!0&&_e.getTransfer(S.emissiveMap.colorSpace)===Ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===zn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||U)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gn.vertexUv1s=c.has(1),gn.vertexUv2s=c.has(2),gn.vertexUv3s=c.has(3),c.clear(),gn}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function _(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let v=g[S.type],I;if(v){let W=Ti[v];I=R0.clone(W.uniforms)}else I=S.uniforms;return I}function b(S,v){let I;for(let W=0,N=h.length;W<N;W++){let q=h[W];if(q.cacheKey===v){I=q,++I.usedTimes;break}}return I===void 0&&(I=new z_(i,v,S,r),h.push(I)),I}function E(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:L}}function B_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ud(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||k_),n.length>1&&n.sort(d||hd),s.length>1&&s.sort(d||hd)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function V_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ud,i.set(n,[a])):s>=r.length?(a=new ud,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function H_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var W_=0;function X_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q_(i){let t=new H_,e=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Qt,a=new Qt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,M=0,y=0,b=0,E=0,C=0;c.sort(X_);for(let S=0,v=c.length;S<v;S++){let I=c[S],W=I.color,N=I.intensity,q=I.distance,z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*N,u+=W.g*N,d+=W.b*N;else if(I.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(I.sh.coefficients[D],N);C++}else if(I.isDirectionalLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,O=e.get(I);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=D,f++}else if(I.isSpotLight){let D=t.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(W).multiplyScalar(N),D.distance=q,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,n.spot[x]=D;let k=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,k.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=k.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=z,y++}x++}else if(I.isRectAreaLight){let D=t.get(I);D.color.copy(W).multiplyScalar(N),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=D,m++}else if(I.isPointLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let k=I.shadow,O=e.get(I);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=D,g++}else if(I.isHemisphereLight){let D=t.get(I);D.skyColor.copy(I.color).multiplyScalar(N),D.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==b||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=b,L.numLightProbes=C,n.version=W_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function fd(i){let t=new q_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function $_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fd(i),t.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kh=class extends cs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vh=class extends cs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(i,t,e){let n=new Ea,s=new Mt,r=new Mt,a=new ue,o=new kh({depthPacking:e0}),l=new Vh,c={},h=e.maxTextureSize,u={[os]:zn,[zn]:os,[dn]:dn},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dd;let p=this.type;this.render=function(E,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(rs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let N=p!==Gi&&this.type===Gi,q=p===Gi&&this.type!==Gi;for(let z=0,D=E.length;z<D;z++){let k=E[z],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let nt=O.getFrameExtents();if(s.multiply(nt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,O.mapSize.y=r.y)),O.map===null||N===!0||q===!0){let lt=this.type!==Gi?{minFilter:qn,magFilter:qn}:{};O.map!==null&&O.map.dispose(),O.map=new gi(s.x,s.y,lt),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let K=O.getViewportCount();for(let lt=0;lt<K;lt++){let ht=O.getViewport(lt);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),W.viewport(a),O.updateMatrices(k,lt),n=O.getFrustum(),y(C,L,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Gi&&_(O,L),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,I)};function _(E,C){let L=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,L,f,x,null)}function M(E,C,L,S){let v=null,I=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)v=I;else if(v=L.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=v.uuid,N=C.uuid,q=c[W];q===void 0&&(q={},c[W]=q);let z=q[N];z===void 0&&(z=v.clone(),q[N]=z,C.addEventListener("dispose",b)),v=z}if(v.visible=C.visible,v.wireframe=C.wireframe,S===Gi?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let W=i.properties.get(v);W.light=L}return v}function y(E,C,L,S,v){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let N=t.update(E),q=E.material;if(Array.isArray(q)){let z=N.groups;for(let D=0,k=z.length;D<k;D++){let O=z[D],nt=q[O.materialIndex];if(nt&&nt.visible){let K=M(E,nt,S,v);E.onBeforeShadow(i,E,C,L,N,K,O),i.renderBufferDirect(L,null,N,K,E,O),E.onAfterShadow(i,E,C,L,N,K,O)}}}else if(q.visible){let z=M(E,q,S,v);E.onBeforeShadow(i,E,C,L,N,z,null),i.renderBufferDirect(L,null,N,z,E,null),E.onAfterShadow(i,E,C,L,N,z,null)}}let W=E.children;for(let N=0,q=W.length;N<q;N++)y(W[N],C,L,S,v)}function b(E){E.target.removeEventListener("dispose",b);for(let L in c){let S=c[L],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var K_={[qc]:$c,[Yc]:Kc,[Zc]:jc,[Lr]:Jc,[$c]:qc,[Kc]:Yc,[jc]:Zc,[Jc]:Lr};function j_(i,t){function e(){let H=!1,It=new ue,et=null,ut=new ue(0,0,0,0);return{setMask:function(At){et!==At&&!H&&(i.colorMask(At,At,At,At),et=At)},setLocked:function(At){H=At},setClear:function(At,Dt,Yt,qe,gn){gn===!0&&(At*=qe,Dt*=qe,Yt*=qe),It.set(At,Dt,Yt,qe),ut.equals(It)===!1&&(i.clearColor(At,Dt,Yt,qe),ut.copy(It))},reset:function(){H=!1,et=null,ut.set(-1,0,0,0)}}}function n(){let H=!1,It=!1,et=null,ut=null,At=null;return{setReversed:function(Dt){if(It!==Dt){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let qe=At;At=null,this.setClear(qe)}It=Dt},getReversed:function(){return It},setTest:function(Dt){Dt?it(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(Dt){et!==Dt&&!H&&(i.depthMask(Dt),et=Dt)},setFunc:function(Dt){if(It&&(Dt=K_[Dt]),ut!==Dt){switch(Dt){case qc:i.depthFunc(i.NEVER);break;case $c:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Zc:i.depthFunc(i.EQUAL);break;case Jc:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Dt}},setLocked:function(Dt){H=Dt},setClear:function(Dt){At!==Dt&&(It&&(Dt=1-Dt),i.clearDepth(Dt),At=Dt)},reset:function(){H=!1,et=null,ut=null,At=null,It=!1}}}function s(){let H=!1,It=null,et=null,ut=null,At=null,Dt=null,Yt=null,qe=null,gn=null;return{setTest:function(Me){H||(Me?it(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Me){It!==Me&&!H&&(i.stencilMask(Me),It=Me)},setFunc:function(Me,Vn,hi){(et!==Me||ut!==Vn||At!==hi)&&(i.stencilFunc(Me,Vn,hi),et=Me,ut=Vn,At=hi)},setOp:function(Me,Vn,hi){(Dt!==Me||Yt!==Vn||qe!==hi)&&(i.stencilOp(Me,Vn,hi),Dt=Me,Yt=Vn,qe=hi)},setLocked:function(Me){H=Me},setClear:function(Me){gn!==Me&&(i.clearStencil(Me),gn=Me)},reset:function(){H=!1,It=null,et=null,ut=null,At=null,Dt=null,Yt=null,qe=null,gn=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,b=null,E=null,C=new $t(0,0,0),L=0,S=!1,v=null,I=null,W=null,N=null,q=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=k>=2);let nt=null,K={},lt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Rt=new ue().fromArray(lt),tt=new ue().fromArray(ht);function dt(H,It,et,ut){let At=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(H,Dt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<et;Yt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(It+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Dt}let Tt={};Tt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Lr),Z(!1),at(pf),it(i.CULL_FACE),R(rs);function it(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Ct(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function V(H,It){return u[H]!==It?(i.bindFramebuffer(H,It),u[H]=It,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=It),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=It),!0):!1}function U(H,It){let et=f,ut=!1;if(H){et=d.get(It),et===void 0&&(et=[],d.set(It,et));let At=H.textures;if(et.length!==At.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Yt=At.length;Dt<Yt;Dt++)et[Dt]=i.COLOR_ATTACHMENT0+Dt;et.length=At.length,ut=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ut=!0);ut&&i.drawBuffers(et)}function X(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let P={[Ls]:i.FUNC_ADD,[Em]:i.FUNC_SUBTRACT,[Am]:i.FUNC_REVERSE_SUBTRACT};P[Rm]=i.MIN,P[Cm]=i.MAX;let G={[Im]:i.ZERO,[Pm]:i.ONE,[Lm]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Om]:i.SRC_ALPHA_SATURATE,[zm]:i.DST_COLOR,[Um]:i.DST_ALPHA,[Dm]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[Fm]:i.ONE_MINUS_DST_COLOR,[Nm]:i.ONE_MINUS_DST_ALPHA,[Bm]:i.CONSTANT_COLOR,[km]:i.ONE_MINUS_CONSTANT_COLOR,[Vm]:i.CONSTANT_ALPHA,[Hm]:i.ONE_MINUS_CONSTANT_ALPHA};function R(H,It,et,ut,At,Dt,Yt,qe,gn,Me){if(H===rs){x===!0&&(Ct(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),H!==Tm){if(H!==m||Me!==S){if((p!==Ls||y!==Ls)&&(i.blendEquation(i.FUNC_ADD),p=Ls,y=Ls),Me)switch(H){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,M=null,b=null,E=null,C.set(0,0,0),L=0,m=H,S=Me}return}At=At||It,Dt=Dt||et,Yt=Yt||ut,(It!==p||At!==y)&&(i.blendEquationSeparate(P[It],P[At]),p=It,y=At),(et!==_||ut!==M||Dt!==b||Yt!==E)&&(i.blendFuncSeparate(G[et],G[ut],G[Dt],G[Yt]),_=et,M=ut,b=Dt,E=Yt),(qe.equals(C)===!1||gn!==L)&&(i.blendColor(qe.r,qe.g,qe.b,gn),C.copy(qe),L=gn),m=H,S=!1}function ft(H,It){H.side===dn?Ct(i.CULL_FACE):it(i.CULL_FACE);let et=H.side===zn;It&&(et=!et),Z(et),H.blending===Rr&&H.transparent===!1?R(rs):R(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let ut=H.stencilWrite;o.setTest(ut),ut&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(H){v!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),v=H)}function at(H){H!==bm?(it(i.CULL_FACE),H!==I&&(H===pf?i.cullFace(i.BACK):H===Sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),I=H}function ot(H){H!==W&&(D&&i.lineWidth(H),W=H)}function xt(H,It,et){H?(it(i.POLYGON_OFFSET_FILL),(N!==It||q!==et)&&(i.polygonOffset(It,et),N=It,q=et)):Ct(i.POLYGON_OFFSET_FILL)}function ct(H){H?it(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function A(H){H===void 0&&(H=i.TEXTURE0+z-1),nt!==H&&(i.activeTexture(H),nt=H)}function w(H,It,et){et===void 0&&(nt===null?et=i.TEXTURE0+z-1:et=nt);let ut=K[et];ut===void 0&&(ut={type:void 0,texture:void 0},K[et]=ut),(ut.type!==H||ut.texture!==It)&&(nt!==et&&(i.activeTexture(et),nt=et),i.bindTexture(H,It||Tt[H]),ut.type=H,ut.texture=It)}function J(){let H=K[nt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(H){Rt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Rt.copy(H))}function Ut(H){tt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function ee(H,It){let et=c.get(It);et===void 0&&(et=new WeakMap,c.set(It,et));let ut=et.get(H);ut===void 0&&(ut=i.getUniformBlockIndex(It,H.name),et.set(H,ut))}function Kt(H,It){let ut=c.get(It).get(H);l.get(It)!==ut&&(i.uniformBlockBinding(It,ut,H.__bindingPointIndex),l.set(It,ut))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,K={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,b=null,E=null,C=new $t(0,0,0),L=0,S=!1,v=null,I=null,W=null,N=null,q=null,Rt.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Ct,bindFramebuffer:V,drawBuffers:U,useProgram:X,setBlending:R,setMaterial:ft,setFlipSided:Z,setCullFace:at,setLineWidth:ot,setPolygonOffset:xt,setScissorTest:ct,activeTexture:A,bindTexture:w,unbindTexture:J,compressedTexImage2D:rt,compressedTexImage3D:pt,texImage2D:wt,texImage3D:Ft,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:Bt,texStorage3D:gt,texSubImage2D:st,texSubImage3D:Et,compressedTexSubImage2D:yt,compressedTexSubImage3D:St,scissor:Wt,viewport:Ut,reset:me}}function dd(i,t,e,n){let s=Q_(n);switch(e){case Bd:return i*t;case Vd:return i*t;case Hd:return i*t*2;case xu:return i*t/s.components*s.byteLength;case vu:return i*t/s.components*s.byteLength;case Gd:return i*t*2/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case kd:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case yu:return i*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nh:case sh:return Math.max(i,16)*Math.max(t,8)/4;case eh:case ih:return Math.max(i,8)*Math.max(t,8)/2;case rh:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zo:case bh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wd:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Th:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q_(i){switch(i){case qi:case zd:return{byteLength:1,components:1};case wa:case Fd:case Xs:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case $i:case pu:case Xn:return{byteLength:4,components:1};case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ty(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return f?new OffscreenCanvas(A,w):Qo("canvas")}function x(A,w,J){let rt=1,pt=ct(A);if((pt.width>J||pt.height>J)&&(rt=J/Math.max(pt.width,pt.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let st=Math.floor(rt*pt.width),Et=Math.floor(rt*pt.height);u===void 0&&(u=g(st,Et));let yt=w?g(st,Et):u;return yt.width=st,yt.height=Et,yt.getContext("2d").drawImage(A,0,0,st,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+st+"x"+Et+")."),yt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,w,J,rt,pt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let st=w;if(w===i.RED&&(J===i.FLOAT&&(st=i.R32F),J===i.HALF_FLOAT&&(st=i.R16F),J===i.UNSIGNED_BYTE&&(st=i.R8)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.R8UI),J===i.UNSIGNED_SHORT&&(st=i.R16UI),J===i.UNSIGNED_INT&&(st=i.R32UI),J===i.BYTE&&(st=i.R8I),J===i.SHORT&&(st=i.R16I),J===i.INT&&(st=i.R32I)),w===i.RG&&(J===i.FLOAT&&(st=i.RG32F),J===i.HALF_FLOAT&&(st=i.RG16F),J===i.UNSIGNED_BYTE&&(st=i.RG8)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RG8UI),J===i.UNSIGNED_SHORT&&(st=i.RG16UI),J===i.UNSIGNED_INT&&(st=i.RG32UI),J===i.BYTE&&(st=i.RG8I),J===i.SHORT&&(st=i.RG16I),J===i.INT&&(st=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGB8UI),J===i.UNSIGNED_SHORT&&(st=i.RGB16UI),J===i.UNSIGNED_INT&&(st=i.RGB32UI),J===i.BYTE&&(st=i.RGB8I),J===i.SHORT&&(st=i.RGB16I),J===i.INT&&(st=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),J===i.UNSIGNED_INT&&(st=i.RGBA32UI),J===i.BYTE&&(st=i.RGBA8I),J===i.SHORT&&(st=i.RGBA16I),J===i.INT&&(st=i.RGBA32I)),w===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),w===i.RGBA){let Et=pt?El:_e.getTransfer(rt);J===i.FLOAT&&(st=i.RGBA32F),J===i.HALF_FLOAT&&(st=i.RGBA16F),J===i.UNSIGNED_BYTE&&(st=Et===Ie?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(A,w){let J;return A?w===null||w===$i||w===Nr?J=i.DEPTH24_STENCIL8:w===Xn?J=i.DEPTH32F_STENCIL8:w===wa&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===Nr?J=i.DEPTH_COMPONENT24:w===Xn?J=i.DEPTH_COMPONENT32F:w===wa&&(J=i.DEPTH_COMPONENT16),J}function b(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==qn&&A.minFilter!==Un?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function E(A){let w=A.target;w.removeEventListener("dispose",E),L(w),w.isVideoTexture&&h.delete(w)}function C(A){let w=A.target;w.removeEventListener("dispose",C),v(w)}function L(A){let w=n.get(A);if(w.__webglInit===void 0)return;let J=A.source,rt=d.get(J);if(rt){let pt=rt[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&S(A),Object.keys(rt).length===0&&d.delete(J)}n.remove(A)}function S(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let J=A.source,rt=d.get(J);delete rt[w.__cacheKey],a.memory.textures--}function v(A){let w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let pt=0;pt<w.__webglFramebuffer[rt].length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[rt][pt]);else i.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[rt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=A.textures;for(let rt=0,pt=J.length;rt<pt;rt++){let st=n.get(J[rt]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(J[rt])}n.remove(A)}let I=0;function W(){I=0}function N(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function q(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function z(A,w){let J=n.get(A);if(A.isVideoTexture&&ot(A),A.isRenderTargetTexture===!1&&A.version>0&&J.__version!==A.version){let rt=A.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(J,A,w);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function D(A,w){let J=n.get(A);if(A.version>0&&J.__version!==A.version){tt(J,A,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function k(A,w){let J=n.get(A);if(A.version>0&&J.__version!==A.version){tt(J,A,w);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function O(A,w){let J=n.get(A);if(A.version>0&&J.__version!==A.version){dt(J,A,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let nt={[$n]:i.REPEAT,[Ns]:i.CLAMP_TO_EDGE,[th]:i.MIRRORED_REPEAT},K={[qn]:i.NEAREST,[Qm]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},lt={[i0]:i.NEVER,[c0]:i.ALWAYS,[s0]:i.LESS,[qd]:i.LEQUAL,[r0]:i.EQUAL,[l0]:i.GEQUAL,[a0]:i.GREATER,[o0]:i.NOTEQUAL};function ht(A,w){if(w.type===Xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Un||w.magFilter===ac||w.magFilter===go||w.magFilter===zs||w.minFilter===Un||w.minFilter===ac||w.minFilter===go||w.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,nt[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,nt[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,nt[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,K[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qn||w.minFilter!==go&&w.minFilter!==zs||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(A,w){let J=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",E));let rt=w.source,pt=d.get(rt);pt===void 0&&(pt={},d.set(rt,pt));let st=q(w);if(st!==A.__cacheKey){pt[st]===void 0&&(pt[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),pt[st].usedTimes++;let Et=pt[A.__cacheKey];Et!==void 0&&(pt[A.__cacheKey].usedTimes--,Et.usedTimes===0&&S(w)),A.__cacheKey=st,A.__webglTexture=pt[st].texture}return J}function tt(A,w,J){let rt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=i.TEXTURE_3D);let pt=Rt(A,w),st=w.source;e.bindTexture(rt,A.__webglTexture,i.TEXTURE0+J);let Et=n.get(st);if(st.version!==Et.__version||pt===!0){e.activeTexture(i.TEXTURE0+J);let yt=_e.getPrimaries(_e.workingColorSpace),St=w.colorSpace===Ei?null:_e.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ei||yt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let gt=x(w.image,!1,s.maxTextureSize);gt=xt(w,gt);let wt=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type),Wt=M(w.internalFormat,wt,Ft,w.colorSpace,w.isVideoTexture);ht(rt,w);let Ut,ee=w.mipmaps,Kt=w.isVideoTexture!==!0,me=Et.__version===void 0||pt===!0,H=st.dataReady,It=b(w,gt);if(w.isDepthTexture)Wt=y(w.format===zr,w.type),me&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Wt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,gt.width,gt.height,0,wt,Ft,null));else if(w.isDataTexture)if(ee.length>0){Kt&&me&&e.texStorage2D(i.TEXTURE_2D,It,Wt,ee[0].width,ee[0].height);for(let et=0,ut=ee.length;et<ut;et++)Ut=ee[et],Kt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,wt,Ft,Ut.data):e.texImage2D(i.TEXTURE_2D,et,Wt,Ut.width,Ut.height,0,wt,Ft,Ut.data);w.generateMipmaps=!1}else Kt?(me&&e.texStorage2D(i.TEXTURE_2D,It,Wt,gt.width,gt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,wt,Ft,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,gt.width,gt.height,0,wt,Ft,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Wt,ee[0].width,ee[0].height,gt.depth);for(let et=0,ut=ee.length;et<ut;et++)if(Ut=ee[et],w.format!==Nn)if(wt!==null)if(Kt){if(H)if(w.layerUpdates.size>0){let At=dd(Ut.width,Ut.height,w.format,w.type);for(let Dt of w.layerUpdates){let Yt=Ut.data.subarray(Dt*At/Ut.data.BYTES_PER_ELEMENT,(Dt+1)*At/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Dt,Ut.width,Ut.height,1,wt,Yt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,gt.depth,wt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Wt,Ut.width,Ut.height,gt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,gt.depth,wt,Ft,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Wt,Ut.width,Ut.height,gt.depth,0,wt,Ft,Ut.data)}else{Kt&&me&&e.texStorage2D(i.TEXTURE_2D,It,Wt,ee[0].width,ee[0].height);for(let et=0,ut=ee.length;et<ut;et++)Ut=ee[et],w.format!==Nn?wt!==null?Kt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,wt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Wt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,wt,Ft,Ut.data):e.texImage2D(i.TEXTURE_2D,et,Wt,Ut.width,Ut.height,0,wt,Ft,Ut.data)}else if(w.isDataArrayTexture)if(Kt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Wt,gt.width,gt.height,gt.depth),H)if(w.layerUpdates.size>0){let et=dd(gt.width,gt.height,w.format,w.type);for(let ut of w.layerUpdates){let At=gt.data.subarray(ut*et/gt.data.BYTES_PER_ELEMENT,(ut+1)*et/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,gt.width,gt.height,1,wt,Ft,At)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,wt,Ft,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,gt.width,gt.height,gt.depth,0,wt,Ft,gt.data);else if(w.isData3DTexture)Kt?(me&&e.texStorage3D(i.TEXTURE_3D,It,Wt,gt.width,gt.height,gt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,wt,Ft,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,gt.width,gt.height,gt.depth,0,wt,Ft,gt.data);else if(w.isFramebufferTexture){if(me)if(Kt)e.texStorage2D(i.TEXTURE_2D,It,Wt,gt.width,gt.height);else{let et=gt.width,ut=gt.height;for(let At=0;At<It;At++)e.texImage2D(i.TEXTURE_2D,At,Wt,et,ut,0,wt,Ft,null),et>>=1,ut>>=1}}else if(ee.length>0){if(Kt&&me){let et=ct(ee[0]);e.texStorage2D(i.TEXTURE_2D,It,Wt,et.width,et.height)}for(let et=0,ut=ee.length;et<ut;et++)Ut=ee[et],Kt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,wt,Ft,Ut):e.texImage2D(i.TEXTURE_2D,et,Wt,wt,Ft,Ut);w.generateMipmaps=!1}else if(Kt){if(me){let et=ct(gt);e.texStorage2D(i.TEXTURE_2D,It,Wt,et.width,et.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ft,gt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,wt,Ft,gt);m(w)&&p(rt),Et.__version=st.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function dt(A,w,J){if(w.image.length!==6)return;let rt=Rt(A,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+J);let st=n.get(pt);if(pt.version!==st.__version||rt===!0){e.activeTexture(i.TEXTURE0+J);let Et=_e.getPrimaries(_e.workingColorSpace),yt=w.colorSpace===Ei?null:_e.getPrimaries(w.colorSpace),St=w.colorSpace===Ei||Et===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Bt=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,wt=[];for(let ut=0;ut<6;ut++)!Bt&&!gt?wt[ut]=x(w.image[ut],!0,s.maxCubemapSize):wt[ut]=gt?w.image[ut].image:w.image[ut],wt[ut]=xt(w,wt[ut]);let Ft=wt[0],Wt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),ee=M(w.internalFormat,Wt,Ut,w.colorSpace),Kt=w.isVideoTexture!==!0,me=st.__version===void 0||rt===!0,H=pt.dataReady,It=b(w,Ft);ht(i.TEXTURE_CUBE_MAP,w);let et;if(Bt){Kt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ee,Ft.width,Ft.height);for(let ut=0;ut<6;ut++){et=wt[ut].mipmaps;for(let At=0;At<et.length;At++){let Dt=et[At];w.format!==Nn?Wt!==null?Kt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At,0,0,Dt.width,Dt.height,Wt,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At,ee,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At,0,0,Dt.width,Dt.height,Wt,Ut,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At,ee,Dt.width,Dt.height,0,Wt,Ut,Dt.data)}}}else{if(et=w.mipmaps,Kt&&me){et.length>0&&It++;let ut=ct(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ee,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(gt){Kt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,wt[ut].width,wt[ut].height,Wt,Ut,wt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ee,wt[ut].width,wt[ut].height,0,Wt,Ut,wt[ut].data);for(let At=0;At<et.length;At++){let Yt=et[At].image[ut].image;Kt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At+1,0,0,Yt.width,Yt.height,Wt,Ut,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At+1,ee,Yt.width,Yt.height,0,Wt,Ut,Yt.data)}}else{Kt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Wt,Ut,wt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ee,Wt,Ut,wt[ut]);for(let At=0;At<et.length;At++){let Dt=et[At];Kt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At+1,0,0,Wt,Ut,Dt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At+1,ee,Wt,Ut,Dt.image[ut])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),st.__version=pt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Tt(A,w,J,rt,pt,st){let Et=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),St=M(J.internalFormat,Et,yt,J.colorSpace),Bt=n.get(w),gt=n.get(J);if(gt.__renderTarget=w,!Bt.__hasExternalTextures){let wt=Math.max(1,w.width>>st),Ft=Math.max(1,w.height>>st);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,st,St,wt,Ft,w.depth,0,Et,yt,null):e.texImage2D(pt,st,St,wt,Ft,0,Et,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),at(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,pt,gt.__webglTexture,0,Z(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,pt,gt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(A,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let rt=w.depthTexture,pt=rt&&rt.isDepthTexture?rt.type:null,st=y(w.stencilBuffer,pt),Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=Z(w);at(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,st,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,st,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,st,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,A)}else{let rt=w.textures;for(let pt=0;pt<rt.length;pt++){let st=rt[pt],Et=r.convert(st.format,st.colorSpace),yt=r.convert(st.type),St=M(st.internalFormat,Et,yt,st.colorSpace),Bt=Z(w);J&&at(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,St,w.width,w.height):at(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,St,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,St,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(w.depthTexture);rt.__renderTarget=w,(!rt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let pt=rt.__webglTexture,st=Z(w);if(w.depthTexture.format===Cr)at(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(w.depthTexture.format===zr)at(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function V(A){let w=n.get(A),J=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let rt=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",pt)};rt.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=rt}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,A)}else if(J){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=i.createRenderbuffer(),it(w.__webglDepthbuffer[rt],A,!1);else{let pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),it(w.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(A,w,J){let rt=n.get(A);w!==void 0&&Tt(rt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&V(A)}function X(A){let w=A.texture,J=n.get(A),rt=n.get(w);A.addEventListener("dispose",C);let pt=A.textures,st=A.isWebGLCubeRenderTarget===!0,Et=pt.length>1;if(Et||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=w.version,a.memory.textures++),st){J.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[yt]=[];for(let St=0;St<w.mipmaps.length;St++)J.__webglFramebuffer[yt][St]=i.createFramebuffer()}else J.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)J.__webglFramebuffer[yt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Et)for(let yt=0,St=pt.length;yt<St;yt++){let Bt=n.get(pt[yt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&at(A)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let yt=0;yt<pt.length;yt++){let St=pt[yt];J.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[yt]);let Bt=r.convert(St.format,St.colorSpace),gt=r.convert(St.type),wt=M(St.internalFormat,Bt,gt,St.colorSpace,A.isXRRenderTarget===!0),Ft=Z(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,wt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,J.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),it(J.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ht(i.TEXTURE_CUBE_MAP,w);for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)Tt(J.__webglFramebuffer[yt][St],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St);else Tt(J.__webglFramebuffer[yt],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let yt=0,St=pt.length;yt<St;yt++){let Bt=pt[yt],gt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),ht(i.TEXTURE_2D,Bt),Tt(J.__webglFramebuffer,A,Bt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Bt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(yt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,rt.__webglTexture),ht(yt,w),w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)Tt(J.__webglFramebuffer[St],A,w,i.COLOR_ATTACHMENT0,yt,St);else Tt(J.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,yt,0);m(w)&&p(yt),e.unbindTexture()}A.depthBuffer&&V(A)}function P(A){let w=A.textures;for(let J=0,rt=w.length;J<rt;J++){let pt=w[J];if(m(pt)){let st=_(A),Et=n.get(pt).__webglTexture;e.bindTexture(st,Et),p(st),e.unbindTexture()}}}let G=[],R=[];function ft(A){if(A.samples>0){if(at(A)===!1){let w=A.textures,J=A.width,rt=A.height,pt=i.COLOR_BUFFER_BIT,st=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(A),yt=w.length>1;if(yt)for(let St=0;St<w.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<w.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let Bt=n.get(w[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,J,rt,0,0,J,rt,pt,i.NEAREST),l===!0&&(G.length=0,R.length=0,G.push(i.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.resolveDepthBuffer===!1&&(G.push(st),R.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let St=0;St<w.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let Bt=n.get(w[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Z(A){return Math.min(s.maxSamples,A.samples)}function at(A){let w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ot(A){let w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function xt(A,w){let J=A.colorSpace,rt=A.format,pt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||J!==Ii&&J!==Ei&&(_e.getTransfer(J)===Ie?(rt!==Nn||pt!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=W,this.setTexture2D=z,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=U,this.setupRenderTarget=X,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=at}function ey(i,t){function e(n,s=Ei){let r,a=_e.getTransfer(s);if(n===qi)return i.UNSIGNED_BYTE;if(n===mu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.BYTE;if(n===Fd)return i.SHORT;if(n===wa)return i.UNSIGNED_SHORT;if(n===pu)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Xs)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===kd)return i.RGB;if(n===Nn)return i.RGBA;if(n===Vd)return i.LUMINANCE;if(n===Hd)return i.LUMINANCE_ALPHA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===xu)return i.RED;if(n===vu)return i.RED_INTEGER;if(n===Gd)return i.RG;if(n===_u)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===$o||n===Yo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eh||n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rh||n===ah||n===oh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rh||n===ah)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ph)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===bh||n===Sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wd||n===wh||n===Th||n===Eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hh=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Sn=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Gh,m=e.getContextAttributes(),p=null,_=null,M=[],y=[],b=new Mt,E=null,C=new bn;C.viewport=new ue;let L=new bn;L.viewport=new ue;let S=[C,L],v=new Hh,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let dt=M[tt];return dt===void 0&&(dt=new ya,M[tt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(tt){let dt=M[tt];return dt===void 0&&(dt=new ya,M[tt]=dt),dt.getGripSpace()},this.getHand=function(tt){let dt=M[tt];return dt===void 0&&(dt=new ya,M[tt]=dt),dt.getHandSpace()};function N(tt){let dt=y.indexOf(tt.inputSource);if(dt===-1)return;let Tt=M[dt];Tt!==void 0&&(Tt.update(tt.inputSource,tt.frame,c||a),Tt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",z);for(let tt=0;tt<M.length;tt++){let dt=y[tt];dt!==null&&(y[tt]=null,M[tt].disconnect(dt))}I=null,W=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",q),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){let dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gi(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let dt=null,Tt=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?zr:Cr,Tt=m.stencil?Nr:$i);let Ct={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new gi(d.textureWidth,d.textureHeight,{format:Nn,type:qi,depthTexture:new kr(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(tt){for(let dt=0;dt<tt.removed.length;dt++){let Tt=tt.removed[dt],it=y.indexOf(Tt);it>=0&&(y[it]=null,M[it].disconnect(Tt))}for(let dt=0;dt<tt.added.length;dt++){let Tt=tt.added[dt],it=y.indexOf(Tt);if(it===-1){for(let V=0;V<M.length;V++)if(V>=y.length){y.push(Tt),it=V;break}else if(y[V]===null){y[V]=Tt,it=V;break}if(it===-1)break}let Ct=M[it];Ct&&Ct.connect(Tt)}}let D=new F,k=new F;function O(tt,dt,Tt){D.setFromMatrixPosition(dt.matrixWorld),k.setFromMatrixPosition(Tt.matrixWorld);let it=D.distanceTo(k),Ct=dt.projectionMatrix.elements,V=Tt.projectionMatrix.elements,U=Ct[14]/(Ct[10]-1),X=Ct[14]/(Ct[10]+1),P=(Ct[9]+1)/Ct[5],G=(Ct[9]-1)/Ct[5],R=(Ct[8]-1)/Ct[0],ft=(V[8]+1)/V[0],Z=U*R,at=U*ft,ot=it/(-R+ft),xt=ot*-R;if(dt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(xt),tt.translateZ(ot),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Ct[10]===-1)tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let ct=U+ot,A=X+ot,w=Z-xt,J=at+(it-xt),rt=P*X/A*ct,pt=G*X/A*ct;tt.projectionMatrix.makePerspective(w,J,rt,pt,ct,A),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function nt(tt,dt){dt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(dt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let dt=tt.near,Tt=tt.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),v.near=L.near=C.near=dt,v.far=L.far=C.far=Tt,(I!==v.near||W!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,W=v.far),C.layers.mask=tt.layers.mask|2,L.layers.mask=tt.layers.mask|4,v.layers.mask=C.layers.mask|L.layers.mask;let it=tt.parent,Ct=v.cameras;nt(v,it);for(let V=0;V<Ct.length;V++)nt(Ct[V],it);Ct.length===2?O(v,C,L):v.projectionMatrix.copy(C.projectionMatrix),K(tt,v,it)};function K(tt,dt,Tt){Tt===null?tt.matrix.copy(dt.matrixWorld):(tt.matrix.copy(Tt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(dt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Rh*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let lt=null;function ht(tt,dt){if(h=dt.getViewerPose(c||a),g=dt,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let it=!1;Tt.length!==v.cameras.length&&(v.cameras.length=0,it=!0);for(let V=0;V<Tt.length;V++){let U=Tt[V],X=null;if(f!==null)X=f.getViewport(U);else{let G=u.getViewSubImage(d,U);X=G.viewport,V===0&&(t.setRenderTargetTextures(_,G.colorTexture,d.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(_))}let P=S[V];P===void 0&&(P=new bn,P.layers.enable(V),P.viewport=new ue,S[V]=P),P.matrix.fromArray(U.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(U.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(X.x,X.y,X.width,X.height),V===0&&(v.matrix.copy(P.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),it===!0&&v.cameras.push(P)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let V=u.getDepthInformation(Tt[0]);V&&V.isValid&&V.texture&&x.init(t,V,s.renderState)}}for(let Tt=0;Tt<M.length;Tt++){let it=y[Tt],Ct=M[Tt];it!==null&&Ct!==void 0&&Ct.update(it,dt,c||a)}lt&&lt(tt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let Rt=new Jd;Rt.setAnimationLoop(ht),this.setAnimationLoop=function(tt){lt=tt},this.dispose=function(){}}},Is=new Zn,ry=new Qt;function ay(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,Is.copy(y),Is.x*=-1,Is.y*=-1,Is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),m.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(Is)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(_,b);let E=t.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function h(_){let M=u();_.__bindingPointIndex=M;let y=i.createBuffer(),b=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,C=y.length;E<C;E++){let L=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,v=L.length;S<v;S++){let I=L[S];if(f(I,E,S,b)===!0){let W=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],q=0;for(let z=0;z<N.length;z++){let D=N[z],k=x(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,W+q,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,q),q+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,M,y,b){let E=_.value,C=M+"_"+y;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{let L=b[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return b[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(_){let M=_.uniforms,y=0,b=16;for(let C=0,L=M.length;C<L;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,I=S.length;v<I;v++){let W=S[v],N=Array.isArray(W.value)?W.value:[W.value];for(let q=0,z=N.length;q<z;q++){let D=N[q],k=x(D),O=y%b,nt=O%k.boundary,K=O+nt;y+=nt,K!==0&&b-K<k.storage&&(y+=b-K),W.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=k.storage}}}let E=y%b;return E>0&&(y+=b-E),_.__size=y,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var al=class{constructor(t={}){let{canvas:e=u0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Ai,this.toneMappingExposure=1;let y=this,b=!1,E=0,C=0,L=null,S=-1,v=null,I=new ue,W=new ue,N=null,q=new $t(0),z=0,D=e.width,k=e.height,O=1,nt=null,K=null,lt=new ue(0,0,D,k),ht=new ue(0,0,D,k),Rt=!1,tt=new Ea,dt=!1,Tt=!1,it=new Qt,Ct=new Qt,V=new F,U=new ue,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function G(){return L===null?O:1}let R=n;function ft(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),R===null){let B="webgl2";if(R=ft(B,T),R===null)throw ft(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Z,at,ot,xt,ct,A,w,J,rt,pt,st,Et,yt,St,Bt,gt,wt,Ft,Wt,Ut,ee,Kt,me,H;function It(){Z=new Sv(R),Z.init(),Kt=new ey(R,Z),at=new xv(R,Z,t,Kt),ot=new j_(R,Z),at.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),xt=new Ev(R),ct=new B_,A=new ty(R,Z,ot,ct,at,Kt,xt),w=new _v(y),J=new bv(y),rt=new D0(R),me=new mv(R,rt),pt=new wv(R,rt,xt,me),st=new Rv(R,pt,rt,xt),Wt=new Av(R,at,A),gt=new vv(ct),Et=new O_(y,w,J,Z,at,me,gt),yt=new ay(y,ct),St=new V_,Bt=new $_(Z),Ft=new pv(y,w,J,ot,st,f,l),wt=new J_(y,st,at),H=new oy(R,xt,at,ot),Ut=new gv(R,Z,xt),ee=new Tv(R,Z,xt),xt.programs=Et.programs,y.capabilities=at,y.extensions=Z,y.properties=ct,y.renderLists=St,y.shadowMap=wt,y.state=ot,y.info=xt}It();let et=new Wh(y,R);this.xr=et,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(D,k,!1))},this.getSize=function(T){return T.set(D,k)},this.setSize=function(T,B,j=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,k=B,e.width=Math.floor(T*O),e.height=Math.floor(B*O),j===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(D*O,k*O).floor()},this.setDrawingBufferSize=function(T,B,j){D=T,k=B,O=j,e.width=Math.floor(T*j),e.height=Math.floor(B*j),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,B,j,Q){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,B,j,Q),ot.viewport(I.copy(lt).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(ht)},this.setScissor=function(T,B,j,Q){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,B,j,Q),ot.scissor(W.copy(ht).multiplyScalar(O).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){ot.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(T=!0,B=!0,j=!0){let Q=0;if(T){let Y=!1;if(L!==null){let bt=L.texture.format;Y=bt===yu||bt===_u||bt===vu}if(Y){let bt=L.texture.type,zt=bt===qi||bt===$i||bt===wa||bt===Nr||bt===mu||bt===gu,Vt=Ft.getClearColor(),Ht=Ft.getClearAlpha(),jt=Vt.r,ne=Vt.g,Gt=Vt.b;zt?(g[0]=jt,g[1]=ne,g[2]=Gt,g[3]=Ht,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=jt,x[1]=ne,x[2]=Gt,x[3]=Ht,R.clearBufferiv(R.COLOR,0,x))}else Q|=R.COLOR_BUFFER_BIT}B&&(Q|=R.DEPTH_BUFFER_BIT),j&&(Q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),St.dispose(),Bt.dispose(),ct.dispose(),w.dispose(),J.dispose(),st.dispose(),me.dispose(),H.dispose(),Et.dispose(),et.dispose(),et.removeEventListener("sessionstart",sa),et.removeEventListener("sessionend",cr),Si.stop()};function ut(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=xt.autoReset,B=wt.enabled,j=wt.autoUpdate,Q=wt.needsUpdate,Y=wt.type;It(),xt.autoReset=T,wt.enabled=B,wt.autoUpdate=j,wt.needsUpdate=Q,wt.type=Y}function Dt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yt(T){let B=T.target;B.removeEventListener("dispose",Yt),qe(B)}function qe(T){gn(T),ct.remove(T)}function gn(T){let B=ct.get(T).programs;B!==void 0&&(B.forEach(function(j){Et.releaseProgram(j)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,j,Q,Y,bt){B===null&&(B=X);let zt=Y.isMesh&&Y.matrixWorld.determinant()<0,Vt=we(T,B,j,Q,Y);ot.setMaterial(Q,zt);let Ht=j.index,jt=1;if(Q.wireframe===!0){if(Ht=pt.getWireframeAttribute(j),Ht===void 0)return;jt=2}let ne=j.drawRange,Gt=j.attributes.position,Se=ne.start*jt,Ne=(ne.start+ne.count)*jt;bt!==null&&(Se=Math.max(Se,bt.start*jt),Ne=Math.min(Ne,(bt.start+bt.count)*jt)),Ht!==null?(Se=Math.max(Se,0),Ne=Math.min(Ne,Ht.count)):Gt!=null&&(Se=Math.max(Se,0),Ne=Math.min(Ne,Gt.count));let Be=Ne-Se;if(Be<0||Be===1/0)return;me.setup(Y,Q,Vt,j,Ht);let Ln,Ee=Ut;if(Ht!==null&&(Ln=rt.get(Ht),Ee=ee,Ee.setIndex(Ln)),Y.isMesh)Q.wireframe===!0?(ot.setLineWidth(Q.wireframeLinewidth*G()),Ee.setMode(R.LINES)):Ee.setMode(R.TRIANGLES);else if(Y.isLine){let Xt=Q.linewidth;Xt===void 0&&(Xt=1),ot.setLineWidth(Xt*G()),Y.isLineSegments?Ee.setMode(R.LINES):Y.isLineLoop?Ee.setMode(R.LINE_LOOP):Ee.setMode(R.LINE_STRIP)}else Y.isPoints?Ee.setMode(R.POINTS):Y.isSprite&&Ee.setMode(R.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ee.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Xt=Y._multiDrawStarts,Fi=Y._multiDrawCounts,Ae=Y._multiDrawCount,ui=Ht?rt.get(Ht).bytesPerElement:1,hr=ct.get(Q).currentProgram.getUniforms();for(let Hn=0;Hn<Ae;Hn++)hr.setValue(R,"_gl_DrawID",Hn),Ee.render(Xt[Hn]/ui,Fi[Hn])}else if(Y.isInstancedMesh)Ee.renderInstances(Se,Be,Y.count);else if(j.isInstancedBufferGeometry){let Xt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fi=Math.min(j.instanceCount,Xt);Ee.renderInstances(Se,Be,Fi)}else Ee.render(Se,Be)};function Me(T,B,j){T.transparent===!0&&T.side===dn&&T.forceSinglePass===!1?(T.side=zn,T.needsUpdate=!0,he(T,B,j),T.side=os,T.needsUpdate=!0,he(T,B,j),T.side=dn):he(T,B,j)}this.compile=function(T,B,j=null){j===null&&(j=T),p=Bt.get(j),p.init(B),M.push(p),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),T!==j&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let Q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){let Vt=bt[zt];Me(Vt,j,Y),Q.add(Vt)}else Me(bt,j,Y),Q.add(bt)}),M.pop(),p=null,Q},this.compileAsync=function(T,B,j=null){let Q=this.compile(T,B,j);return new Promise(Y=>{function bt(){if(Q.forEach(function(zt){ct.get(zt).currentProgram.isReady()&&Q.delete(zt)}),Q.size===0){Y(T);return}setTimeout(bt,10)}Z.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Vn=null;function hi(T){Vn&&Vn(T)}function sa(){Si.stop()}function cr(){Si.start()}let Si=new Jd;Si.setAnimationLoop(hi),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){Vn=T,et.setAnimationLoop(T),T===null?Si.stop():Si.start()},et.addEventListener("sessionstart",sa),et.addEventListener("sessionend",cr),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(B),B=et.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,L),p=Bt.get(T,M.length),p.init(B),M.push(p),Ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),tt.setFromProjectionMatrix(Ct),Tt=this.localClippingEnabled,dt=gt.init(this.clippingPlanes,Tt),m=St.get(T,_.length),m.init(),_.push(m),et.enabled===!0&&et.isPresenting===!0){let bt=y.xr.getDepthSensingMesh();bt!==null&&ra(bt,B,-1/0,y.sortObjects)}ra(T,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(nt,K),P=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,P&&Ft.addToRenderList(m,T),this.info.render.frame++,dt===!0&&gt.beginShadows();let j=p.state.shadowsArray;wt.render(j,T,B),dt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,Y=m.transmissive;if(p.setupLights(),B.isArrayCamera){let bt=B.cameras;if(Y.length>0)for(let zt=0,Vt=bt.length;zt<Vt;zt++){let Ht=bt[zt];aa(Q,Y,T,Ht)}P&&Ft.render(T);for(let zt=0,Vt=bt.length;zt<Vt;zt++){let Ht=bt[zt];mo(m,T,Ht,Ht.viewport)}}else Y.length>0&&aa(Q,Y,T,B),P&&Ft.render(T),mo(m,T,B);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(y,T,B),me.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],dt===!0&&gt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ra(T,B,j,Q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||tt.intersectsSprite(T)){Q&&U.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let zt=st.update(T),Vt=T.material;Vt.visible&&m.push(T,zt,Vt,j,U.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||tt.intersectsObject(T))){let zt=st.update(T),Vt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),U.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),U.copy(zt.boundingSphere.center)),U.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)),Array.isArray(Vt)){let Ht=zt.groups;for(let jt=0,ne=Ht.length;jt<ne;jt++){let Gt=Ht[jt],Se=Vt[Gt.materialIndex];Se&&Se.visible&&m.push(T,zt,Se,j,U.z,Gt)}}else Vt.visible&&m.push(T,zt,Vt,j,U.z,null)}}let bt=T.children;for(let zt=0,Vt=bt.length;zt<Vt;zt++)ra(bt[zt],B,j,Q)}function mo(T,B,j,Q){let Y=T.opaque,bt=T.transmissive,zt=T.transparent;p.setupLightsView(j),dt===!0&&gt.setGlobalState(y.clippingPlanes,j),Q&&ot.viewport(I.copy(Q)),Y.length>0&&ws(Y,B,j),bt.length>0&&ws(bt,B,j),zt.length>0&&ws(zt,B,j),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function aa(T,B,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new gi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Xs:qi,minFilter:zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let bt=p.state.transmissionRenderTarget[Q.id],zt=Q.viewport||I;bt.setSize(zt.z,zt.w);let Vt=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(q),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),P&&Ft.render(j);let Ht=y.toneMapping;y.toneMapping=Ai;let jt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),dt===!0&&gt.setGlobalState(y.clippingPlanes,Q),ws(T,j,Q),A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Gt=0,Se=B.length;Gt<Se;Gt++){let Ne=B[Gt],Be=Ne.object,Ln=Ne.geometry,Ee=Ne.material,Xt=Ne.group;if(Ee.side===dn&&Be.layers.test(Q.layers)){let Fi=Ee.side;Ee.side=zn,Ee.needsUpdate=!0,Pt(Be,j,Q,Ln,Ee,Xt),Ee.side=Fi,Ee.needsUpdate=!0,ne=!0}}ne===!0&&(A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt))}y.setRenderTarget(Vt),y.setClearColor(q,z),jt!==void 0&&(Q.viewport=jt),y.toneMapping=Ht}function ws(T,B,j){let Q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,bt=T.length;Y<bt;Y++){let zt=T[Y],Vt=zt.object,Ht=zt.geometry,jt=Q===null?zt.material:Q,ne=zt.group;Vt.layers.test(j.layers)&&Pt(Vt,B,j,Ht,jt,ne)}}function Pt(T,B,j,Q,Y,bt){T.onBeforeRender(y,B,j,Q,Y,bt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(y,B,j,Q,T,bt),Y.transparent===!0&&Y.side===dn&&Y.forceSinglePass===!1?(Y.side=zn,Y.needsUpdate=!0,y.renderBufferDirect(j,B,Q,Y,T,bt),Y.side=os,Y.needsUpdate=!0,y.renderBufferDirect(j,B,Q,Y,T,bt),Y.side=dn):y.renderBufferDirect(j,B,Q,Y,T,bt),T.onAfterRender(y,B,j,Q,Y,bt)}function he(T,B,j){B.isScene!==!0&&(B=X);let Q=ct.get(T),Y=p.state.lights,bt=p.state.shadowsArray,zt=Y.state.version,Vt=Et.getParameters(T,Y.state,bt,B,j),Ht=Et.getProgramCacheKey(Vt),jt=Q.programs;Q.environment=T.isMeshStandardMaterial?B.environment:null,Q.fog=B.fog,Q.envMap=(T.isMeshStandardMaterial?J:w).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,jt===void 0&&(T.addEventListener("dispose",Yt),jt=new Map,Q.programs=jt);let ne=jt.get(Ht);if(ne!==void 0){if(Q.currentProgram===ne&&Q.lightsStateVersion===zt)return pe(T,Vt),ne}else Vt.uniforms=Et.getUniforms(T),T.onBeforeCompile(Vt,y),ne=Et.acquireProgram(Vt,Ht),jt.set(Ht,ne),Q.uniforms=Vt.uniforms;let Gt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=gt.uniform),pe(T,Vt),Q.needsLights=rn(T),Q.lightsStateVersion=zt,Q.needsLights&&(Gt.ambientLightColor.value=Y.state.ambient,Gt.lightProbe.value=Y.state.probe,Gt.directionalLights.value=Y.state.directional,Gt.directionalLightShadows.value=Y.state.directionalShadow,Gt.spotLights.value=Y.state.spot,Gt.spotLightShadows.value=Y.state.spotShadow,Gt.rectAreaLights.value=Y.state.rectArea,Gt.ltc_1.value=Y.state.rectAreaLTC1,Gt.ltc_2.value=Y.state.rectAreaLTC2,Gt.pointLights.value=Y.state.point,Gt.pointLightShadows.value=Y.state.pointShadow,Gt.hemisphereLights.value=Y.state.hemi,Gt.directionalShadowMap.value=Y.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Gt.spotShadowMap.value=Y.state.spotShadowMap,Gt.spotLightMatrix.value=Y.state.spotLightMatrix,Gt.spotLightMap.value=Y.state.spotLightMap,Gt.pointShadowMap.value=Y.state.pointShadowMap,Gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.currentProgram=ne,Q.uniformsList=null,ne}function De(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function pe(T,B){let j=ct.get(T);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function we(T,B,j,Q,Y){B.isScene!==!0&&(B=X),A.resetTextureUnits();let bt=B.fog,zt=Q.isMeshStandardMaterial?B.environment:null,Vt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ii,Ht=(Q.isMeshStandardMaterial?J:w).get(Q.envMap||zt),jt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ne=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Gt=!!j.morphAttributes.position,Se=!!j.morphAttributes.normal,Ne=!!j.morphAttributes.color,Be=Ai;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Be=y.toneMapping);let Ln=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ee=Ln!==void 0?Ln.length:0,Xt=ct.get(Q),Fi=p.state.lights;if(dt===!0&&(Tt===!0||T!==v)){let Kn=T===v&&Q.id===S;gt.setState(Q,T,Kn)}let Ae=!1;Q.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Fi.state.version||Xt.outputColorSpace!==Vt||Y.isBatchedMesh&&Xt.batching===!1||!Y.isBatchedMesh&&Xt.batching===!0||Y.isBatchedMesh&&Xt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Xt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Xt.instancing===!1||!Y.isInstancedMesh&&Xt.instancing===!0||Y.isSkinnedMesh&&Xt.skinning===!1||!Y.isSkinnedMesh&&Xt.skinning===!0||Y.isInstancedMesh&&Xt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xt.instancingMorph===!1&&Y.morphTexture!==null||Xt.envMap!==Ht||Q.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==ne||Xt.morphTargets!==Gt||Xt.morphNormals!==Se||Xt.morphColors!==Ne||Xt.toneMapping!==Be||Xt.morphTargetsCount!==Ee)&&(Ae=!0):(Ae=!0,Xt.__version=Q.version);let ui=Xt.currentProgram;Ae===!0&&(ui=he(Q,B,Y));let hr=!1,Hn=!1,oa=!1,ke=ui.getUniforms(),wi=Xt.uniforms;if(ot.useProgram(ui.program)&&(hr=!0,Hn=!0,oa=!0),Q.id!==S&&(S=Q.id,Hn=!0),hr||v!==T){ot.buffers.depth.getReversed()?(it.copy(T.projectionMatrix),d0(it),p0(it),ke.setValue(R,"projectionMatrix",it)):ke.setValue(R,"projectionMatrix",T.projectionMatrix),ke.setValue(R,"viewMatrix",T.matrixWorldInverse);let Ki=ke.map.cameraPosition;Ki!==void 0&&Ki.setValue(R,V.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&ke.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ke.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Hn=!0,oa=!0)}if(Y.isSkinnedMesh){ke.setOptional(R,Y,"bindMatrix"),ke.setOptional(R,Y,"bindMatrixInverse");let Kn=Y.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),ke.setValue(R,"boneTexture",Kn.boneTexture,A))}Y.isBatchedMesh&&(ke.setOptional(R,Y,"batchingTexture"),ke.setValue(R,"batchingTexture",Y._matricesTexture,A),ke.setOptional(R,Y,"batchingIdTexture"),ke.setValue(R,"batchingIdTexture",Y._indirectTexture,A),ke.setOptional(R,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ke.setValue(R,"batchingColorTexture",Y._colorsTexture,A));let la=j.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0)&&Wt.update(Y,j,ui),(Hn||Xt.receiveShadow!==Y.receiveShadow)&&(Xt.receiveShadow=Y.receiveShadow,ke.setValue(R,"receiveShadow",Y.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(wi.envMap.value=Ht,wi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&B.environment!==null&&(wi.envMapIntensity.value=B.environmentIntensity),Hn&&(ke.setValue(R,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&be(wi,oa),bt&&Q.fog===!0&&yt.refreshFogUniforms(wi,bt),yt.refreshMaterialUniforms(wi,Q,O,k,p.state.transmissionRenderTarget[T.id]),Pr.upload(R,De(Xt),wi,A)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Pr.upload(R,De(Xt),wi,A),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ke.setValue(R,"center",Y.center),ke.setValue(R,"modelViewMatrix",Y.modelViewMatrix),ke.setValue(R,"normalMatrix",Y.normalMatrix),ke.setValue(R,"modelMatrix",Y.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Kn=Q.uniformsGroups;for(let Ki=0,ji=Kn.length;Ki<ji;Ki++){let df=Kn[Ki];H.update(df,ui),H.bind(df,ui)}}return ui}function be(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function rn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,B,j){ct.get(T.texture).__webglTexture=B,ct.get(T.depthTexture).__webglTexture=j;let Q=ct.get(T);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let j=ct.get(T);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,j=0){L=T,E=B,C=j;let Q=!0,Y=null,bt=!1,zt=!1;if(T){let Ht=ct.get(T);if(Ht.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(R.FRAMEBUFFER,null),Q=!1;else if(Ht.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Ht.__hasExternalTextures)A.rebindTextures(T,ct.get(T.texture).__webglTexture,ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(Ht.__boundDepthTexture!==Gt){if(Gt!==null&&ct.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let jt=T.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(zt=!0);let ne=ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ne[B])?Y=ne[B][j]:Y=ne[B],bt=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?Y=ct.get(T).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[j]:Y=ne,I.copy(T.viewport),W.copy(T.scissor),N=T.scissorTest}else I.copy(lt).multiplyScalar(O).floor(),W.copy(ht).multiplyScalar(O).floor(),N=Rt;if(ot.bindFramebuffer(R.FRAMEBUFFER,Y)&&Q&&ot.drawBuffers(T,Y),ot.viewport(I),ot.scissor(W),ot.setScissorTest(N),bt){let Ht=ct.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ht.__webglTexture,j)}else if(zt){let Ht=ct.get(T.texture),jt=B||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.__webglTexture,j||0,jt)}S=-1},this.readRenderTargetPixels=function(T,B,j,Q,Y,bt,zt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){ot.bindFramebuffer(R.FRAMEBUFFER,Vt);try{let Ht=T.texture,jt=Ht.format,ne=Ht.type;if(!at.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Q&&j>=0&&j<=T.height-Y&&R.readPixels(B,j,Q,Y,Kt.convert(jt),Kt.convert(ne),bt)}finally{let Ht=L!==null?ct.get(L).__webglFramebuffer:null;ot.bindFramebuffer(R.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,B,j,Q,Y,bt,zt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){let Ht=T.texture,jt=Ht.format,ne=Ht.type;if(!at.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-Q&&j>=0&&j<=T.height-Y){ot.bindFramebuffer(R.FRAMEBUFFER,Vt);let Gt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Gt),R.bufferData(R.PIXEL_PACK_BUFFER,bt.byteLength,R.STREAM_READ),R.readPixels(B,j,Q,Y,Kt.convert(jt),Kt.convert(ne),0);let Se=L!==null?ct.get(L).__webglFramebuffer:null;ot.bindFramebuffer(R.FRAMEBUFFER,Se);let Ne=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await f0(R,Ne,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Gt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,bt),R.deleteBuffer(Gt),R.deleteSync(Ne),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,j=0){T.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let Q=Math.pow(2,-j),Y=Math.floor(T.image.width*Q),bt=Math.floor(T.image.height*Q),zt=B!==null?B.x:0,Vt=B!==null?B.y:0;A.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,j,0,0,zt,Vt,Y,bt),ot.unbindTexture()},this.copyTextureToTexture=function(T,B,j=null,Q=null,Y=0){T.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,T=arguments[1],B=arguments[2],Y=arguments[3]||0,j=null);let bt,zt,Vt,Ht,jt,ne,Gt,Se,Ne,Be=T.isCompressedTexture?T.mipmaps[Y]:T.image;j!==null?(bt=j.max.x-j.min.x,zt=j.max.y-j.min.y,Vt=j.isBox3?j.max.z-j.min.z:1,Ht=j.min.x,jt=j.min.y,ne=j.isBox3?j.min.z:0):(bt=Be.width,zt=Be.height,Vt=Be.depth||1,Ht=0,jt=0,ne=0),Q!==null?(Gt=Q.x,Se=Q.y,Ne=Q.z):(Gt=0,Se=0,Ne=0);let Ln=Kt.convert(B.format),Ee=Kt.convert(B.type),Xt;B.isData3DTexture?(A.setTexture3D(B,0),Xt=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Xt=R.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Xt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let Fi=R.getParameter(R.UNPACK_ROW_LENGTH),Ae=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ui=R.getParameter(R.UNPACK_SKIP_PIXELS),hr=R.getParameter(R.UNPACK_SKIP_ROWS),Hn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ht),R.pixelStorei(R.UNPACK_SKIP_ROWS,jt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ne);let oa=T.isDataArrayTexture||T.isData3DTexture,ke=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let wi=ct.get(T),la=ct.get(B),Kn=ct.get(wi.__renderTarget),Ki=ct.get(la.__renderTarget);ot.bindFramebuffer(R.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let ji=0;ji<Vt;ji++)oa&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(T).__webglTexture,Y,ne+ji),T.isDepthTexture?(ke&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,Y,Ne+ji),R.blitFramebuffer(Ht,jt,bt,zt,Gt,Se,bt,zt,R.DEPTH_BUFFER_BIT,R.NEAREST)):ke?R.copyTexSubImage3D(Xt,Y,Gt,Se,Ne+ji,Ht,jt,bt,zt):R.copyTexSubImage2D(Xt,Y,Gt,Se,Ne+ji,Ht,jt,bt,zt);ot.bindFramebuffer(R.READ_FRAMEBUFFER,null),ot.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ke?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Xt,Y,Gt,Se,Ne,bt,zt,Vt,Ln,Ee,Be.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Xt,Y,Gt,Se,Ne,bt,zt,Vt,Ln,Be.data):R.texSubImage3D(Xt,Y,Gt,Se,Ne,bt,zt,Vt,Ln,Ee,Be):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Y,Gt,Se,bt,zt,Ln,Ee,Be.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Y,Gt,Se,Be.width,Be.height,Ln,Be.data):R.texSubImage2D(R.TEXTURE_2D,Y,Gt,Se,bt,zt,Ln,Ee,Be);R.pixelStorei(R.UNPACK_ROW_LENGTH,Fi),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ae),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ui),R.pixelStorei(R.UNPACK_SKIP_ROWS,hr),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Hn),Y===0&&B.generateMipmaps&&R.generateMipmap(Xt),ot.unbindTexture()},this.copyTextureToTexture3D=function(T,B,j=null,Q=null,Y=0){return T.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,T=arguments[2],B=arguments[3],Y=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,j,Q,Y)},this.initRenderTarget=function(T){ct.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),ot.unbindTexture()},this.resetState=function(){E=0,C=0,L=null,ot.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Vr=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var pd=new F,md=new ue,gd=new ue,ly=new F,xd=new Qt,Fo=new F,zc=new xn,vd=new Qt,Fc=new Fr,ol=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xf,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(s),t.ray.intersectsSphere(zc)!==!1&&(vd.copy(s).invert(),Fc.copy(t.ray).applyMatrix4(vd),!(this.boundingBox!==null&&Fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;md.fromBufferAttribute(s.attributes.skinIndex,t),gd.fromBufferAttribute(s.attributes.skinWeight,t),pd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=gd.getComponent(r);if(a!==0){let o=md.getComponent(r);xd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(ly.copy(pd).applyMatrix4(xd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ra=class extends Fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hr=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qn,h=qn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_d=new Qt,cy=new Qt,ll=class i{constructor(t=[],e=[]){this.uuid=qs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:cy;_d.multiplyMatrices(o,e[r]),_d.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Hr(e,t,t,Nn,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ra),this.bones.push(a),this.boneInverses.push(new Qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},cl=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Qt,yd=new Qt,Oo=[],Md=new Ri,hy=new Qt,pa=new se,ma=new xn,hl=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Md.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),ma.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),yd.multiplyMatrices(n,Tr),pa.matrixWorld=yd,pa.raycast(t,Oo);for(let a=0,o=Oo.length;a<o;a++){let l=Oo[a];l.instanceId=r,l.object=this,e.push(l)}Oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,xu,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ca=class extends cs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ul=new F,fl=new F,bd=new Qt,ga=new Fr,Bo=new xn,Oc=new F,Sd=new F,dl=class extends Fn{constructor(t=new Ge,e=new Ca){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ul.fromBufferAttribute(e,s-1),fl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ul.distanceTo(fl);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;bd.copy(s).invert(),ga.copy(t.ray).applyMatrix4(bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),_=h.getX(x+1),M=ko(this,t,ga,l,p,_);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=ko(this,t,ga,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=ko(this,t,ga,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ko(this,t,ga,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ko(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(ul.fromBufferAttribute(a,s),fl.fromBufferAttribute(a,r),e.distanceSqToSegment(ul,fl,Oc,Sd)>n)return;Oc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Oc);if(!(l<t.near||l>t.far))return{distance:l,point:Sd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var us=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],a=[],o=new F,l=new Qt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(fn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ia=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xh=class extends Ia{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Vo=new F,Bc=new bu,kc=new bu,Vc=new bu,qh=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vo.subVectors(s[0],s[1]).add(s[0]),c=Vo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Bc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),kc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Vc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Vc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Bc.calc(l),kc.calc(l),Vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function uy(i,t){let e=1-i;return e*e*t}function fy(i,t){return 2*(1-i)*i*t}function dy(i,t){return i*i*t}function Ma(i,t,e,n){return uy(i,t)+fy(i,e)+dy(i,n)}function py(i,t){let e=1-i;return e*e*e*t}function my(i,t){let e=1-i;return 3*e*e*i*t}function gy(i,t){return 3*(1-i)*i*i*t}function xy(i,t){return i*i*i*t}function ba(i,t,e,n,s){return py(i,t)+my(i,e)+gy(i,n)+xy(i,s)}var pl=class extends ti{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(t,s.x,r.x,a.x,o.x),ba(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$h=class extends ti{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(t,s.x,r.x,a.x,o.x),ba(t,s.y,r.y,a.y,o.y),ba(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends ti{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yh=class extends ti{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends ti{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ma(t,s.x,r.x,a.x),Ma(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zh=class extends ti{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ma(t,s.x,r.x,a.x),Ma(t,s.y,r.y,a.y),Ma(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(wd(o,l.x,c.x,h.x,u.x),wd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Jh=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:qh,CubicBezierCurve:pl,CubicBezierCurve3:$h,EllipseCurve:Ia,LineCurve:ml,LineCurve3:Yh,QuadraticBezierCurve:gl,QuadraticBezierCurve3:Zh,SplineCurve:xl}),Kh=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jh[s.type]().fromJSON(s))}return this}},Fs=class extends Kh{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ml(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new gl(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new pl(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ia(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pa=class i extends Ge{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,d=new Mt,f=new F,g=new F,x=new F,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let M=n+_*h*s,y=Math.sin(M),b=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*b,a.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),o.push(d.x,d.y);let C=l[3*E+0]*y,L=l[3*E+1],S=l[3*E+0]*b;c.push(C,L,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,b=y,E=y+t.length,C=y+t.length+1,L=y+1;r.push(b,E,L),r.push(C,L,E)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Os=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vl=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function _(){let y=new F,b=new F,E=0,C=(e-t)/n;for(let L=0;L<=r;L++){let S=[],v=L/r,I=v*(e-t)+t;for(let W=0;W<=s;W++){let N=W/s,q=N*l+o,z=Math.sin(q),D=Math.cos(q);b.x=I*z,b.y=-v*n+m,b.z=I*D,u.push(b.x,b.y,b.z),y.set(z,C,D).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-v),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let v=x[S][L],I=x[S+1][L],W=x[S+1][L+1],N=x[S][L+1];(t>0||S!==0)&&(h.push(v,I,N),E+=3),(e>0||S!==r-1)&&(h.push(I,W,N),E+=3)}c.addGroup(p,E,0),p+=E}function M(y){let b=g,E=new Mt,C=new F,L=0,S=y===!0?t:e,v=y===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let W=0;W<=s;W++){let q=W/s*l+o,z=Math.cos(q),D=Math.sin(q);C.x=S*D,C.y=m*v,C.z=S*z,u.push(C.x,C.y,C.z),d.push(0,v,0),E.x=z*.5+.5,E.y=D*.5*v+.5,f.push(E.x,E.y),g++}for(let W=0;W<s;W++){let N=b+W,q=I+W;y===!0?h.push(q,q+1,N):h.push(q+1,q,N),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bs=class extends Fs{constructor(t){super(t),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fs().fromJSON(s))}return this}},vy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ep(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=Sy(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return La(r,a,e,o,l,f,0),a}};function ep(i,t,e,n,s){let r,a;if(s===Uy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Td(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Td(r,i[r],i[r+1],a);return a&&Rl(a,a.next)&&(Ua(a),a=a.next),a}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rl(e,e.next)||$e(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ry(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?yy(i,n,s,r):_y(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=My(ks(i),t,e),La(i,t,e,n,s,r,2)):a===2&&by(i,t,e,n,s,r):La(ks(i),t,e,n,s,r,1);break}}}function _y(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ar(s,o,r,l,a,c,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yy(i,t,e,n){let s=i.prev,r=i,a=i.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=jh(f,g,t,e,n),_=jh(x,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ar(o,h,l,u,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ar(o,h,l,u,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Ar(o,h,l,u,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ar(o,h,l,u,c,d,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function My(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Rl(s,r)&&np(s,n,n.next,r)&&Da(s,r)&&Da(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ua(n),Ua(n.next),n=i=r),n=n.next}while(n!==i);return ks(n)}function by(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Py(a,o)){let l=ip(a,o);a=ks(a,a.next),l=ks(l,l.next),La(a,t,e,n,s,r,0),La(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sy(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ep(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Iy(c));for(s.sort(wy),r=0;r<s.length;r++)e=Ty(s[r],e);return e}function wy(i,t){return i.x-t.x}function Ty(i,t){let e=Ey(i,t);if(!e)return t;let n=ip(e,i);return ks(n,n.next),ks(e,e.next)}function Ey(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ar(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Da(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ay(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ay(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function Ry(i,t,e,n){let s=i;do s.z===0&&(s.z=jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cy(s)}function Cy(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Iy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ar(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Py(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ly(i,t)&&(Da(i,t)&&Da(t,i)&&Dy(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Rl(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rl(i,t){return i.x===t.x&&i.y===t.y}function np(i,t,e,n){let s=Go($e(i,t,e)),r=Go($e(i,t,n)),a=Go($e(e,n,i)),o=Go($e(e,n,t));return!!(s!==r&&a!==o||s===0&&Ho(i,e,t)||r===0&&Ho(i,n,t)||a===0&&Ho(e,i,n)||o===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Go(i){return i>0?1:i<0?-1:0}function Ly(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&np(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function Dy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ip(i,t){let e=new Qh(i.i,i.x,i.y),n=new Qh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Td(i,t,e,n){let s=new Qh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ed(t),Ad(n,t);let a=t.length;e.forEach(Ed);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ad(n,e[l]);let o=vy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _l=class i extends Ge{constructor(t=new Bs([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ny,M,y=!1,b,E,C,L;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,b=p.computeFrenetFrames(h,!1),E=new F,C=new F,L=new F),d||(m=0,f=0,g=0,x=0);let S=o.extractPoints(c),v=S.shape,I=S.holes;if(!as.isClockWise(v)){v=v.reverse();for(let P=0,G=I.length;P<G;P++){let R=I[P];as.isClockWise(R)&&(I[P]=R.reverse())}}let N=as.triangulateShape(v,I),q=v;for(let P=0,G=I.length;P<G;P++){let R=I[P];v=v.concat(R)}function z(P,G,R){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(G,R)}let D=v.length,k=N.length;function O(P,G,R){let ft,Z,at,ot=P.x-G.x,xt=P.y-G.y,ct=R.x-P.x,A=R.y-P.y,w=ot*ot+xt*xt,J=ot*A-xt*ct;if(Math.abs(J)>Number.EPSILON){let rt=Math.sqrt(w),pt=Math.sqrt(ct*ct+A*A),st=G.x-xt/rt,Et=G.y+ot/rt,yt=R.x-A/pt,St=R.y+ct/pt,Bt=((yt-st)*A-(St-Et)*ct)/(ot*A-xt*ct);ft=st+ot*Bt-P.x,Z=Et+xt*Bt-P.y;let gt=ft*ft+Z*Z;if(gt<=2)return new Mt(ft,Z);at=Math.sqrt(gt/2)}else{let rt=!1;ot>Number.EPSILON?ct>Number.EPSILON&&(rt=!0):ot<-Number.EPSILON?ct<-Number.EPSILON&&(rt=!0):Math.sign(xt)===Math.sign(A)&&(rt=!0),rt?(ft=-xt,Z=ot,at=Math.sqrt(w)):(ft=ot,Z=xt,at=Math.sqrt(w/2))}return new Mt(ft/at,Z/at)}let nt=[];for(let P=0,G=q.length,R=G-1,ft=P+1;P<G;P++,R++,ft++)R===G&&(R=0),ft===G&&(ft=0),nt[P]=O(q[P],q[R],q[ft]);let K=[],lt,ht=nt.concat();for(let P=0,G=I.length;P<G;P++){let R=I[P];lt=[];for(let ft=0,Z=R.length,at=Z-1,ot=ft+1;ft<Z;ft++,at++,ot++)at===Z&&(at=0),ot===Z&&(ot=0),lt[ft]=O(R[ft],R[at],R[ot]);K.push(lt),ht=ht.concat(lt)}for(let P=0;P<m;P++){let G=P/m,R=f*Math.cos(G*Math.PI/2),ft=g*Math.sin(G*Math.PI/2)+x;for(let Z=0,at=q.length;Z<at;Z++){let ot=z(q[Z],nt[Z],ft);it(ot.x,ot.y,-R)}for(let Z=0,at=I.length;Z<at;Z++){let ot=I[Z];lt=K[Z];for(let xt=0,ct=ot.length;xt<ct;xt++){let A=z(ot[xt],lt[xt],ft);it(A.x,A.y,-R)}}}let Rt=g+x;for(let P=0;P<D;P++){let G=d?z(v[P],ht[P],Rt):v[P];y?(C.copy(b.normals[0]).multiplyScalar(G.x),E.copy(b.binormals[0]).multiplyScalar(G.y),L.copy(M[0]).add(C).add(E),it(L.x,L.y,L.z)):it(G.x,G.y,0)}for(let P=1;P<=h;P++)for(let G=0;G<D;G++){let R=d?z(v[G],ht[G],Rt):v[G];y?(C.copy(b.normals[P]).multiplyScalar(R.x),E.copy(b.binormals[P]).multiplyScalar(R.y),L.copy(M[P]).add(C).add(E),it(L.x,L.y,L.z)):it(R.x,R.y,u/h*P)}for(let P=m-1;P>=0;P--){let G=P/m,R=f*Math.cos(G*Math.PI/2),ft=g*Math.sin(G*Math.PI/2)+x;for(let Z=0,at=q.length;Z<at;Z++){let ot=z(q[Z],nt[Z],ft);it(ot.x,ot.y,u+R)}for(let Z=0,at=I.length;Z<at;Z++){let ot=I[Z];lt=K[Z];for(let xt=0,ct=ot.length;xt<ct;xt++){let A=z(ot[xt],lt[xt],ft);y?it(A.x,A.y+M[h-1].y,M[h-1].x+R):it(A.x,A.y,u+R)}}}tt(),dt();function tt(){let P=s.length/3;if(d){let G=0,R=D*G;for(let ft=0;ft<k;ft++){let Z=N[ft];Ct(Z[2]+R,Z[1]+R,Z[0]+R)}G=h+m*2,R=D*G;for(let ft=0;ft<k;ft++){let Z=N[ft];Ct(Z[0]+R,Z[1]+R,Z[2]+R)}}else{for(let G=0;G<k;G++){let R=N[G];Ct(R[2],R[1],R[0])}for(let G=0;G<k;G++){let R=N[G];Ct(R[0]+D*h,R[1]+D*h,R[2]+D*h)}}n.addGroup(P,s.length/3-P,0)}function dt(){let P=s.length/3,G=0;Tt(q,G),G+=q.length;for(let R=0,ft=I.length;R<ft;R++){let Z=I[R];Tt(Z,G),G+=Z.length}n.addGroup(P,s.length/3-P,1)}function Tt(P,G){let R=P.length;for(;--R>=0;){let ft=R,Z=R-1;Z<0&&(Z=P.length-1);for(let at=0,ot=h+m*2;at<ot;at++){let xt=D*at,ct=D*(at+1),A=G+ft+xt,w=G+Z+xt,J=G+Z+ct,rt=G+ft+ct;V(A,w,J,rt)}}}function it(P,G,R){l.push(P),l.push(G),l.push(R)}function Ct(P,G,R){U(P),U(G),U(R);let ft=s.length/3,Z=_.generateTopUV(n,s,ft-3,ft-2,ft-1);X(Z[0]),X(Z[1]),X(Z[2])}function V(P,G,R,ft){U(P),U(G),U(ft),U(G),U(R),U(ft);let Z=s.length/3,at=_.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);X(at[0]),X(at[1]),X(at[3]),X(at[1]),X(at[2]),X(at[3])}function U(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function X(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jh[s.type]().fromJSON(s)),new i(n,t.options)}},Ny={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,a),new Mt(o,l),new Mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-u),new Mt(d,1-g),new Mt(x,1-p)]:[new Mt(o,1-l),new Mt(h,1-u),new Mt(f,1-g),new Mt(m,1-p)]}};function zy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gr=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new F,g=new Mt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let _=p+m,M=_,y=_+n+1,b=_+n+2,E=_+1;o.push(M,y,E),o.push(y,b,E)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yl=class i extends Ge{constructor(t=new Bs([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;as.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];as.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=as.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];f=f.concat(_)}for(let m=0,p=f.length;m<p;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],M=_[0]+u,y=_[1]+u,b=_[2]+u;n.push(M,y,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Fy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Na=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let E=b/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let M=h[p][_+1],y=h[p][_],b=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(M,y,E),(p!==n-1||l<Math.PI)&&f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ml=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;a.push(x,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vs=class extends cs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hs=class extends Vs{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Wo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tu=class extends Wr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vf,endingEnd:vf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _f:r=t,o=2*e-n;break;case yf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _f:a=t,l=2*n-e;break;case yf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+_*a[c+b]+M*a[l+b]+y*a[u+b];return r}},eu=class extends Wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},nu=class extends Wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Ah:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Ah;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Oy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ah;var Gs=class extends xi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ko;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends xi{};iu.prototype.ValueTypeName="color";var su=class extends xi{};su.prototype.ValueTypeName="number";var ru=class extends Wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},bl=class extends xi{InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}};bl.prototype.ValueTypeName="quaternion";bl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends xi{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ko;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends xi{};au.prototype.ValueTypeName="vector";var ou=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},By=new ou,lu=class{constructor(t){this.manager=t!==void 0?t:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lu.DEFAULT_MATERIAL_NAME="__DEFAULT";var cu=class extends Fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Hc=new Qt,Rd=new F,Cd=new F,hu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Id=new Qt,xa=new F,Gc=new F,uu=class extends hu{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xa.setFromMatrixPosition(t.matrixWorld),n.position.copy(xa),Gc.copy(n.position),Gc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gc),n.updateMatrixWorld(),s.makeTranslation(-xa.x,-xa.y,-xa.z),Id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id)}},Sl=class extends cu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Su="\\[\\]\\.:\\/",ky=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",Vy="[^"+Su.replace("\\.","")+"]",Hy=/((?:WC+[\/:])*)/.source.replace("WC",wu),Gy=/(WCOD+)?/.source.replace("WCOD",Vy),Wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),qy=new RegExp("^"+Hy+Gy+Wy+Xy+"$"),$y=["material","materials","bones","map"],fu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ky,"")}static parseTrackName(t){let e=qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$y.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=fu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZM=new Float32Array(1);var Pd=new Qt,wl=class{constructor(t,e,n=0,s=1/0){this.ray=new Fr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,n=[]){return du(t,this,n,e),n.sort(Ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)du(t[s],this,n,e);return n.sort(Ld),n}};function Ld(i,t){return i.distance-t.distance}function du(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)du(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Yy=i=>{let t=1-1.088*Math.min(i,8)/64;for(let e=0;e<6;e++)t*=t;return .009951+.108*t},sp={wide:{corner:.13,side:.142},normal:{corner:.115,side:.128},tight:{corner:.107,side:.12}},Pi=(i,t,e=0,n=0)=>Math.sqrt(i*i+t*t+e*e+n*n),Il=i=>Math.round(i*1e6)/1e6,Tu={};function Yi(i="normal"){if(Tu[i])return Tu[i];let t=sp[i]||sp.normal,e=t.corner/Math.SQRT2,n=t.side/2,s=[],r=[],a=.06,o=38*Math.PI/180,l=74*Math.PI/180,c=Il(Math.cos(o)*a),h=Il(Math.sin(o)*a),u=Il(Math.cos(l)*.05),d=Il(Math.sin(l)*.05),f=_=>{r.push(_);for(let M=0;M<3;M++)s.push([..._[M],..._[M+1]])};for(let _ of[-1,1])for(let M of[-1,1])f([[M*(n-u),_*(.56+d)],[M*n,_*.56],[M*(1.12-e),_*.56],[M*(1.12-e+c),_*(.56+h)]]);for(let _ of[-1,1])f([[_*(1.12+h),-(.56-e+c)],[_*1.12,-(.56-e)],[_*1.12,.56-e],[_*(1.12+h),.56-e+c]]);let g=.0555,x=t.side*.45,m=(.042+g)/Math.SQRT2-e/2,p=[];for(let _ of[-1,0,1])for(let M of[-1,1])p.push(_?{x:_*(1.12+m),z:M*(.56+m),r:g,mx:_*(1.12-e/2),mz:M*(.56-e/2)}:{x:0,z:M*(.56+x+.005),r:x,mx:0,mz:M*.56});return Tu[i]={segs:s,cush:r,pockets:p,size:i,m:e,s:n}}var ei=(i,t,e,n=0)=>({id:i,x:t,z:e,out:n});function $s(i,t,e=0,n=0,s=0){let r=Math.cos(i),a=Math.sin(i),o=Math.cos(s),l=Math.sin(s),c=[r*o,-l,a*o],h=[-a,0,r],u=[r*l,o,a*l],d=Math.sqrt(Math.max(0,1-e*e-n*n)),f=[0,1,2].map(x=>e*h[x]+n*u[x]-d*c[x]),g=5*t/(2*.028575);return{vx:r*t*o,vz:a*t*o,wx:g*(f[1]*c[2]-f[2]*c[1]),wy:g*(f[2]*c[0]-f[0]*c[2]),wz:g*(f[0]*c[1]-f[1]*c[0])}}var za=8;function Ys(i,t,e,n={}){let s=Yi(e),r=i.length,a=!n.fast,o=i.map(b=>({id:b.id,x:b.x,z:b.z,y:0,out:b.out,vx:0,vz:0,wx:0,wy:0,wz:0,q:b.q?[...b.q]:[0,0,0,1],fall:0,live:!1})),l=o.find(b=>b.id===0),c=[],h=[],u=[],d=new Set,f=null,g=0,x=null,m=!1;Object.assign(l,t.s||$s(t.ang,t.v,t.a,t.b,t.el)),l.live=!0;let p=()=>{let b=new Float32Array(r*za);o.forEach((E,C)=>{b.set([E.x,E.y,E.z,...E.q,E.out&&!E.fall?1:0],C*za)}),h.push(b)};a&&p();let _=0,M=1/60,y=n.max||60;for(;_<y;){let b=0,E=!1;for(let S of o)if(S.live){E=!0;let v=S.vx*S.vx+S.vz*S.vz;v>b&&(b=v)}if(!E&&!o.some(S=>S.fall))break;let C=b>9?3:1,L=.001/C;for(let S=0;S<C;S++){for(let v of o)v.live&&Zy(v,L);for(let v of o){if(!v.live||v.out)continue;if(Math.abs(v.x)>1.12-.028575||Math.abs(v.z)>.56-.028575){let W=null;for(let N of s.pockets)(v.x-N.x)**2+(v.z-N.z)**2<N.r*N.r&&(W=N);if(!W&&(Math.abs(v.x)>1.12+.07||Math.abs(v.z)>.56+.09)&&(W=s.pockets.reduce((N,q)=>Pi(v.x-N.x,v.z-N.z)<Pi(v.x-q.x,v.z-q.z)?N:q)),W){v.out=1,v.fall=1e-6,v.px=W.x,v.pz=W.z,u.push({id:v.id,p:s.pockets.indexOf(W),t:_}),c.push({t:_,k:"pot",v:Pi(v.vx,v.vz)});continue}for(let N of s.segs){let q=Jy(v,N);q>0&&(q>.03&&c.push({t:_,k:"rail",v:q}),d.add(v.id),f&&(m=!0))}}}for(let v=0;v<r;v++){let I=o[v];if(!I.out)for(let W=v+1;W<r;W++){let N=o[W];if(N.out||!I.live&&!N.live)continue;let q=N.x-I.x,z=N.z-I.z,D=q*q+z*z;if(D>=4*.028575*.028575||D===0)continue;let k=tM(I,N,q,z,Math.sqrt(D),L,o);if(k>0&&(k>.02&&c.push({t:_,k:"ball",v:k}),!f&&(I===l||N===l))){f=I===l?N.id:I.id,g=_;let O=I===l?N:I;if((O.vx||O.vz)&&(x=Math.atan2(O.vz,O.vx)),n.stop)return{dir:x}}}}for(let v of o)v.fall&&(v.fall+=L,v.x+=v.vx*L,v.z+=v.vz*L,v.vx+=((v.px-v.x)*60-v.vx*9)*L,v.vz+=((v.pz-v.z)*60-v.vz*9)*L,v.y=-Math.min(.17,4.9*v.fall*v.fall),rp(v,L),v.fall>.3&&(v.fall=0,v.live=!1,v.vx=v.vz=0));_+=L}if(a)for(;_>=M;)p(),M+=1/60}return a&&p(),{balls:o.map(b=>({id:b.id,x:b.x,z:b.z,out:b.out,q:b.q})),frames:h,ev:c,first:f,firstT:g,dir:x,potted:u,rails:[...d],railAfter:m,t:_}}function rp(i,t){let[e,n,s,r]=i.q,a=t/2,o=i.wx*a,l=i.wy*a,c=i.wz*a,h=e+o*r+l*s-c*n,u=n+l*r+c*e-o*s,d=s+c*r+o*n-l*e,f=r-o*e-l*n-c*s,g=1/Pi(h,u,d,f);i.q[0]=h*g,i.q[1]=u*g,i.q[2]=d*g,i.q[3]=f*g}function Zy(i,t){if(i.out)return;let e=i.vx+i.wz*.028575,n=i.vz-i.wx*.028575,s=Pi(e,n);if(s>1e-4){let a=Math.min(1.9620000000000002*t,s*2/7),o=-e/s*a,l=-n/s*a;i.vx+=o,i.vz+=l,i.wz+=5*o/(2*.028575),i.wx-=5*l/(2*.028575)}if(s<.01){let a=Pi(i.vx,i.vz),o=.013*9.81*t;if(a<=o)i.vx=i.vz=i.wx=i.wz=0;else{let l=1-o/a;i.vx*=l,i.vz*=l,i.wz=-i.vx/.028575,i.wx=i.vz/.028575}}let r=11*t;i.wy=Math.abs(i.wy)<=r?0:i.wy-Math.sign(i.wy)*r,i.x+=i.vx*t,i.z+=i.vz*t,rp(i,t),!i.vx&&!i.vz&&!i.wx&&!i.wz&&!i.wy&&(i.live=!1)}function Jy(i,[t,e,n,s]){let r=n-t,a=s-e,o=Math.max(0,Math.min(1,((i.x-t)*r+(i.z-e)*a)/(r*r+a*a))),l=i.x-t-o*r,c=i.z-e-o*a,h=Pi(l,c);if(h>=.028575||h===0)return 0;let u=l/h,d=c/h;i.x+=u*(.028575-h),i.z+=d*(.028575-h);let f=i.vx*u+i.vz*d;if(f>=0)return 0;let g=i.vx*d-i.vz*u,x=-f,m=i.wx*d-i.wz*u,p=-(i.wx*u+i.wz*d),_=i.wy,M=2*.635-1,y=Math.sqrt(1-M*M),b=x/90,E=5/(2*.028575),C=.8-.02*Math.max(0,x-2.5),L=0,S=-1;for(let v=0;v<1200;v++){let I=g+p*.028575*M-_*.028575*y,W=-x*M+m*.028575,N=Math.sqrt(I*I+W*W)||1,q=g-p*.028575,z=x+m*.028575,D=Math.sqrt(q*q+z*z)||1,k=.14*I/N,O=.14*W/N,nt=Math.max(0,M+O*y),K=.2*q/D*nt,lt=.2*z/D*nt,ht=x;if(g-=(k+K)*b,x-=(y-M*O+lt)*b,m-=E*(O+lt)*b,p-=E*(k*M-K)*b,_+=E*k*y*b,L+=Math.abs(ht+x)/2*y*b,S<0&&x<=0)S=L*C*C,L=0;else if(S>=0&&L>=S)break}return i.vx=g*d-x*u,i.vz=-g*u-x*d,i.wx=m*d-p*u,i.wz=-m*u-p*d,i.wy=_,-f}var Ky=3e9,Eu=4e-6,jy=.115;function Qy(i,t,e){let n=[t,e];for(let l=0;l<n.length;l++)for(let c of i)!c.out&&!n.includes(c)&&(c.x-n[l].x)**2+(c.z-n[l].z)**2<(2*.028575+7e-4)**2&&n.push(c);if(n.length<3)return!1;let s=n.length,r=[],a=jy/Math.max(.15,Pi(t.vx-e.vx,t.vz-e.vz));for(let l=0;l<s;l++)for(let c=l+1;c<s;c++)(n[l].x-n[c].x)**2+(n[l].z-n[c].z)**2<(2*.028575+.012)**2&&r.push([n[l],n[c]]);let o=0;for(let l=0;l<1500&&o<60;l++){let c=!1;for(let[h,u]of r){let d=u.x-h.x,f=u.z-h.z,g=d*d+f*f;if(g>=4*.028575*.028575)continue;c=!0;let x=Math.sqrt(g),m=2*.028575-x,p=d/x,_=f/x,M=(h.vx-u.vx)*p+(h.vz-u.vz)*_,y=Math.max(0,Ky*m*Math.sqrt(m)*(1+a*M))*Eu;h.vx-=p*y,h.vz-=_*y,u.vx+=p*y,u.vz+=_*y}for(let h of n)h.x+=h.vx*Eu,h.z+=h.vz*Eu;o=c?0:o+1}for(let l of n)(l.vx||l.vz)&&(l.live=!0);return!0}function tM(i,t,e,n,s,r,a){let o=t.vx-i.vx,l=t.vz-i.vz,c=o*o+l*l,h=e*o+n*l,u=0;h<0&&c>1e-8&&(u=Math.min(r,(-h-Math.sqrt(Math.max(0,h*h-c*(s*s-4*.028575*.028575))))/-c),u>0||(u=0),i.x-=i.vx*u,i.z-=i.vz*u,t.x-=t.vx*u,t.z-=t.vz*u,e=t.x-i.x,n=t.z-i.z,s=Math.sqrt(e*e+n*n));let d=e/s,f=n/s,g=Math.max(0,2*.028575-s)/2+1e-7;i.x-=d*g,i.z-=f*g,t.x+=d*g,t.z+=f*g;let x=(i.vx-t.vx)*d+(i.vz-t.vz)*f;if(x<=0)return 0;if(x>.15&&Qy(a,i,t))return x;let m=(1+.93)/2*x,p=-f,_=d,M=(i.vx-t.vx)*p+(i.vz-t.vz)*_-.028575*(i.wy+t.wy),y=.028575*((i.wz+t.wz)*d-(i.wx+t.wx)*f),b=Pi(M,y);if(i.vx-=d*m,i.vz-=f*m,t.vx+=d*m,t.vz+=f*m,b>1e-6){let E=Math.min(Yy(b)*m,b/7),C=M/b*E,L=y/b*E,S=5/(2*.028575);i.vx-=p*C,i.vz-=_*C,t.vx+=p*C,t.vz+=_*C,i.wy+=S*C,t.wy+=S*C;let v=-S*L;i.wz+=v*d,i.wx-=v*f,t.wz+=v*d,t.wx-=v*f}return i.x+=i.vx*u,i.z+=i.vz*u,t.x+=t.vx*u,t.z+=t.vz*u,i.live=t.live=!0,x}function Zs(i,t,e,n,s){let r=Math.cos(n),a=Math.sin(n),o=9,l=null;for(let u of i){if(u.out||!u.id)continue;let d=u.x-t,f=u.z-e,g=d*r+f*a;if(g<=0)continue;let x=d*d+f*f-g*g,m=4*.028575*.028575;if(x>=m)continue;let p=g-Math.sqrt(m-x);p<o&&(o=p,l=u.id)}let c=(u,d,f)=>f>0?(u-.028575-d)/f:f<0?(-u+.028575-d)/f:9,h=Math.min(c(1.12,t,r),c(.56,e,a));return l===null||h<o?{d:Math.max(0,h),id:null,x:t+r*h,z:e+a*h}:{d:o,id:l,x:t+r*o,z:e+a*o}}var Pl=(i,t,e)=>Math.abs(t)<=1.12-.028575-1e-6&&Math.abs(e)<=.56-.028575-1e-6&&!i.some(n=>n.id&&!n.out&&(n.x-t)**2+(n.z-e)**2<4.04*.028575*.028575);function Au(i,t,e,n=0,s=0){let r=-Math.cos(e),a=-Math.sin(e),o=t.x-a*-n*.028575,l=t.z+r*-n*.028575,c=.028575+s*.028575,h=.03,u=f=>.0066+.0057*Math.min(1.45,f),d=Math.min(r>0?(1.12-o)/r:r<0?(-1.12-o)/r:9,a>0?(.56-l)/a:a<0?(-.56-l)/a:9);for(let[f,g]of[[0,.0365],[.011,.0435],[.05,.0475]]){let x=Math.max(.012,d+f);x<1.45&&(h=Math.max(h,Math.atan2(g+.002+u(x)-c,x)))}for(let f of i){if(f.out||f.id===t.id)continue;let g=f.x-o,x=f.z-l,m=g*r+x*a,p=g*a-x*r;if(m<=0||m>1.5)continue;let _=(.028575+u(m)+.0015)**2-p*p;if(_<=0)continue;let M=Pi(m,c-.028575);h=Math.max(h,Math.atan2(.028575-c,m)+Math.asin(Math.min(1,Math.sqrt(_)/M)))}return Math.min(1.05,h)}var fs=-.8;var{sin:ge,cos:ze,sqrt:ds,atan2:js,acos:KM,abs:We,min:Rn,max:Ke,exp:Fa,PI:si,sign:Ll,hypot:Ce}=Math,cn=(i,t,e)=>i<t?t:i>e?e:i,Oa=(i,t)=>js(ge(t-i),ze(t-i)),Js=i=>(i=cn(i,0,1),i*i*(3-2*i)),ae=(i,t,e)=>i+(t-i)*e,Re=new Float64Array(9),nn=new Float64Array(9),ni=new Float64Array(9),ap=new Float64Array(9),An=new Float64Array(3),vi=new Float64Array(3),Ks=new Float64Array(3),ii=new Float64Array(3),le=new Float64Array(3),ce=new Float64Array(3),Ue=new Float64Array(3),eM=new Float64Array(3),Ru=(i,t,e,n,s)=>{for(let r=0;r<3;r++){let a=t[e+r*3],o=t[e+r*3+1],l=t[e+r*3+2];for(let c=0;c<3;c++)i[r*3+c]=a*n[s+c]+o*n[s+3+c]+l*n[s+6+c]}return i},Ye=(i,t,e,n,s)=>{let r=ds(t*t+e*e+n*n)||1,a=ge(s),o=ze(s),l=1-o;return t/=r,e/=r,n/=r,i[0]=o+t*t*l,i[1]=t*e*l-n*a,i[2]=t*n*l+e*a,i[3]=t*e*l+n*a,i[4]=o+e*e*l,i[5]=e*n*l-t*a,i[6]=t*n*l-e*a,i[7]=e*n*l+t*a,i[8]=o+n*n*l,i},Ba=(i,t,e,n=1,s=9)=>{let r=t[1]*e[2]-t[2]*e[1],a=t[2]*e[0]-t[0]*e[2],o=t[0]*e[1]-t[1]*e[0],l=ds(r*r+a*a+o*o),c=js(l,t[0]*e[0]+t[1]*e[1]+t[2]*e[2]);return l<1e-9?Ye(i,0,1,0,0):Ye(i,r,a,o,cn(c,-s,s)*n)},qr=i=>{let t=ds(i[0]*i[0]+i[1]*i[1]+i[2]*i[2])||1;return i[0]/=t,i[1]/=t,i[2]/=t,i},vn=(i,t,e,n)=>(i[0]=t,i[1]=e,i[2]=n,i),op=null,cp=()=>op||=(async()=>{let i="DecompressionStream"in window,t=await fetch(`img/rig-thobe.bin${i?".gz":""}?v=1`);if(!t.ok)throw 0;let e=await(i?new Response(t.body.pipeThrough(new DecompressionStream("gzip"))):t).arrayBuffer(),n=new Uint32Array(e,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r={},a=4+n;for(let[g,x,m]of s.parts){let p=new Ge,_=(M,y,b)=>{let E=new He(new M(e,a,x*y),y,b);return a+=x*y*M.BYTES_PER_ELEMENT,E};p.setAttribute("position",_(Int16Array,4,!0)),p.setAttribute("normal",_(Int8Array,4,!0)),p.setAttribute("uv",_(Uint16Array,2,!0)),p.setAttribute("skinIndex",_(Uint8Array,4,!1)),p.setAttribute("skinWeight",_(Uint8Array,4,!0)),p.setAttribute("color",_(Uint8Array,4,!0)),p.setIndex(new He(new Uint16Array(e,a,m),1)),a+=m*2+(-m*2&3),p.boundingSphere=new xn(new F(0,.42,.1),.8),r[g]=p}let o=s.joints,l=o.length,c=Object.fromEntries(o.map((g,x)=>[g[0],x])),h=new Float64Array(l*3);o.forEach((g,x)=>h.set(g[2],x*3));let u=o.map((g,x)=>{let m=[];for(let p=x;p<l;p++){let _=p;for(;_>x;)_=o[_][1];_===x&&m.push(p)}return m}),d={};for(let g of"LR"){let x=o[c["hand"+g]][2],m=C=>C.map((L,S)=>L-x[S]),p=m(s.extra["index"+g]),_=m(s.extra["pinky"+g]),M=qr(m(o[c["fing"+g]][2])),y=g==="L"?-1:1,b=[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]].map(C=>C*y),E=new Float64Array(9);hp(E,M,b),d[g]={f:M,n:[E[1],E[4],E[7]],A:E,m:p.map((C,L)=>C-_[L])}}let f=new Float64Array(s.cloth.flat());return{h:s,geo:r,ix:c,rest:h,sub:u,palm:d,N:l,NC:s.nc,NG:s.ng,cloth:f,NP:s.cloth.length}})().catch(i=>{throw op=null,i});function hp(i,t,e){let n=Ce(t[0],t[1],t[2])||1,s=t[0]/n,r=t[1]/n,a=t[2]/n,o=e[0]*s+e[1]*r+e[2]*a,l=e[0]-s*o,c=e[1]-r*o,h=e[2]-a*o,u=Ce(l,c,h)||1;return l/=u,c/=u,h/=u,i[0]=s,i[3]=r,i[6]=a,i[1]=l,i[4]=c,i[7]=h,i[2]=r*h-a*c,i[5]=a*l-s*h,i[8]=s*c-r*l,i}function up(i,t,e,n,s){let r=ze(t),a=ge(t),o=e+.172,l=n+.172,c=.235,h=js(r,a),u=a,d=-r,f=null,g=Rn(r>0?(e+i.x)/r:r<0?(i.x-e)/r:9,a>0?(n+i.z)/a:a<0?(i.z-n)/a:9),x=Ke(.075,Rn(.215,g+.1))+.03,m=4*(o+l)+2*si*c;for(let p=0;p<192;p++){let _=p>95?.13:0,[M,y]=fp(p/96*m,o,l,c+_),b=M-i.x,E=y-i.z,C=b*u+E*d,L=-(b*r+E*a);for(let S of[1,-1])if(!(C*S<.2))for(let v=0;v<6;v++){let I=v*.26,W=h-S*I,N=ge(W),q=ze(W),z=ze(W)*S,D=-ge(W)*S,k=S*(-.44+Rn(I,.75)),O=ze(W+k)*S,nt=-ge(W+k)*S,K=M+N*.38-z*.1,lt=y+q*.38-D*.1,ht=K+O*.18,Rt=lt+nt*.18,tt=K-O*.18,dt=lt-nt*.18;for(let Tt of[1,1.12,1.24]){let it=Ce(i.x-r*(x+.1)-ht,i.z-a*(x+.1)-Rt),Ct=Ce(i.x-r*(Tt+.04)-tt,i.z-a*(Tt+.04)-dt),V=Ke(0,it-.45),U=Ke(0,Ct-.24),X=Ke(0,.44-it),P=V*V*14+U*U*20+X*X*6+I*I*.03+(Tt-1)*.12+(S<0?.05:0)+Ke(0,C*S-.27)**2*.15;s&&s.h===S&&Ce(s.x-M,s.z-y)<.2&&(P-=.02),(!f||P<f.cost)&&(f={cost:P,x:M,z:y,r:W,h:S,s:Tt,tw:k,bd:x,dl:I,over:Ke(V,U*1.2),back:L})}}}return f}var fp=(i,t,e,n)=>{let s=si/2*n,r=[2*e,s,2*t,s,2*e,s,2*t,s],a=4*(t+e)+4*s;i=(i%a+a)%a;let o=0;for(;o<7&&i>r[o];)i-=r[o++];let l=i/n;switch(o){case 0:return[t+n,-e+i];case 1:return[t+n*ze(l),e+n*ge(l)];case 2:return[t-i,e+n];case 3:return[-t-n*ge(l),e+n*ze(l)];case 4:return[-t-n,e-i];case 5:return[-t-n*ze(l),-e-n*ge(l)];case 6:return[-t+i,-e-n];default:return[t+n*ge(l),-e-n*ze(l)]}},lp=(i,t,e,n,s)=>{let r=si/2*s,a=cn(i,-e,e),o=cn(t,-n,n),l=i-a,c=t-o;!l&&!c&&(e-We(i)<n-We(t)?l=Ll(i)||1:c=Ll(t)||1);let h=l!==0,u=c!==0,d=2*n,f=d+r,g=f+2*e,x=g+r,m=x+2*n,p=m+r,_=p+2*e;if(h&&u){let M=js(We(c),We(l))*s;return l>0?c>0?d+M:_+r-M:c>0?x-M:m+M}return h?l>0?o+n:x+n-o:c>0?f+e-a:p+a+e},nM=(i,t,e,n,s,r)=>{let a=0,o=1;for(let[l,c,h]of[[i,e-i,s],[t,n-t,r]]){if(We(c)<1e-9){if(We(l)>=h)return!1;continue}let u=(-h-l)/c,d=(h-l)/c;u>d&&([u,d]=[d,u]),a=Ke(a,u),o=Rn(o,d)}return a<o},Dl=class{constructor(t,e,n,s){let r=t.N,a=t.NP;this.D=t,this.L=n,this.W=s,this.R=new Float64Array(r*9),this.t=new Float64Array(r*3),this.v=0,this.vx=this.vz=0,this.time=Math.random()*9,this.q=new Float64Array(a*3),this.o=new Float64Array(a*3),this.w=new Float64Array(a*3),this.acc=0,this.fresh=!0,this.pos=null;let o=new Ra;this.sk=new ll(Array(r+a).fill(o),Array(r+a).fill(new Qt)),this.sk.update=()=>{this.wrote&&this.sk.boneTexture&&(this.wrote=!1,this.sk.boneTexture.needsUpdate=!0)},this.sk.computeBoneTexture(),this.mesh=e,this.foot={L:{s:"L",g:1},R:{s:"R",g:-1}},this.swing=null,this.u=0,this.b=0,this.walk=0,this.hand=1,this.warm=0,this.cue={p:new Float64Array(3),d:new Float64Array([0,1,0])},this.lean=.62,this.tw=-.44,this.sg=1,this.wr={L:new Float64Array(3),R:new Float64Array(3)},this.look=new Float64Array(3),this.rest=new Float64Array(a*3),this.len=new Float64Array(a),this.side=new Float64Array(a);let{cloth:l,NC:c,NG:h}=t,u=c*4,d=(f,g)=>Ce(l[f*3]-l[g*3],l[f*3+1]-l[g*3+1],l[f*3+2]-l[g*3+2]);for(let f=0;f<a;f++){let g=f<u;this.len[f]=g?f<c?.225:d(f,f-c):f<u+h?.14:d(f,f-h),this.side[f]=g?d(f,(f/c|0)*c+(f+1)%c):(f-u)%h<h-1?d(f,f+1):0}this.top=new Float64Array(a*3);for(let f=0;f<c;f++){let g=f*2*si/c;for(let x=0;x<3;x++)this.top[f*3+x]=l[f*3+x]*(x===1?1:.86)+(x===1?.22:0)}for(let f=0;f<h;f++){let g=(u+f)*3;this.top[g]=l[g]*.72,this.top[g+1]=1.52,this.top[g+2]=l[g+2]*.72}}at(t,e){let{R:n,t:s}=this,r=this.D.rest,a=t*9,o=t*3,l=r[o],c=r[o+1],h=r[o+2];return e[0]=n[a]*l+n[a+1]*c+n[a+2]*h+s[o],e[1]=n[a+3]*l+n[a+4]*c+n[a+5]*h+s[o+1],e[2]=n[a+6]*l+n[a+7]*c+n[a+8]*h+s[o+2],e}one(t,e,n,s,r){let{R:a,t:o}=this,l=t*9,c=t*3,h=o[c]-n,u=o[c+1]-s,d=o[c+2]-r;o[c]=e[0]*h+e[1]*u+e[2]*d+n,o[c+1]=e[3]*h+e[4]*u+e[5]*d+s,o[c+2]=e[6]*h+e[7]*u+e[8]*d+r,Ru(ap,e,0,a,l);for(let f=0;f<9;f++)a[l+f]=ap[f]}rot(t,e,n){n||(n=this.at(t,eM));let s=n[0],r=n[1],a=n[2];for(let o of this.D.sub[t])this.one(o,e,s,r,a)}ik(t,e,n,s,r,a,o,l,c){let h=this.at(t,An),u=this.at(e,vi),d=this.at(n,Ks),f=h[0],g=h[1],x=h[2],m=Ce(u[0]-f,u[1]-g,u[2]-x),p=Ce(d[0]-u[0],d[1]-u[1],d[2]-u[2]),_=s-f,M=r-g,y=a-x,b=Ce(_,M,y)||1e-6,E=Rn(b,(m+p)*.997);_/=b,M/=b,y/=b;let C=(m*m-p*p+E*E)/(2*E),L=ds(Ke(0,m*m-C*C)),S=o-f,v=l-g,I=c-x,W=S*_+v*M+I*y;S-=_*W,v-=M*W,I-=y*W;let N=Ce(S,v,I)||1;return vn(ii,u[0]-f,u[1]-g,u[2]-x),vn(le,_*C+S/N*L,M*C+v/N*L,y*C+I/N*L),this.rot(t,Ba(Re,ii,le)),this.at(e,vi),this.at(n,Ks),vn(ii,Ks[0]-vi[0],Ks[1]-vi[1],Ks[2]-vi[2]),vn(le,f+_*E-vi[0],g+M*E-vi[1],x+y*E-vi[2]),this.rot(e,Ba(Re,ii,le)),b-E}slide(t,e,n,s,r,a,o,l,c){let h=e-t[0],u=n-t[1],d=s-t[2],f=h*h+u*u+d*d-l*l;if(f<=0)return 0;let g=(h*r+u*a+d*o)*c,x=g*g-f;return g>=0?0:(-g-(x>0?ds(x):0))*c}palm(t,e,n,s,r){let{ix:a,palm:o}=this.D,l=a["hand"+t],c=o[t];hp(Re,e,n);for(let k=0;k<3;k++)for(let O=0;O<3;O++)nn[k*3+O]=Re[k*3]*c.A[O*3]+Re[k*3+1]*c.A[O*3+1]+Re[k*3+2]*c.A[O*3+2];let h=this.R,u=l*9;for(let k=0;k<3;k++)for(let O=0;O<3;O++)ni[k*3+O]=nn[k*3]*h[u+O*3]+nn[k*3+1]*h[u+O*3+1]+nn[k*3+2]*h[u+O*3+2];this.rot(l,ni);let d=a["twist"+t],f=this.at(d,ii),g=this.at(l,le),x=g[0]-f[0],m=g[1]-f[1],p=g[2]-f[2],_=Ce(x,m,p)||1,M=1+ni[0]+ni[4]+ni[8],y=2*js(((ni[7]-ni[5])*x+(ni[2]-ni[6])*m+(ni[3]-ni[1])*p)/_,Ke(M,1e-6));this.one(d,Ye(nn,x,m,p,cn(y,-2.4,2.4)*.55),f[0],f[1],f[2]);let b=l*9,E=c.f,C=c.n,L=h[b]*E[0]+h[b+1]*E[1]+h[b+2]*E[2],S=h[b+3]*E[0]+h[b+4]*E[1]+h[b+5]*E[2],v=h[b+6]*E[0]+h[b+7]*E[1]+h[b+8]*E[2],I=h[b]*C[0]+h[b+1]*C[1]+h[b+2]*C[2],W=h[b+3]*C[0]+h[b+4]*C[1]+h[b+5]*C[2],N=h[b+6]*C[0]+h[b+7]*C[1]+h[b+8]*C[2],q=S*N-v*W,z=v*I-L*N,D=L*W-S*I;this.rot(a["fing"+t],Ye(Re,q,z,D,s)),this.rot(a["fing2"+t],Ye(Re,q,z,D,s*1.05)),this.rot(a["fing3"+t],Ye(Re,q,z,D,s*.7)),this.rot(a["thumb"+t],Ye(Re,q*1+L*.6*(t==="L"?1:-1),z+S*.6*(t==="L"?1:-1),D+v*.6*(t==="L"?1:-1),r))}local(t,e,n,s,r){let a=ge(t.r),o=ze(t.r),l=e-t.x,c=s-t.z;return r[0]=l*o-c*a,r[1]=n-fs,r[2]=l*a+c*o,r}stand(t,e,n,s,r,a,o){let l=ge(n),c=ze(n),h=this.b,u=this.hand,d=e.g===-u,f=e.g*ae(.105,d?.17:.16,h)*a,g=ae(e.g>0?.13:.09,d?-.1:.27,Js(h));return o[0]=s+f*c+g*l,o[1]=r-f*l+g*c,o[2]=n+e.g*ae(.14,d?.55:.1,h),o}walkTo(t,e,n){let s=this.L+.172,r=this.W+.172,a=.36,o=e.x-t.x,l=e.z-t.z,c=Ce(o,l),h=e.x,u=e.z,d=c;if(c>.3&&nM(t.x,t.z,e.x,e.z,s+.2,r+.2)){let v=4*(s+r)+2*si*a,I=lp(t.x,t.z,s,r,a),N=((lp(e.x,e.z,s,r,a)-I)%v+v)%v;this.way==null&&(this.way=N<=v/2?1:-1),this.way<0&&(N=v-N),d=N;let[q,z]=fp(I+this.way*Rn(.32,N),s,r,a);h=q,u=z}else this.way=null;let f=h-t.x,g=u-t.z,x=Ce(f,g)||1,m=Rn(1.8,ds(2*1.5*d)),p=d>.45;f/=x,g/=x;let _=f*m-this.vx,M=g*m-this.vz,y=Ce(_,M),b=3.4*n;y>b&&(_*=b/y,M*=b/y),this.vx+=_,this.vz+=M,this.v=Ce(this.vx,this.vz);let E=Rn(1,c/Ke(1e-6,this.v*n));c<.004?(t.x=e.x,t.z=e.z,this.v=this.vx=this.vz=0):(t.x+=this.vx*n*E,t.z+=this.vz*n*E);let C=p&&this.v>.25?js(this.vx,this.vz):e.r,L=Oa(t.r,C),S=cn(L*7,-3.6,3.6);this.wr_=(this.wr_||0)+cn(S-(this.wr_||0),-22*n,22*n),t.r+=We(this.wr_*n)>We(L)&&We(L)<.02?L:this.wr_*n,this.left=d,this.turn=L}step1(t,e,n,s){let r=this.v,a=cn(.36+.28*r,.36,.84),o=this.vx/(r||1),l=this.vz/(r||1);this.u+=Ke(r*s/a,r<.45?s/.42:0);let c=this.u,h=Ke(0,1-c),u=Rn((h+.5)*a,this.left),d=this.left<(h+.55)*a;if(this.stand(e,t,d?n.r:e.r+cn(this.turn,-.5,.5)*.4,d?n.x:e.x+o*u,d?n.z:e.z+l*u,d?1:.62,ce),!d){let x=this.b>.1?1:0,m=ae(t.g>0?.13:.09,0,x),p=ge(e.r),_=ze(e.r);ce[0]-=m*p*.6,ce[1]-=m*_*.6}let f=Js(c);t.x=ae(t.x0,ce[0],f),t.z=ae(t.z0,ce[1],f),t.r=t.r0+Oa(t.r0,ce[2])*f;let g=Ce(ce[0]-t.x0,ce[1]-t.z0);t.y=ge(si*cn(c,0,1))*(.025+Rn(.07,g*.08)),t.p=ae(t.p0,0,Js(c*2.2))-.3*ge(si*cn((c-.45)/.55,0,1))*Rn(1,g/.8),c>=1&&(t.y=0,t.p=0,this.last=t,this.swing=null)}feet(t,e,n){let{L:s,R:r}=this.foot;if(this.fresh||this.spin)for(let l of[s,r])this.stand(t,l,t.r,t.x,t.z,1,ce),l.x=ce[0],l.z=ce[1],l.r=ce[2],l.y=l.p=0;if(this.swing&&this.step1(this.swing,t,e,n),!this.swing){let l=this.v>.12&&this.left>.1,c=null;if(l)this.last?c=this.last===s?r:s:c=s.x*this.vx+s.z*this.vz<r.x*this.vx+r.z*this.vz?s:r;else{let h=0;for(let u of[s,r]){this.stand(t,u,e.r,e.x,e.z,1,ce);let d=Ce(ce[0]-u.x,ce[1]-u.z)/.045+We(Oa(u.r,ce[2]))/.22;d>1&&d*(u===this.last?.6:1)>h&&(h=d*(u===this.last?.6:1),c=u)}c||(this.last=null)}c&&(this.swing=c,this.u=0,c.x0=c.x,c.z0=c.z,c.r0=c.r,c.p0=c.p)}let a=this.vx/(this.v||1),o=this.vz/(this.v||1);for(let l of[s,r])if(l!==this.swing){let c=this.v>.05?(t.x-l.x)*a+(t.z-l.z)*o:0;l.p+=(cn((c-.1)/.26,0,1)*.75-l.p)*(1-Fa(-n*18)),l.y=0}this.still=!this.swing}pose(t,e,n,s){let{D:r,R:a,t:o}=this,{ix:l,N:c}=r,h=Js(this.b),u=this.walk,d=this.hand,f=this.time,g=d>0?"R":"L",x=d>0?"L":"R",m=this.foot;a.fill(0),o.fill(0);for(let U=0;U<c;U++)a[U*9]=a[U*9+4]=a[U*9+8]=1;let p=ge(f*1.5)*(1-u),_=ge(f*.43)*.012*(1-u)*(1-h),M=this.swing?(this.swing.g>0?1:-1)*ge(si*cn(this.u,0,1)):0;this.ph=(this.ph||0)+(M-(this.ph||0))*(1-Fa(-s*16));let y=this.ph*u,b=-.014-.022*u-.03*h+.012*We(y);for(let U=0;U<c;U++)o[U*3]=_-y*.022,o[U*3+1]=b;let E=this.local(t,m.L.x,0,m.L.z,ce)[2],C=this.local(t,m.R.x,0,m.R.z,ce)[2],L=cn((E-C)*.35,-.28,.28)*u,S=this.lean*h;this.at(l.thighL,Ue),this.at(l.thighR,ce),vn(Ue,0,(Ue[1]+ce[1])/2,(Ue[2]+ce[2])/2),S>.001&&this.rot(0,Ye(Re,1,0,0,S),Ue),this.rot(0,Ye(Re,0,1,0,-L)),this.rot(0,Ye(Re,0,0,1,y*.035-_*1.5));let v=Rn(1,S/.62),I=this.tw*d*h;this.rot(l.spine1,Ye(Re,1,0,0,.16*v+.03*u)),this.rot(l.spine2,Ye(Re,1,0,0,.14*v)),this.rot(l.chest,Ye(Re,1,0,0,.18*v+p*.011)),(I||u)&&(vn(le,0,ze(S*.6),ge(S*.6)),this.rot(l.spine1,Ye(Re,le[0],le[1],le[2],I*.45+L*1.1)),this.rot(l.spine2,Ye(Re,le[0],le[1],le[2],I*.3+L*.5)),this.rot(l.chest,Ye(Re,le[0],le[1],le[2],I*.25)));for(let U of"LR"){let X=m[U],P=X.r-t.r,G=r.rest,R=l["foot"+U]*3,ft=r.h.extra["ball"+U],Z=G[R]-ft[0],at=G[R+1],ot=G[R+2]-ft[2],xt=at*ze(X.p)-ot*ge(X.p),ct=at*ge(X.p)+ot*ze(X.p);this.local(t,X.x,fs+X.y,X.z,ce),X.ax=ce[0]+Z*ze(P)+ct*ge(P),X.ay=ce[1]+xt,X.az=ce[2]-Z*ge(P)+ct*ze(P),X.a=P}let W=0;for(let U of"LR"){let X=m[U],P=this.at(l["thigh"+U],An),G=Ce(P[0]-X.ax,P[2]-X.az),R=.873,ft=ds(Ke(0,R*R-G*G));W=Ke(W,P[1]-X.ay-ft)}if(this.dn=Ke(W,(this.dn||0)*Fa(-s*10)),this.dn>0)for(let U=0;U<c;U++)o[U*3+1]-=this.dn;for(let U of"LR"){let X=m[U],P=X.g;this.at(l["thigh"+U],An);let G=An[0]+ge(X.a)*2+P*.1,R=An[2]+ze(X.a)*2;this.miss=Ke(this.miss||0,this.ik(l["thigh"+U],l["shin"+U],l["foot"+U],X.ax,X.ay,X.az,G,.6,R));let ft=l["foot"+U],Z=ft*9;Ru(nn,Ye(Re,0,1,0,X.a),0,Ye(ni,1,0,0,X.p),0);for(let at=0;at<3;at++)for(let ot=0;ot<3;ot++)Re[at*3+ot]=nn[at*3]*a[Z+ot*3]+nn[at*3+1]*a[Z+ot*3+1]+nn[at*3+2]*a[Z+ot*3+2];this.rot(ft,Re),X.p>0&&this.rot(l["toe"+U],Ye(Re,ze(X.a),0,-ge(X.a),-X.p))}let N=this.cue,q=Js(u*1.2)*(1-h),z=-d,D=ae(.232*z,.33*z,q),k=ae(1.08,.93,q)+p*.002,O=ae(.374,.2,q)+y*z*.03*q,nt=ae(.395,.86,q);vn(Ue,.05*z*q,1,.24*q),qr(Ue);let K=D+Ue[0]*nt,lt=k+Ue[1]*nt,ht=O+Ue[2]*nt;if(h>0&&n){this.local(t,n.x,n.y,n.z,ce);let U=ge(t.r),X=ze(t.r),P=n.dx*X-n.dz*U,G=n.dy,R=n.dx*U+n.dz*X,ft=this.sg,Z=ce[0]-P*ft,at=ce[1]-G*ft,ot=ce[2]-R*ft,xt=h,ct=ge(si*xt);D=ae(D,Z,xt)+z*.08*ct,k=ae(k,at,xt)+.05*ct,O=ae(O,ot,xt)+.06*ct;let A=Js(xt*1.15-.05);vn(Ue,ae(Ue[0],P,A)+.001,ae(Ue[1],G,A),ae(Ue[2],R,A)+.3*ge(si*A)*0),qr(Ue),nt=ae(nt,ft,xt),K=D+Ue[0]*nt,lt=k+Ue[1]*nt,ht=O+Ue[2]*nt,xt>.999&&(K=ce[0],lt=ce[1],ht=ce[2])}{let U=ge(t.r),X=ze(t.r);N.p[0]=t.x+K*X+ht*U,N.p[1]=lt+fs,N.p[2]=t.z-K*U+ht*X,N.d[0]=Ue[0]*X+Ue[2]*U,N.d[1]=Ue[1],N.d[2]=-Ue[0]*U+Ue[2]*X}this.local(t,this.look[0],this.look[1],this.look[2],ce);let Rt=ce[0],tt=ce[1],dt=ce[2];for(let[U,X,P]of[["neck",.42,.75],["head",.75,.9]]){let G=l.head*9,R=this.at(l.head,An);if(vn(ii,a[G+2],a[G+5],a[G+8]),vn(le,Rt-R[0],tt-R[1]-.05,dt-R[2]),qr(le),h<.5&&(le[1]=Ke(le[1],-.42),qr(le)),this.rot(l[U],Ba(Re,ii,le,X*ae(.75,1,h),P)),U==="head"){let ft=[a[G+1],a[G+4],a[G+7]],Z=[a[G+2],a[G+5],a[G+8]],at=js(-(Z[2]*ft[0]-Z[0]*ft[2]),ft[1]*Ce(Z[0],Z[2])+.001);this.rot(l.head,Ye(Re,Z[0],Z[1],Z[2],cn(at,-.5,.5)*-.7))}}{let U=l.head*9;for(let X of"LR"){let P=this.at(l["eye"+X],An);vn(ii,a[U+2],a[U+5],a[U+8]),vn(le,Rt-P[0],tt-P[1],dt-P[2]),qr(le),this.rot(l["eye"+X],Ba(Re,ii,le,1,.38))}}let Tt=-z*Ue[1],it=Ue[0],Ct=Ue[1],V=Ue[2];{let U=d,X=0,P=0;if(h>0&&n){let Et=ge(t.r),yt=ze(t.r),St=n.dx*yt-n.dz*Et,Bt=n.dx*Et+n.dz*yt,gt=Ce(St,Bt)||1;U=ae(d,Bt/gt*d,h),P=ae(0,-St/gt*d,h)}let G=U*it+X*Ct+P*V;U-=G*it,X-=G*Ct,P-=G*V;let R=Ce(U,X,P)||1;U/=R,X/=R,P/=R;let ft=(X*V-P*Ct)*d,Z=(P*it-U*V)*d,at=(U*Ct-X*it)*d,ot=D-ft*.078-U*.036,xt=k-Z*.078-X*.036,ct=O-at*.078-P*.036;this.rot(l["clav"+g],Ye(Re,0,0,1,d*.06*(1-h)));let A=this.at(l["arm"+g],ce),w=h>.5?this.slide(A,ot,xt,ct,it,Ct,V,.512,1):0;ot+=it*w,xt+=Ct*w,ct+=V*w;let J=ae(-.7,-it*1.6,h),rt=A[0]+ae(z*.62,-it*1.5,h),pt=A[1]+ae(-.72,1.7,h),st=A[2]+ae(-.62,-V*1.5,h);this.reach=this.ik(l["arm"+g],l["fore"+g],l["hand"+g],ot,xt,ct,rt,pt,st),vn(ii,ft,Z,at),vn(le,U,X,P),this.palm(g,[ft,Z,at],[U,X,P],.98,.5),this.grip=[D,k,O]}{let U=-z;this.rot(l["clav"+x],Ye(Re,0,0,1,-U*.1*(1-h))),h>0&&this.rot(l["clav"+x],Ye(Re,0,1,0,-U*.3*h));let X=this.at(l["arm"+x],ce),P=(x==="L"?C-E:E-C)*.5*u,G=X[0]+U*(.085+.02*u),R=X[1]-.52+We(P)*.12,ft=X[2]+.07+P*.62,Z=[-U*.02,-1,.16+P*.8],at=[-U,0,-.15],ot=.3,xt=.1;if(h>0&&n){let ct=n,A=this.bd||.24,w=ct.bx-ct.dx*0,J=ge(t.r),rt=ze(t.r),pt=Ce(ct.dx,ct.dz)||1,st=ct.dx/pt,Et=ct.dz/pt,yt=ct.cx-st*A,St=ct.cz-Et*A,Bt=this.bed(yt,St,st,Et),gt=ct.ty+(A-.036)*ct.sl,wt=Ke(Bt+.047,gt-.024);this.local(t,yt-st*.115+Et*d*.062,wt,St-Et*.115-st*d*.062,le);{let H=st*rt-Et*J,It=st*J+Et*rt,et=this.slide(X,le[0],le[1],le[2],H,0,It,.512,-1);et&&(le[0]+=H*et,le[2]+=It*et,le[1]=Ke(this.bed(yt+st*(et-.115),St+Et*(et-.115),st,Et)+.047,le[1]-et*ct.sl))}let Ft=Js(this.b*1.1-.1),Wt=ge(si*Ft);G=ae(G,le[0],Ft),R=ae(R,le[1],Ft)+.1*Wt,ft=ae(ft,le[2],Ft);let Ut=st+-Et*d*.42,ee=Et+st*d*.42,Kt=Ut*rt-ee*J,me=Ut*J+ee*rt;Z=[ae(Z[0],Kt,Ft),ae(Z[1],-.1,Ft),ae(Z[2],me,Ft)],at=[ae(at[0],0,Ft),ae(0,-1,Ft),ae(at[2],0,Ft)],ot=ae(ot,.09,Ft),xt=ae(xt,.05,Ft)}this.arm2=Ce(G-X[0],R-X[1],ft-X[2]),this.sh=[X[0],X[1],X[2]],this.reach2=this.ik(l["arm"+x],l["fore"+x],l["hand"+x],G,R,ft,X[0]+ae(U*.7,U*1.1,h),X[1]+ae(-.4,.25,h),X[2]+ae(-1.2,.3,h)),this.palm(x,Z,at,ot,xt)}}bed(t,e,n,s){let r=0;for(let a of[-.12,0,.09])(We(t+n*a)>this.L-.012||We(e+s*a)>this.W-.012)&&(r=.0475);return r}cloth(t,e){let{D:n,q:s,o:r,rest:a,R:o,t:l,w:c}=this,{cloth:h,NC:u,NG:d,NP:f,ix:g}=n,x=u*4,m=ge(t.r),p=ze(t.r),_=(z,D,k,O,nt,K,lt)=>{let ht=D*9,Rt=D*3;lt[K]=o[ht]*k+o[ht+1]*O+o[ht+2]*nt+l[Rt],lt[K+1]=o[ht+3]*k+o[ht+4]*O+o[ht+5]*nt+l[Rt+1],lt[K+2]=o[ht+6]*k+o[ht+7]*O+o[ht+8]*nt+l[Rt+2]},M=(z,D)=>{let k=z[D],O=z[D+2];z[D]=t.x+k*p+O*m,z[D+1]+=fs,z[D+2]=t.z-k*m+O*p},y=this.tw_||=new Float64Array(f*3),b=[0,0,0],E=[0,0,0];for(let z=0;z<f;z++){let D=z*3,k=z<x;if(k){let O=z%u*3,nt=.3;if(_(z,0,h[O],h[O+1],h[O+2],0,b),z<u)a[D]=b[0],a[D+1]=b[1],a[D+2]=b[2];else{let K=h[D]-h[O],lt=h[D+1]-h[O+1],ht=h[D+2]-h[O+2];a[D]=b[0]+K+(o[0]*K+o[1]*lt+o[2]*ht-K)*nt,a[D+1]=b[1]+lt+(o[3]*K+o[4]*lt+o[5]*ht-lt)*nt,a[D+2]=b[2]+ht+(o[6]*K+o[7]*lt+o[8]*ht-ht)*nt}}else{let O=z<x+d?.45:.75,nt=(z-x)*3,K=this.skin_||=new Float64Array(d*12),lt=Ce(h[D],h[D+2])||1;_(z,g.head,h[D],h[D+1],h[D+2],0,b),_(z,g.chest,h[D],h[D+1],h[D+2],0,E),_(z,g.chest,h[D]*(1+1/lt),h[D+1],h[D+2]*(1+1/lt),nt+d*6,K);for(let ht=0;ht<3;ht++)K[nt+ht]=E[ht];M(K,nt),M(K,nt+d*6);for(let ht=0;ht<3;ht++)K[nt+d*6+ht]-=K[nt+ht];for(let ht=0;ht<3;ht++)a[D+ht]=b[ht]+(E[ht]-b[ht])*O}M(a,D),z<u?(_(z,0,this.top[D],this.top[D+1],this.top[D+2],D,y),M(y,D)):!k&&z<x+d&&(_(z,g.head,this.top[D],this.top[D+1],this.top[D+2],D,y),M(y,D))}this.fresh&&(s.set(a),r.set(a),this.acc=0);let C=this.cap||=[0,1,2,3].map(()=>new Float64Array(7)),L=0;for(let z of"LR"){this.at(g["thigh"+z],An),this.at(g["shin"+z],vi),this.at(g["foot"+z],Ks);for(let[D,k,O,nt]of[[An,vi,.11,.088],[vi,Ks,.088,.095]]){let K=C[L++];K[0]=D[0],K[1]=D[1],K[2]=D[2],M(K,0),K[3]=k[0],K[4]=k[1],K[5]=k[2];{let lt=K[3],ht=K[5];K[3]=t.x+lt*p+ht*m,K[4]+=fs,K[5]=t.z-lt*m+ht*p}K[6]=O,K.r2=nt}}this.at(g.hips,An);let S=t.x+An[0]*p+An[2]*m,v=An[1]+fs-.02,I=t.z-An[0]*m+An[2]*p;this.acc=Rn(this.acc+e,.05);let W=0,N=this.L+.185,q=this.W+.185;for(;this.acc>=1/60;){this.acc-=1/60;for(let z=0;z<f;z++){let D=z*3,k=z<x,O=k?.955:.93,nt=k?.02+.03*(3-(z/u|0)):z<x+d?.2:.1;for(let K=0;K<3;K++){let lt=cn(s[D+K]-r[D+K],-.09,.09)*O;r[D+K]=s[D+K],s[D+K]+=lt+(K===1?-9.8/3600:0)+(a[D+K]-s[D+K]-lt)*nt}}for(let z=0;z<4;z++){for(let D=0;D<f;D++){let k=D*3,O=D<x,nt=O?D<u:D<x+d,K=nt?k:k-(O?u:d)*3,lt=nt?y:s,ht=s[k]-lt[K],Rt=s[k+1]-lt[K+1],tt=s[k+2]-lt[K+2],dt=Ce(ht,Rt,tt)||1e-6,Tt=this.len[D],it=(dt-Tt)/dt;nt?(s[k]-=ht*it,s[k+1]-=Rt*it,s[k+2]-=tt*it):(s[k]-=ht*it*.8,s[k+1]-=Rt*it*.8,s[k+2]-=tt*it*.8,s[K]+=ht*it*.2,s[K+1]+=Rt*it*.2,s[K+2]+=tt*it*.2)}for(let D=0;D<f;D++){let k=this.side[D];if(!k)continue;let O=D<x,nt=O?(D/u|0)*u+(D+1)%u:D+1,K=D*3,lt=nt*3,ht=s[lt]-s[K],Rt=s[lt+1]-s[K+1],tt=s[lt+2]-s[K+2],dt=Ce(ht,Rt,tt)||1e-6,Tt=k*(O?1.3:1.12),it=k*.55,Ct=dt>Tt?(dt-Tt)/dt/2:dt<it?(dt-it)/dt/2:0;Ct&&(ht*=Ct,Rt*=Ct,tt*=Ct,s[K]+=ht,s[K+1]+=Rt,s[K+2]+=tt,s[lt]-=ht,s[lt+1]-=Rt,s[lt+2]-=tt)}for(let D=0;D<x;D++){let k=D*3,O=k-u*3,nt=t.r+D%u*2*si/u,K=ge(nt),lt=ze(nt);for(let ht of C)for(let Rt=D<u?1:0;Rt<2;Rt++){let tt=Rt?s[k]:(s[k]+s[O])/2,dt=Rt?s[k+1]:(s[k+1]+s[O+1])/2,Tt=Rt?s[k+2]:(s[k+2]+s[O+2])/2,it=ht[4]-ht[1],Ct=cn((dt-ht[1])/(We(it)<.05?-.05:it),0,1),V=tt-ht[0]-(ht[3]-ht[0])*Ct,U=Tt-ht[2]-(ht[5]-ht[2])*Ct,X=ae(ht[6],ht.r2,Ct),P=V*lt-U*K;if(We(P)>=X)continue;let G=ds(X*X-P*P)-V*K-U*lt;G>0&&(s[k]+=K*G,s[k+2]+=lt*G,Rt||(s[O]+=K*G*.6,s[O+2]+=lt*G*.6))}if(D<u){let ht=s[k]-S,Rt=s[k+1]-v,tt=s[k+2]-I,dt=Ce(ht,Rt,tt)||1e-6;if(dt<.165){let Tt=.165/dt;s[k]=S+ht*Tt,s[k+1]=v+Rt*Tt,s[k+2]=I+tt*Tt}}s[k+1]>-.24&&s[k+1]<.05&&We(s[k])<N&&We(s[k+2])<q&&(N-We(s[k])<q-We(s[k+2])?s[k]=N*Ll(s[k]):s[k+2]=q*Ll(s[k+2])),s[k+1]<fs+.02&&(s[k+1]=fs+.02)}}for(let z=x;z<f;z++){let D=z*3,k=(z-x)*3,O=k+d*6,nt=this.skin_,K=(s[D]-nt[k])*nt[O]+(s[D+1]-nt[k+1])*nt[O+1]+(s[D+2]-nt[k+2])*nt[O+2]+.004;K<0&&(s[D]-=nt[O]*K,s[D+1]-=nt[O+1]*K,s[D+2]-=nt[O+2]*K)}for(let z=0;z<f*3;z++)W=Ke(W,We(s[z]-r[z]))}this.cv=W;for(let z=0;z<f*3;z++)if(!(We(s[z])<9)){this.fresh=!0;return}for(let z=0;z<f;z++)this.local(t,s[z*3],s[z*3+1],s[z*3+2],b),c[z*3]=b[0],c[z*3+1]=b[1],c[z*3+2]=b[2]}write(){this.wrote=!0;let t=this.sk.boneMatrices,{R:e,t:n,D:s,w:r}=this,{N:a,NC:o,NG:l,NP:c,cloth:h,ix:u}=s,d=o*4,f=(g,x,m,p,_,M)=>{let y=g*16;t[y]=x[m],t[y+1]=x[m+3],t[y+2]=x[m+6],t[y+3]=0,t[y+4]=x[m+1],t[y+5]=x[m+4],t[y+6]=x[m+7],t[y+7]=0,t[y+8]=x[m+2],t[y+9]=x[m+5],t[y+10]=x[m+8],t[y+11]=0,t[y+12]=p,t[y+13]=_,t[y+14]=M,t[y+15]=1};for(let g=0;g<a;g++)f(g,e,g*9,n[g*3],n[g*3+1],n[g*3+2]);for(let g=0;g<c;g++){let x=g*3,m=g<d,p=m?g<o:g<d+l,_=m?0:u.chest,M=_*9,y=p?-1:x-(m?o:l)*3,b=h[x]-(p?this.top[x]:h[y]),E=h[x+1]-(p?this.top[x+1]:h[y+1]),C=h[x+2]-(p?this.top[x+2]:h[y+2]);if(vn(ii,e[M]*b+e[M+1]*E+e[M+2]*C,e[M+3]*b+e[M+4]*E+e[M+5]*C,e[M+6]*b+e[M+7]*E+e[M+8]*C),p){let L=this.top,S=m?0:u.head,v=S*9,I=S*3;vn(le,r[x]-(e[v]*L[x]+e[v+1]*L[x+1]+e[v+2]*L[x+2]+n[I]),r[x+1]-(e[v+3]*L[x]+e[v+4]*L[x+1]+e[v+5]*L[x+2]+n[I+1]),r[x+2]-(e[v+6]*L[x]+e[v+7]*L[x+1]+e[v+8]*L[x+2]+n[I+2]))}else vn(le,r[x]-r[y],r[x+1]-r[y+1],r[x+2]-r[y+2]);Ru(nn,Ba(Re,ii,le),0,e,M),f(a+g,nn,0,r[x]-(nn[0]*h[x]+nn[1]*h[x+1]+nn[2]*h[x+2]),r[x+1]-(nn[3]*h[x]+nn[4]*h[x+1]+nn[5]*h[x+2]),r[x+2]-(nn[6]*h[x]+nn[7]*h[x+1]+nn[8]*h[x+2]))}}step(t,e,n,s,r){r>.09&&(r=.09),this.pos&&Ce(t.x-this.pos[0],t.z-this.pos[1])>.5&&(this.fresh=!0),this.time+=r,this.miss=0;let a=n||e,o=Ce(a.x-t.x,a.z-t.z),l=n&&o<.05&&We(Oa(t.r,n.r))<.2&&this.v<.12;if(this.b>.02&&(!n||o>.35||n.h!==this.hand)){this.b=Ke(0,this.b-r/.8),this.v=this.vx=this.vz=0,this.left=0,this.turn=0;let u=this.here||={};u.x=t.x,u.z=t.z,u.r=t.r,a=u}else n&&this.b<.05&&(this.hand=n.h),this.walkTo(t,a,r),(l||n&&this.b>.05)&&(this.b=Rn(1,this.b+r/.8));if(n){let u=1-Fa(-r*6);this.tw+=(n.tw*n.h-this.tw)*u,this.sg+=(n.s-this.sg)*u,this.bd=n.bd,this.lean+=(cn(.62+Rn(.2,n.over*1.5)+(this.need||0),.46,1.02)-this.lean)*u}this.walk+=((this.v>.15?1:0)-this.walk)*(1-Fa(-r*7)),this.feet(t,a,r),s&&(this.cs=s);let c=this.b>0?this.cs:null;return this.b>.9&&n?this.need=cn((this.need||0)+(this.arm2>.49?1:this.arm2<.43?-1:0)*r*.7,-.16,.5):n||(this.need=0),this.pose(t,n,c,r),this.cloth(t,r),this.fresh&&(this.fresh=!1,this.cloth(t,0)),this.write(),this.pos=[t.x,t.z],o>.004||this.swing||We(Oa(t.r,a.r))>.01||(n?this.b<1:this.b>0)||this.cv>.0012?2:1}};var Qs=(i,t,e)=>new F(i,t,e),ka=2.2,Cu=-.8,tr={tee:{n:"تيشيرت",c:[15921386,2237739,11740714,2052008,2059077,14260764]},shirt:{n:"قميص",c:[3885675,15921386,2500654,7021104,4151877,10122832]},stripe:{n:"مقلّم",c:[16777215,16758944,10469631]},jacket:{n:"جاكيت",c:[16777215,16767400,10335456]},suit:{n:"بدلة",c:[16777215,9414360,14201994]},thobe:{n:"ثوب وشماغ",c:[11736605,16052198],cn:["شماغ أحمر","غترة بيضا"]}},Pu={short02:"قصير",short01:"كثيف",short04:"مرجّع"},Lu=[16771544,14726284,12158048,8213048],gp=[15713184,13605488,10447944,6701096];var dp=(i,t,e)=>t.includes(i)?i:e,pp=(i,t)=>Number.isInteger(i)&&i>=0&&i<t?i:0,er=(i,t=0)=>{i=i&&typeof i=="object"?i:{o:["tee","shirt","jacket","stripe"][t%4],c:[3,0,0,0][t%4],h:["short02","short04","short01","short02"][t%4],b:t%2?0:1,s:1};let e=dp(i.o,Object.keys(tr),"tee");return{o:e,c:pp(i.c,tr[e].c.length),h:dp(i.h,Object.keys(Pu),"short02"),b:i.b?1:0,s:pp(i.s,Lu.length)}},Iu=new Map,xp=(i,t)=>{let e=Iu.get(i);return e||(e=t(),Iu.set(i,e),e.catch(()=>Iu.delete(i))),e},mp=i=>xp("b"+i,async()=>{let t="DecompressionStream"in window,e=`img/man-${i}.bin${t?".gz":""}?v=1`,n=await fetch(e);if(!n.ok)throw 0;let s=await(t?new Response(n.body.pipeThrough(new DecompressionStream("gzip"))):n).arrayBuffer(),r=new Uint32Array(s,0,1)[0],a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r))),o=h=>h+(-h&3),l={},c=4+r;for(let[h,u,d]of a){let f=new Ge,g=(M,y,b)=>{let E=new He(new M(s,c,u*y),y,!0);return c+=u*y*M.BYTES_PER_ELEMENT,E},x=g(Int16Array,3),m=g(Int16Array,3),p=g(Int8Array,3),_=g(Int8Array,3);f.setAttribute("position",x),f.setAttribute("normal",p),f.setAttribute("uv",g(Uint16Array,2)),c=o(c),f.setIndex(new He(new Uint16Array(s,c,d),1)),c=o(c+d*2),f.morphAttributes.position=[m],f.morphAttributes.normal=[_],f.boundingSphere=new xn(Qs(0,.42,.1),.75),l[h]=f}return l}),vp=i=>xp("t"+i,()=>new Promise((t,e)=>{let n=new Image;n.onload=()=>{let s=new pn(n);s.colorSpace=an,s.anisotropy=4,s.needsUpdate=!0,t(s)},n.onerror=e,n.src=`img/man-${i}.webp?v=1`})),_p=i=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.fillStyle="#f4efe6",e.fillRect(0,0,128,128),i!==16052198){e.fillStyle="#b3161d";for(let s=0;s<4;s++)for(let r=0;r<4;r++)(r+s)%2&&(e.fillRect(r*32+3,s*32+3,26,26),e.fillRect(r*32-4,s*32+12,40,8),e.fillRect(r*32+12,s*32-4,8,40))}let n=new us(t);return n.colorSpace=an,n.anisotropy=4,n.wrapS=n.wrapT=$n,n.repeat.set(17,13),n},iM=(i,t,e)=>{let n=(u,d)=>{let f=document.createElement("canvas");return f.width=f.height=u,d(f.getContext("2d"),u/1024),f},s=u=>"#"+u.toString(16).padStart(6,"0"),r=i.atlas,a={face:t[0],hand:t[0],eye:t[1],brow:t[2],shoe:t[3]},o=n(1024,u=>{let d=(f,g,x=4)=>{u.fillStyle=g,u.fillRect(f[0]-x,f[1]-x,f[2]+2*x,f[3]+2*x)};d(r.cloth[0],"#f0ece3"),d(r.black[0],"#0d0c0c");for(let f in a){let[g,x]=r[f],m=a[f].image,p=m.width,_=m.height,M=y=>u.drawImage(m,x[0]*p,x[1]*_,(x[2]-x[0])*p,(x[3]-x[1])*_,g[0]-y,g[1]-y,g[2]+2*y,g[3]+2*y);u.save(),u.beginPath(),u.rect(g[0]-2,g[1]-2,g[2]+4,g[3]+4),u.clip(),f!=="brow"&&M(2),M(0),(f==="face"||f==="hand")&&(u.globalCompositeOperation="multiply",d(g,s(Lu[e.s]))),f==="brow"&&(u.globalCompositeOperation="source-in",d(g,"#241a14")),u.restore()}}),l=n(128,(u,d)=>{u.fillStyle="#00eb00",u.fillRect(0,0,128,128);for(let[f,g]of[["face",158],["hand",158],["eye",64],["shoe",140]]){let x=r[f][0];u.fillStyle=`rgb(0,${g},0)`,u.fillRect(x[0]*d,x[1]*d,x[2]*d,x[3]*d)}}),c=new us(o),h=new us(l);return c.colorSpace=an,c.anisotropy=4,c.flipY=h.flipY=!1,[c,h]};async function sM(i,t,e,n){let[s,...r]=await Promise.all([cp(),...[i.b?"beard":"skin","eye","brow","thobe-s"].map(vp)]),[a,o]=iM(s.h,r,i),l=_p(tr.thobe.c[i.c]),c={side:dn,vertexColors:!0,envMapIntensity:1.25},h=new Vs({map:a,roughnessMap:o,roughness:1,alphaTest:.3,...c}),u=new Vs({map:l,roughness:.92,...c}),d=new Sn,f=["body","ghutra"].map((_,M)=>{let y=new ol(s.geo[_],M?u:h);return y.name=_,y.bindMode="detached",y.boundingSphere=new xn(Qs(0,.42,.1),.85),y.scale.setScalar(ka),d.add(y),y}),g=new Dl(s,f[0],e,n),x=new Qt().makeScale(ka,ka,ka);for(let _ of f)_.bind(g.sk,x);let m=t.clone();m.visible=!0;let p=!1;return{g:d,rig:g,cue:m,lod(_){let M=_>(p?2.9:3.2);if(M!==p){p=M;for(let y of f)y.geometry=s.geo[y.name+(M?"2":"")]}},free(){for(let _ of[a,o,l,h,u,g.sk])_.dispose()}}}async function rM(i,t){let e=tr[i.o],n=i.o==="thobe",s=[i.b?"beard":"skin","eye","brow",i.o+"-s",...n?[]:[i.o,i.h]],[r,a,...o]=await Promise.all([mp("head"),mp(i.o),...s.map(vp)]),l=Object.fromEntries(s.map((p,_)=>[p,o[_]])),c=new Sn,h=new Sn;h.scale.setScalar(ka),c.add(h);let u=[],d=(p,_=16777215,M={})=>{let y=new Vs({map:p,color:_,roughness:.92,envMapIntensity:1.25,...M});return u.push(y),y},f=(p,_)=>{if(!p)return;let M=new se(p,_);M.morphTargetInfluences=[0],h.add(M)},g=d(l[s[0]],Lu[i.s],{roughness:.62}),x={alphaTest:.35,side:dn};if(f(r.skin,g),f(a.arms,g),f(r.eyes,d(l.eye,16777215,{roughness:.25})),f(r.brow,d(l.brow,2365972,{alphaTest:.3})),n){let p=_p(e.c[i.c]);u.push(p),f(a.top,d(null,15789283,{side:dn})),f(a.ghutra,d(p,16777215,{side:dn})),f(a.agal,d(null,855052))}else f(a.top,d(l[i.o],e.c[i.c],{side:dn})),f(a.legs,d(l[i.o],i.o==="suit"?e.c[i.c]:16777215)),f(r[i.h],d(l[i.h],7234138,{...x,roughness:.7}));f(a.shoes,d(l[i.o+"-s"],16777215,{roughness:.55}));let m=t.clone();return m.visible=!0,m.position.set(-.232,1.475,.374),m.rotation.set(0,0,0),c.add(m),{g:c,body:h,cue:m,free(){u.forEach(p=>p.dispose())}}}function yp(i,t,e,n,s,r,a){let o=new Map,l=JSON.stringify,c=(b,E)=>Math.atan2(Math.sin(E-b),Math.cos(E-b)),h=null,u=[0,0,0],d=Qs(0,0,0),f=Qs(0,0,0),g=Qs(0,1,0),x={},m=b=>{b.m&&(i.remove(b.m.g),b.m.rig&&i.remove(b.m.cue),b.m.free(),b.m=null)},p=(b,E)=>{let C=l(E);b.k!==C&&(b.k=C,(E.o==="thobe"?sM(E,e(),n,s):rM(E,e())).then(L=>{if(b.k!==C||!o.has(b.id))return L.free();m(b),b.m=L,L.g.visible=!1,i.add(L.g),L.rig&&(L.cue.visible=!1,i.add(L.cue)),r()}).catch(()=>{b.k="",setTimeout(()=>o.get(b.id)===b&&!b.k&&p(b,E),5e3)}))},_=({c:b,ang:E})=>{let C=Math.cos(E),L=Math.sin(E),S=L,v=-C,I=1.28,W=z=>[b.x-C*z+S*.145,b.z-L*z+v*.145];for(;I<1.63;){let[z,D]=W(I-.27);if(Math.abs(z)>n+.2||Math.abs(D)>s+.2)break;I+=.02}let[N,q]=W(I);return{x:N,z:q,r:Math.atan2(C,L)}},M=b=>{let E=b.m,C=Math.hypot(t.position.x-b.x,t.position.z-b.z);E.g.position.set(b.x,Cu,b.z),E.g.rotation.y=b.r,E.g.visible=C>(t.position.y>1.3?.2:.6)&&(t.near<.1||d.set(b.x,.9-.32*b.b,b.z).sub(t.position).dot(t.getWorldDirection(f))>t.near+.1),E.rig&&(E.lod(Math.hypot(C,t.position.y-.2)*Math.tan(t.fov/114.6)/.45),E.g.visible||(E.cue.visible=!1))},y=(b,E,C,L)=>{let S=b.m,v=S.rig,I=h?.id===b.id,W=e(),N=a(),q=null;if(I){let Rt=h.c.x+","+h.c.z+","+h.ang;Rt!==b.sk&&!(L&&b.st)&&(b.sk=Rt,b.st=up(h.c,h.ang,n,s,b.st)),q=b.st}else b.sk=b.st=null;if(b.face!=null?(b.x=b.tx,b.z=b.tz,b.r=b.face,v.spin=!0):v.spin=!1,q&&W.visible){d.set(0,1,0).applyQuaternion(W.quaternion);let Rt=Math.hypot(d.x,d.z)||1;x.x=W.position.x,x.y=W.position.y,x.z=W.position.z,x.dx=d.x,x.dy=d.y,x.dz=d.z,x.cx=h.c.x,x.cz=h.c.z,x.sl=-d.y/Rt,(!L||x.ty==null||x.id!==b.id)&&(x.ty=x.y-((h.c.x-x.x)*d.x/Rt+(h.c.z-x.z)*d.z/Rt)*x.sl,x.id=b.id)}let z=b.goal||={};z.x=b.tx,z.z=b.tz,z.r=b.face!=null?b.face:Math.atan2(-b.tx,-b.tz);let D=1-Math.exp(-E*6),k=I&&(L||v.b>.8)?.8:0,O=b.face!=null?b.x+Math.sin(b.r)*3:I?h.c.x+Math.cos(h.ang)*k:N.x,nt=b.face!=null?b.z+Math.cos(b.r)*3:I?h.c.z+Math.sin(h.ang)*k:N.z;if(v.look[0]+=(O-v.look[0])*D,v.look[1]=b.face!=null?.85:0,v.look[2]+=(nt-v.look[2])*D,!C&&!I&&b.rest&&(b.busy=Math.hypot(z.x-b.x,z.z-b.z)>.004,!b.busy))return!1;let K=v.step(b,z,q,q&&x.id===b.id?x:null,E);b.b=v.b,b.rest=K<2;let lt=S.cue,ht=!L||v.b>.98||!I;return lt.visible=ht,ht&&(lt.position.fromArray(v.cue.p),lt.quaternion.setFromUnitVectors(g,f.fromArray(v.cue.d)),I&&(W.visible=!1)),K>1};return{men:o,person(b,E,C,L,S,v){let I=o.get(b);return I||(I={id:b,x:E,z:C,r:Math.atan2(-E,-C),b:0,k:""},o.set(b,I)),Object.assign(I,{tx:E,tz:C,n:L,face:v}),p(I,S),I},shooter(b,E){h=b&&o.has(b)?{id:b,...E}:null},ready(b){let E=o.get(b);return!E||!E.m||E.b>(E.m.rig?.995:.85)},step(b,E=!0,C=!1){let L=!1,S=1-Math.exp(-b*5);for(let v of o.values()){if(v.m?.rig){let lt=e(),ht=lt.visible;L=y(v,b,E,C)||L,M(v),h?.id===v.id&&!v.m.g.visible&&(lt.visible=ht);continue}let I=h?.id===v.id?_(h):null,W=I?I.x:v.tx,N=I?I.z:v.tz,q=Math.hypot(W-v.x,N-v.z),z=I&&q<.3?1:0;if(q>.004)if(L=!0,q<.45||v.face!=null){let lt=1-Math.exp(-b*8);v.x+=(W-v.x)*lt,v.z+=(N-v.z)*lt}else{let lt=Math.atan2(v.z/(s+.2),v.x/(n+.2)),ht=Math.atan2(N/(s+.2),W/(n+.2)),Rt=Math.hypot(v.x/(n+.2),v.z/(s+.2)),tt=Math.hypot(W/(n+.2),N/(s+.2)),dt=c(lt,ht),Tt=lt+Math.sign(dt)*Math.min(Math.abs(dt),1.9*b),it=Rt+(Math.max(tt,Math.abs(dt)>.5?1.32:1.1)-Rt)*S;v.x=Math.cos(Tt)*it*(n+.2),v.z=Math.sin(Tt)*it*(s+.2)}let D=v.face!=null?v.face:z||I&&q<.6?I.r:Math.atan2(-v.x,-v.z),k=c(v.r,D);Math.abs(k)>.002&&(L=!0,v.r+=k*(1-Math.exp(-b*(v.b>.5?14:8))));let O=v.b+Math.max(-b*2.6,Math.min(b*2.6,z-v.b));O!==v.b&&(L=!0,v.b=O);let nt=v.m;if(!nt)continue;let K=v.b*v.b*(3-2*v.b);for(let lt of nt.body.children)lt.morphTargetInfluences[0]=K;nt.cue.visible=v.b<.05,M(v)}return L},tags(){let b=[];for(let[E,C]of o){if(!C.m?.g.visible||!C.n)continue;let L=Math.sin(C.r),S=Math.cos(C.r),v=C.m.rig?.at(C.m.rig.D.ix.head,u),I=(v?Qs(C.x+v[0]*S+v[2]*L,Cu+v[1]+.3,C.z-v[0]*L+v[2]*S):Qs(C.x+(L*.48+S*-.2)*C.b,Cu+1.9-C.b*.36,C.z+(S*.48+L*.2)*C.b)).project(t);I.z<1&&Math.abs(I.x)<1.1&&Math.abs(I.y)<1.1&&b.push({id:E,n:C.n,x:(I.x+1)/2,y:(1-I.y)/2})}return b},leave(b){for(let[E,C]of o)(!b||E===b)&&(o.delete(E),m(C));(!b||h?.id===b)&&(h=null)}}}var Du=()=>({value:Array.from({length:16},()=>new ue)}),hn={uRf:{value:1},uC:Du(),uY:Du(),uZ:Du(),uB:{value:Array.from({length:16},()=>new ue)},uN:{value:16},uLp:{value:[new F,new F,new F]},uLc:{value:new $t},uAm:{value:new $t},uSoft:{value:9},uCl:{value:new $t},uFelt:{value:null},uPk:{value:Array.from({length:6},()=>new F)}},Mp=`
uniform vec4 uB[16];uniform vec3 uLp[3];uniform vec3 uLc,uAm,uCl;uniform float uSoft;uniform vec3 uPk[6];
float ballAO(vec3 p,vec3 n){float a=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05||l2<b.w*b.w*1.03&&dot(n,d)<0.)continue;float l=sqrt(l2);a*=1.-clamp(dot(n,d)/l,0.,1.)*min(1.,b.w*b.w/l2)*.96;}return a;}
// نفس نتيجة ballAO و ballSh للمبات الثلاث، بدورة وحدة. الكور الموجودة أول القائمة
vec4 ballAll(vec3 p,vec3 n){vec3 r0=normalize(uLp[0]-p),r1=normalize(uLp[1]-p),r2=normalize(uLp[2]-p);vec4 o=vec4(1.);for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05)continue;float w2=b.w*b.w;
 if(!(l2<w2*1.03&&dot(n,d)<0.))o.w*=1.-clamp(dot(n,d)/sqrt(l2),0.,1.)*min(1.,w2/l2)*.96;
 if(l2<=.045){vec3 q=-vec3(dot(d,r0),dot(d,r1),dot(d,r2)),h=q*q-(l2-w2),e=-b.w+sqrt(max(vec3(0.),w2-h)),t=-q-sqrt(max(vec3(0.),h));o.xyz*=mix(vec3(1.),smoothstep(vec3(-.12),vec3(1.),1.4*uSoft*e/max(t,vec3(1e-5))+.25),step(vec3(1e-5),t));}}return o;}
float ballSh(vec3 p,vec3 lp){vec3 rd=normalize(lp-p);float s=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 oc=p-b.xyz;float c2=dot(oc,oc);if(c2>.045)continue;float q=dot(oc,rd),c=c2-b.w*b.w,h=q*q-c;float d=-b.w+sqrt(max(0.,b.w*b.w-h)),t=-q-sqrt(max(0.,h));if(t>0.)s*=smoothstep(-.12,1.,1.4*uSoft*d/t+.25);}return s;}
`,aM="varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",bp=()=>new Jn({uniforms:{...hn},vertexShader:aM,fragmentShader:Mp+`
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
 gl_FragColor=vec4(c,1.);}`.replace(/L_/g,1.12.toFixed(4)).replace(/W_/g,.56.toFixed(4))}),oM=`uniform float uRf;uniform vec4 uC[16],uY[16],uZ[16];
vec4 ballRef(vec3 p,vec3 r,float px,out float ao){ao=1.;float tm=1e5,cv=0.;int id=-1;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float q=dot(d,r);if(q<=0.)continue;float l2=dot(d,d),w2=b.w*b.w,h2=l2-q*q;
 if(l2<.05)ao*=1.-q/sqrt(l2)*min(1.,w2/l2)*.96;if(h2>=w2||q>=tm)continue;tm=q;id=i;cv=smoothstep(0.,clamp(q*px,.0004,b.w*.6),b.w-sqrt(h2));}
 if(id<0)return vec4(0.);vec4 b=uB[id],k=uC[id];vec3 o=p-b.xyz;float q=dot(o,r);vec3 h=p+r*(-q-sqrt(max(0.,q*q-dot(o,o)+b.w*b.w))),n=(h-b.xyz)/b.w;
 float ny=abs(dot(n,uY[id].xyz)),nz=abs(dot(n,uZ[id].xyz)),e=clamp(tm*px/b.w,.02,.5);vec3 wh=vec3(.93,.875,.74),c=k.rgb;if(k.w>.5)c=mix(c,wh,smoothstep(.689-e,.689+e,ny));if(k.w>-.5)c=mix(c,wh,smoothstep(.857-e*.5,.857+e*.5,nz));
 float g=smoothstep(-1.,.35,n.y);vec3 li=uAm*3.,gl=vec3(0.),m=reflect(r,n);for(int i=0;i<3;i++){vec3 l=uLp[i]-h;float d2=dot(l,l);l/=sqrt(d2);li+=uLc*.92*max(0.,dot(n,l))/d2;gl+=uLc*smoothstep(.985,.998,dot(m,l));}
 return vec4(c*(li*mix(.22,1.,g)+uCl*uLc*.16*(1.-g))+gl*1.5,cv);}
`;function Sp(i){let t=new Hs({map:i,roughness:.16,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1,ior:1.52});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,hn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`+Mp+oM).replace("#include <opaque_fragment>",`
 {vec3 n=normalize(vBn),v=normalize(cameraPosition-vBw),r=reflect(-v,n);float ao=ballAO(vBw,n);float g=smoothstep(-1.,.35,n.y);float gao=mix(.22,1.,g)*mix(.45,1.,ao);
 float up=smoothstep(-.75,.12,r.y);vec3 dfl=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse;
 float cr,nv=max(.08,dot(n,v));vec4 rf=vec4(0.);if(uRf>.5)rf=ballRef(vBw,r,distance(cameraPosition,vBw)*.085/nv,cr);else cr=ballAO(vBw,r);
 vec3 bounce=uCl*diffuseColor.rgb*uLc*.16*(1.-g)*ao;
 outgoingLight=dfl*gao+bounce+(outgoingLight-dfl-0.*n)*mix(.3,1.,up)*mix(.35,1.,cr)*(1.-rf.w)+rf.rgb*rf.w*(.115+.86*pow(1.-nv,5.));}
#include <opaque_fragment>`)},t}function Uu(i,t={}){i&&(i.wrapS=i.wrapT=$n);let e=new Hs({map:i,roughness:.42,clearcoat:.85,clearcoatRoughness:.09,...t});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,hn),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`).replace("#include <opaque_fragment>",`{vec3 dd=reflectedLight.directDiffuse,df=dd+reflectedLight.indirectDiffuse,sp=max(vec3(0.),outgoingLight-df);float side=smoothstep(.75,.2,vBn.y);
 df=mix(df,dd+diffuseColor.rgb*vec3(.2,.15,.1),side);sp=mix(sp,vec3(dot(sp,vec3(.33)))*.25,side);sp=sp/(1.+max(sp.r,max(sp.g,sp.b))*1.1);outgoingLight=df+sp;}
#include <opaque_fragment>`),i&&(n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`{float ax=abs(vBw.x)-${1.12.toFixed(3)},az=abs(vBw.z)-${.56.toFixed(3)};bool lng=az>ax;vec2 q=lng?vec2(vBw.x*.62+(vBw.z>0.?.37:0.),(vBw.z+vBw.y*sign(vBw.z)*-1.)*2.4):vec2(vBw.z*.62+(vBw.x>0.?.61:.13),(vBw.x+vBw.y*sign(vBw.x)*-1.)*2.4);vec4 t=texture2D(map,q);diffuseColor*=t;float mt=abs(ax-az);if(vBn.y>.5)diffuseColor.rgb*=mix(.45,1.,smoothstep(0.,.0016,mt));float un=smoothstep(-.02,-.2,vBw.y);diffuseColor.rgb*=1.-.6*un;}`))},e}var lM="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",Ul=class{constructor(t){this.gl=t;let e=(r,a)=>{let o=new gi(4,4,{type:Xs,samples:a||0,depthBuffer:!!r,minFilter:Un,magFilter:Un});return r&&(o.depthTexture=new kr(4,4,$i)),o};this.main=e(1,4),this.a=e(),this.b=e(),this.g1=e(),this.g2=e(),this.g3=e(),this.g4=e(),this.cam=new Aa(-1,1,1,-1,0,1),this.quad=new se(new Ci(2,2)),this.sc=new Vr,this.sc.add(this.quad),this.quad.frustumCulled=!1;let n=(r,a)=>new Jn({uniforms:Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{value:l}])),vertexShader:lM,fragmentShader:"varying vec2 vU;"+a,depthTest:!1,depthWrite:!1}),s="uniform sampler2D tD;uniform float n,f,zf,zr;float vz(vec2 u){float d=texture2D(tD,u).r;return n*f/(f-d*(f-n));}float coc(vec2 u){return clamp((vz(u)-zf)/zr,0.,1.);}";this.down=n({t:null,tD:null,n:0,f:0,zf:0,zr:1},s+"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;gl_FragColor=vec4(min(c,vec3(9.)),coc(vU));}"),this.blur=n({t:null,px:new Mt,r:9},"uniform sampler2D t;uniform vec2 px;uniform float r;void main(){vec4 c=texture2D(t,vU);float R=c.a*r;vec3 s=c.rgb;float w=1.;if(R>.4)for(int i=1;i<20;i++){float k=float(i),q=sqrt(k/20.)*R,a=k*2.39996;vec4 e=texture2D(t,vU+vec2(cos(a),sin(a))*q*px);float g=smoothstep(q-1.5,q+.5,e.a*r);s+=e.rgb*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}"),this.bright=n({t:null},"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l)*min(1.,5./max(l,.01)),1.);}"),this.gauss=n({t:null,d:new Mt},"uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+d*1.41).rgb+texture2D(t,vU-d*1.41).rgb)*.297;s+=(texture2D(t,vU+d*3.29).rgb+texture2D(t,vU-d*3.29).rgb)*.0945;s+=(texture2D(t,vU+d*5.2).rgb+texture2D(t,vU-d*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}"),this.fin=n({t:null,tB:null,tG:null,tH:null,tD:null,n:0,f:0,zf:0,zr:1,ex:1,tm:0,sat:1.16},s+`uniform sampler2D t,tB,tG,tH;uniform float ex,tm,sat;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(t,vU).rgb;vec4 b=texture2D(tB,vU);vec2 e=vec2(dFdx(vU.x),dFdy(vU.y))*.9;float k=0.;for(int i=0;i<4;i++){k+=smoothstep(.02,.2,coc(vU+(i==1?vec2(-1.,.4)*e:i==2?vec2(.4,1.)*e:i==0?vec2(-.4,-1.)*e:vec2(1.,-.4)*e)));}c=mix(c,b.rgb,k*.25);c+=texture2D(tG,vU).rgb*.1+texture2D(tH,vU).rgb*.16;
 vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));c=aces(c);c=pow(c,vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`)}size(t,e,n){let s=Math.round(t*n),r=Math.round(e*n);this.w=s,this.h=r,this.main.setSize(s,r);let a=o=>[Math.max(2,s>>o),Math.max(2,r>>o)];this.a.setSize(...a(1)),this.b.setSize(...a(1)),this.g1.setSize(...a(2)),this.g2.setSize(...a(2)),this.g3.setSize(...a(4)),this.g4.setSize(...a(4))}pass(t,e){this.quad.material=t,this.gl.setRenderTarget(e),this.gl.render(this.sc,this.cam)}render(t,e,n,s,r,a){let o=this.gl,l=(f,g)=>{for(let x in g)f.uniforms[x].value=g[x];return f},c={tD:this.main.depthTexture,n:e.near,f:e.far,zf:n,zr:s},h=this.a.height;o.setRenderTarget(this.main),o.render(t,e),this.pass(l(this.down,{t:this.main.texture,...c}),this.a),this.blur.uniforms.px.value.set(1/this.a.width,1/h),this.pass(l(this.blur,{t:this.a.texture,r:h*.0135}),this.b),this.pass(l(this.blur,{t:this.b.texture,r:h*.0045}),this.a);let u=(f,g,x)=>{this.pass(l(this.bright,{t:x}),f)};this.pass(l(this.bright,{t:this.a.texture}),this.g1);let d=(f,g,x)=>{this.gauss.uniforms.d.value.set(x/f.width,0),this.pass(l(this.gauss,{t:f.texture}),g),this.gauss.uniforms.d.value.set(0,x/f.height),this.pass(l(this.gauss,{t:g.texture}),f)};d(this.g1,this.g2,1.4),this.gauss.uniforms.d.value.set(1/this.g3.width,0),this.pass(l(this.gauss,{t:this.g1.texture}),this.g3),d(this.g3,this.g4,1.3),d(this.g3,this.g4,2.2),this.pass(l(this.fin,{t:this.main.texture,tB:this.a.texture,tG:this.g1.texture,tH:this.g3.texture,...c,ex:r,tm:a%10}),null)}};function wp(i,t,e,n){let s=t.width,r=t.height,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);let l=o.getImageData(0,0,s,r).data,c=new Float32Array(s*r*4),h=Float32Array.from({length:256},(g,x)=>x?Math.pow(2,x/255*16-9):0);for(let g=0;g<r;g++){let x=(.5-(g+.5)/r)*Math.PI,m=Math.sin(x),p=Math.cos(x);for(let _=0;_<s;_++){let M=(g*s+_)*4,y=((r-1-g)*s+_)*4,b=h[l[M]],E=h[l[M+1]],C=h[l[M+2]];if(m<0){let L=((_+.5)/s-.5)*2*Math.PI,S=.147/-m,v=Math.cos(L)*p*S,I=Math.sin(L)*p*S;Math.abs(v)<1.12&&Math.abs(I)<.56&&(b*=e.r*4,E*=e.g*4,C*=e.b*4)}c[y]=b*n[0],c[y+1]=E*n[1],c[y+2]=C*n[2],c[y+3]=1}}let u=new Hr(c,s,r,Nn,Xn);u.mapping=Sa,u.colorSpace=Ii,u.minFilter=u.magFilter=Un,u.needsUpdate=!0;let d=new Br(i),f=d.fromEquirectangular(u);return d.dispose(),u.dispose(),f}var Nl=.05,Ze=(i,t,e)=>new F(i,t,e),$r={green:748344,blue:675776,wine:9179433,camel:11040314},Yr=[16249312,15904e3,737198,13834002,5053324,15882752,27448,7997976,657932],cM="٠١٢٣٤٥٦٧٨٩",Bn=i=>String(i).replace(/\d/g,t=>cM[t]),ps=i=>"#"+i.toString(16).padStart(6,"0"),Nu=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},zu=(i,t=0,e=t)=>{let n=new us(i);return n.colorSpace=an,n.anisotropy=4,t&&(n.wrapS=n.wrapT=$n,n.repeat.set(t,e)),n};function Tp(i){return zu(Nu(1024,512,(t,e,n)=>{t.scale(2,2),e/=2,n/=2;let s=ps(Yr[i>8?i-8:i]);if(t.fillStyle=i>8||!i?ps(Yr[0]):s,t.fillRect(0,0,e,n),i>8&&(t.fillStyle=s,t.fillRect(0,66,e,124)),!i){t.fillStyle="#c9302c";for(let[r,a]of[[128,128],[384,128],[0,128],[512,128],[256,128]])t.beginPath(),t.arc(r,a,9,0,7),t.fill();return}for(let r of[128,384])t.fillStyle="#f8f3e6",t.beginPath(),t.arc(r,128,44,0,7),t.fill(),t.fillStyle="#17171b",t.font=`700 ${i>9?52:64}px Marhey, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(Bn(i),r,132)}))}var On=Math.PI,zl={yard:{p:[[-.72,1.16,0],[0,1.16,0],[.72,1.16,0]],c:[1,.87,.7],wb:[.8,.98,1.25],k:1.02,soft:7,am:[.05,.036,.024],ex:1.12,e:1.25},hall:{p:[[-.75,1.24,0],[0,1.24,0],[.75,1.24,0]],c:[.92,.96,1],wb:[1.05,1,.92],k:.95,soft:4.5,am:[.03,.045,.08],ex:1.1,e:1.25}},Fl=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i}),Va=(i,t={})=>{let e=new pn(i);return e.colorSpace=an,e.anisotropy=8,e.needsUpdate=!0,Object.assign(e,t)},hM=Array.from({length:16},(i,t)=>{let e=new $t(Yr[t>8?t-8:t]);return new ue(e.r,e.g,e.b,t?+(t>8):-1)});function Ep(i){let t=new al({canvas:i,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.toneMapping=Ai,t.outputColorSpace=Ii;let e=new Vr,n=new bn(46,1,.03,14),s=new Ul(t),r=Math.min(1.5,devicePixelRatio||1),a=0,o=0;e.background=new $t(328450);let l=null,c=null,h=null,u=bp(),d=zl.yard,f=[2.6,1.8],g=new Map,x={},m={},p=(V,U=16777215)=>{let X=new Hs({color:U,...V});return X.envMap=h,X},_=V=>{e.remove(V),V.traverse(U=>U.geometry?.dispose())},M=async V=>x[V]||=await Fl("img/"+V+".webp");function y(V){l&&_(l),l=new Sn;let U=Yi(V.pocket),X=V.place==="hall",P=Pt=>(l.add(Pt),Pt);it.pk=U.pockets,hn.uCl.value.set($r[V.cloth]||$r.green),U.pockets.forEach((Pt,he)=>hn.uPk.value[he].set(Pt.x,Pt.z,Pt.r));let G=new Bs,R=1.12+.11,ft=.56+.125;G.moveTo(-R,-ft),G.lineTo(R,-ft),G.lineTo(R,ft),G.lineTo(-R,ft),G.closePath();for(let Pt of U.pockets){let he=new Fs;he.absarc(Pt.x,Pt.z,Pt.r,0,On*2),G.holes.push(he)}let Z=new yl(G,48);Z.rotateX(-On/2),P(new se(Z,u));let at=Pt=>new Qn({color:16777215,transparent:!0,opacity:Pt,depthWrite:!1}),ot=P(new se(new Ci(.0028,.56*2-.004),at(.16)));ot.rotation.x=-On/2,ot.position.set(-1.12/2,6e-4,0);let xt=P(new se(new Os(.0075,24),at(.4)));xt.rotation.x=-On/2,xt.position.set(1.12/2,6e-4,0);let ct=[],A=Ze(0,0,0),w=(...Pt)=>{for(let he=0;he<Pt.length;he+=3){let[De,pe,we]=Pt.slice(he,he+3),be=Ze(...pe).sub(Ze(...De)).cross(Ze(...we).sub(Ze(...De))),rn=Ze(...De).add(Ze(...pe)).add(Ze(...we)).divideScalar(3).sub(A);be.dot(rn)<0&&([pe,we]=[we,pe]),ct.push(...De,...pe,...we)}},J=[[.017,0],[.004,.024],[8e-4,.029],[0,.0325],[.0012,.036],[.0045,.0385],[.011,.0402]],rt=J.length-1;for(let Pt of U.cush){let he=Math.abs(Math.abs(Pt[1][1])-.56)<1e-6&&Math.abs(Math.abs(Pt[2][1])-.56)<1e-6,De=Math.sign(he?Pt[1][1]:Pt[1][0]),pe=(Pt[1][0]+Pt[2][0])/2,we=(Pt[1][1]+Pt[2][1])/2,be=(T,B)=>he?[T[0],J[B][1],T[1]+De*J[B][0]]:[T[0]+De*J[B][0],J[B][1],T[1]],rn=T=>he?[T[0],.0435,De*(.56+Nl+.004)]:[De*(1.12+Nl+.004),.0435,T[1]];for(let T=0;T<3;T++){A=T===1?he?Ze(pe,.012,we+De*.03):Ze(pe+De*.03,.012,we):Ze(...he?[Pt[1+(T>0)][0]*.6+pe*.4,.012,De*(.56+.045)]:[De*(1.12+.045),.012,Pt[1+(T>0)][1]*.6+we*.4]);for(let B=0;B<rt;B++)w(be(Pt[T],B),be(Pt[T+1],B),be(Pt[T+1],B+1),be(Pt[T],B),be(Pt[T+1],B+1),be(Pt[T],B+1));w(be(Pt[T],rt),be(Pt[T+1],rt),rn(Pt[T+1]),be(Pt[T],rt),rn(Pt[T+1]),rn(Pt[T]))}}let pt=new Ge;pt.setAttribute("position",new fe(ct,3)),pt.computeVertexNormals();{let Pt=pt.attributes.normal,he=new Map,De=we=>[0,1,2].map(be=>Math.round(ct[we*3+be]*5e4)).join();for(let we=0;we<Pt.count;we++){let be=De(we);(he.get(be)||he.set(be,[]).get(be)).push(we)}let pe=Pt.array.slice();for(let we of he.values())for(let be of we){let rn=0,T=0,B=0;for(let Q of we)pe[be*3]*pe[Q*3]+pe[be*3+1]*pe[Q*3+1]+pe[be*3+2]*pe[Q*3+2]>.55&&(rn+=pe[Q*3],T+=pe[Q*3+1],B+=pe[Q*3+2]);let j=Math.hypot(rn,T,B)||1;Pt.setXYZ(be,rn/j,T/j,B/j)}}P(new se(pt,u));let st=1.12+Nl,Et=.56+Nl,yt=1.12+.172,St=.56+.172,Bt=.1,gt=new Bs;gt.moveTo(-yt+Bt,-St),gt.lineTo(yt-Bt,-St),gt.absarc(yt-Bt,-St+Bt,Bt,-On/2,0),gt.lineTo(yt,St-Bt),gt.absarc(yt-Bt,St-Bt,Bt,0,On/2),gt.lineTo(-yt+Bt,St),gt.absarc(-yt+Bt,St-Bt,Bt,On/2,On),gt.lineTo(-yt,-St+Bt),gt.absarc(-yt+Bt,-St+Bt,Bt,On,1.5*On);let wt=U.pockets[5],Ft=U.pockets[3],Wt=wt.r+.003,Ut=Ft.r+.003,ee=wt.z-Math.sqrt(Wt*Wt-(st-wt.x)**2),Kt=wt.x-Math.sqrt(Wt*Wt-(Et-wt.z)**2),me=Math.atan2(ee-wt.z,st-wt.x),H=Math.atan2(Et-wt.z,Kt-wt.x),It=Math.sqrt(Ut*Ut-(Et-Ft.z)**2),et=Math.atan2(Et-Ft.z,It),ut=On,At=new Fs;At.moveTo(st,-ee),At.lineTo(st,ee),At.absarc(wt.x,wt.z,Wt,me,H),At.absarc(0,Ft.z,Ut,et,ut-et),At.absarc(-wt.x,wt.z,Wt,ut-H,ut-me),At.absarc(-wt.x,-wt.z,Wt,ut+me,ut+H),At.absarc(0,-Ft.z,Ut,ut+et,2*ut-et),At.absarc(wt.x,-wt.z,Wt,2*ut-H,2*ut-me),At.closePath(),gt.holes.push(At);let Dt=X?m.lac||=Uu(null,{color:1053466,roughness:.4,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:.6}):m.wood,Yt=new _l(gt,{depth:.186,bevelEnabled:!0,bevelThickness:.011,bevelSize:.01,bevelOffset:-.01,bevelSegments:5,curveSegments:24});Yt.rotateX(-ut/2),Yt.translate(0,-.15,0);let qe=P(new se(Yt,Dt));((Pt,he,De,pe,we,be)=>{let rn=P(new se(new hs(Pt,he,De),Dt));return rn.position.set(pe,we,be),rn})(yt*2-.14,.1,St*2-.14,0,-.2,0);for(let Pt of[-1,1])for(let he of[-1,1])P(new se(new Pa([[.055,-.8],[.062,-.76],[.045,-.73],[.05,-.6],[.072,-.42],[.07,-.34],[.052,-.31],[.08,-.28],[.085,-.24]].map(pe=>new Mt(...pe)),24),Dt)).position.set(Pt*(1.12-.12),0,he*(.56-.05));let Me=new Qn({color:131586,side:dn}),Vn=p(X?{roughness:.22,metalness:1}:{roughness:.48,clearcoat:.35,clearcoatRoughness:.4,map:m.leather,bumpMap:m.leather,bumpScale:1.6},X?10135224:6962204),hi=p({roughness:.2,metalness:1},X?13161702:14263361);for(let Pt of U.pockets){P(new se(new vl(Pt.r+.0015,Pt.r*.85,.2,36,1,!0),Me)).position.set(Pt.x,-.1005,Pt.z);let De=P(new se(new Os(Pt.r,24),Me));De.rotation.x=-ut/2,De.position.set(Pt.x,-.14,Pt.z);let pe=Pt.x?Math.atan2(Pt.z,Pt.x)*0+Math.atan2(Math.sign(Pt.z),Math.sign(Pt.x)):Math.sign(Pt.z)*ut/2,we=Pt.x?(H-me)/2+.02:ut/2-et+.04,be=new Ml(Pt.r+.0125,.0135,14,44,we*2);be.scale(1,1,.95);let rn=P(new se(be,Vn));rn.rotation.set(ut/2,0,0),rn.position.set(Pt.x,.0435,Pt.z),be.rotateZ(pe-we);for(let T of[-1,1]){let B=pe+T*we*.985,j=P(new se(new Na(.0145,20,14),hi));j.scale.set(1,.95,1),j.position.set(Pt.x+Math.cos(B)*(Pt.r+.0125),.0435,Pt.z+Math.sin(B)*(Pt.r+.0125))}}let sa=new Os(.0068,4);sa.scale(.72,1,1);let cr=new hl(sa,p({roughness:.2,clearcoat:1,clearcoatRoughness:.05},15985366),18),Si=new Qt,ra=new Yn().setFromEuler(new Zn(-ut/2,0,0)),mo=new Yn().setFromEuler(new Zn(-ut/2,0,ut/2)),aa=0,ws=.0474;for(let Pt of[-1,1])for(let he of[-.75,-.5,-.25,.25,.5,.75])cr.setMatrixAt(aa++,Si.compose(Ze(he*1.12,ws,Pt*(.56+.112)),ra,Ze(1,1,1)));for(let Pt of[-1,1])for(let he of[-.5,0,.5])cr.setMatrixAt(aa++,Si.compose(Ze(Pt*(1.12+.112),ws,he*.56),mo,Ze(1,1,1)));if(P(cr),X){let Pt=new Qn({color:new $t(.35,.72,1.5).multiplyScalar(2.4)}),he=(pe,we,be,rn,T,B)=>{P(new se(new hs(pe,we,be),Pt)).position.set(rn,T,B)},De=1.12-U.s-.13;for(let pe of[-1,1])for(let we of[-1,1])he(De,.003,.004,we*(U.s+.04+De/2),.0465,pe*(.56+.066));for(let pe of[-1,1])he(.004,.003,.56*2-.22,pe*(1.12+.066),.0465,0)}e.add(l)}let b=async(V,U)=>{let X=`img/${U}-${V}.bin`,P="DecompressionStream"in window,G=await fetch(P?X+".gz":X);if(!G.ok)throw 0;let R=await(P?new Response(G.body.pipeThrough(new DecompressionStream("gzip"))):G).arrayBuffer(),[ft,Z]=new Uint32Array(R,0,2),at=new Ge;at.setAttribute("position",new He(new Int16Array(R,8,ft*3),3,!0));let ot=8+ft*6;return V==="glow"?at.setAttribute("color",new He(new Uint16Array(R,ot,ft*3),3,!0)):at.setAttribute("uv",new He(new Uint16Array(R,ot,ft*2),2,!0)),at.setIndex(new He(new Uint32Array(R,Math.ceil((ot+ft*(V==="glow"?6:4))/4)*4,Z),1)),at.boundingSphere=new xn(Ze(0,0,0),1.4),at},E={value:0},C=V=>{V.uniforms.uCut=E,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCw;`).replace("#include <project_vertex>",`#include <project_vertex>
vCw=(modelMatrix*vec4(transformed,1.)).xyz;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCw;uniform float uCut;`).replace("#include <map_fragment>",`if(uCut>.5&&vCw.y>.8&&abs(vCw.x)<1.6&&abs(vCw.z)<.75)discard;
#include <map_fragment>`)};async function L(V){let[U,X,P,G,R,ft]=await Promise.all([Fl(`img/${V}-pano.webp`),Fl(`img/${V}-floor.webp`),Fl(`img/${V}-walls.webp`),b("floor",V),b("walls",V),b("glow",V)]);if(it.pl!==V)return;c&&(c.traverse(at=>{at.geometry?.dispose(),at.material?.map?.dispose(),at.material?.dispose()}),e.remove(c)),c=new Sn,c.scale.setScalar(4.5),d=zl[V],it.pan=U;for(let[at,ot]of[[G,X],[R,P]]){let xt=new se(at,new Qn({map:Va(ot,{anisotropy:4}),color:new $t(2,2,2).multiplyScalar(V==="yard"?1.9:2.1),side:dn}));xt.material.onBeforeCompile=C,xt.frustumCulled=!1,c.add(xt)}let Z=new se(ft,new Qn({vertexColors:!0,color:new $t(13,13,13)}));if(Z.material.onBeforeCompile=C,Z.frustumCulled=!1,c.add(Z),V==="hall"){let at=Nu(1024,384,(xt,ct,A)=>{xt.font="700 230px Marhey, sans-serif",xt.textAlign="center",xt.textBaseline="middle",xt.direction="rtl",xt.lineJoin="round",xt.fillStyle="#000",xt.fillRect(0,0,ct,A);for(let[w,J,rt]of[[50,"#123c7a",16],[18,"#4a90ff",11],[0,"#f2f8ff",6]])xt.shadowBlur=w,xt.shadowColor="#2f7dff",xt.strokeStyle=J,xt.lineWidth=rt,xt.strokeText("بلياردو",ct/2,A/2)}),ot=new Qn({map:zu(at),blending:Jo,transparent:!0,depthWrite:!1,color:new $t(1.7,2,2.6)});for(let xt of[-1,1]){let ct=new se(new Ci(2.1,.79),ot);ct.scale.setScalar(1/4.5),ct.position.set(xt*3.5/4.5,.6/4.5,0),ct.rotation.y=-xt*On/2,c.add(ct)}}e.add(c)}let S=[0,1,2].map(()=>{let V=new Sl(16777215,1,0,2);return e.add(V),V}),v=V=>{d=zl[V.place]||zl.yard,d.p.forEach((X,P)=>hn.uLp.value[P].set(...X)),hn.uLc.value.setRGB(...d.c).multiplyScalar(d.k),hn.uAm.value.setRGB(...d.am),hn.uSoft.value=d.soft,S.forEach((X,P)=>{X.position.set(...d.p[P]),X.color.setRGB(...d.c),X.intensity=d.k*2.9});let U=h;h=wp(t,it.pan,new $t($r[V.cloth]||$r.green),d.wb),e.environment=h.texture,e.environmentIntensity=d.e,U?.dispose(),h=h},I=new Na(.028575,56,40),W=V=>{let U=g.get(V);return U||(U=new se(I,Sp(Tp(V))),U.userData.id=V,e.add(U),g.set(V,U)),U};for(let V=0;V<16;V++)W(V).visible=!1;let N=new Sn,q=()=>{let V=(P,G)=>{let R=new Pa(P.map(([Z,at])=>new Mt(Z,-at)).reverse(),32),ft=new se(R,G);N.add(ft)},U=zu(Nu(1024,2048,(P,G,R)=>{P.drawImage(x.wood,0,0,2048,512,0,0,G,R),P.save(),P.translate(G/2,R/2),P.rotate(On/2),P.filter="none",P.drawImage(x.wood,-R/2,-G/2,R,G),P.restore(),P.fillStyle="rgba(26,6,2,.35)",P.fillRect(0,0,G,R);let ft=(Z,at,ot,xt,ct)=>{P.fillStyle=ct,P.beginPath(),P.moveTo(Z-xt,at),P.lineTo(Z+xt,at),P.lineTo(Z,ot),P.fill()};for(let Z=0;Z<4;Z++){let at=(Z+.5)*G/4;ft(at,0,820,118,"#efe2c4"),ft(at,0,770,106,"#0f0b0a"),ft(at,0,560,74,"#a3231c"),ft(at,0,500,62,"#0f0b0a")}P.fillStyle="#0c0a0a",P.fillRect(0,960,G,560);for(let Z=0;Z<2600;Z++)P.fillStyle=`rgba(${Math.random()<.5?"235,225,205":"60,50,48"},${Math.random()*.5})`,P.fillRect(Math.random()*G,960+Math.random()*560,5,2);P.fillStyle="#efe2c4";for(let Z of[940,952,1520,1532])P.fillRect(0,Z,G,6);for(let Z=0;Z<8;Z++){let at=(Z+.5)*G/8;P.fillStyle="#efe2c4",P.beginPath(),P.moveTo(at-52,1860),P.lineTo(at+52,1860),P.lineTo(at,1660),P.fill(),P.fillStyle="#a3231c",P.beginPath(),P.moveTo(at-32,1850),P.lineTo(at+32,1850),P.lineTo(at,1722),P.fill()}P.fillStyle="#efe2c4",P.fillRect(0,1870,G,8),P.fillStyle="#0c0a0a",P.fillRect(0,1930,G,118)})),X=Va(x.maple,{wrapS:$n,wrapT:$n,rotation:On/2});X.repeat.set(1.4,.45),U.anisotropy=8,V([[0,-.0022],[.003,-.002],[.0052,-8e-4],[.0062,.001],[.0063,.008]],p({roughness:1},3112900)),V([[.0063,.008],[.0064,.011]],p({roughness:.8},4860440)),V([[.0064,.011],[.0065,.034]],p({roughness:.28,clearcoat:1,clearcoatRoughness:.1},16051416)),V([[.0065,.034],[.0068,.3],[.0085,.6],[.0104,.78]],p({map:X,roughness:.38,clearcoat:.8,clearcoatRoughness:.12})),V([[.0104,.78],[.0109,.782],[.0109,.8],[.0106,.802]],p({roughness:.18,metalness:1},14462546)),V([[.0106,.802],[.0125,1.1],[.0147,1.42],[.0147,1.43]],p({map:U,roughness:.32,clearcoat:1,clearcoatRoughness:.05})),V([[.0147,1.43],[.0142,1.45],[.01,1.458],[0,1.459]],p({roughness:.9},1118481))};e.add(N),N.visible=!1;let z=(V,U=16777215)=>new Qn({color:U,transparent:!0,opacity:V,depthWrite:!1}),D=V=>{let U=new se(new Ci(1,.0042).translate(.5,0,0).rotateX(-Math.PI/2),z(V));return U.renderOrder=2,e.add(U),U},k=new se(new Gr(.028575*.9,.028575,36).rotateX(-Math.PI/2),z(.85));e.add(k);let O=D(.75),nt=D(.9),K=D(.62),lt=new se(new Gr(.028575*1.45,.028575*1.7,40).rotateX(-Math.PI/2),z(.9,9425151));e.add(lt);let ht=(V,U,X,P,G)=>{V.visible=G>.002,V.position.set(U,.0025,X),V.rotation.y=-P,V.scale.x=Math.max(G,1e-4)},Rt=new Sn;e.add(Rt);let tt=new Sn;for(let V=0;V<6;V++){let U=new se(new Gr(.86,1.08,44).rotateX(-Math.PI/2),z(.6));U.renderOrder=3,tt.add(U)}tt.visible=!1,e.add(tt);let dt=new se(new Os(1,32).rotateX(-Math.PI/2),z(.55,2794751));dt.renderOrder=3,tt.add(dt);let Tt=async()=>{try{let[V,,U,X]=await Promise.all([M("wood"),M("maple"),M("felt"),M("leather"),document.fonts.load("700 60px Marhey","٨ب").catch(()=>{})]),P={wrapS:$n,wrapT:$n};m.woodT=Va(V,P),m.wood=Uu(m.woodT),m.leather=Va(X,P),m.leather.repeat.set(9,1),hn.uFelt.value=Va(U,{...P,colorSpace:Ei,anisotropy:16});for(let[G,R]of g)R.material.map.dispose(),R.material.map=Tp(G);q()}catch(V){throw it.base=null,V}},it={gl:t,scene:e,cam:n,balls:g,async setup(V){let U=V.place+V.cloth+V.pocket;if(it.k===U)return!0;it.k=U;try{await(it.base||=Tt()),it.pl!==V.place&&(it.pl=V.place,it.room=L(V.place)),await it.room}catch(P){throw it.k=it.pl="",P}if(it.k!==U)return!1;v(V),y(V),e.traverse(P=>{P.material?.envMap&&(P.material.envMap=null,P.material.needsUpdate=!0)}),it.ready=!0;let X=[];return e.traverse(P=>{P.visible||(X.push(P),P.visible=!0)}),it.render(),X.forEach(P=>P.visible=!1),!0},set(V){let U=new Set;for(let X of V){U.add(X.id);let P=W(X.id);P.visible=!X.out,P.position.set(X.x,.028575,X.z),X.q&&P.quaternion.set(...X.q)}for(let[X,P]of g)U.has(X)||(P.visible=!1)},frame(V,U){let X=V.frames.length-1,P=Math.min(X,Math.max(0,U*60)),G=Math.floor(P),R=P-G,ft=V.frames[G],Z=V.frames[Math.min(X,G+1)],at=new Yn;V.ids.forEach((ot,xt)=>{let ct=xt*za,A=W(ot);A.visible=!ft[ct+7],A.visible&&(A.position.set(ft[ct]+(Z[ct]-ft[ct])*R,.028575+ft[ct+1]+(Z[ct+1]-ft[ct+1])*R,ft[ct+2]+(Z[ct+2]-ft[ct+2])*R),A.quaternion.set(ft[ct+3],ft[ct+4],ft[ct+5],ft[ct+6]).slerp(at.set(Z[ct+3],Z[ct+4],Z[ct+5],Z[ct+6]),R))})},cue(V,U,X,P=0,G=0,R=0,ft=0){if(N.visible=!!V,!V)return;let Z=Math.max(.03,ft),at=Math.cos(X),ot=Math.sin(X),xt=.028575+.008+P,ct=-ot*G*.028575,A=at*G*.028575;N.position.set(U.x-at*xt*Math.cos(Z)+ct,.028575+R*.028575+xt*Math.sin(Z),U.z-ot*xt*Math.cos(Z)+A),N.quaternion.setFromUnitVectors(Ze(0,1,0),Ze(at*Math.cos(Z),-Math.sin(Z),ot*Math.cos(Z)))},aim(V,U,X,P,G,R,ft=9){let Z=!!V&&G!=="none";if(k.visible=Z,O.visible=nt.visible=K.visible=!1,!Z)return;let at=G==="long"?1:.3;if(ht(O,V.x+Math.cos(U)*.028575,V.z+Math.sin(U)*.028575,U,X.d-2*.028575),k.position.set(X.x,.003,X.z),P){let ot=R&&R.o!==null?R.o:Math.atan2(P.z-X.z,P.x-X.x),xt=Math.cos(ot-U),ct=Math.sin(U-ot)>=0?ot+Math.PI/2:ot-Math.PI/2,A=at*Math.max(.15,xt);if(G==="long"){let w=Math.cos(ot),J=Math.sin(ot),rt=(pt,st,Et)=>Et?((Et>0?pt-.028575:-pt+.028575)-st)/Et:9;A=Math.max(0,Math.min(rt(1.12,P.x,w),rt(.56,P.z,J)))}A=Math.min(A,Math.max(0,R?.far??ft)),ht(nt,P.x+Math.cos(ot)*.028575,P.z+Math.sin(ot)*.028575,ot,A),R?ht(K,X.x,X.z,R.a,R.d>.03?R.d:0):ht(K,X.x,X.z,ct,.16*Math.abs(Math.sin(U-ot)))}},ringColor(V){k.material.color.set(V?16777215:16747130)},calls(V,U,X=0){if(tt.visible=!!V,!V)return;tt.children.forEach((G,R)=>{if(G===dt)return;let ft=it.pk[R],Z=R===U;G.position.set(ft.x,.062,ft.z),G.scale.setScalar((ft.r+.016)*(Z?1.12:1)),G.visible=Z||U==null,G.material.color.set(Z?2794751:16183780),G.material.opacity=Z?1:.45+.35*Math.sin(X/260)});let P=it.pk[U];dt.visible=!!P,P&&(dt.position.set(P.x,.02,P.z),dt.scale.setScalar(P.r*.8))},halo(V,U=!0){lt.visible=!!V,V&&(lt.position.set(V.x,.003,V.z),lt.material.color.set(U?9425151:16743018))},trail(V){if(!V){Rt.children.forEach(G=>G.geometry.dispose()),Rt.clear();return}for(;Rt.children.length>5;){let G=Rt.children[0];G.geometry.dispose(),Rt.remove(G)}Rt.children.forEach(G=>G.material.opacity*=.55);let U=V.ids.indexOf(0)*za,X=[];for(let G of V.frames)G[U+7]||X.push(G[U],.004,G[U+2]);let P=new Ge;P.setAttribute("position",new fe(X,3)),Rt.add(new dl(P,new Ca({color:12575999,transparent:!0,opacity:.9})))},size(V,U){a=V,o=U,t.setPixelRatio(r),t.setSize(V,U,!1),s.size(V,U,r),n.aspect=V/U,n.fov=V<U?60:42,n.updateProjectionMatrix()},slower(V){let U=V?1:1.2;return r<=U?hn.uRf.value?(hn.uRf.value=0,!0):!1:(r=Math.max(U,r-.3),it.size(a,o),!0)},mirror(V){hn.uRf.value=V?1:0},focus(V,U){f[0]+=(V-f[0])*.12,f[1]+=(U-f[1])*.12},render(V=0){E.value=n.near>.1?1:0;let U=0;if(it.ready){for(let X of g.values())if(X.visible){let P=X.quaternion;hn.uB.value[U].set(X.position.x,X.position.y,X.position.z,.028575),hn.uC.value[U].copy(hM[X.userData.id]),hn.uY.value[U].set(2*(P.x*P.y-P.w*P.z),1-2*(P.x*P.x+P.z*P.z),2*(P.y*P.z+P.w*P.x),0),hn.uZ.value[U++].set(2*(P.x*P.z+P.w*P.y),2*(P.y*P.z-P.w*P.x),1-2*(P.x*P.x+P.y*P.y),0)}}for(;U<16;)hn.uB.value[U++].w=0;s.render(e,n,f[0],f[1],d.ex,V)},pick(V,U){let X=new wl;X.setFromCamera(new Mt(V,U),n);let P=Ze();return X.ray.intersectPlane(new mi(Ze(0,1,0),-.028575),P)?{x:P.x,z:P.z}:null},fitLight(V){d.p.forEach((U,X)=>{S[X].position.set(...V&&X<2?[X?2.35:1.1,.95,-.1]:U),S[X].intensity=V?1.5:d.k*2.9})},screen(V,U){let X=Ze(V,.028575,U).project(n);return{x:(X.x+1)/2,y:(1-X.y)/2}},view(V,U,X,P){let G=new Qt().lookAt(V,U,X),R=new Yn().setFromRotationMatrix(G);P>=1?(n.position.copy(V),n.quaternion.copy(R)):(n.position.lerp(V,P),n.quaternion.slerp(R,P))},V:Ze},Ct=yp(e,n,()=>N,1.12,.56,()=>it.dirty?.(),()=>g.get(0)?.position||n.position);return Object.assign(it,{person:Ct.person,shooter:Ct.shooter,ready4:Ct.ready,people:Ct.step,tags:Ct.tags,leave:Ct.leave,men:Ct.men}),it}var kn=-1.12/2,Rp=1.12/2,Ha=i=>i===8?2:i<8?0:1,Ap=["السادة","المخطط"];function Fu(i=Math.random){let t=[1,2,3,4,5,6,7],e=[9,10,11,12,13,14,15],n=c=>{for(let h=c.length-1;h>0;h--){let u=Math.floor(i()*(h+1));[c[h],c[u]]=[c[u],c[h]]}return c};n(t),n(e);let s=Array(15);s[4]=8;let r=i()<.5;s[10]=r?t.pop():e.pop(),s[14]=r?e.pop():t.pop();let a=n([...t,...e]);for(let c=0;c<15;c++)s[c]??=a.pop();let o=[ei(0,kn-.1,0)],l=0;for(let c=0;c<5;c++)for(let h=0;h<=c;h++){let u=Math.PI*i(),d=i()*6;o.push({...ei(s[l++],Rp+c*(.028575*Math.sqrt(3)+1e-4)+(i()-.5)*1e-4,(h-c/2)*(2*.028575+1e-4)+(i()-.5)*1e-4),q:[Math.sin(u/2)*Math.cos(d),0,Math.sin(u/2)*Math.sin(d),Math.cos(u/2)]})}return o}var Zr=(i,t,e=0,n=[0,0])=>({cfg:i,teams:t,score:n,team:e,start:e,who:[0,0],grp:null,brk:!0,hand:2,over:null,b:Fu(),n:0}),ri=i=>i.teams[i.team][i.who[i.team]%i.teams[i.team].length],Ga=(i,t=i.team)=>i.grp===null?null:t===0?i.grp:1-i.grp,Wa=(i,t)=>{let e=Ga(i,t);return e===null?null:i.b.filter(n=>n.id&&!n.out&&Ha(n.id)===e).length},ms=(i,t)=>{if(!t)return!1;let e=Ga(i);return e===null?i.brk||Ha(t)!==2:Wa(i,i.team)?Ha(t)===e:t===8},Zi=(i,t,e)=>Pl(i.b,t,e)&&(i.hand!==2||t<=kn+1e-6),uM=(i,t,e)=>{let n=i.find(a=>a.id===t);n.out=0,n.q=[0,0,0,1],n.z=0;let s=a=>i.every(o=>o===n||o.out||(o.x-a)**2+o.z**2>=4.02*.028575*.028575),r=e;for(;!s(r)&&r<1.12-.028575;)r+=.002;if(!s(r))for(r=e;!s(r)&&r>-1.12+.028575;)r-=.002;n.x=r},Ol=i=>!i.brk&&i.grp!==null&&Wa(i,i.team)===0;function Xa(i,t,e){let n=structuredClone(i),s={left:Wa(i,i.team),g:Ga(i)},r=t.potted.map(d=>d.id),a=[];n.n++,n.b=t.balls.map(d=>({...d})),n.hand=0;let o=r.includes(0),l=r.includes(8),c=r.filter(d=>d&&d!==8),h="";o?h="طاحت البيضا":t.first===null?h="البيضا ما لمست أي كورة":ms(i,t.first)||(h=s.g===null?"ضرب السودا أول":s.left?`ضرب كورة مو من ${Ap[s.g]}`:"لازم يضرب السودا أول");let u=!1;if(i.brk)n.brk=!1,l&&(uM(n.b,8,Rp),a.push("السودا طاحت بالكسرة ورجعت مكانها")),u=!h&&r.length>0,h&&(n.hand=2);else{if(l){let d=s.g!==null&&s.left===0,f=t.potted.find(x=>x.id===8).p===e,g=!h&&d&&f;return n.over=g?i.team:1-i.team,n.why=g?"نزّل السودا بالجيب اللي اختاره":d?h?`السودا طاحت مع فاول: ${h}`:"السودا طاحت بجيب غير اللي اختاره":"السودا طاحت قبل وقتها",n.score[n.over]++,n.foul="",{S:n,foul:"",msg:a,pot:r}}if(!h&&s.g===null&&c.length){let d=Ha(c[0]);n.grp=i.team===0?d:1-d,a.push(`${Ap[d]} له`),u=!0,n.set=!0}else!h&&s.g!==null&&(u=c.some(d=>Ha(d)===s.g));h&&(n.hand=1)}if(o){let d=n.b.find(f=>f.id===0);d.out=0,d.q=[0,0,0,1],fM(n)}return u||(n.who[i.team]++,n.team=1-i.team),n.foul=h,{S:n,foul:h,msg:a,pot:r,keep:u}}function fM(i){let t=i.b.find(e=>e.id===0);for(let e=kn-.1;e>-1.12+.028575;e-=.03)for(let n of[0,.1,-.1,.25,-.25])if(Zi(i,e,n)){t.x=e,t.z=n;return}}var Ou=i=>{let t=structuredClone(i);return t.n++,t.who[i.team]++,t.team=1-i.team,t.hand=i.brk?2:1,t.foul="خلص وقته",t};var Bu={easy:.036,mid:.0095,hard:.0022},dM={easy:8,mid:22,hard:60},Cp=(i,t,e,n,s,r)=>{let a=n-t,o=s-e,l=a*a+o*o;return i.every(c=>{if(c.out||r.includes(c.id))return!0;let h=Math.max(0,Math.min(1,((c.x-t)*a+(c.z-e)*o)/l));return Math.hypot(c.x-t-h*a,c.z-e-h*o)>2*.028575*.99})},ku=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());function Bl(i,t,e){let n=Yi(i.cfg.pocket),s=[];for(let r of i.b)if(!(r.out||!ms(i,r.id)))for(let a of n.pockets){let o=a.mx-r.x,l=a.mz-r.z,c=Math.hypot(o,l)||1e-6,h=r.x-o/c*2*.028575,u=r.z-l/c*2*.028575;if(Math.abs(h)>1.12-.028575||Math.abs(u)>.56-.028575)continue;let d=h-t,f=u-e,g=Math.hypot(d,f)||1e-6,x=Math.acos(Math.max(-1,Math.min(1,(d*o+f*l)/(g*c))));if(x>1.25)continue;let m=a.x===0?Math.abs(l)/c:1;m<.55||!Cp(i.b,r.x,r.z,a.mx,a.mz,[r.id,0])||!Cp(i.b,t,e,h,u,[r.id,0])||s.push({ang:Math.atan2(f,d),id:r.id,k:n.pockets.indexOf(a),px:o,pz:l,pd:c,cd:g,cut:x,ease:Math.cos(x)*m/((.35+c)*(.45+g))})}return s.sort((r,a)=>a.ease-r.ease)}var pM=(i,t,e,n,s)=>{let r=Math.atan2(e.pz,e.px),a=e.ang;for(let o=0;o<2;o++){let l=Ys([ei(0,i.x,i.z),ei(1,t.x,t.z)],{s:$s(a,n,0,s)},"normal",{fast:1,stop:1,max:3});if(l.dir===null||l.dir===void 0)return e.ang;r-=Math.atan2(Math.sin(l.dir-Math.atan2(e.pz,e.px)),Math.cos(l.dir-Math.atan2(e.pz,e.px))),a=Math.atan2(t.z-Math.sin(r)*2*.028575-i.z,t.x-Math.cos(r)*2*.028575-i.x)}return a},mM=i=>Math.min(5.5,1.05+1.15*Math.sqrt(i.cd*.5+i.pd)/Math.max(.35,Math.cos(i.cut)));async function Vu(i,t){let e=()=>new Promise(x=>setTimeout(x,0)),n=i.b.find(x=>x.id===0),s=null;if(i.brk){let x=(Math.random()-.5)*.3;Zi(i,kn-.06,x)&&(s={x:kn-.06,z:x});let m=s||n,p=i.b.filter(_=>_.id).reduce((_,M)=>M.x<_.x?M:_);return{place:s,shot:{ang:Math.atan2(p.z-m.z,p.x-m.x)+ku()*Bu[t]*.3,v:t==="easy"?7.4:10+Math.random()*.9,a:0,b:0,el:0}}}if(i.hand){let x=-1,m=Yi(i.cfg.pocket);for(let p of i.b)if(!p.out&&ms(i,p.id))for(let _ of m.pockets)for(let M of[.2,.32,.5])for(let y of[0,.3,-.3]){let b=Math.atan2(_.mz-p.z,_.mx-p.x)+y,E=p.x-Math.cos(b)*M,C=p.z-Math.sin(b)*M;if(!Zi(i,E,C))continue;let L=Bl(i,E,C)[0];L&&L.ease>x&&(x=L.ease,s={x:E,z:C})}s&&(i=structuredClone(i),Object.assign(i.b.find(p=>p.id===0),s))}let r=i.b.find(x=>x.id===0),a=Bl(i,r.x,r.z).slice(0,t==="hard"?9:t==="mid"?5:3),o=i.b.map(({id:x,x:m,z:p,out:_})=>({id:x,x:m,z:p,out:_})),l=()=>{let x=i.b.find(p=>p.id===8),m=Yi(i.cfg.pocket).pockets;return m.reduce((p,_,M)=>Math.hypot(_.x-x.x,_.z-x.z)<Math.hypot(m[p].x-x.x,m[p].z-x.z)?M:p,0)},c=null,h=0,u=Ol(i),d=async(x,m)=>{let p=Ys(o,x,i.cfg.pocket,{fast:1,max:16});u&&x.k==null&&(x.k=p.potted.find(y=>y.id===8)?.p??l());let _=Xa({...i,hand:0},p,x.k),M=0;if(_.S.over!==null)M=_.S.over===i.team?1e3:-1e3;else if(_.foul)M=-60;else if(_.keep){let y=_.S.b.find(E=>E.id===0),b=Bl(_.S,y.x,y.z)[0];M=60+m*14+(b?Math.min(3,b.ease)*(t==="hard"?16:5):-10)}else{let y=_.S.b.find(E=>E.id===0),b=Bl(_.S,y.x,y.z)[0];M=b?-Math.min(3,b.ease)*8:8}(!c||M>c.v)&&(c={v:M,shot:x}),++h%2===0&&await e()},f=dM[t];for(let x of a)for(let m of[1,1.35,.85])for(let p of t==="easy"?[0]:[0,.35,-.35])if(h<f){let _=mM(x)*m;await d({ang:pM(r,i.b.find(M=>M.id===x.id),x,_,p),v:_,a:0,b:p,el:0,k:x.k},x.ease)}if(!c||c.v<0){h=0;let x=i.b.filter(m=>!m.out&&ms(i,m.id));for(let m of x)await d({ang:Math.atan2(m.z-r.z,m.x-r.x)+(Math.random()-.5)*.04,v:1.8,a:0,b:0,el:0},0);for(let m=0;m<70&&(c.v<0||m<12);m++)await d({ang:Math.random()*6.2832,v:1.6+Math.random()*2,a:0,b:0,el:0},0)}let g={...c.shot};return g.ang+=ku()*Bu[t],g.v*=1+ku()*Bu[t]*3,{place:s,shot:g}}var je=null,kl=null,ai={off:!1},ir=()=>{try{if(je||=new(window.AudioContext||window.webkitAudioContext),je.state!=="running"&&je.resume(),!kl){kl=je.createBuffer(1,je.sampleRate*.4,je.sampleRate);let i=kl.getChannelData(0);for(let t=0;t<i.length;t++)i[t]=Math.random()*2-1}}catch{je=null}},qa=(i,t,e,n,s="bandpass")=>{let r=je.createBufferSource(),a=je.createBiquadFilter(),o=je.createGain(),l=je.currentTime;r.buffer=kl,a.type=s,a.frequency.value=i,a.Q.value=t,o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(a).connect(o).connect(je.destination),r.start(l,Math.random()*.1,e+.02)},Jr=(i,t,e,n=i)=>{let s=je.createOscillator(),r=je.createGain(),a=je.currentTime;s.frequency.setValueAtTime(i,a),s.frequency.exponentialRampToValueAtTime(n,a+t),r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(1e-4,a+t),s.connect(r).connect(je.destination),s.start(a),s.stop(a+t+.02)},Ip=0,Pp=0;function _i(i,t=1){if(ai.off||!je||je.state!=="running")return;let e=je.currentTime;if(e-Ip>.02&&(Ip=e,Pp=0),!(++Pp>4))if(i==="ball"){let n=Math.min(1,t/4)**.7;qa(2600+900*n,3,.035,.9*n),Jr(1900,.03,.22*n,1500)}else if(i==="rail"){let n=Math.min(1,t/5);qa(260,.8,.11,.9*n,"lowpass")}else if(i==="pot")qa(420,1,.2,.7),Jr(150,.16,.35,70),setTimeout(()=>je&&!ai.off&&qa(900,2,.06,.3),170);else if(i==="cue"){let n=.25+Math.min(1,t/7)*.7;qa(1300,1.5,.045,n),Jr(320,.05,.3*n,180)}else i==="turn"?Jr(520,.09,.09):i==="tick"?Jr(880,.05,.08):i==="win"&&[523,659,784].forEach((n,s)=>setTimeout(()=>je&&!ai.off&&Jr(n,.3,.12),s*130))}var Dp=new URLSearchParams(location.search),Vl=["localhost","127.0.0.1"].includes(location.hostname)?Dp.get("ps"):null,Up="bilyardo-ksa-",Np=()=>{if(!Vl)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[i,t]=Vl.split(":");return{host:i,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},Lp=null,zp=()=>Lp||=new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src="vendor/peerjs.min.js",e.onload=i,e.onerror=()=>{Lp=null,t()},document.head.append(e)}),Hu=i=>location.origin+location.pathname+"?r="+i+(Vl?"&ps="+Vl:""),$a=(Dp.get("r")||"").replace(/\D/g,"").slice(0,5),Hl=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function Fp({room:i,onHi:t,onMsg:e,onDrop:n,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||zp().then(()=>{o||(a=new window.Peer(Up+i,Np()),a.on("open",()=>s("")),a.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let d=()=>{let f=r.get(u);r.delete(u),f?.id&&![...r.values()].some(g=>g.id===f.id)&&n(f.id)};u.on("data",f=>{let g=r.get(u);if(!(!g||!f||typeof f!="object")&&(g.at=Date.now(),f.t!=="p"))if(f.t==="hi"){let x=String(f.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(x))return;let m=Hl(x);f.id=m;let p=t(m,f);if(p){u.send({t:"no",m:p});return}for(let[_,M]of[...r])_!==u&&M.id===m&&r.delete(_);g.id=m,e(m,f)}else if(f.t==="bye"){let x=g.id;g.id=null,x&&n(x,1)}else g.id&&e(g.id,f)}),u.on("close",d),u.on("error",d)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",u=>{if(u.type==="unavailable-id"){s("نجهز الغرفة…");try{a.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("النت ضعيف، نحاول نرجع…")}))}).catch(()=>{s("النت ضعيف، نحاول نرجع…"),setTimeout(l,3e3)})};l();let c=(u,d)=>{try{u.open&&u.send(d)}catch{}},h=setInterval(()=>{for(let[u,d]of[...r])if(Date.now()-d.at>15e3){r.delete(u);try{u.close()}catch{}d.id&&![...r.values()].some(f=>f.id===d.id)&&n(d.id)}else c(u,{t:"p"})},4e3);return{to:(u,d)=>{for(let[f,g]of r)g.id===u&&c(f,d)},all:(u,d)=>{for(let[f,g]of r)g.id&&g.id!==d&&c(f,u)},close(){for(let u of r.keys())c(u,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function Op({room:i,hello:t,onMsg:e,onNet:n,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,u=(p=2500)=>{if(!c){if(l){if(p)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let _=a;a=null;try{_&&_.close()}catch{}if(h||!p)try{r&&r.destroy()}catch{}g()},p)}},d=()=>{h++,o=Date.now(),n(h>1?"لقينا الغرفة، بس ما وصلنا لها. تأكدوا إن الغرفة مفتوحة عند صاحبها، وادخلوا كلكم على نفس الواي فاي. نحاول لحالنا…":"الاتصال بطيء، نحاول مرة ثانية…"),u()},f=p=>{if(!c){c=!0,clearInterval(x);try{r.destroy()}catch{}s(p)}},g=()=>{c||zp().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(Np()),r.on("error",_=>{n(_.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز وإنها مفتوحة.":"النت ضعيف، نحاول مرة ثانية…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let p=()=>{let _=r.connect(Up+i,{reliable:!0,serialization:"json"});if(!_)return u();a=_,o=Date.now(),_.on("open",()=>{_.was=1,h=0,o=Date.now(),n(""),_.send({t:"hi",...t()})}),_.on("data",M=>{if(o=Date.now(),!(!M||M.t==="p")){if(M.t==="no")return f(M.m);if(M.t==="end")return f("صاحب الغرفة قفلها.");e(M)}}),_.on("close",()=>{a===_&&!c&&!l&&(_.was&&n("انقطع الاتصال، نرجع نتصل…"),u())}),_.on("error",()=>{a===_&&!c&&!l&&!_.was&&d()})};r.open?p():r.once("open",p)}).catch(()=>{n("النت ضعيف، نحاول مرة ثانية…"),u()})},x=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return d();o&&Date.now()-o>14e3&&(o=Date.now(),n("انقطع الاتصال، نرجع نتصل…"),u())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&u(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),n("ندخلك الغرفة…"),g(),{send:p=>{try{if(a?.open)return a.send(p),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>f(""),200)}}}var tn=i=>document.getElementById(i),gs=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Te={get(i,t){try{return JSON.parse(localStorage.getItem("bl-"+i))??t}catch{return t}},set(i,t){try{t==null?localStorage.removeItem("bl-"+i):localStorage.setItem("bl-"+i,JSON.stringify(t))}catch{}}},xM=i=>String(i).replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)),ve=(i,t,e)=>Math.min(e,Math.max(t,i)),nf=i=>structuredClone(i),Cn=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,Je={menu:Cn('<path d="M5 7h14M5 12h14M5 17h9"/>'),back:Cn('<path d="M9 5l7 7-7 7"/>'),top:Cn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10" opacity=".5"/>'),eye:Cn('<path d="M3 17L21 7M3 17l3-5M21 7l-6 0"/>'),rep:Cn('<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>'),play:Cn('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),stop:Cn('<path d="M8 5v14M16 5v14"/>'),hand:Cn('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),down:Cn('<path d="M12 5v13M6 13l6 6 6-6"/>'),on:Cn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'),off:Cn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),cpu:Cn('<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 11v2M14 11v2M12 3v3M3 12h3M18 12h3"/>'),two:Cn('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19q1-5 5-5t5 5M13 15q6-3 8 4"/>'),key:Cn('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>'),free:Cn('<path d="M4 20L17 7M17 7l3-3M14 4l6 6"/>')},vM={place:"yard",cloth:"green",pocket:"normal",aim:"short",clock:0,race:1},sn={...vM,...Te.get("cfg",{})},Qa=Te.get("level","mid"),ta=Te.get("cnt",2),Li=Te.get("names",[]),to=Te.get("me",""),Ji=[0,1,2,3].map(i=>er(Te.get("looks",[])[i],i)),ea=0,sf=0;to||(to="p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),i=>i.toString(36)).join("").slice(0,18).padEnd(12,"0"),Te.set("me",to));var ys=Hl(to);ai.off=!!Te.get("mute",0);var ar=Te.get("mir",1),_M={place:{yard:"المجلس",hall:"الصالة"},cloth:{green:"أخضر",blue:"أزرق",wine:"عنابي",camel:"وبري"},pocket:{wide:"واسعة",normal:"عادية",tight:"ضيقة"},aim:{long:"طويل",short:"قصير",none:"بدون"},clock:{0:"مفتوح",30:"٣٠ ثانية",45:"٤٥ ثانية",60:"٦٠ ثانية"},race:{1:"شوط واحد",2:"شوطين",3:"٣ أشواط",5:"٥ أشواط"},level:{easy:"سهل",mid:"وسط",hard:"صعب"},cnt:{2:"اثنين",4:"أربعة، فريقين"}},Bp={cue:"خلف العصا",full:"الطاولة كاملة",top:"من فوق"},_t=Ep(tn("cv"));_t.dirty=()=>{eo=performance.now()};_t.mirror(ar);var $=null,vt="menu",mt={ang:0,a:0,b:0,el:0,p:0,k:null},mn=!1,xs=Te.get("tilt",.34),li=innerWidth<innerHeight?0:-Math.PI/2,_n=!1,io=!1,bi=Te.get("pv","cue"),Nt={on:!1,x:0,h:.85,z:0,y:0,p:0},so=0,Ya=0,ci=innerHeight;var ye=null,Jt=null,eo=0,yM=!1,na=0,kt=null,Ni=null,yi=null,Ql="",Tn={a:.6,p:.5,d:2.4},Ot=null,Qe=!1,MM=!0,Fe=null,_s=0,kp=Te.get("tip",0),de=()=>{eo=performance.now()},Vp=()=>$.S,Oe=()=>$.S.b.find(i=>i.id===0),Le=()=>!!$&&($.mode==="free"||$.mode==="local"||$.mode==="ai"&&Vp().team===0||$.mode==="net"&&ri(Vp())?.id===ys),sc=(i=mt.ang)=>Math.max(mt.el,Au($.S.b,Oe(),i,mt.a,mt.b)),Ms=()=>!!$&&$.mode!=="free"&&$.S.over===null&&Ol($.S),$l=i=>$.S.teams[i].map(t=>t.n).join(" و"),Hp=0,Xe=(i,t=0,e=0)=>{let n=tn("toast");if(!i){n.className="";return}n.textContent=i,n.className="on"+(t?" foul":""),clearTimeout(Hp),Hp=setTimeout(()=>n.className="",e||2200+i.length*35)},Qp=()=>{!$||$.mode==="free"||$.mode==="net"&&!kt||Te.set("save",$.S.over!==null&&rf()?null:{t:Date.now(),mode:$.mode,S:{...$.S},level:$.level,room:kt?.room,pl:kt?.pl})},rf=()=>$&&$.S.over!==null&&Math.max(...$.S.score)>=$.S.cfg.race,Mi=(i,t,e=_M[i])=>`<div class="seg" role="group" style="--n:${Object.keys(e).length}">${Object.keys(e).map(n=>`<button data-a="opt" data-k="${i}" data-v="${n}" aria-pressed="${String(t)===n}">${i==="cloth"?`<i class="sw" style="--k:${ps($r[n])}"></i>`:""}${e[n]}</button>`).join("")}</div>`,Za=(i,t="menu")=>`<div class="top"><button class="sq" data-a="${t}" aria-label="رجوع">${Je.back}</button><h2>${i}</h2></div>`,bM=(i,t)=>({stripe:{16777215:5909040,16758944:7023132,10469631:2894408},jacket:{16777215:4608063,16767400:6048300,10335456:3096402},suit:{16777215:2829360,9414360:1845056,14201994:3812384}})[i]?.[t]??t,Gl=(i,t,e,n,s,r)=>`<li><button data-a="${i}"><span class="ico${e?" s":""}" style="--k:${t}"><i>${n}</i></span><span><b>${s}</b><small>${r}</small></span></button></li>`,Kr=(i,t,e)=>`<input type="text" data-n="${i}" maxlength="16" autocomplete="off" aria-label="${t}" placeholder="${t}" value="${gs(e||"")}">`,Gp=()=>`<h3>المكان</h3>${Mi("place",sn.place)}<h3>لون القماش</h3>${Mi("cloth",sn.cloth)}<h3>الجيوب</h3>${Mi("pocket",sn.pocket)}<h3>خط التصويب</h3>${Mi("aim",sn.aim)}`,Gu=()=>`<h3>وقت الضربة</h3>${Mi("clock",sn.clock)}<h3>الفوز بـ</h3>${Mi("race",sn.race)}`,te="menu",Wu=null,Wl=["",""],SM=i=>Wl[0]===i?Wl[1]:(Wu||=new Promise((t,e)=>{let n=document.createElement("script");n.src="vendor/qrcode.js",n.onload=t,n.onerror=e,document.head.append(n)}),Wu.then(()=>{if(Wl[0]===i)return;let t=window.qrcode(0,"M");t.addData(Hu(i)),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);Wl=[i,`<div class="qr"><svg viewBox="-2 -2 ${e+4} ${e+4}" role="img" aria-label="باركود الغرفة"><path d="${n}"/></svg></div><p class="wait qrt">خويك يصوّر الباركود ويدخل</p>`],te==="lobby"&&xe()}).catch(()=>{Wu=null}),""),wM=()=>{let i=bi==="top"?{x:innerWidth<innerHeight?1:0,z:-.001}:{x:Math.cos(mt.ang),z:Math.sin(mt.ang)},t=Math.abs(i.x)>=Math.abs(i.z)?i.x>0?0:2:i.z>0?1:3,e=(o,l)=>[[l,-o],[-o,-l],[-l,o],[o,l]][t],n=t%2===0,s=n?.56:1.12,r=n?1.12:.56,a=Yi($.S.cfg.pocket).pockets;return`<div class="plan" style="aspect-ratio:${(s+.16)/(r+.16)};--w:${n?"min(210px,56vw,34dvh)":"100%"}">${$.S.b.filter(o=>!o.out).map(o=>{let[l,c]=e(o.x,o.z);return`<i class="${o.id>8?"s":""}" style="left:${50+l/(s+.16)*50}%;top:${50+c/(r+.16)*50}%;--k:${ps(Yr[o.id>8?o.id-8:o.id])};width:${.028575/(s+.16)*130}%"></i>`}).join("")}${a.map((o,l)=>{let[c,h]=e(Math.sign(o.x)*1.12,Math.sign(o.z)*.56);return`<button data-a="pick" data-v="${l}" aria-pressed="${mt.k===l}" aria-label="جيب ${Bn(l+1)}" style="left:${50+c/(s+.16)*50}%;top:${50+h/(r+.16)*50}%"></button>`}).join("")}</div>`},TM={menu:()=>{let i=Te.get("save",null);return`<div class="menu"><h1>بلياردو</h1>${i&&i.S&&Date.now()-i.t<24*36e5?`<button class="pri wide" data-a="resume">كمّل لعبتك${i.S.cfg.race>1?`، ${Bn(i.S.score.join(" - "))}`:""}</button>`:""}<ul class="modes">${Gl("ai","#e9b01e",0,Je.cpu,"ضد الكمبيوتر","سهل أو وسط أو صعب")}${Gl("local","#1f4fa8",1,Je.two,"مع الربع","اثنين أو أربعة، كل واحد بدوره")}${Gl("room","#c9302c",0,Je.key,"غرفة برمز","يدخلون عليك من أي مكان")}${Gl("free","#1c7a48",1,Je.free,"تمرين حر","رتّب الكور وعيد الضربة لين تضبط")}</ul><div class="foot"><button data-a="wear">لبسك</button><button data-a="look">الطاولة</button><button class="sq" style="flex:none" data-a="mute" aria-label="الصوت" aria-pressed="${!ai.off}">${ai.off?Je.off:Je.on}</button></div></div>`},wear:()=>{let i=Ji[ea],t=tr[i.o],e=(n,s,r,a)=>`<div class="pal">${s.map((o,l)=>`<button data-a="dress" data-k="${n}" data-v="${l}" aria-pressed="${i[n]===l}" aria-label="${a} ${Bn(l+1)}"><i style="--k:${r(o)}"></i></button>`).join("")}</div>`;return`<div class="sheet wear">${Za("اللبس")}<div class="seg" style="--n:4">${["أنت","لاعب ٢","لاعب ٣","لاعب ٤"].map((n,s)=>`<button data-a="who" data-k="who" data-v="${s}" aria-pressed="${ea===s}">${n}</button>`).join("")}</div><h3>اللبس</h3><div class="seg" style="--n:3">${Object.entries(tr).map(([n,s])=>`<button data-a="dress" data-k="o" data-v="${n}" aria-pressed="${i.o===n}">${s.n}</button>`).join("")}</div><h3>${t.cn?"الشماغ":"اللون"}</h3>${t.cn?`<div class="seg" style="--n:2">${t.cn.map((n,s)=>`<button data-a="dress" data-k="c" data-v="${s}" aria-pressed="${i.c===s}">${n}</button>`).join("")}</div>`:e("c",t.c,n=>ps(bM(i.o,n)),"لون")}${t.cn?"":`<h3>الشعر</h3><div class="seg" style="--n:3">${Object.entries(Pu).map(([n,s])=>`<button data-a="dress" data-k="h" data-v="${n}" aria-pressed="${i.h===n}">${s}</button>`).join("")}</div>`}<h3>اللحية</h3><div class="seg" style="--n:2">${["بدون","بلحية"].map((n,s)=>`<button data-a="dress" data-k="b" data-v="${s}" aria-pressed="${i.b===s}">${n}</button>`).join("")}</div><h3>البشرة</h3>${e("s",gp,ps,"بشرة")}<p class="wait" style="padding:14px 0 0">لاعب ٢ و٣ و٤ لـ«مع الربع». بالغرفة كل واحد يلبس من عنده.</p></div>`},look:()=>`<div class="sheet">${Za("الطاولة والمكان")}${Gp()}<div class="go"><button class="pri wide" data-a="menu">تمام</button></div></div>`,ai:()=>`<div class="sheet">${Za("ضد الكمبيوتر")}<h3>مستواه</h3>${Mi("level",Qa)}${Gu()}<h3>خط التصويب</h3>${Mi("aim",sn.aim)}<h3>اسمك</h3>${Kr(0,"اسمك",Li[0])}<div class="go"><button class="pri wide" data-a="startai">ابدأ</button></div></div>`,local:()=>`<div class="sheet">${Za("مع الربع")}<h3>كم لاعب؟</h3>${Mi("cnt",ta)}<h3>${ta==4?"الفريق الأول":"الأسماء"}</h3><div class="two">${Kr(0,"لاعب ١",Li[0])}${Kr(1,"لاعب ٢",Li[1])}</div>${ta==4?`<h3>الفريق الثاني</h3><div class="two">${Kr(2,"لاعب ٣",Li[2])}${Kr(3,"لاعب ٤",Li[3])}</div>`:""}${Gu()}<h3>خط التصويب</h3>${Mi("aim",sn.aim)}<div class="go"><button class="pri wide" data-a="startlocal">ابدأ</button></div></div>`,room:()=>`<div class="sheet">${Za("غرفة برمز")}<h3>اسمك</h3>${Kr(0,"اسمك",Li[0])}<h3>عندك رمز؟</h3><div class="two" style="grid-template-columns:1fr auto"><input type="text" id="code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="رمز الغرفة" placeholder="٥ أرقام" value="${Bn($a)}"><button class="${$a?"pri":""}" data-a="join">ادخل</button></div>${$a?"":'<h3>أو افتح غرفتك</h3><button class="pri wide" data-a="open">افتح غرفة</button>'}</div>`,lobby:()=>{let i=!!kt,t=yi?.pl||[];return`<div class="sheet"><div class="top"><button class="sq" data-a="leave" aria-label="اطلع">${Je.back}</button><h2>الغرفة</h2></div>${yi?`<p class="code" dir="ltr">${Bn(yi.room)}</p>`:""}${Ql?`<p class="wait" style="text-align:center">${gs(Ql)}</p>`:""}${i&&yi?`${SM(yi.room)}<button class="wide" data-a="share">أرسل رابط الغرفة</button>`:""}<h3>اللي بالغرفة</h3><ul class="pls">${t.map((e,n)=>`<li>${gs(e.n)}<span>${e.on?t.length>2?n%2?"الفريق الثاني":"الفريق الأول":"":"طلع"}</span></li>`).join("")}</ul>${i?`${Gu()}${Gp()}<div class="go">${t.length<2?"<p>ننتظر واحد يدخل على الأقل، ولين أربعة.</p>":""}<button class="pri wide" data-a="startnet" ${t.filter(e=>e.on).length<2?"disabled":""}>ابدأ</button></div>`:yi?'<div class="go"><p>صاحب الغرفة يبدأ اللعبة.</p></div>':""}</div>`},pause:()=>`<div class="sheet"><div class="top"><h2>وقفة</h2></div><div class="stack"><button class="pri" data-a="closeui">كمّل</button>${$.mode==="net"&&!kt?"":`<button data-a="again">${$.mode==="free"?"رص الكور من جديد":"عيد الشوط من أول"}</button>`}${kt&&$.S.over===null&&!Le()?'<button data-a="skip">تخطَّ دور اللي يلعب</button>':""}<button data-a="mute" aria-pressed="${!ai.off}">الصوت: ${ai.off?"مقفل":"شغال"}</button><button data-a="mirror" aria-pressed="${!!ar}">انعكاس الكور: ${ar?"شغال":"مقفل"}</button><button class="quiet" data-a="quit">${$.mode==="net"?kt?"اقفل الغرفة":"اطلع من الغرفة":"القائمة"}</button></div>${$.mode==="net"&&!kt?"":`<h3>خط التصويب</h3>${Mi("aim",$.S.cfg.aim)}`}</div>`,end:()=>{let i=$.S.over,t=rf(),e=$.mode!=="net"||kt;return`<div class="sheet end"><p style="margin:0">${t&&$.S.cfg.race>1?"فاز بالمباراة":"فاز بالشوط"}</p><h2>${gs($l(i))}</h2><p>${gs($.S.why)}</p><div class="sc"><small>${gs($l(0))}</small>${Bn($.S.score[0])}<small>-</small>${Bn($.S.score[1])}<small>${gs($l(1))}</small></div><div class="stack" style="margin-top:16px">${e?`<button class="pri" data-a="next">${t?"مباراة جديدة":"الشوط الجاي"}</button>`:"<p>صاحب الغرفة يبدأ الشوط الجاي.</p>"}<button data-a="replay">شوف آخر ضربة</button><button class="quiet" data-a="quit">${$.mode==="net"?"اطلع":"القائمة"}</button></div></div>`},spin:()=>`<div class="sheet spin"><div class="top"><h2>وين تضرب البيضا؟</h2></div><div class="big" id="big" role="application" aria-label="مكان الضربة على البيضا"><i class="pt" id="bp"></i></div><p id="bt"></p><h3>رفع العصا</h3><input type="range" id="el" min="0" max="60" step="1" value="${Math.round(mt.el*57.3)}" aria-label="رفع العصا"><p id="et"></p><div class="foot"><button data-a="mid">بالوسط</button><button class="pri" data-a="closeui">تمام</button></div></div>`,call:()=>`<div class="sheet"><div class="top"><h2>بأي جيب تنزّل السودا؟</h2></div>${wM()}<p class="wait" style="padding:10px 0 0;text-align:center">لو طاحت بجيب ثاني خسرت، ولو طاحت معها البيضا خسرت.</p></div>`,replay:()=>`<div class="sheet rep"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="وقت الإعادة"><div class="seg">${[["back","خلف الضربة"],["ball","مع البيضا"],["pocket","من الجيب"],["side","من الجنب"],["top","من فوق"]].map(([i,t])=>`<button data-a="cam" data-v="${i}" aria-pressed="${Ot.cam===i}">${t}</button>`).join("")}</div><div class="foot"><button class="sq" style="flex:none" data-a="pp" aria-label="${Ot.on?"وقّف":"شغّل"}">${Ot.on?Je.stop:Je.play}</button><button data-a="spd">${{1:"سرعة عادية",.5:"نص السرعة",.25:"ربع السرعة"}[Ot.spd]}</button><button data-a="video" ${Fe&&!Fe.file?"disabled":""}>${Fe?Fe.file?"شارك الفيديو":"نسجل…":"احفظ فيديو"}</button><button class="pri" data-a="endrep" style="min-height:48px;font-size:17px">رجوع</button></div></div>`},xe=()=>{let i=tn("ui"),t=document.activeElement?.dataset?.k,e=document.activeElement?.dataset?.v,n=i.firstChild?.scrollTop,s=i.dataset.s===te;i.innerHTML=te?TM[te]():"",i.dataset.s=te||"",s&&n&&(i.firstChild.scrollTop=n),t&&i.querySelector(`[data-k="${t}"][data-v="${e}"]`)?.focus({preventScroll:!0}),te==="spin"&&af(),tm(),de()},wn=i=>{te=i,xe()},EM=i=>{let t=$.S,e=Ga(t,i);return e===null?`<span>${t.brk?"الكسرة":"ما تحدد نوعه"}</span>`:Wa(t,i)?[1,2,3,4,5,6,7].map(s=>{let r=e?s+8:s;return`<i class="dot${e?" s":""}${t.b.find(a=>a.id===r)?.out?" x":""}" style="--k:${ps(Yr[s])}"></i>`}).join(""):'<i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>باقي السودا</span>'};function tm(){let i=tn("hud");if(i.hidden=!$||vt==="menu"||vt==="replay",tn("walk").hidden=i.hidden||!oo()||!!te||Qe,tn("walk").hidden&&(so=0),i.hidden){i.innerHTML="";return}let t=$.S,e=vt==="aim"&&Le(),n=e&&!_n,s=vt==="place"&&Le(),r=$.mode==="free",a=!!te;i.innerHTML=`<div class="bar"><button class="sq" data-a="pause" aria-label="القائمة">${Je.menu}</button>${r?"":[0,1].map(l=>`<div class="pl${t.team===l&&t.over===null?" on":""}"><div><span>${gs(t.team===l&&t.teams[l].length>1?ri(t).n:$l(l))}</span>${t.cfg.race>1?`<b>${Bn(t.score[l])}</b>`:""}</div><p>${EM(l)}</p>${t.team===l&&t.cfg.clock&&(vt==="aim"||vt==="place")?'<i class="clk" id="clk"></i>':""}</div>`).join("")}</div>`+(a?"":`<div class="tools">${ye&&(vt==="aim"||vt==="place")?`<button data-a="replay">${Je.rep}الإعادة</button>`:""}${r&&(e||s)?`${$.prev?'<button data-a="redo">عيد الضربة</button>':""}<button data-a="arr" aria-pressed="${Qe}">${Qe?"خلصت الترتيب":"رتّب الكور"}</button>${Qe&&t.b.some(l=>l.out)?'<button data-a="all">رجّع الطايحة</button>':""}`:""}${e&&t.hand&&!r?`<button data-a="mv">${Je.hand}حرّك البيضا</button>`:""}${n?`<button data-a="view" aria-label="غيّر المنظور، الحين ${Bp[bi]}">${bi==="top"?Je.top:Je.eye}${Bp[bi]}</button><button class="cueb" data-a="spin" aria-label="وين تضرب البيضا"><i class="pt" id="sp"></i></button>`:""}${n?`<button data-a="rise">${Je.back}اترك العصا</button>`:""}${n&&Ms()?`<button data-a="call" class="${mt.k==null?"need":""}"><i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i>${mt.k==null?"اختر جيب السودا":"غيّر الجيب"}</button>`:""}${vt==="run"&&$.mode!=="net"?`<button data-a="fast" aria-pressed="${!!Jt?.fast}">${Je.play}${Jt?.fast?"سرعة عادية":"سرّع"}</button>`:""}${!n&&!Qe?Nt.on||mn?`<button data-a="whole">${Je.top}الطاولة كاملة</button>`:`<button data-a="above">${Je.top}من فوق</button>`:""}</div>`+(e&&_n&&!Qe?'<button class="pri mid hold" data-a="grab">امسك البيضا</button>':"")+(s&&!Qe?'<button class="pri mid hold" data-a="ok">تمام هنا</button>':"")+(n?`<div class="pow${mn?" t":""}" id="pow" role="slider" tabindex="0" aria-label="قوة الضربة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em></em><b>اسحب<br>واترك</b>${Je.down}<u></u></div>`:""));let o=tn("sp");o&&(o.style.left=50+mt.a*50+"%",o.style.top=50-mt.b*50+"%")}var af=()=>{let i=tn("bp");if(!i)return;i.style.left=50+mt.a*50+"%",i.style.top=50-mt.b*50+"%";let t=Math.abs(mt.b)<.08?"":mt.b>0?"تكمل قدام":"ترجع ورا",e=Math.abs(mt.a)<.08?"":mt.a>0?"دوران يمين":"دوران يسار";tn("bt").textContent=[t,e].filter(Boolean).join("، ")||"ضربة بالوسط",tn("et").textContent=mt.el>.1?e?"البيضا تلف بمسارها":"ارفعها مع دوران عشان تلف البيضا":"العصا نايمة";let n=tn("sp");n&&(n.style.left=i.style.left,n.style.top=i.style.top)};function sr(i,t,e){_s++,e||(e=Zr({...sn},t,Math.random()<.5?0:1)),$={mode:i,S:e,level:Qa,prev:null},ye=null,Jt=null,Qe=mn=Nt.on=!1,_t.trail(null),Ss($.S.cfg),te="",zi(!0)}function Zu(){let i=Oe(),t=$.S,e=$.mode==="free"||t.brk?t.b.filter(r=>r.id&&!r.out):t.b.filter(r=>!r.out&&ms(t,r.id));if(!e.length)return;let n=e.filter(r=>Zs(t.b,i.x,i.z,Math.atan2(r.z-i.z,r.x-i.x)).id===r.id),s=(n.length?n:e).reduce((r,a)=>Math.hypot(r.x-i.x,r.z-i.z)<Math.hypot(a.x-i.x,a.z-i.z)?r:a);mt.ang=Math.atan2(s.z-i.z,s.x-i.x)}function zi(i){let t=$.S;if(Object.assign(mt,{a:0,b:0,el:0,p:0,k:null}),oi=null,_t.set(t.b),Qp(),yM=!1,Jt=null,t.over!==null){vt="over",_t.cue(0),_t.aim(null),i!==2&&_i("win"),wn("end");return}if(["end","spin","call"].includes(te)&&(te=""),Zu(),na=t.cfg.clock&&$.mode!=="free"?Date.now()+t.cfg.clock*1e3:0,io=!1,$.mode==="ai"&&t.team===1){vt="think",na=0;let e=++_s;Ju(),xe();let n=Date.now();Vu(nf(t),$.level).then(s=>setTimeout(()=>{if(e!==_s||vt!=="think")return;s.place&&Object.assign(Oe(),s.place),_t.set($.S.b),Ms()&&s.shot.k!=null&&(mt.k=s.shot.k,Xe("الكمبيوتر اختار جيب السودا.",0,2600));let r=mt.ang,a=Math.atan2(Math.sin(s.shot.ang-r),Math.cos(s.shot.ang-r)),o=0,l=Date.now();Ui={id:"q"+$.S.teams.flat().indexOf(ri($.S)),ang:s.shot.ang};let h=setInterval(()=>{if(e!==_s||vt!=="think")return Ui=null,clearInterval(h);if(de(),!o&&Date.now()-l<6500&&!_t.ready4(Ui.id))return;o++;let u=Math.min(1,o/22);mt.ang=r+a*(1-(1-u)**3),mt.p=Math.max(0,(o-22)/14)*of(s.shot.v),de(),o>=36&&(clearInterval(h),uo(s.shot))},28)},Math.max(0,500-Date.now()+n)));return}vt=t.hand===1&&$.mode!=="free"?"place":"aim",_n=vt==="aim"&&Le(),Ju(),xe(),Pn(1),Le()&&(!i&&$.mode!=="free"&&_i("turn"),kp||(kp=1,Te.set("tip",1),setTimeout(()=>Xe("المس البيضا وتمسكها. بعدها حرّك إصبعك عشان تصوّب، واسحب القوة لتحت واترك.",0,7500),700)))}var no=i=>{if(!(vt!=="aim"||!Le())){if(_n=!1,mn=bi==="top",Nt.on=!1,Ms()&&mt.k==null&&(te="call"),i?.id){let t=Oe();mt.ang=Math.atan2(i.z-t.z,i.x-t.x)}_i("turn"),xe(),Pn(1)}},em=10.6,tc=i=>.12+Math.pow(i,2.2)*em,of=i=>ve((i-.12)/em,0,1)**(1/2.2);function uo(i,t){if(vt==="run")return;vt==="replay"&&fo(!0),i={...i,el:Math.max(i.el||0,Au($.S.b,Oe(),i.ang,i.a,i.b))},i={...i,s:i.s||$s(i.ang,i.v,i.a,i.b,i.el)};let e=$.S,n=nf(e.b);_s++;let s=Ys(n,i,e.cfg.pocket);if(s.ids=n.map(o=>o.id),s.shot=i,s.start=n,s.cfg=e.cfg,ye=s,Le()&&!_n&&!mn&&hf(),$.mode==="net")for(let o of rc.keys())cf(o);$.prev={b:n,aim:{...mt,ang:i.ang}};let r=Math.max(.05,mt.p*.3),a=Zs(n,Oe().x,Oe().z,i.ang);Jt={mine:Le(),t:-ve(2.2*r/i.v,.1,.3),e:0,pull:r,go:ve((a.d??.05)-.004,.003,a.id==null?.05:.12),res:t||null,c:{...Oe()},end:(s.frames.length-1)/60},$.mode==="net"&&(kt?(Jt.res=Xa(e,s,i.k),kt.net.all({t:"shot",n:e.n,shot:i,b:n,res:Jt.res}),Te.set("save",{t:Date.now(),mode:"net",S:Jt.res.S,room:kt.room,pl:kt.pl})):t||Ni.net.send({t:"shot",n:e.n,shot:i,x:Oe().x,z:Oe().z})),Jt.t0=Jt.t,vt="run",na=0,["spin","pause","call"].includes(te)&&(te=""),_t.aim(null),_t.halo(null),xe()}function nm(){let i=$.S;if($.mode==="free"){i.b=ye.balls.map(n=>({...n}));let e=Oe();if(e.out){e.out=0,e.q=[0,0,0,1],i.hand=0;let n=[[kn,0],[kn-.1,0],[kn,.2],[kn,-.2],[kn-.2,.3]].find(s=>Pl(i.b,...s))||[0,0];e.x=n[0],e.z=n[1]}return MM&&(_t.trail(null),_t.trail(ye)),zi()}let t=$.mode==="net"?Jt.res:Xa(i,ye,ye.shot.k);t&&im(t)}function im(i){let t=ri($.S);$.S=i.S,Jt=null;let e=$.S.over===null?ri($.S):null,n=i.msg.map(s=>s.endsWith(" له")?`${t.n} له ${s.slice(0,-3)}`:s);$.S.over===null&&(i.foul?Xe(`فاول على ${t.n}: ${i.foul}. ${e.n} يحط البيضا ${$.S.hand===2?"ورا الخط":"وين ما يبي"}.`,1):n.length?Xe(n.join(". ")):i.keep||Xe(`دور ${e.n}`,0,1500)),zi()}var AM=()=>{let i=ri($.S).n;$.S=Ou($.S),Xe(`خلص وقت ${i}. دور ${ri($.S).n}.`,1),kt&&kt.net.all({t:"st",S:$.S,m:`خلص وقت ${i}. دور ${ri($.S).n}.`}),zi()};function RM(){let i=$.S,t=rf(),e=1-i.start,n=Zr(i.cfg,i.teams,e,t?[0,0]:i.score);$.S=n,ye=null,$.prev=null,_t.trail(null),kt&&kt.net.all({t:"st",S:n}),te="",zi()}function CM(){ye&&(Ot={back:vt,scr:te,t:0,on:!0,spd:.5,cam:"back",e:0},vt="replay",_t.cue(0),_t.aim(null),_t.halo(null),Ss(ye.cfg),Xe(""),wn("replay"))}function fo(i){if(!Ot)return;sm(!0),vt=Ot.back;let t=Ot.scr;Ot=null,_t.set($.S.b),i?te="":(te=t,xe())}function IM(){if(Fe?.file){let e=Fe.file;if(navigator.canShare?.({files:[e]}))navigator.share({files:[e]}).catch(()=>{});else{let n=document.createElement("a");n.href=URL.createObjectURL(e),n.download=e.name,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),9e3)}return}let i=tn("cv"),t=window.MediaRecorder&&["video/mp4","video/webm;codecs=vp9","video/webm"].find(e=>MediaRecorder.isTypeSupported(e));if(!t||!i.captureStream)return Xe("جهازك ما يدعم حفظ الفيديو من هنا. جرّب تسجيل الشاشة.");try{let e=new MediaRecorder(i.captureStream(60),{mimeType:t,videoBitsPerSecond:9e6}),n=[];Fe={r:e},e.ondataavailable=s=>s.data.size&&n.push(s.data),e.onstop=()=>{if(!Fe||Fe.r!==e)return;if(Fe.drop){Fe=null;return}let s=t.split(";")[0];Fe={r:e,file:new File(n,"بلياردو."+s.split("/")[1],{type:s})},vt==="replay"&&(xe(),Xe("الفيديو جاهز."))},e.start(),Ot.t=-.4,Ot.e=0,Ot.on=!0,xe()}catch{Fe=null,Xe("ما قدرنا نسجل. جرّب تسجيل الشاشة.")}}var sm=i=>{if(Fe){if(Fe.file){i&&(Fe=null);return}Fe.drop=i,Fe.r.state!=="inactive"&&Fe.r.stop()}},ec=()=>(Li[0]||"").trim()||"لاعب",rm=i=>{Ql=i,te==="lobby"?xe():i&&$&&Xe(i)},Yl=()=>{yi={room:kt.room,pl:kt.pl.map(i=>({n:i.n,on:i.on}))},kt.net.all({t:"lob",lob:yi,cfg:sn}),te==="lobby"&&xe()};function Wp(i){kt={room:i?.room||String(1e4+Math.floor(Math.random()*89999)),pl:i?.pl||[{id:ys,n:ec(),on:!0,k:Ji[0]}]},kt.pl.forEach(e=>e.on=e.id===ys);let t=()=>$?.mode==="net";kt.net=Fp({room:kt.room,onNet:rm,onHi(e,n){let s=kt.pl.find(a=>a.id===e);if(!s&&t())return"اللعبة بدأت، انتظرهم يخلصون.";if(!s&&kt.pl.length>=4)return"الغرفة مليانة.";let r=String(n.n||"").trim().slice(0,16)||"لاعب";return s?(s.on=!0,n.k&&(s.k=er(n.k))):kt.pl.push({id:e,k:n.k?er(n.k):void 0,n:kt.pl.some(a=>a.n===r)?r+" "+Bn(kt.pl.length+1):r,on:!0}),""},onMsg(e,n){let s=kt.pl.find(a=>a.id===e);if(!s)return;if(n.t==="hi"){Yl(),t()&&(kt.net.to(e,{t:"st",S:Jt?.res?Jt.res.S:$.S}),Xe(`${s.n} رجع`));return}if(!t())return;let r=["aim","place","replay"].includes(vt)&&ri($.S)?.id===e&&$.S.over===null;if(n.t==="pos"){let a={...n,id:e};om(a),kt.net.all(a,e);return}n.t==="aim"&&r?(am(n),kt.net.all(n,e)):n.t==="shot"&&r&&n.n===$.S.n&&PM(n.shot)&&($.S.hand&&Zi($.S,+n.x,+n.z)&&Object.assign(Oe(),{x:+n.x,z:+n.z}),mt.p=of(n.shot.v),mt.ang=n.shot.ang,uo(n.shot))},onDrop(e,n){let s=kt.pl.find(r=>r.id===e);s&&(s.on=!1,_t.leave(e),t()?Xe(n?`${s.n} طلع من اللعبة. تقدر تتخطى دوره من القائمة.`:`${s.n} انقطع اتصاله. ننتظره، أو تخطَّ دوره من القائمة.`,0,5e3):kt.pl=kt.pl.filter(r=>r.id!==e),Yl())}}),te="lobby",vt="menu",Yl(),xe()}var PM=i=>i&&[i.ang,i.v,i.a,i.b,i.el].every(Number.isFinite)&&i.v>0&&i.v<=11.1&&i.a*i.a+i.b*i.b<=.31&&i.el>=0&&i.el<=1.06&&(i.k==null||Number.isInteger(i.k)&&i.k>=0&&i.k<6)&&(delete i.s,!0),am=i=>{if(!(vt==="replay"||vt==="run"||Le()||![i.g,i.p,i.x,i.z,i.a,i.b,i.e].every(Number.isFinite))){if(io=!!i.s,Object.assign(mt,{ang:i.g,p:ve(i.p,0,1),a:i.a,b:i.b,el:i.e,k:Number.isInteger(i.k)&&i.k>=0&&i.k<6?i.k:null}),$.S.hand){let t=Oe();t.x=ve(i.x,-1.12,1.12),t.z=ve(i.z,-.56,.56),_t.set($.S.b),vt==="place"&&i.d&&(vt="aim")}de()}};function LM(i){Ni={},yi=null,Ni.net=Op({room:i,onNet:rm,hello:()=>({id:to,n:ec(),k:Ji[0]}),onEnd(t){Ni=null,yi=null,t&&Xe(t,0,5e3),Ku()},onMsg(t){t.t==="lob"?(yi=t.lob,t.cfg&&!$&&Ss({...sn,...t.cfg}),te==="lobby"&&xe()):t.t==="aim"&&$?am(t):t.t==="pos"?om(t):t.t==="st"&&t.S?(t.m&&Xe(t.m,1),$?(vt==="replay"&&fo(!0),_s++,$.S=t.S,Ss(t.S.cfg),te==="end"&&(te=""),zi(t.S.over!==null?2:0)):sr("net",null,t.S)):t.t==="shot"&&$&&(vt==="run"&&Jt&&t.n===$.S.n?(Jt.res=t.res,Jt.done&&nm()):t.n===$.S.n?($.S.b=t.b,mt.p=of(t.shot.v),mt.ang=t.shot.ang,uo(t.shot,t.res)):($.S=t.res.S,zi()))}}),te="lobby",vt="menu",xe()}var om=i=>{if(typeof i.id=="string"&&i.id!==ys&&Number.isFinite(i.x)&&Number.isFinite(i.z)){let t=$?.S.teams.flat();(t?t.findIndex(n=>n.id===i.id):-1)>=0&&(rc.set(i.id,i),cf(i.id),de())}},lm=i=>{let t=$.S.teams.flat()[i];return $.mode==="net"?t.id===ys?Ji[0]:er(t.k,i):$.mode==="ai"?er({o:"suit",c:0,h:"short04",b:0,s:0}):Ji[DM(i)]},DM=i=>{let t=$.S.teams[0].length;return i<t?t>1?i:0:t>1?i:1},cm=i=>$.mode==="net"?$.S.teams.flat()[i].id:"q"+i,lf=()=>{let i=$.S.teams.flat(),t=ri($.S);return i.indexOf(t)},Ju=()=>{if($.mode==="net")return;if($.mode==="free")return _t.leave();let i=$.S.teams.flat(),t=$.mode==="ai"?0:lf();_t.leave("q"+t);let e=0;i.forEach((n,s)=>{if(s===t)return;let[r,a]=ff(li+[.5,-.5,.95][e++],.45);_t.person("q"+s,r,a,n.n,lm(s))})},rc=new Map,cf=i=>{let t=rc.get(i),e=$.S.teams.flat(),n=e.findIndex(o=>o.id===i);if(n<0)return;let s=e.filter(o=>o.id!==ys).findIndex(o=>o.id===i),[r,a]=t.r?ff(li+[.5,-.5,.95][s],.42):[ve(t.x,-2.6,2.6),ve(t.z,-2.2,2.2)];_t.person(i,r,a,e[n].n,lm(n))},Xu=0,Xp="",UM=i=>{if($?.mode!=="net"||i-Xu<160)return;let[t,e]=HM().map(a=>Math.round(a*100)/100),n=!Nt.on&&!(vt==="aim"&&Le()&&!_n)&&!(vt==="run"&&Jt?.mine)?1:0,s=t+","+e+n;if(s===Xp&&i-Xu<3e3)return;Xu=i,Xp=s;let r={t:"pos",id:ys,x:t,z:e,r:n};kt?kt.net.all(r):Ni?.net.send(r)},qp=0,Pn=i=>{if($?.mode!=="net"||!Le())return;let t=performance.now();if(!i&&t-qp<90)return;qp=t;let e=Oe(),n={t:"aim",g:mt.ang,p:mt.p,a:mt.a,b:mt.b,e:mt.el,x:e.x,z:e.z,d:vt==="aim"?1:0,s:_n?1:0,k:mt.k};kt?kt.net.all(n):Ni?.net.send(n)};function Ku(){_s++,$=null,vt="menu",Jt=null,ye=null,Ot=null,mn=!1,kt=Ni=null,Ql="",_t.cue(0),_t.aim(null),_t.halo(null),_t.trail(null),_t.leave(),hm(),Ss(sn),wn("menu")}var Zl=()=>{_t.person("fit",1.95,-1.25,"",Ji[ea],sf),_t.fitLight(1),de()},NM=()=>{_t.men.has("fit")&&(_t.leave("fit"),_t.fitLight(0))},hm=()=>{let i=Fu(()=>.37);i[0].x=kn,_t.set(i)},ro={menu:()=>{NM(),wn("menu")},wear:()=>{sf=.35,Zl(),wn("wear")},who(i){ea=+i.dataset.v,Zl(),xe()},dress(i){let t=i.dataset.k,e=i.dataset.v,n={...Ji[ea],[t]:t==="o"||t==="h"?e:+e};t==="o"&&(n.c=0),Ji[ea]=er(n),Te.set("looks",Ji),Zl(),xe()},look:()=>wn("look"),ai:()=>wn("ai"),local:()=>wn("local"),room:()=>wn("room"),closeui(){te="",xe()},pause:()=>wn("pause"),opt(i){let t=i.dataset.k,e=i.dataset.v;t==="level"?(Qa=e,Te.set("level",e)):t==="cnt"?(ta=+e,Te.set("cnt",ta)):((t==="clock"||t==="race")&&(e=+e),te==="pause"&&($.S.cfg={...$.S.cfg,[t]:e},kt&&kt.net.all({t:"st",S:$.S})),sn={...sn,[t]:e},Te.set("cfg",sn),$||Ss(sn),kt&&!$&&Yl()),xe()},mirror(){ar=ar?0:1,Te.set("mir",ar),_t.mirror(ar),xe()},mute(){ai.off=!ai.off,Te.set("mute",ai.off?1:0),xe(),_i("turn")},startai:()=>sr("ai",[[{n:ec()==="لاعب"?"أنت":ec()}],[{n:"الكمبيوتر"}]]),startlocal(){let i={},t=e=>{let n=(Li[e]||"").trim()||"لاعب "+Bn(e+1);for(;i[n];)n+=" "+Bn(e+1);return i[n]=1,{n}};sr("local",ta===4?[[t(0),t(1)],[t(2),t(3)]]:[[t(0)],[t(1)]])},free(){let i=Zr({...sn,clock:0,race:1},[[{n:""}],[{n:""}]],0);i.hand=0,sr("free",null,i)},resume(){let i=Te.get("save",null);if(!i)return wn("menu");i=JSON.parse(JSON.stringify(i).replace(/"id":"(p-[a-z0-9]+)"/g,(t,e)=>`"id":"${Hl(e)}"`)),Qa=i.level||Qa,i.mode==="net"?(Wp(i),sr("net",null,i.S)):sr(i.mode,null,i.S)},open:()=>Wp(),join(){let i=xM(tn("code").value).replace(/\D/g,"");if(i.length!==5)return Xe("الرمز ٥ أرقام.");LM(i)},share(){let i=Hu(kt.room);navigator.share?navigator.share({title:"بلياردو",text:`تعال نلعب بلياردو. رمز الغرفة ${Bn(kt.room)}`,url:i}).catch(()=>{}):navigator.clipboard?.writeText(i).then(()=>Xe("نسخنا لك الرابط.")).catch(()=>Xe(i))},startnet(){let i=kt.pl.filter(e=>e.on).map(({id:e,n,k:s})=>({id:e,n,k:s}));if(kt.pl=kt.pl.filter(e=>e.on),i.length<2)return;let t=Zr({...sn},[i.filter((e,n)=>n%2===0),i.filter((e,n)=>n%2)],Math.random()<.5?0:1);sr("net",null,t),kt.net.all({t:"st",S:t})},leave(){if(kt&&kt.net.close(),Ni){let i=Ni.net;Ni=null,i.close()}Ku()},quit(){$?.mode==="net"?(kt&&Te.set("save",null),ro.leave()):Ku()},again(){if($.mode==="free")return ro.free();let i=$.S;Nt.on=mn=!1,$.S=Zr(i.cfg,i.teams,i.start,(i.over!==null,i.score)),ye=null,_s++,kt&&kt.net.all({t:"st",S:$.S}),te="",vt==="replay"&&(Ot=null),zi()},skip(){if(vt==="run")return;let i=ri($.S).n;$.S=Ou($.S),$.S.hand=0,$.S.foul="",$.S.brk&&($.S.hand=2),kt.net.all({t:"st",S:$.S}),Xe(`تخطينا دور ${i}`),te="",zi()},next:RM,replay:CM,endrep:()=>fo(),cam(i){Ot.cam=i.dataset.v,Ot.jump=1,xe()},pp(){!Ot.on&&Ot.t>=(ye.frames.length-1)/60&&(Ot.t=0,Ot.e=0),Ot.on=!Ot.on,xe()},spd(){Ot.spd={1:.25,.25:.5,.5:1}[Ot.spd],xe()},video:IM,view(){bi={cue:"full",full:"top",top:"cue"}[bi],Te.set("pv",bi),mn=bi==="top",xe()},whole(){Nt.on=mn=!1,xe()},above(){Nt.on=!1,mn=!0,xe()},rise(){mn||hf(),_n=!0,mt.p=0,xe(),Pn(1)},fast(){Jt&&(Jt.fast=!Jt.fast),xe()},call:()=>wn("call"),pick(i){xm(+i.dataset.v)},grab(){no()},spin:()=>wn("spin"),mid(){mt.a=mt.b=mt.el=0,xe(),Pn(1)},mv(){vt="place",xe()},ok(){let i=Oe();if(!Zi($.S,i.x,i.z))return Xe("ما ينفع هنا، حرّكها شوي.");vt="aim",Zu(),no()},arr(){Qe=!Qe,vt=Qe?"place":"aim",mn=Qe,Qe||(Zu(),_n=!0),xe()},all(){for(let i of $.S.b)if(i.out){let t=0;do i.x=(Math.random()-.5)*1.8,i.z=(Math.random()-.5)*.9;while($.S.b.some(e=>e!==i&&!e.out&&Math.hypot(e.x-i.x,e.z-i.z)<2.1*.028575)&&t++<200);i.out=0,i.q||=[0,0,0,1]}_t.set($.S.b),xe()},redo(){let i=$.prev;$.S.b=nf(i.b),_t.set($.S.b),Object.assign(mt,i.aim,{p:0}),vt="aim",Qe=!1,no()}};document.addEventListener("click",i=>{let t=i.target.closest("[data-a]");!t||t.disabled||(ir(),ro[t.dataset.a]?.(t))});document.addEventListener("input",i=>{let t=i.target;t.dataset.n!=null?(Li[+t.dataset.n]=t.value.slice(0,16),Te.set("names",Li)):t.id==="el"?(mt.el=t.value/57.3,af(),de(),Pn()):t.id==="scrub"&&(Ot.on=!1,Ot.t=t.value/1e3*(ye.frames.length-1)/60,Ot.e=ye.ev.findIndex(e=>e.t>Ot.t),Ot.e<0&&(Ot.e=ye.ev.length),de())});document.addEventListener("change",i=>{i.target.id==="scrub"&&um()});var um=()=>{let i=document.querySelector("[data-a=pp]");i&&(i.innerHTML=Ot.on?Je.stop:Je.play,i.setAttribute("aria-label",Ot.on?"وقّف":"شغّل"))},bs=tn("cv"),vs=new Map,Di=null,Qr=0,ao=0,nc=0,or=[],rr="",Jl=0,Kl=0,ju=0,Xl=0,oo=()=>!mn&&!Qe&&(vt==="aim"&&(_n||!Le())||["place","think","run"].includes(vt)),hf=()=>{let i=_t.cam.position,t=_t.cam.getWorldDirection(_t.V(0,0,0));Object.assign(Nt,{on:!0,x:i.x,h:i.y,z:i.z,y:Math.atan2(t.z,t.x),p:Math.asin(ve(t.y,-1,1))})},lo=()=>{Nt.x=ve(Nt.x,-2.55,2.55),Nt.z=ve(Nt.z,-2.1,2.1),Nt.h=ve(Nt.h,Math.abs(Nt.x)<1.12+.25&&Math.abs(Nt.z)<.56+.25?.24:.1,1.5)},co=1.12+.17,ho=.56+.17,fm=i=>{let t=Math.PI/2*i;return[2*ho,t,2*co,t,2*ho,t,2*co,t]},Qu=(i,t)=>{let e=fm(t),n=e.reduce((d,f)=>d+f);i=(i%n+n)%n;let s=0;for(;s<7&&i>e[s];)i-=e[s++];let r=(s>>1)*Math.PI/2,a=Math.round(Math.cos(r)),o=Math.round(Math.sin(r)),l=s>>1&1?co:ho,c=s>>1&1?ho:co,[h,u]=s&1?[c+t*Math.cos(i/t),l+t*Math.sin(i/t)]:[c+t,i-l];return[h*a-u*o,h*o+u*a]},zM=(i,t,e)=>{let n=fm(e),s=n.reduce((o,l)=>o+l),r=0,a=1e9;for(let o=s/64,l=0,c=s;o>.001;l=r-o,c=r+o,o/=8)for(let h=l;h<=c;h+=o){let[u,d]=Qu(h,e),f=(u-i)**2+(d-t)**2;f<a&&(a=f,r=h)}return r},po=i=>{let t=ve(Math.hypot(Math.max(0,Math.abs(Nt.x)-co),Math.max(0,Math.abs(Nt.z)-ho)),.4,1.15),e=zM(Nt.x,Nt.z,t),[n,s]=Qu(e,t),[r,a]=Qu(e+i*1.35,t),o=Math.min(1,Math.abs(i)*6),l=Math.atan2(-Nt.z,-Nt.x);Nt.x+=r-n+(n-Nt.x)*o,Nt.z+=a-s+(s-Nt.z)*o;let c=Math.atan2(-Nt.z,-Nt.x);Nt.y+=Math.atan2(Math.sin(c-l),Math.cos(c-l)),lo()},dm=i=>{Nt.x+=Math.cos(Nt.y)*i,Nt.z+=Math.sin(Nt.y)*i,lo()},ia=()=>{Nt.on||(hf(),Nt.h>1.5&&(lo(),Nt.y=Math.atan2(-Nt.z,-Nt.x),Nt.p=Math.atan2(-Nt.h,Math.hypot(Nt.x,Nt.z)*.8)),tm(),Te.get("tip2",0)||(Te.set("tip2",1),Xe("اسحب بإصبعك وتلفّت بمكانك، والأسهم تمشّيك.",0,4500)))};for(let i of tn("walk").querySelectorAll("button")){let t=()=>{so=0,de()};i.addEventListener("pointerdown",e=>{ir(),i.setPointerCapture(e.pointerId),ia(),so=+i.dataset.w,de()});for(let e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,t);i.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.stopPropagation(),ia(),po(i.dataset.w*.12),de())})}var ic=i=>[i.clientX/innerWidth*2-1,1-i.clientY/ci*2];bs.addEventListener("pointerdown",i=>{if(ir(),bs.setPointerCapture(i.pointerId),vs.set(i.pointerId,[i.clientX,i.clientY]),vs.size>1?nc=1:(ao=0,nc=0),or=[],rr="",Jl=Kl=0,ju=i.timeStamp,["spin","pause","call"].includes(te)&&(te="",xe()),vt==="place"&&Le()){let t=_t.pick(...ic(i));if(!t)return;let e=Oe();if(Qe&&(e=$.S.b.filter(n=>!n.out).reduce((n,s)=>Math.hypot(n.x-t.x,n.z-t.z)<Math.hypot(s.x-t.x,s.z-t.z)?n:s),Math.hypot(e.x-t.x,e.z-t.z)>.028575*3&&(e=null)),e){let n=Math.hypot(e.x-t.x,e.z-t.z)<.028575*4;if(!n&&!mn&&!Qe){let s=_t.screen(e.x,e.z);if(Math.hypot(s.x*innerWidth-i.clientX,s.y*ci-i.clientY)>46)return}Di={o:e,dx:n?e.x-t.x:0,dz:n?e.z-t.z:0},uf(t)}}});var uf=i=>{let t=Di.o,e=ve(i.x+Di.dx,-1.12+.028575,$.S.hand===2&&!Qe?kn:1.12-.028575),n=ve(i.z+Di.dz,-.56+.028575,.56-.028575);$.S.b.every(s=>s===t||s.out||(s.x-e)**2+(s.z-n)**2>=4.05*.028575*.028575)&&(t.x=e,t.z=n,_t.set($.S.b),de(),Pn())};bs.addEventListener("pointermove",i=>{let t=vs.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(vs.set(i.pointerId,[i.clientX,i.clientY]),ao+=Math.abs(e)+Math.abs(n),de(),vs.size===2){let[s,r]=[...vs.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Qr&&(vt==="replay"?(Tn.d=ve(Tn.d*Qr/a,.5,2.9),Ot.cam="free"):oo()?(ia(),dm((a-Qr)*.005),po(-e*.0031),Nt.h+=n*.002,lo()):xs=ve(xs-(a-Qr)*.003,0,1)),Qr=a;return}if(Di){let s=_t.pick(...ic(i));s&&uf(s);return}if(te==="wear"){sf+=e*.012,Zl();return}if(vt==="replay"){Ot.cam!=="free"&&(BM(),Ot.cam="free",document.querySelectorAll("[data-a=cam]").forEach(s=>s.setAttribute("aria-pressed",!1))),Tn.a-=e*.007,Tn.p=ve(Tn.p+n*.005,.12,1.5);return}if(oo()){ao>8&&(ia(),lo(),Nt.y+=e*.0042,Nt.p=ve(Nt.p-n*.003,-1.4,.6));return}if(vt==="aim"&&Le()){if(mn){let s=_t.screen(Oe().x,Oe().z),r=s.x*innerWidth,a=s.y*ci,o=Math.atan2(i.clientY-a,i.clientX-r),l=Math.atan2(i.clientY-n-a,i.clientX-e-r);Math.hypot(i.clientX-r,i.clientY-a)>24&&(mt.ang+=ve(Math.atan2(Math.sin(o-l),Math.cos(o-l)),-.4,.4))}else{if(Jl+=e,Kl+=n,rr==="x")for(or.push([i.timeStamp,mt.ang,i.clientX]);or.length>2&&i.timeStamp-or[1][0]>110;)or.shift();!rr&&Math.hypot(Jl,Kl)>7&&(rr=bi==="cue"&&Math.abs(Kl)>Math.abs(Jl)*1.6?"y":"x",Xl=0);let s=Math.max(4,i.timeStamp-ju);ju=i.timeStamp,rr==="x"?(Xl+=(Math.abs(e)/s-Xl)*.35,mt.ang+=e*(7e-4+.0034*Math.min(1,Xl/.9)**1.3)):rr==="y"&&(xs=ve(xs+n*.003,0,1),Te.set("tilt",xs))}Pn()}});var pm=i=>{if(vs.delete(i.pointerId)){if(Qr=0,rr==="x"&&vt==="aim"&&Le()&&!mn&&!vs.size){let t=or.find(e=>i.timeStamp-e[0]<=110);t&&Math.abs(i.clientX-t[2])<9&&(mt.ang=t[1],de(),Pn(1))}if(or=[],Di){Di=null,Pn(1);return}if(ao<9&&!nc&&vt==="place"&&Le()&&!Qe){let t=_t.pick(...ic(i));t&&Math.abs(t.x)<1.12+.05&&Math.abs(t.z)<.56+.05&&(Di={o:Oe(),dx:0,dz:0},uf(t),Di=null,Pn(1));return}if(ao<9&&!nc&&vt==="aim"&&Le()){let t=_t.pick(...ic(i));if(t&&Ms()){let e=_t.pk.findIndex(n=>Math.hypot(n.x-t.x,n.z-t.z)<.12);if(e>=0)return xm(e)}if(t){let e=Oe(),n=$.S.b.filter(s=>!s.out&&(_n||s.id)).map(s=>[Math.hypot(s.x-t.x,s.z-t.z),s]).sort((s,r)=>s[0]-r[0]).find(s=>s[0]<.028575*(_n?3.2:2.4))?.[1];n&&_n?no(n):n&&(mt.ang=Math.atan2(n.z-e.z,n.x-e.x),de(),Pn(1))}}}};bs.addEventListener("pointerup",pm);bs.addEventListener("pointercancel",pm);bs.addEventListener("wheel",i=>{vt==="replay"?Tn.d=ve(Tn.d*(1+i.deltaY*.001),.5,2.9):oo()?(ia(),dm(-i.deltaY*.001)):xs=ve(xs+i.deltaY*6e-4,0,1),de()},{passive:!0});var tf=i=>$.S.b.filter(t=>t.id&&!t.out&&t.id!==i.id&&(t.x-i.x)**2+(t.z-i.z)**2<.0225).map(t=>ei(t.id,t.x,t.z)),$p=(i,t,e,n)=>Ys([ei(0,i.x,i.z),ei(t.id,t.x,t.z),...tf(t)],{s:$s(e,n,mt.a,mt.b,sc(e))},$.S.cfg.pocket,{max:2.5,stop:1}).dir,oi=null,FM=()=>{if(!Le()||$.S.cfg.aim==="none")return;if(mt.p<=.03){oi&&(mt.ang=oi.ang,oi=null);return}let i=Oe();if(!oi){let s=Zs($.S.b,i.x,i.z,mt.ang),r=s.id!=null&&$.S.b.find(o=>o.id===s.id),a=r?$p(i,r,mt.ang,tc(.42)):null;oi={ang:mt.ang,o:a===null?null:r,w:a}}if(!oi.o)return;let t=oi.ang,e=tc(mt.p),n=s=>{let r=$p(i,oi.o,s,e);return r===null?null:Math.atan2(Math.sin(r-oi.w),Math.cos(r-oi.w))};for(let s=0;s<2;s++){let r=n(t),a=n(t+5e-4);if(r===null||a===null||a===r)return;t-=ve(r*5e-4/(a-r),-.004,.004)}Math.abs(t-oi.ang)<.012&&(mt.ang=t)},In=null,lr=i=>{mt.p=ve(i,0,1),FM();let t=tn("pow");t&&(t.children[0].style.transform=`scaleY(${mt.p})`,t.children[1].style.top=mt.p*100+"%",t.children[2].style.opacity=t.children[3].style.opacity=mt.p>.02?0:1,t.children[4].textContent=mt.p>.02?mt.p<.3?"هادية":mt.p<.6?"وسط":mt.p<.85?"قوية":"كسرة":"",t.setAttribute("aria-valuenow",Math.round(mt.p*100))),de(),Pn()},mm=()=>{In?.to!=null&&(lr(In.to),In.to=null)},gm=()=>{if(vt==="aim"&&Le()&&!_n&&mt.p>.03){if(Ms()&&mt.k==null)return lr(0),wn("call"),Xe("اختر جيب السودا أول.");uo({ang:mt.ang,v:tc(mt.p),a:mt.a,b:mt.b,el:mt.el,k:Ms()?mt.k:null})}else lr(0)},xm=i=>{mt.k=i,te==="call"&&(te=""),_i("turn"),xe(),Pn(1)};document.addEventListener("pointerdown",i=>{let t=i.target.closest("#pow");t&&(ir(),In={y:i.clientY,h:t.clientHeight*.86,id:i.pointerId},t.setPointerCapture(i.pointerId),lr(0));let e=i.target.closest("#big");e&&(e.setPointerCapture(i.pointerId),e.on=1,vm(e,i))});document.addEventListener("pointermove",i=>{In&&i.pointerId===In.id&&(In.to=(i.clientY-In.y)/In.h,de());let t=i.target.closest?.("#big");t?.on&&vm(t,i)});document.addEventListener("pointerup",i=>{In&&i.pointerId===In.id&&(mm(),In=null,gm());let t=tn("big");t&&(t.on=0)});document.addEventListener("pointercancel",()=>{In&&(In=null,lr(0))});var vm=(i,t)=>{let e=i.getBoundingClientRect(),n=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2,r=Math.hypot(n,s);r>.55&&(n*=.55/r,s*=.55/r),r<.06&&(n=s=0),mt.a=n,mt.b=s,af(),de(),Pn()};addEventListener("keydown",i=>{if(i.target.matches("input"))return;if(i.key==="Escape"){if(vt==="replay")return fo();if($&&vt!=="over")return te?ro.closeui():wn("pause")}if(vt!=="aim"||!Le()||te)return;if(_n){i.key==="ArrowLeft"||i.key==="ArrowRight"?(ia(),po(i.key==="ArrowLeft"?.08:-.08),de()):(i.key==="Enter"||i.key===" ")&&!i.target.closest("button")&&no();return}let t=i.shiftKey?.001:.012;if(i.key==="ArrowLeft")mt.ang-=t;else if(i.key==="ArrowRight")mt.ang+=t;else if(i.key==="ArrowDown")i.preventDefault(),lr(mt.p+.03);else if(i.key==="ArrowUp")i.preventDefault(),lr(mt.p-.03);else if((i.key==="Enter"||i.key===" ")&&!i.target.closest("button"))ir(),gm();else return;de(),Pn()});var Pe=_t.V,OM=Pe(0,1,0),BM=()=>{let i=_t.cam.position;Tn.d=ve(i.length(),.5,2.9),Tn.p=ve(Math.asin(ve(i.y/i.length(),-1,1)),.12,1.5),Tn.a=Math.atan2(i.z,i.x)},Yp=i=>{let t=innerWidth,e=ci,n=t<e,s=Math.tan(_t.cam.fov*Math.PI/360),r=i?12:76,a=innerHeight-(i?190:n?226:12),o=Math.min((t-(n?16:i?40:300))/(n?1.46:2.6),(a-r)/(n?2.6:1.46)),l=e/o/(2*s),c=(e/2-(r+a)/2)/o;return[n?Pe(-c,l,0):Pe(0,l,c),n?Pe(-c,0,0):Pe(0,0,c),n?Pe(1,0,0):Pe(0,0,-1),l]},kM=i=>innerWidth<innerHeight?Math.cos(i)>=0?0:Math.PI:(Math.sin(i)>=0?1:-1)*Math.PI/2,jl=(i,t,e=26,n=78)=>{e+=ci-innerHeight;let s=innerWidth,r=ci,a=Math.tan(_t.cam.fov*Math.PI/360),o=s/r,l=Pe(Math.cos(i)*Math.cos(t),-Math.sin(t),Math.sin(i)*Math.cos(t)),c=Pe(-Math.sin(i),0,Math.cos(i)),h=c.clone().cross(l),u=-1+16/s,d=1-2*n/r,f=-1+2*e/r,g=Pe(0,0,0),x=3;for(let m=0;m<14;m++){let p=g.clone().addScaledVector(l,-x),_=9,M=-9,y=9,b=-9;for(let E of[-1,1])for(let C of[-1,1]){let L=Pe(E*(1.12+.17),.045,C*(.56+.17)).sub(p),S=Math.max(.1,L.dot(l)),v=L.dot(c)/(S*a*o),I=L.dot(h)/(S*a);_=Math.min(_,v),M=Math.max(M,v),y=Math.min(y,I),b=Math.max(b,I)}g.addScaledVector(c,(_+M)/2*x*a*o*.8).addScaledVector(h,((y+b)/2-(f+d)/2)*x*a*.8),x*=1+.75*(Math.max((M-_)/(-2*u),(b-y)/(d-f))-1)}return[g.clone().addScaledVector(l,-x),g]},ff=(i,t)=>[ve(Math.cos(i)*(1.12+.17+t),-2.55,2.55),ve(Math.sin(i)*(.56+.17+t),-2.1,2.1)],VM=i=>{if(!Nt.on)return jl(li,.95,i,$.mode==="net"&&innerHeight>innerWidth?250:78);let t=Math.cos(Nt.p);return[Pe(Nt.x,Nt.h,Nt.z),Pe(Nt.x+Math.cos(Nt.y)*t,Nt.h+Math.sin(Nt.p),Nt.z+Math.sin(Nt.y)*t)]},HM=()=>{if(vt==="aim"&&Le()&&!_n){let i=Oe(),t=-Math.cos(mt.ang),e=-Math.sin(mt.ang),n=0;for(;Math.abs(i.x+t*n)<1.12+.42&&Math.abs(i.z+e*n)<.56+.42;)n+=.03;return[i.x+t*n,i.z+e*n]}if(Nt.on){let i=Math.hypot(Nt.x/(1.12+.45),Nt.z/(.56+.45));return i<1?[Nt.x/(i||1),Nt.z/(i||1)]:[Nt.x,Nt.z]}return ff(li+Math.PI+GM(ys)*.7,.6)},GM=i=>Math.max(0,$?.S.teams.flat().findIndex(t=>t.id===i)??0),WM=()=>{let i=_t.cam.position,t=_t.cam.getWorldDirection(Pe()),e=(r,a,o)=>{let l=ve((r-a)/(o-a),0,1);return l*l*(3-2*l)},n=Math.max(e(i.y,1.35,1.75),e(Math.abs(i.x),2.8,3.1),e(Math.abs(i.z),2.4,2.8));if(!n)return .03;let s=99;for(let r of[-1,1])for(let a of[-1,1])s=Math.min(s,Pe(r*(1.12+.18),.05,a*(.56+.18)).sub(i).dot(t));return Math.max(.03,(s-.12)*n)},ef=!0,qu=0,Ui=null;function XM(i,t){let e=_t.cam.aspect<1,n,s,r=OM,a=1-Math.exp(-t*7),o=.03,l=(h,u,d,f,g=0)=>{let x=(f||(e?1.15:.8))+d*1,m=Math.max(.24+d*.95,g),p=Math.cos(u),_=Math.sin(u);return[Pe(h.x-p*x*Math.cos(m),.028575+x*Math.sin(m),h.z-_*x*Math.cos(m)),Pe(h.x+p*.55*(1-d),0,h.z+_*.55*(1-d))]};if(vt==="menu"&&te==="wear"){let h=innerWidth>=820;n=Pe(1.9,.5,h?1.35:1.5),s=Pe(h?2.62:1.95,h?.08:e?-.3:-.45,-1.25),a=1-Math.exp(-t*5),de()}else if(vt==="menu"){let h=.3+Math.sin(i/9e3)*.28,u=innerWidth>=820;if(n=Pe(Math.cos(h)*2.45,1.05,Math.sin(h)*1.9),s=Pe(.1,e?-.95:0,0),u){let d=Pe(-Math.sin(h),0,Math.cos(h));s.addScaledVector(d,-.75)}a=1-Math.exp(-t*3),de()}else if(vt==="replay"){let h=ye,u=Math.max(0,Ot.t),d=h.start.find(f=>f.id===0);if(Ot.cam==="free"){let f=Math.cos(Tn.p)*Tn.d;n=Pe(Math.cos(Tn.a)*f,Math.sin(Tn.p)*Tn.d,Math.sin(Tn.a)*f),s=Pe(0,0,0),a=1}else if(Ot.cam==="top")[n,s,r,o]=Yp(1),o-=.9;else if(Ot.cam==="ball"){let f=_t.balls.get(0).position;[n,s]=l({x:f.x,z:f.z},h.shot.ang,.12,.62),a=1-Math.exp(-t*5)}else if(Ot.cam==="pocket"){let f=h.potted[0]?h.potted[0].p:5,g=[-1,-1,0,0,1,1][f],x=f%2?1:-1;n=Pe(g*(1.12+.4),.42,x*(.56+(g?.32:.6))),s=Pe(g*.35,-.05,-x*.05)}else Ot.cam==="side"?[n,s]=jl(-Math.PI/2,.5,190):[n,s]=jl(kM(h.shot.ang),.62,190);(Ot.jump||!Ot.seen)&&(a=1,Ot.jump=0,Ot.seen=1)}else if(mn&&vt!=="over")[n,s,r,o]=Yp(),o-=.9;else if(vt==="over"){let h=i/6e3;n=Pe(Math.cos(h)*2.1,1.1,Math.sin(h)*1.7),s=Pe(0,e?-.6:0,0),de(),a=1-Math.exp(-t*2)}else vt==="run"||oo()?([n,s]=VM(e?158:96),a=1-Math.exp(-t*(Nt.on?15:3.4))):bi==="full"?[n,s]=jl(mt.ang,.8,e?150:26):(qu+=(sc()+.2-qu)*(1-Math.exp(-t*6)),[n,s]=l(Oe(),mt.ang,xs,0,qu),e||(s.y+=.09),te==="spin"&&e&&(s.y-=.32));let c=_t.cam.position.distanceToSquared(n)+(vt==="menu"?1:0);_t.view(n,s,r,ef?1:a),o=WM(),_t.cam.near=o,_t.cam.updateProjectionMatrix();{let h=_t.cam.position,u=0;for(let f of[-1.12,1.12])for(let g of[-.56,.56])u=Math.max(u,Math.hypot(h.x-f,h.y,h.z-g));let d=o>.5;if(te==="wear")_t.focus(2.6,3);else if(vt==="replay"&&Ot.cam==="ball"){let f=_t.balls.get(0).position;_t.focus(h.distanceTo(f)+.45,1.4)}else _t.focus(d?9:u+.05,2.2)}c>1e-6&&de(),ef=!1}var ql=new Map;function qM(){let i=$&&vt!=="replay"&&vt!=="over"&&!["end","pause","spin"].includes(te),t=i?_t.tags():[];for(let[e,n]of ql)t.some(s=>s.id===e)||(n.remove(),ql.delete(e));for(let e of t){let n=ql.get(e.id);n||(n=document.createElement("span"),n.className="tag",tn("tags").append(n),ql.set(e.id,n)),n.textContent!==e.n&&(n.textContent=e.n),n.style.transform=`translate(${(e.x*innerWidth).toFixed(1)}px,${(e.y*ci).toFixed(1)}px) translate(-50%,-100%)`}}var Zp="",$u=null,$M=(i,t,e)=>{let n=tc(mt.p>.03?mt.p:.42),s=[mt.ang,mt.a,mt.b,mt.el,n,i.x,i.z,t.x,t.z,...tf(t).flatMap(u=>[u.x,u.z])].join();if(s===Zp)return $u;Zp=s;let r=Ys([ei(0,i.x,i.z),ei(t.id,t.x,t.z),...tf(t)],{s:$s(mt.ang,n,mt.a,mt.b,sc())},$.S.cfg.pocket,{max:e.d/n*1.6+.5});if(r.first===null)return $u=null;let a=Math.min(r.frames.length-1,Math.round((r.firstT+.32)*60)),o=r.frames[a],l=o[0]-e.x,c=o[2]-e.z,h=Math.hypot(l,c);return $u={a:Math.atan2(c,l),d:o[7]?0:Math.min(.24,h),o:r.dir,far:r.dir===null?9:Zs($.S.b.filter(u=>u.id!==t.id),t.x,t.z,r.dir).d}},jr=null,Ja=0,YM=i=>{if(jr!==null){let a=Math.atan2(Math.sin(jr-li),Math.cos(jr-li));if(Math.abs(a)<.004)if(li=jr,jr=null,$?.mode==="net")for(let o of rc.keys())cf(o);else $&&Ju();else li+=Math.sign(a)*Math.min(Math.abs(a)*3.2+.05,2.4)*i;de();return}if(!($&&!Le()&&!mn&&!io&&te!=="pause"&&(vt==="think"&&Ui||vt==="aim"))){Ja=0;return}let e=Oe(),n=Ui?Ui.ang:mt.ang,s=e.x-Math.cos(n)*1.3,r=e.z-Math.sin(n)*1.3;if(Nt.on){let a=_t.men.get(cm(lf()));if(!a)return;let o=Nt.x-a.x,l=Nt.z-a.z;if(Math.hypot(o,l)<.85){let c=Nt.x*a.z-Nt.z*a.x;po((c>0?-1:1)*Math.min(i,.05)*.8),de()}return}Ja=s*Math.cos(li)+r*Math.sin(li)<(innerWidth<innerHeight?-.1:-.06)?Ja+i:0,Ja>.35&&(Ja=0,jr=Math.atan2(Math.sin(li+Math.PI),Math.cos(li+Math.PI)))},Jp=0,Ka=0,Kp=0,jp=0,Yu=.016,_m=0;for(let i of["pointerdown","keydown","resize"])addEventListener(i,()=>{_m=performance.now()},!0);function ym(i){requestAnimationFrame(ym);let t=Math.min(.1,(i-Jp)/1e3||.016);if(Jp=i,mm(),vt==="run"){let e=Jt.t;Jt.t+=t*(Jt.fast?2.5:1),de();let n=Jt.c,s=ye.shot;if(Jt.t<0){let r=1-Jt.t/Jt.t0;_t.cue(1,n,s.ang,Jt.pull*(1-r*r),s.a,s.b,s.el)}else{e<0&&_i("cue",ye.shot.v);{let r=Jt.t,a=Math.min(Jt.go,.008+s.v*.014),o=ve((r-.1)/.45,0,1);_t.cue(r<.55,n,s.ang,r<.1?-a*Math.sin(r/.1*Math.PI/2):-a+(a+.3)*o*o,s.a,s.b,s.el+.12*o*o)}for(_t.frame(ye,Jt.t);Jt.e<ye.ev.length&&ye.ev[Jt.e].t<=Jt.t;){let r=ye.ev[Jt.e++];_i(r.k,r.v),r.k==="pot"&&navigator.vibrate?.(18)}Jt.t>=Jt.end+.25&&!Jt.done&&(Jt.done=1,nm())}}else if(vt==="replay"){let e=(ye.frames.length-1)/60,n=Ot.t;if(Ot.on){for(Ot.t+=t*Ot.spd,de(),(n<0&&Ot.t>=0||n===0)&&_i("cue",ye.shot.v);Ot.e<ye.ev.length&&ye.ev[Ot.e].t<=Ot.t;){let r=ye.ev[Ot.e++];_i(r.k,r.v)}Ot.t>=e+(Fe&&!Fe.file?.5:0)&&(Ot.t=e,Ot.on=!1,Fe&&!Fe.file?sm():um());let s=tn("scrub");s&&(s.value=1e3*ve(Ot.t/e,0,1))}_t.frame(ye,Math.max(0,Ot.t)),_t.cue(0)}else if($&&["aim","place","think"].includes(vt)&&i-eo<700){let e=Oe();if(vt!=="place")if(Le()?_n:io)_t.cue(0),_t.aim(null),_t.halo(Le()?e:null);else{let s=Zs($.S.b,e.x,e.z,mt.ang),r=s.id!=null&&$.S.b.find(a=>a.id===s.id);_t.aim(vt==="think"?null:e,mt.ang,s,r,Le()?$.S.cfg.aim:"short",r&&Le()&&$.S.cfg.aim!=="none"?$M(e,r,s):null,r?Zs($.S.b.filter(a=>a!==r),r.x,r.z,Math.atan2(r.z-s.z,r.x-s.x)).d:9),_t.ringColor($.mode==="free"||!r||ms($.S,s.id)),_t.cue(1,e,mt.ang,.012+mt.p*.3,mt.a,mt.b,sc()),_t.halo(null)}else _t.cue(0),_t.aim(null),_t.halo(Qe?Di?.o:e,Qe||Zi($.S,e.x,e.z))}{let e=$&&vt!=="menu"&&vt!=="over"&&!Le()&&!io&&(vt==="think"&&Ui||vt==="aim"||vt==="run"&&!Jt.mine&&Jt.t<.8),n=e?lf():-1;vt!=="think"&&vt!=="run"&&(Ui=null),_t.shooter(e?cm(n):null,e?{c:vt==="run"?Jt.c:Oe(),ang:vt==="run"?ye.shot.ang:Ui?Ui.ang:mt.ang}:null)}if(YM(t),_t.calls(vt==="aim"&&Ms()||vt==="run"&&ye.shot.k!=null||vt==="think"&&mt.k!=null,vt==="run"?ye.shot.k:mt.k,i),vt==="aim"&&Ms()&&mt.k==null&&de(),na&&$&&(vt==="aim"||vt==="place"||vt==="replay")){let e=na-Date.now(),n=tn("clk"),s=Math.ceil(e/1e3);n&&(n.style.transform=`scaleX(${ve(e/1e3/$.S.cfg.clock,0,1)})`,n.classList.toggle("low",e<8e3)),s!==Kp&&s<=5&&s>0&&(Kp=s,_i("tick")),e<=(kt&&!Le()?-1500:0)&&!($.mode==="net"&&!kt)&&(na=0,vt==="replay"&&fo(!0),In=null,AM())}Ya+=(so-Ya)*(1-Math.exp(-t*8)),Math.abs(Ya)>.01&&Nt.on?(po(Ya*.95*t),de()):so||(Ya=0),vt!=="menu"&&UM(i),_t.people(t,i-eo<700,vt==="run")&&de(),XM(i,t),qM(),!((vt==="menu"||vt==="over")&&(i-jp<30||i-_m>6e4))&&(jp=i,(i-eo<700||Fe&&!Fe.file)&&(_t.render(i/1e3),Ka=t>.022&&vt!=="menu"&&vt!=="over"?Ka+1:Math.max(0,Ka-1),Yu+=(t-Yu)*.05,Ka>40&&(Ka=0,_t.slower(Yu>.042)&&de())))}var Mm=()=>{let i=navigator.standalone&&innerWidth<innerHeight?screen.height-innerHeight:0;ci=innerHeight+(i>0&&i<100?i:0),bs.style.height=ci+"px",document.documentElement.style.height=document.body.style.height=ci>innerHeight?ci+"px":"",_t.size(innerWidth,ci),ef=!0,de()};addEventListener("resize",Mm);document.addEventListener("visibilitychange",()=>{de(),document.hidden||ir()});document.addEventListener("touchstart",i=>{i.cancelable&&i.target.closest?.("#walk,#pow,#big,#cv")&&i.preventDefault()},{passive:!1});document.addEventListener("gesturestart",i=>i.preventDefault());var ja=null;setInterval(()=>{$&&!document.hidden&&!ja&&navigator.wakeLock&&(ja=1,navigator.wakeLock.request("screen").then(i=>{ja=i,i.addEventListener("release",()=>ja=null)}).catch(()=>{setTimeout(()=>ja=null,6e4)}))},5e3);_t.cue(0);_t.aim(null);_t.halo(null);bs.addEventListener("webglcontextlost",i=>{i.preventDefault(),Qp();let t=Date.now();t-Te.get("lost",0)>3e4?(Te.set("lost",t),location.reload()):Xe("الجهاز ضغط على الرسم. افتح الصفحة من جديد.",1,9e3)});var Ss=i=>_t.setup(i).then(t=>{t&&(tn("cv").className="rdy"),de()}).catch(()=>{Xe("ما كملت صور الطاولة. نحاول مرة ثانية…",0,4e3),setTimeout(()=>Ss($?$.S.cfg:sn),4e3)});Mm();hm();Ss(sn);wn($a?"room":"menu");requestAnimationFrame(ym);["localhost","127.0.0.1"].includes(location.hostname)&&(window.T={get M(){return $},get ph(){return vt},get aim(){return mt},get rep(){return ye},get H(){return kt},get rec(){return Fe},get run(){return Jt},shoot:uo,think:Vu,A:ro,G:_t,canPlace:Zi,apply:im,turn:zi,set M_(i){i($)}});
