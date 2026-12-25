{let n=r=>r&&r.nodeType===3?r.parentElement:r,t=r=>!!n(r)?.closest?.("input,textarea"),e=r=>!!n(r)?.closest?.("a,button,label,select,summary,[role=button],[onclick]"),i=document.createElement("style");i.textContent="*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}",document.head.append(i);for(let r of["selectstart","contextmenu","dragstart"])document.addEventListener(r,a=>{t(a.target)||a.preventDefault()},!0);document.addEventListener("selectionchange",()=>{let r=getSelection();r&&!r.isCollapsed&&!t(document.activeElement)&&!t(r.anchorNode)&&r.removeAllRanges()});let s=0;document.addEventListener("touchend",r=>{let a=r.timeStamp-s;s=r.timeStamp,a<400&&r.cancelable&&!t(r.target)&&!e(r.target)&&getComputedStyle(n(r.target)).cursor!=="pointer"&&r.preventDefault()},{passive:!1})}var sm=0,tf=1,rm=2;var pd=1,am=2,mi=3,Gi=0,gn=1,Qe=2,Vi=0,sr=1,Lo=2,ef=3,nf=4,om=5,hs=100,lm=101,cm=102,hm=103,um=104,fm=200,dm=201,pm=202,mm=203,Ac=204,Rc=205,gm=206,xm=207,vm=208,_m=209,ym=210,Mm=211,bm=212,Sm=213,wm=214,Cc=0,Ic=1,Pc=2,lr=3,Lc=4,Dc=5,Uc=6,Nc=7,md=0,Tm=1,Em=2,ni=0,Am=1,Rm=2,Cm=3,Im=4,Pm=5,Lm=6,Dm=7;var gd=300,cr=301,hr=302,ta=303,zc=304,ol=306,En=1e3,fs=1001,Fc=1002,Tn=1003,Um=1004;var Za=1005;var mn=1006,Wl=1007;var ds=1008;var _i=1009,xd=1010,vd=1011,ea=1012,Qh=1013,yi=1014,Nn=1015,bs=1016,tu=1017,eu=1018,ur=1020,_d=35902,yd=1021,Md=1022,wn=1023,bd=1024,Sd=1025,rr=1026,fr=1027,nu=1028,iu=1029,wd=1030,su=1031;var ru=1033,Ao=33776,Ro=33777,Co=33778,Io=33779,Oc=35840,Bc=35841,kc=35842,Vc=35843,Hc=36196,Gc=37492,Wc=37496,Xc=37808,qc=37809,$c=37810,Yc=37811,Zc=37812,Jc=37813,Kc=37814,jc=37815,Qc=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,Po=36492,rh=36494,ah=36495,Td=36283,oh=36284,lh=36285,ch=36286;var Do=2300,hh=2301,Xl=2302,sf=2400,rf=2401,af=2402;var Nm=3200,zm=3201;var Ed=0,Fm=1,ti="",Ke="srgb",si="srgb-linear",ll="linear",we="srgb";var Fs=7680;var of=519,Om=512,Bm=513,km=514,Ad=515,Vm=516,Hm=517,Gm=518,Wm=519,uh=35044;var lf="300 es",gi=2e3,Uo=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,fh=180/Math.PI;function xi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function je(n,t,e){return Math.max(t,Math.min(e,n))}function Xm(n,t){return(n%t+t)%t}function $l(n,t,e){return(1-e)*n+e*t}function ei(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Te(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],h=i[5],g=i[8],x=s[0],m=s[3],d=s[6],v=s[1],b=s[4],S=s[7],P=s[2],E=s[5],I=s[8];return r[0]=a*x+o*v+l*P,r[3]=a*m+o*b+l*E,r[6]=a*d+o*S+l*I,r[1]=c*x+u*v+f*P,r[4]=c*m+u*b+f*E,r[7]=c*d+u*S+f*I,r[2]=p*x+h*v+g*P,r[5]=p*m+h*b+g*E,r[8]=p*d+h*S+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,p=o*l-u*r,h=c*r-a*l,g=e*f+i*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=p*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new te;function Rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qm(){let n=No("canvas");return n.style.display="block",n}var cf={};function Zr(n){n in cf||(cf[n]=!0,console.warn(n))}function $m(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ym(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fe={enabled:!0,workingColorSpace:si,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(n.r=vi(n.r),n.g=vi(n.g),n.b=vi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(n.r=ar(n.r),n.g=ar(n.g),n.b=ar(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ti?ll:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],ff=[.3127,.329],df=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[si]:{primaries:hf,whitePoint:ff,transfer:ll,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:hf,whitePoint:ff,transfer:we,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});var Os,dh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Os===void 0&&(Os=No("canvas")),Os.width=t.width,Os.height=t.height;let i=Os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zl(s[a].image)):r.push(Zl(s[a]))}else r=Zl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Km=0,tn=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fs,s=fs,r=mn,a=ds,o=wn,l=_i,c=n.DEFAULT_ANISOTROPY,u=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=xi(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=gd;tn.DEFAULT_ANISOTROPY=1;var de=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(h+1)/2,P=(d+1)/2,E=(u+p)/4,I=(f+x)/4,D=(g+m)/4;return b>S&&b>P?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=I/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=D/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=I/r,s=D/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(p-u)/v,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends Wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends ph{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fo=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],p=r[a+0],h=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==h||u!==g){let m=1-o,d=l*p+c*h+u*g+f*x,v=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let P=Math.sqrt(b),E=Math.atan2(P,d*v);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}let S=o*v;if(l=l*m+p*S,c=c*m+h*S,u=u*m+g*S,f=f*m+x*S,m===1-o){let P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],p=r[a+1],h=r[a+2],g=r[a+3];return t[e]=o*g+u*f+l*h-c*p,t[e+1]=l*g+u*p+c*f-o*h,t[e+2]=c*g+u*h+o*p-l*f,t[e+3]=u*g-o*f-l*p-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),p=l(i/2),h=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"YZX":this._x=p*u*f+c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f-p*h*g;break;case"XZY":this._x=p*u*f-c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=i+o+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-e;return this._w=h*a+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new N,mf=new An,Mi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Ka.subVectors(this.max,Or),Bs.subVectors(t.a,Or),ks.subVectors(t.b,Or),Vs.subVectors(t.c,Or),Ui.subVectors(ks,Bs),Ni.subVectors(Vs,ks),is.subVectors(Bs,Vs);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-is.z,is.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,is.z,0,-is.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-is.y,is.x,0];return!Kl(e,Bs,ks,Vs,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Kl(e,Bs,ks,Vs,Ka))?!1:(ja.crossVectors(Ui,Ni),e=[ja.x,ja.y,ja.z],Kl(e,Bs,ks,Vs,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new N,new N,new N,new N,new N,new N,new N,new N],Gn=new N,Ja=new Mi,Bs=new N,ks=new N,Vs=new N,Ui=new N,Ni=new N,is=new N,Or=new N,Ka=new N,ja=new N,ss=new N;function Kl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var jm=new Mi,Br=new N,jl=new N,zn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(jl)),this.expandByPoint(Br.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new N,Ql=new N,Qa=new N,zi=new N,tc=new N,to=new N,ec=new N,na=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ql.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qa),o=zi.dot(this.direction),l=-zi.dot(Qa),c=zi.lengthSq(),u=Math.abs(1-a*a),f,p,h,g;if(u>0)if(f=a*l-o,p=a*o-l,g=r*u,f>=0)if(p>=-g)if(p<=g){let x=1/u;f*=x,p*=x,h=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ql).addScaledVector(Qa,p),h}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,r){tc.subVectors(e,t),to.subVectors(i,t),ec.crossVectors(tc,to);let a=this.direction.dot(ec),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,t);let l=o*this.direction.dot(to.crossVectors(zi,to));if(l<0)return null;let c=o*this.direction.dot(tc.cross(zi));if(c<0||l+c>a)return null;let u=-o*zi.dot(ec);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,a,o,l,c,u,f,p,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,p,h,g,x,m)}set(t,e,i,s,r,a,o,l,c,u,f,p,h,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*u,h=a*f,g=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+h*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*u,h=l*f,g=c*u,x=c*f;e[0]=p+x*o,e[4]=g*o-h,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=h*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*u,h=l*f,g=c*u,x=c*f;e[0]=p-x*o,e[4]=-a*f,e[8]=g+h*o,e[1]=h+g*o,e[5]=a*u,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*u,h=a*f,g=o*u,x=o*f;e[0]=l*u,e[4]=g*c-h,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=h*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,h=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-p*f,e[8]=g*f+h,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=a*l,h=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+x,e[5]=a*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=o*u,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qm,t,t0)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(i,bn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(i,bn)),Fi.normalize(),eo.crossVectors(bn,Fi),s[0]=Fi.x,s[4]=eo.x,s[8]=bn.x,s[1]=Fi.y,s[5]=eo.y,s[9]=bn.y,s[2]=Fi.z,s[6]=eo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],h=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],b=i[7],S=i[11],P=i[15],E=s[0],I=s[4],D=s[8],T=s[12],y=s[1],C=s[5],q=s[9],H=s[13],$=s[2],tt=s[6],J=s[10],ct=s[14],K=s[3],vt=s[7],bt=s[11],Ct=s[15];return r[0]=a*E+o*y+l*$+c*K,r[4]=a*I+o*C+l*tt+c*vt,r[8]=a*D+o*q+l*J+c*bt,r[12]=a*T+o*H+l*ct+c*Ct,r[1]=u*E+f*y+p*$+h*K,r[5]=u*I+f*C+p*tt+h*vt,r[9]=u*D+f*q+p*J+h*bt,r[13]=u*T+f*H+p*ct+h*Ct,r[2]=g*E+x*y+m*$+d*K,r[6]=g*I+x*C+m*tt+d*vt,r[10]=g*D+x*q+m*J+d*bt,r[14]=g*T+x*H+m*ct+d*Ct,r[3]=v*E+b*y+S*$+P*K,r[7]=v*I+b*C+S*tt+P*vt,r[11]=v*D+b*q+S*J+P*bt,r[15]=v*T+b*H+S*ct+P*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],h=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*o*p+i*c*p+s*o*h-i*l*h)+x*(+e*l*h-e*c*p+r*a*p-s*a*h+s*c*u-r*l*u)+m*(+e*c*f-e*o*h-r*a*f+i*a*h+r*o*u-i*c*u)+d*(-s*o*u-e*l*f+e*o*p+s*a*f-i*a*p+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],h=t[11],g=t[12],x=t[13],m=t[14],d=t[15],v=f*m*c-x*p*c+x*l*h-o*m*h-f*l*d+o*p*d,b=g*p*c-u*m*c-g*l*h+a*m*h+u*l*d-a*p*d,S=u*x*c-g*f*c+g*o*h-a*x*h-u*o*d+a*f*d,P=g*f*l-u*x*l-g*o*p+a*x*p+u*o*m-a*f*m,E=e*v+i*b+s*S+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=v*I,t[1]=(x*p*r-f*m*r-x*s*h+i*m*h+f*s*d-i*p*d)*I,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*I,t[3]=(f*l*r-o*p*r-f*s*c+i*p*c+o*s*h-i*l*h)*I,t[4]=b*I,t[5]=(u*m*r-g*p*r+g*s*h-e*m*h-u*s*d+e*p*d)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*I,t[7]=(a*p*r-u*l*r+u*s*c-e*p*c-a*s*h+e*l*h)*I,t[8]=S*I,t[9]=(g*f*r-u*x*r-g*i*h+e*x*h+u*i*d-e*f*d)*I,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*d+e*o*d)*I,t[11]=(u*o*r-a*f*r-u*i*c+e*f*c+a*i*h-e*o*h)*I,t[12]=P*I,t[13]=(u*x*s-g*f*s+g*i*p-e*x*p-u*i*m+e*f*m)*I,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*I,t[15]=(a*f*s-u*o*s+u*i*l-e*f*l-a*i*p+e*o*p)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,p=r*c,h=r*u,g=r*f,x=a*u,m=a*f,d=o*f,v=l*c,b=l*u,S=l*f,P=i.x,E=i.y,I=i.z;return s[0]=(1-(x+d))*P,s[1]=(h+S)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(h-S)*E,s[5]=(1-(p+d))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+b)*I,s[9]=(m-v)*I,s[10]=(1-(p+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,u=1/a,f=1/o;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,e.setFromRotationMatrix(Wn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=gi){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),h,g;if(o===gi)h=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Uo)h=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gi){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(a-r),p=(e+t)*c,h=(i+s)*u,g,x;if(o===gi)g=(a+r)*f,x=-2*f;else if(o===Uo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hs=new N,Wn=new ge,Qm=new N(0,0,0),t0=new N(1,1,1),Fi=new N,eo=new N,bn=new N,gf=new ge,xf=new An,Rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e0=0,vf=new N,Gs=new An,fi=new ge,no=new N,kr=new N,n0=new N,i0=new An,_f=new N(1,0,0),yf=new N(0,1,0),Mf=new N(0,0,1),bf={type:"added"},s0={type:"removed"},Ws={type:"childadded",child:null},nc={type:"childremoved",child:null},xn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Rn,i=new An,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new te}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?no.copy(t):no.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(kr,no,this.up):fi.lookAt(no,kr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(fi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s0),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,n0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),p=a(t.skeletons),h=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};xn.DEFAULT_UP=new N(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new N,di=new N,ic=new N,pi=new N,Xs=new N,qs=new N,Sf=new N,sc=new N,rc=new N,ac=new N,oc=new de,lc=new de,cc=new de,ki=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),di.subVectors(i,e),ic.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(di),l=Xn.dot(ic),c=di.dot(di),u=di.dot(ic),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,h=(c*l-o*u)*p,g=(a*u-o*l)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,i),cc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(cc,r.z),a}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),di.subVectors(t,e),Xn.cross(di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Xn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),qs.subVectors(r,i),sc.subVectors(t,i);let l=Xs.dot(sc),c=qs.dot(sc);if(l<=0&&c<=0)return e.copy(i);rc.subVectors(t,s);let u=Xs.dot(rc),f=qs.dot(rc);if(u>=0&&f<=u)return e.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Xs,a);ac.subVectors(t,r);let h=Xs.dot(ac),g=qs.dot(ac);if(g>=0&&h<=g)return e.copy(r);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(qs,o);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Sf.subVectors(r,s),o=(f-u)/(f-u+(h-g)),e.copy(s).addScaledVector(Sf,o);let d=1/(m+x+p);return a=x*d,o=p*d,e.copy(i).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},io={h:0,s:0,l:0};function hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Xm(t,1),e=je(e,0,1),i=je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return fe.fromWorkingColorSpace(an.copy(this),t),Math.round(je(an.r*255,0,255))*65536+Math.round(je(an.g*255,0,255))*256+Math.round(je(an.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(an.copy(this),e);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ke){fe.fromWorkingColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(io);let i=$l(Oi.h,io.h,e),s=$l(Oi.s,io.s,e),r=$l(Oi.l,io.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Wt;Wt.NAMES=Cd;var r0=0,bi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=xi(),this.name="",this.blending=sr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Rc&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Cn=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new N,so=new ut,Ne=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uh,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uh&&(t.usage=this.usage),t}};var Oo=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Bo=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},a0=0,Un=new ge,uc=new xn,$s=new N,Sn=new Mi,Vr=new Mi,Je=new N,De=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?Bo:Oo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Sn.min,Vr.min),Sn.expandByPoint(Je),Je.addVectors(Sn.max,Vr.max),Sn.expandByPoint(Je)):(Sn.expandByPoint(Vr.min),Sn.expandByPoint(Vr.max))}Sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Je.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),Je.add($s)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let c=new N,u=new N,f=new N,p=new ut,h=new ut,g=new ut,x=new N,m=new N;function d(D,T,y){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,y),p.fromBufferAttribute(r,D),h.fromBufferAttribute(r,T),g.fromBufferAttribute(r,y),u.sub(c),f.sub(c),h.sub(p),g.sub(p);let C=1/(h.x*g.y-g.x*h.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(C),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(C),o[D].add(x),o[T].add(x),o[y].add(x),l[D].add(m),l[T].add(m),l[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,T=v.length;D<T;++D){let y=v[D],C=y.start,q=y.count;for(let H=C,$=C+q;H<$;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let b=new N,S=new N,P=new N,E=new N;function I(D){P.fromBufferAttribute(s,D),E.copy(P);let T=o[D];b.copy(T),b.sub(P.multiplyScalar(P.dot(T))).normalize(),S.crossVectors(E,T);let C=S.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,C)}for(let D=0,T=v.length;D<T;++D){let y=v[D],C=y.start,q=y.count;for(let H=C,$=C+q;H<$;H+=3)I(t.getX(H+0)),I(t.getX(H+1)),I(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let d=0;d<u;d++)p[g++]=c[h++]}return new Ne(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let p=c[u],h=t(p,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new ge,rs=new na,ro=new zn,Tf=new N,ao=new N,oo=new N,lo=new N,fc=new N,co=new N,Ef=new N,ho=new N,Qt=class extends xn{constructor(t=new De,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(fc.fromBufferAttribute(f,t),a?co.addScaledVector(fc,u):co.addScaledVector(fc.sub(e),u))}e.add(co)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(ro.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ro,Tf)===null||rs.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(wf.copy(r).invert(),rs.copy(t.ray).applyMatrix4(wf),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let S=v,P=b;S<P;S+=3){let E=o.getX(S),I=o.getX(S+1),D=o.getX(S+2);s=uo(this,d,t,i,c,u,f,E,I,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let v=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=uo(this,a,t,i,c,u,f,v,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let S=v,P=b;S<P;S+=3){let E=S,I=S+1,D=S+2;s=uo(this,d,t,i,c,u,f,E,I,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let v=m,b=m+1,S=m+2;s=uo(this,a,t,i,c,u,f,v,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function o0(n,t,e,i,s,r,a,o){let l;if(t.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;ho.copy(o),ho.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:n}}function uo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ao),n.getVertexPosition(l,oo),n.getVertexPosition(c,lo);let u=o0(n,t,e,i,ao,oo,lo,Ef);if(u){let f=new N;ki.getBarycoord(Ef,ao,oo,lo,f),s&&(u.uv=ki.getInterpolatedAttribute(s,o,l,c,f,new ut)),r&&(u.uv1=ki.getInterpolatedAttribute(r,o,l,c,f,new ut)),a&&(u.normal=ki.getInterpolatedAttribute(a,o,l,c,f,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new N,materialIndex:0};ki.getNormal(ao,oo,lo,p.normal),u.face=p,u.barycoord=f}return u}var Xi=class n extends De{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function g(x,m,d,v,b,S,P,E,I,D,T){let y=S/I,C=P/D,q=S/2,H=P/2,$=E/2,tt=I+1,J=D+1,ct=0,K=0,vt=new N;for(let bt=0;bt<J;bt++){let Ct=bt*C-H;for(let $t=0;$t<tt;$t++){let ie=$t*y-q;vt[x]=ie*v,vt[m]=Ct*b,vt[d]=$,c.push(vt.x,vt.y,vt.z),vt[x]=0,vt[m]=0,vt[d]=E>0?1:-1,u.push(vt.x,vt.y,vt.z),f.push($t/I),f.push(1-bt/D),ct+=1}}for(let bt=0;bt<D;bt++)for(let Ct=0;Ct<I;Ct++){let $t=p+Ct+tt*bt,ie=p+Ct+tt*(bt+1),et=p+(Ct+1)+tt*(bt+1),pt=p+(Ct+1)+tt*bt;l.push($t,ie,pt),l.push(ie,et,pt),K+=6}o.addGroup(h,K,T),h+=K,p+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=dr(n[e]);for(let s in i)t[s]=i[s]}return t}function l0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Id(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var c0={clone:dr,merge:un},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ko=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new N,Af=new ut,Rf=new ut,on=class extends ko{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fh*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Rf),e.subVectors(Rf,Af)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ql*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ys=-90,Zs=1,gh=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new on(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let a=new on(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let o=new on(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let l=new on(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new on(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,p,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Vo=class extends tn{constructor(t,e,i,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xh=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Vi});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===ds&&(e.minFilter=mn),new gh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},dc=new N,f0=new N,d0=new te,qn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dc.subVectors(i,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(dc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||d0.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new zn,fo=new N,sa=class{constructor(t=new qn,e=new qn,i=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],p=s[7],h=s[8],g=s[9],x=s[10],m=s[11],d=s[12],v=s[13],b=s[14],S=s[15];if(i[0].setComponents(l-r,p-c,m-h,S-d).normalize(),i[1].setComponents(l+r,p+c,m+h,S+d).normalize(),i[2].setComponents(l+a,p+u,m+g,S+v).normalize(),i[3].setComponents(l-a,p-u,m-g,S-v).normalize(),i[4].setComponents(l-o,p-f,m-x,S-b).normalize(),e===gi)i[5].setComponents(l+o,p+f,m+x,S+b).normalize();else if(e===Uo)i[5].setComponents(o,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function p0(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){let g=f[p],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ii=class n extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,p=e/l,h=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*p-a;for(let b=0;b<c;b++){let S=b*f-r;g.push(S,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let b=v+c*d,S=v+c*(d+1),P=v+1+c*(d+1),E=v+1+c*d;h.push(b,S,E),h.push(S,P,E)}this.setIndex(h),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,dg=`struct PhysicalMaterial {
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
}`,pg=`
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:M0,aomap_pars_fragment:b0,batching_pars_vertex:S0,batching_vertex:w0,begin_vertex:T0,beginnormal_vertex:E0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:N0,color_pars_vertex:z0,color_vertex:F0,common:O0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:k0,displacementmap_pars_vertex:V0,displacementmap_vertex:H0,emissivemap_fragment:G0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:$0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:og,envmap_vertex:K0,fog_vertex:j0,fog_pars_vertex:Q0,fog_fragment:tg,fog_pars_fragment:eg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:fg,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:Mg,map_pars_fragment:bg,map_particle_fragment:Sg,map_particle_pars_fragment:wg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Ag,morphcolor_vertex:Rg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Pg,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Ug,normal_pars_vertex:Ng,normal_vertex:zg,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:Vg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Wg,project_vertex:Xg,dithering_fragment:qg,dithering_pars_fragment:$g,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Kg,shadowmap_vertex:jg,shadowmask_pars_fragment:Qg,skinbase_vertex:tx,skinning_pars_vertex:ex,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ax,tonemapping_pars_fragment:ox,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:fx,worldpos_vertex:dx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:xx,cube_vert:vx,cube_frag:_x,depth_vert:yx,depth_frag:Mx,distanceRGBA_vert:bx,distanceRGBA_frag:Sx,equirect_vert:wx,equirect_frag:Tx,linedashed_vert:Ex,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Ix,meshlambert_frag:Px,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Ux,meshnormal_frag:Nx,meshphong_vert:zx,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:kx,meshtoon_frag:Vx,points_vert:Hx,points_frag:Gx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:qx,sprite_frag:$x},St={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Qn={basic:{uniforms:un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:un([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:un([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:un([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:un([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:un([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:un([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:un([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:un([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:un([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:un([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:un([St.lights,St.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Qn.physical={uniforms:un([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var po={r:0,b:0,g:0},os=new Rn,Yx=new ge;function Zx(n,t,e,i,s,r,a){let o=new Wt(0),l=r===!0?0:1,c,u,f=null,p=0,h=null;function g(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function x(v){let b=!1,S=g(v);S===null?d(o,l):S&&S.isColor&&(d(S,1),b=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,b){let S=g(b);S&&(S.isCubeTexture||S.mapping===ol)?(u===void 0&&(u=new Qt(new Xi(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:dr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),os.copy(b.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(os)),u.material.toneMapped=fe.getTransfer(S.colorSpace)!==we,(f!==S||p!==S.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,p=S.version,h=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Qt(new ii(2,2),new In({name:"BackgroundMaterial",uniforms:dr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=fe.getTransfer(S.colorSpace)!==we,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,p=S.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,b){v.getRGB(po,Id(n)),i.buffers.color.setClear(po.r,po.g,po.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:x,addToRenderList:m}}function Jx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(y,C,q,H,$){let tt=!1,J=f(H,q,C);r!==J&&(r=J,c(r.object)),tt=h(y,H,q,$),tt&&g(y,H,q,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,S(y,C,q,H),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function f(y,C,q){let H=q.wireframe===!0,$=i[y.id];$===void 0&&($={},i[y.id]=$);let tt=$[C.id];tt===void 0&&(tt={},$[C.id]=tt);let J=tt[H];return J===void 0&&(J=p(l()),tt[H]=J),J}function p(y){let C=[],q=[],H=[];for(let $=0;$<e;$++)C[$]=0,q[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:q,attributeDivisors:H,object:y,attributes:{},index:null}}function h(y,C,q,H){let $=r.attributes,tt=C.attributes,J=0,ct=q.getAttributes();for(let K in ct)if(ct[K].location>=0){let bt=$[K],Ct=tt[K];if(Ct===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Ct=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Ct=y.instanceColor)),bt===void 0||bt.attribute!==Ct||Ct&&bt.data!==Ct.data)return!0;J++}return r.attributesNum!==J||r.index!==H}function g(y,C,q,H){let $={},tt=C.attributes,J=0,ct=q.getAttributes();for(let K in ct)if(ct[K].location>=0){let bt=tt[K];bt===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor));let Ct={};Ct.attribute=bt,bt&&bt.data&&(Ct.data=bt.data),$[K]=Ct,J++}r.attributes=$,r.attributesNum=J,r.index=H}function x(){let y=r.newAttributes;for(let C=0,q=y.length;C<q;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){let q=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;q[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),$[y]!==C&&(n.vertexAttribDivisor(y,C),$[y]=C)}function v(){let y=r.newAttributes,C=r.enabledAttributes;for(let q=0,H=C.length;q<H;q++)C[q]!==y[q]&&(n.disableVertexAttribArray(q),C[q]=0)}function b(y,C,q,H,$,tt,J){J===!0?n.vertexAttribIPointer(y,C,q,$,tt):n.vertexAttribPointer(y,C,q,H,$,tt)}function S(y,C,q,H){x();let $=H.attributes,tt=q.getAttributes(),J=C.defaultAttributeValues;for(let ct in tt){let K=tt[ct];if(K.location>=0){let vt=$[ct];if(vt===void 0&&(ct==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),ct==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),vt!==void 0){let bt=vt.normalized,Ct=vt.itemSize,$t=t.get(vt);if($t===void 0)continue;let ie=$t.buffer,et=$t.type,pt=$t.bytesPerElement,Pt=et===n.INT||et===n.UNSIGNED_INT||vt.gpuType===Qh;if(vt.isInterleavedBufferAttribute){let xt=vt.data,Ot=xt.stride,Ht=vt.offset;if(xt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<K.locationSize;Bt++)d(K.location+Bt,xt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Bt=0;Bt<K.locationSize;Bt++)m(K.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Bt=0;Bt<K.locationSize;Bt++)b(K.location+Bt,Ct/K.locationSize,et,bt,Ot*pt,(Ht+Ct/K.locationSize*Bt)*pt,Pt)}else{if(vt.isInstancedBufferAttribute){for(let xt=0;xt<K.locationSize;xt++)d(K.location+xt,vt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let xt=0;xt<K.locationSize;xt++)m(K.location+xt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let xt=0;xt<K.locationSize;xt++)b(K.location+xt,Ct/K.locationSize,et,bt,Ct*pt,Ct/K.locationSize*xt*pt,Pt)}}else if(J!==void 0){let bt=J[ct];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(K.location,bt);break;case 3:n.vertexAttrib3fv(K.location,bt);break;case 4:n.vertexAttrib4fv(K.location,bt);break;default:n.vertexAttrib1fv(K.location,bt)}}}}v()}function P(){D();for(let y in i){let C=i[y];for(let q in C){let H=C[q];for(let $ in H)u(H[$].object),delete H[$];delete C[q]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let q in C){let H=C[q];for(let $ in H)u(H[$].object),delete H[$];delete C[q]}delete i[y.id]}function I(y){for(let C in i){let q=i[C];if(q[y.id]===void 0)continue;let H=q[y.id];for(let $ in H)u(H[$].object),delete H[$];delete q[y.id]}}function D(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Kx(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,i,1)}function l(c,u,f,p){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==wn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let D=I===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==_i&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Nn&&!D)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:P,maxSamples:E}}function Qx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new qn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||s;return s=p,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,b=v*4,S=d.clippingState||null;l.value=S,S=u(g,p,b,h);for(let P=0;P!==b;++P)S[P]=e[P];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,p,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=h+x*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,S=h;b!==x;++b,S+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function tv(n){let t=new WeakMap;function e(a,o){return o===ta?a.mapping=cr:o===zc&&(a.mapping=hr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ta||o===zc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xh(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ra=class extends ko{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nr=4,Cf=[.125,.215,.35,.446,.526,.582],us=20,pc=new ra,If=new Wt,mc=null,gc=0,xc=0,vc=!1,cs=(1+Math.sqrt(5))/2,Js=1/cs,Pf=[new N(-cs,Js,0),new N(cs,Js,0),new N(-Js,0,cs),new N(Js,0,cs),new N(0,cs,-Js),new N(0,cs,Js),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mc,gc,xc),this._renderer.xr.enabled=vc,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mc=this._renderer.getRenderTarget(),gc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:bs,format:wn,colorSpace:si,depthBuffer:!1},s=Lf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(r)),this._blurMaterial=nv(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,pc)}_sceneToCubeUV(t,e,i,s){let o=new on(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(If),u.toneMapping=ni,u.autoClear=!1;let h=new Cn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Qt(new Xi,h),x=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,x=!0):(h.color.copy(If),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let b=this._cubeSize;mo(s,v*b,d>2?b:0,b,b),u.setRenderTarget(s),x&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===cr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;mo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,pc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Qt(this._lodPlanes[s],c),p=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let d=[],v=0;for(let I=0;I<us;++I){let D=I/x,T=Math.exp(-D*D/2);d.push(T),I===0?v+=T:I<m&&(v+=2*T)}for(let I=0;I<d.length;I++)d[I]=d[I]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-i;let S=this._sizeLods[s],P=3*S*(s>b-nr?s-b+nr:0),E=4*(this._cubeSize-S);mo(e,P,E,3*S,2*S),l.setRenderTarget(e),l.render(f,pc)}};function ev(n){let t=[],e=[],i=[],s=n,r=n-nr+1+Cf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-nr?l=Cf[a-n+nr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*h),b=new Float32Array(m*g*h),S=new Float32Array(d*g*h);for(let E=0;E<h;E++){let I=E%3*2/3-1,D=E>2?0:-1,T=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];v.set(T,x*g*E),b.set(p,m*g*E);let y=[E,E,E,E,E,E];S.set(y,d*g*E)}let P=new De;P.setAttribute("position",new Ne(v,x)),P.setAttribute("uv",new Ne(b,m)),P.setAttribute("faceIndex",new Ne(S,d)),t.push(P),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lf(n,t,e){let i=new $n(n,t,e);return i.texture.mapping=ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function nv(n,t,e){let i=new Float32Array(us),s=new N(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:au(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Df(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Uf(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function iv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ta||l===zc,u=l===cr||l===hr;if(c||u){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new pr(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new pr(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function sv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function rv(n,t,e,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}p.removeEventListener("dispose",a),delete s[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)t.update(p[g],n.ARRAY_BUFFER);let h=f.morphAttributes;for(let g in h){let x=h[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(f){let p=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let b=0,S=v.length;b<S;b+=3){let P=v[b+0],E=v[b+1],I=v[b+2];p.push(P,E,E,I,I,P)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,S=v.length/3-1;b<S;b+=3){let P=b+0,E=b+1,I=b+2;p.push(P,E,E,I,I,P)}}else return;let m=new(Rd(p)?Bo:Oo)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let p=r.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function av(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*a),e.update(h,i,1)}function c(p,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,p*a,g),e.update(h,i,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=h[d];e.update(m,i,1)}function f(p,h,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,h[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,p,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=h[v]*x[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function ov(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function lv(n,t,e){let i=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==f){let T=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;h===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*P*4*f),I=new Fo(E,S,P,f);I.type=Nn,I.needsUpdate=!0;let D=b*4;for(let y=0;y<f;y++){let C=m[y],q=d[y],H=v[y],$=S*P*4*y;for(let tt=0;tt<C.count;tt++){let J=tt*D;h===!0&&(s.fromBufferAttribute(C,tt),E[$+J+0]=s.x,E[$+J+1]=s.y,E[$+J+2]=s.z,E[$+J+3]=0),g===!0&&(s.fromBufferAttribute(q,tt),E[$+J+4]=s.x,E[$+J+5]=s.y,E[$+J+6]=s.z,E[$+J+7]=0),x===!0&&(s.fromBufferAttribute(H,tt),E[$+J+8]=s.x,E[$+J+9]=s.y,E[$+J+10]=s.z,E[$+J+11]=H.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new ut(S,P)},i.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function cv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var mr=class extends tn{constructor(t,e,i,s,r,a,o,l,c,u=rr){if(u!==rr&&u!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===rr&&(i=yi),i===void 0&&u===fr&&(i=ur),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ld=new tn,Nf=new mr(1,1),Dd=new Fo,Ud=new mh,Nd=new Vo,zf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),kf=new Float32Array(4);function _r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cl(n,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;kf.set(i),n.uniformMatrix2fv(this.addr,!1,kf),qe(e,i)}}function mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Bf.set(i),n.uniformMatrix3fv(this.addr,!1,Bf),qe(e,i)}}function gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Of.set(i),n.uniformMatrix4fv(this.addr,!1,Of),qe(e,i)}}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function Mv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function Tv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nf.compareFunction=Ad,r=Nf):r=Ld,e.setTexture2D(t||r,s)}function Ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ud,s)}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nd,s)}function Rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dd,s)}function Cv(n){switch(n){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return bv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Iv(n,t){n.uniform1fv(this.addr,t)}function Pv(n,t){let e=_r(t,this.size,2);n.uniform2fv(this.addr,e)}function Lv(n,t){let e=_r(t,this.size,3);n.uniform3fv(this.addr,e)}function Dv(n,t){let e=_r(t,this.size,4);n.uniform4fv(this.addr,e)}function Uv(n,t){let e=_r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nv(n,t){let e=_r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zv(n,t){let e=_r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fv(n,t){n.uniform1iv(this.addr,t)}function Ov(n,t){n.uniform2iv(this.addr,t)}function Bv(n,t){n.uniform3iv(this.addr,t)}function kv(n,t){n.uniform4iv(this.addr,t)}function Vv(n,t){n.uniform1uiv(this.addr,t)}function Hv(n,t){n.uniform2uiv(this.addr,t)}function Gv(n,t){n.uniform3uiv(this.addr,t)}function Wv(n,t){n.uniform4uiv(this.addr,t)}function Xv(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ld,r[a])}function qv(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ud,r[a])}function $v(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nd,r[a])}function Yv(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dd,r[a])}function Zv(n){switch(n){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return zv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Yv}}var vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cv(e.type)}},_h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Vf(n,t){n.seq.push(t),n.map[t.id]=t}function Jv(n,t,e){let i=n.name,s=i.length;for(_c.lastIndex=0;;){let r=_c.exec(i),a=_c.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vf(e,c===void 0?new vh(o,n,t):new _h(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new yh(o),Vf(e,f)),e=f}}}var or=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Jv(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Hf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Kv=37297,jv=0;function Qv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Gf=new te;function t_(n){fe._getMatrix(Gf,fe.workingColorSpace,n);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case ll:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qv(n.getShaderSource(t),a)}else return s}function e_(n,t){let e=t_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n_(n,t){let e;switch(t){case Am:e="Linear";break;case Rm:e="Reinhard";break;case Cm:e="Cineon";break;case Im:e="ACESFilmic";break;case Lm:e="AgX";break;case Dm:e="Neutral";break;case Pm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var go=new N;function i_(){fe.getLuminanceCoefficients(go);let n=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function r_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Jr(n){return n!==""}function Xf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(n){return n.replace(o_,c_)}var l_=new Map;function c_(n,t){let e=ne[t];if(e===void 0){let i=l_.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mh(e)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(h_,u_)}function u_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function f_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===am?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function d_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case hr:t="ENVMAP_TYPE_CUBE";break;case ol:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===hr&&(t="ENVMAP_MODE_REFRACTION"),t}function m_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case md:t="ENVMAP_BLENDING_MULTIPLY";break;case Tm:t="ENVMAP_BLENDING_MIX";break;case Em:t="ENVMAP_BLENDING_ADD";break}return t}function g_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function x_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f_(e),c=d_(e),u=p_(e),f=m_(e),p=g_(e),h=s_(e),g=r_(r),x=s.createProgram(),m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),d.length>0&&(d+=`
`)):(m=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),d=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?ne.tonemapping_pars_fragment:"",e.toneMapping!==ni?n_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),i_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=Mh(a),a=Xf(a,e),a=qf(a,e),o=Mh(o),o=Xf(o,e),o=qf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=v+m+a,S=v+d+o,P=Hf(s,s.VERTEX_SHADER,b),E=Hf(s,s.FRAGMENT_SHADER,S);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(C){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(P).trim(),$=s.getShaderInfoLog(E).trim(),tt=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,E);else{let ct=Wf(s,P,"vertex"),K=Wf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+ct+`
`+K)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(H===""||$==="")&&(J=!1);J&&(C.diagnostics={runnable:tt,programLog:q,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(P),s.deleteShader(E),D=new or(s,x),T=a_(s,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Kv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var v_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sh(t),e.set(t,i)),i}},Sh=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};function __(n,t,e,i,s,r,a){let o=new ia,l=new bh,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,y,C,q,H){let $=q.fog,tt=H.geometry,J=T.isMeshStandardMaterial?q.environment:null,ct=(T.isMeshStandardMaterial?e:t).get(T.envMap||J),K=ct&&ct.mapping===ol?ct.image.height:null,vt=g[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));let bt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ct=bt!==void 0?bt.length:0,$t=0;tt.morphAttributes.position!==void 0&&($t=1),tt.morphAttributes.normal!==void 0&&($t=2),tt.morphAttributes.color!==void 0&&($t=3);let ie,et,pt,Pt;if(vt){let ue=Qn[vt];ie=ue.vertexShader,et=ue.fragmentShader}else ie=T.vertexShader,et=T.fragmentShader,l.update(T),pt=l.getVertexShaderID(T),Pt=l.getFragmentShaderID(T);let xt=n.getRenderTarget(),Ot=n.state.buffers.depth.getReversed(),Ht=H.isInstancedMesh===!0,Bt=H.isBatchedMesh===!0,he=!!T.map,ot=!!T.matcap,mt=!!ct,A=!!T.aoMap,It=!!T.lightMap,R=!!T.bumpMap,V=!!T.normalMap,k=!!T.displacementMap,O=!!T.emissiveMap,Z=!!T.metalnessMap,w=!!T.roughnessMap,_=T.anisotropy>0,U=T.clearcoat>0,G=T.dispersion>0,j=T.iridescence>0,Y=T.sheen>0,ht=T.transmission>0,ft=_&&!!T.anisotropyMap,yt=U&&!!T.clearcoatMap,Yt=U&&!!T.clearcoatNormalMap,lt=U&&!!T.clearcoatRoughnessMap,Rt=j&&!!T.iridescenceMap,Ft=j&&!!T.iridescenceThicknessMap,kt=Y&&!!T.sheenColorMap,wt=Y&&!!T.sheenRoughnessMap,jt=!!T.specularMap,Ut=!!T.specularColorMap,se=!!T.specularIntensityMap,B=ht&&!!T.transmissionMap,Mt=ht&&!!T.thicknessMap,Q=!!T.gradientMap,rt=!!T.alphaMap,Et=T.alphaTest>0,At=!!T.alphaHash,Jt=!!T.extensions,Se=ni;T.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Se=n.toneMapping);let Ze={shaderID:vt,shaderType:T.type,shaderName:T.name,vertexShader:ie,fragmentShader:et,defines:T.defines,customVertexShaderID:pt,customFragmentShaderID:Pt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:Bt,batchingColor:Bt&&H._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&H.instanceColor!==null,instancingMorph:Ht&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:si,alphaToCoverage:!!T.alphaToCoverage,map:he,matcap:ot,envMap:mt,envMapMode:mt&&ct.mapping,envMapCubeUVHeight:K,aoMap:A,lightMap:It,bumpMap:R,normalMap:V,displacementMap:p&&k,emissiveMap:O,normalMapObjectSpace:V&&T.normalMapType===Fm,normalMapTangentSpace:V&&T.normalMapType===Ed,metalnessMap:Z,roughnessMap:w,anisotropy:_,anisotropyMap:ft,clearcoat:U,clearcoatMap:yt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:lt,dispersion:G,iridescence:j,iridescenceMap:Rt,iridescenceThicknessMap:Ft,sheen:Y,sheenColorMap:kt,sheenRoughnessMap:wt,specularMap:jt,specularColorMap:Ut,specularIntensityMap:se,transmission:ht,transmissionMap:B,thicknessMap:Mt,gradientMap:Q,opaque:T.transparent===!1&&T.blending===sr&&T.alphaToCoverage===!1,alphaMap:rt,alphaTest:Et,alphaHash:At,combine:T.combine,mapUv:he&&x(T.map.channel),aoMapUv:A&&x(T.aoMap.channel),lightMapUv:It&&x(T.lightMap.channel),bumpMapUv:R&&x(T.bumpMap.channel),normalMapUv:V&&x(T.normalMap.channel),displacementMapUv:k&&x(T.displacementMap.channel),emissiveMapUv:O&&x(T.emissiveMap.channel),metalnessMapUv:Z&&x(T.metalnessMap.channel),roughnessMapUv:w&&x(T.roughnessMap.channel),anisotropyMapUv:ft&&x(T.anisotropyMap.channel),clearcoatMapUv:yt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(T.sheenRoughnessMap.channel),specularMapUv:jt&&x(T.specularMap.channel),specularColorMapUv:Ut&&x(T.specularColorMap.channel),specularIntensityMapUv:se&&x(T.specularIntensityMap.channel),transmissionMapUv:B&&x(T.transmissionMap.channel),thicknessMapUv:Mt&&x(T.thicknessMap.channel),alphaMapUv:rt&&x(T.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(V||_),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!tt.attributes.uv&&(he||rt),fog:!!$,useFog:T.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ot,skinning:H.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:$t,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:he&&T.map.isVideoTexture===!0&&fe.getTransfer(T.map.colorSpace)===we,decodeVideoTextureEmissive:O&&T.emissiveMap.isVideoTexture===!0&&fe.getTransfer(T.emissiveMap.colorSpace)===we,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Qe,flipSided:T.side===gn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Jt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&T.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function d(T){let y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)y.push(C),y.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(v(y,T),b(y,T),y.push(n.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function v(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function b(T,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),T.push(o.mask)}function S(T){let y=g[T.type],C;if(y){let q=Qn[y];C=c0.clone(q.uniforms)}else C=T.uniforms;return C}function P(T,y){let C;for(let q=0,H=u.length;q<H;q++){let $=u[q];if($.cacheKey===y){C=$,++C.usedTimes;break}}return C===void 0&&(C=new x_(n,y,T,r),u.push(C)),C}function E(T){if(--T.usedTimes===0){let y=u.indexOf(T);u[y]=u[u.length-1],u.pop(),T.destroy()}}function I(T){l.remove(T)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:P,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:D}}function y_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function M_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,p,h,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function o(f,p,h,g,x,m){let d=a(f,p,h,g,x,m);h.transmission>0?i.push(d):h.transparent===!0?s.push(d):e.push(d)}function l(f,p,h,g,x,m){let d=a(f,p,h,g,x,m);h.transmission>0?i.unshift(d):h.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||M_),i.length>1&&i.sort(p||Zf),s.length>1&&s.sort(p||Zf)}function u(){for(let f=t,p=n.length;f<p;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function b_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Jf,n.set(i,[a])):s>=r.length?(a=new Jf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function S_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Wt};break;case"SpotLight":e={position:new N,direction:new N,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function w_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var T_=0;function E_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function A_(n){let t=new S_,e=w_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new ge,a=new ge;function o(c){let u=0,f=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,g=0,x=0,m=0,d=0,v=0,b=0,S=0,P=0,E=0,I=0;c.sort(E_);for(let T=0,y=c.length;T<y;T++){let C=c[T],q=C.color,H=C.intensity,$=C.distance,tt=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=q.r*H,f+=q.g*H,p+=q.b*H;else if(C.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(C.sh.coefficients[J],H);I++}else if(C.isDirectionalLight){let J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ct=C.shadow,K=e.get(C);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,i.directionalShadow[h]=K,i.directionalShadowMap[h]=tt,i.directionalShadowMatrix[h]=C.shadow.matrix,v++}i.directional[h]=J,h++}else if(C.isSpotLight){let J=t.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(q).multiplyScalar(H),J.distance=$,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,i.spot[x]=J;let ct=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,ct.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[x]=ct.matrix,C.castShadow){let K=e.get(C);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=tt,S++}x++}else if(C.isRectAreaLight){let J=t.get(C);J.color.copy(q).multiplyScalar(H),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=J,m++}else if(C.isPointLight){let J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let ct=C.shadow,K=e.get(C);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,K.shadowCameraNear=ct.camera.near,K.shadowCameraFar=ct.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=tt,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=J,g++}else if(C.isHemisphereLight){let J=t.get(C);J.skyColor.copy(C.color).multiplyScalar(H),J.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[d]=J,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let D=i.hash;(D.directionalLength!==h||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==v||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==P||D.numLightProbes!==I)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,D.directionalLength=h,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=v,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=P,D.numLightProbes=I,i.version=T_++)}function l(c,u){let f=0,p=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let b=c[d];if(b.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=i.spot[h];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(b.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Kf(n){let t=new A_(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function R_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kf(n),t.set(s,[o])):r>=a.length?(o=new Kf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var wh=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Th=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`;function P_(n,t,e){let i=new sa,s=new ut,r=new ut,a=new de,o=new wh({depthPacking:zm}),l=new Th,c={},u=e.maxTextureSize,f={[Gi]:gn,[gn]:Gi,[Qe]:Qe},p=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:C_,fragmentShader:I_}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pd;let d=this.type;this.render=function(E,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Vi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let H=d!==mi&&this.type===mi,$=d===mi&&this.type!==mi;for(let tt=0,J=E.length;tt<J;tt++){let ct=E[tt],K=ct.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let vt=K.getFrameExtents();if(s.multiply(vt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/vt.x),s.x=r.x*vt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/vt.y),s.y=r.y*vt.y,K.mapSize.y=r.y)),K.map===null||H===!0||$===!0){let Ct=this.type!==mi?{minFilter:Tn,magFilter:Tn}:{};K.map!==null&&K.map.dispose(),K.map=new $n(s.x,s.y,Ct),K.map.texture.name=ct.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let bt=K.getViewportCount();for(let Ct=0;Ct<bt;Ct++){let $t=K.getViewport(Ct);a.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),q.viewport(a),K.updateMatrices(ct,Ct),i=K.getFrustum(),S(I,D,K.camera,ct,this.type)}K.isPointLightShadow!==!0&&this.type===mi&&v(K,D),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(T,y,C)};function v(E,I){let D=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $n(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,D,p,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,D,h,x,null)}function b(E,I,D,T){let y=null,C=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)y=C;else if(y=D.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let q=y.uuid,H=I.uuid,$=c[q];$===void 0&&($={},c[q]=$);let tt=$[H];tt===void 0&&(tt=y.clone(),$[H]=tt,I.addEventListener("dispose",P)),y=tt}if(y.visible=I.visible,y.wireframe=I.wireframe,T===mi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:f[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let q=n.properties.get(y);q.light=D}return y}function S(E,I,D,T,y){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===mi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let H=t.update(E),$=E.material;if(Array.isArray($)){let tt=H.groups;for(let J=0,ct=tt.length;J<ct;J++){let K=tt[J],vt=$[K.materialIndex];if(vt&&vt.visible){let bt=b(E,vt,T,y);E.onBeforeShadow(n,E,I,D,H,bt,K),n.renderBufferDirect(D,null,H,bt,E,K),E.onAfterShadow(n,E,I,D,H,bt,K)}}}else if($.visible){let tt=b(E,$,T,y);E.onBeforeShadow(n,E,I,D,H,tt,null),n.renderBufferDirect(D,null,H,tt,E,null),E.onAfterShadow(n,E,I,D,H,tt,null)}}let q=E.children;for(let H=0,$=q.length;H<$;H++)S(q[H],I,D,T,y)}function P(E){E.target.removeEventListener("dispose",P);for(let D in c){let T=c[D],y=E.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}var L_={[Cc]:Ic,[Pc]:Uc,[Lc]:Nc,[lr]:Dc,[Ic]:Cc,[Uc]:Pc,[Nc]:Lc,[Dc]:lr};function D_(n,t){function e(){let B=!1,Mt=new de,Q=null,rt=new de(0,0,0,0);return{setMask:function(Et){Q!==Et&&!B&&(n.colorMask(Et,Et,Et,Et),Q=Et)},setLocked:function(Et){B=Et},setClear:function(Et,At,Jt,Se,Ze){Ze===!0&&(Et*=Se,At*=Se,Jt*=Se),Mt.set(Et,At,Jt,Se),rt.equals(Mt)===!1&&(n.clearColor(Et,At,Jt,Se),rt.copy(Mt))},reset:function(){B=!1,Q=null,rt.set(-1,0,0,0)}}}function i(){let B=!1,Mt=!1,Q=null,rt=null,Et=null;return{setReversed:function(At){if(Mt!==At){let Jt=t.get("EXT_clip_control");Mt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let Se=Et;Et=null,this.setClear(Se)}Mt=At},getReversed:function(){return Mt},setTest:function(At){At?xt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(At){Q!==At&&!B&&(n.depthMask(At),Q=At)},setFunc:function(At){if(Mt&&(At=L_[At]),rt!==At){switch(At){case Cc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=At}},setLocked:function(At){B=At},setClear:function(At){Et!==At&&(Mt&&(At=1-At),n.clearDepth(At),Et=At)},reset:function(){B=!1,Q=null,rt=null,Et=null,Mt=!1}}}function s(){let B=!1,Mt=null,Q=null,rt=null,Et=null,At=null,Jt=null,Se=null,Ze=null;return{setTest:function(ue){B||(ue?xt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(ue){Mt!==ue&&!B&&(n.stencilMask(ue),Mt=ue)},setFunc:function(ue,be,He){(Q!==ue||rt!==be||Et!==He)&&(n.stencilFunc(ue,be,He),Q=ue,rt=be,Et=He)},setOp:function(ue,be,He){(At!==ue||Jt!==be||Se!==He)&&(n.stencilOp(ue,be,He),At=ue,Jt=be,Se=He)},setLocked:function(ue){B=ue},setClear:function(ue){Ze!==ue&&(n.clearStencil(ue),Ze=ue)},reset:function(){B=!1,Mt=null,Q=null,rt=null,Et=null,At=null,Jt=null,Se=null,Ze=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,v=null,b=null,S=null,P=null,E=null,I=new Wt(0,0,0),D=0,T=!1,y=null,C=null,q=null,H=null,$=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ct=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=ct>=1):K.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=ct>=2);let vt=null,bt={},Ct=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),ie=new de().fromArray(Ct),et=new de().fromArray($t);function pt(B,Mt,Q,rt){let Et=new Uint8Array(4),At=n.createTexture();n.bindTexture(B,At),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<Q;Jt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(Mt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return At}let Pt={};Pt[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(lr),R(!1),V(tf),xt(n.CULL_FACE),A(Vi);function xt(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function Ot(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function Ht(B,Mt){return f[B]!==Mt?(n.bindFramebuffer(B,Mt),f[B]=Mt,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Mt),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Bt(B,Mt){let Q=h,rt=!1;if(B){Q=p.get(Mt),Q===void 0&&(Q=[],p.set(Mt,Q));let Et=B.textures;if(Q.length!==Et.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Jt=Et.length;At<Jt;At++)Q[At]=n.COLOR_ATTACHMENT0+At;Q.length=Et.length,rt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,rt=!0);rt&&n.drawBuffers(Q)}function he(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let ot={[hs]:n.FUNC_ADD,[lm]:n.FUNC_SUBTRACT,[cm]:n.FUNC_REVERSE_SUBTRACT};ot[hm]=n.MIN,ot[um]=n.MAX;let mt={[fm]:n.ZERO,[dm]:n.ONE,[pm]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[ym]:n.SRC_ALPHA_SATURATE,[vm]:n.DST_COLOR,[gm]:n.DST_ALPHA,[mm]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[_m]:n.ONE_MINUS_DST_COLOR,[xm]:n.ONE_MINUS_DST_ALPHA,[Mm]:n.CONSTANT_COLOR,[bm]:n.ONE_MINUS_CONSTANT_COLOR,[Sm]:n.CONSTANT_ALPHA,[wm]:n.ONE_MINUS_CONSTANT_ALPHA};function A(B,Mt,Q,rt,Et,At,Jt,Se,Ze,ue){if(B===Vi){x===!0&&(Ot(n.BLEND),x=!1);return}if(x===!1&&(xt(n.BLEND),x=!0),B!==om){if(B!==m||ue!==T){if((d!==hs||S!==hs)&&(n.blendEquation(n.FUNC_ADD),d=hs,S=hs),ue)switch(B){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.ONE,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,b=null,P=null,E=null,I.set(0,0,0),D=0,m=B,T=ue}return}Et=Et||Mt,At=At||Q,Jt=Jt||rt,(Mt!==d||Et!==S)&&(n.blendEquationSeparate(ot[Mt],ot[Et]),d=Mt,S=Et),(Q!==v||rt!==b||At!==P||Jt!==E)&&(n.blendFuncSeparate(mt[Q],mt[rt],mt[At],mt[Jt]),v=Q,b=rt,P=At,E=Jt),(Se.equals(I)===!1||Ze!==D)&&(n.blendColor(Se.r,Se.g,Se.b,Ze),I.copy(Se),D=Ze),m=B,T=!1}function It(B,Mt){B.side===Qe?Ot(n.CULL_FACE):xt(n.CULL_FACE);let Q=B.side===gn;Mt&&(Q=!Q),R(Q),B.blending===sr&&B.transparent===!1?A(Vi):A(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let rt=B.stencilWrite;o.setTest(rt),rt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),O(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function R(B){y!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),y=B)}function V(B){B!==sm?(xt(n.CULL_FACE),B!==C&&(B===tf?n.cullFace(n.BACK):B===rm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),C=B}function k(B){B!==q&&(J&&n.lineWidth(B),q=B)}function O(B,Mt,Q){B?(xt(n.POLYGON_OFFSET_FILL),(H!==Mt||$!==Q)&&(n.polygonOffset(Mt,Q),H=Mt,$=Q)):Ot(n.POLYGON_OFFSET_FILL)}function Z(B){B?xt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function w(B){B===void 0&&(B=n.TEXTURE0+tt-1),vt!==B&&(n.activeTexture(B),vt=B)}function _(B,Mt,Q){Q===void 0&&(vt===null?Q=n.TEXTURE0+tt-1:Q=vt);let rt=bt[Q];rt===void 0&&(rt={type:void 0,texture:void 0},bt[Q]=rt),(rt.type!==B||rt.texture!==Mt)&&(vt!==Q&&(n.activeTexture(Q),vt=Q),n.bindTexture(B,Mt||Pt[B]),rt.type=B,rt.texture=Mt)}function U(){let B=bt[vt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function G(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(B){ie.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function wt(B){et.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),et.copy(B))}function jt(B,Mt){let Q=c.get(Mt);Q===void 0&&(Q=new WeakMap,c.set(Mt,Q));let rt=Q.get(B);rt===void 0&&(rt=n.getUniformBlockIndex(Mt,B.name),Q.set(B,rt))}function Ut(B,Mt){let rt=c.get(Mt).get(B);l.get(Mt)!==rt&&(n.uniformBlockBinding(Mt,rt,B.__bindingPointIndex),l.set(Mt,rt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},vt=null,bt={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,v=null,b=null,S=null,P=null,E=null,I=new Wt(0,0,0),D=0,T=!1,y=null,C=null,q=null,H=null,$=null,ie.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ot,bindFramebuffer:Ht,drawBuffers:Bt,useProgram:he,setBlending:A,setMaterial:It,setFlipSided:R,setCullFace:V,setLineWidth:k,setPolygonOffset:O,setScissorTest:Z,activeTexture:w,bindTexture:_,unbindTexture:U,compressedTexImage2D:G,compressedTexImage3D:j,texImage2D:Rt,texImage3D:Ft,updateUBOMapping:jt,uniformBlockBinding:Ut,texStorage2D:Yt,texStorage3D:lt,texSubImage2D:Y,texSubImage3D:ht,compressedTexSubImage2D:ft,compressedTexSubImage3D:yt,scissor:kt,viewport:wt,reset:se}}function jf(n,t,e,i){let s=U_(i);switch(e){case yd:return n*t;case bd:return n*t;case Sd:return n*t*2;case nu:return n*t/s.components*s.byteLength;case iu:return n*t/s.components*s.byteLength;case wd:return n*t*2/s.components*s.byteLength;case su:return n*t*2/s.components*s.byteLength;case Md:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case ru:return n*t*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Co:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:case Vc:return Math.max(n,16)*Math.max(t,8)/4;case Oc:case kc:return Math.max(n,8)*Math.max(t,8)/2;case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Po:case rh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Td:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U_(n){switch(n){case _i:case xd:return{byteLength:1,components:1};case ea:case vd:case bs:return{byteLength:2,components:1};case tu:case eu:return{byteLength:2,components:4};case yi:case Qh:case Nn:return{byteLength:4,components:1};case _d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function N_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return h?new OffscreenCanvas(w,_):No("canvas")}function x(w,_,U){let G=1,j=Z(w);if((j.width>U||j.height>U)&&(G=U/Math.max(j.width,j.height)),G<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(G*j.width),ht=Math.floor(G*j.height);f===void 0&&(f=g(Y,ht));let ft=_?g(Y,ht):f;return ft.width=Y,ft.height=ht,ft.getContext("2d").drawImage(w,0,0,Y,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+ht+")."),ft}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,_,U,G,j=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=_;if(_===n.RED&&(U===n.FLOAT&&(Y=n.R32F),U===n.HALF_FLOAT&&(Y=n.R16F),U===n.UNSIGNED_BYTE&&(Y=n.R8)),_===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.R8UI),U===n.UNSIGNED_SHORT&&(Y=n.R16UI),U===n.UNSIGNED_INT&&(Y=n.R32UI),U===n.BYTE&&(Y=n.R8I),U===n.SHORT&&(Y=n.R16I),U===n.INT&&(Y=n.R32I)),_===n.RG&&(U===n.FLOAT&&(Y=n.RG32F),U===n.HALF_FLOAT&&(Y=n.RG16F),U===n.UNSIGNED_BYTE&&(Y=n.RG8)),_===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RG8UI),U===n.UNSIGNED_SHORT&&(Y=n.RG16UI),U===n.UNSIGNED_INT&&(Y=n.RG32UI),U===n.BYTE&&(Y=n.RG8I),U===n.SHORT&&(Y=n.RG16I),U===n.INT&&(Y=n.RG32I)),_===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),U===n.UNSIGNED_INT&&(Y=n.RGB32UI),U===n.BYTE&&(Y=n.RGB8I),U===n.SHORT&&(Y=n.RGB16I),U===n.INT&&(Y=n.RGB32I)),_===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),U===n.UNSIGNED_INT&&(Y=n.RGBA32UI),U===n.BYTE&&(Y=n.RGBA8I),U===n.SHORT&&(Y=n.RGBA16I),U===n.INT&&(Y=n.RGBA32I)),_===n.RGB&&U===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),_===n.RGBA){let ht=j?ll:fe.getTransfer(G);U===n.FLOAT&&(Y=n.RGBA32F),U===n.HALF_FLOAT&&(Y=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Y=ht===we?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function S(w,_){let U;return w?_===null||_===yi||_===ur?U=n.DEPTH24_STENCIL8:_===Nn?U=n.DEPTH32F_STENCIL8:_===ea&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===yi||_===ur?U=n.DEPTH_COMPONENT24:_===Nn?U=n.DEPTH_COMPONENT32F:_===ea&&(U=n.DEPTH_COMPONENT16),U}function P(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tn&&w.minFilter!==mn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function E(w){let _=w.target;_.removeEventListener("dispose",E),D(_),_.isVideoTexture&&u.delete(_)}function I(w){let _=w.target;_.removeEventListener("dispose",I),y(_)}function D(w){let _=i.get(w);if(_.__webglInit===void 0)return;let U=w.source,G=p.get(U);if(G){let j=G[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(w),Object.keys(G).length===0&&p.delete(U)}i.remove(w)}function T(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let U=w.source,G=p.get(U);delete G[_.__cacheKey],a.memory.textures--}function y(w){let _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(_.__webglFramebuffer[G]))for(let j=0;j<_.__webglFramebuffer[G].length;j++)n.deleteFramebuffer(_.__webglFramebuffer[G][j]);else n.deleteFramebuffer(_.__webglFramebuffer[G]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[G])}else{if(Array.isArray(_.__webglFramebuffer))for(let G=0;G<_.__webglFramebuffer.length;G++)n.deleteFramebuffer(_.__webglFramebuffer[G]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let G=0;G<_.__webglColorRenderbuffer.length;G++)_.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[G]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=w.textures;for(let G=0,j=U.length;G<j;G++){let Y=i.get(U[G]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(U[G])}i.remove(w)}let C=0;function q(){C=0}function H(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function $(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function tt(w,_){let U=i.get(w);if(w.isVideoTexture&&k(w),w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){let G=w.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(U,w,_);return}}e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+_)}function J(w,_){let U=i.get(w);if(w.version>0&&U.__version!==w.version){et(U,w,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+_)}function ct(w,_){let U=i.get(w);if(w.version>0&&U.__version!==w.version){et(U,w,_);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+_)}function K(w,_){let U=i.get(w);if(w.version>0&&U.__version!==w.version){pt(U,w,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+_)}let vt={[En]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},bt={[Tn]:n.NEAREST,[Um]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[ds]:n.LINEAR_MIPMAP_LINEAR},Ct={[Om]:n.NEVER,[Wm]:n.ALWAYS,[Bm]:n.LESS,[Ad]:n.LEQUAL,[km]:n.EQUAL,[Gm]:n.GEQUAL,[Vm]:n.GREATER,[Hm]:n.NOTEQUAL};function $t(w,_){if(_.type===Nn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===mn||_.magFilter===Wl||_.magFilter===Za||_.magFilter===ds||_.minFilter===mn||_.minFilter===Wl||_.minFilter===Za||_.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,vt[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,vt[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,vt[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,bt[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,bt[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ct[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Tn||_.minFilter!==Za&&_.minFilter!==ds||_.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ie(w,_){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",E));let G=_.source,j=p.get(G);j===void 0&&(j={},p.set(G,j));let Y=$(_);if(Y!==w.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),j[Y].usedTimes++;let ht=j[w.__cacheKey];ht!==void 0&&(j[w.__cacheKey].usedTimes--,ht.usedTimes===0&&T(_)),w.__cacheKey=Y,w.__webglTexture=j[Y].texture}return U}function et(w,_,U){let G=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=n.TEXTURE_3D);let j=ie(w,_),Y=_.source;e.bindTexture(G,w.__webglTexture,n.TEXTURE0+U);let ht=i.get(Y);if(Y.version!==ht.__version||j===!0){e.activeTexture(n.TEXTURE0+U);let ft=fe.getPrimaries(fe.workingColorSpace),yt=_.colorSpace===ti?null:fe.getPrimaries(_.colorSpace),Yt=_.colorSpace===ti||ft===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let lt=x(_.image,!1,s.maxTextureSize);lt=O(_,lt);let Rt=r.convert(_.format,_.colorSpace),Ft=r.convert(_.type),kt=b(_.internalFormat,Rt,Ft,_.colorSpace,_.isVideoTexture);$t(G,_);let wt,jt=_.mipmaps,Ut=_.isVideoTexture!==!0,se=ht.__version===void 0||j===!0,B=Y.dataReady,Mt=P(_,lt);if(_.isDepthTexture)kt=S(_.format===fr,_.type),se&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,Rt,Ft,null));else if(_.isDataTexture)if(jt.length>0){Ut&&se&&e.texStorage2D(n.TEXTURE_2D,Mt,kt,jt[0].width,jt[0].height);for(let Q=0,rt=jt.length;Q<rt;Q++)wt=jt[Q],Ut?B&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,wt.width,wt.height,Rt,Ft,wt.data):e.texImage2D(n.TEXTURE_2D,Q,kt,wt.width,wt.height,0,Rt,Ft,wt.data);_.generateMipmaps=!1}else Ut?(se&&e.texStorage2D(n.TEXTURE_2D,Mt,kt,lt.width,lt.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,Rt,Ft,lt.data)):e.texImage2D(n.TEXTURE_2D,0,kt,lt.width,lt.height,0,Rt,Ft,lt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ut&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,kt,jt[0].width,jt[0].height,lt.depth);for(let Q=0,rt=jt.length;Q<rt;Q++)if(wt=jt[Q],_.format!==wn)if(Rt!==null)if(Ut){if(B)if(_.layerUpdates.size>0){let Et=jf(wt.width,wt.height,_.format,_.type);for(let At of _.layerUpdates){let Jt=wt.data.subarray(At*Et/wt.data.BYTES_PER_ELEMENT,(At+1)*Et/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,At,wt.width,wt.height,1,Rt,Jt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,wt.width,wt.height,lt.depth,Rt,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,kt,wt.width,wt.height,lt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,wt.width,wt.height,lt.depth,Rt,Ft,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,kt,wt.width,wt.height,lt.depth,0,Rt,Ft,wt.data)}else{Ut&&se&&e.texStorage2D(n.TEXTURE_2D,Mt,kt,jt[0].width,jt[0].height);for(let Q=0,rt=jt.length;Q<rt;Q++)wt=jt[Q],_.format!==wn?Rt!==null?Ut?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,wt.width,wt.height,Rt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?B&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,wt.width,wt.height,Rt,Ft,wt.data):e.texImage2D(n.TEXTURE_2D,Q,kt,wt.width,wt.height,0,Rt,Ft,wt.data)}else if(_.isDataArrayTexture)if(Ut){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,kt,lt.width,lt.height,lt.depth),B)if(_.layerUpdates.size>0){let Q=jf(lt.width,lt.height,_.format,_.type);for(let rt of _.layerUpdates){let Et=lt.data.subarray(rt*Q/lt.data.BYTES_PER_ELEMENT,(rt+1)*Q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,Rt,Ft,Et)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Rt,Ft,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,Rt,Ft,lt.data);else if(_.isData3DTexture)Ut?(se&&e.texStorage3D(n.TEXTURE_3D,Mt,kt,lt.width,lt.height,lt.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Rt,Ft,lt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,Rt,Ft,lt.data);else if(_.isFramebufferTexture){if(se)if(Ut)e.texStorage2D(n.TEXTURE_2D,Mt,kt,lt.width,lt.height);else{let Q=lt.width,rt=lt.height;for(let Et=0;Et<Mt;Et++)e.texImage2D(n.TEXTURE_2D,Et,kt,Q,rt,0,Rt,Ft,null),Q>>=1,rt>>=1}}else if(jt.length>0){if(Ut&&se){let Q=Z(jt[0]);e.texStorage2D(n.TEXTURE_2D,Mt,kt,Q.width,Q.height)}for(let Q=0,rt=jt.length;Q<rt;Q++)wt=jt[Q],Ut?B&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Rt,Ft,wt):e.texImage2D(n.TEXTURE_2D,Q,kt,Rt,Ft,wt);_.generateMipmaps=!1}else if(Ut){if(se){let Q=Z(lt);e.texStorage2D(n.TEXTURE_2D,Mt,kt,Q.width,Q.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Ft,lt)}else e.texImage2D(n.TEXTURE_2D,0,kt,Rt,Ft,lt);m(_)&&d(G),ht.__version=Y.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function pt(w,_,U){if(_.image.length!==6)return;let G=ie(w,_),j=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+U);let Y=i.get(j);if(j.version!==Y.__version||G===!0){e.activeTexture(n.TEXTURE0+U);let ht=fe.getPrimaries(fe.workingColorSpace),ft=_.colorSpace===ti?null:fe.getPrimaries(_.colorSpace),yt=_.colorSpace===ti||ht===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Yt=_.isCompressedTexture||_.image[0].isCompressedTexture,lt=_.image[0]&&_.image[0].isDataTexture,Rt=[];for(let rt=0;rt<6;rt++)!Yt&&!lt?Rt[rt]=x(_.image[rt],!0,s.maxCubemapSize):Rt[rt]=lt?_.image[rt].image:_.image[rt],Rt[rt]=O(_,Rt[rt]);let Ft=Rt[0],kt=r.convert(_.format,_.colorSpace),wt=r.convert(_.type),jt=b(_.internalFormat,kt,wt,_.colorSpace),Ut=_.isVideoTexture!==!0,se=Y.__version===void 0||G===!0,B=j.dataReady,Mt=P(_,Ft);$t(n.TEXTURE_CUBE_MAP,_);let Q;if(Yt){Ut&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,jt,Ft.width,Ft.height);for(let rt=0;rt<6;rt++){Q=Rt[rt].mipmaps;for(let Et=0;Et<Q.length;Et++){let At=Q[Et];_.format!==wn?kt!==null?Ut?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,0,0,At.width,At.height,kt,At.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,jt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,0,0,At.width,At.height,kt,wt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,jt,At.width,At.height,0,kt,wt,At.data)}}}else{if(Q=_.mipmaps,Ut&&se){Q.length>0&&Mt++;let rt=Z(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){Ut?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt[rt].width,Rt[rt].height,kt,wt,Rt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,Rt[rt].width,Rt[rt].height,0,kt,wt,Rt[rt].data);for(let Et=0;Et<Q.length;Et++){let Jt=Q[Et].image[rt].image;Ut?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,0,0,Jt.width,Jt.height,kt,wt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,jt,Jt.width,Jt.height,0,kt,wt,Jt.data)}}else{Ut?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,kt,wt,Rt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,kt,wt,Rt[rt]);for(let Et=0;Et<Q.length;Et++){let At=Q[Et];Ut?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,0,0,kt,wt,At.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,jt,kt,wt,At.image[rt])}}}m(_)&&d(n.TEXTURE_CUBE_MAP),Y.__version=j.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Pt(w,_,U,G,j,Y){let ht=r.convert(U.format,U.colorSpace),ft=r.convert(U.type),yt=b(U.internalFormat,ht,ft,U.colorSpace),Yt=i.get(_),lt=i.get(U);if(lt.__renderTarget=_,!Yt.__hasExternalTextures){let Rt=Math.max(1,_.width>>Y),Ft=Math.max(1,_.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,yt,Rt,Ft,_.depth,0,ht,ft,null):e.texImage2D(j,Y,yt,Rt,Ft,0,ht,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),V(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,j,lt.__webglTexture,0,R(_)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,j,lt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(w,_,U){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let G=_.depthTexture,j=G&&G.isDepthTexture?G.type:null,Y=S(_.stencilBuffer,j),ht=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=R(_);V(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Y,_.width,_.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Y,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Y,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,w)}else{let G=_.textures;for(let j=0;j<G.length;j++){let Y=G[j],ht=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),yt=b(Y.internalFormat,ht,ft,Y.colorSpace),Yt=R(_);U&&V(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,yt,_.width,_.height):V(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,yt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,yt,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(_.depthTexture);G.__renderTarget=_,(!G.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),tt(_.depthTexture,0);let j=G.__webglTexture,Y=R(_);if(_.depthTexture.format===rr)V(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(_.depthTexture.format===fr)V(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ht(w){let _=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let G=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",j)};G.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=G}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Ot(_.__webglFramebuffer,w)}else if(U){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=n.createRenderbuffer(),xt(_.__webglDepthbuffer[G],w,!1);else{let j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),xt(_.__webglDepthbuffer,w,!1);else{let G=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(w,_,U){let G=i.get(w);_!==void 0&&Pt(G.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Ht(w)}function he(w){let _=w.texture,U=i.get(w),G=i.get(_);w.addEventListener("dispose",I);let j=w.textures,Y=w.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=_.version,a.memory.textures++),Y){U.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[ft]=[];for(let yt=0;yt<_.mipmaps.length;yt++)U.__webglFramebuffer[ft][yt]=n.createFramebuffer()}else U.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let ft=0;ft<_.mipmaps.length;ft++)U.__webglFramebuffer[ft]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(ht)for(let ft=0,yt=j.length;ft<yt;ft++){let Yt=i.get(j[ft]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&V(w)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ft=0;ft<j.length;ft++){let yt=j[ft];U.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[ft]);let Yt=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),Rt=b(yt.internalFormat,Yt,lt,yt.colorSpace,w.isXRRenderTarget===!0),Ft=R(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Rt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,U.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(U.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),$t(n.TEXTURE_CUBE_MAP,_);for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)Pt(U.__webglFramebuffer[ft][yt],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else Pt(U.__webglFramebuffer[ft],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(_)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){for(let ft=0,yt=j.length;ft<yt;ft++){let Yt=j[ft],lt=i.get(Yt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),$t(n.TEXTURE_2D,Yt),Pt(U.__webglFramebuffer,w,Yt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(Yt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ft=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,G.__webglTexture),$t(ft,_),_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)Pt(U.__webglFramebuffer[yt],w,_,n.COLOR_ATTACHMENT0,ft,yt);else Pt(U.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,ft,0);m(_)&&d(ft),e.unbindTexture()}w.depthBuffer&&Ht(w)}function ot(w){let _=w.textures;for(let U=0,G=_.length;U<G;U++){let j=_[U];if(m(j)){let Y=v(w),ht=i.get(j).__webglTexture;e.bindTexture(Y,ht),d(Y),e.unbindTexture()}}}let mt=[],A=[];function It(w){if(w.samples>0){if(V(w)===!1){let _=w.textures,U=w.width,G=w.height,j=n.COLOR_BUFFER_BIT,Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(w),ft=_.length>1;if(ft)for(let yt=0;yt<_.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let yt=0;yt<_.length;yt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[yt]);let Yt=i.get(_[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,U,G,0,0,U,G,j,n.NEAREST),l===!0&&(mt.length=0,A.length=0,mt.push(n.COLOR_ATTACHMENT0+yt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(mt.push(Y),A.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let yt=0;yt<_.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,ht.__webglColorRenderbuffer[yt]);let Yt=i.get(_[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function R(w){return Math.min(s.maxSamples,w.samples)}function V(w){let _=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function k(w){let _=a.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function O(w,_){let U=w.colorSpace,G=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==si&&U!==ti&&(fe.getTransfer(U)===we?(G!==wn||j!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}function Z(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=q,this.setTexture2D=tt,this.setTexture2DArray=J,this.setTexture3D=ct,this.setTextureCube=K,this.rebindTextures=Bt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=V}function z_(n,t){function e(i,s=ti){let r,a=fe.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.BYTE;if(i===vd)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===Qh)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===bs)return n.HALF_FLOAT;if(i===yd)return n.ALPHA;if(i===Md)return n.RGB;if(i===wn)return n.RGBA;if(i===bd)return n.LUMINANCE;if(i===Sd)return n.LUMINANCE_ALPHA;if(i===rr)return n.DEPTH_COMPONENT;if(i===fr)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===iu)return n.RED_INTEGER;if(i===wd)return n.RG;if(i===su)return n.RG_INTEGER;if(i===ru)return n.RGBA_INTEGER;if(i===Ao||i===Ro||i===Co||i===Io)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oc||i===Bc||i===kc||i===Vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hc||i===Gc||i===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hc||i===Gc)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xc||i===qc||i===$c||i===Yc||i===Zc||i===Jc||i===Kc||i===jc||i===Qc||i===th||i===eh||i===nh||i===ih||i===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===th)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eh)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nh)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sh)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Po||i===rh||i===ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Po)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Td||i===oh||i===lh||i===ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Eh=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},nn=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},F_={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new In({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,g=null,x=new Ah,m=e.getContextAttributes(),d=null,v=null,b=[],S=[],P=new ut,E=null,I=new on;I.viewport=new de;let D=new on;D.viewport=new de;let T=[I,D],y=new Eh,C=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=b[et];return pt===void 0&&(pt=new Kr,b[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=b[et];return pt===void 0&&(pt=new Kr,b[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=b[et];return pt===void 0&&(pt=new Kr,b[et]=pt),pt.getHandSpace()};function H(et){let pt=S.indexOf(et.inputSource);if(pt===-1)return;let Pt=b[pt];Pt!==void 0&&(Pt.update(et.inputSource,et.frame,c||a),Pt.dispatchEvent({type:et.type,data:et.inputSource}))}function $(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",tt);for(let et=0;et<b.length;et++){let pt=S[et];pt!==null&&(S[et]=null,b[et].disconnect(pt))}C=null,q=null,x.reset(),t.setRenderTarget(d),h=null,p=null,f=null,s=null,v=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",$),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new $n(h.framebufferWidth,h.framebufferHeight,{format:wn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let pt=null,Pt=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?fr:rr,Pt=m.stencil?ur:yi);let Ot={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(Ot),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new $n(p.textureWidth,p.textureHeight,{format:wn,type:_i,depthTexture:new mr(p.textureWidth,p.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(et){for(let pt=0;pt<et.removed.length;pt++){let Pt=et.removed[pt],xt=S.indexOf(Pt);xt>=0&&(S[xt]=null,b[xt].disconnect(Pt))}for(let pt=0;pt<et.added.length;pt++){let Pt=et.added[pt],xt=S.indexOf(Pt);if(xt===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=S.length){S.push(Pt),xt=Ht;break}else if(S[Ht]===null){S[Ht]=Pt,xt=Ht;break}if(xt===-1)break}let Ot=b[xt];Ot&&Ot.connect(Pt)}}let J=new N,ct=new N;function K(et,pt,Pt){J.setFromMatrixPosition(pt.matrixWorld),ct.setFromMatrixPosition(Pt.matrixWorld);let xt=J.distanceTo(ct),Ot=pt.projectionMatrix.elements,Ht=Pt.projectionMatrix.elements,Bt=Ot[14]/(Ot[10]-1),he=Ot[14]/(Ot[10]+1),ot=(Ot[9]+1)/Ot[5],mt=(Ot[9]-1)/Ot[5],A=(Ot[8]-1)/Ot[0],It=(Ht[8]+1)/Ht[0],R=Bt*A,V=Bt*It,k=xt/(-A+It),O=k*-A;if(pt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(O),et.translateZ(k),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ot[10]===-1)et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let Z=Bt+k,w=he+k,_=R-O,U=V+(xt-O),G=ot*he/w*Z,j=mt*he/w*Z;et.projectionMatrix.makePerspective(_,U,G,j,Z,w),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function vt(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let pt=et.near,Pt=et.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(Pt=x.depthFar)),y.near=D.near=I.near=pt,y.far=D.far=I.far=Pt,(C!==y.near||q!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,q=y.far),I.layers.mask=et.layers.mask|2,D.layers.mask=et.layers.mask|4,y.layers.mask=I.layers.mask|D.layers.mask;let xt=et.parent,Ot=y.cameras;vt(y,xt);for(let Ht=0;Ht<Ot.length;Ht++)vt(Ot[Ht],xt);Ot.length===2?K(y,I,D):y.projectionMatrix.copy(I.projectionMatrix),bt(et,y,xt)};function bt(et,pt,Pt){Pt===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(Pt.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=fh*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(et){l=et,p!==null&&(p.fixedFoveation=et),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Ct=null;function $t(et,pt){if(u=pt.getViewerPose(c||a),g=pt,u!==null){let Pt=u.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let xt=!1;Pt.length!==y.cameras.length&&(y.cameras.length=0,xt=!0);for(let Ht=0;Ht<Pt.length;Ht++){let Bt=Pt[Ht],he=null;if(h!==null)he=h.getViewport(Bt);else{let mt=f.getViewSubImage(p,Bt);he=mt.viewport,Ht===0&&(t.setRenderTargetTextures(v,mt.colorTexture,p.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(v))}let ot=T[Ht];ot===void 0&&(ot=new on,ot.layers.enable(Ht),ot.viewport=new de,T[Ht]=ot),ot.matrix.fromArray(Bt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Bt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(he.x,he.y,he.width,he.height),Ht===0&&(y.matrix.copy(ot.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),xt===!0&&y.cameras.push(ot)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Ht=f.getDepthInformation(Pt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,s.renderState)}}for(let Pt=0;Pt<b.length;Pt++){let xt=S[Pt],Ot=b[Pt];xt!==null&&Ot!==void 0&&Ot.update(xt,pt,c||a)}Ct&&Ct(et,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let ie=new Pd;ie.setAnimationLoop($t),this.setAnimationLoop=function(et){Ct=et},this.dispose=function(){}}},ls=new Rn,k_=new ge;function V_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Id(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,b,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,v,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===gn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===gn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),b=v.envMap,S=v.envMapRotation;b&&(m.envMap.value=b,ls.copy(S),ls.x*=-1,ls.y*=-1,ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(ls)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let S=b.program;i.uniformBlockBinding(v,S)}function c(v,b){let S=s[v.id];S===void 0&&(g(v),S=u(v),s[v.id]=S,v.addEventListener("dispose",m));let P=b.program;i.updateUBOMapping(v,P);let E=t.render.frame;r[v.id]!==E&&(p(v),r[v.id]=E)}function u(v){let b=f();v.__bindingPointIndex=b;let S=n.createBuffer(),P=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let b=s[v.id],S=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,I=S.length;E<I;E++){let D=Array.isArray(S[E])?S[E]:[S[E]];for(let T=0,y=D.length;T<y;T++){let C=D[T];if(h(C,E,T,P)===!0){let q=C.__offset,H=Array.isArray(C.value)?C.value:[C.value],$=0;for(let tt=0;tt<H.length;tt++){let J=H[tt],ct=x(J);typeof J=="number"||typeof J=="boolean"?(C.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,q+$,C.__data)):J.isMatrix3?(C.__data[0]=J.elements[0],C.__data[1]=J.elements[1],C.__data[2]=J.elements[2],C.__data[3]=0,C.__data[4]=J.elements[3],C.__data[5]=J.elements[4],C.__data[6]=J.elements[5],C.__data[7]=0,C.__data[8]=J.elements[6],C.__data[9]=J.elements[7],C.__data[10]=J.elements[8],C.__data[11]=0):(J.toArray(C.__data,$),$+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,S,P){let E=v.value,I=b+"_"+S;if(P[I]===void 0)return typeof E=="number"||typeof E=="boolean"?P[I]=E:P[I]=E.clone(),!0;{let D=P[I];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return P[I]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(v){let b=v.uniforms,S=0,P=16;for(let I=0,D=b.length;I<D;I++){let T=Array.isArray(b[I])?b[I]:[b[I]];for(let y=0,C=T.length;y<C;y++){let q=T[y],H=Array.isArray(q.value)?q.value:[q.value];for(let $=0,tt=H.length;$<tt;$++){let J=H[$],ct=x(J),K=S%P,vt=K%ct.boundary,bt=K+vt;S+=vt,bt!==0&&P-bt<ct.storage&&(S+=P-bt),q.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=ct.storage}}}let E=S%P;return E>0&&(S+=P-E),v.__size=S,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ho=class{constructor(t={}){let{canvas:e=qm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=ni,this.toneMappingExposure=1;let S=this,P=!1,E=0,I=0,D=null,T=-1,y=null,C=new de,q=new de,H=null,$=new Wt(0),tt=0,J=e.width,ct=e.height,K=1,vt=null,bt=null,Ct=new de(0,0,J,ct),$t=new de(0,0,J,ct),ie=!1,et=new sa,pt=!1,Pt=!1,xt=new ge,Ot=new ge,Ht=new N,Bt=new de,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function mt(){return D===null?K:1}let A=i;function It(M,z){return e.getContext(M,z)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",At,!1),A===null){let z="webgl2";if(A=It(z,M),A===null)throw It(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let R,V,k,O,Z,w,_,U,G,j,Y,ht,ft,yt,Yt,lt,Rt,Ft,kt,wt,jt,Ut,se,B;function Mt(){R=new sv(A),R.init(),Ut=new z_(A,R),V=new jx(A,R,t,Ut),k=new D_(A,R),V.reverseDepthBuffer&&p&&k.buffers.depth.setReversed(!0),O=new ov(A),Z=new y_,w=new N_(A,R,k,Z,V,Ut,O),_=new tv(S),U=new iv(S),G=new p0(A),se=new Jx(A,G),j=new rv(A,G,O,se),Y=new cv(A,j,G,O),kt=new lv(A,V,w),lt=new Qx(Z),ht=new __(S,_,U,R,V,se,lt),ft=new V_(S,Z),yt=new b_,Yt=new R_(R),Ft=new Zx(S,_,U,k,Y,h,l),Rt=new P_(S,Y,V),B=new H_(A,O,V,k),wt=new Kx(A,R,O),jt=new av(A,R,O),O.programs=ht.programs,S.capabilities=V,S.extensions=R,S.properties=Z,S.renderLists=yt,S.shadowMap=Rt,S.state=k,S.info=O}Mt();let Q=new Rh(S,A);this.xr=Q,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=R.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=R.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(M){M!==void 0&&(K=M,this.setSize(J,ct,!1))},this.getSize=function(M){return M.set(J,ct)},this.setSize=function(M,z,X=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=M,ct=z,e.width=Math.floor(M*K),e.height=Math.floor(z*K),X===!0&&(e.style.width=M+"px",e.style.height=z+"px"),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(J*K,ct*K).floor()},this.setDrawingBufferSize=function(M,z,X){J=M,ct=z,K=X,e.width=Math.floor(M*X),e.height=Math.floor(z*X),this.setViewport(0,0,M,z)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(Ct)},this.setViewport=function(M,z,X,W){M.isVector4?Ct.set(M.x,M.y,M.z,M.w):Ct.set(M,z,X,W),k.viewport(C.copy(Ct).multiplyScalar(K).round())},this.getScissor=function(M){return M.copy($t)},this.setScissor=function(M,z,X,W){M.isVector4?$t.set(M.x,M.y,M.z,M.w):$t.set(M,z,X,W),k.scissor(q.copy($t).multiplyScalar(K).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){k.setScissorTest(ie=M)},this.setOpaqueSort=function(M){vt=M},this.setTransparentSort=function(M){bt=M},this.getClearColor=function(M){return M.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(M=!0,z=!0,X=!0){let W=0;if(M){let F=!1;if(D!==null){let nt=D.texture.format;F=nt===ru||nt===su||nt===iu}if(F){let nt=D.texture.type,gt=nt===_i||nt===yi||nt===ea||nt===ur||nt===tu||nt===eu,dt=Ft.getClearColor(),_t=Ft.getClearAlpha(),Vt=dt.r,Zt=dt.g,Nt=dt.b;gt?(g[0]=Vt,g[1]=Zt,g[2]=Nt,g[3]=_t,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Vt,x[1]=Zt,x[2]=Nt,x[3]=_t,A.clearBufferiv(A.COLOR,0,x))}else W|=A.COLOR_BUFFER_BIT}z&&(W|=A.DEPTH_BUFFER_BIT),X&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",At,!1),yt.dispose(),Yt.dispose(),Z.dispose(),_.dispose(),U.dispose(),Y.dispose(),se.dispose(),B.dispose(),ht.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ds),Q.removeEventListener("sessionend",Us),Ii.stop()};function rt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let M=O.autoReset,z=Rt.enabled,X=Rt.autoUpdate,W=Rt.needsUpdate,F=Rt.type;Mt(),O.autoReset=M,Rt.enabled=z,Rt.autoUpdate=X,Rt.needsUpdate=W,Rt.type=F}function At(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jt(M){let z=M.target;z.removeEventListener("dispose",Jt),Se(z)}function Se(M){Ze(M),Z.remove(M)}function Ze(M){let z=Z.get(M).programs;z!==void 0&&(z.forEach(function(X){ht.releaseProgram(X)}),M.isShaderMaterial&&ht.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,X,W,F,nt){z===null&&(z=he);let gt=F.isMesh&&F.matrixWorld.determinant()<0,dt=Gl(M,z,X,W,F);k.setMaterial(W,gt);let _t=X.index,Vt=1;if(W.wireframe===!0){if(_t=j.getWireframeAttribute(X),_t===void 0)return;Vt=2}let Zt=X.drawRange,Nt=X.attributes.position,me=Zt.start*Vt,Ee=(Zt.start+Zt.count)*Vt;nt!==null&&(me=Math.max(me,nt.start*Vt),Ee=Math.min(Ee,(nt.start+nt.count)*Vt)),_t!==null?(me=Math.max(me,0),Ee=Math.min(Ee,_t.count)):Nt!=null&&(me=Math.max(me,0),Ee=Math.min(Ee,Nt.count));let Ie=Ee-me;if(Ie<0||Ie===1/0)return;se.setup(F,W,dt,X,_t);let pn,xe=wt;if(_t!==null&&(pn=G.get(_t),xe=jt,xe.setIndex(pn)),F.isMesh)W.wireframe===!0?(k.setLineWidth(W.wireframeLinewidth*mt()),xe.setMode(A.LINES)):xe.setMode(A.TRIANGLES);else if(F.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),k.setLineWidth(zt*mt()),F.isLineSegments?xe.setMode(A.LINES):F.isLineLoop?xe.setMode(A.LINE_LOOP):xe.setMode(A.LINE_STRIP)}else F.isPoints?xe.setMode(A.POINTS):F.isSprite&&xe.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)xe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))xe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let zt=F._multiDrawStarts,ci=F._multiDrawCounts,ve=F._multiDrawCount,Hn=_t?G.get(_t).bytesPerElement:1,zs=Z.get(W).currentProgram.getUniforms();for(let Mn=0;Mn<ve;Mn++)zs.setValue(A,"_gl_DrawID",Mn),xe.render(zt[Mn]/Hn,ci[Mn])}else if(F.isInstancedMesh)xe.renderInstances(me,Ie,F.count);else if(X.isInstancedBufferGeometry){let zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ci=Math.min(X.instanceCount,zt);xe.renderInstances(me,Ie,ci)}else xe.render(me,Ie)};function ue(M,z,X){M.transparent===!0&&M.side===Qe&&M.forceSinglePass===!1?(M.side=gn,M.needsUpdate=!0,Pi(M,z,X),M.side=Gi,M.needsUpdate=!0,Pi(M,z,X),M.side=Qe):Pi(M,z,X)}this.compile=function(M,z,X=null){X===null&&(X=M),d=Yt.get(X),d.init(z),b.push(d),X.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),M!==X&&M.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let W=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let nt=F.material;if(nt)if(Array.isArray(nt))for(let gt=0;gt<nt.length;gt++){let dt=nt[gt];ue(dt,X,F),W.add(dt)}else ue(nt,X,F),W.add(nt)}),b.pop(),d=null,W},this.compileAsync=function(M,z,X=null){let W=this.compile(M,z,X);return new Promise(F=>{function nt(){if(W.forEach(function(gt){Z.get(gt).currentProgram.isReady()&&W.delete(gt)}),W.size===0){F(M);return}setTimeout(nt,10)}R.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let be=null;function He(M){be&&be(M)}function Ds(){Ii.stop()}function Us(){Ii.start()}let Ii=new Pd;Ii.setAnimationLoop(He),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(M){be=M,Q.setAnimationLoop(M),M===null?Ii.stop():Ii.start()},Q.addEventListener("sessionstart",Ds),Q.addEventListener("sessionend",Us),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,z,D),d=Yt.get(M,b.length),d.init(z),b.push(d),Ot.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),et.setFromProjectionMatrix(Ot),Pt=this.localClippingEnabled,pt=lt.init(this.clippingPlanes,Pt),m=yt.get(M,v.length),m.init(),v.push(m),Q.enabled===!0&&Q.isPresenting===!0){let nt=S.xr.getDepthSensingMesh();nt!==null&&Wa(nt,z,-1/0,S.sortObjects)}Wa(M,z,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(vt,bt),ot=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ot&&Ft.addToRenderList(m,M),this.info.render.frame++,pt===!0&&lt.beginShadows();let X=d.state.shadowsArray;Rt.render(X,M,z),pt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(d.setupLights(),z.isArrayCamera){let nt=z.cameras;if(F.length>0)for(let gt=0,dt=nt.length;gt<dt;gt++){let _t=nt[gt];Xa(W,F,M,_t)}ot&&Ft.render(M);for(let gt=0,dt=nt.length;gt<dt;gt++){let _t=nt[gt];Dr(m,M,_t,_t.viewport)}}else F.length>0&&Xa(W,F,M,z),ot&&Ft.render(M),Dr(m,M,z);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(S,M,z),se.resetDefaultState(),T=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],pt===!0&&lt.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Wa(M,z,X,W){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||et.intersectsSprite(M)){W&&Bt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ot);let gt=Y.update(M),dt=M.material;dt.visible&&m.push(M,gt,dt,X,Bt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||et.intersectsObject(M))){let gt=Y.update(M),dt=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Bt.copy(M.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Bt.copy(gt.boundingSphere.center)),Bt.applyMatrix4(M.matrixWorld).applyMatrix4(Ot)),Array.isArray(dt)){let _t=gt.groups;for(let Vt=0,Zt=_t.length;Vt<Zt;Vt++){let Nt=_t[Vt],me=dt[Nt.materialIndex];me&&me.visible&&m.push(M,gt,me,X,Bt.z,Nt)}}else dt.visible&&m.push(M,gt,dt,X,Bt.z,null)}}let nt=M.children;for(let gt=0,dt=nt.length;gt<dt;gt++)Wa(nt[gt],z,X,W)}function Dr(M,z,X,W){let F=M.opaque,nt=M.transmissive,gt=M.transparent;d.setupLightsView(X),pt===!0&&lt.setGlobalState(S.clippingPlanes,X),W&&k.viewport(C.copy(W)),F.length>0&&Ns(F,z,X),nt.length>0&&Ns(nt,z,X),gt.length>0&&Ns(gt,z,X),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Xa(M,z,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new $n(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?bs:_i,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let nt=d.state.transmissionRenderTarget[W.id],gt=W.viewport||C;nt.setSize(gt.z,gt.w);let dt=S.getRenderTarget();S.setRenderTarget(nt),S.getClearColor($),tt=S.getClearAlpha(),tt<1&&S.setClearColor(16777215,.5),S.clear(),ot&&Ft.render(X);let _t=S.toneMapping;S.toneMapping=ni;let Vt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),pt===!0&&lt.setGlobalState(S.clippingPlanes,W),Ns(M,X,W),w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt),R.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Nt=0,me=z.length;Nt<me;Nt++){let Ee=z[Nt],Ie=Ee.object,pn=Ee.geometry,xe=Ee.material,zt=Ee.group;if(xe.side===Qe&&Ie.layers.test(W.layers)){let ci=xe.side;xe.side=gn,xe.needsUpdate=!0,Ur(Ie,X,W,pn,xe,zt),xe.side=ci,xe.needsUpdate=!0,Zt=!0}}Zt===!0&&(w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt))}S.setRenderTarget(dt),S.setClearColor($,tt),Vt!==void 0&&(W.viewport=Vt),S.toneMapping=_t}function Ns(M,z,X){let W=z.isScene===!0?z.overrideMaterial:null;for(let F=0,nt=M.length;F<nt;F++){let gt=M[F],dt=gt.object,_t=gt.geometry,Vt=W===null?gt.material:W,Zt=gt.group;dt.layers.test(X.layers)&&Ur(dt,z,X,_t,Vt,Zt)}}function Ur(M,z,X,W,F,nt){M.onBeforeRender(S,z,X,W,F,nt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(S,z,X,W,M,nt),F.transparent===!0&&F.side===Qe&&F.forceSinglePass===!1?(F.side=gn,F.needsUpdate=!0,S.renderBufferDirect(X,z,W,F,M,nt),F.side=Gi,F.needsUpdate=!0,S.renderBufferDirect(X,z,W,F,M,nt),F.side=Qe):S.renderBufferDirect(X,z,W,F,M,nt),M.onAfterRender(S,z,X,W,F,nt)}function Pi(M,z,X){z.isScene!==!0&&(z=he);let W=Z.get(M),F=d.state.lights,nt=d.state.shadowsArray,gt=F.state.version,dt=ht.getParameters(M,F.state,nt,z,X),_t=ht.getProgramCacheKey(dt),Vt=W.programs;W.environment=M.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(M.isMeshStandardMaterial?U:_).get(M.envMap||W.environment),W.envMapRotation=W.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Vt===void 0&&(M.addEventListener("dispose",Jt),Vt=new Map,W.programs=Vt);let Zt=Vt.get(_t);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===gt)return qa(M,dt),Zt}else dt.uniforms=ht.getUniforms(M),M.onBeforeCompile(dt,S),Zt=ht.acquireProgram(dt,_t),Vt.set(_t,Zt),W.uniforms=dt.uniforms;let Nt=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),qa(M,dt),W.needsLights=Ya(M),W.lightsStateVersion=gt,W.needsLights&&(Nt.ambientLightColor.value=F.state.ambient,Nt.lightProbe.value=F.state.probe,Nt.directionalLights.value=F.state.directional,Nt.directionalLightShadows.value=F.state.directionalShadow,Nt.spotLights.value=F.state.spot,Nt.spotLightShadows.value=F.state.spotShadow,Nt.rectAreaLights.value=F.state.rectArea,Nt.ltc_1.value=F.state.rectAreaLTC1,Nt.ltc_2.value=F.state.rectAreaLTC2,Nt.pointLights.value=F.state.point,Nt.pointLightShadows.value=F.state.pointShadow,Nt.hemisphereLights.value=F.state.hemi,Nt.directionalShadowMap.value=F.state.directionalShadowMap,Nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Nt.spotShadowMap.value=F.state.spotShadowMap,Nt.spotLightMatrix.value=F.state.spotLightMatrix,Nt.spotLightMap.value=F.state.spotLightMap,Nt.pointShadowMap.value=F.state.pointShadowMap,Nt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Zt,W.uniformsList=null,Zt}function Nr(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=or.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function qa(M,z){let X=Z.get(M);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Gl(M,z,X,W,F){z.isScene!==!0&&(z=he),w.resetTextureUnits();let nt=z.fog,gt=W.isMeshStandardMaterial?z.environment:null,dt=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:si,_t=(W.isMeshStandardMaterial?U:_).get(W.envMap||gt),Vt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color,Ie=ni;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ie=S.toneMapping);let pn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xe=pn!==void 0?pn.length:0,zt=Z.get(W),ci=d.state.lights;if(pt===!0&&(Pt===!0||M!==y)){let Dn=M===y&&W.id===T;lt.setState(W,M,Dn)}let ve=!1;W.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==ci.state.version||zt.outputColorSpace!==dt||F.isBatchedMesh&&zt.batching===!1||!F.isBatchedMesh&&zt.batching===!0||F.isBatchedMesh&&zt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&zt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&zt.instancing===!1||!F.isInstancedMesh&&zt.instancing===!0||F.isSkinnedMesh&&zt.skinning===!1||!F.isSkinnedMesh&&zt.skinning===!0||F.isInstancedMesh&&zt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&zt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&zt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&zt.instancingMorph===!1&&F.morphTexture!==null||zt.envMap!==_t||W.fog===!0&&zt.fog!==nt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==lt.numPlanes||zt.numIntersection!==lt.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Zt||zt.morphTargets!==Nt||zt.morphNormals!==me||zt.morphColors!==Ee||zt.toneMapping!==Ie||zt.morphTargetsCount!==xe)&&(ve=!0):(ve=!0,zt.__version=W.version);let Hn=zt.currentProgram;ve===!0&&(Hn=Pi(W,z,F));let zs=!1,Mn=!1,zr=!1,Pe=Hn.getUniforms(),jn=zt.uniforms;if(k.useProgram(Hn.program)&&(zs=!0,Mn=!0,zr=!0),W.id!==T&&(T=W.id,Mn=!0),zs||y!==M){k.buffers.depth.getReversed()?(xt.copy(M.projectionMatrix),Ym(xt),Zm(xt),Pe.setValue(A,"projectionMatrix",xt)):Pe.setValue(A,"projectionMatrix",M.projectionMatrix),Pe.setValue(A,"viewMatrix",M.matrixWorldInverse);let Li=Pe.map.cameraPosition;Li!==void 0&&Li.setValue(A,Ht.setFromMatrixPosition(M.matrixWorld)),V.logarithmicDepthBuffer&&Pe.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pe.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Mn=!0,zr=!0)}if(F.isSkinnedMesh){Pe.setOptional(A,F,"bindMatrix"),Pe.setOptional(A,F,"bindMatrixInverse");let Dn=F.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Pe.setValue(A,"boneTexture",Dn.boneTexture,w))}F.isBatchedMesh&&(Pe.setOptional(A,F,"batchingTexture"),Pe.setValue(A,"batchingTexture",F._matricesTexture,w),Pe.setOptional(A,F,"batchingIdTexture"),Pe.setValue(A,"batchingIdTexture",F._indirectTexture,w),Pe.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&Pe.setValue(A,"batchingColorTexture",F._colorsTexture,w));let Fr=X.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&kt.update(F,X,Hn),(Mn||zt.receiveShadow!==F.receiveShadow)&&(zt.receiveShadow=F.receiveShadow,Pe.setValue(A,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(jn.envMap.value=_t,jn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(jn.envMapIntensity.value=z.environmentIntensity),Mn&&(Pe.setValue(A,"toneMappingExposure",S.toneMappingExposure),zt.needsLights&&$a(jn,zr),nt&&W.fog===!0&&ft.refreshFogUniforms(jn,nt),ft.refreshMaterialUniforms(jn,W,K,ct,d.state.transmissionRenderTarget[M.id]),or.upload(A,Nr(zt),jn,w)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(or.upload(A,Nr(zt),jn,w),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pe.setValue(A,"center",F.center),Pe.setValue(A,"modelViewMatrix",F.modelViewMatrix),Pe.setValue(A,"normalMatrix",F.normalMatrix),Pe.setValue(A,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Dn=W.uniformsGroups;for(let Li=0,Di=Dn.length;Li<Di;Li++){let Qu=Dn[Li];B.update(Qu,Hn),B.bind(Qu,Hn)}}return Hn}function $a(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Ya(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,z,X){Z.get(M.texture).__webglTexture=z,Z.get(M.depthTexture).__webglTexture=X;let W=Z.get(M);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=X===void 0,W.__autoAllocateDepthBuffer||R.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,z){let X=Z.get(M);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,X=0){D=M,E=z,I=X;let W=!0,F=null,nt=!1,gt=!1;if(M){let _t=Z.get(M);if(_t.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(_t.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(_t.__hasExternalTextures)w.rebindTextures(M,Z.get(M.texture).__webglTexture,Z.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Nt=M.depthTexture;if(_t.__boundDepthTexture!==Nt){if(Nt!==null&&Z.has(Nt)&&(M.width!==Nt.image.width||M.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}let Vt=M.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(gt=!0);let Zt=Z.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?F=Zt[z][X]:F=Zt[z],nt=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?F=Z.get(M).__webglMultisampledFramebuffer:Array.isArray(Zt)?F=Zt[X]:F=Zt,C.copy(M.viewport),q.copy(M.scissor),H=M.scissorTest}else C.copy(Ct).multiplyScalar(K).floor(),q.copy($t).multiplyScalar(K).floor(),H=ie;if(k.bindFramebuffer(A.FRAMEBUFFER,F)&&W&&k.drawBuffers(M,F),k.viewport(C),k.scissor(q),k.setScissorTest(H),nt){let _t=Z.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,X)}else if(gt){let _t=Z.get(M.texture),Vt=z||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,_t.__webglTexture,X||0,Vt)}T=-1},this.readRenderTargetPixels=function(M,z,X,W,F,nt,gt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&gt!==void 0&&(dt=dt[gt]),dt){k.bindFramebuffer(A.FRAMEBUFFER,dt);try{let _t=M.texture,Vt=_t.format,Zt=_t.type;if(!V.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-W&&X>=0&&X<=M.height-F&&A.readPixels(z,X,W,F,Ut.convert(Vt),Ut.convert(Zt),nt)}finally{let _t=D!==null?Z.get(D).__webglFramebuffer:null;k.bindFramebuffer(A.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(M,z,X,W,F,nt,gt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&gt!==void 0&&(dt=dt[gt]),dt){let _t=M.texture,Vt=_t.format,Zt=_t.type;if(!V.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=M.width-W&&X>=0&&X<=M.height-F){k.bindFramebuffer(A.FRAMEBUFFER,dt);let Nt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.bufferData(A.PIXEL_PACK_BUFFER,nt.byteLength,A.STREAM_READ),A.readPixels(z,X,W,F,Ut.convert(Vt),Ut.convert(Zt),0);let me=D!==null?Z.get(D).__webglFramebuffer:null;k.bindFramebuffer(A.FRAMEBUFFER,me);let Ee=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await $m(A,Ee,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,nt),A.deleteBuffer(Nt),A.deleteSync(Ee),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,z=null,X=0){M.isTexture!==!0&&(Zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,M=arguments[1]);let W=Math.pow(2,-X),F=Math.floor(M.image.width*W),nt=Math.floor(M.image.height*W),gt=z!==null?z.x:0,dt=z!==null?z.y:0;w.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,X,0,0,gt,dt,F,nt),k.unbindTexture()},this.copyTextureToTexture=function(M,z,X=null,W=null,F=0){M.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1],z=arguments[2],F=arguments[3]||0,X=null);let nt,gt,dt,_t,Vt,Zt,Nt,me,Ee,Ie=M.isCompressedTexture?M.mipmaps[F]:M.image;X!==null?(nt=X.max.x-X.min.x,gt=X.max.y-X.min.y,dt=X.isBox3?X.max.z-X.min.z:1,_t=X.min.x,Vt=X.min.y,Zt=X.isBox3?X.min.z:0):(nt=Ie.width,gt=Ie.height,dt=Ie.depth||1,_t=0,Vt=0,Zt=0),W!==null?(Nt=W.x,me=W.y,Ee=W.z):(Nt=0,me=0,Ee=0);let pn=Ut.convert(z.format),xe=Ut.convert(z.type),zt;z.isData3DTexture?(w.setTexture3D(z,0),zt=A.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(w.setTexture2DArray(z,0),zt=A.TEXTURE_2D_ARRAY):(w.setTexture2D(z,0),zt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,z.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,z.unpackAlignment);let ci=A.getParameter(A.UNPACK_ROW_LENGTH),ve=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Hn=A.getParameter(A.UNPACK_SKIP_PIXELS),zs=A.getParameter(A.UNPACK_SKIP_ROWS),Mn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ie.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ie.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,_t),A.pixelStorei(A.UNPACK_SKIP_ROWS,Vt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Zt);let zr=M.isDataArrayTexture||M.isData3DTexture,Pe=z.isDataArrayTexture||z.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let jn=Z.get(M),Fr=Z.get(z),Dn=Z.get(jn.__renderTarget),Li=Z.get(Fr.__renderTarget);k.bindFramebuffer(A.READ_FRAMEBUFFER,Dn.__webglFramebuffer),k.bindFramebuffer(A.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Di=0;Di<dt;Di++)zr&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Z.get(M).__webglTexture,F,Zt+Di),M.isDepthTexture?(Pe&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Z.get(z).__webglTexture,F,Ee+Di),A.blitFramebuffer(_t,Vt,nt,gt,Nt,me,nt,gt,A.DEPTH_BUFFER_BIT,A.NEAREST)):Pe?A.copyTexSubImage3D(zt,F,Nt,me,Ee+Di,_t,Vt,nt,gt):A.copyTexSubImage2D(zt,F,Nt,me,Ee+Di,_t,Vt,nt,gt);k.bindFramebuffer(A.READ_FRAMEBUFFER,null),k.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Pe?M.isDataTexture||M.isData3DTexture?A.texSubImage3D(zt,F,Nt,me,Ee,nt,gt,dt,pn,xe,Ie.data):z.isCompressedArrayTexture?A.compressedTexSubImage3D(zt,F,Nt,me,Ee,nt,gt,dt,pn,Ie.data):A.texSubImage3D(zt,F,Nt,me,Ee,nt,gt,dt,pn,xe,Ie):M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,F,Nt,me,nt,gt,pn,xe,Ie.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,F,Nt,me,Ie.width,Ie.height,pn,Ie.data):A.texSubImage2D(A.TEXTURE_2D,F,Nt,me,nt,gt,pn,xe,Ie);A.pixelStorei(A.UNPACK_ROW_LENGTH,ci),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ve),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Hn),A.pixelStorei(A.UNPACK_SKIP_ROWS,zs),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Mn),F===0&&z.generateMipmaps&&A.generateMipmap(zt),k.unbindTexture()},this.copyTextureToTexture3D=function(M,z,X=null,W=null,F=0){return M.isTexture!==!0&&(Zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,W=arguments[1]||null,M=arguments[2],z=arguments[3],F=arguments[4]||0),Zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,z,X,W,F)},this.initRenderTarget=function(M){Z.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),k.unbindTexture()},this.resetState=function(){E=0,I=0,D=null,k.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var gr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ch=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new N,Go=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},aa=class extends bi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,Hr=new N,js=new N,Qs=new N,tr=new ut,Gr=new ut,zd=new ge,xo=new N,Wr=new N,vo=new N,Qf=new ut,yc=new ut,td=new ut,Wo=class extends xn{constructor(t=new aa){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ch(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new Go(i,3,0,!1)),Ks.setAttribute("uv",new Go(i,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),zd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;_o(xo.set(-.5,-.5,0),Qs,a,js,s,r),_o(Wr.set(.5,-.5,0),Qs,a,js,s,r),_o(vo.set(.5,.5,0),Qs,a,js,s,r),Qf.set(0,0),yc.set(1,0),td.set(1,1);let o=t.ray.intersectTriangle(xo,Wr,vo,!1,Hr);if(o===null&&(_o(Wr.set(-.5,.5,0),Qs,a,js,s,r),yc.set(0,1),o=t.ray.intersectTriangle(xo,vo,Wr,!1,Hr),o===null))return;let l=t.ray.origin.distanceTo(Hr);l<t.near||l>t.far||e.push({distance:l,point:Hr.clone(),uv:ki.getInterpolation(Hr,xo,Wr,vo,Qf,yc,td,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _o(n,t,e,i,s,r){tr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Gr.x=r*tr.x-s*tr.y,Gr.y=s*tr.x+r*tr.y):Gr.copy(tr),n.copy(t),n.x+=Gr.x,n.y+=Gr.y,n.applyMatrix4(zd)}var oa=class extends tn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Tn,u=Tn,f,p){super(null,a,o,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new ge,ed=new ge,yo=[],nd=new Mi,G_=new ge,Xr=new Qt,qr=new zn,qo=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,G_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),nd.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),qr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),ed.multiplyMatrices(i,er),Xr.matrixWorld=ed,Xr.raycast(t,yo);for(let a=0,o=yo.length;a<o;a++){let l=yo[a];l.instanceId=r,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,nu,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var la=class extends bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new N,Yo=new N,id=new ge,$r=new na,Mo=new zn,Mc=new N,sd=new N,Zo=class extends xn{constructor(t=new De,e=new la){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)$o.fromBufferAttribute(e,s-1),Yo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=$o.distanceTo(Yo);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;id.copy(s).invert(),$r.copy(t.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=h,m=g-1;x<m;x+=c){let d=u.getX(x),v=u.getX(x+1),b=bo(this,t,$r,l,d,v);b&&e.push(b)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(h),d=bo(this,t,$r,l,x,m);d&&e.push(d)}}else{let h=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=h,m=g-1;x<m;x+=c){let d=bo(this,t,$r,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){let x=bo(this,t,$r,l,g-1,h);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bo(n,t,e,i,s,r){let a=n.geometry.attributes.position;if($o.fromBufferAttribute(a,s),Yo.fromBufferAttribute(a,r),e.distanceSqToSegment($o,Yo,Mc,sd)>i)return;Mc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Mc);if(!(l<t.near||l>t.far))return{distance:l,point:sd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var xr=class extends tn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],p=i[s+1]-u,h=(a-u)/p;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new N,s=[],r=[],a=[],o=new N,l=new ge;for(let h=0;h<=t;h++){let g=h/t;s[h]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(je(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(je(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ca=class extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,h=c-this.aY;l=p*u-h*f+this.aX,c=p*f+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ih=class extends ca{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,h*=u,s(a,o,p,h)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var So=new N,bc=new ou,Sc=new ou,wc=new ou,Ph=class extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(So.subVectors(s[0],s[1]).add(s[0]),c=So);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(So.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=So),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),bc.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,x,m),Sc.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,x,m),wc.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Sc.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),wc.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return i.set(bc.calc(l),Sc.calc(l),wc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function W_(n,t){let e=1-n;return e*e*t}function X_(n,t){return 2*(1-n)*n*t}function q_(n,t){return n*n*t}function jr(n,t,e,i){return W_(n,t)+X_(n,e)+q_(n,i)}function $_(n,t){let e=1-n;return e*e*e*t}function Y_(n,t){let e=1-n;return 3*e*e*n*t}function Z_(n,t){return 3*(1-n)*n*n*t}function J_(n,t){return n*n*n*t}function Qr(n,t,e,i,s){return $_(n,t)+Y_(n,e)+Z_(n,i)+J_(n,s)}var Jo=class extends Fn{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lh=class extends Fn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y),Qr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends Fn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dh=class extends Fn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Fn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uh=class extends Fn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y),jr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(rd(o,l.x,c.x,u.x,f.x),rd(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Nh=Object.freeze({__proto__:null,ArcCurve:Ih,CatmullRomCurve3:Ph,CubicBezierCurve:Jo,CubicBezierCurve3:Lh,EllipseCurve:ca,LineCurve:Ko,LineCurve3:Dh,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Uh,SplineCurve:Qo}),zh=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Nh[s.type]().fromJSON(s))}return this}},ps=class extends zh{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ko(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new jo(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Jo(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ca(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ha=class n extends De{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=je(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new N,p=new ut,h=new N,g=new N,x=new N,m=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,h.x=d*1,h.y=-m,h.z=d*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,h.x=d*1,h.y=-m,h.z=d*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(g)}for(let v=0;v<=e;v++){let b=i+v*u*s,S=Math.sin(b),P=Math.cos(b);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*S,f.y=t[E].y,f.z=t[E].x*P,a.push(f.x,f.y,f.z),p.x=v/e,p.y=E/(t.length-1),o.push(p.x,p.y);let I=l[3*E+0]*S,D=l[3*E+1],T=l[3*E+0]*P;c.push(I,D,T)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let S=b+v*t.length,P=S,E=S+t.length,I=S+t.length+1,D=S+1;r.push(P,E,D),r.push(I,D,E)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ms=class n extends De{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let h=i+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},tl=class n extends De{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],h=[],g=0,x=[],m=i/2,d=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(h,2));function v(){let S=new N,P=new N,E=0,I=(e-t)/i;for(let D=0;D<=r;D++){let T=[],y=D/r,C=y*(e-t)+t;for(let q=0;q<=s;q++){let H=q/s,$=H*l+o,tt=Math.sin($),J=Math.cos($);P.x=C*tt,P.y=-y*i+m,P.z=C*J,f.push(P.x,P.y,P.z),S.set(tt,I,J).normalize(),p.push(S.x,S.y,S.z),h.push(H,1-y),T.push(g++)}x.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let y=x[T][D],C=x[T+1][D],q=x[T+1][D+1],H=x[T][D+1];(t>0||T!==0)&&(u.push(y,C,H),E+=3),(e>0||T!==r-1)&&(u.push(C,q,H),E+=3)}c.addGroup(d,E,0),d+=E}function b(S){let P=g,E=new ut,I=new N,D=0,T=S===!0?t:e,y=S===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*y,0),p.push(0,y,0),h.push(.5,.5),g++;let C=g;for(let q=0;q<=s;q++){let $=q/s*l+o,tt=Math.cos($),J=Math.sin($);I.x=T*J,I.y=m*y,I.z=T*tt,f.push(I.x,I.y,I.z),p.push(0,y,0),E.x=tt*.5+.5,E.y=J*.5*y+.5,h.push(E.x,E.y),g++}for(let q=0;q<s;q++){let H=P+q,$=C+q;S===!0?u.push($,$+1,H):u.push($+1,$,H),D+=3}c.addGroup(d,D,S===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gs=class extends ps{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ps().fromJSON(s))}return this}},K_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Fd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,p,h;if(i&&(r=ny(n,t,r,e)),n.length>80*e){o=c=n[0],l=u=n[1];for(let g=e;g<s;g+=e)f=n[g],p=n[g+1],f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p);h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return ua(r,a,e,o,l,h,0),a}};function Fd(n,t,e,i,s){let r,a;if(s===dy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=ad(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=ad(r,n[r],n[r+1],a);return a&&hl(a,a.next)&&(da(a),a=a.next),a}function xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(hl(e,e.next)||Ue(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ua(n,t,e,i,s,r,a){if(!n)return;!a&&r&&oy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Q_(n,i,s,r):j_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),da(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ty(xs(n),t,e),ua(n,t,e,i,s,r,2)):a===2&&ey(n,t,e,i,s,r):ua(xs(n),t,e,i,s,r,1);break}}}function j_(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,p=s>r?s>a?s:a:r>a?r:a,h=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=h&&ir(s,o,r,l,a,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Q_(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,p=a.y,h=o<l?o<c?o:c:l<c?l:c,g=u<f?u<p?u:p:f<p?f:p,x=o>l?o>c?o:c:l>c?l:c,m=u>f?u>p?u:p:f>p?f:p,d=Fh(h,g,t,e,i),v=Fh(x,m,t,e,i),b=n.prevZ,S=n.nextZ;for(;b&&b.z>=d&&S&&S.z<=v;){if(b.x>=h&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ir(o,u,l,f,c,p,b.x,b.y)&&Ue(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=h&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ir(o,u,l,f,c,p,S.x,S.y)&&Ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=d;){if(b.x>=h&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ir(o,u,l,f,c,p,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=h&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ir(o,u,l,f,c,p,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ty(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!hl(s,r)&&Od(s,i,i.next,r)&&fa(s,r)&&fa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),da(i),da(i.next),i=n=r),i=i.next}while(i!==n);return xs(i)}function ey(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hy(a,o)){let l=Bd(a,o);a=xs(a,a.next),l=xs(l,l.next),ua(a,t,e,i,s,r,0),ua(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ny(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Fd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(cy(c));for(s.sort(iy),r=0;r<s.length;r++)e=sy(s[r],e);return e}function iy(n,t){return n.x-t.x}function sy(n,t){let e=ry(n,t);if(!e)return t;let i=Bd(e,n);return xs(i,i.next),xs(e,e.next)}function ry(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ir(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),fa(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&ay(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function ay(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function oy(n,t,e,i){let s=n;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ly(s)}function ly(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function Fh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ir(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function hy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!uy(n,t)&&(fa(n,t)&&fa(t,n)&&fy(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||hl(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function hl(n,t){return n.x===t.x&&n.y===t.y}function Od(n,t,e,i){let s=To(Ue(n,t,e)),r=To(Ue(n,t,i)),a=To(Ue(e,i,n)),o=To(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&wo(n,e,t)||r===0&&wo(n,i,t)||a===0&&wo(e,n,i)||o===0&&wo(e,t,i))}function wo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function To(n){return n>0?1:n<0?-1:0}function uy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fa(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function fy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bd(n,t){let e=new Oh(n.i,n.x,n.y),i=new Oh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ad(n,t,e,i){let s=new Oh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Hi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];od(t),ld(i,t);let a=t.length;e.forEach(od);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ld(i,e[l]);let o=K_.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function od(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ld(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var el=class n extends De{constructor(t=new gs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:py,b,S=!1,P,E,I,D;d&&(b=d.getSpacedPoints(u),S=!0,p=!1,P=d.computeFrenetFrames(u,!1),E=new N,I=new N,D=new N),p||(m=0,h=0,g=0,x=0);let T=o.extractPoints(c),y=T.shape,C=T.holes;if(!Hi.isClockWise(y)){y=y.reverse();for(let ot=0,mt=C.length;ot<mt;ot++){let A=C[ot];Hi.isClockWise(A)&&(C[ot]=A.reverse())}}let H=Hi.triangulateShape(y,C),$=y;for(let ot=0,mt=C.length;ot<mt;ot++){let A=C[ot];y=y.concat(A)}function tt(ot,mt,A){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(mt,A)}let J=y.length,ct=H.length;function K(ot,mt,A){let It,R,V,k=ot.x-mt.x,O=ot.y-mt.y,Z=A.x-ot.x,w=A.y-ot.y,_=k*k+O*O,U=k*w-O*Z;if(Math.abs(U)>Number.EPSILON){let G=Math.sqrt(_),j=Math.sqrt(Z*Z+w*w),Y=mt.x-O/G,ht=mt.y+k/G,ft=A.x-w/j,yt=A.y+Z/j,Yt=((ft-Y)*w-(yt-ht)*Z)/(k*w-O*Z);It=Y+k*Yt-ot.x,R=ht+O*Yt-ot.y;let lt=It*It+R*R;if(lt<=2)return new ut(It,R);V=Math.sqrt(lt/2)}else{let G=!1;k>Number.EPSILON?Z>Number.EPSILON&&(G=!0):k<-Number.EPSILON?Z<-Number.EPSILON&&(G=!0):Math.sign(O)===Math.sign(w)&&(G=!0),G?(It=-O,R=k,V=Math.sqrt(_)):(It=k,R=O,V=Math.sqrt(_/2))}return new ut(It/V,R/V)}let vt=[];for(let ot=0,mt=$.length,A=mt-1,It=ot+1;ot<mt;ot++,A++,It++)A===mt&&(A=0),It===mt&&(It=0),vt[ot]=K($[ot],$[A],$[It]);let bt=[],Ct,$t=vt.concat();for(let ot=0,mt=C.length;ot<mt;ot++){let A=C[ot];Ct=[];for(let It=0,R=A.length,V=R-1,k=It+1;It<R;It++,V++,k++)V===R&&(V=0),k===R&&(k=0),Ct[It]=K(A[It],A[V],A[k]);bt.push(Ct),$t=$t.concat(Ct)}for(let ot=0;ot<m;ot++){let mt=ot/m,A=h*Math.cos(mt*Math.PI/2),It=g*Math.sin(mt*Math.PI/2)+x;for(let R=0,V=$.length;R<V;R++){let k=tt($[R],vt[R],It);xt(k.x,k.y,-A)}for(let R=0,V=C.length;R<V;R++){let k=C[R];Ct=bt[R];for(let O=0,Z=k.length;O<Z;O++){let w=tt(k[O],Ct[O],It);xt(w.x,w.y,-A)}}}let ie=g+x;for(let ot=0;ot<J;ot++){let mt=p?tt(y[ot],$t[ot],ie):y[ot];S?(I.copy(P.normals[0]).multiplyScalar(mt.x),E.copy(P.binormals[0]).multiplyScalar(mt.y),D.copy(b[0]).add(I).add(E),xt(D.x,D.y,D.z)):xt(mt.x,mt.y,0)}for(let ot=1;ot<=u;ot++)for(let mt=0;mt<J;mt++){let A=p?tt(y[mt],$t[mt],ie):y[mt];S?(I.copy(P.normals[ot]).multiplyScalar(A.x),E.copy(P.binormals[ot]).multiplyScalar(A.y),D.copy(b[ot]).add(I).add(E),xt(D.x,D.y,D.z)):xt(A.x,A.y,f/u*ot)}for(let ot=m-1;ot>=0;ot--){let mt=ot/m,A=h*Math.cos(mt*Math.PI/2),It=g*Math.sin(mt*Math.PI/2)+x;for(let R=0,V=$.length;R<V;R++){let k=tt($[R],vt[R],It);xt(k.x,k.y,f+A)}for(let R=0,V=C.length;R<V;R++){let k=C[R];Ct=bt[R];for(let O=0,Z=k.length;O<Z;O++){let w=tt(k[O],Ct[O],It);S?xt(w.x,w.y+b[u-1].y,b[u-1].x+A):xt(w.x,w.y,f+A)}}}et(),pt();function et(){let ot=s.length/3;if(p){let mt=0,A=J*mt;for(let It=0;It<ct;It++){let R=H[It];Ot(R[2]+A,R[1]+A,R[0]+A)}mt=u+m*2,A=J*mt;for(let It=0;It<ct;It++){let R=H[It];Ot(R[0]+A,R[1]+A,R[2]+A)}}else{for(let mt=0;mt<ct;mt++){let A=H[mt];Ot(A[2],A[1],A[0])}for(let mt=0;mt<ct;mt++){let A=H[mt];Ot(A[0]+J*u,A[1]+J*u,A[2]+J*u)}}i.addGroup(ot,s.length/3-ot,0)}function pt(){let ot=s.length/3,mt=0;Pt($,mt),mt+=$.length;for(let A=0,It=C.length;A<It;A++){let R=C[A];Pt(R,mt),mt+=R.length}i.addGroup(ot,s.length/3-ot,1)}function Pt(ot,mt){let A=ot.length;for(;--A>=0;){let It=A,R=A-1;R<0&&(R=ot.length-1);for(let V=0,k=u+m*2;V<k;V++){let O=J*V,Z=J*(V+1),w=mt+It+O,_=mt+R+O,U=mt+R+Z,G=mt+It+Z;Ht(w,_,U,G)}}}function xt(ot,mt,A){l.push(ot),l.push(mt),l.push(A)}function Ot(ot,mt,A){Bt(ot),Bt(mt),Bt(A);let It=s.length/3,R=v.generateTopUV(i,s,It-3,It-2,It-1);he(R[0]),he(R[1]),he(R[2])}function Ht(ot,mt,A,It){Bt(ot),Bt(mt),Bt(It),Bt(mt),Bt(A),Bt(It);let R=s.length/3,V=v.generateSideWallUV(i,s,R-6,R-3,R-2,R-1);he(V[0]),he(V[1]),he(V[3]),he(V[1]),he(V[2]),he(V[3])}function Bt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function he(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return my(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nh[s.type]().fromJSON(s)),new n(i,t.options)}},py={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],p=t[s*3],h=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-f),new ut(p,1-g),new ut(x,1-d)]:[new ut(o,1-l),new ut(u,1-f),new ut(h,1-g),new ut(m,1-d)]}};function my(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vs=class n extends De{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,p=(e-t)/s,h=new N,g=new ut;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*a;h.x=f*Math.cos(d),h.y=f*Math.sin(d),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let v=d+m,b=v,S=v+i+1,P=v+i+2,E=v+1;o.push(b,S,E),o.push(S,P,E)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nl=class n extends De{constructor(t=new gs([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(r,3)),this.setAttribute("uv",new oe(a,2));function c(u){let f=s.length/3,p=u.extractPoints(e),h=p.shape,g=p.holes;Hi.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,d=g.length;m<d;m++){let v=g[m];Hi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Hi.triangulateShape(h,g);for(let m=0,d=g.length;m<d;m++){let v=g[m];h=h.concat(v)}for(let m=0,d=h.length;m<d;m++){let v=h[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,d=x.length;m<d;m++){let v=x[m],b=v[0]+f,S=v[1]+f,P=v[2]+f;i.push(b,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function gy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var pa=class n extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new N,p=new N,h=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],b=d/i,S=0;d===0&&a===0?S=.5/e:d===i&&l===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){let E=P/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(E+S,1-b),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let b=u[d][v+1],S=u[d][v],P=u[d+1][v],E=u[d+1][v+1];(d!==0||a>0)&&h.push(b,S,E),(d!==i-1||l<Math.PI)&&h.push(S,P,E)}this.setIndex(h),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var il=class n extends De{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new N,f=new N,p=new N;for(let h=0;h<=i;h++)for(let g=0;g<=s;g++){let x=g/s*r,m=h/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=s;g++){let x=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,d=(s+1)*(h-1)+g,v=(s+1)*h+g;a.push(x,m,v),a.push(m,d,v)}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ma=class extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ed,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_s=class extends ma{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Eo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bh=class extends vr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rf:r=t,o=2*e-i;break;case af:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rf:a=t,l=2*i-e;break;case af:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,v=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,b=(-1-h)*m+(1.5+h)*x+.5*g,S=h*m-h*x;for(let P=0;P!==o;++P)r[P]=d*a[u+P]+v*a[c+P]+b*a[l+P]+S*a[f+P];return r}},kh=class extends vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*u;return r}},Vh=class extends vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Eo(e,this.TimeBufferType),this.values=Eo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Eo(t.times,Array),values:Eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case hh:e=this.InterpolantFactoryMethodLinear;break;case Xl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return hh;case this.InterpolantFactoryMethodSmooth:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&xy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,p=f-i,h=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[h+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,p=a*i;for(let h=0;h!==i;++h)e[p+h]=e[f+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=hh;var ys=class extends Yn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Do;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Hh=class extends Yn{};Hh.prototype.ValueTypeName="color";var Gh=class extends Yn{};Gh.prototype.ValueTypeName="number";var Wh=class extends vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},sl=class extends Yn{InterpolantFactoryMethodLinear(t){return new Wh(this.times,this.values,this.getValueSize(),t)}};sl.prototype.ValueTypeName="quaternion";sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Yn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Do;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends Yn{};Xh.prototype.ValueTypeName="vector";var qh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},vy=new qh,$h=class{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$h.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yh=class extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Tc=new ge,cd=new N,hd=new N,Zh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sa,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ud=new ge,Yr=new N,Ec=new N,Jh=class extends Zh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Yr),Ec.copy(i.position),Ec.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ec),i.updateMatrixWorld(),s.makeTranslation(-Yr.x,-Yr.y,-Yr.z),ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud)}},rl=class extends Yh{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var lu="\\[\\]\\.:\\/",_y=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",yy="[^"+lu.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",cu),by=/(WCOD+)?/.source.replace("WCOD",yy),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Ty=new RegExp("^"+My+by+Sy+wy+"$"),Ey=["material","materials","bones","map"],Kh=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_y,"")}static parseTrackName(t){let e=Ty.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ey.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Kh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);var fd=new ge,al=class{constructor(t,e,i=0,s=1/0){this.ray=new na(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,i=[]){return jh(t,this,i,e),i.sort(dd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)jh(t[s],this,i,e);return i.sort(dd),i}};function dd(n,t){return n.distance-t.distance}function jh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)jh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ay=n=>{let t=1-1.088*Math.min(n,8)/64;for(let e=0;e<6;e++)t*=t;return .009951+.108*t},kd={wide:{corner:.13,side:.142},normal:{corner:.115,side:.128},tight:{corner:.107,side:.12}},ri=(n,t,e=0,i=0)=>Math.sqrt(n*n+t*t+e*e+i*i),ul=n=>Math.round(n*1e6)/1e6,uu={};function Si(n="normal"){if(uu[n])return uu[n];let t=kd[n]||kd.normal,e=t.corner/Math.SQRT2,i=t.side/2,s=[],r=[],a=.06,o=38*Math.PI/180,l=74*Math.PI/180,c=ul(Math.cos(o)*a),u=ul(Math.sin(o)*a),f=ul(Math.cos(l)*.05),p=ul(Math.sin(l)*.05),h=v=>{r.push(v);for(let b=0;b<3;b++)s.push([...v[b],...v[b+1]])};for(let v of[-1,1])for(let b of[-1,1])h([[b*(i-f),v*(.56+p)],[b*i,v*.56],[b*(1.12-e),v*.56],[b*(1.12-e+c),v*(.56+u)]]);for(let v of[-1,1])h([[v*(1.12+u),-(.56-e+c)],[v*1.12,-(.56-e)],[v*1.12,.56-e],[v*(1.12+u),.56-e+c]]);let g=.0555,x=t.side*.45,m=(.042+g)/Math.SQRT2-e/2,d=[];for(let v of[-1,0,1])for(let b of[-1,1])d.push(v?{x:v*(1.12+m),z:b*(.56+m),r:g,mx:v*(1.12-e/2),mz:b*(.56-e/2)}:{x:0,z:b*(.56+x+.005),r:x,mx:0,mz:b*.56});return uu[n]={segs:s,cush:r,pockets:d,size:n,m:e,s:i}}var ln=(n,t,e,i=0)=>({id:n,x:t,z:e,out:i});function Ss(n,t,e=0,i=0,s=0){let r=Math.cos(n),a=Math.sin(n),o=Math.cos(s),l=Math.sin(s),c=[r*o,-l,a*o],u=[-a,0,r],f=[r*l,o,a*l],p=Math.sqrt(Math.max(0,1-e*e-i*i)),h=[0,1,2].map(x=>e*u[x]+i*f[x]-p*c[x]),g=5*t/(2*.028575);return{vx:r*t*o,vz:a*t*o,wx:g*(h[1]*c[2]-h[2]*c[1]),wy:g*(h[2]*c[0]-h[0]*c[2]),wz:g*(h[0]*c[1]-h[1]*c[0])}}var Ry=([n,t,e])=>n===e?n>0?"X+":"X-":t>0?"Z+":"Z-",ga=8;function ws(n,t,e,i={}){let s=Si(e),r=n.length,a=!i.fast,o=n.map(P=>({id:P.id,x:P.x,z:P.z,y:0,out:P.out,vx:0,vz:0,wx:0,wy:0,wz:0,q:P.q?[...P.q]:[0,0,0,1],fall:0,live:!1})),l=o.find(P=>P.id===0),c=[],u=[],f=[],p=new Set,h=null,g=0,x=null,m=!1;Object.assign(l,t.s||Ss(t.ang,t.v,t.a,t.b,t.el)),l.live=!0;let d=()=>{let P=new Float32Array(r*ga);o.forEach((E,I)=>{P.set([E.x,E.y,E.z,...E.q,E.out&&!E.fall?1:0],I*ga)}),u.push(P)};a&&d();let v=0,b=1/60,S=i.max||60;for(;v<S;){let P=0,E=!1;for(let T of o)if(T.live){E=!0;let y=T.vx*T.vx+T.vz*T.vz;y>P&&(P=y)}if(!E&&!o.some(T=>T.fall))break;let I=P>9?3:1,D=.001/I;for(let T=0;T<I;T++){for(let y of o)y.live&&Cy(y,D);for(let y of o){if(!y.live||y.out)continue;if(Math.abs(y.x)>1.12-.028575||Math.abs(y.z)>.56-.028575){let q=null;for(let H of s.pockets)(y.x-H.x)**2+(y.z-H.z)**2<H.r*H.r&&(q=H);if(!q&&(Math.abs(y.x)>1.12+.07||Math.abs(y.z)>.56+.09)&&(q=s.pockets.reduce((H,$)=>ri(y.x-H.x,y.z-H.z)<ri(y.x-$.x,y.z-$.z)?H:$)),q){y.out=1,y.fall=1e-6,y.px=q.x,y.pz=q.z,f.push({id:y.id,p:s.pockets.indexOf(q),t:v}),c.push({t:v,k:"pot",v:ri(y.vx,y.vz)});continue}for(let H=0;H<s.segs.length;H++){let $=Iy(y,s.segs[H]);$>0&&($>.03&&c.push({t:v,k:"rail",v:$,id:y.id,w:Ry(s.segs[H-H%3+1])}),p.add(y.id),h&&(m=!0))}}}for(let y=0;y<r;y++){let C=o[y];if(!C.out)for(let q=y+1;q<r;q++){let H=o[q];if(H.out||!C.live&&!H.live)continue;let $=H.x-C.x,tt=H.z-C.z,J=$*$+tt*tt;if(J>=4*.028575*.028575||J===0)continue;let ct=Uy(C,H,$,tt,Math.sqrt(J),D,o);if(ct>0&&(ct>.02&&c.push({t:v,k:"ball",v:ct,a:C.id,b:H.id}),!h&&(C===l||H===l))){h=C===l?H.id:C.id,g=v;let K=C===l?H:C;if((K.vx||K.vz)&&(x=Math.atan2(K.vz,K.vx)),i.stop)return{dir:x}}}}for(let y of o)y.fall&&(y.fall+=D,y.x+=y.vx*D,y.z+=y.vz*D,y.vx+=((y.px-y.x)*60-y.vx*9)*D,y.vz+=((y.pz-y.z)*60-y.vz*9)*D,y.y=-Math.min(.17,4.9*y.fall*y.fall),Vd(y,D),y.fall>.3&&(y.fall=0,y.live=!1,y.vx=y.vz=0));v+=D}if(a)for(;v>=b;)d(),b+=1/60}return a&&d(),{balls:o.map(P=>({id:P.id,x:P.x,z:P.z,out:P.out,q:P.q})),frames:u,ev:c,first:h,firstT:g,dir:x,potted:f,rails:[...p],railAfter:m,t:v}}function Vd(n,t){let[e,i,s,r]=n.q,a=t/2,o=n.wx*a,l=n.wy*a,c=n.wz*a,u=e+o*r+l*s-c*i,f=i+l*r+c*e-o*s,p=s+c*r+o*i-l*e,h=r-o*e-l*i-c*s,g=1/ri(u,f,p,h);n.q[0]=u*g,n.q[1]=f*g,n.q[2]=p*g,n.q[3]=h*g}function Cy(n,t){if(n.out)return;let e=n.vx+n.wz*.028575,i=n.vz-n.wx*.028575,s=ri(e,i);if(s>1e-4){let a=Math.min(1.9620000000000002*t,s*2/7),o=-e/s*a,l=-i/s*a;n.vx+=o,n.vz+=l,n.wz+=5*o/(2*.028575),n.wx-=5*l/(2*.028575)}if(s<.01){let a=ri(n.vx,n.vz),o=.013*9.81*t;if(a<=o)n.vx=n.vz=n.wx=n.wz=0;else{let l=1-o/a;n.vx*=l,n.vz*=l,n.wz=-n.vx/.028575,n.wx=n.vz/.028575}}let r=11*t;n.wy=Math.abs(n.wy)<=r?0:n.wy-Math.sign(n.wy)*r,n.x+=n.vx*t,n.z+=n.vz*t,Vd(n,t),!n.vx&&!n.vz&&!n.wx&&!n.wz&&!n.wy&&(n.live=!1)}function Iy(n,[t,e,i,s]){let r=i-t,a=s-e,o=Math.max(0,Math.min(1,((n.x-t)*r+(n.z-e)*a)/(r*r+a*a))),l=n.x-t-o*r,c=n.z-e-o*a,u=ri(l,c);if(u>=.028575||u===0)return 0;let f=l/u,p=c/u;n.x+=f*(.028575-u),n.z+=p*(.028575-u);let h=n.vx*f+n.vz*p;if(h>=0)return 0;let g=n.vx*p-n.vz*f,x=-h,m=n.wx*p-n.wz*f,d=-(n.wx*f+n.wz*p),v=n.wy,b=2*.635-1,S=Math.sqrt(1-b*b),P=x/90,E=5/(2*.028575),I=.8-.02*Math.max(0,x-2.5),D=0,T=-1;for(let y=0;y<1200;y++){let C=g+d*.028575*b-v*.028575*S,q=-x*b+m*.028575,H=Math.sqrt(C*C+q*q)||1,$=g-d*.028575,tt=x+m*.028575,J=Math.sqrt($*$+tt*tt)||1,ct=.14*C/H,K=.14*q/H,vt=Math.max(0,b+K*S),bt=.2*$/J*vt,Ct=.2*tt/J*vt,$t=x;if(g-=(ct+bt)*P,x-=(S-b*K+Ct)*P,m-=E*(K+Ct)*P,d-=E*(ct*b-bt)*P,v+=E*ct*S*P,D+=Math.abs($t+x)/2*S*P,T<0&&x<=0)T=D*I*I,D=0;else if(T>=0&&D>=T)break}return n.vx=g*p-x*f,n.vz=-g*f-x*p,n.wx=m*p-d*f,n.wz=-m*f-d*p,n.wy=v,-h}var Py=3e9,fu=4e-6,Ly=.115;function Dy(n,t,e){let i=[t,e];for(let l=0;l<i.length;l++)for(let c of n)!c.out&&!i.includes(c)&&(c.x-i[l].x)**2+(c.z-i[l].z)**2<(2*.028575+7e-4)**2&&i.push(c);if(i.length<3)return!1;let s=i.length,r=[],a=Ly/Math.max(.15,ri(t.vx-e.vx,t.vz-e.vz));for(let l=0;l<s;l++)for(let c=l+1;c<s;c++)(i[l].x-i[c].x)**2+(i[l].z-i[c].z)**2<(2*.028575+.012)**2&&r.push([i[l],i[c]]);let o=0;for(let l=0;l<1500&&o<60;l++){let c=!1;for(let[u,f]of r){let p=f.x-u.x,h=f.z-u.z,g=p*p+h*h;if(g>=4*.028575*.028575)continue;c=!0;let x=Math.sqrt(g),m=2*.028575-x,d=p/x,v=h/x,b=(u.vx-f.vx)*d+(u.vz-f.vz)*v,S=Math.max(0,Py*m*Math.sqrt(m)*(1+a*b))*fu;u.vx-=d*S,u.vz-=v*S,f.vx+=d*S,f.vz+=v*S}for(let u of i)u.x+=u.vx*fu,u.z+=u.vz*fu;o=c?0:o+1}for(let l of i)(l.vx||l.vz)&&(l.live=!0);return!0}function Uy(n,t,e,i,s,r,a){let o=t.vx-n.vx,l=t.vz-n.vz,c=o*o+l*l,u=e*o+i*l,f=0;u<0&&c>1e-8&&(f=Math.min(r,(-u-Math.sqrt(Math.max(0,u*u-c*(s*s-4*.028575*.028575))))/-c),f>0||(f=0),n.x-=n.vx*f,n.z-=n.vz*f,t.x-=t.vx*f,t.z-=t.vz*f,e=t.x-n.x,i=t.z-n.z,s=Math.sqrt(e*e+i*i));let p=e/s,h=i/s,g=Math.max(0,2*.028575-s)/2+1e-7;n.x-=p*g,n.z-=h*g,t.x+=p*g,t.z+=h*g;let x=(n.vx-t.vx)*p+(n.vz-t.vz)*h;if(x<=0)return 0;if(x>.15&&Dy(a,n,t))return x;let m=(1+.93)/2*x,d=-h,v=p,b=(n.vx-t.vx)*d+(n.vz-t.vz)*v-.028575*(n.wy+t.wy),S=.028575*((n.wz+t.wz)*p-(n.wx+t.wx)*h),P=ri(b,S);if(n.vx-=p*m,n.vz-=h*m,t.vx+=p*m,t.vz+=h*m,P>1e-6){let E=Math.min(Ay(P)*m,P/7),I=b/P*E,D=S/P*E,T=5/(2*.028575);n.vx-=d*I,n.vz-=v*I,t.vx+=d*I,t.vz+=v*I,n.wy+=T*I,t.wy+=T*I;let y=-T*D;n.wz+=y*p,n.wx-=y*h,t.wz+=y*p,t.wx-=y*h}return n.x+=n.vx*f,n.z+=n.vz*f,t.x+=t.vx*f,t.z+=t.vz*f,n.live=t.live=!0,x}function qi(n,t,e,i,s){let r=Math.cos(i),a=Math.sin(i),o=9,l=null;for(let f of n){if(f.out||!f.id)continue;let p=f.x-t,h=f.z-e,g=p*r+h*a;if(g<=0)continue;let x=p*p+h*h-g*g,m=4*.028575*.028575;if(x>=m)continue;let d=g-Math.sqrt(m-x);d<o&&(o=d,l=f.id)}let c=(f,p,h)=>h>0?(f-.028575-p)/h:h<0?(-f+.028575-p)/h:9,u=Math.min(c(1.12,t,r),c(.56,e,a));return l===null||u<o?{d:Math.max(0,u),id:null,x:t+r*u,z:e+a*u}:{d:o,id:l,x:t+r*o,z:e+a*o}}var fl=(n,t,e)=>Math.abs(t)<=1.12-.028575-1e-6&&Math.abs(e)<=.56-.028575-1e-6&&!n.some(i=>i.id&&!i.out&&(i.x-t)**2+(i.z-e)**2<4.04*.028575*.028575),du=80/57.3;function pu(n,t,e,i=0,s=0){let r=-Math.cos(e),a=-Math.sin(e),o=t.x-a*-i*.028575,l=t.z+r*-i*.028575,c=.028575+s*.028575,u=.03,f=h=>.0066+.0057*Math.min(1.45,h),p=Math.min(r>0?(1.12-o)/r:r<0?(-1.12-o)/r:9,a>0?(.56-l)/a:a<0?(-.56-l)/a:9);for(let[h,g]of[[0,.0365],[.011,.0435],[.05,.0475]]){let x=Math.max(.012,p+h);x<1.45&&(u=Math.max(u,Math.atan2(g+.002+f(x)-c,x)))}for(let h of n){if(h.out||h.id===t.id)continue;let g=h.x-o,x=h.z-l,m=g*r+x*a,d=g*a-x*r;if(m<=0||m>1.5)continue;let v=(.028575+f(m)+.0015)**2-d*d;if(v<=0)continue;let b=ri(m,c-.028575);u=Math.max(u,Math.atan2(.028575-c,m)+Math.asin(Math.min(1,Math.sqrt(v)/b)))}return Math.min(du,u)}var dl=(n,t,e)=>new N(n,t,e),Ny=2.2,Hd=-.8,yr={tee:{n:"تيشيرت",c:[15921386,2237739,11740714,2052008,2059077,14260764]},shirt:{n:"قميص",c:[3885675,15921386,2500654,7021104,4151877,10122832]},stripe:{n:"مقلّم",c:[16777215,16758944,10469631]},jacket:{n:"جاكيت",c:[16777215,16767400,10335456]},suit:{n:"بدلة",c:[16777215,9414360,14201994]},thobe:{n:"ثوب وشماغ",c:[11736605,16052198],cn:["شماغ أحمر","غترة بيضا"]}},gu={short02:"قصير",short01:"كثيف",short04:"مرجّع"},qd=[16771544,14726284,12158048,8213048],$d=[15713184,13605488,10447944,6701096];var Gd=(n,t,e)=>t.includes(n)?n:e,Wd=(n,t)=>Number.isInteger(n)&&n>=0&&n<t?n:0,Ts=(n,t=0)=>{n=n&&typeof n=="object"?n:{o:["tee","shirt","jacket","stripe"][t%4],c:[3,0,0,0][t%4],h:["short02","short04","short01","short02"][t%4],b:t%2?0:1,s:1};let e=Gd(n.o,Object.keys(yr),"tee");return{o:e,c:Wd(n.c,yr[e].c.length),h:Gd(n.h,Object.keys(gu),"short02"),b:n.b?1:0,s:Wd(n.s,qd.length)}},mu=new Map,Yd=(n,t)=>{let e=mu.get(n);return e||(e=t(),mu.set(n,e),e.catch(()=>mu.delete(n))),e},Xd=n=>Yd("b"+n,async()=>{let t="DecompressionStream"in window,e=`img/man-${n}.bin${t?".gz":""}?v=1`,i=await fetch(e);if(!i.ok)throw 0;let s=await(t?new Response(i.body.pipeThrough(new DecompressionStream("gzip"))):i).arrayBuffer(),r=new Uint32Array(s,0,1)[0],a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r))),o=u=>u+(-u&3),l={},c=4+r;for(let[u,f,p]of a){let h=new De,g=(b,S,P)=>{let E=new Ne(new b(s,c,f*S),S,!0);return c+=f*S*b.BYTES_PER_ELEMENT,E},x=g(Int16Array,3),m=g(Int16Array,3),d=g(Int8Array,3),v=g(Int8Array,3);h.setAttribute("position",x),h.setAttribute("normal",d),h.setAttribute("uv",g(Uint16Array,2)),c=o(c),h.setIndex(new Ne(new Uint16Array(s,c,p),1)),c=o(c+p*2),h.morphAttributes.position=[m],h.morphAttributes.normal=[v],h.boundingSphere=new zn(dl(0,.42,.1),.75),l[u]=h}return l}),zy=n=>Yd("t"+n,()=>new Promise((t,e)=>{let i=new Image;i.onload=()=>{let s=new tn(i);s.colorSpace=Ke,s.anisotropy=4,s.needsUpdate=!0,t(s)},i.onerror=e,i.src=`img/man-${n}.webp?v=1`})),Fy=n=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.fillStyle="#f4efe6",e.fillRect(0,0,128,128),n!==16052198){e.fillStyle="#b3161d";for(let s=0;s<4;s++)for(let r=0;r<4;r++)(r+s)%2&&(e.fillRect(r*32+3,s*32+3,26,26),e.fillRect(r*32-4,s*32+12,40,8),e.fillRect(r*32+12,s*32-4,8,40))}let i=new xr(t);return i.colorSpace=Ke,i.anisotropy=4,i.wrapS=i.wrapT=En,i.repeat.set(17,13),i};async function Oy(n,t){let e=yr[n.o],i=n.o==="thobe",s=[n.b?"beard":"skin","eye","brow",n.o+"-s",...i?[]:[n.o,n.h]],[r,a,...o]=await Promise.all([Xd("head"),Xd(n.o),...s.map(zy)]),l=Object.fromEntries(s.map((d,v)=>[d,o[v]])),c=new nn,u=new nn;u.scale.setScalar(Ny),c.add(u);let f=[],p=(d,v=16777215,b={})=>{let S=new ma({map:d,color:v,roughness:.92,envMapIntensity:1.25,...b});return f.push(S),S},h=(d,v)=>{if(!d)return;let b=new Qt(d,v);b.morphTargetInfluences=[0],u.add(b)},g=p(l[s[0]],qd[n.s],{roughness:.62}),x={alphaTest:.35,side:Qe};if(h(r.skin,g),h(a.arms,g),h(r.eyes,p(l.eye,16777215,{roughness:.25})),h(r.brow,p(l.brow,2365972,{alphaTest:.3})),i){let d=Fy(e.c[n.c]);f.push(d),h(a.top,p(null,15789283,{side:Qe})),h(a.ghutra,p(d,16777215,{side:Qe})),h(a.agal,p(null,855052))}else h(a.top,p(l[n.o],e.c[n.c],{side:Qe})),h(a.legs,p(l[n.o],n.o==="suit"?e.c[n.c]:16777215)),h(r[n.h],p(l[n.h],7234138,{...x,roughness:.7}));h(a.shoes,p(l[n.o+"-s"],16777215,{roughness:.55}));let m=t.clone();return m.visible=!0,m.position.set(-.232,1.475,.374),m.rotation.set(0,0,0),c.add(m),{g:c,body:u,cue:m,free(){f.forEach(d=>d.dispose())}}}function Zd(n,t,e,i,s,r){let a=new Map,o=JSON.stringify,l=(h,g)=>Math.atan2(Math.sin(g-h),Math.cos(g-h)),c=null,u=h=>{h.m&&(n.remove(h.m.g),h.m.free(),h.m=null)},f=(h,g)=>{let x=o(g);h.k!==x&&(h.k=x,Oy(g,e()).then(m=>{if(h.k!==x||!a.has(h.id))return m.free();u(h),h.m=m,m.g.visible=!1,n.add(m.g),r()}).catch(()=>{h.k="",setTimeout(()=>a.get(h.id)===h&&!h.k&&f(h,g),5e3)}))},p=({c:h,ang:g})=>{let x=Math.cos(g),m=Math.sin(g),d=m,v=-x,b=1.28,S=I=>[h.x-x*I+d*.145,h.z-m*I+v*.145];for(;b<1.63;){let[I,D]=S(b-.27);if(Math.abs(I)>i+.2||Math.abs(D)>s+.2)break;b+=.02}let[P,E]=S(b);return{x:P,z:E,r:Math.atan2(x,m)}};return{men:a,person(h,g,x,m,d,v){let b=a.get(h);return b||(b={id:h,x:g,z:x,r:Math.atan2(-g,-x),b:0,k:""},a.set(h,b)),Object.assign(b,{tx:g,tz:x,n:m,face:v}),f(b,d),b},shooter(h,g){c=h&&a.has(h)?{id:h,...g}:null},ready(h){let g=a.get(h);return!g||!g.m||g.b>.85},step(h){let g=!1,x=1-Math.exp(-h*5);for(let m of a.values()){let d=c?.id===m.id?p(c):null,v=d?d.x:m.tx,b=d?d.z:m.tz,S=Math.hypot(v-m.x,b-m.z),P=d&&S<.3?1:0;if(S>.004)if(g=!0,S<.45||m.face!=null){let C=1-Math.exp(-h*8);m.x+=(v-m.x)*C,m.z+=(b-m.z)*C}else{let C=Math.atan2(m.z/(s+.2),m.x/(i+.2)),q=Math.atan2(b/(s+.2),v/(i+.2)),H=Math.hypot(m.x/(i+.2),m.z/(s+.2)),$=Math.hypot(v/(i+.2),b/(s+.2)),tt=l(C,q),J=C+Math.sign(tt)*Math.min(Math.abs(tt),1.9*h),ct=H+(Math.max($,Math.abs(tt)>.5?1.32:1.1)-H)*x;m.x=Math.cos(J)*ct*(i+.2),m.z=Math.sin(J)*ct*(s+.2)}let E=m.face!=null?m.face:P||d&&S<.6?d.r:Math.atan2(-m.x,-m.z),I=l(m.r,E);Math.abs(I)>.002&&(g=!0,m.r+=I*(1-Math.exp(-h*(m.b>.5?14:8))));let D=m.b+Math.max(-h*2.6,Math.min(h*2.6,P-m.b));D!==m.b&&(g=!0,m.b=D);let T=m.m;if(!T)continue;let y=m.b*m.b*(3-2*m.b);for(let C of T.body.children)C.morphTargetInfluences[0]=y;T.cue.visible=m.b<.05,T.g.position.set(m.x,Hd,m.z),T.g.rotation.y=m.r,T.g.visible=Math.hypot(t.position.x-m.x,t.position.z-m.z)>(t.position.y>1.3?.2:.6)&&(t.near<.1||dl(m.x,.9-.32*m.b,m.z).sub(t.position).dot(t.getWorldDirection(dl()))>t.near+.1)}return g},tags(){let h=[];for(let[g,x]of a){if(!x.m?.g.visible||!x.n)continue;let m=Math.sin(x.r),d=Math.cos(x.r),v=dl(x.x+(m*.48+d*-.2)*x.b,Hd+1.9-x.b*.36,x.z+(d*.48+m*.2)*x.b).project(t);v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1&&h.push({id:g,n:x.n,x:(v.x+1)/2,y:(1-v.y)/2})}return h},leave(h){for(let[g,x]of a)(!h||g===h)&&(a.delete(g),u(x));(!h||c?.id===h)&&(c=null)}}}var xu=()=>({value:Array.from({length:16},()=>new de)}),$e={uRf:{value:1},uC:xu(),uY:xu(),uZ:xu(),uB:{value:Array.from({length:16},()=>new de)},uN:{value:16},uLp:{value:[new N,new N,new N]},uLc:{value:new Wt},uAm:{value:new Wt},uSoft:{value:9},uCl:{value:new Wt},uFelt:{value:null},uPk:{value:Array.from({length:6},()=>new N)}},Jd=`
uniform vec4 uB[16];uniform vec3 uLp[3];uniform vec3 uLc,uAm,uCl;uniform float uSoft;uniform vec3 uPk[6];
float ballAO(vec3 p,vec3 n){float a=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05||l2<b.w*b.w*1.03&&dot(n,d)<0.)continue;float l=sqrt(l2);a*=1.-clamp(dot(n,d)/l,0.,1.)*min(1.,b.w*b.w/l2)*.96;}return a;}
// نفس نتيجة ballAO و ballSh للمبات الثلاث، بدورة وحدة. الكور الموجودة أول القائمة
vec4 ballAll(vec3 p,vec3 n){vec3 r0=normalize(uLp[0]-p),r1=normalize(uLp[1]-p),r2=normalize(uLp[2]-p);vec4 o=vec4(1.);for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05)continue;float w2=b.w*b.w;
 if(!(l2<w2*1.03&&dot(n,d)<0.))o.w*=1.-clamp(dot(n,d)/sqrt(l2),0.,1.)*min(1.,w2/l2)*.96;
 if(l2<=.045){vec3 q=-vec3(dot(d,r0),dot(d,r1),dot(d,r2)),h=q*q-(l2-w2),e=-b.w+sqrt(max(vec3(0.),w2-h)),t=-q-sqrt(max(vec3(0.),h));o.xyz*=mix(vec3(1.),smoothstep(vec3(-.12),vec3(1.),1.4*uSoft*e/max(t,vec3(1e-5))+.25),step(vec3(1e-5),t));}}return o;}
float ballSh(vec3 p,vec3 lp){vec3 rd=normalize(lp-p);float s=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 oc=p-b.xyz;float c2=dot(oc,oc);if(c2>.045)continue;float q=dot(oc,rd),c=c2-b.w*b.w,h=q*q-c;float d=-b.w+sqrt(max(0.,b.w*b.w-h)),t=-q-sqrt(max(0.,h));if(t>0.)s*=smoothstep(-.12,1.,1.4*uSoft*d/t+.25);}return s;}
`,By="varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",Kd=()=>new In({uniforms:{...$e},vertexShader:By,fragmentShader:Jd+`
uniform sampler2D uFelt;varying vec3 vW,vN;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float bed=step(vW.y,.0008)*step(.9,n.y);
 vec2 uv=abs(n.y)>.5?vW.xz:(abs(n.x)>abs(n.z)?vW.zy:vW.xy);float dist=distance(cameraPosition,vW);
 // r ارتفاع الشعيرات، وg وb ميلها (مطبوعة وقت التحميل)، فقراءة وحدة تكفي للاثنين
 vec3 t1=texture2D(uFelt,uv*4.6).rgb,t2=texture2D(uFelt,uv.yx*1.7+.31,.8).rgb;float f1=t1.r,f2=t2.r,f3=texture2D(uFelt,uv*.37).r;
 float fib=mix(1.,.35+f1*1.35,clamp(1.5-dist*.42,.3,.95))*(.82+.36*f2)*(.93+.14*f3);
 // الحبيبات الكبيرة تبان من مسافة اللعب، والاثنين يخفون مع البعد عشان ما ترمش
 vec2 gr=(t1.gb-.502)*clamp(1.7-dist*.8,0.,1.)*.85+(t2.bg-.502)*clamp(2.3-dist*.62,0.,1.)*1.0;
 vec3 gn=bed>.5?normalize(n-vec3(gr.x,0.,gr.y)*1.5):n;float nap=1.+dot(gr,normalize(vec2(.8,.55)))*1.9;
 vec3 dif=vec3(0.),sh=vec3(0.);vec4 ba=ballAll(vW,n);
 for(int i=0;i<3;i++){vec3 l=uLp[i]-vW;float d2=dot(l,l);l/=sqrt(d2);float w=max(0.,dot(gn,l));float cone=smoothstep(.28,.75,l.y);float s=i==0?ba.x:i==1?ba.y:ba.z;dif+=uLc*w*cone*s/d2;sh+=uLc*cone*s/d2;}
 float ao=ba.w;
 float dx=L_-abs(vW.x),dz=W_-abs(vW.z);float rail=1.;
 if(bed>.5){float pk=1.;for(int i=0;i<6;i++)pk=min(pk,smoothstep(uPk[i].z-.004,uPk[i].z+.05,distance(vW.xz,uPk[i].xy)));
  float e=min(dx,dz);rail=mix(.3,1.,smoothstep(-.012,.05,e))*mix(.72,1.,smoothstep(0.,.16,e));rail*=mix(.35,1.,pk);
  float r=1.-smoothstep(uPk[0].z,uPk[0].z+.006,0.);} else rail=mix(.35,1.,smoothstep(.0,.034,vW.y));
 float fr=pow(1.-max(0.,dot(n,v)),3.);
 vec3 c=uCl*fib*(dif*rail+uAm*ao*rail)+mix(uCl,vec3(dot(uCl,vec3(.33))),.25)*fr*.95*fib*(sh*rail+uAm*ao);
 c*=mix(.55,1.,ao)*clamp(nap,.62,1.6);
 gl_FragColor=vec4(c,1.);}`.replace(/L_/g,1.12.toFixed(4)).replace(/W_/g,.56.toFixed(4))}),ky=`uniform float uRf;uniform vec4 uC[16],uY[16],uZ[16];
vec4 ballRef(vec3 p,vec3 r,float px,out float ao){ao=1.;float tm=1e5,cv=0.;int id=-1;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float q=dot(d,r);if(q<=0.)continue;float l2=dot(d,d),w2=b.w*b.w,h2=l2-q*q;
 if(l2<.05)ao*=1.-q/sqrt(l2)*min(1.,w2/l2)*.96;if(h2>=w2||q>=tm)continue;tm=q;id=i;cv=smoothstep(0.,clamp(q*px,.0004,b.w*.6),b.w-sqrt(h2));}
 if(id<0)return vec4(0.);vec4 b=uB[id],k=uC[id];vec3 o=p-b.xyz;float q=dot(o,r);vec3 h=p+r*(-q-sqrt(max(0.,q*q-dot(o,o)+b.w*b.w))),n=(h-b.xyz)/b.w;
 float ny=abs(dot(n,uY[id].xyz)),nz=abs(dot(n,uZ[id].xyz)),e=clamp(tm*px/b.w,.02,.5);vec3 wh=vec3(.93,.875,.74),c=k.rgb;if(k.w>.5)c=mix(c,wh,smoothstep(.689-e,.689+e,ny));if(k.w>-.5)c=mix(c,wh,smoothstep(.857-e*.5,.857+e*.5,nz));
 float g=smoothstep(-1.,.35,n.y);vec3 li=uAm*3.,gl=vec3(0.),m=reflect(r,n);for(int i=0;i<3;i++){vec3 l=uLp[i]-h;float d2=dot(l,l);l/=sqrt(d2);li+=uLc*.92*max(0.,dot(n,l))/d2;gl+=uLc*smoothstep(.985,.998,dot(m,l));}
 return vec4(c*(li*mix(.22,1.,g)+uCl*uLc*.16*(1.-g))+gl*1.5,cv);}
`;function jd(n){let t=new _s({map:n,roughness:.16,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1,ior:1.52});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,$e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`+Jd+ky).replace("#include <opaque_fragment>",`
 {vec3 n=normalize(vBn),v=normalize(cameraPosition-vBw),r=reflect(-v,n);float ao=ballAO(vBw,n);float g=smoothstep(-1.,.35,n.y);float gao=mix(.22,1.,g)*mix(.45,1.,ao);
 float up=smoothstep(-.75,.12,r.y);vec3 dfl=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse;
 float cr,nv=max(.08,dot(n,v));vec4 rf=vec4(0.);if(uRf>.5)rf=ballRef(vBw,r,distance(cameraPosition,vBw)*.085/nv,cr);else cr=ballAO(vBw,r);
 vec3 bounce=uCl*diffuseColor.rgb*uLc*.16*(1.-g)*ao;
 outgoingLight=dfl*gao+bounce+(outgoingLight-dfl-0.*n)*mix(.3,1.,up)*mix(.35,1.,cr)*(1.-rf.w)+rf.rgb*rf.w*(.115+.86*pow(1.-nv,5.));}
#include <opaque_fragment>`)},t}function vu(n,t={}){n&&(n.wrapS=n.wrapT=En);let e=new _s({map:n,roughness:.42,clearcoat:.85,clearcoatRoughness:.09,...t});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,$e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`).replace("#include <opaque_fragment>",`{vec3 dd=reflectedLight.directDiffuse,df=dd+reflectedLight.indirectDiffuse,sp=max(vec3(0.),outgoingLight-df);float side=smoothstep(.75,.2,vBn.y);
 df=mix(df,dd+diffuseColor.rgb*vec3(.2,.15,.1),side);sp=mix(sp,vec3(dot(sp,vec3(.33)))*.25,side);sp=sp/(1.+max(sp.r,max(sp.g,sp.b))*1.1);outgoingLight=df+sp;}
#include <opaque_fragment>`),n&&(i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`{float ax=abs(vBw.x)-${1.12.toFixed(3)},az=abs(vBw.z)-${.56.toFixed(3)};bool lng=az>ax;vec2 q=lng?vec2(vBw.x*.62+(vBw.z>0.?.37:0.),(vBw.z+vBw.y*sign(vBw.z)*-1.)*2.4):vec2(vBw.z*.62+(vBw.x>0.?.61:.13),(vBw.x+vBw.y*sign(vBw.x)*-1.)*2.4);vec4 t=texture2D(map,q);diffuseColor*=t;float mt=abs(ax-az);if(vBn.y>.5)diffuseColor.rgb*=mix(.45,1.,smoothstep(0.,.0016,mt));float un=smoothstep(-.02,-.2,vBw.y);diffuseColor.rgb*=1.-.6*un;}`))},e}var Vy="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",pl=class{constructor(t){this.gl=t;let e=(r,a)=>{let o=new $n(4,4,{type:bs,samples:a||0,depthBuffer:!!r,minFilter:mn,magFilter:mn});return r&&(o.depthTexture=new mr(4,4,yi)),o};this.main=e(1,4),this.a=e(),this.b=e(),this.g1=e(),this.g2=e(),this.g3=e(),this.g4=e(),this.cam=new ra(-1,1,1,-1,0,1),this.quad=new Qt(new ii(2,2)),this.sc=new gr,this.sc.add(this.quad),this.quad.frustumCulled=!1;let i=(r,a)=>new In({uniforms:Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{value:l}])),vertexShader:Vy,fragmentShader:"varying vec2 vU;"+a,depthTest:!1,depthWrite:!1}),s="uniform sampler2D tD;uniform float n,f,zf,zr;float vz(vec2 u){float d=texture2D(tD,u).r;return n*f/(f-d*(f-n));}float coc(vec2 u){return clamp((vz(u)-zf)/zr,0.,1.);}";this.down=i({t:null,tD:null,n:0,f:0,zf:0,zr:1},s+"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;gl_FragColor=vec4(min(c,vec3(9.)),coc(vU));}"),this.blur=i({t:null,px:new ut,r:9},"uniform sampler2D t;uniform vec2 px;uniform float r;void main(){vec4 c=texture2D(t,vU);float R=c.a*r;vec3 s=c.rgb;float w=1.;if(R>.4)for(int i=1;i<20;i++){float k=float(i),q=sqrt(k/20.)*R,a=k*2.39996;vec4 e=texture2D(t,vU+vec2(cos(a),sin(a))*q*px);float g=smoothstep(q-1.5,q+.5,e.a*r);s+=e.rgb*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}"),this.bright=i({t:null},"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l)*min(1.,5./max(l,.01)),1.);}"),this.gauss=i({t:null,d:new ut},"uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+d*1.41).rgb+texture2D(t,vU-d*1.41).rgb)*.297;s+=(texture2D(t,vU+d*3.29).rgb+texture2D(t,vU-d*3.29).rgb)*.0945;s+=(texture2D(t,vU+d*5.2).rgb+texture2D(t,vU-d*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}"),this.fin=i({t:null,tB:null,tG:null,tH:null,tD:null,n:0,f:0,zf:0,zr:1,ex:1,tm:0,sat:1},s+`uniform sampler2D t,tB,tG,tH;uniform float ex,tm,sat;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(t,vU).rgb;vec4 b=texture2D(tB,vU);vec2 e=vec2(dFdx(vU.x),dFdy(vU.y))*.9;float k=0.;for(int i=0;i<4;i++){k+=smoothstep(.02,.2,coc(vU+(i==1?vec2(-1.,.4)*e:i==2?vec2(.4,1.)*e:i==0?vec2(-.4,-1.)*e:vec2(1.,-.4)*e)));}c=mix(c,b.rgb,k*.25);c+=texture2D(tG,vU).rgb*.1+texture2D(tH,vU).rgb*.16;
 vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));c=aces(c);c=pow(c,vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`)}size(t,e,i){let s=Math.round(t*i),r=Math.round(e*i);this.w=s,this.h=r,this.main.setSize(s,r);let a=o=>[Math.max(2,s>>o),Math.max(2,r>>o)];this.a.setSize(...a(1)),this.b.setSize(...a(1)),this.g1.setSize(...a(2)),this.g2.setSize(...a(2)),this.g3.setSize(...a(4)),this.g4.setSize(...a(4))}pass(t,e){this.quad.material=t,this.gl.setRenderTarget(e),this.gl.render(this.sc,this.cam)}render(t,e,i,s,r,a){let o=this.gl,l=(h,g)=>{for(let x in g)h.uniforms[x].value=g[x];return h},c={tD:this.main.depthTexture,n:e.near,f:e.far,zf:i,zr:s},u=this.a.height;o.setRenderTarget(this.main),o.render(t,e),this.pass(l(this.down,{t:this.main.texture,...c}),this.a),this.blur.uniforms.px.value.set(1/this.a.width,1/u),this.pass(l(this.blur,{t:this.a.texture,r:u*.0135}),this.b),this.pass(l(this.blur,{t:this.b.texture,r:u*.0045}),this.a);let f=(h,g,x)=>{this.pass(l(this.bright,{t:x}),h)};this.pass(l(this.bright,{t:this.a.texture}),this.g1);let p=(h,g,x)=>{this.gauss.uniforms.d.value.set(x/h.width,0),this.pass(l(this.gauss,{t:h.texture}),g),this.gauss.uniforms.d.value.set(0,x/h.height),this.pass(l(this.gauss,{t:g.texture}),h)};p(this.g1,this.g2,1.4),this.gauss.uniforms.d.value.set(1/this.g3.width,0),this.pass(l(this.gauss,{t:this.g1.texture}),this.g3),p(this.g3,this.g4,1.3),p(this.g3,this.g4,2.2),this.pass(l(this.fin,{t:this.main.texture,tB:this.a.texture,tG:this.g1.texture,tH:this.g3.texture,...c,ex:r,tm:a%10}),null)}};function Qd(n,t,e,i){let s=t.width,r=t.height,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);let l=o.getImageData(0,0,s,r).data,c=new Float32Array(s*r*4),u=Float32Array.from({length:256},(g,x)=>x?Math.pow(2,x/255*16-9):0);for(let g=0;g<r;g++){let x=(.5-(g+.5)/r)*Math.PI,m=Math.sin(x),d=Math.cos(x);for(let v=0;v<s;v++){let b=(g*s+v)*4,S=((r-1-g)*s+v)*4,P=u[l[b]],E=u[l[b+1]],I=u[l[b+2]];if(m<0){let D=((v+.5)/s-.5)*2*Math.PI,T=.147/-m,y=Math.cos(D)*d*T,C=Math.sin(D)*d*T;Math.abs(y)<1.12&&Math.abs(C)<.56&&(P*=e.r*4,E*=e.g*4,I*=e.b*4)}c[S]=P*i[0],c[S+1]=E*i[1],c[S+2]=I*i[2],c[S+3]=1}}let f=new oa(c,s,r,wn,Nn);f.mapping=ta,f.colorSpace=si,f.minFilter=f.magFilter=mn,f.needsUpdate=!0;let p=new pr(n),h=p.fromEquirectangular(f);return p.dispose(),f.dispose(),h}var tp=n=>{let t=n.width,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t,t),r=s.data,a=new Uint8Array(t*t),o=4;for(let l=0;l<t*t;l++)a[l]=r[l*4];for(let l=0,c=0;l<t;l++)for(let u=0;u<t;u++,c++)r[c*4+1]=128+a[l*t+(u+o)%t]-a[c],r[c*4+2]=128+a[(l-o+t)%t*t+u]-a[c];return i.putImageData(s,0,0),e};var ml=.05,Fe=(n,t,e)=>new N(n,t,e),Mr={green:2975785,blue:2382246,wine:8398906,camel:11040314},Es=[16249312,15904e3,737198,13834002,5053324,15882752,27448,7997976,657932],Hy="٠١٢٣٤٥٦٧٨٩",ze=n=>String(n).replace(/\d/g,t=>Hy[t]),wi=n=>"#"+n.toString(16).padStart(6,"0"),vl=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},_l=(n,t=0,e=t)=>{let i=new xr(n);return i.colorSpace=Ke,i.anisotropy=4,t&&(i.wrapS=i.wrapT=En,i.repeat.set(t,e)),i};function ep(n){return _l(vl(1024,512,(t,e,i)=>{if(t.scale(2,2),e/=2,i/=2,n>15){t.fillStyle=wi(Es[8]),t.fillRect(0,0,e,i);return}let s=wi(Es[n>8?n-8:n]);if(t.fillStyle=n>8||!n?wi(Es[0]):s,t.fillRect(0,0,e,i),n>8&&(t.fillStyle=s,t.fillRect(0,66,e,124)),!n){t.fillStyle="#c9302c";for(let[r,a]of[[128,128],[384,128],[0,128],[512,128],[256,128]])t.beginPath(),t.arc(r,a,9,0,7),t.fill();return}for(let r of[128,384])t.fillStyle="#f8f3e6",t.beginPath(),t.arc(r,128,44,0,7),t.fill(),t.fillStyle="#17171b",t.font=`700 ${n>9?52:64}px Marhey, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(ze(n),r,132)}))}var vn=Math.PI,gl={yard:{p:[[-.72,1.16,0],[0,1.16,0],[.72,1.16,0]],c:[1,.87,.7],wb:[.8,.98,1.25],k:1.02,soft:7,am:[.05,.036,.024],ex:1.12,e:1.25},hall:{p:[[-.75,1.24,0],[0,1.24,0],[.75,1.24,0]],c:[.92,.96,1],wb:[1.05,1,.92],k:.95,soft:4.5,am:[.03,.045,.08],ex:1.1,e:1.25}},xl=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),xa=(n,t={})=>{let e=new tn(n);return e.colorSpace=Ke,e.anisotropy=8,e.needsUpdate=!0,Object.assign(e,t)},np=Array.from({length:16},(n,t)=>{let e=new Wt(Es[t>8?t-8:t]);return new de(e.r,e.g,e.b,t?+(t>8):-1)});function ip(n){let t=new Ho({canvas:n,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.toneMapping=ni,t.outputColorSpace=si;let e=new gr,i=new on(46,1,.03,14),s=new pl(t),r=Math.min(1.5,devicePixelRatio||1),a=0,o=0;e.background=new Wt(328450);let l=null,c=null,u=null,f=Kd(),p=gl.yard,h=[2.6,1.8],g=new Map,x={},m={},d=(R,V=16777215)=>{let k=new _s({color:V,...R});return k.envMap=u,k},v=R=>{e.remove(R),R.traverse(V=>V.geometry?.dispose())},b=async R=>x[R]||=await xl("img/"+R+".webp");function S(R){l&&v(l),l=new nn;let V=Si(R.pocket),k=R.place==="hall",O=M=>(l.add(M),M);A.pk=V.pockets,$e.uCl.value.set(Mr[R.cloth]||Mr.green),V.pockets.forEach((M,z)=>$e.uPk.value[z].set(M.x,M.z,M.r));let Z=new gs,w=1.12+.11,_=.56+.125;Z.moveTo(-w,-_),Z.lineTo(w,-_),Z.lineTo(w,_),Z.lineTo(-w,_),Z.closePath();for(let M of V.pockets){let z=new ps;z.absarc(M.x,M.z,M.r,0,vn*2),Z.holes.push(z)}let U=new nl(Z,48);U.rotateX(-vn/2),O(new Qt(U,f));let G=M=>new Cn({color:16777215,transparent:!0,opacity:M,depthWrite:!1}),j=O(new Qt(new ii(.0028,.56*2-.004),G(.16)));j.rotation.x=-vn/2,j.position.set(-1.12/2,6e-4,0);let Y=O(new Qt(new ms(.0075,24),G(.4)));Y.rotation.x=-vn/2,Y.position.set(1.12/2,6e-4,0);let ht=[],ft=Fe(0,0,0),yt=(...M)=>{for(let z=0;z<M.length;z+=3){let[X,W,F]=M.slice(z,z+3),nt=Fe(...W).sub(Fe(...X)).cross(Fe(...F).sub(Fe(...X))),gt=Fe(...X).add(Fe(...W)).add(Fe(...F)).divideScalar(3).sub(ft);nt.dot(gt)<0&&([W,F]=[F,W]),ht.push(...X,...W,...F)}},Yt=[[.017,0],[.004,.024],[8e-4,.029],[0,.0325],[.0012,.036],[.0045,.0385],[.011,.0402]],lt=Yt.length-1;for(let M of V.cush){let z=Math.abs(Math.abs(M[1][1])-.56)<1e-6&&Math.abs(Math.abs(M[2][1])-.56)<1e-6,X=Math.sign(z?M[1][1]:M[1][0]),W=(M[1][0]+M[2][0])/2,F=(M[1][1]+M[2][1])/2,nt=(dt,_t)=>z?[dt[0],Yt[_t][1],dt[1]+X*Yt[_t][0]]:[dt[0]+X*Yt[_t][0],Yt[_t][1],dt[1]],gt=dt=>z?[dt[0],.0435,X*(.56+ml+.004)]:[X*(1.12+ml+.004),.0435,dt[1]];for(let dt=0;dt<3;dt++){ft=dt===1?z?Fe(W,.012,F+X*.03):Fe(W+X*.03,.012,F):Fe(...z?[M[1+(dt>0)][0]*.6+W*.4,.012,X*(.56+.045)]:[X*(1.12+.045),.012,M[1+(dt>0)][1]*.6+F*.4]);for(let _t=0;_t<lt;_t++)yt(nt(M[dt],_t),nt(M[dt+1],_t),nt(M[dt+1],_t+1),nt(M[dt],_t),nt(M[dt+1],_t+1),nt(M[dt],_t+1));yt(nt(M[dt],lt),nt(M[dt+1],lt),gt(M[dt+1]),nt(M[dt],lt),gt(M[dt+1]),gt(M[dt]))}}let Rt=new De;Rt.setAttribute("position",new oe(ht,3)),Rt.computeVertexNormals();{let M=Rt.attributes.normal,z=new Map,X=F=>[0,1,2].map(nt=>Math.round(ht[F*3+nt]*5e4)).join();for(let F=0;F<M.count;F++){let nt=X(F);(z.get(nt)||z.set(nt,[]).get(nt)).push(F)}let W=M.array.slice();for(let F of z.values())for(let nt of F){let gt=0,dt=0,_t=0;for(let Zt of F)W[nt*3]*W[Zt*3]+W[nt*3+1]*W[Zt*3+1]+W[nt*3+2]*W[Zt*3+2]>.55&&(gt+=W[Zt*3],dt+=W[Zt*3+1],_t+=W[Zt*3+2]);let Vt=Math.hypot(gt,dt,_t)||1;M.setXYZ(nt,gt/Vt,dt/Vt,_t/Vt)}}O(new Qt(Rt,f));let Ft=1.12+ml,kt=.56+ml,wt=1.12+.172,jt=.56+.172,Ut=.1,se=new gs;se.moveTo(-wt+Ut,-jt),se.lineTo(wt-Ut,-jt),se.absarc(wt-Ut,-jt+Ut,Ut,-vn/2,0),se.lineTo(wt,jt-Ut),se.absarc(wt-Ut,jt-Ut,Ut,0,vn/2),se.lineTo(-wt+Ut,jt),se.absarc(-wt+Ut,jt-Ut,Ut,vn/2,vn),se.lineTo(-wt,-jt+Ut),se.absarc(-wt+Ut,-jt+Ut,Ut,vn,1.5*vn);let B=V.pockets[5],Mt=V.pockets[3],Q=B.r+.003,rt=Mt.r+.003,Et=B.z-Math.sqrt(Q*Q-(Ft-B.x)**2),At=B.x-Math.sqrt(Q*Q-(kt-B.z)**2),Jt=Math.atan2(Et-B.z,Ft-B.x),Se=Math.atan2(kt-B.z,At-B.x),Ze=Math.sqrt(rt*rt-(kt-Mt.z)**2),ue=Math.atan2(kt-Mt.z,Ze),be=vn,He=new ps;He.moveTo(Ft,-Et),He.lineTo(Ft,Et),He.absarc(B.x,B.z,Q,Jt,Se),He.absarc(0,Mt.z,rt,ue,be-ue),He.absarc(-B.x,B.z,Q,be-Se,be-Jt),He.absarc(-B.x,-B.z,Q,be+Jt,be+Se),He.absarc(0,-Mt.z,rt,be+ue,2*be-ue),He.absarc(B.x,-B.z,Q,2*be-Se,2*be-Jt),He.closePath(),se.holes.push(He);let Ds=k?m.lac||=vu(null,{color:1053466,roughness:.4,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:.6}):m.wood,Us=new el(se,{depth:.186,bevelEnabled:!0,bevelThickness:.011,bevelSize:.01,bevelOffset:-.01,bevelSegments:5,curveSegments:24});Us.rotateX(-be/2),Us.translate(0,-.15,0);let Ii=O(new Qt(Us,Ds));((M,z,X,W,F,nt)=>{let gt=O(new Qt(new Xi(M,z,X),Ds));return gt.position.set(W,F,nt),gt})(wt*2-.14,.1,jt*2-.14,0,-.2,0);for(let M of[-1,1])for(let z of[-1,1])O(new Qt(new ha([[.055,-.8],[.062,-.76],[.045,-.73],[.05,-.6],[.072,-.42],[.07,-.34],[.052,-.31],[.08,-.28],[.085,-.24]].map(W=>new ut(...W)),24),Ds)).position.set(M*(1.12-.12),0,z*(.56-.05));let Dr=new Cn({color:131586,side:Qe}),Xa=d(k?{roughness:.22,metalness:1}:{roughness:.48,clearcoat:.35,clearcoatRoughness:.4,map:m.leather,bumpMap:m.leather,bumpScale:1.6},k?10135224:6962204),Ns=d({roughness:.2,metalness:1},k?13161702:14263361);for(let M of V.pockets){O(new Qt(new tl(M.r+.0015,M.r*.85,.2,36,1,!0),Dr)).position.set(M.x,-.1005,M.z);let X=O(new Qt(new ms(M.r,24),Dr));X.rotation.x=-be/2,X.position.set(M.x,-.14,M.z);let W=M.x?Math.atan2(M.z,M.x)*0+Math.atan2(Math.sign(M.z),Math.sign(M.x)):Math.sign(M.z)*be/2,F=M.x?(Se-Jt)/2+.02:be/2-ue+.04,nt=new il(M.r+.0125,.0135,14,44,F*2);nt.scale(1,1,.95);let gt=O(new Qt(nt,Xa));gt.rotation.set(be/2,0,0),gt.position.set(M.x,.0435,M.z),nt.rotateZ(W-F);for(let dt of[-1,1]){let _t=W+dt*F*.985,Vt=O(new Qt(new pa(.0145,20,14),Ns));Vt.scale.set(1,.95,1),Vt.position.set(M.x+Math.cos(_t)*(M.r+.0125),.0435,M.z+Math.sin(_t)*(M.r+.0125))}}let Ur=new ms(.0068,4);Ur.scale(.72,1,1);let Pi=new qo(Ur,d({roughness:.2,clearcoat:1,clearcoatRoughness:.05},15985366),18),Nr=new ge,qa=new An().setFromEuler(new Rn(-be/2,0,0)),Gl=new An().setFromEuler(new Rn(-be/2,0,be/2)),$a=0,Ya=.0474;for(let M of[-1,1])for(let z of[-.75,-.5,-.25,.25,.5,.75])Pi.setMatrixAt($a++,Nr.compose(Fe(z*1.12,Ya,M*(.56+.112)),qa,Fe(1,1,1)));for(let M of[-1,1])for(let z of[-.5,0,.5])Pi.setMatrixAt($a++,Nr.compose(Fe(M*(1.12+.112),Ya,z*.56),Gl,Fe(1,1,1)));if(O(Pi),k){let M=new Cn({color:new Wt(.35,.72,1.5).multiplyScalar(2.4)}),z=(W,F,nt,gt,dt,_t)=>{O(new Qt(new Xi(W,F,nt),M)).position.set(gt,dt,_t)},X=1.12-V.s-.13;for(let W of[-1,1])for(let F of[-1,1])z(X,.003,.004,F*(V.s+.04+X/2),.0465,W*(.56+.066));for(let W of[-1,1])z(.004,.003,.56*2-.22,W*(1.12+.066),.0465,0)}e.add(l)}let P=async(R,V)=>{let k=`img/${V}-${R}.bin`,O="DecompressionStream"in window,Z=await fetch(O?k+".gz":k);if(!Z.ok)throw 0;let w=await(O?new Response(Z.body.pipeThrough(new DecompressionStream("gzip"))):Z).arrayBuffer(),[_,U]=new Uint32Array(w,0,2),G=new De;G.setAttribute("position",new Ne(new Int16Array(w,8,_*3),3,!0));let j=8+_*6;return R==="glow"?G.setAttribute("color",new Ne(new Uint16Array(w,j,_*3),3,!0)):G.setAttribute("uv",new Ne(new Uint16Array(w,j,_*2),2,!0)),G.setIndex(new Ne(new Uint32Array(w,Math.ceil((j+_*(R==="glow"?6:4))/4)*4,U),1)),G.boundingSphere=new zn(Fe(0,0,0),1.4),G},E={value:0},I=R=>{R.uniforms.uCut=E,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCw;`).replace("#include <project_vertex>",`#include <project_vertex>
vCw=(modelMatrix*vec4(transformed,1.)).xyz;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCw;uniform float uCut;`).replace("#include <map_fragment>",`if(uCut>.5&&vCw.y>.8&&abs(vCw.x)<1.6&&abs(vCw.z)<.75)discard;
#include <map_fragment>`)};async function D(R){let[V,k,O,Z,w,_]=await Promise.all([xl(`img/${R}-pano.webp`),xl(`img/${R}-floor.webp`),xl(`img/${R}-walls.webp`),P("floor",R),P("walls",R),P("glow",R)]);if(A.pl!==R)return;c&&(c.traverse(G=>{G.geometry?.dispose(),G.material?.map?.dispose(),G.material?.dispose()}),e.remove(c)),c=new nn,c.scale.setScalar(4.5),p=gl[R],A.pan=V;for(let[G,j]of[[Z,k],[w,O]]){let Y=new Qt(G,new Cn({map:xa(j,{anisotropy:4}),color:new Wt(2,2,2).multiplyScalar(R==="yard"?1.9:2.1),side:Qe}));Y.material.onBeforeCompile=I,Y.frustumCulled=!1,c.add(Y)}let U=new Qt(_,new Cn({vertexColors:!0,color:new Wt(13,13,13)}));if(U.material.onBeforeCompile=I,U.frustumCulled=!1,c.add(U),R==="hall"){let G=vl(1024,384,(Y,ht,ft)=>{Y.font="700 230px Marhey, sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.direction="rtl",Y.lineJoin="round",Y.fillStyle="#000",Y.fillRect(0,0,ht,ft);for(let[yt,Yt,lt]of[[50,"#123c7a",16],[18,"#4a90ff",11],[0,"#f2f8ff",6]])Y.shadowBlur=yt,Y.shadowColor="#2f7dff",Y.strokeStyle=Yt,Y.lineWidth=lt,Y.strokeText("بلياردو",ht/2,ft/2)}),j=new Cn({map:_l(G),blending:Lo,transparent:!0,depthWrite:!1,color:new Wt(1.7,2,2.6)});for(let Y of[-1,1]){let ht=new Qt(new ii(2.1,.79),j);ht.scale.setScalar(1/4.5),ht.position.set(Y*3.5/4.5,.6/4.5,0),ht.rotation.y=-Y*vn/2,c.add(ht)}}e.add(c)}let T=[0,1,2].map(()=>{let R=new rl(16777215,1,0,2);return e.add(R),R}),y=R=>{p=gl[R.place]||gl.yard,p.p.forEach((k,O)=>$e.uLp.value[O].set(...k)),$e.uLc.value.setRGB(...p.c).multiplyScalar(p.k),$e.uAm.value.setRGB(...p.am),$e.uSoft.value=p.soft,T.forEach((k,O)=>{k.position.set(...p.p[O]),k.color.setRGB(...p.c),k.intensity=p.k*2.9});let V=u;u=Qd(t,A.pan,new Wt(Mr[R.cloth]||Mr.green),p.wb),e.environment=u.texture,e.environmentIntensity=p.e,V?.dispose(),u=u},C=new pa(.028575,56,40),q=R=>{let V=g.get(R);return V||(V=new Qt(C,jd(ep(R))),V.userData.id=R,e.add(V),g.set(R,V)),V};for(let R=0;R<16;R++)q(R).visible=!1;let H=new nn,$=()=>{let R=(O,Z)=>{let w=new ha(O.map(([U,G])=>new ut(U,-G)).reverse(),32),_=new Qt(w,Z);H.add(_)},V=_l(vl(1024,2048,(O,Z,w)=>{O.drawImage(x.wood,0,0,2048,512,0,0,Z,w),O.save(),O.translate(Z/2,w/2),O.rotate(vn/2),O.filter="none",O.drawImage(x.wood,-w/2,-Z/2,w,Z),O.restore(),O.fillStyle="rgba(26,6,2,.35)",O.fillRect(0,0,Z,w);let _=(U,G,j,Y,ht)=>{O.fillStyle=ht,O.beginPath(),O.moveTo(U-Y,G),O.lineTo(U+Y,G),O.lineTo(U,j),O.fill()};for(let U=0;U<4;U++){let G=(U+.5)*Z/4;_(G,0,820,118,"#efe2c4"),_(G,0,770,106,"#0f0b0a"),_(G,0,560,74,"#a3231c"),_(G,0,500,62,"#0f0b0a")}O.fillStyle="#0c0a0a",O.fillRect(0,960,Z,560);for(let U=0;U<2600;U++)O.fillStyle=`rgba(${Math.random()<.5?"235,225,205":"60,50,48"},${Math.random()*.5})`,O.fillRect(Math.random()*Z,960+Math.random()*560,5,2);O.fillStyle="#efe2c4";for(let U of[940,952,1520,1532])O.fillRect(0,U,Z,6);for(let U=0;U<8;U++){let G=(U+.5)*Z/8;O.fillStyle="#efe2c4",O.beginPath(),O.moveTo(G-52,1860),O.lineTo(G+52,1860),O.lineTo(G,1660),O.fill(),O.fillStyle="#a3231c",O.beginPath(),O.moveTo(G-32,1850),O.lineTo(G+32,1850),O.lineTo(G,1722),O.fill()}O.fillStyle="#efe2c4",O.fillRect(0,1870,Z,8),O.fillStyle="#0c0a0a",O.fillRect(0,1930,Z,118)})),k=xa(x.maple,{wrapS:En,wrapT:En,rotation:vn/2});k.repeat.set(1.4,.45),V.anisotropy=8,R([[0,-.0022],[.003,-.002],[.0052,-8e-4],[.0062,.001],[.0063,.008]],d({roughness:1},3112900)),R([[.0063,.008],[.0064,.011]],d({roughness:.8},4860440)),R([[.0064,.011],[.0065,.034]],d({roughness:.28,clearcoat:1,clearcoatRoughness:.1},16051416)),R([[.0065,.034],[.0068,.3],[.0085,.6],[.0104,.78]],d({map:k,roughness:.38,clearcoat:.8,clearcoatRoughness:.12})),R([[.0104,.78],[.0109,.782],[.0109,.8],[.0106,.802]],d({roughness:.18,metalness:1},14462546)),R([[.0106,.802],[.0125,1.1],[.0147,1.42],[.0147,1.43]],d({map:V,roughness:.32,clearcoat:1,clearcoatRoughness:.05})),R([[.0147,1.43],[.0142,1.45],[.01,1.458],[0,1.459]],d({roughness:.9},1118481))};e.add(H),H.visible=!1;let tt=(R,V=16777215)=>new Cn({color:V,transparent:!0,opacity:R,depthWrite:!1}),J=R=>{let V=new Qt(new ii(1,.0042).translate(.5,0,0).rotateX(-Math.PI/2),tt(R));return V.renderOrder=2,e.add(V),V},ct=new Qt(new vs(.028575*.9,.028575,36).rotateX(-Math.PI/2),tt(.85));e.add(ct);let K=J(.75),vt=J(.9),bt=J(.62),Ct=new Qt(new vs(.028575*1.45,.028575*1.7,40).rotateX(-Math.PI/2),tt(.9,9425151));e.add(Ct);let $t=(R,V,k,O,Z)=>{R.visible=Z>.002,R.position.set(V,.0025,k),R.rotation.y=-O,R.scale.x=Math.max(Z,1e-4)},ie=new nn;e.add(ie);let et=new nn,pt=new nn;e.add(et,pt);let Pt=(R,V)=>{let k=R.length,O=new Float32Array(k*6),Z=[];for(let _=0;_<k;_++){let U=R[Math.max(0,_-1)],G=R[_],j=R[Math.min(k-1,_+1)],Y=Math.hypot(G[0]-U[0],G[1]-U[1])||1,ht=Math.hypot(j[0]-G[0],j[1]-G[1])||1,ft=(G[0]-U[0])/Y+(j[0]-G[0])/ht,yt=(G[1]-U[1])/Y+(j[1]-G[1])/ht,Yt=Math.hypot(ft,yt)||1;if(ft*=V/2/Yt,yt*=V/2/Yt,O.set([G[0]-yt,.0022,G[1]+ft,G[0]+yt,.0022,G[1]-ft],_*6),_){let lt=_*2;Z.push(lt-2,lt,lt-1,lt-1,lt,lt+1)}}let w=new De;return w.setAttribute("position",new Ne(O,3)),w.setIndex(Z),w},xt={},Ot=(R,V)=>xt[R+""+V]||=new aa({alphaTest:.5,map:_l(vl(96,96,(k,O)=>{k.fillStyle=V?"#ffc21a":"#0c231c",k.beginPath(),k.arc(O/2,O/2,45,0,7),k.fill(),k.lineWidth=6,k.strokeStyle=V?"#0c231c":"#f6f1e4",k.beginPath(),k.arc(O/2,O/2,40,0,7),k.stroke(),k.fillStyle=V?"#0c231c":"#f6f1e4",k.font="700 54px Marhey, sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText(ze(R),O/2,O/2+4)}))}),Ht=new nn;for(let R=0;R<6;R++){let V=new Qt(new vs(.86,1.08,44).rotateX(-Math.PI/2),tt(.6));V.renderOrder=3,Ht.add(V)}Ht.visible=!1,e.add(Ht);let Bt=new Qt(new ms(1,32).rotateX(-Math.PI/2),tt(.55,2794751));Bt.renderOrder=3,Ht.add(Bt);let he=new vs(.028575*1.4,.028575*1.72,40).rotateX(-Math.PI/2),ot=tt(.95,16761370),mt=async()=>{try{let[R,,V,k]=await Promise.all([b("wood"),b("maple"),b("felt"),b("leather"),document.fonts.load("700 60px Marhey","٨ب").catch(()=>{})]),O={wrapS:En,wrapT:En};m.woodT=xa(R,O),m.wood=vu(m.woodT),m.leather=xa(k,O),m.leather.repeat.set(9,1),$e.uFelt.value=xa(tp(V),{...O,colorSpace:ti,anisotropy:16});for(let[Z,w]of g)w.material.map.dispose(),w.material.map=ep(Z);$()}catch(R){throw A.base=null,R}},A={gl:t,scene:e,cam:i,balls:g,async setup(R){let V=R.place+R.cloth+R.pocket;if(A.k===V)return!0;A.k=V;try{await(A.base||=mt()),A.pl!==R.place&&(A.pl=R.place,A.room=D(R.place)),await A.room}catch(O){throw A.k=A.pl="",O}if(A.k!==V)return!1;y(R),S(R),e.traverse(O=>{O.material?.envMap&&(O.material.envMap=null,O.material.needsUpdate=!0)}),A.ready=!0;let k=[];return e.traverse(O=>{O.visible||(k.push(O),O.visible=!0)}),A.render(),k.forEach(O=>O.visible=!1),!0},set(R){let V=new Set;for(let k of R){V.add(k.id);let O=q(k.id);O.visible=!k.out,O.position.set(k.x,.028575,k.z),k.q&&O.quaternion.set(...k.q)}for(let[k,O]of g)V.has(k)||(O.visible=!1)},frame(R,V){let k=R.frames.length-1,O=Math.min(k,Math.max(0,V*60)),Z=Math.floor(O),w=O-Z,_=R.frames[Z],U=R.frames[Math.min(k,Z+1)],G=new An;R.ids.forEach((j,Y)=>{let ht=Y*ga,ft=q(j);ft.visible=!_[ht+7],ft.visible&&(ft.position.set(_[ht]+(U[ht]-_[ht])*w,.028575+_[ht+1]+(U[ht+1]-_[ht+1])*w,_[ht+2]+(U[ht+2]-_[ht+2])*w),ft.quaternion.set(_[ht+3],_[ht+4],_[ht+5],_[ht+6]).slerp(G.set(U[ht+3],U[ht+4],U[ht+5],U[ht+6]),w))})},cue(R,V,k,O=0,Z=0,w=0,_=0){if(H.visible=!!R,!R)return;let U=Math.max(.03,_),G=Math.cos(k),j=Math.sin(k),Y=.028575+.008+O,ht=-j*Z*.028575,ft=G*Z*.028575;H.position.set(V.x-G*Y*Math.cos(U)+ht,.028575+w*.028575+Y*Math.sin(U),V.z-j*Y*Math.cos(U)+ft),H.quaternion.setFromUnitVectors(Fe(0,1,0),Fe(G*Math.cos(U),-Math.sin(U),j*Math.cos(U)))},aim(R,V,k,O,Z,w,_=9){let U=!!R&&Z!=="none";if(ct.visible=U,K.visible=vt.visible=bt.visible=!1,!U)return;let G=Z==="long"?1:.3;if($t(K,R.x+Math.cos(V)*.028575,R.z+Math.sin(V)*.028575,V,k.d-2*.028575),ct.position.set(k.x,.003,k.z),O){let j=w&&w.o!==null?w.o:Math.atan2(O.z-k.z,O.x-k.x),Y=Math.cos(j-V),ht=Math.sin(V-j)>=0?j+Math.PI/2:j-Math.PI/2,ft=G*Math.max(.15,Y);if(Z==="long"){let yt=Math.cos(j),Yt=Math.sin(j),lt=(Rt,Ft,kt)=>kt?((kt>0?Rt-.028575:-Rt+.028575)-Ft)/kt:9;ft=Math.max(0,Math.min(lt(1.12,O.x,yt),lt(.56,O.z,Yt)))}ft=Math.min(ft,Math.max(0,w?.far??_)),$t(vt,O.x+Math.cos(j)*.028575,O.z+Math.sin(j)*.028575,j,ft),w?$t(bt,k.x,k.z,w.a,w.d>.03?w.d:0):$t(bt,k.x,k.z,ht,.16*Math.abs(Math.sin(V-j)))}},ringColor(R){ct.material.color.set(R?16777215:16747130)},calls(R,V,k=0){if(Ht.visible=!!R,!R)return;Ht.children.forEach((Z,w)=>{if(Z===Bt)return;let _=A.pk[w],U=w===V;Z.position.set(_.x,.062,_.z),Z.scale.setScalar((_.r+.016)*(U?1.12:1)),Z.visible=U||V==null,Z.material.color.set(U?2794751:16183780),Z.material.opacity=U?1:.45+.35*Math.sin(k/260)});let O=A.pk[V];Bt.visible=!!O,O&&(Bt.position.set(O.x,.02,O.z),Bt.scale.setScalar(O.r*.8))},halo(R,V=!0){Ct.visible=!!R,R&&(Ct.position.set(R.x,.003,R.z),Ct.material.color.set(V?9425151:16743018))},trail(R){if(!R){ie.children.forEach(Z=>Z.geometry.dispose()),ie.clear();return}for(;ie.children.length>5;){let Z=ie.children[0];Z.geometry.dispose(),ie.remove(Z)}ie.children.forEach(Z=>Z.material.opacity*=.55);let V=R.ids.indexOf(0)*ga,k=[];for(let Z of R.frames)Z[V+7]||k.push(Z[V],.004,Z[V+2]);let O=new De;O.setAttribute("position",new oe(k,3)),ie.add(new Zo(O,new la({color:12575999,transparent:!0,opacity:.9})))},tryLine(R){if(!R){et.children.forEach(k=>{k.geometry.dispose(),k.material.dispose()}),et.clear();return}if(et.children.length>59){let k=et.children[0];k.geometry.dispose(),k.material.dispose(),et.remove(k)}for(let k of et.children)k.material.opacity=.2;R.length<2&&(R=[R[0],R[0]]);let V=new Qt(Pt(R,.007),new Cn({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,side:Qe}));V.renderOrder=1,V.frustumCulled=!1,V.userData.p=R,et.add(V)},tryGo(R){let V=et.children.at(-1);V&&V.geometry.setDrawRange(0,Math.max(0,Math.floor(R))*6)},tryEnd(R){let V=et.children.at(-1);V&&(V.geometry.setDrawRange(0,1/0),R&&(V.geometry.dispose(),V.geometry=Pt(V.userData.p,.012)),V.material.color.set(R?16761370:16767428),V.material.opacity=R?1:.5,V.renderOrder=R?2:1)},goals(R,V=0){if(pt.clear(),!R)return;let k={},O={};R.rails.forEach(Z=>k[Z]=(k[Z]||0)+1),R.rails.forEach((Z,w)=>{let _=O[Z]=(O[Z]||0)+1,U=new Wo(Ot(w+1,w<V)),G=Z[1]==="+"?1:-1,j=(_-(k[Z]+1)/2)*.62+(Z[0]==="Z"?.28:0);U.position.set(Z[0]==="X"?G*(1.12+.07):j,.085,Z[0]==="Z"?G*(.56+.07):j),U.scale.setScalar(.1),pt.add(U)}),R.target.forEach(([Z,w])=>{let _=new Qt(he,ot);_.position.set(Z,.0026,w),_.renderOrder=2,pt.add(_)})},size(R,V){a=R,o=V,t.setPixelRatio(r),t.setSize(R,V,!1),s.size(R,V,r),i.aspect=R/V,i.fov=R<V?60:42,i.updateProjectionMatrix()},slower(R){let V=R?1:1.2;return r<=V?$e.uRf.value?($e.uRf.value=0,!0):!1:(r=Math.max(V,r-.3),A.size(a,o),!0)},mirror(R){$e.uRf.value=R?1:0},focus(R,V){h[0]+=(R-h[0])*.12,h[1]+=(V-h[1])*.12},render(R=0){E.value=i.near>.1?1:0;let V=0;if(A.ready){for(let k of g.values())if(k.visible){let O=k.quaternion;$e.uB.value[V].set(k.position.x,k.position.y,k.position.z,.028575),$e.uC.value[V].copy(np[k.userData.id]||np[8]),$e.uY.value[V].set(2*(O.x*O.y-O.w*O.z),1-2*(O.x*O.x+O.z*O.z),2*(O.y*O.z+O.w*O.x),0),$e.uZ.value[V++].set(2*(O.x*O.z+O.w*O.y),2*(O.y*O.z-O.w*O.x),1-2*(O.x*O.x+O.y*O.y),0)}}for(;V<16;)$e.uB.value[V++].w=0;s.render(e,i,h[0],h[1],p.ex,R)},pick(R,V){let k=new al;k.setFromCamera(new ut(R,V),i);let O=Fe();return k.ray.intersectPlane(new qn(Fe(0,1,0),-.028575),O)?{x:O.x,z:O.z}:null},fitLight(R){p.p.forEach((V,k)=>{T[k].position.set(...R&&k<2?[k?2.35:1.1,.95,-.1]:V),T[k].intensity=R?1.5:p.k*2.9})},screen(R,V){let k=Fe(R,.028575,V).project(i);return{x:(k.x+1)/2,y:(1-k.y)/2}},view(R,V,k,O){let Z=new ge().lookAt(R,V,k),w=new An().setFromRotationMatrix(Z);O>=1?(i.position.copy(R),i.quaternion.copy(w)):(i.position.lerp(R,O),i.quaternion.slerp(w,O))},V:Fe},It=Zd(e,i,()=>H,1.12,.56,()=>A.dirty?.());return Object.assign(A,{person:It.person,shooter:It.shooter,ready4:It.ready,people:It.step,tags:It.tags,leave:It.leave,men:It.men}),A}var _n=-1.12/2,rp=1.12/2,va=n=>n===8?2:n<8?0:1,sp=["السادة","المخطط"];function _u(n=Math.random){let t=[1,2,3,4,5,6,7],e=[9,10,11,12,13,14,15],i=c=>{for(let u=c.length-1;u>0;u--){let f=Math.floor(n()*(u+1));[c[u],c[f]]=[c[f],c[u]]}return c};i(t),i(e);let s=Array(15);s[4]=8;let r=n()<.5;s[10]=r?t.pop():e.pop(),s[14]=r?e.pop():t.pop();let a=i([...t,...e]);for(let c=0;c<15;c++)s[c]??=a.pop();let o=[ln(0,_n-.1,0)],l=0;for(let c=0;c<5;c++)for(let u=0;u<=c;u++){let f=Math.PI*n(),p=n()*6;o.push({...ln(s[l++],rp+c*(.028575*Math.sqrt(3)+1e-4)+(n()-.5)*1e-4,(u-c/2)*(2*.028575+1e-4)+(n()-.5)*1e-4),q:[Math.sin(f/2)*Math.cos(p),0,Math.sin(f/2)*Math.sin(p),Math.cos(f/2)]})}return o}var As=(n,t,e=0,i=[0,0])=>({cfg:n,teams:t,score:i,team:e,start:e,who:[0,0],grp:null,brk:!0,hand:2,over:null,b:_u(),n:0}),On=n=>n.teams[n.team][n.who[n.team]%n.teams[n.team].length],_a=(n,t=n.team)=>n.grp===null?null:t===0?n.grp:1-n.grp,ya=(n,t)=>{let e=_a(n,t);return e===null?null:n.b.filter(i=>i.id&&!i.out&&va(i.id)===e).length},$i=(n,t)=>{if(!t)return!1;let e=_a(n);return e===null?n.brk||va(t)!==2:ya(n,n.team)?va(t)===e:t===8},Ei=(n,t,e)=>fl(n.b,t,e)&&(n.hand!==2||t<=_n+1e-6),Gy=(n,t,e)=>{let i=n.find(a=>a.id===t);i.out=0,i.q=[0,0,0,1],i.z=0;let s=a=>n.every(o=>o===i||o.out||(o.x-a)**2+o.z**2>=4.02*.028575*.028575),r=e;for(;!s(r)&&r<1.12-.028575;)r+=.002;if(!s(r))for(r=e;!s(r)&&r>-1.12+.028575;)r-=.002;i.x=r},yl=n=>!n.brk&&n.grp!==null&&ya(n,n.team)===0;function Ma(n,t,e){let i=structuredClone(n),s={left:ya(n,n.team),g:_a(n)},r=t.potted.map(p=>p.id),a=[];i.n++,i.b=t.balls.map(p=>({...p})),i.hand=0;let o=r.includes(0),l=r.includes(8),c=r.filter(p=>p&&p!==8),u="";o?u="طاحت البيضا":t.first===null?u="البيضا ما لمست أي كورة":$i(n,t.first)||(u=s.g===null?"ضرب السودا أول":s.left?`ضرب كورة مو من ${sp[s.g]}`:"لازم يضرب السودا أول");let f=!1;if(n.brk)i.brk=!1,l&&(Gy(i.b,8,rp),a.push("السودا طاحت بالكسرة ورجعت مكانها")),f=!u&&r.length>0,u&&(i.hand=2);else{if(l){let p=s.g!==null&&s.left===0,h=t.potted.find(x=>x.id===8).p===e,g=!u&&p&&h;return i.over=g?n.team:1-n.team,i.why=g?"نزّل السودا بالجيب اللي اختاره":p?u?`السودا طاحت مع فاول: ${u}`:"السودا طاحت بجيب غير اللي اختاره":"السودا طاحت قبل وقتها",i.score[i.over]++,i.foul="",{S:i,foul:"",msg:a,pot:r}}if(!u&&s.g===null&&c.length){let p=va(c[0]);i.grp=n.team===0?p:1-p,a.push(`${sp[p]} له`),f=!0,i.set=!0}else!u&&s.g!==null&&(f=c.some(p=>va(p)===s.g));u&&(i.hand=1)}if(o){let p=i.b.find(h=>h.id===0);p.out=0,p.q=[0,0,0,1],Wy(i)}return f||(i.who[n.team]++,i.team=1-n.team),i.foul=u,{S:i,foul:u,msg:a,pot:r,keep:f}}function Wy(n){let t=n.b.find(e=>e.id===0);for(let e=_n-.1;e>-1.12+.028575;e-=.03)for(let i of[0,.1,-.1,.25,-.25])if(Ei(n,e,i)){t.x=e,t.z=i;return}}var yu=n=>{let t=structuredClone(n);return t.n++,t.who[n.team]++,t.team=1-n.team,t.hand=n.brk?2:1,t.foul="خلص وقته",t};var Mu={easy:.036,mid:.0095,hard:.0022},Xy={easy:8,mid:22,hard:60},ap=(n,t,e,i,s,r)=>{let a=i-t,o=s-e,l=a*a+o*o;return n.every(c=>{if(c.out||r.includes(c.id))return!0;let u=Math.max(0,Math.min(1,((c.x-t)*a+(c.z-e)*o)/l));return Math.hypot(c.x-t-u*a,c.z-e-u*o)>2*.028575*.99})},bu=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());function Ml(n,t,e){let i=Si(n.cfg.pocket),s=[];for(let r of n.b)if(!(r.out||!$i(n,r.id)))for(let a of i.pockets){let o=a.mx-r.x,l=a.mz-r.z,c=Math.hypot(o,l)||1e-6,u=r.x-o/c*2*.028575,f=r.z-l/c*2*.028575;if(Math.abs(u)>1.12-.028575||Math.abs(f)>.56-.028575)continue;let p=u-t,h=f-e,g=Math.hypot(p,h)||1e-6,x=Math.acos(Math.max(-1,Math.min(1,(p*o+h*l)/(g*c))));if(x>1.25)continue;let m=a.x===0?Math.abs(l)/c:1;m<.55||!ap(n.b,r.x,r.z,a.mx,a.mz,[r.id,0])||!ap(n.b,t,e,u,f,[r.id,0])||s.push({ang:Math.atan2(h,p),id:r.id,k:i.pockets.indexOf(a),px:o,pz:l,pd:c,cd:g,cut:x,ease:Math.cos(x)*m/((.35+c)*(.45+g))})}return s.sort((r,a)=>a.ease-r.ease)}var qy=(n,t,e,i,s)=>{let r=Math.atan2(e.pz,e.px),a=e.ang;for(let o=0;o<2;o++){let l=ws([ln(0,n.x,n.z),ln(1,t.x,t.z)],{s:Ss(a,i,0,s)},"normal",{fast:1,stop:1,max:3});if(l.dir===null||l.dir===void 0)return e.ang;r-=Math.atan2(Math.sin(l.dir-Math.atan2(e.pz,e.px)),Math.cos(l.dir-Math.atan2(e.pz,e.px))),a=Math.atan2(t.z-Math.sin(r)*2*.028575-n.z,t.x-Math.cos(r)*2*.028575-n.x)}return a},$y=n=>Math.min(5.5,1.05+1.15*Math.sqrt(n.cd*.5+n.pd)/Math.max(.35,Math.cos(n.cut)));async function Su(n,t){let e=()=>new Promise(x=>setTimeout(x,0)),i=n.b.find(x=>x.id===0),s=null;if(n.brk){let x=(Math.random()-.5)*.3;Ei(n,_n-.06,x)&&(s={x:_n-.06,z:x});let m=s||i,d=n.b.filter(v=>v.id).reduce((v,b)=>b.x<v.x?b:v);return{place:s,shot:{ang:Math.atan2(d.z-m.z,d.x-m.x)+bu()*Mu[t]*.3,v:t==="easy"?7.4:10+Math.random()*.9,a:0,b:0,el:0}}}if(n.hand){let x=-1,m=Si(n.cfg.pocket);for(let d of n.b)if(!d.out&&$i(n,d.id))for(let v of m.pockets)for(let b of[.2,.32,.5])for(let S of[0,.3,-.3]){let P=Math.atan2(v.mz-d.z,v.mx-d.x)+S,E=d.x-Math.cos(P)*b,I=d.z-Math.sin(P)*b;if(!Ei(n,E,I))continue;let D=Ml(n,E,I)[0];D&&D.ease>x&&(x=D.ease,s={x:E,z:I})}s&&(n=structuredClone(n),Object.assign(n.b.find(d=>d.id===0),s))}let r=n.b.find(x=>x.id===0),a=Ml(n,r.x,r.z).slice(0,t==="hard"?9:t==="mid"?5:3),o=n.b.map(({id:x,x:m,z:d,out:v})=>({id:x,x:m,z:d,out:v})),l=()=>{let x=n.b.find(d=>d.id===8),m=Si(n.cfg.pocket).pockets;return m.reduce((d,v,b)=>Math.hypot(v.x-x.x,v.z-x.z)<Math.hypot(m[d].x-x.x,m[d].z-x.z)?b:d,0)},c=null,u=0,f=yl(n),p=async(x,m)=>{let d=ws(o,x,n.cfg.pocket,{fast:1,max:16});f&&x.k==null&&(x.k=d.potted.find(S=>S.id===8)?.p??l());let v=Ma({...n,hand:0},d,x.k),b=0;if(v.S.over!==null)b=v.S.over===n.team?1e3:-1e3;else if(v.foul)b=-60;else if(v.keep){let S=v.S.b.find(E=>E.id===0),P=Ml(v.S,S.x,S.z)[0];b=60+m*14+(P?Math.min(3,P.ease)*(t==="hard"?16:5):-10)}else{let S=v.S.b.find(E=>E.id===0),P=Ml(v.S,S.x,S.z)[0];b=P?-Math.min(3,P.ease)*8:8}(!c||b>c.v)&&(c={v:b,shot:x}),++u%2===0&&await e()},h=Xy[t];for(let x of a)for(let m of[1,1.35,.85])for(let d of t==="easy"?[0]:[0,.35,-.35])if(u<h){let v=$y(x)*m;await p({ang:qy(r,n.b.find(b=>b.id===x.id),x,v,d),v,a:0,b:d,el:0,k:x.k},x.ease)}if(!c||c.v<0){u=0;let x=n.b.filter(m=>!m.out&&$i(n,m.id));for(let m of x)await p({ang:Math.atan2(m.z-r.z,m.x-r.x)+(Math.random()-.5)*.04,v:1.8,a:0,b:0,el:0},0);for(let m=0;m<70&&(c.v<0||m<12);m++)await p({ang:Math.random()*6.2832,v:1.6+Math.random()*2,a:0,b:0,el:0},0)}let g={...c.shot};return g.ang+=bu()*Mu[t],g.v*=1+bu()*Mu[t]*3,{place:s,shot:g}}var lp=[3,1],cp=20,br=(n,t,e,i,s)=>Array.from({length:s},(r,a)=>[n+(e-n)*a/(s-1),t+(i-t)*a/(s-1)]),yn=[{id:"one",name:"جدار واحد",lv:"سهل",goal:"اضرب الجدار، وبعده نزّل الحمرا.",tip:"اضرب وسط البيضا، واسحب لين يطلع لك قوية. صوّب على الجدار بعد جيب الوسط بشوي.",cue:[-.5,.1],target:[[1.05,.49]],block:br(.3,.2,.3,.46,5),rails:["Z-"],solution:{ang:5.48475,v:5.1071,a:0,b:0,el:0}},{id:"two",name:"ثنتين بضربة",lv:"سهل",goal:"نزّل الحمرا والصفرا بضربة وحدة، بدون جدران.",tip:"اضرب الحمرا هادية، والبيضا فوق الوسط عشان تكمل للصفرا.",cue:[-.55,.12],target:[[0,.515],[1.045,.485]],block:[],rails:[],solution:{ang:.58423,v:2.3687,a:.0543,b:.2656,el:0}},{id:"tour",name:"لفة الطاولة",lv:"وسط",goal:"لف على ثلاث جدران بالترتيب، ونزّل الحمرا.",tip:"اضرب البيضا يمين وفوق الوسط شوي، وصوّب على الجدار بعد نص الطاولة.",cue:[-.55,.05],target:[[-1.05,-.49]],block:[...br(-.24,.22,-.24,.48,5),[.25,0]],rails:["Z-","X+","Z+"],solution:{ang:5.58188,v:4.4837,a:.2425,b:.134,el:0}},{id:"zig",name:"رايح جاي",lv:"وسط",goal:"ثلاث جدران بالترتيب، ومن بين الصفين، ونزّل الحمرا.",tip:"اضرب البيضا تحت الوسط شوي، وقوية. صوّب على الجدار قبل جيب الوسط.",cue:[-.85,.2],target:[[1.05,.49]],block:[...br(-.1,.2,-.1,.5,6),...br(.72,.12,.72,.5,7)],rails:["Z-","Z+","Z-"],solution:{ang:5.335,v:6.2523,a:-.0776,b:-.2083,el:0}},{id:"curl",name:"من ورا الساتر",lv:"صعب",goal:"لف حول السودا ونزّل الحمرا، بدون جدران.",tip:"ارفع العصا فوق ٦٠ درجة، واضرب البيضا يمين، وصوّب يسار الساتر.",cue:[-.45,-.05],target:[[1.045,.485]],block:br(-.06,.02,-.14,.24,4),rails:[],solution:{ang:6.1795,v:3.6634,a:.2858,b:-.0769,el:62/57.3}},{id:"wall",name:"ورا السور",lv:"صعب جدًا",goal:"اضرب الجدار، ولف من طرف السور، ونزّل الحمرا.",tip:"ارفع العصا قريب من ٧٥ درجة، واضرب أعلى البيضا، وقوية.",cue:[-.55,-.2],target:[[1.045,-.485]],block:br(.35,-.27,.35,.45,13),rails:["Z+"],solution:{ang:1.15601,v:6.9112,a:.1003,b:.487,el:74/57.3}}],wu=n=>[ln(0,...n.cue),...n.target.map((t,e)=>ln(lp[e],...t)),...n.block.map((t,e)=>ln(cp+e,...t))],hp=(n,t=99)=>{let e=[];for(let i of n.ev){if(i.t>t||i.k==="ball"&&(i.a===0||i.b===0))break;i.k==="rail"&&i.id===0&&i.w!==e.at(-1)&&e.push(i.w)}return e},Tu=(n,t,e)=>{let i=hp(t,e),s=0;for(;s<n.rails.length&&i[s]===n.rails[s];)s++;return i.length>s?-1:s},op=n=>n===1?"جدار واحد":n===2?"جدارين":`${n} جدران`;function up(n,t){let e=n.rails.length,i=Tu(n,t),s=t.potted.map(a=>a.id);if(t.first>=cp)return"لمست كورة سودا.";if(i<0)return e?hp(t).length>e?"ضربت جدار زيادة قبل الهدف.":"الجدران مو بالترتيب.":"لمست جدار قبل الهدف.";if(t.first==null)return i<e?`وقفت البيضا بعد ${i?op(i):"الضربة"}.`:"الجدران صح، بس ما لمست الهدف.";if(i<e)return i?`ضربت ${op(i)} بس من ${e}.`:"لازم تمر على الجدار أول.";if(s.includes(0))return"طاحت البيضا.";let r=n.target.filter((a,o)=>!s.includes(lp[o])).length;return r?n.target.length>1&&r===1?"طاحت وحدة، وباقي الثانية.":"لمست الهدف وما طاح.":""}var Be=null,bl=null,Bn={off:!1},Rs=()=>{try{if(Be||=new(window.AudioContext||window.webkitAudioContext),Be.state!=="running"&&Be.resume(),!bl){bl=Be.createBuffer(1,Be.sampleRate*.4,Be.sampleRate);let n=bl.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{Be=null}},ba=(n,t,e,i,s="bandpass")=>{let r=Be.createBufferSource(),a=Be.createBiquadFilter(),o=Be.createGain(),l=Be.currentTime;r.buffer=bl,a.type=s,a.frequency.value=n,a.Q.value=t,o.gain.setValueAtTime(i,l),o.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(a).connect(o).connect(Be.destination),r.start(l,Math.random()*.1,e+.02)},Sr=(n,t,e,i=n)=>{let s=Be.createOscillator(),r=Be.createGain(),a=Be.currentTime;s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(i,a+t),r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(1e-4,a+t),s.connect(r).connect(Be.destination),s.start(a),s.stop(a+t+.02)},fp=0,dp=0;function kn(n,t=1){if(Bn.off||!Be||Be.state!=="running")return;let e=Be.currentTime;if(e-fp>.02&&(fp=e,dp=0),!(++dp>4))if(n==="ball"){let i=Math.min(1,t/4)**.7;ba(2600+900*i,3,.035,.9*i),Sr(1900,.03,.22*i,1500)}else if(n==="rail"){let i=Math.min(1,t/5);ba(260,.8,.11,.9*i,"lowpass")}else if(n==="pot")ba(420,1,.2,.7),Sr(150,.16,.35,70),setTimeout(()=>Be&&!Bn.off&&ba(900,2,.06,.3),170);else if(n==="cue"){let i=.25+Math.min(1,t/7)*.7;ba(1300,1.5,.045,i),Sr(320,.05,.3*i,180)}else n==="turn"?Sr(520,.09,.09):n==="tick"?Sr(880,.05,.08):n==="win"&&[523,659,784].forEach((i,s)=>setTimeout(()=>Be&&!Bn.off&&Sr(i,.3,.12),s*130))}var mp=new URLSearchParams(location.search),Sl=["localhost","127.0.0.1"].includes(location.hostname)?mp.get("ps"):null,gp="bilyardo-ksa-",xp=()=>{if(!Sl)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[n,t]=Sl.split(":");return{host:n,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},pp=null,vp=()=>pp||=new Promise((n,t)=>{if(window.Peer)return n();let e=document.createElement("script");e.src="vendor/peerjs.min.js",e.onload=n,e.onerror=()=>{pp=null,t()},document.head.append(e)}),Eu=n=>location.origin+location.pathname+"?r="+n+(Sl?"&ps="+Sl:""),Sa=(mp.get("r")||"").replace(/\D/g,"").slice(0,5),wl=n=>{let t=3735928559,e=1103547991;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function _p({room:n,onHi:t,onMsg:e,onDrop:i,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||vp().then(()=>{o||(a=new window.Peer(gp+n,xp()),a.on("open",()=>s("")),a.on("connection",f=>{r.set(f,{id:null,at:Date.now()});let p=()=>{let h=r.get(f);r.delete(f),h?.id&&![...r.values()].some(g=>g.id===h.id)&&i(h.id)};f.on("data",h=>{let g=r.get(f);if(!(!g||!h||typeof h!="object")&&(g.at=Date.now(),h.t!=="p"))if(h.t==="hi"){let x=String(h.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(x))return;let m=wl(x);h.id=m;let d=t(m,h);if(d){f.send({t:"no",m:d});return}for(let[v,b]of[...r])v!==f&&b.id===m&&r.delete(v);g.id=m,e(m,h)}else if(h.t==="bye"){let x=g.id;g.id=null,x&&i(x,1)}else g.id&&e(g.id,h)}),f.on("close",p),f.on("error",p)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",f=>{if(f.type==="unavailable-id"){s("نجهز الغرفة…");try{a.destroy()}catch{}setTimeout(l,3e3)}else f.type!=="peer-unavailable"&&s("النت ضعيف، نحاول نرجع…")}))}).catch(()=>{s("النت ضعيف، نحاول نرجع…"),setTimeout(l,3e3)})};l();let c=(f,p)=>{try{f.open&&f.send(p)}catch{}},u=setInterval(()=>{for(let[f,p]of[...r])if(Date.now()-p.at>15e3){r.delete(f);try{f.close()}catch{}p.id&&![...r.values()].some(h=>h.id===p.id)&&i(p.id)}else c(f,{t:"p"})},4e3);return{to:(f,p)=>{for(let[h,g]of r)g.id===f&&c(h,p)},all:(f,p)=>{for(let[h,g]of r)g.id&&g.id!==p&&c(h,f)},close(){for(let f of r.keys())c(f,{t:"end"});o=!0,clearInterval(u),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function yp({room:n,hello:t,onMsg:e,onNet:i,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,u=0,f=(d=2500)=>{if(!c){if(l){if(d)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let v=a;a=null;try{v&&v.close()}catch{}if(u||!d)try{r&&r.destroy()}catch{}g()},d)}},p=()=>{u++,o=Date.now(),i(u>1?"لقينا الغرفة، بس ما وصلنا لها. تأكدوا إن الغرفة مفتوحة عند صاحبها، وادخلوا كلكم على نفس الواي فاي. نحاول لحالنا…":"الاتصال بطيء، نحاول مرة ثانية…"),f()},h=d=>{if(!c){c=!0,clearInterval(x);try{r.destroy()}catch{}s(d)}},g=()=>{c||vp().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(xp()),r.on("error",v=>{i(v.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز وإنها مفتوحة.":"النت ضعيف، نحاول مرة ثانية…"),f()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let d=()=>{let v=r.connect(gp+n,{reliable:!0,serialization:"json"});if(!v)return f();a=v,o=Date.now(),v.on("open",()=>{v.was=1,u=0,o=Date.now(),i(""),v.send({t:"hi",...t()})}),v.on("data",b=>{if(o=Date.now(),!(!b||b.t==="p")){if(b.t==="no")return h(b.m);if(b.t==="end")return h("صاحب الغرفة قفلها.");e(b)}}),v.on("close",()=>{a===v&&!c&&!l&&(v.was&&i("انقطع الاتصال، نرجع نتصل…"),f())}),v.on("error",()=>{a===v&&!c&&!l&&!v.was&&p()})};r.open?d():r.once("open",d)}).catch(()=>{i("النت ضعيف، نحاول مرة ثانية…"),f()})},x=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return p();o&&Date.now()-o>14e3&&(o=Date.now(),i("انقطع الاتصال، نرجع نتصل…"),f())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&f(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),i("ندخلك الغرفة…"),g(),{send:d=>{try{if(a?.open)return a.send(d),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>h(""),200)}}}var Ve=n=>document.getElementById(n),Yi=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),pe={get(n,t){try{return JSON.parse(localStorage.getItem("bl-"+n))??t}catch{return t}},set(n,t){try{t==null?localStorage.removeItem("bl-"+n):localStorage.setItem("bl-"+n,JSON.stringify(t))}catch{}}},Zy=n=>String(n).replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)),ce=(n,t,e)=>Math.min(e,Math.max(t,n)),Hu=n=>structuredClone(n),sn=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,ye={x:sn('<path d="M6 6l12 12M18 6L6 18"/>'),menu:sn('<path d="M5 7h14M5 12h14M5 17h9"/>'),back:sn('<path d="M9 5l7 7-7 7"/>'),top:sn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10" opacity=".5"/>'),eye:sn('<path d="M3 17L21 7M3 17l3-5M21 7l-6 0"/>'),rep:sn('<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>'),play:sn('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),stop:sn('<path d="M8 5v14M16 5v14"/>'),hand:sn('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),down:sn('<path d="M12 5v13M6 13l6 6 6-6"/>'),on:sn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'),off:sn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),cpu:sn('<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 11v2M14 11v2M12 3v3M3 12h3M18 12h3"/>'),two:sn('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19q1-5 5-5t5 5M13 15q6-3 8 4"/>'),key:sn('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>'),free:sn('<path d="M4 20L17 7M17 7l3-3M14 4l6 6"/>')};ye.star=sn('<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z"/>');var Du=()=>pe.get("tr",{}),Jy={place:"yard",cloth:"green",pocket:"normal",aim:"short",clock:0,race:1},ke={...Jy,...pe.get("cfg",{})},Ia=pe.get("level","mid"),Rr=pe.get("cnt",2),ai=pe.get("names",[]),Pa=pe.get("me",""),Ai=[0,1,2,3].map(n=>Ts(pe.get("looks",[])[n],n)),Cr=0,Gu=0;Pa||(Pa="p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(36)).join("").slice(0,18).padEnd(12,"0"),pe.set("me",Pa));var ts=wl(Pa);Bn.off=!!pe.get("mute",0);var Is=pe.get("mir",1),Ky={place:{yard:"المجلس",hall:"الصالة"},cloth:{green:"أخضر",blue:"أزرق",wine:"عنابي",camel:"وبري"},pocket:{wide:"واسعة",normal:"عادية",tight:"ضيقة"},aim:{long:"طويل",short:"قصير",none:"بدون"},clock:{0:"مفتوح",30:"٣٠ ثانية",45:"٤٥ ثانية",60:"٦٠ ثانية"},race:{1:"شوط واحد",2:"شوطين",3:"٣ أشواط",5:"٥ أشواط"},level:{easy:"سهل",mid:"وسط",hard:"صعب"},cnt:{2:"اثنين",4:"أربعة، فريقين"}},Uu={cue:"خلف العصا",full:"الطاولة كاملة",top:"من فوق"},st=ip(Ve("cv"));st.dirty=()=>{Nl=performance.now()};st.mirror(Is);var L=null,at="menu",it={ang:0,a:0,b:0,el:0,p:0,k:null},Ye=!1,Ji=pe.get("tilt2",0),Pn=innerWidth<innerHeight?0:-Math.PI/2,We=!1,Da=!1,ji=pe.get("pv","cue"),Tt={on:!1,x:0,h:.85,z:0,y:0,p:0},Ua=0,wa=0,Ln=innerHeight;var re=null,Xt=null,Nl=0,jy=!1,Ir=0,Dt=null,li=null,Zn=null,zl="",cn={a:.6,p:.5,d:2.4},Lt=null,Oe=!1,Qy=!0,Ae=null,Qi=0,Mp=pe.get("tip",0),ae=()=>{Nl=performance.now()},bp=()=>L.S,Re=()=>L.S.b.find(n=>n.id===0),Me=()=>!!L&&(L.mode==="free"||L.mode==="local"||L.mode==="ai"&&bp().team===0||L.mode==="net"&&On(bp())?.id===ts),Vl=(n=it.ang)=>Math.max(it.el,pu(L.S.b,Re(),n,it.a,it.b)),Ci=()=>!!L&&L.mode!=="free"&&L.S.over===null&&yl(L.S),Cl=n=>L.S.teams[n].map(t=>t.n).join(" و"),Sp=0,Ce=(n,t=0,e=0)=>{let i=Ve("toast");if(!n){i.className="";return}i.textContent=n,i.className="on"+(t?" foul":""),clearTimeout(Sp),Sp=setTimeout(()=>i.className="",e||2200+n.length*35)},Np=()=>{!L||L.mode==="free"||L.mode==="net"&&!Dt||pe.set("save",L.S.over!==null&&Wu()?null:{t:Date.now(),mode:L.mode,S:{...L.S},level:L.level,room:Dt?.room,pl:Dt?.pl})},Wu=()=>L&&L.S.over!==null&&Math.max(...L.S.score)>=L.S.cfg.race,Jn=(n,t,e=Ky[n])=>`<div class="seg" role="group" style="--n:${Object.keys(e).length}">${Object.keys(e).map(i=>`<button data-a="opt" data-k="${n}" data-v="${i}" aria-pressed="${String(t)===i}">${n==="cloth"?`<i class="sw" style="--k:${wi(Mr[i])}"></i>`:""}${e[i]}</button>`).join("")}</div>`,wr=(n,t="menu")=>`<div class="top"><button class="sq" data-a="${t}" aria-label="رجوع">${ye.back}</button><h2>${n}</h2></div>`,tM=(n,t)=>({stripe:{16777215:5909040,16758944:7023132,10469631:2894408},jacket:{16777215:4608063,16767400:6048300,10335456:3096402},suit:{16777215:2829360,9414360:1845056,14201994:3812384}})[n]?.[t]??t,Ta=(n,t,e,i,s,r)=>`<li><button data-a="${n}"><span class="ico${e?" s":""}" style="--k:${t}"><i>${i}</i></span><span><b>${s}</b><small>${r}</small></span></button></li>`,Tr=(n,t,e)=>`<input type="text" data-n="${n}" maxlength="16" autocomplete="off" aria-label="${t}" placeholder="${t}" value="${Yi(e||"")}">`,wp=()=>`<h3>المكان</h3>${Jn("place",ke.place)}<h3>لون القماش</h3>${Jn("cloth",ke.cloth)}<h3>الجيوب</h3>${Jn("pocket",ke.pocket)}<h3>خط التصويب</h3>${Jn("aim",ke.aim)}`,Au=()=>`<h3>وقت الضربة</h3>${Jn("clock",ke.clock)}<h3>الفوز بـ</h3>${Jn("race",ke.race)}`,Tp=n=>n===1?"من أول محاولة":n===2?"من محاولتين":n<11?`من ${ze(n)} محاولات`:`من ${ze(n)} محاولة`,qt="menu",Ru=null,Tl=["",""],eM=n=>Tl[0]===n?Tl[1]:(Ru||=new Promise((t,e)=>{let i=document.createElement("script");i.src="vendor/qrcode.js",i.onload=t,i.onerror=e,document.head.append(i)}),Ru.then(()=>{if(Tl[0]===n)return;let t=window.qrcode(0,"M");t.addData(Eu(n)),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);Tl=[n,`<div class="qr"><svg viewBox="-2 -2 ${e+4} ${e+4}" role="img" aria-label="باركود الغرفة"><path d="${i}"/></svg></div><p class="wait qrt">خويك يصوّر الباركود ويدخل</p>`],qt==="lobby"&&le()}).catch(()=>{Ru=null}),""),nM=()=>{let n=ji==="top"?{x:innerWidth<innerHeight?1:0,z:-.001}:{x:Math.cos(it.ang),z:Math.sin(it.ang)},t=Math.abs(n.x)>=Math.abs(n.z)?n.x>0?0:2:n.z>0?1:3,e=(o,l)=>[[l,-o],[-o,-l],[-l,o],[o,l]][t],i=t%2===0,s=i?.56:1.12,r=i?1.12:.56,a=Si(L.S.cfg.pocket).pockets;return`<div class="plan" style="aspect-ratio:${(s+.16)/(r+.16)};--w:${i?"min(210px,56vw,34dvh)":"100%"}">${L.S.b.filter(o=>!o.out).map(o=>{let[l,c]=e(o.x,o.z);return`<i class="${o.id>8?"s":""}" style="left:${50+l/(s+.16)*50}%;top:${50+c/(r+.16)*50}%;--k:${wi(Es[o.id>8?o.id-8:o.id])};width:${.028575/(s+.16)*130}%"></i>`}).join("")}${a.map((o,l)=>{let[c,u]=e(Math.sign(o.x)*1.12,Math.sign(o.z)*.56);return`<button data-a="pick" data-v="${l}" aria-pressed="${it.k===l}" aria-label="جيب ${ze(l+1)}" style="left:${50+c/(s+.16)*50}%;top:${50+u/(r+.16)*50}%"></button>`}).join("")}</div>`},iM={menu:()=>{let n=pe.get("save",null);return`<div class="menu"><h1>بلياردو</h1>${n&&n.S&&Date.now()-n.t<24*36e5?`<button class="pri wide" data-a="resume">كمّل لعبتك${n.S.cfg.race>1?`، ${ze(n.S.score.join(" - "))}`:""}</button>`:""}<ul class="modes">${Ta("ai","#e9b01e",0,ye.cpu,"ضد الكمبيوتر","سهل أو وسط أو صعب")}${Ta("local","#1f4fa8",1,ye.two,"مع الربع","اثنين أو أربعة، كل واحد بدوره")}${Ta("room","#c9302c",0,ye.key,"غرفة برمز","يدخلون عليك من أي مكان")}${Ta("free","#1c7a48",1,ye.free,"تمرين حر","رتّب الكور وعيد الضربة لين تضبط")}${Ta("tricks","#e0660f",0,ye.star,"تحديات",`ضبطت ${ze(Object.keys(Du()).length)} من ${ze(yn.length)}`)}</ul><div class="foot"><button data-a="wear">لبسك</button><button data-a="look">الطاولة</button><button class="sq" style="flex:none" data-a="mute" aria-label="الصوت" aria-pressed="${!Bn.off}">${Bn.off?ye.off:ye.on}</button></div></div>`},wear:()=>{let n=Ai[Cr],t=yr[n.o],e=(i,s,r,a)=>`<div class="pal">${s.map((o,l)=>`<button data-a="dress" data-k="${i}" data-v="${l}" aria-pressed="${n[i]===l}" aria-label="${a} ${ze(l+1)}"><i style="--k:${r(o)}"></i></button>`).join("")}</div>`;return`<div class="sheet wear">${wr("اللبس")}<div class="seg" style="--n:4">${["أنت","لاعب ٢","لاعب ٣","لاعب ٤"].map((i,s)=>`<button data-a="who" data-k="who" data-v="${s}" aria-pressed="${Cr===s}">${i}</button>`).join("")}</div><h3>اللبس</h3><div class="seg" style="--n:3">${Object.entries(yr).map(([i,s])=>`<button data-a="dress" data-k="o" data-v="${i}" aria-pressed="${n.o===i}">${s.n}</button>`).join("")}</div><h3>${t.cn?"الشماغ":"اللون"}</h3>${t.cn?`<div class="seg" style="--n:2">${t.cn.map((i,s)=>`<button data-a="dress" data-k="c" data-v="${s}" aria-pressed="${n.c===s}">${i}</button>`).join("")}</div>`:e("c",t.c,i=>wi(tM(n.o,i)),"لون")}${t.cn?"":`<h3>الشعر</h3><div class="seg" style="--n:3">${Object.entries(gu).map(([i,s])=>`<button data-a="dress" data-k="h" data-v="${i}" aria-pressed="${n.h===i}">${s}</button>`).join("")}</div>`}<h3>اللحية</h3><div class="seg" style="--n:2">${["بدون","بلحية"].map((i,s)=>`<button data-a="dress" data-k="b" data-v="${s}" aria-pressed="${n.b===s}">${i}</button>`).join("")}</div><h3>البشرة</h3>${e("s",$d,wi,"بشرة")}<p class="wait" style="padding:14px 0 0">لاعب ٢ و٣ و٤ لـ«مع الربع». بالغرفة كل واحد يلبس من عنده.</p></div>`},tricks:()=>{let n=Du();return`<div class="sheet">${wr("التحديات",L?"closeui":"menu")}<p class="wait" style="padding:0">ضربة وحدة، وتعيدها لين تضبط.</p><ul class="modes tr">${yn.map((t,e)=>`<li><button data-a="trick" data-v="${e}"${L?.ch?.i===e?' aria-current="true"':""}><span class="nb${n[t.id]?" ok":""}">${ze(e+1)}</span><span><b>${t.name}</b><small>${t.lv}${n[t.id]?`، ضبطتها ${Tp(n[t.id])}`:""}</small></span></button></li>`).join("")}</ul></div>`},solved:()=>{let n=L.ch,t=n.i===yn.length-1;return`<div class="sheet solved"><h2>ضبطت!</h2><p>${yn[n.i].name}، ${Tp(n.n)}${n.rec?". هذا أحسن رقم لك.":"."}</p><div class="stack"><button class="pri" data-a="${t?"tricks":"trnext"}">${t?"كل التحديات":"التحدي الجاي"}</button><div class="foot" style="margin:0"><button data-a="replay">الإعادة</button><button data-a="retry">العبها ثاني</button></div></div></div>`},look:()=>`<div class="sheet">${wr("الطاولة والمكان")}${wp()}<div class="go"><button class="pri wide" data-a="menu">تمام</button></div></div>`,ai:()=>`<div class="sheet">${wr("ضد الكمبيوتر")}<h3>مستواه</h3>${Jn("level",Ia)}${Au()}<h3>خط التصويب</h3>${Jn("aim",ke.aim)}<h3>اسمك</h3>${Tr(0,"اسمك",ai[0])}<div class="go"><button class="pri wide" data-a="startai">ابدأ</button></div></div>`,local:()=>`<div class="sheet">${wr("مع الربع")}<h3>كم لاعب؟</h3>${Jn("cnt",Rr)}<h3>${Rr==4?"الفريق الأول":"الأسماء"}</h3><div class="two">${Tr(0,"لاعب ١",ai[0])}${Tr(1,"لاعب ٢",ai[1])}</div>${Rr==4?`<h3>الفريق الثاني</h3><div class="two">${Tr(2,"لاعب ٣",ai[2])}${Tr(3,"لاعب ٤",ai[3])}</div>`:""}${Au()}<h3>خط التصويب</h3>${Jn("aim",ke.aim)}<div class="go"><button class="pri wide" data-a="startlocal">ابدأ</button></div></div>`,room:()=>`<div class="sheet">${wr("غرفة برمز")}<h3>اسمك</h3>${Tr(0,"اسمك",ai[0])}<h3>عندك رمز؟</h3><div class="two" style="grid-template-columns:1fr auto"><input type="text" id="code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="رمز الغرفة" placeholder="٥ أرقام" value="${ze(Sa)}"><button class="${Sa?"pri":""}" data-a="join">ادخل</button></div>${Sa?"":'<h3>أو افتح غرفتك</h3><button class="pri wide" data-a="open">افتح غرفة</button>'}</div>`,lobby:()=>{let n=!!Dt,t=Zn?.pl||[];return`<div class="sheet"><div class="top"><button class="sq" data-a="leave" aria-label="اطلع">${ye.back}</button><h2>الغرفة</h2></div>${Zn?`<p class="code" dir="ltr">${ze(Zn.room)}</p>`:""}${zl?`<p class="wait" style="text-align:center">${Yi(zl)}</p>`:""}${n&&Zn?`${eM(Zn.room)}<button class="wide" data-a="share">أرسل رابط الغرفة</button>`:""}<h3>اللي بالغرفة</h3><ul class="pls">${t.map((e,i)=>`<li>${Yi(e.n)}<span>${e.on?t.length>2?i%2?"الفريق الثاني":"الفريق الأول":"":"طلع"}</span></li>`).join("")}</ul>${n?`${Au()}${wp()}<div class="go">${t.length<2?"<p>ننتظر واحد يدخل على الأقل، ولين أربعة.</p>":""}<button class="pri wide" data-a="startnet" ${t.filter(e=>e.on).length<2?"disabled":""}>ابدأ</button></div>`:Zn?'<div class="go"><p>صاحب الغرفة يبدأ اللعبة.</p></div>':""}</div>`},pause:()=>`<div class="sheet"><div class="top"><h2>القائمة</h2><button class="sq" data-a="closeui" aria-label="رجوع للعب">${ye.x}</button></div>${sM()}<div class="stack">${L.mode==="net"&&!Dt?"":`<button data-a="again">${L.ch?"امسح المحاولات وابدأ من جديد":L.mode==="free"?"رص الكور من جديد":"عيد الشوط من أول"}</button>`}${Dt&&L.S.over===null&&!Me()?'<button data-a="skip">تخطَّ دور اللي يلعب</button>':""}<button data-a="mute" aria-pressed="${!Bn.off}">الصوت: ${Bn.off?"مقفل":"شغال"}</button><button data-a="mirror" aria-pressed="${!!Is}">انعكاس الكور: ${Is?"شغال":"مقفل"}</button><button class="quiet" data-a="quit">${L.mode==="net"?Dt?"اقفل الغرفة":"اطلع من الغرفة":"القائمة الرئيسية"}</button></div>${L.mode==="net"&&!Dt?"":`<h3>خط التصويب</h3>${Jn("aim",L.S.cfg.aim)}`}</div>`,end:()=>{let n=L.S.over,t=Wu(),e=L.mode!=="net"||Dt;return`<div class="sheet end"><p style="margin:0">${t&&L.S.cfg.race>1?"فاز بالمباراة":"فاز بالشوط"}</p><h2>${Yi(Cl(n))}</h2><p>${Yi(L.S.why)}</p><div class="sc"><small>${Yi(Cl(0))}</small>${ze(L.S.score[0])}<small>-</small>${ze(L.S.score[1])}<small>${Yi(Cl(1))}</small></div><div class="stack" style="margin-top:16px">${e?`<button class="pri" data-a="next">${t?"مباراة جديدة":"الشوط الجاي"}</button>`:"<p>صاحب الغرفة يبدأ الشوط الجاي.</p>"}<button data-a="replay">شوف آخر ضربة</button><button class="quiet" data-a="quit">${L.mode==="net"?"اطلع":"القائمة"}</button></div></div>`},spin:()=>`<div class="sheet spin"><div class="top"><h2>وين تضرب البيضا؟</h2></div><div class="big" id="big" role="application" aria-label="مكان الضربة على البيضا"><i class="pt" id="bp"></i></div><p id="bt"></p><h3>رفع العصا</h3><input type="range" id="el" min="0" max="80" step="1" value="${Math.round(it.el*57.3)}" aria-label="رفع العصا"><p id="et"></p><div class="foot"><button data-a="mid">بالوسط</button><button class="pri" data-a="closeui">تمام</button></div></div>`,call:()=>`<div class="sheet"><div class="top"><h2>بأي جيب تنزّل السودا؟</h2></div>${nM()}<p class="wait" style="padding:10px 0 0;text-align:center">لو طاحت بجيب ثاني خسرت، ولو طاحت معها البيضا خسرت.</p></div>`,replay:()=>`<div class="sheet rep"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="وقت الإعادة"><div class="seg">${[["back","خلف الضربة"],["ball","مع البيضا"],["pocket","من الجيب"],["side","من الجنب"],["top","من فوق"]].map(([n,t])=>`<button data-a="cam" data-v="${n}" aria-pressed="${Lt.cam===n}">${t}</button>`).join("")}</div><div class="foot"><button class="sq" style="flex:none" data-a="pp" aria-label="${Lt.on?"وقّف":"شغّل"}">${Lt.on?ye.stop:ye.play}</button><button data-a="spd">${{1:"سرعة عادية",.5:"نص السرعة",.25:"ربع السرعة"}[Lt.spd]}</button><button data-a="video" ${Ae&&!Ae.file?"disabled":""}>${Ae?Ae.file?"شارك الفيديو":"نسجل…":"احفظ فيديو"}</button><button class="pri" data-a="endrep" style="min-height:48px;font-size:17px">رجوع</button></div></div>`},le=()=>{let n=Ve("ui"),t=document.activeElement?.dataset?.k,e=document.activeElement?.dataset?.v,i=n.firstChild?.scrollTop,s=n.dataset.s===qt;n.innerHTML=qt?iM[qt]():"",n.dataset.s=qt||"",s&&i&&(n.firstChild.scrollTop=i),t&&n.querySelector(`[data-k="${t}"][data-v="${e}"]`)?.focus({preventScroll:!0}),qt==="spin"&&Xu(),Fp(),ae()},en=n=>{qt=n,le()},sM=()=>{let n=L.S,t=at==="aim"&&Me(),e=t&&!We,i=L.mode==="free",s=(a,o,l)=>`<button data-a="${a}">${o}${l}</button>`,r=[e?s("rise",ye.back,"اترك العصا"):"",re&&(at==="aim"||at==="place")?s("replay",ye.rep,"الإعادة"):"",e&&Ci()?s("call",ye.hand,"غيّر الجيب"):"",i&&!L.ch&&t&&L.prev?s("redo",ye.rep,"عيد الضربة"):"",i&&!L.ch&&t?s("arr",ye.hand,"رتّب الكور"):"",L.ch&&!L.ch.win&&L.ch.n>3?s("tip",ye.star,"تلميح"):"",L.ch?s("tricks",ye.free,"كل التحديات"):""].join("");return(e?`<h3>الكاميرا</h3><div class="seg" role="group" style="--n:3">${Object.keys(Uu).map(a=>`<button data-a="view" data-v="${a}" aria-pressed="${ji===a}">${Uu[a]}</button>`).join("")}</div>`:"")+(r?`<div class="quick">${r}</div>`:"")},rM=n=>{let t=L.S,e=_a(t,n);return e===null?n===t.team?`<span>${t.brk?"الكسرة":"ما تحدد نوعه"}</span>`:"":ya(t,n)?[1,2,3,4,5,6,7].map(s=>{let r=e?s+8:s;return`<i class="dot${e?" s":""}${t.b.find(a=>a.id===r)?.out?" x":""}" style="--k:${wi(Es[s])}"></i>`}).join(""):'<i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>السودا</span>'},zp=50;function Fp(){let n=Ve("hud");if(n.hidden=!L||at==="menu"||at==="replay",Ve("walk").hidden=n.hidden||!Fa()||!!qt||Oe,Ve("walk").hidden&&(Ua=0),n.hidden){n.innerHTML="";return}let t=L.S,e=at==="aim"&&Me(),i=e&&!We,s=at==="place"&&Me(),r=L.mode==="free",a=!!qt;n.innerHTML=`<div class="bar"><button class="sq" data-a="pause" aria-label="القائمة">${ye.menu}</button>${L.ch?`<div class="pl on"><div><span>${ze(L.ch.i+1)}. ${yn[L.ch.i].name}</span></div><p class="cnt">المحاولة ${ze(L.ch.n+(at==="run"||L.ch.win?0:1))}</p></div>`:r?"":[0,1].map(l=>`<div class="pl${t.team===l&&t.over===null?" on":""}"><div><span>${Yi(t.team===l&&t.teams[l].length>1?On(t).n:Cl(l))}</span>${t.cfg.race>1?`<b>${ze(t.score[l])}</b>`:""}</div><p>${rM(l)}</p>${t.team===l&&t.cfg.clock&&(at==="aim"||at==="place")?'<i class="clk" id="clk"></i>':""}</div>`).join("")}</div>`+(s&&!a&&!Oe?'<p class="goal mvh">اسحب البيضا للمكان اللي تبيه.</p>':"")+(L.ch&&!a&&(We||at==="run")?`<p class="goal">${yn[L.ch.i].goal}</p>`:"")+(a?"":`<div class="tools">${e&&t.hand&&!r?`<button data-a="mv">${ye.hand}حرّك البيضا</button>`:""}${re&&!i&&(at==="aim"||at==="place")&&!r?`<button data-a="replay">${ye.rep}الإعادة</button>`:""}${r&&!L.ch&&!i&&(e||s)?`${L.prev?'<button data-a="redo">عيد الضربة</button>':""}<button data-a="arr" aria-pressed="${Oe}">${Oe?"خلصت الترتيب":"رتّب الكور"}</button>${Oe&&t.b.some(l=>l.out)?'<button data-a="all">رجّع الطايحة</button>':""}`:""}${i&&Ci()&&it.k==null?'<button data-a="call" class="need"><i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i>اختر جيب السودا</button>':""}${i?'<button class="cueb" data-a="spin" aria-label="وين تضرب البيضا"><i class="pt" id="sp"></i></button>':""}${at==="run"&&L.ch?`<button data-a="cut">${ye.rep}عيدها</button>`:""}${at==="run"&&L.mode!=="net"?`<button data-a="fast" aria-pressed="${!!Xt?.fast}">${ye.play}${Xt?.fast?"سرعة عادية":"سرّع"}</button>`:""}${!i&&!Oe?Tt.on||Ye?`<button data-a="whole">${ye.top}الطاولة كاملة</button>`:`<button data-a="above">${ye.top}من فوق</button>`:""}</div>`+(e&&We&&!Oe?'<button class="pri mid hold" data-a="grab">امسك البيضا</button>':"")+(s&&!Oe?'<button class="pri mid hold" data-a="ok">تمام هنا</button>':"")+(i?`<div class="pow${Ye?" t":""}" id="pow" role="slider" tabindex="0" aria-label="قوة الضربة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em></em><b>اسحب<br>واترك</b>${ye.down}<u></u></div>`:"")),zp=n.firstChild.getBoundingClientRect().bottom;let o=Ve("sp");o&&(o.style.left=50+it.a*50+"%",o.style.top=50-it.b*50+"%")}var Xu=()=>{let n=Ve("bp");if(!n)return;n.style.left=50+it.a*50+"%",n.style.top=50-it.b*50+"%";let t=Math.abs(it.b)<.08?"":it.b>0?"تكمل قدام":"ترجع ورا",e=Math.abs(it.a)<.08?"":it.a>0?"دوران يمين":"دوران يسار";Ve("bt").textContent=[t,e].filter(Boolean).join("، ")||"ضربة بالوسط",Ve("et").textContent=it.el>.1?`${ze(Math.round(it.el*57.3))} درجة. `+(e?"البيضا تلف بمسارها":"ارفعها مع دوران عشان تلف البيضا"):"العصا نايمة";let i=Ve("sp");i&&(i.style.left=n.style.left,i.style.top=n.style.top)};function Zi(n,t,e){Qi++,e||(e=As({...ke},t,Math.random()<.5?0:1)),L={mode:n,S:e,level:Ia,prev:null},re=null,Xt=null,Oe=Ye=Tt.on=!1,st.trail(null),st.tryLine(null),st.goals(null),ns(L.S.cfg),qt="",Kn(!0)}function Nu(){let n=Re(),t=L.S,e=L.mode==="free"||t.brk?t.b.filter(r=>r.id&&!r.out):t.b.filter(r=>!r.out&&$i(t,r.id));if(!e.length)return;let i=e.filter(r=>qi(t.b,n.x,n.z,Math.atan2(r.z-n.z,r.x-n.x)).id===r.id),s=(i.length?i:e).reduce((r,a)=>Math.hypot(r.x-n.x,r.z-n.z)<Math.hypot(a.x-n.x,a.z-n.z)?r:a);it.ang=Math.atan2(s.z-n.z,s.x-n.x)}function Kn(n){let t=L.S;if(Object.assign(it,{a:0,b:0,el:0,p:0,k:null}),Vn=null,st.set(t.b),Np(),jy=!1,Xt=null,t.over!==null){at="over",st.cue(0),st.aim(null),n!==2&&kn("win"),en("end");return}if(["end","spin","call"].includes(qt)&&(qt=""),Nu(),Ir=t.cfg.clock&&L.mode!=="free"?Date.now()+t.cfg.clock*1e3:0,Da=!1,L.mode==="ai"&&t.team===1){at="think",Ir=0;let e=++Qi;Fu(),le();let i=Date.now();Su(Hu(t),L.level).then(s=>setTimeout(()=>{if(e!==Qi||at!=="think")return;s.place&&Object.assign(Re(),s.place),st.set(L.S.b),Ci()&&s.shot.k!=null&&(it.k=s.shot.k,Ce("الكمبيوتر اختار جيب السودا.",0,2600));let r=it.ang,a=Math.atan2(Math.sin(s.shot.ang-r),Math.cos(s.shot.ang-r)),o=0,l=Date.now();Ri={id:"q"+L.S.teams.flat().indexOf(On(L.S)),ang:s.shot.ang};let u=setInterval(()=>{if(e!==Qi||at!=="think")return Ri=null,clearInterval(u);if(ae(),!o&&Date.now()-l<3500&&!st.ready4(Ri.id))return;o++;let f=Math.min(1,o/22);it.ang=r+a*(1-(1-f)**3),it.p=Math.max(0,(o-22)/14)*qu(s.shot.v),ae(),o>=36&&(clearInterval(u),Va(s.shot))},28)},Math.max(0,500-Date.now()+i)));return}at=t.hand===1&&L.mode!=="free"?"place":"aim",We=at==="aim"&&Me(),at==="place"&&Me()&&(Tt.on=!1),Fu(),le(),dn(1),Me()&&(!n&&L.mode!=="free"&&kn("turn"),Mp||(Mp=1,pe.set("tip",1),setTimeout(()=>Ce("المس البيضا وتمسكها. بعدها حرّك إصبعك عشان تصوّب، واسحب القوة لتحت واترك.",0,7500),700)))}var Pr=n=>{if(!(at!=="aim"||!Me()||qt==="solved")){if(We=!1,Ye=ji==="top",Tt.on=!1,Ci()&&it.k==null&&(qt="call"),n?.id){let t=Re();it.ang=Math.atan2(n.z-t.z,n.x-t.x)}kn("turn"),le(),dn(1)}},Op=10.6,Fl=n=>.12+Math.pow(n,2.2)*Op,qu=n=>ce((n-.12)/Op,0,1)**(1/2.2);function Va(n,t){if(at==="run")return;at==="replay"&&Ha(!0),n={...n,el:Math.max(n.el||0,pu(L.S.b,Re(),n.ang,n.a,n.b))},n={...n,s:n.s||Ss(n.ang,n.v,n.a,n.b,n.el)};let e=L.S,i=Hu(e.b);Qi++;let s=ws(i,n,e.cfg.pocket);if(s.ids=i.map(o=>o.id),s.shot=n,s.start=i,s.cfg=e.cfg,re=s,Me()&&!We&&!Ye&&!L.ch&&Ju(),L.mode==="net")for(let o of Hl.keys())Zu(o);L.prev={b:i,aim:{...it,ang:n.ang}};let r=Math.max(.05,it.p*.3),a=qi(i,Re().x,Re().z,n.ang);Xt={mine:Me(),t:-ce(2.2*r/n.v,.1,.3),e:0,pull:r,go:a.id==null?.05:ce(a.d-.004,.003,.05),res:t||null,c:{...Re()},end:(s.frames.length-1)/60},L.mode==="net"&&(Dt?(Xt.res=Ma(e,s,n.k),Dt.net.all({t:"shot",n:e.n,shot:n,b:i,res:Xt.res}),pe.set("save",{t:Date.now(),mode:"net",S:Xt.res.S,room:Dt.room,pl:Dt.pl})):t||li.net.send({t:"shot",n:e.n,shot:n,x:Re().x,z:Re().z})),Xt.t0=Xt.t,L.ch&&aM(s),at="run",Ir=0,["spin","pause","call"].includes(qt)&&(qt=""),st.aim(null),st.halo(null),le()}function $u(){let n=L.S;if(L.ch)return oM();if(L.mode==="free"){n.b=re.balls.map(i=>({...i}));let e=Re();if(e.out){e.out=0,e.q=[0,0,0,1],n.hand=0;let i=[[_n,0],[_n-.1,0],[_n,.2],[_n,-.2],[_n-.2,.3]].find(s=>fl(n.b,...s))||[0,0];e.x=i[0],e.z=i[1]}return Qy&&(st.trail(null),st.trail(re)),Kn()}let t=L.mode==="net"?Xt.res:Ma(n,re,re.shot.k);t&&Bp(t)}function Bp(n){let t=On(L.S);L.S=n.S,Xt=null;let e=L.S.over===null?On(L.S):null,i=n.msg.map(s=>s.endsWith(" له")?`${t.n} له ${s.slice(0,-3)}`:s);L.S.over===null&&(n.foul?Ce(`فاول على ${t.n}: ${n.foul}. ${e.n} يحط البيضا ${L.S.hand===2?"ورا الخط":"وين ما يبي"}.`,1):i.length?Ce(i.join(". ")):n.keep||Ce(`دور ${e.n}`,0,1500)),Kn()}function Cu(n){let t=yn[n],e=As({...ke,pocket:"normal",clock:0,race:1},[[{n:""}],[{n:""}]],0);e.brk=!1,e.hand=0,e.b=wu(t),Pn=innerWidth<innerHeight?0:-Math.PI/2,Zi("free",null,e),L.ch={i:n,n:0};let[i,s]=t.target[0];it.ang=Math.atan2(s-t.cue[1],i-t.cue[0]),st.goals(t),le()}var aM=n=>{let t=L.ch,e=yn[t.i].rails.length,i=n.ev.filter(o=>o.k==="rail"&&o.id===0),s=Math.min(n.first==null?99:n.firstT+.4,i[e+2]?.t??99),r=n.ids.indexOf(0)*8,a=[];for(let o=0;o<n.frames.length&&o<=s*60+1&&!n.frames[o][r+7];o++)a.push([n.frames[o][r],n.frames[o][r+2]]);t.n++,t.k=0,st.tryLine(a),st.tryGo(0)};function oM(){let n=L.ch,t=yn[n.i],e=up(t,re);if(Xt=null,st.tryEnd(!e),e)return Ce(e,0,2600),zu();let i=Du();n.win=1,n.rec=!i[t.id]||n.n<i[t.id],n.rec&&pe.set("tr",{...i,[t.id]:n.n}),L.S.b=re.balls.map(s=>({...s})),st.set(L.S.b),st.goals({...t,target:[]},t.rails.length),at="aim",We=!0,Ye=Tt.on=!1,kn("win"),en("solved")}function zu(){let n=L.ch,t=yn[n.i],e=L.prev?.aim;n.win&&(n.win=0,n.n=0,st.tryLine(null)),L.S.b=wu(t),st.goals(t),qt==="solved"&&(qt=""),Kn(1),e&&Object.assign(it,e,{p:0}),Pr(),La=!0}var lM=()=>{let n=On(L.S).n;L.S=yu(L.S),Ce(`خلص وقت ${n}. دور ${On(L.S).n}.`,1),Dt&&Dt.net.all({t:"st",S:L.S,m:`خلص وقت ${n}. دور ${On(L.S).n}.`}),Kn()};function cM(){let n=L.S,t=Wu(),e=1-n.start,i=As(n.cfg,n.teams,e,t?[0,0]:n.score);L.S=i,re=null,L.prev=null,st.trail(null),Dt&&Dt.net.all({t:"st",S:i}),qt="",Kn()}function hM(){re&&(Lt={back:at,scr:qt,t:0,on:!0,spd:.5,cam:"back",e:0},at="replay",st.cue(0),st.aim(null),st.halo(null),ns(re.cfg),Ce(""),en("replay"))}function Ha(n){if(!Lt)return;kp(!0),at=Lt.back;let t=Lt.scr;Lt=null,st.set(L.S.b),n?qt="":(qt=t,le())}function uM(){if(Ae?.file){let e=Ae.file;if(navigator.canShare?.({files:[e]}))navigator.share({files:[e]}).catch(()=>{});else{let i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=e.name,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3)}return}let n=Ve("cv"),t=window.MediaRecorder&&["video/mp4","video/webm;codecs=vp9","video/webm"].find(e=>MediaRecorder.isTypeSupported(e));if(!t||!n.captureStream)return Ce("جهازك ما يدعم حفظ الفيديو من هنا. جرّب تسجيل الشاشة.");try{let e=new MediaRecorder(n.captureStream(60),{mimeType:t,videoBitsPerSecond:9e6}),i=[];Ae={r:e},e.ondataavailable=s=>s.data.size&&i.push(s.data),e.onstop=()=>{if(!Ae||Ae.r!==e)return;if(Ae.drop){Ae=null;return}let s=t.split(";")[0];Ae={r:e,file:new File(i,"بلياردو."+s.split("/")[1],{type:s})},at==="replay"&&(le(),Ce("الفيديو جاهز."))},e.start(),Lt.t=-.4,Lt.e=0,Lt.on=!0,le()}catch{Ae=null,Ce("ما قدرنا نسجل. جرّب تسجيل الشاشة.")}}var kp=n=>{if(Ae){if(Ae.file){n&&(Ae=null);return}Ae.drop=n,Ae.r.state!=="inactive"&&Ae.r.stop()}},Ol=()=>(ai[0]||"").trim()||"لاعب",Vp=n=>{zl=n,qt==="lobby"?le():n&&L&&Ce(n)},Il=()=>{Zn={room:Dt.room,pl:Dt.pl.map(n=>({n:n.n,on:n.on}))},Dt.net.all({t:"lob",lob:Zn,cfg:ke}),qt==="lobby"&&le()};function Ep(n){Dt={room:n?.room||String(1e4+Math.floor(Math.random()*89999)),pl:n?.pl||[{id:ts,n:Ol(),on:!0,k:Ai[0]}]},Dt.pl.forEach(e=>e.on=e.id===ts);let t=()=>L?.mode==="net";Dt.net=_p({room:Dt.room,onNet:Vp,onHi(e,i){let s=Dt.pl.find(a=>a.id===e);if(!s&&t())return"اللعبة بدأت، انتظرهم يخلصون.";if(!s&&Dt.pl.length>=4)return"الغرفة مليانة.";let r=String(i.n||"").trim().slice(0,16)||"لاعب";return s?(s.on=!0,i.k&&(s.k=Ts(i.k))):Dt.pl.push({id:e,k:i.k?Ts(i.k):void 0,n:Dt.pl.some(a=>a.n===r)?r+" "+ze(Dt.pl.length+1):r,on:!0}),""},onMsg(e,i){let s=Dt.pl.find(a=>a.id===e);if(!s)return;if(i.t==="hi"){Il(),t()&&(Dt.net.to(e,{t:"st",S:Xt?.res?Xt.res.S:L.S}),Ce(`${s.n} رجع`));return}if(!t())return;let r=["aim","place","replay"].includes(at)&&On(L.S)?.id===e&&L.S.over===null;if(i.t==="pos"){let a={...i,id:e};Gp(a),Dt.net.all(a,e);return}i.t==="aim"&&r?(Hp(i),Dt.net.all(i,e)):i.t==="shot"&&r&&i.n===L.S.n&&fM(i.shot)&&(L.S.hand&&Ei(L.S,+i.x,+i.z)&&Object.assign(Re(),{x:+i.x,z:+i.z}),it.p=qu(i.shot.v),it.ang=i.shot.ang,Va(i.shot))},onDrop(e,i){let s=Dt.pl.find(r=>r.id===e);s&&(s.on=!1,st.leave(e),t()?Ce(i?`${s.n} طلع من اللعبة. تقدر تتخطى دوره من القائمة.`:`${s.n} انقطع اتصاله. ننتظره، أو تخطَّ دوره من القائمة.`,0,5e3):Dt.pl=Dt.pl.filter(r=>r.id!==e),Il())}}),qt="lobby",at="menu",Il(),le()}var fM=n=>n&&[n.ang,n.v,n.a,n.b,n.el].every(Number.isFinite)&&n.v>0&&n.v<=11.1&&n.a*n.a+n.b*n.b<=.31&&n.el>=0&&n.el<=du+.004&&(n.k==null||Number.isInteger(n.k)&&n.k>=0&&n.k<6)&&(delete n.s,!0),Hp=n=>{if(!(at==="replay"||at==="run"||Me()||![n.g,n.p,n.x,n.z,n.a,n.b,n.e].every(Number.isFinite))){if(Da=!!n.s,Object.assign(it,{ang:n.g,p:ce(n.p,0,1),a:n.a,b:n.b,el:n.e,k:Number.isInteger(n.k)&&n.k>=0&&n.k<6?n.k:null}),L.S.hand){let t=Re();t.x=ce(n.x,-1.12,1.12),t.z=ce(n.z,-.56,.56),st.set(L.S.b),at==="place"&&n.d&&(at="aim")}ae()}};function dM(n){li={},Zn=null,li.net=yp({room:n,onNet:Vp,hello:()=>({id:Pa,n:Ol(),k:Ai[0]}),onEnd(t){li=null,Zn=null,t&&Ce(t,0,5e3),Ou()},onMsg(t){t.t==="lob"?(Zn=t.lob,t.cfg&&!L&&ns({...ke,...t.cfg}),qt==="lobby"&&le()):t.t==="aim"&&L?Hp(t):t.t==="pos"?Gp(t):t.t==="st"&&t.S?(t.m&&Ce(t.m,1),L?(at==="replay"&&Ha(!0),Qi++,L.S=t.S,ns(t.S.cfg),qt==="end"&&(qt=""),Kn(t.S.over!==null?2:0)):Zi("net",null,t.S)):t.t==="shot"&&L&&(at==="run"&&Xt&&t.n===L.S.n?(Xt.res=t.res,Xt.done&&$u()):t.n===L.S.n?(L.S.b=t.b,it.p=qu(t.shot.v),it.ang=t.shot.ang,Va(t.shot,t.res)):(L.S=t.res.S,Kn()))}}),qt="lobby",at="menu",le()}var Gp=n=>{if(typeof n.id=="string"&&n.id!==ts&&Number.isFinite(n.x)&&Number.isFinite(n.z)){let t=L?.S.teams.flat();(t?t.findIndex(i=>i.id===n.id):-1)>=0&&(Hl.set(n.id,n),Zu(n.id),ae())}},Wp=n=>{let t=L.S.teams.flat()[n];return L.mode==="net"?t.id===ts?Ai[0]:Ts(t.k,n):L.mode==="ai"?Ts({o:"suit",c:0,h:"short04",b:0,s:0}):Ai[pM(n)]},pM=n=>{let t=L.S.teams[0].length;return n<t?t>1?n:0:t>1?n:1},Xp=n=>L.mode==="net"?L.S.teams.flat()[n].id:"q"+n,Yu=()=>{let n=L.S.teams.flat(),t=On(L.S);return n.indexOf(t)},Fu=()=>{if(L.mode==="net")return;if(L.mode==="free")return st.leave();let n=L.S.teams.flat(),t=L.mode==="ai"?0:Yu();st.leave("q"+t);let e=0;n.forEach((i,s)=>{if(s===t)return;let[r,a]=ju(Pn+[.5,-.5,.95][e++],.45);st.person("q"+s,r,a,i.n,Wp(s))})},Hl=new Map,Zu=n=>{let t=Hl.get(n),e=L.S.teams.flat(),i=e.findIndex(o=>o.id===n);if(i<0)return;let s=e.filter(o=>o.id!==ts).findIndex(o=>o.id===n),[r,a]=t.r?ju(Pn+[.5,-.5,.95][s],.42):[ce(t.x,-2.6,2.6),ce(t.z,-2.2,2.2)];st.person(n,r,a,e[i].n,Wp(i))},Iu=0,Ap="",mM=n=>{if(L?.mode!=="net"||n-Iu<160)return;let[t,e]=SM().map(a=>Math.round(a*100)/100),i=!Tt.on&&!(at==="aim"&&Me()&&!We)&&!(at==="run"&&Xt?.mine)?1:0,s=t+","+e+i;if(s===Ap&&n-Iu<3e3)return;Iu=n,Ap=s;let r={t:"pos",id:ts,x:t,z:e,r:i};Dt?Dt.net.all(r):li?.net.send(r)},Rp=0,dn=n=>{if(L?.mode!=="net"||!Me())return;let t=performance.now();if(!n&&t-Rp<90)return;Rp=t;let e=Re(),i={t:"aim",g:it.ang,p:it.p,a:it.a,b:it.b,e:it.el,x:e.x,z:e.z,d:at==="aim"?1:0,s:We?1:0,k:it.k};Dt?Dt.net.all(i):li?.net.send(i)};function Ou(){Qi++,L=null,at="menu",Xt=null,re=null,Lt=null,Ye=!1,Dt=li=null,zl="",st.cue(0),st.aim(null),st.halo(null),st.trail(null),st.tryLine(null),st.goals(null),st.leave(),qp(),ns(ke),en("menu")}var Pl=()=>{st.person("fit",1.95,-1.25,"",Ai[Cr],Gu),st.fitLight(1),ae()},gM=()=>{st.men.has("fit")&&(st.leave("fit"),st.fitLight(0))},qp=()=>{let n=_u(()=>.37);n[0].x=_n,st.set(n)},Na={menu:()=>{gM(),en("menu")},wear:()=>{Gu=.35,Pl(),en("wear")},who(n){Cr=+n.dataset.v,Pl(),le()},dress(n){let t=n.dataset.k,e=n.dataset.v,i={...Ai[Cr],[t]:t==="o"||t==="h"?e:+e};t==="o"&&(i.c=0),Ai[Cr]=Ts(i),pe.set("looks",Ai),Pl(),le()},look:()=>en("look"),ai:()=>en("ai"),local:()=>en("local"),room:()=>en("room"),closeui(){if(qt="",L?.ch?.win)return zu();le()},tricks:()=>en("tricks"),trick(n){Cu(+n.dataset.v)},trnext(){Cu(L.ch.i+1)},retry:zu,cut(){at==="run"&&!Xt.done&&(Xt.done=1,$u())},tip(){qt="",le(),Ce(yn[L.ch.i].tip,0,8e3)},pause:()=>en("pause"),opt(n){let t=n.dataset.k,e=n.dataset.v;t==="level"?(Ia=e,pe.set("level",e)):t==="cnt"?(Rr=+e,pe.set("cnt",Rr)):((t==="clock"||t==="race")&&(e=+e),qt==="pause"&&(L.S.cfg={...L.S.cfg,[t]:e},Dt&&Dt.net.all({t:"st",S:L.S})),ke={...ke,[t]:e},pe.set("cfg",ke),L||ns(ke),Dt&&!L&&Il()),le()},mirror(){Is=Is?0:1,pe.set("mir",Is),st.mirror(Is),le()},mute(){Bn.off=!Bn.off,pe.set("mute",Bn.off?1:0),le(),kn("turn")},startai:()=>Zi("ai",[[{n:Ol()==="لاعب"?"أنت":Ol()}],[{n:"الكمبيوتر"}]]),startlocal(){let n={},t=e=>{let i=(ai[e]||"").trim()||"لاعب "+ze(e+1);for(;n[i];)i+=" "+ze(e+1);return n[i]=1,{n:i}};Zi("local",Rr===4?[[t(0),t(1)],[t(2),t(3)]]:[[t(0)],[t(1)]])},free(){let n=As({...ke,clock:0,race:1},[[{n:""}],[{n:""}]],0);n.hand=0,Zi("free",null,n)},resume(){let n=pe.get("save",null);if(!n)return en("menu");n=JSON.parse(JSON.stringify(n).replace(/"id":"(p-[a-z0-9]+)"/g,(t,e)=>`"id":"${wl(e)}"`)),Ia=n.level||Ia,n.mode==="net"?(Ep(n),Zi("net",null,n.S)):Zi(n.mode,null,n.S)},open:()=>Ep(),join(){let n=Zy(Ve("code").value).replace(/\D/g,"");if(n.length!==5)return Ce("الرمز ٥ أرقام.");dM(n)},share(){let n=Eu(Dt.room);navigator.share?navigator.share({title:"بلياردو",text:`تعال نلعب بلياردو. رمز الغرفة ${ze(Dt.room)}`,url:n}).catch(()=>{}):navigator.clipboard?.writeText(n).then(()=>Ce("نسخنا لك الرابط.")).catch(()=>Ce(n))},startnet(){let n=Dt.pl.filter(e=>e.on).map(({id:e,n:i,k:s})=>({id:e,n:i,k:s}));if(Dt.pl=Dt.pl.filter(e=>e.on),n.length<2)return;let t=As({...ke},[n.filter((e,i)=>i%2===0),n.filter((e,i)=>i%2)],Math.random()<.5?0:1);Zi("net",null,t),Dt.net.all({t:"st",S:t})},leave(){if(Dt&&Dt.net.close(),li){let n=li.net;li=null,n.close()}Ou()},quit(){L?.mode==="net"?(Dt&&pe.set("save",null),Na.leave()):Ou()},again(){if(L.ch)return Cu(L.ch.i);if(L.mode==="free")return Na.free();let n=L.S;Tt.on=Ye=!1,L.S=As(n.cfg,n.teams,n.start,(n.over!==null,n.score)),re=null,Qi++,Dt&&Dt.net.all({t:"st",S:L.S}),qt="",at==="replay"&&(Lt=null),Kn()},skip(){if(at==="run")return;let n=On(L.S).n;L.S=yu(L.S),L.S.hand=0,L.S.foul="",L.S.brk&&(L.S.hand=2),Dt.net.all({t:"st",S:L.S}),Ce(`تخطينا دور ${n}`),qt="",Kn()},next:cM,replay:hM,endrep:()=>Ha(),cam(n){Lt.cam=n.dataset.v,Lt.jump=1,le()},pp(){!Lt.on&&Lt.t>=(re.frames.length-1)/60&&(Lt.t=0,Lt.e=0),Lt.on=!Lt.on,le()},spd(){Lt.spd={1:.25,.25:.5,.5:1}[Lt.spd],le()},video:uM,view(n){ji=Uu[n.dataset.v]?n.dataset.v:"cue",pe.set("pv",ji),Ye=ji==="top",le()},whole(){Tt.on=Ye=!1,le()},above(){Tt.on=!1,Ye=!0,le()},rise(){Ye||Ju(),We=!0,it.p=0,le(),dn(1)},fast(){Xt&&(Xt.fast=!Xt.fast),le()},call:()=>en("call"),pick(n){Qp(+n.dataset.v)},grab(){Pr()},spin:()=>en("spin"),mid(){it.a=it.b=it.el=0,le(),dn(1)},mv(){at="place",Tt.on=!1,le()},ok(){let n=Re();if(!Ei(L.S,n.x,n.z))return Ce("ما ينفع هنا، حرّكها شوي.");at="aim",Nu(),Pr()},arr(){Oe=!Oe,at=Oe?"place":"aim",Ye=Oe,Oe||(Nu(),We=!0),le()},all(){for(let n of L.S.b)if(n.out){let t=0;do n.x=(Math.random()-.5)*1.8,n.z=(Math.random()-.5)*.9;while(L.S.b.some(e=>e!==n&&!e.out&&Math.hypot(e.x-n.x,e.z-n.z)<2.1*.028575)&&t++<200);n.out=0,n.q||=[0,0,0,1]}st.set(L.S.b),le()},redo(){let n=L.prev;L.S.b=Hu(n.b),st.set(L.S.b),Object.assign(it,n.aim,{p:0}),at="aim",Oe=!1,Pr()}};document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");!t||t.disabled||(Rs(),qt==="pause"&&["view","rise","replay","mv","call","redo","arr"].includes(t.dataset.a)&&(qt=""),Na[t.dataset.a]?.(t))});document.addEventListener("input",n=>{let t=n.target;t.dataset.n!=null?(ai[+t.dataset.n]=t.value.slice(0,16),pe.set("names",ai)):t.id==="el"?(it.el=t.value/57.3,Xu(),ae(),dn()):t.id==="scrub"&&(Lt.on=!1,Lt.t=t.value/1e3*(re.frames.length-1)/60,Lt.e=re.ev.findIndex(e=>e.t>Lt.t),Lt.e<0&&(Lt.e=re.ev.length),ae())});document.addEventListener("change",n=>{n.target.id==="scrub"&&$p()});var $p=()=>{let n=document.querySelector("[data-a=pp]");n&&(n.innerHTML=Lt.on?ye.stop:ye.play,n.setAttribute("aria-label",Lt.on?"وقّف":"شغّل"))},es=Ve("cv"),Ki=new Map,oi=null,Ar=0,za=0,Bl=0,Ps=[],Cs="",Ll=0,Dl=0,Bu=0,El=0,Fa=()=>!Ye&&!Oe&&(at==="aim"&&(We||!Me())||["place","think","run"].includes(at)),Ju=()=>{let n=st.cam.position,t=st.cam.getWorldDirection(st.V(0,0,0));Object.assign(Tt,{on:!0,x:n.x,h:n.y,z:n.z,y:Math.atan2(t.z,t.x),p:Math.asin(ce(t.y,-1,1))})},Oa=()=>{Tt.x=ce(Tt.x,-2.55,2.55),Tt.z=ce(Tt.z,-2.1,2.1),Tt.h=ce(Tt.h,Math.abs(Tt.x)<1.12+.25&&Math.abs(Tt.z)<.56+.25?.24:.1,1.5)},Ba=1.12+.17,ka=.56+.17,Yp=n=>{let t=Math.PI/2*n;return[2*ka,t,2*Ba,t,2*ka,t,2*Ba,t]},ku=(n,t)=>{let e=Yp(t),i=e.reduce((p,h)=>p+h);n=(n%i+i)%i;let s=0;for(;s<7&&n>e[s];)n-=e[s++];let r=(s>>1)*Math.PI/2,a=Math.round(Math.cos(r)),o=Math.round(Math.sin(r)),l=s>>1&1?Ba:ka,c=s>>1&1?ka:Ba,[u,f]=s&1?[c+t*Math.cos(n/t),l+t*Math.sin(n/t)]:[c+t,n-l];return[u*a-f*o,u*o+f*a]},xM=(n,t,e)=>{let i=Yp(e),s=i.reduce((o,l)=>o+l),r=0,a=1e9;for(let o=s/64,l=0,c=s;o>.001;l=r-o,c=r+o,o/=8)for(let u=l;u<=c;u+=o){let[f,p]=ku(u,e),h=(f-n)**2+(p-t)**2;h<a&&(a=h,r=u)}return r},Ga=n=>{let t=ce(Math.hypot(Math.max(0,Math.abs(Tt.x)-Ba),Math.max(0,Math.abs(Tt.z)-ka)),.4,1.15),e=xM(Tt.x,Tt.z,t),[i,s]=ku(e,t),[r,a]=ku(e+n*1.35,t),o=Math.min(1,Math.abs(n)*6),l=Math.atan2(-Tt.z,-Tt.x);Tt.x+=r-i+(i-Tt.x)*o,Tt.z+=a-s+(s-Tt.z)*o;let c=Math.atan2(-Tt.z,-Tt.x);Tt.y+=Math.atan2(Math.sin(c-l),Math.cos(c-l)),Oa()},Zp=n=>{Tt.x+=Math.cos(Tt.y)*n,Tt.z+=Math.sin(Tt.y)*n,Oa()},Lr=()=>{Tt.on||(Ju(),Tt.h>1.5&&(Oa(),Tt.y=Math.atan2(-Tt.z,-Tt.x),Tt.p=Math.atan2(-Tt.h,Math.hypot(Tt.x,Tt.z)*.8)),Fp(),pe.get("tip2",0)||(pe.set("tip2",1),Ce("اسحب بإصبعك وتلفّت بمكانك، والأسهم تمشّيك.",0,4500)))};for(let n of Ve("walk").querySelectorAll("button")){let t=()=>{Ua=0,ae()};n.addEventListener("pointerdown",e=>{Rs(),n.setPointerCapture(e.pointerId),Lr(),Ua=+n.dataset.w,ae()});for(let e of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(e,t);n.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.stopPropagation(),Lr(),Ga(n.dataset.w*.12),ae())})}var kl=n=>[n.clientX/innerWidth*2-1,1-n.clientY/Ln*2];es.addEventListener("pointerdown",n=>{if(Rs(),es.setPointerCapture(n.pointerId),Ki.set(n.pointerId,[n.clientX,n.clientY]),Ki.size>1?Bl=1:(za=0,Bl=0),Ps=[],Cs="",Ll=Dl=0,Bu=n.timeStamp,["spin","pause","call"].includes(qt)&&(qt="",le()),at==="place"&&Me()){let t=st.pick(...kl(n));if(!t)return;let e=Re();if(Oe&&(e=L.S.b.filter(i=>!i.out).reduce((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)<Math.hypot(s.x-t.x,s.z-t.z)?i:s),Math.hypot(e.x-t.x,e.z-t.z)>.028575*3&&(e=null)),e){let i=Math.hypot(e.x-t.x,e.z-t.z)<.028575*4;if(!i&&!Ye&&!Oe){let s=st.screen(e.x,e.z);if(Math.hypot(s.x*innerWidth-n.clientX,s.y*Ln-n.clientY)>46)return}oi={o:e,dx:i?e.x-t.x:0,dz:i?e.z-t.z:0},Ku(t)}}});var Ku=n=>{let t=oi.o,e=.028575+2e-6,i=ce(n.x+oi.dx,-1.12+e,L.S.hand===2&&!Oe?_n:1.12-e),s=ce(n.z+oi.dz,-.56+e,.56-e);L.S.b.every(r=>r===t||r.out||(r.x-i)**2+(r.z-s)**2>=4.05*.028575*.028575)&&(t.x=i,t.z=s,st.set(L.S.b),ae(),dn())};es.addEventListener("pointermove",n=>{let t=Ki.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(Ki.set(n.pointerId,[n.clientX,n.clientY]),za+=Math.abs(e)+Math.abs(i),ae(),Ki.size===2){let[s,r]=[...Ki.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Ar&&(at==="replay"?(cn.d=ce(cn.d*Ar/a,.5,2.9),Lt.cam="free"):Fa()?(Lr(),Zp((a-Ar)*.005),Ga(-e*.0031),Tt.h+=i*.002,Oa()):Ji=ce(Ji-(a-Ar)*.003,0,1)),Ar=a;return}if(oi){let s=st.pick(...kl(n));s&&Ku(s);return}if(qt==="wear"){Gu+=e*.012,Pl();return}if(at==="replay"){Lt.cam!=="free"&&(yM(),Lt.cam="free",document.querySelectorAll("[data-a=cam]").forEach(s=>s.setAttribute("aria-pressed",!1))),cn.a-=e*.007,cn.p=ce(cn.p+i*.005,.12,1.5);return}if(Fa()){za>8&&(Lr(),Oa(),Tt.y+=e*.0042,Tt.p=ce(Tt.p-i*.003,-1.4,.6));return}if(at==="aim"&&Me()){if(Ye){let s=st.screen(Re().x,Re().z),r=s.x*innerWidth,a=s.y*Ln,o=Math.atan2(n.clientY-a,n.clientX-r),l=Math.atan2(n.clientY-i-a,n.clientX-e-r);Math.hypot(n.clientX-r,n.clientY-a)>24&&(it.ang+=ce(Math.atan2(Math.sin(o-l),Math.cos(o-l)),-.4,.4))}else{if(Ll+=e,Dl+=i,Cs==="x")for(Ps.push([n.timeStamp,it.ang,n.clientX]);Ps.length>2&&n.timeStamp-Ps[1][0]>110;)Ps.shift();!Cs&&Math.hypot(Ll,Dl)>7&&(Cs=ji==="cue"&&Math.abs(Dl)>Math.abs(Ll)*1.6?"y":"x",El=0);let s=Math.max(4,n.timeStamp-Bu);Bu=n.timeStamp,Cs==="x"?(El+=(Math.abs(e)/s-El)*.35,it.ang+=e*(7e-4+.0034*Math.min(1,El/.9)**1.3)):Cs==="y"&&(Ji=ce(Ji+i*.003,0,1),pe.set("tilt2",Ji))}dn()}});var Jp=n=>{if(Ki.delete(n.pointerId)){if(Ar=0,Cs==="x"&&at==="aim"&&Me()&&!Ye&&!Ki.size){let t=Ps.find(e=>n.timeStamp-e[0]<=110);t&&Math.abs(n.clientX-t[2])<9&&(it.ang=t[1],ae(),dn(1))}if(Ps=[],oi){oi=null,dn(1);return}if(za<9&&!Bl&&at==="place"&&Me()&&!Oe){let t=st.pick(...kl(n));t&&Math.abs(t.x)<1.12+.05&&Math.abs(t.z)<.56+.05&&(oi={o:Re(),dx:0,dz:0},Ku(t),oi=null,dn(1));return}if(za<9&&!Bl&&at==="aim"&&Me()){let t=st.pick(...kl(n));if(t&&Ci()){let e=st.pk.findIndex(i=>Math.hypot(i.x-t.x,i.z-t.z)<.12);if(e>=0)return Qp(e)}if(t){let e=Re(),i=L.S.b.filter(s=>!s.out&&(We||s.id)).map(s=>[Math.hypot(s.x-t.x,s.z-t.z),s]).sort((s,r)=>s[0]-r[0]).find(s=>s[0]<.028575*(We?3.2:2.4))?.[1];i&&We?Pr(i):i&&(it.ang=Math.atan2(i.z-e.z,i.x-e.x),ae(),dn(1))}}}};es.addEventListener("pointerup",Jp);es.addEventListener("pointercancel",Jp);es.addEventListener("wheel",n=>{at==="replay"?cn.d=ce(cn.d*(1+n.deltaY*.001),.5,2.9):Fa()?(Lr(),Zp(-n.deltaY*.001)):Ji=ce(Ji+n.deltaY*6e-4,0,1),ae()},{passive:!0});var Vu=n=>L.S.b.filter(t=>t.id&&!t.out&&t.id!==n.id&&(t.x-n.x)**2+(t.z-n.z)**2<.0225).map(t=>ln(t.id,t.x,t.z)),Cp=(n,t,e,i)=>ws([ln(0,n.x,n.z),ln(t.id,t.x,t.z),...Vu(t)],{s:Ss(e,i,it.a,it.b,Vl(e))},L.S.cfg.pocket,{max:2.5,stop:1}).dir,Vn=null,vM=()=>{if(!Me()||L.S.cfg.aim==="none")return;if(it.p<=.03){Vn&&(it.ang=Vn.ang,Vn=null);return}let n=Re();if(!Vn){let s=qi(L.S.b,n.x,n.z,it.ang),r=s.id!=null&&L.S.b.find(o=>o.id===s.id),a=r?Cp(n,r,it.ang,Fl(.42)):null;Vn={ang:it.ang,o:a===null?null:r,w:a}}if(!Vn.o)return;let t=Vn.ang,e=Fl(it.p),i=s=>{let r=Cp(n,Vn.o,s,e);return r===null?null:Math.atan2(Math.sin(r-Vn.w),Math.cos(r-Vn.w))};for(let s=0;s<2;s++){let r=i(t),a=i(t+5e-4);if(r===null||a===null||a===r)return;t-=ce(r*5e-4/(a-r),-.004,.004)}Math.abs(t-Vn.ang)<.012&&(it.ang=t)},fn=null,Ls=n=>{it.p=ce(n,0,1),vM();let t=Ve("pow");t&&(t.children[0].style.transform=`scaleY(${it.p})`,t.children[1].style.top=it.p*100+"%",t.children[2].style.opacity=t.children[3].style.opacity=it.p>.02?0:1,t.children[4].textContent=it.p>.02?it.p<.3?"هادية":it.p<.6?"وسط":it.p<.85?"قوية":"كسرة":"",t.setAttribute("aria-valuenow",Math.round(it.p*100))),ae(),dn()},Kp=()=>{fn?.to!=null&&(Ls(fn.to),fn.to=null)},jp=()=>{if(at==="aim"&&Me()&&!We&&it.p>.03){if(Ci()&&it.k==null)return Ls(0),en("call"),Ce("اختر جيب السودا أول.");Va({ang:it.ang,v:Fl(it.p),a:it.a,b:it.b,el:it.el,k:Ci()?it.k:null})}else Ls(0)},Qp=n=>{it.k=n,qt==="call"&&(qt=""),kn("turn"),le(),dn(1)};document.addEventListener("pointerdown",n=>{let t=n.target.closest("#pow");t&&(Rs(),fn={y:n.clientY,h:t.clientHeight*.86,id:n.pointerId},t.setPointerCapture(n.pointerId),Ls(0));let e=n.target.closest("#big");e&&(e.setPointerCapture(n.pointerId),e.on=1,tm(e,n))});document.addEventListener("pointermove",n=>{fn&&n.pointerId===fn.id&&(fn.to=(n.clientY-fn.y)/fn.h,ae());let t=n.target.closest?.("#big");t?.on&&tm(t,n)});document.addEventListener("pointerup",n=>{fn&&n.pointerId===fn.id&&(Kp(),fn=null,jp());let t=Ve("big");t&&(t.on=0)});document.addEventListener("pointercancel",()=>{fn&&(fn=null,Ls(0))});var tm=(n,t)=>{let e=n.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2,r=Math.hypot(i,s);r>.55&&(i*=.55/r,s*=.55/r),r<.06&&(i=s=0),it.a=i,it.b=s,Xu(),ae(),dn()};addEventListener("keydown",n=>{if(n.target.matches("input"))return;if(n.key==="Escape"){if(at==="replay")return Ha();if(L&&at!=="over")return qt?Na.closeui():en("pause")}if(at!=="aim"||!Me()||qt)return;if(We){n.key==="ArrowLeft"||n.key==="ArrowRight"?(Lr(),Ga(n.key==="ArrowLeft"?.08:-.08),ae()):(n.key==="Enter"||n.key===" ")&&!n.target.closest("button")&&Pr();return}let t=n.shiftKey?.001:.012;if(n.key==="ArrowLeft")it.ang-=t;else if(n.key==="ArrowRight")it.ang+=t;else if(n.key==="ArrowDown")n.preventDefault(),Ls(it.p+.03);else if(n.key==="ArrowUp")n.preventDefault(),Ls(it.p-.03);else if((n.key==="Enter"||n.key===" ")&&!n.target.closest("button"))Rs(),jp();else return;ae(),dn()});var _e=st.V,_M=_e(0,1,0),yM=()=>{let n=st.cam.position;cn.d=ce(n.length(),.5,2.9),cn.p=ce(Math.asin(ce(n.y/n.length(),-1,1)),.12,1.5),cn.a=Math.atan2(n.z,n.x)},Ip=n=>{let t=innerWidth,e=Ln,i=t<e,s=Math.tan(st.cam.fov*Math.PI/360),r=n?12:58,a=innerHeight-(n?190:i?226:12),o=Math.min((t-(i?16:n?40:300))/(i?1.46:2.6),(a-r)/(i?2.6:1.46)),l=e/o/(2*s),c=(e/2-(r+a)/2)/o;return[i?_e(-c,l,0):_e(0,l,c),i?_e(-c,0,0):_e(0,0,c),i?_e(1,0,0):_e(0,0,-1),l]},MM=n=>innerWidth<innerHeight?Math.cos(n)>=0?0:Math.PI:(Math.sin(n)>=0?1:-1)*Math.PI/2,Ul=(n,t,e=26,i=58,s=0)=>{e+=Ln-innerHeight;let r=innerWidth,a=Ln,o=Math.tan(st.cam.fov*Math.PI/360),l=r/a,c=_e(Math.cos(n)*Math.cos(t),-Math.sin(t),Math.sin(n)*Math.cos(t)),u=_e(-Math.sin(n),0,Math.cos(n)),f=u.clone().cross(c),p=-1+16/r,h=1-(16+2*s)/r,g=1-2*i/a,x=-1+2*e/a,m=_e(0,0,0),d=3;for(let v=0;v<14;v++){let b=m.clone().addScaledVector(c,-d),S=9,P=-9,E=9,I=-9;for(let D of[-1,1])for(let T of[-1,1]){let y=_e(D*(1.12+.17),.045,T*(.56+.17)).sub(b),C=Math.max(.1,y.dot(c)),q=y.dot(u)/(C*o*l),H=y.dot(f)/(C*o);S=Math.min(S,q),P=Math.max(P,q),E=Math.min(E,H),I=Math.max(I,H)}m.addScaledVector(u,((S+P)/2-(p+h)/2)*d*o*l*.8).addScaledVector(f,((E+I)/2-(x+g)/2)*d*o*.8),d*=1+.75*(Math.max((P-S)/(h-p),(I-E)/(g-x))-1)}return[m.clone().addScaledVector(c,-d),m]},ju=(n,t)=>[ce(Math.cos(n)*(1.12+.17+t),-2.55,2.55),ce(Math.sin(n)*(.56+.17+t),-2.1,2.1)],bM=n=>{if(!Tt.on)return Ul(Pn,.95,qt==="solved"&&innerWidth<innerHeight?300:n,L.mode==="net"&&innerHeight>innerWidth?250:58,qt==="solved"&&innerWidth>innerHeight?300:0);let t=Math.cos(Tt.p);return[_e(Tt.x,Tt.h,Tt.z),_e(Tt.x+Math.cos(Tt.y)*t,Tt.h+Math.sin(Tt.p),Tt.z+Math.sin(Tt.y)*t)]},SM=()=>{if(at==="aim"&&Me()&&!We){let n=Re(),t=-Math.cos(it.ang),e=-Math.sin(it.ang),i=0;for(;Math.abs(n.x+t*i)<1.12+.42&&Math.abs(n.z+e*i)<.56+.42;)i+=.03;return[n.x+t*i,n.z+e*i]}if(Tt.on){let n=Math.hypot(Tt.x/(1.12+.45),Tt.z/(.56+.45));return n<1?[Tt.x/(n||1),Tt.z/(n||1)]:[Tt.x,Tt.z]}return ju(Pn+Math.PI+wM(ts)*.7,.6)},wM=n=>Math.max(0,L?.S.teams.flat().findIndex(t=>t.id===n)??0),TM=()=>{let n=st.cam.position,t=st.cam.getWorldDirection(_e()),e=(r,a,o)=>{let l=ce((r-a)/(o-a),0,1);return l*l*(3-2*l)},i=Math.max(e(n.y,1.35,1.75),e(Math.abs(n.x),2.8,3.1),e(Math.abs(n.z),2.4,2.8));if(!i)return .03;let s=99;for(let r of[-1,1])for(let a of[-1,1])s=Math.min(s,_e(r*(1.12+.18),.05,a*(.56+.18)).sub(n).dot(t));return Math.max(.03,(s-.12)*i)},La=!0,Al=0,Ea=0,Ri=null;function EM(n,t){let e=st.cam.aspect<1,i,s,r=_M,a=1-Math.exp(-t*7),o=.03,l=(h,g,x,m,d=0)=>{let v=(m||(e?1.15:.8))+x*1,b=Math.max(.24+x*.95,d),S=Math.cos(g),P=Math.sin(g);return[_e(h.x-S*v*Math.cos(b),.028575+v*Math.sin(b),h.z-P*v*Math.cos(b)),_e(h.x+S*.55*(1-x),0,h.z+P*.55*(1-x))]},c=()=>{let h=Re(),g=qi(L.S.b,h.x,h.z,it.ang),x=ce((g.d-.6)/1.2,0,1);Ea+=(x-Ea)*(1-Math.exp(-t*3)),Math.abs(x-Ea)>.004&&ae();let m=Math.min(1,Ji+Ea*.04),d=ce((Al-.8)/.6,0,1),v=.41+m*1.65+d*.55*(1-m)+it.p*.26*(1-m)*(1-d),b=qt==="spin"&&e,S=b?-.5:.44-m*.3-it.p*.16*(1-m),P=1+Ea*.14,E=Math.atan(S*Math.tan(st.cam.fov*Math.PI/360)/P),I=Math.min(1.5,1.52+E,Math.max(.37+m*.82,Al)),D=I-E,T=Math.cos(it.ang),y=Math.sin(it.ang),C=_e(h.x-T*v*Math.cos(I),.028575+v*Math.sin(I),h.z-y*v*Math.cos(I));u=P,f=g.d+v;for(let q of L.S.b)q.out||(f=Math.max(f,Math.hypot(q.x-C.x,q.z-C.z)));return[C,_e(C.x+T*Math.cos(D),C.y-Math.sin(D),C.z+y*Math.cos(D))]},u=1,f=0;if(at==="menu"&&qt==="wear"){let h=innerWidth>=820;i=_e(1.9,.5,h?1.35:1.5),s=_e(h?2.62:1.95,h?.08:e?-.3:-.45,-1.25),a=1-Math.exp(-t*5),ae()}else if(at==="menu"){let h=.3+Math.sin(n/9e3)*.28,g=innerWidth>=820;if(i=_e(Math.cos(h)*2.45,1.05,Math.sin(h)*1.9),s=_e(.1,e?-.95:0,0),g){let x=_e(-Math.sin(h),0,Math.cos(h));s.addScaledVector(x,-.75)}a=1-Math.exp(-t*3),ae()}else if(at==="replay"){let h=re,g=Math.max(0,Lt.t),x=h.start.find(m=>m.id===0);if(Lt.cam==="free"){let m=Math.cos(cn.p)*cn.d;i=_e(Math.cos(cn.a)*m,Math.sin(cn.p)*cn.d,Math.sin(cn.a)*m),s=_e(0,0,0),a=1}else if(Lt.cam==="top")[i,s,r,o]=Ip(1),o-=.9;else if(Lt.cam==="ball"){let m=st.balls.get(0).position;[i,s]=l({x:m.x,z:m.z},h.shot.ang,.12,.62),a=1-Math.exp(-t*5)}else if(Lt.cam==="pocket"){let m=h.potted[0]?h.potted[0].p:5,d=[-1,-1,0,0,1,1][m],v=m%2?1:-1;i=_e(d*(1.12+.4),.42,v*(.56+(d?.32:.6))),s=_e(d*.35,-.05,-v*.05)}else Lt.cam==="side"?[i,s]=Ul(-Math.PI/2,.5,190):[i,s]=Ul(MM(h.shot.ang),.62,190);(Lt.jump||!Lt.seen)&&(a=1,Lt.jump=0,Lt.seen=1)}else if(Ye&&at!=="over")[i,s,r,o]=Ip(),o-=.9;else if(at==="over"){let h=n/6e3;i=_e(Math.cos(h)*2.1,1.1,Math.sin(h)*1.7),s=_e(0,e?-.6:0,0),ae(),a=1-Math.exp(-t*2)}else at==="run"||Fa()?([i,s]=bM(e?158:96),a=1-Math.exp(-t*(Tt.on?15:3.4))):ji==="full"?[i,s]=Ul(it.ang,.8,e?150:26):(Al+=(Vl()+.2-Al)*(1-Math.exp(-t*6)),[i,s]=c());let p=st.cam.position.distanceToSquared(i)+(at==="menu"?1:0);st.view(i,s,r,La?1:a),o=TM(),st.cam.near=o,st.cam.zoom+=(u-st.cam.zoom)*(La?1:a),st.cam.updateProjectionMatrix();{let h=st.cam.position,g=0;for(let m of[-1.12,1.12])for(let d of[-.56,.56])g=Math.max(g,Math.hypot(h.x-m,h.y,h.z-d));let x=o>.5;if(qt==="wear")st.focus(2.6,3);else if(at==="replay"&&Lt.cam==="ball"){let m=st.balls.get(0).position;st.focus(h.distanceTo(m)+.45,1.4)}else f?st.focus(f+.1,1.5):st.focus(x?9:g+.05,2.2)}p>1e-6&&ae(),La=!1}var Rl=new Map;function AM(){let n=L&&at!=="replay"&&at!=="over"&&!["end","pause","spin"].includes(qt),t=n?st.tags().filter(e=>e.y*Ln>zp+30):[];for(let[e,i]of Rl)t.some(s=>s.id===e)||(i.remove(),Rl.delete(e));for(let e of t){let i=Rl.get(e.id);i||(i=document.createElement("span"),i.className="tag",Ve("tags").append(i),Rl.set(e.id,i)),i.textContent!==e.n&&(i.textContent=e.n),i.style.transform=`translate(${(e.x*innerWidth).toFixed(1)}px,${(e.y*Ln).toFixed(1)}px) translate(-50%,-100%)`}}var Pp="",Pu=null,RM=(n,t,e)=>{let i=Fl(it.p>.03?it.p:.42),s=[it.ang,it.a,it.b,it.el,i,n.x,n.z,t.x,t.z,...Vu(t).flatMap(f=>[f.x,f.z])].join();if(s===Pp)return Pu;Pp=s;let r=ws([ln(0,n.x,n.z),ln(t.id,t.x,t.z),...Vu(t)],{s:Ss(it.ang,i,it.a,it.b,Vl())},L.S.cfg.pocket,{max:e.d/i*1.6+.5});if(r.first===null)return Pu=null;let a=Math.min(r.frames.length-1,Math.round((r.firstT+.32)*60)),o=r.frames[a],l=o[0]-e.x,c=o[2]-e.z,u=Math.hypot(l,c);return Pu={a:Math.atan2(c,l),d:o[7]?0:Math.min(.24,u),o:r.dir,far:r.dir===null?9:qi(L.S.b.filter(f=>f.id!==t.id),t.x,t.z,r.dir).d}},Er=null,Aa=0,CM=n=>{if(Er!==null){let a=Math.atan2(Math.sin(Er-Pn),Math.cos(Er-Pn));if(Math.abs(a)<.004)if(Pn=Er,Er=null,L?.mode==="net")for(let o of Hl.keys())Zu(o);else L&&Fu();else Pn+=Math.sign(a)*Math.min(Math.abs(a)*3.2+.05,2.4)*n;ae();return}if(!(L&&!Me()&&!Ye&&!Da&&qt!=="pause"&&(at==="think"&&Ri||at==="aim"))){Aa=0;return}let e=Re(),i=Ri?Ri.ang:it.ang,s=e.x-Math.cos(i)*1.3,r=e.z-Math.sin(i)*1.3;if(Tt.on){let a=st.men.get(Xp(Yu()));if(!a)return;let o=Tt.x-a.x,l=Tt.z-a.z;if(Math.hypot(o,l)<.85){let c=Tt.x*a.z-Tt.z*a.x;Ga((c>0?-1:1)*Math.min(n,.05)*.8),ae()}return}Aa=s*Math.cos(Pn)+r*Math.sin(Pn)<(innerWidth<innerHeight?-.1:-.06)?Aa+n:0,Aa>.35&&(Aa=0,Er=Math.atan2(Math.sin(Pn+Math.PI),Math.cos(Pn+Math.PI)))},Lp=0,Ra=0,Dp=0,Up=0,Lu=.016,em=0;for(let n of["pointerdown","keydown","resize"])addEventListener(n,()=>{em=performance.now()},!0);function nm(n){requestAnimationFrame(nm);let t=Math.min(.1,(n-Lp)/1e3||.016);if(Lp=n,Kp(),at==="run"){let e=Xt.t;Xt.t+=t*(Xt.fast?2.5:1),ae();let i=Xt.c,s=re.shot;if(Xt.t<0){let r=1-Xt.t/Xt.t0;st.cue(1,i,s.ang,Xt.pull*(1-r*r),s.a,s.b,s.el)}else{e<0&&kn("cue",re.shot.v);{let r=Xt.t,a=Math.min(Xt.go,.008+s.v*.012),o=ce((r-.1)/.45,0,1);st.cue(r<.55,i,s.ang,r<.1?-a*Math.sin(r/.1*Math.PI/2):-a+(a+.3)*o*o,s.a,s.b,s.el+.12*o*o)}if(st.frame(re,Xt.t),L.ch){st.tryGo(Xt.t*60);let r=Tu(yn[L.ch.i],re,Xt.t);r>L.ch.k&&(L.ch.k=r,st.goals(yn[L.ch.i],r))}for(;Xt.e<re.ev.length&&re.ev[Xt.e].t<=Xt.t;){let r=re.ev[Xt.e++];kn(r.k,r.v),r.k==="pot"&&navigator.vibrate?.(18)}Xt.t>=Xt.end+.25&&!Xt.done&&(Xt.done=1,$u())}}else if(at==="replay"){let e=(re.frames.length-1)/60,i=Lt.t;if(Lt.on){for(Lt.t+=t*Lt.spd,ae(),(i<0&&Lt.t>=0||i===0)&&kn("cue",re.shot.v);Lt.e<re.ev.length&&re.ev[Lt.e].t<=Lt.t;){let r=re.ev[Lt.e++];kn(r.k,r.v)}Lt.t>=e+(Ae&&!Ae.file?.5:0)&&(Lt.t=e,Lt.on=!1,Ae&&!Ae.file?kp():$p());let s=Ve("scrub");s&&(s.value=1e3*ce(Lt.t/e,0,1))}st.frame(re,Math.max(0,Lt.t)),st.cue(0)}else if(L&&["aim","place","think"].includes(at)&&n-Nl<700){let e=Re();if(at!=="place")if(Me()?We:Da)st.cue(0),st.aim(null),st.halo(Me()?e:null);else{let s=qi(L.S.b,e.x,e.z,it.ang),r=s.id!=null&&L.S.b.find(a=>a.id===s.id);st.aim(at==="think"?null:e,it.ang,s,r,Me()?L.S.cfg.aim:"short",r&&Me()&&L.S.cfg.aim!=="none"?RM(e,r,s):null,r?qi(L.S.b.filter(a=>a!==r),r.x,r.z,Math.atan2(r.z-s.z,r.x-s.x)).d:9),st.ringColor(L.mode==="free"||!r||$i(L.S,s.id)),st.cue(1,e,it.ang,.012+it.p*.3,it.a,it.b,Vl()),st.halo(null)}else st.cue(0),st.aim(null),st.halo(Oe?oi?.o:e,Oe||Ei(L.S,e.x,e.z))}{let e=L&&at!=="menu"&&at!=="over"&&!Me()&&!Da&&(at==="think"||at==="aim"||at==="run"&&!Xt.mine&&Xt.t<.8),i=e?Yu():-1;at!=="think"&&at!=="run"&&(Ri=null),st.shooter(e?Xp(i):null,e?{c:at==="run"?Xt.c:Re(),ang:at==="run"?re.shot.ang:Ri?Ri.ang:it.ang}:null)}if(CM(t),st.calls(at==="aim"&&Ci()||at==="run"&&re.shot.k!=null||at==="think"&&it.k!=null,at==="run"?re.shot.k:it.k,n),at==="aim"&&Ci()&&it.k==null&&ae(),Ir&&L&&(at==="aim"||at==="place"||at==="replay")){let e=Ir-Date.now(),i=Ve("clk"),s=Math.ceil(e/1e3);i&&(i.style.transform=`scaleX(${ce(e/1e3/L.S.cfg.clock,0,1)})`,i.classList.toggle("low",e<8e3)),s!==Dp&&s<=5&&s>0&&(Dp=s,kn("tick")),e<=(Dt&&!Me()?-1500:0)&&!(L.mode==="net"&&!Dt)&&(Ir=0,at==="replay"&&Ha(!0),fn=null,lM())}wa+=(Ua-wa)*(1-Math.exp(-t*8)),Math.abs(wa)>.01&&Tt.on?(Ga(wa*.95*t),ae()):Ua||(wa=0),at!=="menu"&&mM(n),st.people(t)&&ae(),EM(n,t),AM(),!((at==="menu"||at==="over")&&(n-Up<30||n-em>6e4))&&(Up=n,(n-Nl<700||Ae&&!Ae.file)&&(st.render(n/1e3),Ra=t>.022&&at!=="menu"&&at!=="over"?Ra+1:Math.max(0,Ra-1),Lu+=(t-Lu)*.05,Ra>40&&(Ra=0,st.slower(Lu>.042)&&(st.render(n/1e3),ae()))))}var im=()=>{let n=navigator.standalone&&innerWidth<innerHeight?screen.height-innerHeight:0;Ln=innerHeight+(n>0&&n<100?n:0),es.style.height=Ln+"px",document.documentElement.style.height=document.body.style.height=Ln>innerHeight?Ln+"px":"",st.size(innerWidth,Ln),La=!0,ae()};addEventListener("resize",im);document.addEventListener("visibilitychange",()=>{ae(),document.hidden||Rs()});document.addEventListener("touchstart",n=>{n.cancelable&&n.target.closest?.("#walk,#pow,#big,#cv")&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());var Ca=null;setInterval(()=>{L&&!document.hidden&&!Ca&&navigator.wakeLock&&(Ca=1,navigator.wakeLock.request("screen").then(n=>{Ca=n,n.addEventListener("release",()=>Ca=null)}).catch(()=>{setTimeout(()=>Ca=null,6e4)}))},5e3);st.cue(0);st.aim(null);st.halo(null);es.addEventListener("webglcontextlost",n=>{n.preventDefault(),Np();let t=Date.now();t-pe.get("lost",0)>3e4?(pe.set("lost",t),location.reload()):Ce("الجهاز ضغط على الرسم. افتح الصفحة من جديد.",1,9e3)});var ns=n=>st.setup(n).then(t=>{t&&(Ve("cv").className="rdy"),ae()}).catch(()=>{Ce("ما كملت صور الطاولة. نحاول مرة ثانية…",0,4e3),setTimeout(()=>ns(L?L.S.cfg:ke),4e3)});im();qp();ns(ke);en(Sa?"room":"menu");requestAnimationFrame(nm);["localhost","127.0.0.1"].includes(location.hostname)&&(window.T={get M(){return L},get ph(){return at},get aim(){return it},get rep(){return re},get H(){return Dt},get rec(){return Ae},get run(){return Xt},shoot:Va,think:Su,A:Na,G:st,canPlace:Ei,apply:Bp,turn:Kn,set M_(n){n(L)}});
