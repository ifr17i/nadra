{let n=r=>r&&r.nodeType===3?r.parentElement:r,t=r=>!!n(r)?.closest?.("input,textarea"),e=r=>!!n(r)?.closest?.("a,button,label,select,summary,[role=button],[onclick]"),i=document.createElement("style");i.textContent="*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}",document.head.append(i);for(let r of["selectstart","contextmenu","dragstart"])document.addEventListener(r,a=>{t(a.target)||a.preventDefault()},!0);document.addEventListener("selectionchange",()=>{let r=getSelection();r&&!r.isCollapsed&&!t(document.activeElement)&&!t(r.anchorNode)&&r.removeAllRanges()});let s=0;document.addEventListener("touchend",r=>{let a=r.timeStamp-s;s=r.timeStamp,a<400&&r.cancelable&&!t(r.target)&&!e(r.target)&&getComputedStyle(n(r.target)).cursor!=="pointer"&&r.preventDefault()},{passive:!1})}var bm=0,vf=1,Sm=2;var Fd=1,wm=2,Gi=3,ls=0,Fn=1,Dn=2,as=0,Tr=1,Zo=2,_f=3,yf=4,Tm=5,Ls=100,Em=101,Am=102,Rm=103,Cm=104,Im=200,Pm=201,Lm=202,Dm=203,qc=204,$c=205,Um=206,Nm=207,zm=208,Fm=209,Om=210,Bm=211,km=212,Vm=213,Hm=214,Yc=0,Zc=1,Jc=2,Cr=3,Kc=4,jc=5,Qc=6,th=7,Od=0,Gm=1,Wm=2,Ai=0,Xm=1,qm=2,$m=3,Ym=4,Zm=5,Jm=6,Km=7,Mf="attached",jm="detached",Bd=300,Ir=301,Pr=302,Ma=303,eh=304,wl=306,Yn=1e3,Ns=1001,nh=1002,$n=1003,Qm=1004;var mo=1005;var Un=1006,lc=1007;var zs=1008;var qi=1009,kd=1010,Vd=1011,ba=1012,gu=1013,$i=1014,qn=1015,Ws=1016,xu=1017,vu=1018,Lr=1020,Hd=35902,Gd=1021,Wd=1022,Nn=1023,Xd=1024,qd=1025,Er=1026,Dr=1027,_u=1028,yu=1029,$d=1030,Mu=1031;var bu=1033,Wo=33776,Xo=33777,qo=33778,$o=33779,ih=35840,sh=35841,rh=35842,ah=35843,oh=36196,lh=37492,ch=37496,hh=37808,uh=37809,fh=37810,dh=37811,ph=37812,mh=37813,gh=37814,xh=37815,vh=37816,_h=37817,yh=37818,Mh=37819,bh=37820,Sh=37821,Yo=36492,wh=36494,Th=36495,Yd=36283,Eh=36284,Ah=36285,Rh=36286;var Jo=2300,Ch=2301,cc=2302,bf=2400,Sf=2401,wf=2402;var t0=3200,e0=3201;var Zd=0,n0=1,Ei="",sn="srgb",Ii="srgb-linear",Tl="linear",Ie="srgb";var lr=7680;var Tf=519,i0=512,s0=513,r0=514,Jd=515,a0=516,o0=517,l0=518,c0=519,Ef=35044;var Af="300 es",Wi=2e3,Ko=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,Ih=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function pn(n,t,e){return Math.max(t,Math.min(e,n))}function h0(n,t){return(n%t+t)%t}function uc(n,t,e){return(1-e)*n+e*t}function oa(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ln(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],x=i[8],g=s[0],d=s[3],m=s[6],y=s[1],M=s[4],v=s[7],S=s[2],E=s[5],C=s[8];return r[0]=a*g+o*y+l*S,r[3]=a*d+o*M+l*E,r[6]=a*m+o*v+l*C,r[1]=c*g+h*y+u*S,r[4]=c*d+h*M+u*E,r[7]=c*m+h*v+u*C,r[2]=f*g+p*y+x*S,r[5]=f*d+p*M+x*E,r[8]=f*m+p*v+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,x=e*u+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fc.makeScale(t,e)),this}rotate(t){return this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fc=new ie;function Kd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function u0(){let n=jo("canvas");return n.style.display="block",n}var Rf={};function ga(n){n in Rf||(Rf[n]=!0,console.warn(n))}function f0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function d0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function p0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _e={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=Ar(n.r),n.g=Ar(n.g),n.b=Ar(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ei?Tl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cf=[.64,.33,.3,.6,.15,.06],If=[.2126,.7152,.0722],Pf=[.3127,.329],Lf=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[Ii]:{primaries:Cf,whitePoint:Pf,transfer:Tl,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:If,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:Cf,whitePoint:Pf,transfer:Ie,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:If,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var cr,Ph=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cr===void 0&&(cr=jo("canvas")),cr.width=t.width,cr.height=t.height;let i=cr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function dc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ph.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,mn=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ns,s=Ns,r=Un,a=zs,o=Nn,l=qi,c=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Xs(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yn:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case nh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yn:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case nh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Bd;mn.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],g=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(p+1)/2,S=(m+1)/2,E=(h+f)/4,C=(u+g)/4,P=(x+d)/4;return M>v&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=C/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=P/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=P/r),this.set(i,s,r,e),this}let y=Math.sqrt((d-x)*(d-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(d-x)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lh=class extends cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Lh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},tl=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dh=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==f||c!==p||h!==x){let d=1-o,m=l*f+c*p+h*x+u*g,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let S=Math.sqrt(M),E=Math.atan2(S,m*y);d=Math.sin(d*E)/S,o=Math.sin(o*E)/S}let v=o*y;if(l=l*d+f*v,c=c*d+p*v,h=h*d+x*v,u=u*d+g*v,d===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*p-c*f,t[e+1]=l*x+h*f+c*u-o*p,t[e+2]=c*x+h*p+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new z,Uf=new Zn,Ri=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),xo.subVectors(this.max,la),hr.subVectors(t.a,la),ur.subVectors(t.b,la),fr.subVectors(t.c,la),ts.subVectors(ur,hr),es.subVectors(fr,ur),Ts.subVectors(hr,fr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ts.z,Ts.y,ts.z,0,-ts.x,es.z,0,-es.x,Ts.z,0,-Ts.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ts.y,Ts.x,0];return!mc(e,hr,ur,fr,xo)||(e=[1,0,0,0,1,0,0,0,1],!mc(e,hr,ur,fr,xo))?!1:(vo.crossVectors(ts,es),e=[vo.x,vo.y,vo.z],mc(e,hr,ur,fr,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Oi=[new z,new z,new z,new z,new z,new z,new z,new z],fi=new z,go=new Ri,hr=new z,ur=new z,fr=new z,ts=new z,es=new z,Ts=new z,la=new z,xo=new z,vo=new z,Es=new z;function mc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var x0=new Ri,ca=new z,gc=new z,Sn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):x0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(gc)),this.expandByPoint(ca.copy(t.center).sub(gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new z,xc=new z,_o=new z,ns=new z,vc=new z,yo=new z,_c=new z,Ur=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xc.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),ns.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=ns.dot(this.direction),l=-ns.dot(_o),c=ns.lengthSq(),h=Math.abs(1-a*a),u,f,p,x;if(h>0)if(u=a*l-o,f=a*o-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xc).addScaledVector(_o,f),p}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){vc.subVectors(e,t),yo.subVectors(i,t),_c.crossVectors(vc,yo);let a=this.direction.dot(_c),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ns.subVectors(this.origin,t);let l=o*this.direction.dot(yo.crossVectors(ns,yo));if(l<0)return null;let c=o*this.direction.dot(vc.cross(ns));if(c<0||l+c>a)return null;let h=-o*ns.dot(_c);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,x,g,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,x,g,d)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,x,g,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=x,m[11]=g,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,x=c*h,g=c*u;e[0]=f+g*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,x=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,p=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,_0)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),is.crossVectors(i,Wn),is.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),is.crossVectors(i,Wn)),is.normalize(),Mo.crossVectors(Wn,is),s[0]=is.x,s[4]=Mo.x,s[8]=Wn.x,s[1]=is.y,s[5]=Mo.y,s[9]=Wn.y,s[2]=is.z,s[6]=Mo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],x=i[2],g=i[6],d=i[10],m=i[14],y=i[3],M=i[7],v=i[11],S=i[15],E=s[0],C=s[4],P=s[8],b=s[12],_=s[1],L=s[5],W=s[9],N=s[13],X=s[2],j=s[6],K=s[10],k=s[14],D=s[3],$=s[7],rt=s[11],dt=s[15];return r[0]=a*E+o*_+l*X+c*D,r[4]=a*C+o*L+l*j+c*$,r[8]=a*P+o*W+l*K+c*rt,r[12]=a*b+o*N+l*k+c*dt,r[1]=h*E+u*_+f*X+p*D,r[5]=h*C+u*L+f*j+p*$,r[9]=h*P+u*W+f*K+p*rt,r[13]=h*b+u*N+f*k+p*dt,r[2]=x*E+g*_+d*X+m*D,r[6]=x*C+g*L+d*j+m*$,r[10]=x*P+g*W+d*K+m*rt,r[14]=x*b+g*N+d*k+m*dt,r[3]=y*E+M*_+v*X+S*D,r[7]=y*C+M*L+v*j+S*$,r[11]=y*P+M*W+v*K+S*rt,r[15]=y*b+M*N+v*k+S*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],g=t[7],d=t[11],m=t[15];return x*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+g*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+d*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+m*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],g=t[13],d=t[14],m=t[15],y=u*d*c-g*f*c+g*l*p-o*d*p-u*l*m+o*f*m,M=x*f*c-h*d*c-x*l*p+a*d*p+h*l*m-a*f*m,v=h*g*c-x*u*c+x*o*p-a*g*p-h*o*m+a*u*m,S=x*u*l-h*g*l-x*o*f+a*g*f+h*o*d-a*u*d,E=e*y+i*M+s*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=y*C,t[1]=(g*f*r-u*d*r-g*s*p+i*d*p+u*s*m-i*f*m)*C,t[2]=(o*d*r-g*l*r+g*s*c-i*d*c-o*s*m+i*l*m)*C,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*C,t[4]=M*C,t[5]=(h*d*r-x*f*r+x*s*p-e*d*p-h*s*m+e*f*m)*C,t[6]=(x*l*r-a*d*r-x*s*c+e*d*c+a*s*m-e*l*m)*C,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*C,t[8]=v*C,t[9]=(x*u*r-h*g*r-x*i*p+e*g*p+h*i*m-e*u*m)*C,t[10]=(a*g*r-x*o*r+x*i*c-e*g*c-a*i*m+e*o*m)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*C,t[12]=S*C,t[13]=(h*g*s-x*u*s+x*i*f-e*g*f-h*i*d+e*u*d)*C,t[14]=(x*o*s-a*g*s-x*i*l+e*g*l+a*i*d-e*o*d)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,x=r*u,g=a*h,d=a*u,m=o*u,y=l*c,M=l*h,v=l*u,S=i.x,E=i.y,C=i.z;return s[0]=(1-(g+m))*S,s[1]=(p+v)*S,s[2]=(x-M)*S,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+m))*E,s[6]=(d+y)*E,s[7]=0,s[8]=(x+M)*C,s[9]=(d-y)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);let c=1/r,h=1/a,u=1/o;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(o===Wi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ko)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Wi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,p=(i+s)*h,x,g;if(o===Wi)x=(a+r)*u,g=-2*u;else if(o===Ko)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},dr=new z,di=new Qt,v0=new z(0,0,0),_0=new z(1,1,1),is=new z,Mo=new z,Wn=new z,Nf=new Qt,zf=new Zn,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Ff=new z,pr=new Zn,ki=new Qt,bo=new z,ha=new z,M0=new z,b0=new Zn,Of=new z(1,0,0),Bf=new z(0,1,0),kf=new z(0,0,1),Vf={type:"added"},S0={type:"removed"},mr={type:"childadded",child:null},yc={type:"childremoved",child:null},On=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Jn,i=new Zn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new ie}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bo.copy(t):bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ha,bo,this.up):ki.lookAt(bo,ha,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(ki),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),mr.child=t,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};On.DEFAULT_UP=new z(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new z,Vi=new z,Mc=new z,Hi=new z,gr=new z,xr=new z,Hf=new z,bc=new z,Sc=new z,wc=new z,Tc=new ue,Ec=new ue,Ac=new ue,Ds=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pi.subVectors(s,e),Vi.subVectors(i,e),Mc.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(Vi),l=pi.dot(Mc),c=Vi.dot(Vi),h=Vi.dot(Mc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Tc.setScalar(0),Ec.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,i),Ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(Ac,r.z),a}static isFrontFacing(t,e,i,s){return pi.subVectors(i,e),Vi.subVectors(t,e),pi.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,i),xr.subVectors(r,i),bc.subVectors(t,i);let l=gr.dot(bc),c=xr.dot(bc);if(l<=0&&c<=0)return e.copy(i);Sc.subVectors(t,s);let h=gr.dot(Sc),u=xr.dot(Sc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(gr,a);wc.subVectors(t,r);let p=gr.dot(wc),x=xr.dot(wc);if(x>=0&&p<=x)return e.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(xr,o);let d=h*x-p*u;if(d<=0&&u-h>=0&&p-x>=0)return Hf.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Hf,o);let m=1/(d+g+f);return a=g*m,o=f*m,e.copy(i).addScaledVector(gr,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},So={h:0,s:0,l:0};function Rc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=h0(t,1),e=pn(e,0,1),i=pn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Rc(a,r,t+1/3),this.g=Rc(a,r,t),this.b=Rc(a,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return _e.fromWorkingColorSpace(Mn.copy(this),t),Math.round(pn(Mn.r*255,0,255))*65536+Math.round(pn(Mn.g*255,0,255))*256+Math.round(pn(Mn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(Mn.copy(this),e);let i=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=sn){_e.fromWorkingColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,s=Mn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(So);let i=uc(ss.h,So.h,e),s=uc(ss.s,So.s,e),r=uc(ss.l,So.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new $t;$t.NAMES=jd;var w0=0,hs=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Xs(),this.name="",this.blending=Tr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=$c,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new z,wo=new bt,Ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ef,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=oa(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ln(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oa(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oa(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oa(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),i=Ln(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),i=Ln(i,this.array),s=Ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),i=Ln(i,this.array),s=Ln(s,this.array),r=Ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ef&&(t.usage=this.usage),t}};var el=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nl=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},T0=0,Qn=new Qt,Cc=new On,vr=new z,Xn=new Ri,ua=new Ri,dn=new z,Ye=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?nl:el)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Xn.min,ua.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,ua.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(ua.min),Xn.expandByPoint(ua.max))}Xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(t,c),dn.add(vr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new z,l[P]=new z;let c=new z,h=new z,u=new z,f=new bt,p=new bt,x=new bt,g=new z,d=new z;function m(P,b,_){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(L),d.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),o[P].add(g),o[b].add(g),o[_].add(g),l[P].add(d),l[b].add(d),l[_].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,b=y.length;P<b;++P){let _=y[P],L=_.start,W=_.count;for(let N=L,X=L+W;N<X;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new z,v=new z,S=new z,E=new z;function C(P){S.fromBufferAttribute(s,P),E.copy(S);let b=o[P];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(E,b);let L=v.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,b=y.length;P<b;++P){let _=y[P],L=_.start,W=_.count;for(let N=L,X=L+W;N<X;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),g=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let g=0,d=l.length;g<d;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let m=0;m<h;m++)f[x++]=c[p++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new Qt,As=new Ur,To=new Sn,Wf=new z,Eo=new z,Ao=new z,Ro=new z,Ic=new z,Co=new z,Xf=new z,Io=new z,le=class extends On{constructor(t=new Ye,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ic.fromBufferAttribute(u,t),a?Co.addScaledVector(Ic,h):Co.addScaledVector(Ic.sub(e),h))}e.add(Co)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(To.containsPoint(As.origin)===!1&&(As.intersectSphere(To,Wf)===null||As.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),As.copy(t.ray).applyMatrix4(Gf),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let d=f[x],m=a[d.materialIndex],y=Math.max(d.start,p.start),M=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let v=y,S=M;v<S;v+=3){let E=o.getX(v),C=o.getX(v+1),P=o.getX(v+2);s=Po(this,m,t,i,c,h,u,E,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let d=x,m=g;d<m;d+=3){let y=o.getX(d),M=o.getX(d+1),v=o.getX(d+2);s=Po(this,a,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let d=f[x],m=a[d.materialIndex],y=Math.max(d.start,p.start),M=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let v=y,S=M;v<S;v+=3){let E=v,C=v+1,P=v+2;s=Po(this,m,t,i,c,h,u,E,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let d=x,m=g;d<m;d+=3){let y=d,M=d+1,v=d+2;s=Po(this,a,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function E0(n,t,e,i,s,r,a,o){let l;if(t.side===Fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:n}}function Po(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Ro);let h=E0(n,t,e,i,Eo,Ao,Ro,Xf);if(h){let u=new z;Ds.getBarycoord(Xf,Eo,Ao,Ro,u),s&&(h.uv=Ds.getInterpolatedAttribute(s,o,l,c,u,new bt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,o,l,c,u,new bt)),a&&(h.normal=Ds.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};Ds.getNormal(Eo,Ao,Ro,f.normal),h.face=f,h.barycoord=u}return h}var us=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function x(g,d,m,y,M,v,S,E,C,P,b){let _=v/C,L=S/P,W=v/2,N=S/2,X=E/2,j=C+1,K=P+1,k=0,D=0,$=new z;for(let rt=0;rt<K;rt++){let dt=rt*L-N;for(let nt=0;nt<j;nt++){let St=nt*_-W;$[g]=St*y,$[d]=dt*M,$[m]=X,c.push($.x,$.y,$.z),$[g]=0,$[d]=0,$[m]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(nt/C),u.push(1-rt/P),k+=1}}for(let rt=0;rt<P;rt++)for(let dt=0;dt<C;dt++){let nt=f+dt+j*rt,St=f+dt+j*(rt+1),O=f+(dt+1)+j*(rt+1),lt=f+(dt+1)+j*rt;l.push(nt,St,lt),l.push(St,O,lt),D+=6}o.addGroup(p,D,b),p+=D,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=Nr(n[e]);for(let s in i)t[s]=i[s]}return t}function A0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var R0={clone:Nr,merge:En},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=A0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},il=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new z,qf=new bt,$f=new bt,bn=class extends il{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ih*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ih*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,qf,$f),e.subVectors($f,qf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,yr=1,Uh=class extends On{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(_r,yr,t,e);s.layers=this.layers,this.add(s);let r=new bn(_r,yr,t,e);r.layers=this.layers,this.add(r);let a=new bn(_r,yr,t,e);a.layers=this.layers,this.add(a);let o=new bn(_r,yr,t,e);o.layers=this.layers,this.add(o);let l=new bn(_r,yr,t,e);l.layers=this.layers,this.add(l);let c=new bn(_r,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},sl=class extends mn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ir,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nh=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:as});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===zs&&(e.minFilter=Un),new Uh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Pc=new z,P0=new z,L0=new ie,mi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Pc.subVectors(i,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Pc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||L0.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new Sn,Lo=new z,wa=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],x=s[9],g=s[10],d=s[11],m=s[12],y=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,d-p,v-m).normalize(),i[1].setComponents(l+r,f+c,d+p,v+m).normalize(),i[2].setComponents(l+a,f+h,d+x,v+y).normalize(),i[3].setComponents(l-a,f-h,d-x,v-y).normalize(),i[4].setComponents(l-o,f-u,d-g,v-M).normalize(),e===Wi)i[5].setComponents(l+o,f+u,d+g,v+M).normalize();else if(e===Ko)i[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function D0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ci=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],x=[],g=[],d=[];for(let m=0;m<h;m++){let y=m*f-a;for(let M=0;M<c;M++){let v=M*u-r;x.push(v,-y,0),g.push(0,0,1),d.push(M/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),E=y+1+c*m;p.push(M,v,E),p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},U0=`#ifdef USE_ALPHAHASH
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
}`,re={alphahash_fragment:U0,alphahash_pars_fragment:N0,alphamap_fragment:z0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:k0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:$0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:j0,color_fragment:Q0,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:vg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:bg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ug,lights_fragment_end:Ng,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:$g,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:jg,normal_pars_fragment:Qg,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ex,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Ix,uv_vertex:Px,worldpos_vertex:Lx,background_vert:Dx,background_frag:Ux,backgroundCube_vert:Nx,backgroundCube_frag:zx,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:kx,distanceRGBA_vert:Vx,distanceRGBA_frag:Hx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:$x,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:tv,meshphong_vert:ev,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:av,points_vert:ov,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:uv,sprite_frag:fv},Lt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ti={basic:{uniforms:En([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:En([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:En([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:En([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:En([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:En([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:En([Lt.points,Lt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:En([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:En([Lt.common,Lt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:En([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:En([Lt.sprite,Lt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:En([Lt.common,Lt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:En([Lt.lights,Lt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ti.physical={uniforms:En([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Do={r:0,b:0,g:0},Cs=new Jn,dv=new Qt;function pv(n,t,e,i,s,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1,v=x(y);v===null?m(o,l):v&&v.isColor&&(m(v,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(y,M){let v=x(M);v&&(v.isCubeTexture||v.mapping===wl)?(h===void 0&&(h=new le(new us(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Nr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(M.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(Cs)),h.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new le(new Ci(2,2),new Kn({name:"BackgroundMaterial",uniforms:Nr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB(Do,Qd(n)),i.buffers.color.setClear(Do.r,Do.g,Do.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:g,addToRenderList:d}}function mv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(_,L,W,N,X){let j=!1,K=u(N,W,L);r!==K&&(r=K,c(r.object)),j=p(_,N,W,X),j&&x(_,N,W,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(_,L,W,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,L,W){let N=W.wireframe===!0,X=i[_.id];X===void 0&&(X={},i[_.id]=X);let j=X[L.id];j===void 0&&(j={},X[L.id]=j);let K=j[N];return K===void 0&&(K=f(l()),j[N]=K),K}function f(_){let L=[],W=[],N=[];for(let X=0;X<e;X++)L[X]=0,W[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:N,object:_,attributes:{},index:null}}function p(_,L,W,N){let X=r.attributes,j=L.attributes,K=0,k=W.getAttributes();for(let D in k)if(k[D].location>=0){let rt=X[D],dt=j[D];if(dt===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor)),rt===void 0||rt.attribute!==dt||dt&&rt.data!==dt.data)return!0;K++}return r.attributesNum!==K||r.index!==N}function x(_,L,W,N){let X={},j=L.attributes,K=0,k=W.getAttributes();for(let D in k)if(k[D].location>=0){let rt=j[D];rt===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor));let dt={};dt.attribute=rt,rt&&rt.data&&(dt.data=rt.data),X[D]=dt,K++}r.attributes=X,r.attributesNum=K,r.index=N}function g(){let _=r.newAttributes;for(let L=0,W=_.length;L<W;L++)_[L]=0}function d(_){m(_,0)}function m(_,L){let W=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;W[_]=1,N[_]===0&&(n.enableVertexAttribArray(_),N[_]=1),X[_]!==L&&(n.vertexAttribDivisor(_,L),X[_]=L)}function y(){let _=r.newAttributes,L=r.enabledAttributes;for(let W=0,N=L.length;W<N;W++)L[W]!==_[W]&&(n.disableVertexAttribArray(W),L[W]=0)}function M(_,L,W,N,X,j,K){K===!0?n.vertexAttribIPointer(_,L,W,X,j):n.vertexAttribPointer(_,L,W,N,X,j)}function v(_,L,W,N){g();let X=N.attributes,j=W.getAttributes(),K=L.defaultAttributeValues;for(let k in j){let D=j[k];if(D.location>=0){let $=X[k];if($===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),$!==void 0){let rt=$.normalized,dt=$.itemSize,nt=t.get($);if(nt===void 0)continue;let St=nt.buffer,O=nt.type,lt=nt.bytesPerElement,yt=O===n.INT||O===n.UNSIGNED_INT||$.gpuType===gu;if($.isInterleavedBufferAttribute){let et=$.data,Et=et.stride,F=$.offset;if(et.isInstancedInterleavedBuffer){for(let U=0;U<D.locationSize;U++)m(D.location+U,et.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let U=0;U<D.locationSize;U++)d(D.location+U);n.bindBuffer(n.ARRAY_BUFFER,St);for(let U=0;U<D.locationSize;U++)M(D.location+U,dt/D.locationSize,O,rt,Et*lt,(F+dt/D.locationSize*U)*lt,yt)}else{if($.isInstancedBufferAttribute){for(let et=0;et<D.locationSize;et++)m(D.location+et,$.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let et=0;et<D.locationSize;et++)d(D.location+et);n.bindBuffer(n.ARRAY_BUFFER,St);for(let et=0;et<D.locationSize;et++)M(D.location+et,dt/D.locationSize,O,rt,dt*lt,dt/D.locationSize*et*lt,yt)}}else if(K!==void 0){let rt=K[k];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(D.location,rt);break;case 3:n.vertexAttrib3fv(D.location,rt);break;case 4:n.vertexAttrib4fv(D.location,rt);break;default:n.vertexAttrib1fv(D.location,rt)}}}}y()}function S(){P();for(let _ in i){let L=i[_];for(let W in L){let N=L[W];for(let X in N)h(N[X].object),delete N[X];delete L[W]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let L=i[_.id];for(let W in L){let N=L[W];for(let X in N)h(N[X].object),delete N[X];delete L[W]}delete i[_.id]}function C(_){for(let L in i){let W=i[L];if(W[_.id]===void 0)continue;let N=W[_.id];for(let X in N)h(N[X].object),delete N[X];delete W[_.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:d,disableUnusedAttributes:y}}function gv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Nn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qn&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function vv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,g=u.clipIntersection,d=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let y=r?0:i,M=y*4,v=m.clippingState||null;l.value=v,v=h(x,f,M,p);for(let S=0;S!==M;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,x){let g=u!==null?u.length:0,d=null;if(g!==0){if(d=l.value,x!==!0||d===null){let m=p+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<m)&&(d=new Float32Array(m));for(let M=0,v=p;M!==g;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(d,v),d[v+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function _v(n){let t=new WeakMap;function e(a,o){return o===Ma?a.mapping=Ir:o===eh&&(a.mapping=Pr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ma||o===eh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Nh(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ta=class extends il{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,Yf=[.125,.215,.35,.446,.526,.582],Us=20,Lc=new Ta,Zf=new $t,Dc=null,Uc=0,Nc=0,zc=!1,Ps=(1+Math.sqrt(5))/2,Mr=1/Ps,Jf=[new z(-Ps,Mr,0),new z(Ps,Mr,0),new z(-Mr,0,Ps),new z(Mr,0,Ps),new z(0,Ps,-Mr),new z(0,Ps,Mr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dc,Uc,Nc),this._renderer.xr.enabled=zc,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Ws,format:Nn,colorSpace:Ii,depthBuffer:!1},s=Kf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=Mv(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Lc)}_sceneToCubeUV(t,e,i,s){let o=new bn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Zf),h.toneMapping=Ai,h.autoClear=!1;let p=new ti({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),x=new le(new us,p),g=!1,d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,g=!0):(p.color.copy(Zf),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let M=this._cubeSize;Uo(s,y*M,m>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ir||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Uo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Lc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Us-1),g=r/x,d=isFinite(r)?1+Math.floor(h*g):Us;d>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Us}`);let m=[],y=0;for(let C=0;C<Us;++C){let P=C/g,b=Math.exp(-P*P/2);m.push(b),C===0?y+=b:C<d&&(y+=2*b)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-i;let v=this._sizeLods[s],S=3*v*(s>M-Sr?s-M+Sr:0),E=4*(this._cubeSize-v);Uo(e,S,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Lc)}};function yv(n){let t=[],e=[],i=[],s=n,r=n-Sr+1+Yf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Sr?l=Yf[a-n+Sr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,d=2,m=1,y=new Float32Array(g*x*p),M=new Float32Array(d*x*p),v=new Float32Array(m*x*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,P=E>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(b,g*x*E),M.set(f,d*x*E);let _=[E,E,E,E,E,E];v.set(_,m*x*E)}let S=new Ye;S.setAttribute("position",new Ke(y,g)),S.setAttribute("uv",new Ke(M,d)),S.setAttribute("faceIndex",new Ke(v,m)),t.push(S),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Kf(n,t,e){let i=new gi(n,t,e);return i.texture.mapping=wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mv(n,t,e){let i=new Float32Array(Us),s=new z(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function jf(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Qf(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function bv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ma||l===eh,h=l===Ir||l===Pr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new zr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new zr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Sv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ga("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wv(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let g=f.morphAttributes[x];for(let d=0,m=g.length;d<m;d++)t.remove(g[d])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)t.update(f[x],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let d=0,m=g.length;d<m;d++)t.update(g[d],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let M=0,v=y.length;M<v;M+=3){let S=y[M+0],E=y[M+1],C=y[M+2];f.push(S,E,E,C,C,S)}}else if(x!==void 0){let y=x.array;g=x.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let S=M+0,E=M+1,C=M+2;f.push(S,E,E,C,C,S)}}else return;let d=new(Kd(f)?nl:el)(f,1);d.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,d)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,f*a,x),e.update(p,i,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,x);let d=0;for(let m=0;m<x;m++)d+=p[m];e.update(d,i,1)}function u(f,p,x,g){if(x===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f.length;m++)c(f[m]/a,p[m],g[m]);else{d.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,g,0,x);let m=0;for(let y=0;y<x;y++)m+=p[y]*g[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ev(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Av(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;p===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*S*4*u),C=new tl(E,v,S,u);C.type=qn,C.needsUpdate=!0;let P=M*4;for(let _=0;_<u;_++){let L=d[_],W=m[_],N=y[_],X=v*S*4*_;for(let j=0;j<L.count;j++){let K=j*P;p===!0&&(s.fromBufferAttribute(L,j),E[X+K+0]=s.x,E[X+K+1]=s.y,E[X+K+2]=s.z,E[X+K+3]=0),x===!0&&(s.fromBufferAttribute(W,j),E[X+K+4]=s.x,E[X+K+5]=s.y,E[X+K+6]=s.z,E[X+K+7]=0),g===!0&&(s.fromBufferAttribute(N,j),E[X+K+8]=s.x,E[X+K+9]=s.y,E[X+K+10]=s.z,E[X+K+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new bt(v,S)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Rv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fr=class extends mn{constructor(t,e,i,s,r,a,o,l,c,h=Er){if(h!==Er&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Er&&(i=$i),i===void 0&&h===Dr&&(i=Lr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ep=new mn,td=new Fr(1,1),np=new tl,ip=new Dh,sp=new sl,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function Hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function El(n,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;rd.set(i),n.uniformMatrix2fv(this.addr,!1,rd),un(e,i)}}function Uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;sd.set(i),n.uniformMatrix3fv(this.addr,!1,sd),un(e,i)}}function Nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;id.set(i),n.uniformMatrix4fv(this.addr,!1,id),un(e,i)}}function zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(td.compareFunction=Jd,r=td):r=ep,e.setTexture2D(t||r,s)}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ip,s)}function qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||sp,s)}function $v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||np,s)}function Yv(n){switch(n){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return zv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return Vv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return $v}}function Zv(n,t){n.uniform1fv(this.addr,t)}function Jv(n,t){let e=Hr(t,this.size,2);n.uniform2fv(this.addr,e)}function Kv(n,t){let e=Hr(t,this.size,3);n.uniform3fv(this.addr,e)}function jv(n,t){let e=Hr(t,this.size,4);n.uniform4fv(this.addr,e)}function Qv(n,t){let e=Hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function t_(n,t){let e=Hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function e_(n,t){let e=Hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function n_(n,t){n.uniform1iv(this.addr,t)}function i_(n,t){n.uniform2iv(this.addr,t)}function s_(n,t){n.uniform3iv(this.addr,t)}function r_(n,t){n.uniform4iv(this.addr,t)}function a_(n,t){n.uniform1uiv(this.addr,t)}function o_(n,t){n.uniform2uiv(this.addr,t)}function l_(n,t){n.uniform3uiv(this.addr,t)}function c_(n,t){n.uniform4uiv(this.addr,t)}function h_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ep,r[a])}function u_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ip,r[a])}function f_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sp,r[a])}function d_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||np,r[a])}function p_(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function ad(n,t){n.seq.push(t),n.map[t.id]=t}function m_(n,t,e){let i=n.name,s=i.length;for(Fc.lastIndex=0;;){let r=Fc.exec(i),a=Fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ad(e,c===void 0?new zh(o,n,t):new Fh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Oh(o),ad(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);m_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function od(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var g_=37297,x_=0;function v_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ld=new ie;function __(n){_e._getMatrix(ld,_e.workingColorSpace,n);let t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case Tl:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v_(n.getShaderSource(t),a)}else return s}function y_(n,t){let e=__(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M_(n,t){let e;switch(t){case Xm:e="Linear";break;case qm:e="Reinhard";break;case $m:e="Cineon";break;case Ym:e="ACESFilmic";break;case Jm:e="AgX";break;case Km:e="Neutral";break;case Zm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new z;function b_(){_e.getLuminanceCoefficients(No);let n=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function w_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function T_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function xa(n){return n!==""}function hd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(E_,R_)}var A_=new Map;function R_(n,t){let e=re[t];if(e===void 0){let i=A_.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bh(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(n){return n.replace(C_,I_)}function I_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function P_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===wm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function L_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case Pr:t="ENVMAP_TYPE_CUBE";break;case wl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(t="ENVMAP_MODE_REFRACTION"),t}function U_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Od:t="ENVMAP_BLENDING_MULTIPLY";break;case Gm:t="ENVMAP_BLENDING_MIX";break;case Wm:t="ENVMAP_BLENDING_ADD";break}return t}function N_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function z_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P_(e),c=L_(e),h=D_(e),u=U_(e),f=N_(e),p=S_(e),x=w_(r),g=s.createProgram(),d,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(xa).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(d=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?re.tonemapping_pars_fragment:"",e.toneMapping!==Ai?M_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,y_("linearToOutputTexel",e.outputColorSpace),b_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=Bh(a),a=hd(a,e),a=ud(a,e),o=Bh(o),o=hd(o,e),o=ud(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+d+a,v=y+m+o,S=od(s,s.VERTEX_SHADER,M),E=od(s,s.FRAGMENT_SHADER,v);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(L){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(g).trim(),N=s.getShaderInfoLog(S).trim(),X=s.getShaderInfoLog(E).trim(),j=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let k=cd(s,S,"vertex"),D=cd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+k+`
`+D)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(N===""||X==="")&&(K=!1);K&&(L.diagnostics={runnable:j,programLog:W,vertexShader:{log:N,prefix:d},fragmentShader:{log:X,prefix:m}})}s.deleteShader(S),s.deleteShader(E),P=new Rr(s,g),b=T_(s,g)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(g,g_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var F_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vh(t),e.set(t,i)),i}},Vh=class{constructor(t){this.id=F_++,this.code=t,this.usedTimes=0}};function O_(n,t,e,i,s,r,a){let o=new Sa,l=new kh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,_,L,W,N){let X=W.fog,j=N.geometry,K=b.isMeshStandardMaterial?W.environment:null,k=(b.isMeshStandardMaterial?e:t).get(b.envMap||K),D=k&&k.mapping===wl?k.image.height:null,$=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dt=rt!==void 0?rt.length:0,nt=0;j.morphAttributes.position!==void 0&&(nt=1),j.morphAttributes.normal!==void 0&&(nt=2),j.morphAttributes.color!==void 0&&(nt=3);let St,O,lt,yt;if($){let be=Ti[$];St=be.vertexShader,O=be.fragmentShader}else St=b.vertexShader,O=b.fragmentShader,l.update(b),lt=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);let et=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),F=N.isInstancedMesh===!0,U=N.isBatchedMesh===!0,G=!!b.map,I=!!b.matcap,V=!!k,A=!!b.aoMap,ct=!!b.lightMap,Z=!!b.bumpMap,ot=!!b.normalMap,ht=!!b.displacementMap,xt=!!b.emissiveMap,ut=!!b.metalnessMap,R=!!b.roughnessMap,w=b.anisotropy>0,J=b.clearcoat>0,at=b.dispersion>0,pt=b.iridescence>0,st=b.sheen>0,Rt=b.transmission>0,Mt=w&&!!b.anisotropyMap,Tt=J&&!!b.clearcoatMap,Bt=J&&!!b.clearcoatNormalMap,gt=J&&!!b.clearcoatRoughnessMap,At=pt&&!!b.iridescenceMap,Ft=pt&&!!b.iridescenceThicknessMap,Wt=st&&!!b.sheenColorMap,Ut=st&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Kt=!!b.specularColorMap,ge=!!b.specularIntensityMap,H=Rt&&!!b.transmissionMap,It=Rt&&!!b.thicknessMap,it=!!b.gradientMap,ft=!!b.alphaMap,Ct=b.alphaTest>0,Dt=!!b.alphaHash,Yt=!!b.extensions,Xe=Ai;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let vn={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:St,fragmentShader:O,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:U,batchingColor:U&&N._colorsTexture!==null,instancing:F,instancingColor:F&&N.instanceColor!==null,instancingMorph:F&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ii,alphaToCoverage:!!b.alphaToCoverage,map:G,matcap:I,envMap:V,envMapMode:V&&k.mapping,envMapCubeUVHeight:D,aoMap:A,lightMap:ct,bumpMap:Z,normalMap:ot,displacementMap:f&&ht,emissiveMap:xt,normalMapObjectSpace:ot&&b.normalMapType===n0,normalMapTangentSpace:ot&&b.normalMapType===Zd,metalnessMap:ut,roughnessMap:R,anisotropy:w,anisotropyMap:Mt,clearcoat:J,clearcoatMap:Tt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:gt,dispersion:at,iridescence:pt,iridescenceMap:At,iridescenceThicknessMap:Ft,sheen:st,sheenColorMap:Wt,sheenRoughnessMap:Ut,specularMap:ee,specularColorMap:Kt,specularIntensityMap:ge,transmission:Rt,transmissionMap:H,thicknessMap:It,gradientMap:it,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:ft,alphaTest:Ct,alphaHash:Dt,combine:b.combine,mapUv:G&&g(b.map.channel),aoMapUv:A&&g(b.aoMap.channel),lightMapUv:ct&&g(b.lightMap.channel),bumpMapUv:Z&&g(b.bumpMap.channel),normalMapUv:ot&&g(b.normalMap.channel),displacementMapUv:ht&&g(b.displacementMap.channel),emissiveMapUv:xt&&g(b.emissiveMap.channel),metalnessMapUv:ut&&g(b.metalnessMap.channel),roughnessMapUv:R&&g(b.roughnessMap.channel),anisotropyMapUv:Mt&&g(b.anisotropyMap.channel),clearcoatMapUv:Tt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&g(b.sheenRoughnessMap.channel),specularMapUv:ee&&g(b.specularMap.channel),specularColorMapUv:Kt&&g(b.specularColorMap.channel),specularIntensityMapUv:ge&&g(b.specularIntensityMap.channel),transmissionMapUv:H&&g(b.transmissionMap.channel),thicknessMapUv:It&&g(b.thicknessMap.channel),alphaMapUv:ft&&g(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ot||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!j.attributes.uv&&(G||ft),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:N.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:nt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:G&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dn,flipSided:b.side===Fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||U)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vn.vertexUv1s=c.has(1),vn.vertexUv2s=c.has(2),vn.vertexUv3s=c.has(3),c.clear(),vn}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)_.push(L),_.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let _=x[b.type],L;if(_){let W=Ti[_];L=R0.clone(W.uniforms)}else L=b.uniforms;return L}function S(b,_){let L;for(let W=0,N=h.length;W<N;W++){let X=h[W];if(X.cacheKey===_){L=X,++L.usedTimes;break}}return L===void 0&&(L=new z_(n,_,b,r),h.push(L)),L}function E(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:P}}function B_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function k_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function md(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,x,g,d){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:d},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=g,m.group=d),t++,m}function o(u,f,p,x,g,d){let m=a(u,f,p,x,g,d);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,f,p,x,g,d){let m=a(u,f,p,x,g,d);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||k_),i.length>1&&i.sort(f||pd),s.length>1&&s.sort(f||pd)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function V_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new md,n.set(i,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function H_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new $t};break;case"SpotLight":e={position:new z,direction:new z,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function G_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var W_=0;function X_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q_(n){let t=new H_,e=G_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Qt,a=new Qt;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,x=0,g=0,d=0,m=0,y=0,M=0,v=0,S=0,E=0,C=0;c.sort(X_);for(let b=0,_=c.length;b<_;b++){let L=c[b],W=L.color,N=L.intensity,X=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=W.r*N,u+=W.g*N,f+=W.b*N;else if(L.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(L.sh.coefficients[K],N);C++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,D=e.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,i.directionalShadow[p]=D,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=L.shadow.matrix,y++}i.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(W).multiplyScalar(N),K.distance=X,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[g]=K;let k=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,k.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[g]=k.matrix,L.castShadow){let D=e.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,i.spotShadow[g]=D,i.spotShadowMap[g]=j,v++}g++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(W).multiplyScalar(N),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[d]=K,d++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let k=L.shadow,D=e.get(L);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,i.pointShadow[x]=D,i.pointShadowMap[x]=j,i.pointShadowMatrix[x]=L.shadow.matrix,M++}i.point[x]=K,x++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(N),K.groundColor.copy(L.groundColor).multiplyScalar(N),i.hemi[m]=K,m++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==g||P.rectAreaLength!==d||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==S||P.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=d,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,P.directionalLength=p,P.pointLength=x,P.spotLength=g,P.rectAreaLength=d,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=S,P.numLightProbes=C,i.version=W_++)}function l(c,h){let u=0,f=0,p=0,x=0,g=0,d=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let M=c[m];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),u++}else if(M.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),p++}else if(M.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:i}}function gd(n){let t=new q_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function $_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gd(n),t.set(s,[o])):r>=a.length?(o=new gd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hh=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gh=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Y_=`void main() {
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
}`;function J_(n,t,e){let i=new wa,s=new bt,r=new bt,a=new ue,o=new Hh({depthPacking:e0}),l=new Gh,c={},h=e.maxTextureSize,u={[ls]:Fn,[Fn]:ls,[Dn]:Dn},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ye;x.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new le(x,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fd;let m=this.type;this.render=function(E,C,P){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),W=n.state;W.setBlending(as),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let N=m!==Gi&&this.type===Gi,X=m===Gi&&this.type!==Gi;for(let j=0,K=E.length;j<K;j++){let k=E[j],D=k.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let $=D.getFrameExtents();if(s.multiply($),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,D.mapSize.y=r.y)),D.map===null||N===!0||X===!0){let dt=this.type!==Gi?{minFilter:$n,magFilter:$n}:{};D.map!==null&&D.map.dispose(),D.map=new gi(s.x,s.y,dt),D.map.texture.name=k.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let rt=D.getViewportCount();for(let dt=0;dt<rt;dt++){let nt=D.getViewport(dt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),W.viewport(a),D.updateMatrices(k,dt),i=D.getFrustum(),v(C,P,D.camera,k,this.type)}D.isPointLightShadow!==!0&&this.type===Gi&&y(D,P),D.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(b,_,L)};function y(E,C){let P=t.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,P,f,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,P,p,g,null)}function M(E,C,P,b){let _=null,L=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)_=L;else if(_=P.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=_.uuid,N=C.uuid,X=c[W];X===void 0&&(X={},c[W]=X);let j=X[N];j===void 0&&(j=_.clone(),X[N]=j,C.addEventListener("dispose",S)),_=j}if(_.visible=C.visible,_.wireframe=C.wireframe,b===Gi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=n.properties.get(_);W.light=P}return _}function v(E,C,P,b,_){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Gi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let N=t.update(E),X=E.material;if(Array.isArray(X)){let j=N.groups;for(let K=0,k=j.length;K<k;K++){let D=j[K],$=X[D.materialIndex];if($&&$.visible){let rt=M(E,$,b,_);E.onBeforeShadow(n,E,C,P,N,rt,D),n.renderBufferDirect(P,null,N,rt,E,D),E.onAfterShadow(n,E,C,P,N,rt,D)}}}else if(X.visible){let j=M(E,X,b,_);E.onBeforeShadow(n,E,C,P,N,j,null),n.renderBufferDirect(P,null,N,j,E,null),E.onAfterShadow(n,E,C,P,N,j,null)}}let W=E.children;for(let N=0,X=W.length;N<X;N++)v(W[N],C,P,b,_)}function S(E){E.target.removeEventListener("dispose",S);for(let P in c){let b=c[P],_=E.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var K_={[Yc]:Zc,[Jc]:Qc,[Kc]:th,[Cr]:jc,[Zc]:Yc,[Qc]:Jc,[th]:Kc,[jc]:Cr};function j_(n,t){function e(){let H=!1,It=new ue,it=null,ft=new ue(0,0,0,0);return{setMask:function(Ct){it!==Ct&&!H&&(n.colorMask(Ct,Ct,Ct,Ct),it=Ct)},setLocked:function(Ct){H=Ct},setClear:function(Ct,Dt,Yt,Xe,vn){vn===!0&&(Ct*=Xe,Dt*=Xe,Yt*=Xe),It.set(Ct,Dt,Yt,Xe),ft.equals(It)===!1&&(n.clearColor(Ct,Dt,Yt,Xe),ft.copy(It))},reset:function(){H=!1,it=null,ft.set(-1,0,0,0)}}}function i(){let H=!1,It=!1,it=null,ft=null,Ct=null;return{setReversed:function(Dt){if(It!==Dt){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Xe=Ct;Ct=null,this.setClear(Xe)}It=Dt},getReversed:function(){return It},setTest:function(Dt){Dt?et(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(Dt){it!==Dt&&!H&&(n.depthMask(Dt),it=Dt)},setFunc:function(Dt){if(It&&(Dt=K_[Dt]),ft!==Dt){switch(Dt){case Yc:n.depthFunc(n.NEVER);break;case Zc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case Qc:n.depthFunc(n.GREATER);break;case th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Dt}},setLocked:function(Dt){H=Dt},setClear:function(Dt){Ct!==Dt&&(It&&(Dt=1-Dt),n.clearDepth(Dt),Ct=Dt)},reset:function(){H=!1,it=null,ft=null,Ct=null,It=!1}}}function s(){let H=!1,It=null,it=null,ft=null,Ct=null,Dt=null,Yt=null,Xe=null,vn=null;return{setTest:function(be){H||(be?et(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(be){It!==be&&!H&&(n.stencilMask(be),It=be)},setFunc:function(be,Hn,hi){(it!==be||ft!==Hn||Ct!==hi)&&(n.stencilFunc(be,Hn,hi),it=be,ft=Hn,Ct=hi)},setOp:function(be,Hn,hi){(Dt!==be||Yt!==Hn||Xe!==hi)&&(n.stencilOp(be,Hn,hi),Dt=be,Yt=Hn,Xe=hi)},setLocked:function(be){H=be},setClear:function(be){vn!==be&&(n.clearStencil(be),vn=be)},reset:function(){H=!1,It=null,it=null,ft=null,Ct=null,Dt=null,Yt=null,Xe=null,vn=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,g=!1,d=null,m=null,y=null,M=null,v=null,S=null,E=null,C=new $t(0,0,0),P=0,b=!1,_=null,L=null,W=null,N=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,k=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),K=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),K=k>=2);let $=null,rt={},dt=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),St=new ue().fromArray(dt),O=new ue().fromArray(nt);function lt(H,It,it,ft){let Ct=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(H,Dt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<it;Yt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(It+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Dt}let yt={};yt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(n.DEPTH_TEST),a.setFunc(Cr),Z(!1),ot(vf),et(n.CULL_FACE),A(as);function et(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function Et(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function F(H,It){return u[H]!==It?(n.bindFramebuffer(H,It),u[H]=It,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=It),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=It),!0):!1}function U(H,It){let it=p,ft=!1;if(H){it=f.get(It),it===void 0&&(it=[],f.set(It,it));let Ct=H.textures;if(it.length!==Ct.length||it[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,Yt=Ct.length;Dt<Yt;Dt++)it[Dt]=n.COLOR_ATTACHMENT0+Dt;it.length=Ct.length,ft=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,ft=!0);ft&&n.drawBuffers(it)}function G(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let I={[Ls]:n.FUNC_ADD,[Em]:n.FUNC_SUBTRACT,[Am]:n.FUNC_REVERSE_SUBTRACT};I[Rm]=n.MIN,I[Cm]=n.MAX;let V={[Im]:n.ZERO,[Pm]:n.ONE,[Lm]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[Om]:n.SRC_ALPHA_SATURATE,[zm]:n.DST_COLOR,[Um]:n.DST_ALPHA,[Dm]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[Fm]:n.ONE_MINUS_DST_COLOR,[Nm]:n.ONE_MINUS_DST_ALPHA,[Bm]:n.CONSTANT_COLOR,[km]:n.ONE_MINUS_CONSTANT_COLOR,[Vm]:n.CONSTANT_ALPHA,[Hm]:n.ONE_MINUS_CONSTANT_ALPHA};function A(H,It,it,ft,Ct,Dt,Yt,Xe,vn,be){if(H===as){g===!0&&(Et(n.BLEND),g=!1);return}if(g===!1&&(et(n.BLEND),g=!0),H!==Tm){if(H!==d||be!==b){if((m!==Ls||v!==Ls)&&(n.blendEquation(n.FUNC_ADD),m=Ls,v=Ls),be)switch(H){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.ONE,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,M=null,S=null,E=null,C.set(0,0,0),P=0,d=H,b=be}return}Ct=Ct||It,Dt=Dt||it,Yt=Yt||ft,(It!==m||Ct!==v)&&(n.blendEquationSeparate(I[It],I[Ct]),m=It,v=Ct),(it!==y||ft!==M||Dt!==S||Yt!==E)&&(n.blendFuncSeparate(V[it],V[ft],V[Dt],V[Yt]),y=it,M=ft,S=Dt,E=Yt),(Xe.equals(C)===!1||vn!==P)&&(n.blendColor(Xe.r,Xe.g,Xe.b,vn),C.copy(Xe),P=vn),d=H,b=!1}function ct(H,It){H.side===Dn?Et(n.CULL_FACE):et(n.CULL_FACE);let it=H.side===Fn;It&&(it=!it),Z(it),H.blending===Tr&&H.transparent===!1?A(as):A(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let ft=H.stencilWrite;o.setTest(ft),ft&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),xt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(H){_!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),_=H)}function ot(H){H!==bm?(et(n.CULL_FACE),H!==L&&(H===vf?n.cullFace(n.BACK):H===Sm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),L=H}function ht(H){H!==W&&(K&&n.lineWidth(H),W=H)}function xt(H,It,it){H?(et(n.POLYGON_OFFSET_FILL),(N!==It||X!==it)&&(n.polygonOffset(It,it),N=It,X=it)):Et(n.POLYGON_OFFSET_FILL)}function ut(H){H?et(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function R(H){H===void 0&&(H=n.TEXTURE0+j-1),$!==H&&(n.activeTexture(H),$=H)}function w(H,It,it){it===void 0&&($===null?it=n.TEXTURE0+j-1:it=$);let ft=rt[it];ft===void 0&&(ft={type:void 0,texture:void 0},rt[it]=ft),(ft.type!==H||ft.texture!==It)&&($!==it&&(n.activeTexture(it),$=it),n.bindTexture(H,It||yt[H]),ft.type=H,ft.texture=It)}function J(){let H=rt[$];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(H){St.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),St.copy(H))}function Ut(H){O.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),O.copy(H))}function ee(H,It){let it=c.get(It);it===void 0&&(it=new WeakMap,c.set(It,it));let ft=it.get(H);ft===void 0&&(ft=n.getUniformBlockIndex(It,H.name),it.set(H,ft))}function Kt(H,It){let ft=c.get(It).get(H);l.get(It)!==ft&&(n.uniformBlockBinding(It,ft,H.__bindingPointIndex),l.set(It,ft))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,rt={},u={},f=new WeakMap,p=[],x=null,g=!1,d=null,m=null,y=null,M=null,v=null,S=null,E=null,C=new $t(0,0,0),P=0,b=!1,_=null,L=null,W=null,N=null,X=null,St.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:Et,bindFramebuffer:F,drawBuffers:U,useProgram:G,setBlending:A,setMaterial:ct,setFlipSided:Z,setCullFace:ot,setLineWidth:ht,setPolygonOffset:xt,setScissorTest:ut,activeTexture:R,bindTexture:w,unbindTexture:J,compressedTexImage2D:at,compressedTexImage3D:pt,texImage2D:At,texImage3D:Ft,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:Bt,texStorage3D:gt,texSubImage2D:st,texSubImage3D:Rt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Tt,scissor:Wt,viewport:Ut,reset:ge}}function xd(n,t,e,i){let s=Q_(i);switch(e){case Gd:return n*t;case Xd:return n*t;case qd:return n*t*2;case _u:return n*t/s.components*s.byteLength;case yu:return n*t/s.components*s.byteLength;case $d:return n*t*2/s.components*s.byteLength;case Mu:return n*t*2/s.components*s.byteLength;case Wd:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case bu:return n*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sh:case ah:return Math.max(n,16)*Math.max(t,8)/4;case ih:case rh:return Math.max(n,8)*Math.max(t,8)/2;case oh:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yo:case wh:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yd:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q_(n){switch(n){case qi:case kd:return{byteLength:1,components:1};case ba:case Vd:case Ws:return{byteLength:2,components:1};case xu:case vu:return{byteLength:2,components:4};case $i:case gu:case qn:return{byteLength:4,components:1};case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ty(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return p?new OffscreenCanvas(R,w):jo("canvas")}function g(R,w,J){let at=1,pt=ut(R);if((pt.width>J||pt.height>J)&&(at=J/Math.max(pt.width,pt.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let st=Math.floor(at*pt.width),Rt=Math.floor(at*pt.height);u===void 0&&(u=x(st,Rt));let Mt=w?x(st,Rt):u;return Mt.width=st,Mt.height=Rt,Mt.getContext("2d").drawImage(R,0,0,st,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+st+"x"+Rt+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function d(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,w,J,at,pt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=w;if(w===n.RED&&(J===n.FLOAT&&(st=n.R32F),J===n.HALF_FLOAT&&(st=n.R16F),J===n.UNSIGNED_BYTE&&(st=n.R8)),w===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.R8UI),J===n.UNSIGNED_SHORT&&(st=n.R16UI),J===n.UNSIGNED_INT&&(st=n.R32UI),J===n.BYTE&&(st=n.R8I),J===n.SHORT&&(st=n.R16I),J===n.INT&&(st=n.R32I)),w===n.RG&&(J===n.FLOAT&&(st=n.RG32F),J===n.HALF_FLOAT&&(st=n.RG16F),J===n.UNSIGNED_BYTE&&(st=n.RG8)),w===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.RG8UI),J===n.UNSIGNED_SHORT&&(st=n.RG16UI),J===n.UNSIGNED_INT&&(st=n.RG32UI),J===n.BYTE&&(st=n.RG8I),J===n.SHORT&&(st=n.RG16I),J===n.INT&&(st=n.RG32I)),w===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.RGB8UI),J===n.UNSIGNED_SHORT&&(st=n.RGB16UI),J===n.UNSIGNED_INT&&(st=n.RGB32UI),J===n.BYTE&&(st=n.RGB8I),J===n.SHORT&&(st=n.RGB16I),J===n.INT&&(st=n.RGB32I)),w===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),J===n.UNSIGNED_INT&&(st=n.RGBA32UI),J===n.BYTE&&(st=n.RGBA8I),J===n.SHORT&&(st=n.RGBA16I),J===n.INT&&(st=n.RGBA32I)),w===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),w===n.RGBA){let Rt=pt?Tl:_e.getTransfer(at);J===n.FLOAT&&(st=n.RGBA32F),J===n.HALF_FLOAT&&(st=n.RGBA16F),J===n.UNSIGNED_BYTE&&(st=Rt===Ie?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(R,w){let J;return R?w===null||w===$i||w===Lr?J=n.DEPTH24_STENCIL8:w===qn?J=n.DEPTH32F_STENCIL8:w===ba&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===Lr?J=n.DEPTH_COMPONENT24:w===qn?J=n.DEPTH_COMPONENT32F:w===ba&&(J=n.DEPTH_COMPONENT16),J}function S(R,w){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==$n&&R.minFilter!==Un?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function E(R){let w=R.target;w.removeEventListener("dispose",E),P(w),w.isVideoTexture&&h.delete(w)}function C(R){let w=R.target;w.removeEventListener("dispose",C),_(w)}function P(R){let w=i.get(R);if(w.__webglInit===void 0)return;let J=R.source,at=f.get(J);if(at){let pt=at[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&b(R),Object.keys(at).length===0&&f.delete(J)}i.remove(R)}function b(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let J=R.source,at=f.get(J);delete at[w.__cacheKey],a.memory.textures--}function _(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let pt=0;pt<w.__webglFramebuffer[at].length;pt++)n.deleteFramebuffer(w.__webglFramebuffer[at][pt]);else n.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)n.deleteFramebuffer(w.__webglFramebuffer[at]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=R.textures;for(let at=0,pt=J.length;at<pt;at++){let st=i.get(J[at]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),a.memory.textures--),i.remove(J[at])}i.remove(R)}let L=0;function W(){L=0}function N(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function X(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function j(R,w){let J=i.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){let at=R.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(J,R,w);return}}e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+w)}function K(R,w){let J=i.get(R);if(R.version>0&&J.__version!==R.version){O(J,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+w)}function k(R,w){let J=i.get(R);if(R.version>0&&J.__version!==R.version){O(J,R,w);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+w)}function D(R,w){let J=i.get(R);if(R.version>0&&J.__version!==R.version){lt(J,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+w)}let $={[Yn]:n.REPEAT,[Ns]:n.CLAMP_TO_EDGE,[nh]:n.MIRRORED_REPEAT},rt={[$n]:n.NEAREST,[Qm]:n.NEAREST_MIPMAP_NEAREST,[mo]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[lc]:n.LINEAR_MIPMAP_NEAREST,[zs]:n.LINEAR_MIPMAP_LINEAR},dt={[i0]:n.NEVER,[c0]:n.ALWAYS,[s0]:n.LESS,[Jd]:n.LEQUAL,[r0]:n.EQUAL,[l0]:n.GEQUAL,[a0]:n.GREATER,[o0]:n.NOTEQUAL};function nt(R,w){if(w.type===qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Un||w.magFilter===lc||w.magFilter===mo||w.magFilter===zs||w.minFilter===Un||w.minFilter===lc||w.minFilter===mo||w.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,$[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,$[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,$[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,rt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$n||w.minFilter!==mo&&w.minFilter!==zs||w.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function St(R,w){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",E));let at=w.source,pt=f.get(at);pt===void 0&&(pt={},f.set(at,pt));let st=X(w);if(st!==R.__cacheKey){pt[st]===void 0&&(pt[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),pt[st].usedTimes++;let Rt=pt[R.__cacheKey];Rt!==void 0&&(pt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(w)),R.__cacheKey=st,R.__webglTexture=pt[st].texture}return J}function O(R,w,J){let at=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(at=n.TEXTURE_3D);let pt=St(R,w),st=w.source;e.bindTexture(at,R.__webglTexture,n.TEXTURE0+J);let Rt=i.get(st);if(st.version!==Rt.__version||pt===!0){e.activeTexture(n.TEXTURE0+J);let Mt=_e.getPrimaries(_e.workingColorSpace),Tt=w.colorSpace===Ei?null:_e.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ei||Mt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let gt=g(w.image,!1,s.maxTextureSize);gt=xt(w,gt);let At=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type),Wt=M(w.internalFormat,At,Ft,w.colorSpace,w.isVideoTexture);nt(at,w);let Ut,ee=w.mipmaps,Kt=w.isVideoTexture!==!0,ge=Rt.__version===void 0||pt===!0,H=st.dataReady,It=S(w,gt);if(w.isDepthTexture)Wt=v(w.format===Dr,w.type),ge&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Wt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Wt,gt.width,gt.height,0,At,Ft,null));else if(w.isDataTexture)if(ee.length>0){Kt&&ge&&e.texStorage2D(n.TEXTURE_2D,It,Wt,ee[0].width,ee[0].height);for(let it=0,ft=ee.length;it<ft;it++)Ut=ee[it],Kt?H&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Ut.width,Ut.height,At,Ft,Ut.data):e.texImage2D(n.TEXTURE_2D,it,Wt,Ut.width,Ut.height,0,At,Ft,Ut.data);w.generateMipmaps=!1}else Kt?(ge&&e.texStorage2D(n.TEXTURE_2D,It,Wt,gt.width,gt.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt.width,gt.height,At,Ft,gt.data)):e.texImage2D(n.TEXTURE_2D,0,Wt,gt.width,gt.height,0,At,Ft,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Wt,ee[0].width,ee[0].height,gt.depth);for(let it=0,ft=ee.length;it<ft;it++)if(Ut=ee[it],w.format!==Nn)if(At!==null)if(Kt){if(H)if(w.layerUpdates.size>0){let Ct=xd(Ut.width,Ut.height,w.format,w.type);for(let Dt of w.layerUpdates){let Yt=Ut.data.subarray(Dt*Ct/Ut.data.BYTES_PER_ELEMENT,(Dt+1)*Ct/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Dt,Ut.width,Ut.height,1,At,Yt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Ut.width,Ut.height,gt.depth,At,Ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Wt,Ut.width,Ut.height,gt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Ut.width,Ut.height,gt.depth,At,Ft,Ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Wt,Ut.width,Ut.height,gt.depth,0,At,Ft,Ut.data)}else{Kt&&ge&&e.texStorage2D(n.TEXTURE_2D,It,Wt,ee[0].width,ee[0].height);for(let it=0,ft=ee.length;it<ft;it++)Ut=ee[it],w.format!==Nn?At!==null?Kt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Ut.width,Ut.height,At,Ut.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Wt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?H&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Ut.width,Ut.height,At,Ft,Ut.data):e.texImage2D(n.TEXTURE_2D,it,Wt,Ut.width,Ut.height,0,At,Ft,Ut.data)}else if(w.isDataArrayTexture)if(Kt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Wt,gt.width,gt.height,gt.depth),H)if(w.layerUpdates.size>0){let it=xd(gt.width,gt.height,w.format,w.type);for(let ft of w.layerUpdates){let Ct=gt.data.subarray(ft*it/gt.data.BYTES_PER_ELEMENT,(ft+1)*it/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,gt.width,gt.height,1,At,Ft,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,At,Ft,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,gt.width,gt.height,gt.depth,0,At,Ft,gt.data);else if(w.isData3DTexture)Kt?(ge&&e.texStorage3D(n.TEXTURE_3D,It,Wt,gt.width,gt.height,gt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,At,Ft,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,gt.width,gt.height,gt.depth,0,At,Ft,gt.data);else if(w.isFramebufferTexture){if(ge)if(Kt)e.texStorage2D(n.TEXTURE_2D,It,Wt,gt.width,gt.height);else{let it=gt.width,ft=gt.height;for(let Ct=0;Ct<It;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Wt,it,ft,0,At,Ft,null),it>>=1,ft>>=1}}else if(ee.length>0){if(Kt&&ge){let it=ut(ee[0]);e.texStorage2D(n.TEXTURE_2D,It,Wt,it.width,it.height)}for(let it=0,ft=ee.length;it<ft;it++)Ut=ee[it],Kt?H&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,At,Ft,Ut):e.texImage2D(n.TEXTURE_2D,it,Wt,At,Ft,Ut);w.generateMipmaps=!1}else if(Kt){if(ge){let it=ut(gt);e.texStorage2D(n.TEXTURE_2D,It,Wt,it.width,it.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Ft,gt)}else e.texImage2D(n.TEXTURE_2D,0,Wt,At,Ft,gt);d(w)&&m(at),Rt.__version=st.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function lt(R,w,J){if(w.image.length!==6)return;let at=St(R,w),pt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);let st=i.get(pt);if(pt.version!==st.__version||at===!0){e.activeTexture(n.TEXTURE0+J);let Rt=_e.getPrimaries(_e.workingColorSpace),Mt=w.colorSpace===Ei?null:_e.getPrimaries(w.colorSpace),Tt=w.colorSpace===Ei||Rt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Bt=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,At=[];for(let ft=0;ft<6;ft++)!Bt&&!gt?At[ft]=g(w.image[ft],!0,s.maxCubemapSize):At[ft]=gt?w.image[ft].image:w.image[ft],At[ft]=xt(w,At[ft]);let Ft=At[0],Wt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),ee=M(w.internalFormat,Wt,Ut,w.colorSpace),Kt=w.isVideoTexture!==!0,ge=st.__version===void 0||at===!0,H=pt.dataReady,It=S(w,Ft);nt(n.TEXTURE_CUBE_MAP,w);let it;if(Bt){Kt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ee,Ft.width,Ft.height);for(let ft=0;ft<6;ft++){it=At[ft].mipmaps;for(let Ct=0;Ct<it.length;Ct++){let Dt=it[Ct];w.format!==Nn?Wt!==null?Kt?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,Dt.width,Dt.height,Wt,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,ee,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,Dt.width,Dt.height,Wt,Ut,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,ee,Dt.width,Dt.height,0,Wt,Ut,Dt.data)}}}else{if(it=w.mipmaps,Kt&&ge){it.length>0&&It++;let ft=ut(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ee,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(gt){Kt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,At[ft].width,At[ft].height,Wt,Ut,At[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ee,At[ft].width,At[ft].height,0,Wt,Ut,At[ft].data);for(let Ct=0;Ct<it.length;Ct++){let Yt=it[Ct].image[ft].image;Kt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,Yt.width,Yt.height,Wt,Ut,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,ee,Yt.width,Yt.height,0,Wt,Ut,Yt.data)}}else{Kt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Wt,Ut,At[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ee,Wt,Ut,At[ft]);for(let Ct=0;Ct<it.length;Ct++){let Dt=it[Ct];Kt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,Wt,Ut,Dt.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,ee,Wt,Ut,Dt.image[ft])}}}d(w)&&m(n.TEXTURE_CUBE_MAP),st.__version=pt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function yt(R,w,J,at,pt,st){let Rt=r.convert(J.format,J.colorSpace),Mt=r.convert(J.type),Tt=M(J.internalFormat,Rt,Mt,J.colorSpace),Bt=i.get(w),gt=i.get(J);if(gt.__renderTarget=w,!Bt.__hasExternalTextures){let At=Math.max(1,w.width>>st),Ft=Math.max(1,w.height>>st);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,st,Tt,At,Ft,w.depth,0,Rt,Mt,null):e.texImage2D(pt,st,Tt,At,Ft,0,Rt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ot(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,pt,gt.__webglTexture,0,Z(w)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,pt,gt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(R,w,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let at=w.depthTexture,pt=at&&at.isDepthTexture?at.type:null,st=v(w.stencilBuffer,pt),Rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=Z(w);ot(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,st,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,st,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,st,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,R)}else{let at=w.textures;for(let pt=0;pt<at.length;pt++){let st=at[pt],Rt=r.convert(st.format,st.colorSpace),Mt=r.convert(st.type),Tt=M(st.internalFormat,Rt,Mt,st.colorSpace),Bt=Z(w);J&&ot(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Tt,w.width,w.height):ot(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Tt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=i.get(w.depthTexture);at.__renderTarget=w,(!at.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),j(w.depthTexture,0);let pt=at.__webglTexture,st=Z(w);if(w.depthTexture.format===Er)ot(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pt,0);else if(w.depthTexture.format===Dr)ot(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function F(R){let w=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),at){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,at.removeEventListener("dispose",pt)};at.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=at}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Et(w.__webglFramebuffer,R)}else if(J){w.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[at]),w.__webglDepthbuffer[at]===void 0)w.__webglDepthbuffer[at]=n.createRenderbuffer(),et(w.__webglDepthbuffer[at],R,!1);else{let pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,st)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),et(w.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function U(R,w,J){let at=i.get(R);w!==void 0&&yt(at.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&F(R)}function G(R){let w=R.texture,J=i.get(R),at=i.get(w);R.addEventListener("dispose",C);let pt=R.textures,st=R.isWebGLCubeRenderTarget===!0,Rt=pt.length>1;if(Rt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=w.version,a.memory.textures++),st){J.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<w.mipmaps.length;Tt++)J.__webglFramebuffer[Mt][Tt]=n.createFramebuffer()}else J.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)J.__webglFramebuffer[Mt]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let Mt=0,Tt=pt.length;Mt<Tt;Mt++){let Bt=i.get(pt[Mt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Mt=0;Mt<pt.length;Mt++){let Tt=pt[Mt];J.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Mt]);let Bt=r.convert(Tt.format,Tt.colorSpace),gt=r.convert(Tt.type),At=M(Tt.internalFormat,Bt,gt,Tt.colorSpace,R.isXRRenderTarget===!0),Ft=Z(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,J.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),et(J.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),nt(n.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)yt(J.__webglFramebuffer[Mt][Tt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else yt(J.__webglFramebuffer[Mt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);d(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let Mt=0,Tt=pt.length;Mt<Tt;Mt++){let Bt=pt[Mt],gt=i.get(Bt);e.bindTexture(n.TEXTURE_2D,gt.__webglTexture),nt(n.TEXTURE_2D,Bt),yt(J.__webglFramebuffer,R,Bt,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),d(Bt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),nt(Mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)yt(J.__webglFramebuffer[Tt],R,w,n.COLOR_ATTACHMENT0,Mt,Tt);else yt(J.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,Mt,0);d(w)&&m(Mt),e.unbindTexture()}R.depthBuffer&&F(R)}function I(R){let w=R.textures;for(let J=0,at=w.length;J<at;J++){let pt=w[J];if(d(pt)){let st=y(R),Rt=i.get(pt).__webglTexture;e.bindTexture(st,Rt),m(st),e.unbindTexture()}}}let V=[],A=[];function ct(R){if(R.samples>0){if(ot(R)===!1){let w=R.textures,J=R.width,at=R.height,pt=n.COLOR_BUFFER_BIT,st=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(R),Mt=w.length>1;if(Mt)for(let Tt=0;Tt<w.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<w.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Bt=i.get(w[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,J,at,0,0,J,at,pt,n.NEAREST),l===!0&&(V.length=0,A.length=0,V.push(n.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(V.push(st),A.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Tt=0;Tt<w.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Bt=i.get(w[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Z(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function xt(R,w){let J=R.colorSpace,at=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Ii&&J!==Ei&&(_e.getTransfer(J)===Ie?(at!==Nn||pt!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=W,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=k,this.setTextureCube=D,this.rebindTextures=U,this.setupRenderTarget=G,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ot}function ey(n,t){function e(i,s=Ei){let r,a=_e.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return n.BYTE;if(i===Vd)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===gu)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===Gd)return n.ALPHA;if(i===Wd)return n.RGB;if(i===Nn)return n.RGBA;if(i===Xd)return n.LUMINANCE;if(i===qd)return n.LUMINANCE_ALPHA;if(i===Er)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===_u)return n.RED;if(i===yu)return n.RED_INTEGER;if(i===$d)return n.RG;if(i===Mu)return n.RG_INTEGER;if(i===bu)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===$o)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===sh||i===rh||i===ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===lh||i===ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oh||i===lh)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ch)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h||i===yh||i===Mh||i===bh||i===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===wh||i===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yd||i===Eh||i===Ah||i===Rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ah)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wh=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},zn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,i),m=this._getHandJoint(c,g);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},iy=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Kn({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,g=new Xh,d=e.getContextAttributes(),m=null,y=null,M=[],v=[],S=new bt,E=null,C=new bn;C.viewport=new ue;let P=new bn;P.viewport=new ue;let b=[C,P],_=new Wh,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let lt=M[O];return lt===void 0&&(lt=new va,M[O]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(O){let lt=M[O];return lt===void 0&&(lt=new va,M[O]=lt),lt.getGripSpace()},this.getHand=function(O){let lt=M[O];return lt===void 0&&(lt=new va,M[O]=lt),lt.getHandSpace()};function N(O){let lt=v.indexOf(O.inputSource);if(lt===-1)return;let yt=M[lt];yt!==void 0&&(yt.update(O.inputSource,O.frame,c||a),yt.dispatchEvent({type:O.type,data:O.inputSource}))}function X(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let O=0;O<M.length;O++){let lt=v[O];lt!==null&&(v[O]=null,M[O].disconnect(lt))}L=null,W=null,g.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,y=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),d.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let lt={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new gi(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let lt=null,yt=null,et=null;d.depth&&(et=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=d.stencil?Dr:Er,yt=d.stencil?Lr:$i);let Et={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new gi(f.textureWidth,f.textureHeight,{format:Nn,type:qi,depthTexture:new Fr(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(O){for(let lt=0;lt<O.removed.length;lt++){let yt=O.removed[lt],et=v.indexOf(yt);et>=0&&(v[et]=null,M[et].disconnect(yt))}for(let lt=0;lt<O.added.length;lt++){let yt=O.added[lt],et=v.indexOf(yt);if(et===-1){for(let F=0;F<M.length;F++)if(F>=v.length){v.push(yt),et=F;break}else if(v[F]===null){v[F]=yt,et=F;break}if(et===-1)break}let Et=M[et];Et&&Et.connect(yt)}}let K=new z,k=new z;function D(O,lt,yt){K.setFromMatrixPosition(lt.matrixWorld),k.setFromMatrixPosition(yt.matrixWorld);let et=K.distanceTo(k),Et=lt.projectionMatrix.elements,F=yt.projectionMatrix.elements,U=Et[14]/(Et[10]-1),G=Et[14]/(Et[10]+1),I=(Et[9]+1)/Et[5],V=(Et[9]-1)/Et[5],A=(Et[8]-1)/Et[0],ct=(F[8]+1)/F[0],Z=U*A,ot=U*ct,ht=et/(-A+ct),xt=ht*-A;if(lt.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(xt),O.translateZ(ht),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Et[10]===-1)O.projectionMatrix.copy(lt.projectionMatrix),O.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let ut=U+ht,R=G+ht,w=Z-xt,J=ot+(et-xt),at=I*G/R*ut,pt=V*G/R*ut;O.projectionMatrix.makePerspective(w,J,at,pt,ut,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function $(O,lt){lt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(lt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let lt=O.near,yt=O.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),_.near=P.near=C.near=lt,_.far=P.far=C.far=yt,(L!==_.near||W!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,W=_.far),C.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,_.layers.mask=C.layers.mask|P.layers.mask;let et=O.parent,Et=_.cameras;$(_,et);for(let F=0;F<Et.length;F++)$(Et[F],et);Et.length===2?D(_,C,P):_.projectionMatrix.copy(C.projectionMatrix),rt(O,_,et)};function rt(O,lt,yt){yt===null?O.matrix.copy(lt.matrixWorld):(O.matrix.copy(yt.matrixWorld),O.matrix.invert(),O.matrix.multiply(lt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(lt.projectionMatrix),O.projectionMatrixInverse.copy(lt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ih*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)};let dt=null;function nt(O,lt){if(h=lt.getViewerPose(c||a),x=lt,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let et=!1;yt.length!==_.cameras.length&&(_.cameras.length=0,et=!0);for(let F=0;F<yt.length;F++){let U=yt[F],G=null;if(p!==null)G=p.getViewport(U);else{let V=u.getViewSubImage(f,U);G=V.viewport,F===0&&(t.setRenderTargetTextures(y,V.colorTexture,f.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(y))}let I=b[F];I===void 0&&(I=new bn,I.layers.enable(F),I.viewport=new ue,b[F]=I),I.matrix.fromArray(U.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(U.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(G.x,G.y,G.width,G.height),F===0&&(_.matrix.copy(I.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),et===!0&&_.cameras.push(I)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let F=u.getDepthInformation(yt[0]);F&&F.isValid&&F.texture&&g.init(t,F,s.renderState)}}for(let yt=0;yt<M.length;yt++){let et=v[yt],Et=M[yt];et!==null&&Et!==void 0&&Et.update(et,lt,c||a)}dt&&dt(O,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),x=null}let St=new tp;St.setAnimationLoop(nt),this.setAnimationLoop=function(O){dt=O},this.dispose=function(){}}},Is=new Jn,ry=new Qt;function ay(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Qd(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,y,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(d,m):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,v)):m.isMeshMatcapMaterial?(r(d,m),x(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),g(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,y,M):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Fn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Fn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(d.envMap.value=M,Is.copy(v),Is.x*=-1,Is.y*=-1,Is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),d.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(Is)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,y,M){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*y,d.scale.value=M*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,y){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,m){m.matcap&&(d.matcap.value=m.matcap)}function g(d,m){let y=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oy(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;i.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(x(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",d));let S=M.program;i.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let M=u();y.__bindingPointIndex=M;let v=n.createBuffer(),S=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,C=v.length;E<C;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,_=P.length;b<_;b++){let L=P[b];if(p(L,E,b,S)===!0){let W=L.__offset,N=Array.isArray(L.value)?L.value:[L.value],X=0;for(let j=0;j<N.length;j++){let K=N[j],k=g(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,W+X,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,X),X+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,M,v,S){let E=y.value,C=M+"_"+v;if(S[C]===void 0)return typeof E=="number"||typeof E=="boolean"?S[C]=E:S[C]=E.clone(),!0;{let P=S[C];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return S[C]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function x(y){let M=y.uniforms,v=0,S=16;for(let C=0,P=M.length;C<P;C++){let b=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,L=b.length;_<L;_++){let W=b[_],N=Array.isArray(W.value)?W.value:[W.value];for(let X=0,j=N.length;X<j;X++){let K=N[X],k=g(K),D=v%S,$=D%k.boundary,rt=D+$;v+=$,rt!==0&&S-rt<k.storage&&(v+=S-rt),W.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=k.storage}}}let E=v%S;return E>0&&(v+=S-E),y.__size=v,y.__cache={},this}function g(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function d(y){let M=y.target;M.removeEventListener("dispose",d);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var rl=class{constructor(t={}){let{canvas:e=u0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),g=new Int32Array(4),d=null,m=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Ai,this.toneMappingExposure=1;let v=this,S=!1,E=0,C=0,P=null,b=-1,_=null,L=new ue,W=new ue,N=null,X=new $t(0),j=0,K=e.width,k=e.height,D=1,$=null,rt=null,dt=new ue(0,0,K,k),nt=new ue(0,0,K,k),St=!1,O=new wa,lt=!1,yt=!1,et=new Qt,Et=new Qt,F=new z,U=new ue,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function V(){return P===null?D:1}let A=i;function ct(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),A===null){let B="webgl2";if(A=ct(B,T),A===null)throw ct(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Z,ot,ht,xt,ut,R,w,J,at,pt,st,Rt,Mt,Tt,Bt,gt,At,Ft,Wt,Ut,ee,Kt,ge,H;function It(){Z=new Sv(A),Z.init(),Kt=new ey(A,Z),ot=new xv(A,Z,t,Kt),ht=new j_(A,Z),ot.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),xt=new Ev(A),ut=new B_,R=new ty(A,Z,ht,ut,ot,Kt,xt),w=new _v(v),J=new bv(v),at=new D0(A),ge=new mv(A,at),pt=new wv(A,at,xt,ge),st=new Rv(A,pt,at,xt),Wt=new Av(A,ot,R),gt=new vv(ut),Rt=new O_(v,w,J,Z,ot,ge,gt),Mt=new ay(v,ut),Tt=new V_,Bt=new $_(Z),Ft=new pv(v,w,J,ht,st,p,l),At=new J_(v,st,ot),H=new oy(A,xt,ot,ht),Ut=new gv(A,Z,xt),ee=new Tv(A,Z,xt),xt.programs=Rt.programs,v.capabilities=ot,v.extensions=Z,v.properties=ut,v.renderLists=Tt,v.shadowMap=At,v.state=ht,v.info=xt}It();let it=new qh(v,A);this.xr=it,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(T){T!==void 0&&(D=T,this.setSize(K,k,!1))},this.getSize=function(T){return T.set(K,k)},this.setSize=function(T,B,Q=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,k=B,e.width=Math.floor(T*D),e.height=Math.floor(B*D),Q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(K*D,k*D).floor()},this.setDrawingBufferSize=function(T,B,Q){K=T,k=B,D=Q,e.width=Math.floor(T*Q),e.height=Math.floor(B*Q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(dt)},this.setViewport=function(T,B,Q,tt){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,B,Q,tt),ht.viewport(L.copy(dt).multiplyScalar(D).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,B,Q,tt){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,B,Q,tt),ht.scissor(W.copy(nt).multiplyScalar(D).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){ht.setScissorTest(St=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){rt=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(T=!0,B=!0,Q=!0){let tt=0;if(T){let Y=!1;if(P!==null){let wt=P.texture.format;Y=wt===bu||wt===Mu||wt===yu}if(Y){let wt=P.texture.type,zt=wt===qi||wt===$i||wt===ba||wt===Lr||wt===xu||wt===vu,Vt=Ft.getClearColor(),Ht=Ft.getClearAlpha(),jt=Vt.r,ne=Vt.g,Gt=Vt.b;zt?(x[0]=jt,x[1]=ne,x[2]=Gt,x[3]=Ht,A.clearBufferuiv(A.COLOR,0,x)):(g[0]=jt,g[1]=ne,g[2]=Gt,g[3]=Ht,A.clearBufferiv(A.COLOR,0,g))}else tt|=A.COLOR_BUFFER_BIT}B&&(tt|=A.DEPTH_BUFFER_BIT),Q&&(tt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Tt.dispose(),Bt.dispose(),ut.dispose(),w.dispose(),J.dispose(),st.dispose(),ge.dispose(),H.dispose(),Rt.dispose(),it.dispose(),it.removeEventListener("sessionstart",na),it.removeEventListener("sessionend",ar),Si.stop()};function ft(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=xt.autoReset,B=At.enabled,Q=At.autoUpdate,tt=At.needsUpdate,Y=At.type;It(),xt.autoReset=T,At.enabled=B,At.autoUpdate=Q,At.needsUpdate=tt,At.type=Y}function Dt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yt(T){let B=T.target;B.removeEventListener("dispose",Yt),Xe(B)}function Xe(T){vn(T),ut.remove(T)}function vn(T){let B=ut.get(T).programs;B!==void 0&&(B.forEach(function(Q){Rt.releaseProgram(Q)}),T.isShaderMaterial&&Rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Q,tt,Y,wt){B===null&&(B=G);let zt=Y.isMesh&&Y.matrixWorld.determinant()<0,Vt=Te(T,B,Q,tt,Y);ht.setMaterial(tt,zt);let Ht=Q.index,jt=1;if(tt.wireframe===!0){if(Ht=pt.getWireframeAttribute(Q),Ht===void 0)return;jt=2}let ne=Q.drawRange,Gt=Q.attributes.position,we=ne.start*jt,Fe=(ne.start+ne.count)*jt;wt!==null&&(we=Math.max(we,wt.start*jt),Fe=Math.min(Fe,(wt.start+wt.count)*jt)),Ht!==null?(we=Math.max(we,0),Fe=Math.min(Fe,Ht.count)):Gt!=null&&(we=Math.max(we,0),Fe=Math.min(Fe,Gt.count));let Be=Fe-we;if(Be<0||Be===1/0)return;ge.setup(Y,tt,Vt,Q,Ht);let Pn,Re=Ut;if(Ht!==null&&(Pn=at.get(Ht),Re=ee,Re.setIndex(Pn)),Y.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*V()),Re.setMode(A.LINES)):Re.setMode(A.TRIANGLES);else if(Y.isLine){let Xt=tt.linewidth;Xt===void 0&&(Xt=1),ht.setLineWidth(Xt*V()),Y.isLineSegments?Re.setMode(A.LINES):Y.isLineLoop?Re.setMode(A.LINE_LOOP):Re.setMode(A.LINE_STRIP)}else Y.isPoints?Re.setMode(A.POINTS):Y.isSprite&&Re.setMode(A.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Re.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Xt=Y._multiDrawStarts,Fi=Y._multiDrawCounts,Ce=Y._multiDrawCount,ui=Ht?at.get(Ht).bytesPerElement:1,or=ut.get(tt).currentProgram.getUniforms();for(let Gn=0;Gn<Ce;Gn++)or.setValue(A,"_gl_DrawID",Gn),Re.render(Xt[Gn]/ui,Fi[Gn])}else if(Y.isInstancedMesh)Re.renderInstances(we,Be,Y.count);else if(Q.isInstancedBufferGeometry){let Xt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Fi=Math.min(Q.instanceCount,Xt);Re.renderInstances(we,Be,Fi)}else Re.render(we,Be)};function be(T,B,Q){T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=Fn,T.needsUpdate=!0,he(T,B,Q),T.side=ls,T.needsUpdate=!0,he(T,B,Q),T.side=Dn):he(T,B,Q)}this.compile=function(T,B,Q=null){Q===null&&(Q=T),m=Bt.get(Q),m.init(B),M.push(m),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),T!==Q&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let tt=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let Vt=wt[zt];be(Vt,Q,Y),tt.add(Vt)}else be(wt,Q,Y),tt.add(wt)}),M.pop(),m=null,tt},this.compileAsync=function(T,B,Q=null){let tt=this.compile(T,B,Q);return new Promise(Y=>{function wt(){if(tt.forEach(function(zt){ut.get(zt).currentProgram.isReady()&&tt.delete(zt)}),tt.size===0){Y(T);return}setTimeout(wt,10)}Z.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Hn=null;function hi(T){Hn&&Hn(T)}function na(){Si.stop()}function ar(){Si.start()}let Si=new tp;Si.setAnimationLoop(hi),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){Hn=T,it.setAnimationLoop(T),T===null?Si.stop():Si.start()},it.addEventListener("sessionstart",na),it.addEventListener("sessionend",ar),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,P),m=Bt.get(T,M.length),m.init(B),M.push(m),Et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O.setFromProjectionMatrix(Et),yt=this.localClippingEnabled,lt=gt.init(this.clippingPlanes,yt),d=Tt.get(T,y.length),d.init(),y.push(d),it.enabled===!0&&it.isPresenting===!0){let wt=v.xr.getDepthSensingMesh();wt!==null&&ia(wt,B,-1/0,v.sortObjects)}ia(T,B,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort($,rt),I=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,I&&Ft.addToRenderList(d,T),this.info.render.frame++,lt===!0&&gt.beginShadows();let Q=m.state.shadowsArray;At.render(Q,T,B),lt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=d.opaque,Y=d.transmissive;if(m.setupLights(),B.isArrayCamera){let wt=B.cameras;if(Y.length>0)for(let zt=0,Vt=wt.length;zt<Vt;zt++){let Ht=wt[zt];sa(tt,Y,T,Ht)}I&&Ft.render(T);for(let zt=0,Vt=wt.length;zt<Vt;zt++){let Ht=wt[zt];po(d,T,Ht,Ht.viewport)}}else Y.length>0&&sa(tt,Y,T,B),I&&Ft.render(T),po(d,T,B);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,B),ge.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],lt===!0&&gt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?d=y[y.length-1]:d=null};function ia(T,B,Q,tt){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||O.intersectsSprite(T)){tt&&U.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);let zt=st.update(T),Vt=T.material;Vt.visible&&d.push(T,zt,Vt,Q,U.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||O.intersectsObject(T))){let zt=st.update(T),Vt=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),U.copy(T.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),U.copy(zt.boundingSphere.center)),U.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(Vt)){let Ht=zt.groups;for(let jt=0,ne=Ht.length;jt<ne;jt++){let Gt=Ht[jt],we=Vt[Gt.materialIndex];we&&we.visible&&d.push(T,zt,we,Q,U.z,Gt)}}else Vt.visible&&d.push(T,zt,Vt,Q,U.z,null)}}let wt=T.children;for(let zt=0,Vt=wt.length;zt<Vt;zt++)ia(wt[zt],B,Q,tt)}function po(T,B,Q,tt){let Y=T.opaque,wt=T.transmissive,zt=T.transparent;m.setupLightsView(Q),lt===!0&&gt.setGlobalState(v.clippingPlanes,Q),tt&&ht.viewport(L.copy(tt)),Y.length>0&&ws(Y,B,Q),wt.length>0&&ws(wt,B,Q),zt.length>0&&ws(zt,B,Q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function sa(T,B,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new gi(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Ws:qi,minFilter:zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let wt=m.state.transmissionRenderTarget[tt.id],zt=tt.viewport||L;wt.setSize(zt.z,zt.w);let Vt=v.getRenderTarget();v.setRenderTarget(wt),v.getClearColor(X),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),I&&Ft.render(Q);let Ht=v.toneMapping;v.toneMapping=Ai;let jt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),lt===!0&&gt.setGlobalState(v.clippingPlanes,tt),ws(T,Q,tt),R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Gt=0,we=B.length;Gt<we;Gt++){let Fe=B[Gt],Be=Fe.object,Pn=Fe.geometry,Re=Fe.material,Xt=Fe.group;if(Re.side===Dn&&Be.layers.test(tt.layers)){let Fi=Re.side;Re.side=Fn,Re.needsUpdate=!0,Pt(Be,Q,tt,Pn,Re,Xt),Re.side=Fi,Re.needsUpdate=!0,ne=!0}}ne===!0&&(R.updateMultisampleRenderTarget(wt),R.updateRenderTargetMipmap(wt))}v.setRenderTarget(Vt),v.setClearColor(X,j),jt!==void 0&&(tt.viewport=jt),v.toneMapping=Ht}function ws(T,B,Q){let tt=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,wt=T.length;Y<wt;Y++){let zt=T[Y],Vt=zt.object,Ht=zt.geometry,jt=tt===null?zt.material:tt,ne=zt.group;Vt.layers.test(Q.layers)&&Pt(Vt,B,Q,Ht,jt,ne)}}function Pt(T,B,Q,tt,Y,wt){T.onBeforeRender(v,B,Q,tt,Y,wt),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(v,B,Q,tt,T,wt),Y.transparent===!0&&Y.side===Dn&&Y.forceSinglePass===!1?(Y.side=Fn,Y.needsUpdate=!0,v.renderBufferDirect(Q,B,tt,Y,T,wt),Y.side=ls,Y.needsUpdate=!0,v.renderBufferDirect(Q,B,tt,Y,T,wt),Y.side=Dn):v.renderBufferDirect(Q,B,tt,Y,T,wt),T.onAfterRender(v,B,Q,tt,Y,wt)}function he(T,B,Q){B.isScene!==!0&&(B=G);let tt=ut.get(T),Y=m.state.lights,wt=m.state.shadowsArray,zt=Y.state.version,Vt=Rt.getParameters(T,Y.state,wt,B,Q),Ht=Rt.getProgramCacheKey(Vt),jt=tt.programs;tt.environment=T.isMeshStandardMaterial?B.environment:null,tt.fog=B.fog,tt.envMap=(T.isMeshStandardMaterial?J:w).get(T.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,jt===void 0&&(T.addEventListener("dispose",Yt),jt=new Map,tt.programs=jt);let ne=jt.get(Ht);if(ne!==void 0){if(tt.currentProgram===ne&&tt.lightsStateVersion===zt)return pe(T,Vt),ne}else Vt.uniforms=Rt.getUniforms(T),T.onBeforeCompile(Vt,v),ne=Rt.acquireProgram(Vt,Ht),jt.set(Ht,ne),tt.uniforms=Vt.uniforms;let Gt=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=gt.uniform),pe(T,Vt),tt.needsLights=cn(T),tt.lightsStateVersion=zt,tt.needsLights&&(Gt.ambientLightColor.value=Y.state.ambient,Gt.lightProbe.value=Y.state.probe,Gt.directionalLights.value=Y.state.directional,Gt.directionalLightShadows.value=Y.state.directionalShadow,Gt.spotLights.value=Y.state.spot,Gt.spotLightShadows.value=Y.state.spotShadow,Gt.rectAreaLights.value=Y.state.rectArea,Gt.ltc_1.value=Y.state.rectAreaLTC1,Gt.ltc_2.value=Y.state.rectAreaLTC2,Gt.pointLights.value=Y.state.point,Gt.pointLightShadows.value=Y.state.pointShadow,Gt.hemisphereLights.value=Y.state.hemi,Gt.directionalShadowMap.value=Y.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Gt.spotShadowMap.value=Y.state.spotShadowMap,Gt.spotLightMatrix.value=Y.state.spotLightMatrix,Gt.spotLightMap.value=Y.state.spotLightMap,Gt.pointShadowMap.value=Y.state.pointShadowMap,Gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),tt.currentProgram=ne,tt.uniformsList=null,ne}function Ue(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function pe(T,B){let Q=ut.get(T);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Te(T,B,Q,tt,Y){B.isScene!==!0&&(B=G),R.resetTextureUnits();let wt=B.fog,zt=tt.isMeshStandardMaterial?B.environment:null,Vt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ii,Ht=(tt.isMeshStandardMaterial?J:w).get(tt.envMap||zt),jt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ne=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Gt=!!Q.morphAttributes.position,we=!!Q.morphAttributes.normal,Fe=!!Q.morphAttributes.color,Be=Ai;tt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Be=v.toneMapping);let Pn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Re=Pn!==void 0?Pn.length:0,Xt=ut.get(tt),Fi=m.state.lights;if(lt===!0&&(yt===!0||T!==_)){let jn=T===_&&tt.id===b;gt.setState(tt,T,jn)}let Ce=!1;tt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Fi.state.version||Xt.outputColorSpace!==Vt||Y.isBatchedMesh&&Xt.batching===!1||!Y.isBatchedMesh&&Xt.batching===!0||Y.isBatchedMesh&&Xt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Xt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Xt.instancing===!1||!Y.isInstancedMesh&&Xt.instancing===!0||Y.isSkinnedMesh&&Xt.skinning===!1||!Y.isSkinnedMesh&&Xt.skinning===!0||Y.isInstancedMesh&&Xt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Xt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Xt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Xt.instancingMorph===!1&&Y.morphTexture!==null||Xt.envMap!==Ht||tt.fog===!0&&Xt.fog!==wt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==gt.numPlanes||Xt.numIntersection!==gt.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==ne||Xt.morphTargets!==Gt||Xt.morphNormals!==we||Xt.morphColors!==Fe||Xt.toneMapping!==Be||Xt.morphTargetsCount!==Re)&&(Ce=!0):(Ce=!0,Xt.__version=tt.version);let ui=Xt.currentProgram;Ce===!0&&(ui=he(tt,B,Y));let or=!1,Gn=!1,ra=!1,ke=ui.getUniforms(),wi=Xt.uniforms;if(ht.useProgram(ui.program)&&(or=!0,Gn=!0,ra=!0),tt.id!==b&&(b=tt.id,Gn=!0),or||_!==T){ht.buffers.depth.getReversed()?(et.copy(T.projectionMatrix),d0(et),p0(et),ke.setValue(A,"projectionMatrix",et)):ke.setValue(A,"projectionMatrix",T.projectionMatrix),ke.setValue(A,"viewMatrix",T.matrixWorldInverse);let ji=ke.map.cameraPosition;ji!==void 0&&ji.setValue(A,F.setFromMatrixPosition(T.matrixWorld)),ot.logarithmicDepthBuffer&&ke.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ke.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,Gn=!0,ra=!0)}if(Y.isSkinnedMesh){ke.setOptional(A,Y,"bindMatrix"),ke.setOptional(A,Y,"bindMatrixInverse");let jn=Y.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),ke.setValue(A,"boneTexture",jn.boneTexture,R))}Y.isBatchedMesh&&(ke.setOptional(A,Y,"batchingTexture"),ke.setValue(A,"batchingTexture",Y._matricesTexture,R),ke.setOptional(A,Y,"batchingIdTexture"),ke.setValue(A,"batchingIdTexture",Y._indirectTexture,R),ke.setOptional(A,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ke.setValue(A,"batchingColorTexture",Y._colorsTexture,R));let aa=Q.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0)&&Wt.update(Y,Q,ui),(Gn||Xt.receiveShadow!==Y.receiveShadow)&&(Xt.receiveShadow=Y.receiveShadow,ke.setValue(A,"receiveShadow",Y.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(wi.envMap.value=Ht,wi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&B.environment!==null&&(wi.envMapIntensity.value=B.environmentIntensity),Gn&&(ke.setValue(A,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&Se(wi,ra),wt&&tt.fog===!0&&Mt.refreshFogUniforms(wi,wt),Mt.refreshMaterialUniforms(wi,tt,D,k,m.state.transmissionRenderTarget[T.id]),Rr.upload(A,Ue(Xt),wi,R)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Rr.upload(A,Ue(Xt),wi,R),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ke.setValue(A,"center",Y.center),ke.setValue(A,"modelViewMatrix",Y.modelViewMatrix),ke.setValue(A,"normalMatrix",Y.normalMatrix),ke.setValue(A,"modelMatrix",Y.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let jn=tt.uniformsGroups;for(let ji=0,Qi=jn.length;ji<Qi;ji++){let xf=jn[ji];H.update(xf,ui),H.bind(xf,ui)}}return ui}function Se(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function cn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,B,Q){ut.get(T.texture).__webglTexture=B,ut.get(T.depthTexture).__webglTexture=Q;let tt=ut.get(T);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let Q=ut.get(T);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Q=0){P=T,E=B,C=Q;let tt=!0,Y=null,wt=!1,zt=!1;if(T){let Ht=ut.get(T);if(Ht.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(A.FRAMEBUFFER,null),tt=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ht.__hasExternalTextures)R.rebindTextures(T,ut.get(T.texture).__webglTexture,ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(Ht.__boundDepthTexture!==Gt){if(Gt!==null&&ut.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let jt=T.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(zt=!0);let ne=ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ne[B])?Y=ne[B][Q]:Y=ne[B],wt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?Y=ut.get(T).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[Q]:Y=ne,L.copy(T.viewport),W.copy(T.scissor),N=T.scissorTest}else L.copy(dt).multiplyScalar(D).floor(),W.copy(nt).multiplyScalar(D).floor(),N=St;if(ht.bindFramebuffer(A.FRAMEBUFFER,Y)&&tt&&ht.drawBuffers(T,Y),ht.viewport(L),ht.scissor(W),ht.setScissorTest(N),wt){let Ht=ut.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ht.__webglTexture,Q)}else if(zt){let Ht=ut.get(T.texture),jt=B||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ht.__webglTexture,Q||0,jt)}b=-1},this.readRenderTargetPixels=function(T,B,Q,tt,Y,wt,zt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){ht.bindFramebuffer(A.FRAMEBUFFER,Vt);try{let Ht=T.texture,jt=Ht.format,ne=Ht.type;if(!ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-tt&&Q>=0&&Q<=T.height-Y&&A.readPixels(B,Q,tt,Y,Kt.convert(jt),Kt.convert(ne),wt)}finally{let Ht=P!==null?ut.get(P).__webglFramebuffer:null;ht.bindFramebuffer(A.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,B,Q,tt,Y,wt,zt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Vt=Vt[zt]),Vt){let Ht=T.texture,jt=Ht.format,ne=Ht.type;if(!ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-tt&&Q>=0&&Q<=T.height-Y){ht.bindFramebuffer(A.FRAMEBUFFER,Vt);let Gt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Gt),A.bufferData(A.PIXEL_PACK_BUFFER,wt.byteLength,A.STREAM_READ),A.readPixels(B,Q,tt,Y,Kt.convert(jt),Kt.convert(ne),0);let we=P!==null?ut.get(P).__webglFramebuffer:null;ht.bindFramebuffer(A.FRAMEBUFFER,we);let Fe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await f0(A,Fe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Gt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,wt),A.deleteBuffer(Gt),A.deleteSync(Fe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,Q=0){T.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let tt=Math.pow(2,-Q),Y=Math.floor(T.image.width*tt),wt=Math.floor(T.image.height*tt),zt=B!==null?B.x:0,Vt=B!==null?B.y:0;R.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,Q,0,0,zt,Vt,Y,wt),ht.unbindTexture()},this.copyTextureToTexture=function(T,B,Q=null,tt=null,Y=0){T.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,T=arguments[1],B=arguments[2],Y=arguments[3]||0,Q=null);let wt,zt,Vt,Ht,jt,ne,Gt,we,Fe,Be=T.isCompressedTexture?T.mipmaps[Y]:T.image;Q!==null?(wt=Q.max.x-Q.min.x,zt=Q.max.y-Q.min.y,Vt=Q.isBox3?Q.max.z-Q.min.z:1,Ht=Q.min.x,jt=Q.min.y,ne=Q.isBox3?Q.min.z:0):(wt=Be.width,zt=Be.height,Vt=Be.depth||1,Ht=0,jt=0,ne=0),tt!==null?(Gt=tt.x,we=tt.y,Fe=tt.z):(Gt=0,we=0,Fe=0);let Pn=Kt.convert(B.format),Re=Kt.convert(B.type),Xt;B.isData3DTexture?(R.setTexture3D(B,0),Xt=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Xt=A.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Xt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);let Fi=A.getParameter(A.UNPACK_ROW_LENGTH),Ce=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ui=A.getParameter(A.UNPACK_SKIP_PIXELS),or=A.getParameter(A.UNPACK_SKIP_ROWS),Gn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Be.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Be.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ht),A.pixelStorei(A.UNPACK_SKIP_ROWS,jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ne);let ra=T.isDataArrayTexture||T.isData3DTexture,ke=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let wi=ut.get(T),aa=ut.get(B),jn=ut.get(wi.__renderTarget),ji=ut.get(aa.__renderTarget);ht.bindFramebuffer(A.READ_FRAMEBUFFER,jn.__webglFramebuffer),ht.bindFramebuffer(A.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Qi=0;Qi<Vt;Qi++)ra&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ut.get(T).__webglTexture,Y,ne+Qi),T.isDepthTexture?(ke&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ut.get(B).__webglTexture,Y,Fe+Qi),A.blitFramebuffer(Ht,jt,wt,zt,Gt,we,wt,zt,A.DEPTH_BUFFER_BIT,A.NEAREST)):ke?A.copyTexSubImage3D(Xt,Y,Gt,we,Fe+Qi,Ht,jt,wt,zt):A.copyTexSubImage2D(Xt,Y,Gt,we,Fe+Qi,Ht,jt,wt,zt);ht.bindFramebuffer(A.READ_FRAMEBUFFER,null),ht.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ke?T.isDataTexture||T.isData3DTexture?A.texSubImage3D(Xt,Y,Gt,we,Fe,wt,zt,Vt,Pn,Re,Be.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(Xt,Y,Gt,we,Fe,wt,zt,Vt,Pn,Be.data):A.texSubImage3D(Xt,Y,Gt,we,Fe,wt,zt,Vt,Pn,Re,Be):T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Y,Gt,we,wt,zt,Pn,Re,Be.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Y,Gt,we,Be.width,Be.height,Pn,Be.data):A.texSubImage2D(A.TEXTURE_2D,Y,Gt,we,wt,zt,Pn,Re,Be);A.pixelStorei(A.UNPACK_ROW_LENGTH,Fi),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ce),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ui),A.pixelStorei(A.UNPACK_SKIP_ROWS,or),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Gn),Y===0&&B.generateMipmaps&&A.generateMipmap(Xt),ht.unbindTexture()},this.copyTextureToTexture3D=function(T,B,Q=null,tt=null,Y=0){return T.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,T=arguments[2],B=arguments[3],Y=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,Q,tt,Y)},this.initRenderTarget=function(T){ut.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){E=0,C=0,P=null,ht.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Or=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vd=new z,_d=new ue,yd=new ue,ly=new z,Md=new Qt,zo=new z,Oc=new Sn,bd=new Qt,Bc=new Ur,al=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mf,this.bindMatrix=new Qt,this.bindMatrixInverse=new Qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,zo),this.boundingBox.expandByPoint(zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,zo),this.boundingSphere.expandByPoint(zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oc.copy(this.boundingSphere),Oc.applyMatrix4(s),t.ray.intersectsSphere(Oc)!==!1&&(bd.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(bd),!(this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Mf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;_d.fromBufferAttribute(s.attributes.skinIndex,t),yd.fromBufferAttribute(s.attributes.skinWeight,t),vd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=yd.getComponent(r);if(a!==0){let o=_d.getComponent(r);Md.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(ly.copy(vd).applyMatrix4(Md),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends On{constructor(){super(),this.isBone=!0,this.type="Bone"}},Br=class extends mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=$n,h=$n,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sd=new Qt,cy=new Qt,ol=class n{constructor(t=[],e=[]){this.uuid=Xs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:cy;Sd.multiplyMatrices(o,e[r]),Sd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Br(e,t,t,Nn,qn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ea),this.bones.push(a),this.boneInverses.push(new Qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},ll=class extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Qt,wd=new Qt,Fo=[],Td=new Ri,hy=new Qt,fa=new le,da=new Sn,cl=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ll(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),Td.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),da.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),wd.multiplyMatrices(i,br),fa.matrixWorld=wd,fa.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,_u,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Aa=class extends hs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hl=new z,ul=new z,Ed=new Qt,pa=new Ur,Oo=new Sn,kc=new z,Ad=new z,fl=class extends On{constructor(t=new Ye,e=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)hl.fromBufferAttribute(e,s-1),ul.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=hl.distanceTo(ul);t.setAttribute("lineDistance",new fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;Ed.copy(s).invert(),pa.copy(t.ray).applyMatrix4(Ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=p,d=x-1;g<d;g+=c){let m=h.getX(g),y=h.getX(g+1),M=Bo(this,t,pa,l,m,y);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(x-1),d=h.getX(p),m=Bo(this,t,pa,l,g,d);m&&e.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let g=p,d=x-1;g<d;g+=c){let m=Bo(this,t,pa,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Bo(this,t,pa,l,x-1,p);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bo(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(hl.fromBufferAttribute(a,s),ul.fromBufferAttribute(a,r),e.distanceSqToSegment(hl,ul,kc,Ad)>i)return;kc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(kc);if(!(l<t.near||l>t.far))return{distance:l,point:Ad.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Yi=class extends mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,s=[],r=[],a=[],o=new z,l=new Qt;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(pn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(pn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ra=class extends ei{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$h=class extends Ra{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ko=new z,Vc=new wu,Hc=new wu,Gc=new wu,Yh=class extends ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),c=ko);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),d<1e-4&&(d=g),Vc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,g,d),Hc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,g,d),Gc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,g,d)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Hc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Gc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Vc.calc(l),Hc.calc(l),Gc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function uy(n,t){let e=1-n;return e*e*t}function fy(n,t){return 2*(1-n)*n*t}function dy(n,t){return n*n*t}function _a(n,t,e,i){return uy(n,t)+fy(n,e)+dy(n,i)}function py(n,t){let e=1-n;return e*e*e*t}function my(n,t){let e=1-n;return 3*e*e*n*t}function gy(n,t){return 3*(1-n)*n*n*t}function xy(n,t){return n*n*n*t}function ya(n,t,e,i,s){return py(n,t)+my(n,e)+gy(n,i)+xy(n,s)}var dl=class extends ei{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ya(t,s.x,r.x,a.x,o.x),ya(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zh=class extends ei{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ya(t,s.x,r.x,a.x,o.x),ya(t,s.y,r.y,a.y,o.y),ya(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends ei{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jh=class extends ei{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends ei{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kh=class extends ei{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(_a(t,s.x,r.x,a.x),_a(t,s.y,r.y,a.y),_a(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Rd(o,l.x,c.x,h.x,u.x),Rd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},jh=Object.freeze({__proto__:null,ArcCurve:$h,CatmullRomCurve3:Yh,CubicBezierCurve:dl,CubicBezierCurve3:Zh,EllipseCurve:Ra,LineCurve:pl,LineCurve3:Jh,QuadraticBezierCurve:ml,QuadraticBezierCurve3:Kh,SplineCurve:gl}),Qh=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jh[s.type]().fromJSON(s))}return this}},Fs=class extends Qh{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new pl(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ml(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new dl(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new gl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ra(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ca=class n extends Ye{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=pn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new z,f=new bt,p=new z,x=new z,g=new z,d=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:d=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:d=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-d,p.z=m*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let y=0;y<=e;y++){let M=i+y*h*s,v=Math.sin(M),S=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*S,a.push(u.x,u.y,u.z),f.x=y/e,f.y=E/(t.length-1),o.push(f.x,f.y);let C=l[3*E+0]*v,P=l[3*E+1],b=l[3*E+0]*S;c.push(C,P,b)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,S=v,E=v+t.length,C=v+t.length+1,P=v+1;r.push(S,E,P),r.push(C,P,E)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Os=class n extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xl=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,g=[],d=i/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function y(){let v=new z,S=new z,E=0,C=(e-t)/i;for(let P=0;P<=r;P++){let b=[],_=P/r,L=_*(e-t)+t;for(let W=0;W<=s;W++){let N=W/s,X=N*l+o,j=Math.sin(X),K=Math.cos(X);S.x=L*j,S.y=-_*i+d,S.z=L*K,u.push(S.x,S.y,S.z),v.set(j,C,K).normalize(),f.push(v.x,v.y,v.z),p.push(N,1-_),b.push(x++)}g.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let _=g[b][P],L=g[b+1][P],W=g[b+1][P+1],N=g[b][P+1];(t>0||b!==0)&&(h.push(_,L,N),E+=3),(e>0||b!==r-1)&&(h.push(L,W,N),E+=3)}c.addGroup(m,E,0),m+=E}function M(v){let S=x,E=new bt,C=new z,P=0,b=v===!0?t:e,_=v===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,d*_,0),f.push(0,_,0),p.push(.5,.5),x++;let L=x;for(let W=0;W<=s;W++){let X=W/s*l+o,j=Math.cos(X),K=Math.sin(X);C.x=b*K,C.y=d*_,C.z=b*j,u.push(C.x,C.y,C.z),f.push(0,_,0),E.x=j*.5+.5,E.y=K*.5*_+.5,p.push(E.x,E.y),x++}for(let W=0;W<s;W++){let N=S+W,X=L+W;v===!0?h.push(X,X+1,N):h.push(X+1,X,N),P+=3}c.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bs=class extends Fs{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fs().fromJSON(s))}return this}},vy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=rp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,p;if(i&&(r=Sy(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let x=e;x<s;x+=e)u=n[x],f=n[x+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ia(r,a,e,o,l,p,0),a}};function rp(n,t,e,i,s){let r,a;if(s===Uy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Cd(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Cd(r,n[r],n[r+1],a);return a&&Al(a,a.next)&&(La(a),a=a.next),a}function ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Al(e,e.next)||qe(e.prev,e,e.next)===0)){if(La(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ia(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Ry(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?yy(n,i,s,r):_y(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),La(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=My(ks(n),t,e),Ia(n,t,e,i,s,r,2)):a===2&&by(n,t,e,i,s,r):Ia(ks(n),t,e,i,s,r,1);break}}}function _y(n){let t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=p&&wr(s,o,r,l,a,c,x.x,x.y)&&qe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function yy(n,t,e,i){let s=n.prev,r=n,a=n.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,x=h<u?h<f?h:f:u<f?u:f,g=o>l?o>c?o:c:l>c?l:c,d=h>u?h>f?h:f:u>f?u:f,m=tu(p,x,t,e,i),y=tu(g,d,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=p&&M.x<=g&&M.y>=x&&M.y<=d&&M!==s&&M!==a&&wr(o,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=g&&v.y>=x&&v.y<=d&&v!==s&&v!==a&&wr(o,h,l,u,c,f,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=g&&M.y>=x&&M.y<=d&&M!==s&&M!==a&&wr(o,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=g&&v.y>=x&&v.y<=d&&v!==s&&v!==a&&wr(o,h,l,u,c,f,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function My(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Al(s,r)&&ap(s,i,i.next,r)&&Pa(s,r)&&Pa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),La(i),La(i.next),i=n=r),i=i.next}while(i!==n);return ks(i)}function by(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Py(a,o)){let l=op(a,o);a=ks(a,a.next),l=ks(l,l.next),Ia(a,t,e,i,s,r,0),Ia(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Sy(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=rp(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Iy(c));for(s.sort(wy),r=0;r<s.length;r++)e=Ty(s[r],e);return e}function wy(n,t){return n.x-t.x}function Ty(n,t){let e=Ey(n,t);if(!e)return t;let i=op(e,n);return ks(i,i.next),ks(e,e.next)}function Ey(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&wr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Pa(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ay(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ay(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function Ry(n,t,e,i){let s=n;do s.z===0&&(s.z=tu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cy(s)}function Cy(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function tu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Iy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function wr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Py(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ly(n,t)&&(Pa(n,t)&&Pa(t,n)&&Dy(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||Al(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Al(n,t){return n.x===t.x&&n.y===t.y}function ap(n,t,e,i){let s=Ho(qe(n,t,e)),r=Ho(qe(n,t,i)),a=Ho(qe(e,i,n)),o=Ho(qe(e,i,t));return!!(s!==r&&a!==o||s===0&&Vo(n,e,t)||r===0&&Vo(n,i,t)||a===0&&Vo(e,n,i)||o===0&&Vo(e,t,i))}function Vo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function Ly(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ap(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Pa(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function Dy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function op(n,t){let e=new eu(n.i,n.x,n.y),i=new eu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cd(n,t,e,i){let s=new eu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function La(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Id(t),Pd(i,t);let a=t.length;e.forEach(Id);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Pd(i,e[l]);let o=vy.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Id(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Pd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var vl=class n extends Ye{constructor(t=new Bs([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ny,M,v=!1,S,E,C,P;m&&(M=m.getSpacedPoints(h),v=!0,f=!1,S=m.computeFrenetFrames(h,!1),E=new z,C=new z,P=new z),f||(d=0,p=0,x=0,g=0);let b=o.extractPoints(c),_=b.shape,L=b.holes;if(!os.isClockWise(_)){_=_.reverse();for(let I=0,V=L.length;I<V;I++){let A=L[I];os.isClockWise(A)&&(L[I]=A.reverse())}}let N=os.triangulateShape(_,L),X=_;for(let I=0,V=L.length;I<V;I++){let A=L[I];_=_.concat(A)}function j(I,V,A){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(V,A)}let K=_.length,k=N.length;function D(I,V,A){let ct,Z,ot,ht=I.x-V.x,xt=I.y-V.y,ut=A.x-I.x,R=A.y-I.y,w=ht*ht+xt*xt,J=ht*R-xt*ut;if(Math.abs(J)>Number.EPSILON){let at=Math.sqrt(w),pt=Math.sqrt(ut*ut+R*R),st=V.x-xt/at,Rt=V.y+ht/at,Mt=A.x-R/pt,Tt=A.y+ut/pt,Bt=((Mt-st)*R-(Tt-Rt)*ut)/(ht*R-xt*ut);ct=st+ht*Bt-I.x,Z=Rt+xt*Bt-I.y;let gt=ct*ct+Z*Z;if(gt<=2)return new bt(ct,Z);ot=Math.sqrt(gt/2)}else{let at=!1;ht>Number.EPSILON?ut>Number.EPSILON&&(at=!0):ht<-Number.EPSILON?ut<-Number.EPSILON&&(at=!0):Math.sign(xt)===Math.sign(R)&&(at=!0),at?(ct=-xt,Z=ht,ot=Math.sqrt(w)):(ct=ht,Z=xt,ot=Math.sqrt(w/2))}return new bt(ct/ot,Z/ot)}let $=[];for(let I=0,V=X.length,A=V-1,ct=I+1;I<V;I++,A++,ct++)A===V&&(A=0),ct===V&&(ct=0),$[I]=D(X[I],X[A],X[ct]);let rt=[],dt,nt=$.concat();for(let I=0,V=L.length;I<V;I++){let A=L[I];dt=[];for(let ct=0,Z=A.length,ot=Z-1,ht=ct+1;ct<Z;ct++,ot++,ht++)ot===Z&&(ot=0),ht===Z&&(ht=0),dt[ct]=D(A[ct],A[ot],A[ht]);rt.push(dt),nt=nt.concat(dt)}for(let I=0;I<d;I++){let V=I/d,A=p*Math.cos(V*Math.PI/2),ct=x*Math.sin(V*Math.PI/2)+g;for(let Z=0,ot=X.length;Z<ot;Z++){let ht=j(X[Z],$[Z],ct);et(ht.x,ht.y,-A)}for(let Z=0,ot=L.length;Z<ot;Z++){let ht=L[Z];dt=rt[Z];for(let xt=0,ut=ht.length;xt<ut;xt++){let R=j(ht[xt],dt[xt],ct);et(R.x,R.y,-A)}}}let St=x+g;for(let I=0;I<K;I++){let V=f?j(_[I],nt[I],St):_[I];v?(C.copy(S.normals[0]).multiplyScalar(V.x),E.copy(S.binormals[0]).multiplyScalar(V.y),P.copy(M[0]).add(C).add(E),et(P.x,P.y,P.z)):et(V.x,V.y,0)}for(let I=1;I<=h;I++)for(let V=0;V<K;V++){let A=f?j(_[V],nt[V],St):_[V];v?(C.copy(S.normals[I]).multiplyScalar(A.x),E.copy(S.binormals[I]).multiplyScalar(A.y),P.copy(M[I]).add(C).add(E),et(P.x,P.y,P.z)):et(A.x,A.y,u/h*I)}for(let I=d-1;I>=0;I--){let V=I/d,A=p*Math.cos(V*Math.PI/2),ct=x*Math.sin(V*Math.PI/2)+g;for(let Z=0,ot=X.length;Z<ot;Z++){let ht=j(X[Z],$[Z],ct);et(ht.x,ht.y,u+A)}for(let Z=0,ot=L.length;Z<ot;Z++){let ht=L[Z];dt=rt[Z];for(let xt=0,ut=ht.length;xt<ut;xt++){let R=j(ht[xt],dt[xt],ct);v?et(R.x,R.y+M[h-1].y,M[h-1].x+A):et(R.x,R.y,u+A)}}}O(),lt();function O(){let I=s.length/3;if(f){let V=0,A=K*V;for(let ct=0;ct<k;ct++){let Z=N[ct];Et(Z[2]+A,Z[1]+A,Z[0]+A)}V=h+d*2,A=K*V;for(let ct=0;ct<k;ct++){let Z=N[ct];Et(Z[0]+A,Z[1]+A,Z[2]+A)}}else{for(let V=0;V<k;V++){let A=N[V];Et(A[2],A[1],A[0])}for(let V=0;V<k;V++){let A=N[V];Et(A[0]+K*h,A[1]+K*h,A[2]+K*h)}}i.addGroup(I,s.length/3-I,0)}function lt(){let I=s.length/3,V=0;yt(X,V),V+=X.length;for(let A=0,ct=L.length;A<ct;A++){let Z=L[A];yt(Z,V),V+=Z.length}i.addGroup(I,s.length/3-I,1)}function yt(I,V){let A=I.length;for(;--A>=0;){let ct=A,Z=A-1;Z<0&&(Z=I.length-1);for(let ot=0,ht=h+d*2;ot<ht;ot++){let xt=K*ot,ut=K*(ot+1),R=V+ct+xt,w=V+Z+xt,J=V+Z+ut,at=V+ct+ut;F(R,w,J,at)}}}function et(I,V,A){l.push(I),l.push(V),l.push(A)}function Et(I,V,A){U(I),U(V),U(A);let ct=s.length/3,Z=y.generateTopUV(i,s,ct-3,ct-2,ct-1);G(Z[0]),G(Z[1]),G(Z[2])}function F(I,V,A,ct){U(I),U(V),U(ct),U(V),U(A),U(ct);let Z=s.length/3,ot=y.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);G(ot[0]),G(ot[1]),G(ot[3]),G(ot[1]),G(ot[2]),G(ot[3])}function U(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function G(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return zy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jh[s.type]().fromJSON(s)),new n(i,t.options)}},Ny={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],x=t[s*3+2],g=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-u),new bt(f,1-x),new bt(g,1-m)]:[new bt(o,1-l),new bt(h,1-u),new bt(p,1-x),new bt(d,1-m)]}};function zy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var kr=class n extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new z,x=new bt;for(let g=0;g<=s;g++){for(let d=0;d<=i;d++){let m=r+d/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let g=0;g<s;g++){let d=g*(i+1);for(let m=0;m<i;m++){let y=m+d,M=y,v=y+i+1,S=y+i+2,E=y+1;o.push(M,v,E),o.push(v,S,E)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_l=class n extends Ye{constructor(t=new Bs([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,x=f.holes;os.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=x.length;d<m;d++){let y=x[d];os.isClockWise(y)===!0&&(x[d]=y.reverse())}let g=os.triangulateShape(p,x);for(let d=0,m=x.length;d<m;d++){let y=x[d];p=p.concat(y)}for(let d=0,m=p.length;d<m;d++){let y=p[d];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let d=0,m=g.length;d<m;d++){let y=g[d],M=y[0]+u,v=y[1]+u,S=y[2]+u;i.push(M,v,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Fy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Da=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,f=new z,p=[],x=[],g=[],d=[];for(let m=0;m<=i;m++){let y=[],M=m/i,v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let E=S/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),d.push(E+v,1-M),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let M=h[m][y+1],v=h[m][y],S=h[m+1][y],E=h[m+1][y+1];(m!==0||a>0)&&p.push(M,v,E),(m!==i-1||l<Math.PI)&&p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yl=class n extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new z,u=new z,f=new z;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let g=x/s*r,d=p/i*Math.PI*2;u.x=(t+e*Math.cos(d))*Math.cos(g),u.y=(t+e*Math.cos(d))*Math.sin(g),u.z=e*Math.sin(d),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,d=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,y=(s+1)*p+x;a.push(g,d,y),a.push(d,m,y)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ua=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vs=class extends Ua{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Go(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nu=class extends Vr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,o=2*e-i;break;case wf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:a=t,l=2*i-e;break;case wf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),g=x*x,d=g*x,m=-f*d+2*f*g-f*x,y=(1+f)*d+(-1.5-2*f)*g+(-.5+f)*x+1,M=(-1-p)*d+(1.5+p)*g+.5*x,v=p*d-p*g;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[c+S]+M*a[l+S]+v*a[u+S];return r}},iu=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},su=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case Ch:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Ch;case this.InterpolantFactoryMethodSmooth:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Oy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[f+x]||g!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ch;var Hs=class extends xi{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Jo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends xi{};ru.prototype.ValueTypeName="color";var au=class extends xi{};au.prototype.ValueTypeName="number";var ou=class extends Vr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ml=class extends xi{InterpolantFactoryMethodLinear(t){return new ou(this.times,this.values,this.getValueSize(),t)}};Ml.prototype.ValueTypeName="quaternion";Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends xi{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Jo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends xi{};lu.prototype.ValueTypeName="vector";var cu=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},By=new cu,hu=class{constructor(t){this.manager=t!==void 0?t:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var uu=class extends On{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Wc=new Qt,Ld=new z,Dd=new z,fu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dd),e.updateMatrixWorld(),Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ud=new Qt,ma=new z,Xc=new z,du=class extends fu{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ma.setFromMatrixPosition(t.matrixWorld),i.position.copy(ma),Xc.copy(i.position),Xc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xc),i.updateMatrixWorld(),s.makeTranslation(-ma.x,-ma.y,-ma.z),Ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}},bl=class extends uu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Tu="\\[\\]\\.:\\/",ky=new RegExp("["+Tu+"]","g"),Eu="[^"+Tu+"]",Vy="[^"+Tu.replace("\\.","")+"]",Hy=/((?:WC+[\/:])*)/.source.replace("WC",Eu),Gy=/(WCOD+)?/.source.replace("WCOD",Vy),Wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),qy=new RegExp("^"+Hy+Gy+Wy+Xy+"$"),$y=["material","materials","bones","map"],pu=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ky,"")}static parseTrackName(t){let e=qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$y.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=pu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var Nd=new Qt,Sl=class{constructor(t,e,i=0,s=1/0){this.ray=new Ur(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(t,e=!0,i=[]){return mu(t,this,i,e),i.sort(zd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)mu(t[s],this,i,e);return i.sort(zd),i}};function zd(n,t){return n.distance-t.distance}function mu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)mu(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Yy=n=>{let t=1-1.088*Math.min(n,8)/64;for(let e=0;e<6;e++)t*=t;return .009951+.108*t},lp={wide:{corner:.13,side:.142},normal:{corner:.115,side:.128},tight:{corner:.107,side:.12}},Pi=(n,t,e=0,i=0)=>Math.sqrt(n*n+t*t+e*e+i*i),Cl=n=>Math.round(n*1e6)/1e6,Au={};function Zi(n="normal"){if(Au[n])return Au[n];let t=lp[n]||lp.normal,e=t.corner/Math.SQRT2,i=t.side/2,s=[],r=[],a=.06,o=38*Math.PI/180,l=74*Math.PI/180,c=Cl(Math.cos(o)*a),h=Cl(Math.sin(o)*a),u=Cl(Math.cos(l)*.05),f=Cl(Math.sin(l)*.05),p=y=>{r.push(y);for(let M=0;M<3;M++)s.push([...y[M],...y[M+1]])};for(let y of[-1,1])for(let M of[-1,1])p([[M*(i-u),y*(.56+f)],[M*i,y*.56],[M*(1.12-e),y*.56],[M*(1.12-e+c),y*(.56+h)]]);for(let y of[-1,1])p([[y*(1.12+h),-(.56-e+c)],[y*1.12,-(.56-e)],[y*1.12,.56-e],[y*(1.12+h),.56-e+c]]);let x=.0555,g=t.side*.45,d=(.042+x)/Math.SQRT2-e/2,m=[];for(let y of[-1,0,1])for(let M of[-1,1])m.push(y?{x:y*(1.12+d),z:M*(.56+d),r:x,mx:y*(1.12-e/2),mz:M*(.56-e/2)}:{x:0,z:M*(.56+g+.005),r:g,mx:0,mz:M*.56});return Au[n]={segs:s,cush:r,pockets:m,size:n,m:e,s:i}}var ni=(n,t,e,i=0)=>({id:n,x:t,z:e,out:i});function qs(n,t,e=0,i=0,s=0){let r=Math.cos(n),a=Math.sin(n),o=Math.cos(s),l=Math.sin(s),c=[r*o,-l,a*o],h=[-a,0,r],u=[r*l,o,a*l],f=Math.sqrt(Math.max(0,1-e*e-i*i)),p=[0,1,2].map(g=>e*h[g]+i*u[g]-f*c[g]),x=5*t/(2*.028575);return{vx:r*t*o,vz:a*t*o,wx:x*(p[1]*c[2]-p[2]*c[1]),wy:x*(p[2]*c[0]-p[0]*c[2]),wz:x*(p[0]*c[1]-p[1]*c[0])}}var Na=8;function $s(n,t,e,i={}){let s=Zi(e),r=n.length,a=!i.fast,o=n.map(S=>({id:S.id,x:S.x,z:S.z,y:0,out:S.out,vx:0,vz:0,wx:0,wy:0,wz:0,q:S.q?[...S.q]:[0,0,0,1],fall:0,live:!1})),l=o.find(S=>S.id===0),c=[],h=[],u=[],f=new Set,p=null,x=0,g=null,d=!1;Object.assign(l,t.s||qs(t.ang,t.v,t.a,t.b,t.el)),l.live=!0;let m=()=>{let S=new Float32Array(r*Na);o.forEach((E,C)=>{S.set([E.x,E.y,E.z,...E.q,E.out&&!E.fall?1:0],C*Na)}),h.push(S)};a&&m();let y=0,M=1/60,v=i.max||60;for(;y<v;){let S=0,E=!1;for(let b of o)if(b.live){E=!0;let _=b.vx*b.vx+b.vz*b.vz;_>S&&(S=_)}if(!E&&!o.some(b=>b.fall))break;let C=S>9?3:1,P=.001/C;for(let b=0;b<C;b++){for(let _ of o)_.live&&Zy(_,P);for(let _ of o){if(!_.live||_.out)continue;if(Math.abs(_.x)>1.12-.028575||Math.abs(_.z)>.56-.028575){let W=null;for(let N of s.pockets)(_.x-N.x)**2+(_.z-N.z)**2<N.r*N.r&&(W=N);if(!W&&(Math.abs(_.x)>1.12+.07||Math.abs(_.z)>.56+.09)&&(W=s.pockets.reduce((N,X)=>Pi(_.x-N.x,_.z-N.z)<Pi(_.x-X.x,_.z-X.z)?N:X)),W){_.out=1,_.fall=1e-6,_.px=W.x,_.pz=W.z,u.push({id:_.id,p:s.pockets.indexOf(W),t:y}),c.push({t:y,k:"pot",v:Pi(_.vx,_.vz)});continue}for(let N of s.segs){let X=Jy(_,N);X>0&&(X>.03&&c.push({t:y,k:"rail",v:X}),f.add(_.id),p&&(d=!0))}}}for(let _=0;_<r;_++){let L=o[_];if(!L.out)for(let W=_+1;W<r;W++){let N=o[W];if(N.out||!L.live&&!N.live)continue;let X=N.x-L.x,j=N.z-L.z,K=X*X+j*j;if(K>=4*.028575*.028575||K===0)continue;let k=tM(L,N,X,j,Math.sqrt(K),P,o);if(k>0&&(k>.02&&c.push({t:y,k:"ball",v:k}),!p&&(L===l||N===l))){p=L===l?N.id:L.id,x=y;let D=L===l?N:L;if((D.vx||D.vz)&&(g=Math.atan2(D.vz,D.vx)),i.stop)return{dir:g}}}}for(let _ of o)_.fall&&(_.fall+=P,_.x+=_.vx*P,_.z+=_.vz*P,_.vx+=((_.px-_.x)*60-_.vx*9)*P,_.vz+=((_.pz-_.z)*60-_.vz*9)*P,_.y=-Math.min(.17,4.9*_.fall*_.fall),cp(_,P),_.fall>.3&&(_.fall=0,_.live=!1,_.vx=_.vz=0));y+=P}if(a)for(;y>=M;)m(),M+=1/60}return a&&m(),{balls:o.map(S=>({id:S.id,x:S.x,z:S.z,out:S.out,q:S.q})),frames:h,ev:c,first:p,firstT:x,dir:g,potted:u,rails:[...f],railAfter:d,t:y}}function cp(n,t){let[e,i,s,r]=n.q,a=t/2,o=n.wx*a,l=n.wy*a,c=n.wz*a,h=e+o*r+l*s-c*i,u=i+l*r+c*e-o*s,f=s+c*r+o*i-l*e,p=r-o*e-l*i-c*s,x=1/Pi(h,u,f,p);n.q[0]=h*x,n.q[1]=u*x,n.q[2]=f*x,n.q[3]=p*x}function Zy(n,t){if(n.out)return;let e=n.vx+n.wz*.028575,i=n.vz-n.wx*.028575,s=Pi(e,i);if(s>1e-4){let a=Math.min(1.9620000000000002*t,s*2/7),o=-e/s*a,l=-i/s*a;n.vx+=o,n.vz+=l,n.wz+=5*o/(2*.028575),n.wx-=5*l/(2*.028575)}if(s<.01){let a=Pi(n.vx,n.vz),o=.011*9.81*t;if(a<=o)n.vx=n.vz=n.wx=n.wz=0;else{let l=1-o/a;n.vx*=l,n.vz*=l,n.wz=-n.vx/.028575,n.wx=n.vz/.028575}}let r=11*t;n.wy=Math.abs(n.wy)<=r?0:n.wy-Math.sign(n.wy)*r,n.x+=n.vx*t,n.z+=n.vz*t,cp(n,t),!n.vx&&!n.vz&&!n.wx&&!n.wz&&!n.wy&&(n.live=!1)}function Jy(n,[t,e,i,s]){let r=i-t,a=s-e,o=Math.max(0,Math.min(1,((n.x-t)*r+(n.z-e)*a)/(r*r+a*a))),l=n.x-t-o*r,c=n.z-e-o*a,h=Pi(l,c);if(h>=.028575||h===0)return 0;let u=l/h,f=c/h;n.x+=u*(.028575-h),n.z+=f*(.028575-h);let p=n.vx*u+n.vz*f;if(p>=0)return 0;let x=n.vx*f-n.vz*u,g=-p,d=n.wx*f-n.wz*u,m=-(n.wx*u+n.wz*f),y=n.wy,M=2*.635-1,v=Math.sqrt(1-M*M),S=g/90,E=5/(2*.028575),C=.8-.01*Math.max(0,g-2.5),P=0,b=-1;for(let _=0;_<1200;_++){let L=x+m*.028575*M-y*.028575*v,W=-g*M+d*.028575,N=Math.sqrt(L*L+W*W)||1,X=x-m*.028575,j=g+d*.028575,K=Math.sqrt(X*X+j*j)||1,k=.14*L/N,D=.14*W/N,$=Math.max(0,M+D*v),rt=.2*X/K*$,dt=.2*j/K*$,nt=g;if(x-=(k+rt)*S,g-=(v-M*D+dt)*S,d-=E*(D+dt)*S,m-=E*(k*M-rt)*S,y+=E*k*v*S,P+=Math.abs(nt+g)/2*v*S,b<0&&g<=0)b=P*C*C,P=0;else if(b>=0&&P>=b)break}return n.vx=x*f-g*u,n.vz=-x*u-g*f,n.wx=d*f-m*u,n.wz=-d*u-m*f,n.wy=y,-p}var Ky=3e9,Ru=4e-6,jy=.115;function Qy(n,t,e){let i=[t,e];for(let l=0;l<i.length;l++)for(let c of n)!c.out&&!i.includes(c)&&(c.x-i[l].x)**2+(c.z-i[l].z)**2<(2*.028575+7e-4)**2&&i.push(c);if(i.length<3)return!1;let s=i.length,r=[],a=jy/Math.max(.15,Pi(t.vx-e.vx,t.vz-e.vz));for(let l=0;l<s;l++)for(let c=l+1;c<s;c++)(i[l].x-i[c].x)**2+(i[l].z-i[c].z)**2<(2*.028575+.012)**2&&r.push([i[l],i[c]]);let o=0;for(let l=0;l<1500&&o<60;l++){let c=!1;for(let[h,u]of r){let f=u.x-h.x,p=u.z-h.z,x=f*f+p*p;if(x>=4*.028575*.028575)continue;c=!0;let g=Math.sqrt(x),d=2*.028575-g,m=f/g,y=p/g,M=(h.vx-u.vx)*m+(h.vz-u.vz)*y,v=Math.max(0,Ky*d*Math.sqrt(d)*(1+a*M))*Ru;h.vx-=m*v,h.vz-=y*v,u.vx+=m*v,u.vz+=y*v}for(let h of i)h.x+=h.vx*Ru,h.z+=h.vz*Ru;o=c?0:o+1}for(let l of i)(l.vx||l.vz)&&(l.live=!0);return!0}function tM(n,t,e,i,s,r,a){let o=t.vx-n.vx,l=t.vz-n.vz,c=o*o+l*l,h=e*o+i*l,u=0;h<0&&c>1e-8&&(u=Math.min(r,(-h-Math.sqrt(Math.max(0,h*h-c*(s*s-4*.028575*.028575))))/-c),u>0||(u=0),n.x-=n.vx*u,n.z-=n.vz*u,t.x-=t.vx*u,t.z-=t.vz*u,e=t.x-n.x,i=t.z-n.z,s=Math.sqrt(e*e+i*i));let f=e/s,p=i/s,x=Math.max(0,2*.028575-s)/2+1e-7;n.x-=f*x,n.z-=p*x,t.x+=f*x,t.z+=p*x;let g=(n.vx-t.vx)*f+(n.vz-t.vz)*p;if(g<=0)return 0;if(g>.15&&Qy(a,n,t))return g;let d=(1+.93)/2*g,m=-p,y=f,M=(n.vx-t.vx)*m+(n.vz-t.vz)*y-.028575*(n.wy+t.wy),v=.028575*((n.wz+t.wz)*f-(n.wx+t.wx)*p),S=Pi(M,v);if(n.vx-=f*d,n.vz-=p*d,t.vx+=f*d,t.vz+=p*d,S>1e-6){let E=Math.min(Yy(S)*d,S/7),C=M/S*E,P=v/S*E,b=5/(2*.028575);n.vx-=m*C,n.vz-=y*C,t.vx+=m*C,t.vz+=y*C,n.wy+=b*C,t.wy+=b*C;let _=-b*P;n.wz+=_*f,n.wx-=_*p,t.wz+=_*f,t.wx-=_*p}return n.x+=n.vx*u,n.z+=n.vz*u,t.x+=t.vx*u,t.z+=t.vz*u,n.live=t.live=!0,g}function Ys(n,t,e,i,s){let r=Math.cos(i),a=Math.sin(i),o=9,l=null;for(let u of n){if(u.out||!u.id)continue;let f=u.x-t,p=u.z-e,x=f*r+p*a;if(x<=0)continue;let g=f*f+p*p-x*x,d=4*.028575*.028575;if(g>=d)continue;let m=x-Math.sqrt(d-g);m<o&&(o=m,l=u.id)}let c=(u,f,p)=>p>0?(u-.028575-f)/p:p<0?(-u+.028575-f)/p:9,h=Math.min(c(1.12,t,r),c(.56,e,a));return l===null||h<o?{d:Math.max(0,h),id:null,x:t+r*h,z:e+a*h}:{d:o,id:l,x:t+r*o,z:e+a*o}}var Il=(n,t,e)=>Math.abs(t)<=1.12-.028575-1e-6&&Math.abs(e)<=.56-.028575-1e-6&&!n.some(i=>i.id&&!i.out&&(i.x-t)**2+(i.z-e)**2<4.04*.028575*.028575);function Cu(n,t,e,i=0,s=0){let r=-Math.cos(e),a=-Math.sin(e),o=t.x-a*-i*.028575,l=t.z+r*-i*.028575,c=.028575+s*.028575,h=.03,u=p=>.0066+.0057*Math.min(1.45,p),f=Math.min(r>0?(1.12-o)/r:r<0?(-1.12-o)/r:9,a>0?(.56-l)/a:a<0?(-.56-l)/a:9);for(let[p,x]of[[0,.0365],[.011,.0435],[.05,.0475]]){let g=Math.max(.012,f+p);g<1.45&&(h=Math.max(h,Math.atan2(x+.002+u(g)-c,g)))}for(let p of n){if(p.out||p.id===t.id)continue;let x=p.x-o,g=p.z-l,d=x*r+g*a,m=x*a-g*r;if(d<=0||d>1.5)continue;let y=(.028575+u(d)+.0015)**2-m*m;if(y<=0)continue;let M=Pi(d,c-.028575);h=Math.max(h,Math.atan2(.028575-c,d)+Math.asin(Math.min(1,Math.sqrt(y)/M)))}return Math.min(1.05,h)}var Li=-.8,Iu=2.2,{sin:me,cos:ze,sqrt:fs,atan2:Ks,acos:e1,abs:Pe,min:gn,max:$e,exp:za,PI:si,sign:Pl,hypot:ye}=Math,je=(n,t,e)=>n<t?t:n>e?e:n,Fa=(n,t)=>Ks(me(t-n),ze(t-n)),Zs=n=>(n=je(n,0,1),n*n*(3-2*n)),se=(n,t,e)=>n+(t-n)*e,Ee=new Float64Array(9),rn=new Float64Array(9),ii=new Float64Array(9),hp=new Float64Array(9),An=new Float64Array(3),vi=new Float64Array(3),Js=new Float64Array(3),an=new Float64Array(3),ae=new Float64Array(3),ce=new Float64Array(3),Ne=new Float64Array(3),eM=new Float64Array(3),Pu=(n,t,e,i,s)=>{for(let r=0;r<3;r++){let a=t[e+r*3],o=t[e+r*3+1],l=t[e+r*3+2];for(let c=0;c<3;c++)n[r*3+c]=a*i[s+c]+o*i[s+3+c]+l*i[s+6+c]}return n},Ge=(n,t,e,i,s)=>{let r=fs(t*t+e*e+i*i)||1,a=me(s),o=ze(s),l=1-o;return t/=r,e/=r,i/=r,n[0]=o+t*t*l,n[1]=t*e*l-i*a,n[2]=t*i*l+e*a,n[3]=t*e*l+i*a,n[4]=o+e*e*l,n[5]=e*i*l-t*a,n[6]=t*i*l-e*a,n[7]=e*i*l+t*a,n[8]=o+i*i*l,n},Oa=(n,t,e,i=1,s=9)=>{let r=t[1]*e[2]-t[2]*e[1],a=t[2]*e[0]-t[0]*e[2],o=t[0]*e[1]-t[1]*e[0],l=fs(r*r+a*a+o*o),c=Ks(l,t[0]*e[0]+t[1]*e[1]+t[2]*e[2]);return l<1e-9?Ge(n,0,1,0,0):Ge(n,r,a,o,je(c,-s,s)*i)},Gr=n=>{let t=fs(n[0]*n[0]+n[1]*n[1]+n[2]*n[2])||1;return n[0]/=t,n[1]/=t,n[2]/=t,n},on=(n,t,e,i)=>(n[0]=t,n[1]=e,n[2]=i,n),Lu=new Map,Du=n=>{let t=Lu.get(n);return t||(Lu.set(n,t=nM(n)),t.catch(()=>Lu.delete(n))),t},nM=async n=>{let t="DecompressionStream"in window,e=await fetch(`img/rig-${n}.bin${t?".gz":""}?v=2`);if(!e.ok)throw 0;let i=await(t?new Response(e.body.pipeThrough(new DecompressionStream("gzip"))):e).arrayBuffer(),s=new Uint32Array(i,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),a={},o=4+s;for(let[d,m,y]of r.parts){let M=new Ye,v=(S,E,C)=>{let P=new Ke(new S(i,o,m*E),E,C);return o+=m*E*S.BYTES_PER_ELEMENT,P};M.setAttribute("position",v(Int16Array,4,!0)),M.setAttribute("normal",v(Int8Array,4,!0)),M.setAttribute("uv",v(Uint16Array,2,!0)),M.setAttribute("skinIndex",v(Uint8Array,4,!1)),M.setAttribute("skinWeight",v(Uint8Array,4,!0)),M.setAttribute("color",v(Uint8Array,4,!0)),M.setIndex(new Ke(new Uint16Array(i,o,y),1)),o+=y*2+(-y*2&3),M.boundingSphere=new Sn(new z(0,.42,.1),.8),a[d]=M}let l=r.joints,c=l.length,h=Object.fromEntries(l.map((d,m)=>[d[0],m])),u=new Float64Array(c*3);l.forEach((d,m)=>u.set(d[2],m*3));let f=l.map((d,m)=>{let y=[];for(let M=m;M<c;M++){let v=M;for(;v>m;)v=l[v][1];v===m&&y.push(M)}return y}),p={};if(c)for(let d of"LR"){let m=l[h["hand"+d]][2],y=b=>b.map((_,L)=>_-m[L]),M=y(r.extra["index"+d]),v=y(r.extra["pinky"+d]),S=Gr(y(l[h["fing"+d]][2])),E=d==="L"?-1:1,C=[M[1]*v[2]-M[2]*v[1],M[2]*v[0]-M[0]*v[2],M[0]*v[1]-M[1]*v[0]].map(b=>b*E),P=new Float64Array(9);fp(P,S,C),p[d]={f:S,n:[P[1],P[4],P[7]],A:P,m:M.map((b,_)=>b-v[_])}}let x={};if(c){let d=a.body2.attributes;for(let m=0;m<d.position.count;m++){let y=0,M=-1;for(let S=0;S<4;S++)d.skinWeight.getComponent(m,S)>M&&(M=d.skinWeight.getComponent(m,S),y=d.skinIndex.getComponent(m,S));let v=l[y]?.[0]||"";/^(fing|thumb)/.test(v)&&(x[v]||=[]).push(d.position.getX(m)*Iu,d.position.getY(m)*Iu,d.position.getZ(m)*Iu)}}let g=new Float64Array(r.cloth.flat());return{h:r,tips:x,geo:a,ix:h,rest:u,sub:f,palm:p,N:c,NC:r.nc,NL:r.nl,NG:r.ng,cloth:g,NP:r.cloth.length}};function fp(n,t,e){let i=ye(t[0],t[1],t[2])||1,s=t[0]/i,r=t[1]/i,a=t[2]/i,o=e[0]*s+e[1]*r+e[2]*a,l=e[0]-s*o,c=e[1]-r*o,h=e[2]-a*o,u=ye(l,c,h)||1;return l/=u,c/=u,h/=u,n[0]=s,n[3]=r,n[6]=a,n[1]=l,n[4]=c,n[7]=h,n[2]=r*h-a*c,n[5]=a*l-s*h,n[8]=s*c-r*l,n}function dp(n,t,e,i,s){let r=ze(t),a=me(t),o=e+.172,l=i+.172,c=.235,h=Ks(r,a),u=a,f=-r,p=null,x=gn(r>0?(e+n.x)/r:r<0?(n.x-e)/r:9,a>0?(i+n.z)/a:a<0?(n.z-i)/a:9),g=$e(.075,gn(.215,x+.1))+.03,d=4*(o+l)+2*si*c;for(let m=0;m<192;m++){let y=m>95?.13:0,[M,v]=pp(m/96*d,o,l,c+y),S=M-n.x,E=v-n.z,C=S*u+E*f,P=-(S*r+E*a);for(let b of[1,-1])if(!(C*b<.2))for(let _=0;_<6;_++){let L=_*.26,W=h-b*L,N=me(W),X=ze(W),j=ze(W)*b,K=-me(W)*b,k=b*(-.44+gn(L,.75)),D=ze(W+k)*b,$=-me(W+k)*b,rt=M+N*.38-j*.1,dt=v+X*.38-K*.1,nt=rt+D*.18,St=dt+$*.18,O=rt-D*.18,lt=dt-$*.18;for(let yt of[1,1.12,1.24]){let et=ye(n.x-r*(g+.1)-nt,n.z-a*(g+.1)-St),Et=ye(n.x-r*(yt+.04)-O,n.z-a*(yt+.04)-lt),F=$e(0,et-.45),U=$e(0,Et-.24),G=$e(0,.44-et),I=gn(o+.03-Pe(n.x-r*(yt+.04)),l+.03-Pe(n.z-a*(yt+.04))),V=(I>0?.05+gn(I,.25)*.2:0)+F*F*14+U*U*20+G*G*6+L*L*.03+(yt-1)*.12+(b<0?.05:0)+$e(0,C*b-.27)**2*.15;s&&s.h===b&&ye(s.x-M,s.z-v)<.2&&(V-=.02),(!p||V<p.cost)&&(p={cost:V,x:M,z:v,r:W,h:b,s:yt,tw:k,bd:g,dl:L,over:$e(F,U*1.2),back:P})}}}return p}var pp=(n,t,e,i)=>{let s=si/2*i,r=[2*e,s,2*t,s,2*e,s,2*t,s],a=4*(t+e)+4*s;n=(n%a+a)%a;let o=0;for(;o<7&&n>r[o];)n-=r[o++];let l=n/i;switch(o){case 0:return[t+i,-e+n];case 1:return[t+i*ze(l),e+i*me(l)];case 2:return[t-n,e+i];case 3:return[-t-i*me(l),e+i*ze(l)];case 4:return[-t-i,e-n];case 5:return[-t-i*ze(l),-e-i*me(l)];case 6:return[-t+n,-e-i];default:return[t+i*me(l),-e-i*ze(l)]}},up=(n,t,e,i,s)=>{let r=si/2*s,a=je(n,-e,e),o=je(t,-i,i),l=n-a,c=t-o;!l&&!c&&(e-Pe(n)<i-Pe(t)?l=Pl(n)||1:c=Pl(t)||1);let h=l!==0,u=c!==0,f=2*i,p=f+r,x=p+2*e,g=x+r,d=g+2*i,m=d+r,y=m+2*e;if(h&&u){let M=Ks(Pe(c),Pe(l))*s;return l>0?c>0?f+M:y+r-M:c>0?g-M:d+M}return h?l>0?o+i:g+i-o:c>0?p+e-a:m+a+e},iM=(n,t,e,i,s,r)=>{let a=0,o=1;for(let[l,c,h]of[[n,e-n,s],[t,i-t,r]]){if(Pe(c)<1e-9){if(Pe(l)>=h)return!1;continue}let u=(-h-l)/c,f=(h-l)/c;u>f&&([u,f]=[f,u]),a=$e(a,u),o=gn(o,f)}return a<o},Ll=class{constructor(t,e,i,s){let r=t.N,a=t.NP;this.D=t,this.L=i,this.W=s,this.R=new Float64Array(r*9),this.t=new Float64Array(r*3),this.v=0,this.vx=this.vz=0,this.time=Math.random()*9,this.q=new Float64Array(a*3),this.o=new Float64Array(a*3),this.w=new Float64Array(a*3),this.acc=0,this.fresh=!0,this.pos=null;let o=new Ea;this.sk=new ol(Array(r+a).fill(o),Array(r+a).fill(new Qt)),this.sk.update=()=>{this.wrote&&this.sk.boneTexture&&(this.wrote=!1,this.sk.boneTexture.needsUpdate=!0)},this.sk.computeBoneTexture(),this.mesh=e,this.foot={L:{s:"L",g:1},R:{s:"R",g:-1}},this.swing=null,this.u=0,this.b=0,this.walk=0,this.hand=1,this.warm=0,this.cue={p:new Float64Array(3),d:new Float64Array([0,1,0])},this.lean=.62,this.tw=-.44,this.sg=1,this.wr={L:new Float64Array(3),R:new Float64Array(3)},this.look=new Float64Array(3),this.rest=new Float64Array(a*3),this.len=new Float64Array(a),this.side=new Float64Array(a);let{cloth:l,NC:c,NL:h,NG:u}=t,f=c*h,p=h>1?.22:.14,x=h>1?.86:.93,g=(d,m)=>ye(l[d*3]-l[m*3],l[d*3+1]-l[m*3+1],l[d*3+2]-l[m*3+2]);for(let d=0;d<a;d++){let m=d<f;this.len[d]=m?d<c?h>1?.225:ye(p,ye(l[d*3],l[d*3+2])*(1-x)):g(d,d-c):d<f+u?.14:g(d,d-u),this.side[d]=m?g(d,(d/c|0)*c+(d+1)%c):(d-f)%u<u-1?g(d,d+1):0}this.top=new Float64Array(a*3);for(let d=0;d<c;d++){let m=d*2*si/c;for(let y=0;y<3;y++)this.top[d*3+y]=l[d*3+y]*(y===1?1:x)+(y===1?p:0)}for(let d=0;d<u;d++){let m=(f+d)*3;this.top[m]=l[m]*.72,this.top[m+1]=1.52,this.top[m+2]=l[m+2]*.72}}at(t,e){let{R:i,t:s}=this,r=this.D.rest,a=t*9,o=t*3,l=r[o],c=r[o+1],h=r[o+2];return e[0]=i[a]*l+i[a+1]*c+i[a+2]*h+s[o],e[1]=i[a+3]*l+i[a+4]*c+i[a+5]*h+s[o+1],e[2]=i[a+6]*l+i[a+7]*c+i[a+8]*h+s[o+2],e}one(t,e,i,s,r){let{R:a,t:o}=this,l=t*9,c=t*3,h=o[c]-i,u=o[c+1]-s,f=o[c+2]-r;o[c]=e[0]*h+e[1]*u+e[2]*f+i,o[c+1]=e[3]*h+e[4]*u+e[5]*f+s,o[c+2]=e[6]*h+e[7]*u+e[8]*f+r,Pu(hp,e,0,a,l);for(let p=0;p<9;p++)a[l+p]=hp[p]}rot(t,e,i){i||(i=this.at(t,eM));let s=i[0],r=i[1],a=i[2];for(let o of this.D.sub[t])this.one(o,e,s,r,a)}ik(t,e,i,s,r,a,o,l,c){let h=this.at(t,An),u=this.at(e,vi),f=this.at(i,Js),p=h[0],x=h[1],g=h[2],d=ye(u[0]-p,u[1]-x,u[2]-g),m=ye(f[0]-u[0],f[1]-u[1],f[2]-u[2]),y=s-p,M=r-x,v=a-g,S=ye(y,M,v)||1e-6,E=gn(S,(d+m)*.997);y/=S,M/=S,v/=S;let C=(d*d-m*m+E*E)/(2*E),P=fs($e(0,d*d-C*C)),b=o-p,_=l-x,L=c-g,W=b*y+_*M+L*v;b-=y*W,_-=M*W,L-=v*W;let N=ye(b,_,L)||1;return on(an,u[0]-p,u[1]-x,u[2]-g),on(ae,y*C+b/N*P,M*C+_/N*P,v*C+L/N*P),this.rot(t,Oa(Ee,an,ae)),this.at(e,vi),this.at(i,Js),on(an,Js[0]-vi[0],Js[1]-vi[1],Js[2]-vi[2]),on(ae,p+y*E-vi[0],x+M*E-vi[1],g+v*E-vi[2]),this.rot(e,Oa(Ee,an,ae)),S-E}slide(t,e,i,s,r,a,o,l,c){let h=e-t[0],u=i-t[1],f=s-t[2],p=h*h+u*u+f*f-l*l;if(p<=0)return 0;let x=(h*r+u*a+f*o)*c,g=x*x-p;return x>=0?0:(-x-(g>0?fs(g):0))*c}palm(t,e,i,s,r){let{ix:a,palm:o}=this.D,l=a["hand"+t],c=o[t];fp(Ee,e,i);for(let k=0;k<3;k++)for(let D=0;D<3;D++)rn[k*3+D]=Ee[k*3]*c.A[D*3]+Ee[k*3+1]*c.A[D*3+1]+Ee[k*3+2]*c.A[D*3+2];let h=this.R,u=l*9;for(let k=0;k<3;k++)for(let D=0;D<3;D++)ii[k*3+D]=rn[k*3]*h[u+D*3]+rn[k*3+1]*h[u+D*3+1]+rn[k*3+2]*h[u+D*3+2];this.rot(l,ii);let f=a["twist"+t],p=this.at(f,an),x=this.at(l,ae),g=x[0]-p[0],d=x[1]-p[1],m=x[2]-p[2],y=ye(g,d,m)||1,M=1+ii[0]+ii[4]+ii[8],v=2*Ks(((ii[7]-ii[5])*g+(ii[2]-ii[6])*d+(ii[3]-ii[1])*m)/y,$e(M,1e-6));this.one(f,Ge(rn,g,d,m,je(v,-2.4,2.4)*.55),p[0],p[1],p[2]);let S=l*9,E=c.f,C=c.n,P=h[S]*E[0]+h[S+1]*E[1]+h[S+2]*E[2],b=h[S+3]*E[0]+h[S+4]*E[1]+h[S+5]*E[2],_=h[S+6]*E[0]+h[S+7]*E[1]+h[S+8]*E[2],L=h[S]*C[0]+h[S+1]*C[1]+h[S+2]*C[2],W=h[S+3]*C[0]+h[S+4]*C[1]+h[S+5]*C[2],N=h[S+6]*C[0]+h[S+7]*C[1]+h[S+8]*C[2],X=b*N-_*W,j=_*L-P*N,K=P*W-b*L;on((this.curl||={L:[0,0,0],R:[0,0,0]})[t],X,j,K),this.rot(a["fing"+t],Ge(Ee,X,j,K,s)),this.rot(a["fing2"+t],Ge(Ee,X,j,K,s*1.05)),this.rot(a["fing3"+t],Ge(Ee,X,j,K,s*.7)),this.rot(a["thumb"+t],Ge(Ee,X*1+P*.6*(t==="L"?1:-1),j+b*.6*(t==="L"?1:-1),K+_*.6*(t==="L"?1:-1),r))}ground(t,e){let{ix:i,tips:s,rest:r}=this.D,{R:a,t:o}=this,l=me(t.r),c=ze(t.r),[h,u,f]=this.curl[e],p=this.L,x=this.W;for(let g of["fing","fing2","fing3","thumb","fing2","fing3"]){let d=i[g+e],m=d*9,y=d*3,M=0;this.at(d,an);for(let v of g==="fing"?[g,"fing2","fing3"]:g==="fing2"?[g,"fing3"]:[g]){let S=s[v+e],E=i[v+e],C=E*9,P=E*3;if(S)for(let b=0;b<S.length;b+=3){let _=S[b],L=S[b+1],W=S[b+2],N=a[C]*_+a[C+1]*L+a[C+2]*W+o[P],X=a[C+3]*_+a[C+4]*L+a[C+5]*W+o[P+1],j=a[C+6]*_+a[C+7]*L+a[C+8]*W+o[P+2],K=Pe(t.x+N*c+j*l),k=Pe(t.z-N*l+j*c);if(K>p+.13||k>x+.13)continue;let D=(K<p-.004&&k<x-.004?0:.0375)+.002-Li,$=D-X;$>0&&$<.12&&(M=$e(M,$/$e(.012,ye(N-an[0],j-an[2]))))}}if(M>.01){let v=1,S=ae;on(S,0,0,0);let E=s[g+e];if(E){let C=E[0],P=E[1],b=E[2];S[0]=a[m]*C+a[m+1]*P+a[m+2]*b+o[y]-an[0],S[2]=a[m+6]*C+a[m+7]*P+a[m+8]*b+o[y+2]-an[2]}f*S[0]-h*S[2]<0&&(v=-1),this.rot(d,Ge(Ee,h*v,u*v,f*v,gn(.9,M)),on(ce,an[0],an[1],an[2]))}}}local(t,e,i,s,r){let a=me(t.r),o=ze(t.r),l=e-t.x,c=s-t.z;return r[0]=l*o-c*a,r[1]=i-Li,r[2]=l*a+c*o,r}stand(t,e,i,s,r,a,o){let l=me(i),c=ze(i),h=this.b,u=this.hand,f=e.g===-u,p=e.g*se(.105,f?.17:.16,h)*a,x=se(e.g>0?.13:.09,f?-.1:.27,Zs(h));return o[0]=s+p*c+x*l,o[1]=r-p*l+x*c,o[2]=i+e.g*se(.14,f?.55:.1,h),o}walkTo(t,e,i){let s=this.L+.172,r=this.W+.172,a=.36,o=e.x-t.x,l=e.z-t.z,c=ye(o,l),h=e.x,u=e.z,f=c;if(c>.3&&iM(t.x,t.z,e.x,e.z,s+.2,r+.2)){let _=4*(s+r)+2*si*a,L=up(t.x,t.z,s,r,a),N=((up(e.x,e.z,s,r,a)-L)%_+_)%_;this.way==null&&(this.way=N<=_/2?1:-1),this.way<0&&(N=_-N),f=N;let[X,j]=pp(L+this.way*gn(.32,N),s,r,a);h=X,u=j}else this.way=null;let p=h-t.x,x=u-t.z,g=ye(p,x)||1,d=gn(1.8,fs(2*1.5*f)),m=f>.45;p/=g,x/=g;let y=p*d-this.vx,M=x*d-this.vz,v=ye(y,M),S=3.4*i;v>S&&(y*=S/v,M*=S/v),this.vx+=y,this.vz+=M,this.v=ye(this.vx,this.vz);let E=gn(1,c/$e(1e-6,this.v*i));c<.004?(t.x=e.x,t.z=e.z,this.v=this.vx=this.vz=0):(t.x+=this.vx*i*E,t.z+=this.vz*i*E);let C=m&&this.v>.25?Ks(this.vx,this.vz):e.r,P=Fa(t.r,C),b=je(P*7,-3.6,3.6);this.wr_=(this.wr_||0)+je(b-(this.wr_||0),-22*i,22*i),t.r+=Pe(this.wr_*i)>Pe(P)&&Pe(P)<.02?P:this.wr_*i,this.left=f,this.turn=P}step1(t,e,i,s){let r=this.v,a=je(.36+.28*r,.36,.84),o=this.vx/(r||1),l=this.vz/(r||1);this.u+=$e(r*s/a,r<.45?s/.42:0);let c=this.u,h=$e(0,1-c),u=gn((h+.5)*a,this.left),f=this.left<(h+.55)*a;if(this.stand(e,t,f?i.r:e.r+je(this.turn,-.5,.5)*.4,f?i.x:e.x+o*u,f?i.z:e.z+l*u,f?1:.62,ce),!f){let g=this.b>.1?1:0,d=se(t.g>0?.13:.09,0,g),m=me(e.r),y=ze(e.r);ce[0]-=d*m*.6,ce[1]-=d*y*.6}let p=Zs(c);t.x=se(t.x0,ce[0],p),t.z=se(t.z0,ce[1],p),t.r=t.r0+Fa(t.r0,ce[2])*p;let x=ye(ce[0]-t.x0,ce[1]-t.z0);t.y=me(si*je(c,0,1))*(.025+gn(.07,x*.08)),t.p=se(t.p0,0,Zs(c*2.2))-.3*me(si*je((c-.45)/.55,0,1))*gn(1,x/.8),c>=1&&(t.y=0,t.p=0,this.last=t,this.swing=null)}feet(t,e,i){let{L:s,R:r}=this.foot;if(this.fresh||this.spin)for(let l of[s,r])this.stand(t,l,t.r,t.x,t.z,1,ce),l.x=ce[0],l.z=ce[1],l.r=ce[2],l.y=l.p=0;if(this.swing&&this.step1(this.swing,t,e,i),!this.swing){let l=this.v>.12&&this.left>.1,c=null;if(l)this.last?c=this.last===s?r:s:c=s.x*this.vx+s.z*this.vz<r.x*this.vx+r.z*this.vz?s:r;else{let h=0;for(let u of[s,r]){this.stand(t,u,e.r,e.x,e.z,1,ce);let f=ye(ce[0]-u.x,ce[1]-u.z)/.045+Pe(Fa(u.r,ce[2]))/.22;f>1&&f*(u===this.last?.6:1)>h&&(h=f*(u===this.last?.6:1),c=u)}c||(this.last=null)}c&&(this.swing=c,this.u=0,c.x0=c.x,c.z0=c.z,c.r0=c.r,c.p0=c.p)}let a=this.vx/(this.v||1),o=this.vz/(this.v||1);for(let l of[s,r])if(l!==this.swing){let c=this.v>.05?(t.x-l.x)*a+(t.z-l.z)*o:0;l.p+=(je((c-.1)/.26,0,1)*.75-l.p)*(1-za(-i*18)),l.y=0}this.still=!this.swing}pose(t,e,i,s){let{D:r,R:a,t:o}=this,{ix:l,N:c}=r,h=Zs(this.b),u=this.walk,f=this.hand,p=this.time,x=f>0?"R":"L",g=f>0?"L":"R",d=this.foot;a.fill(0),o.fill(0);for(let U=0;U<c;U++)a[U*9]=a[U*9+4]=a[U*9+8]=1;let m=me(p*1.5)*(1-u),y=me(p*.43)*.012*(1-u)*(1-h),M=this.swing?(this.swing.g>0?1:-1)*me(si*je(this.u,0,1)):0;this.ph=(this.ph||0)+(M-(this.ph||0))*(1-za(-s*16));let v=this.ph*u,S=-.014-.022*u-.03*h+.012*Pe(v);for(let U=0;U<c;U++)o[U*3]=y-v*.022,o[U*3+1]=S;let E=this.local(t,d.L.x,0,d.L.z,ce)[2],C=this.local(t,d.R.x,0,d.R.z,ce)[2],P=je((E-C)*.35,-.28,.28)*u,b=this.lean*h;this.at(l.thighL,Ne),this.at(l.thighR,ce),on(Ne,0,(Ne[1]+ce[1])/2,(Ne[2]+ce[2])/2),b>.001&&this.rot(0,Ge(Ee,1,0,0,b),Ne),this.rot(0,Ge(Ee,0,1,0,-P)),this.rot(0,Ge(Ee,0,0,1,v*.035-y*1.5));let _=gn(1,b/.62),L=this.tw*f*h;this.rot(l.spine1,Ge(Ee,1,0,0,.16*_+.03*u)),this.rot(l.spine2,Ge(Ee,1,0,0,.14*_)),this.rot(l.chest,Ge(Ee,1,0,0,.18*_+m*.011)),(L||u)&&(on(ae,0,ze(b*.6),me(b*.6)),this.rot(l.spine1,Ge(Ee,ae[0],ae[1],ae[2],L*.45+P*1.1)),this.rot(l.spine2,Ge(Ee,ae[0],ae[1],ae[2],L*.3+P*.5)),this.rot(l.chest,Ge(Ee,ae[0],ae[1],ae[2],L*.25)));for(let U of"LR"){let G=d[U],I=G.r-t.r,V=r.rest,A=l["foot"+U]*3,ct=r.h.extra["ball"+U],Z=V[A]-ct[0],ot=V[A+1],ht=V[A+2]-ct[2],xt=ot*ze(G.p)-ht*me(G.p),ut=ot*me(G.p)+ht*ze(G.p);this.local(t,G.x,Li+G.y,G.z,ce),G.ax=ce[0]+Z*ze(I)+ut*me(I),G.ay=ce[1]+xt,G.az=ce[2]-Z*me(I)+ut*ze(I),G.a=I}let W=0;for(let U of"LR"){let G=d[U],I=this.at(l["thigh"+U],An),V=ye(I[0]-G.ax,I[2]-G.az),A=.873,ct=fs($e(0,A*A-V*V));W=$e(W,I[1]-G.ay-ct)}if(this.dn=$e(W,(this.dn||0)*za(-s*10)),this.dn>0)for(let U=0;U<c;U++)o[U*3+1]-=this.dn;for(let U of"LR"){let G=d[U],I=G.g;this.at(l["thigh"+U],An);let V=An[0]+me(G.a)*2+I*.1,A=An[2]+ze(G.a)*2;this.miss=$e(this.miss||0,this.ik(l["thigh"+U],l["shin"+U],l["foot"+U],G.ax,G.ay,G.az,V,.6,A));let ct=l["foot"+U],Z=ct*9;Pu(rn,Ge(Ee,0,1,0,G.a),0,Ge(ii,1,0,0,G.p),0);for(let ot=0;ot<3;ot++)for(let ht=0;ht<3;ht++)Ee[ot*3+ht]=rn[ot*3]*a[Z+ht*3]+rn[ot*3+1]*a[Z+ht*3+1]+rn[ot*3+2]*a[Z+ht*3+2];this.rot(ct,Ee),G.p>0&&this.rot(l["toe"+U],Ge(Ee,ze(G.a),0,-me(G.a),-G.p))}let N=this.cue,X=Zs(u*1.2)*(1-h),j=-f,K=se(.232*j,.33*j,X),k=se(1.08,.93,X)+m*.002,D=se(.374,.2,X)+v*j*.03*X,$=se(.395,.86,X);on(Ne,.05*j*X,1,.24*X),Gr(Ne);let rt=K+Ne[0]*$,dt=k+Ne[1]*$,nt=D+Ne[2]*$;if(h>0&&i){this.local(t,i.x,i.y,i.z,ce);let U=me(t.r),G=ze(t.r),I=i.dx*G-i.dz*U,V=i.dy,A=i.dx*U+i.dz*G,ct=this.sg,Z=ce[0]-I*ct,ot=ce[1]-V*ct,ht=ce[2]-A*ct,xt=h,ut=me(si*xt);K=se(K,Z,xt)+j*.08*ut,k=se(k,ot,xt)+.05*ut,D=se(D,ht,xt)+.06*ut;let R=Zs(xt*1.15-.05);on(Ne,se(Ne[0],I,R)+.001,se(Ne[1],V,R),se(Ne[2],A,R)+.3*me(si*R)*0),Gr(Ne),$=se($,ct,xt),rt=K+Ne[0]*$,dt=k+Ne[1]*$,nt=D+Ne[2]*$,xt>.999&&(rt=ce[0],dt=ce[1],nt=ce[2])}{let U=me(t.r),G=ze(t.r);N.p[0]=t.x+rt*G+nt*U,N.p[1]=dt+Li,N.p[2]=t.z-rt*U+nt*G,N.d[0]=Ne[0]*G+Ne[2]*U,N.d[1]=Ne[1],N.d[2]=-Ne[0]*U+Ne[2]*G}this.local(t,this.look[0],this.look[1],this.look[2],ce);let St=ce[0],O=ce[1],lt=ce[2];for(let[U,G,I]of[["neck",.42,.75],["head",.75,.9]]){let V=l.head*9,A=this.at(l.head,An);if(on(an,a[V+2],a[V+5],a[V+8]),on(ae,St-A[0],O-A[1]-.05,lt-A[2]),Gr(ae),h<.5&&(ae[1]=$e(ae[1],-.42),Gr(ae)),this.rot(l[U],Oa(Ee,an,ae,G*se(.75,1,h),I)),U==="head"){let ct=[a[V+1],a[V+4],a[V+7]],Z=[a[V+2],a[V+5],a[V+8]],ot=Ks(-(Z[2]*ct[0]-Z[0]*ct[2]),ct[1]*ye(Z[0],Z[2])+.001);this.rot(l.head,Ge(Ee,Z[0],Z[1],Z[2],je(ot,-.5,.5)*-.7))}}{let U=l.head*9;for(let G of"LR"){let I=this.at(l["eye"+G],An);on(an,a[U+2],a[U+5],a[U+8]),on(ae,St-I[0],O-I[1],lt-I[2]),Gr(ae),this.rot(l["eye"+G],Oa(Ee,an,ae,1,.38))}}let yt=-j*Ne[1],et=Ne[0],Et=Ne[1],F=Ne[2];{let U=f,G=0,I=0;if(h>0&&i){let Rt=me(t.r),Mt=ze(t.r),Tt=i.dx*Mt-i.dz*Rt,Bt=i.dx*Rt+i.dz*Mt,gt=ye(Tt,Bt)||1;U=se(f,Bt/gt*f,h),I=se(0,-Tt/gt*f,h)}let V=U*et+G*Et+I*F;U-=V*et,G-=V*Et,I-=V*F;let A=ye(U,G,I)||1;U/=A,G/=A,I/=A;let ct=(G*F-I*Et)*f,Z=(I*et-U*F)*f,ot=(U*Et-G*et)*f,ht=K-ct*.078-U*.036,xt=k-Z*.078-G*.036,ut=D-ot*.078-I*.036;this.rot(l["clav"+x],Ge(Ee,0,0,1,f*.06*(1-h)));let R=this.at(l["arm"+x],ce),w=h>.5?this.slide(R,ht,xt,ut,et,Et,F,.512,1):0;ht+=et*w,xt+=Et*w,ut+=F*w;let J=se(-.7,-et*1.6,h),at=R[0]+se(j*.62,-et*1.5,h),pt=R[1]+se(-.72,1.7,h),st=R[2]+se(-.62,-F*1.5,h);this.reach=this.ik(l["arm"+x],l["fore"+x],l["hand"+x],ht,xt,ut,at,pt,st),on(an,ct,Z,ot),on(ae,U,G,I),this.palm(x,[ct,Z,ot],[U,G,I],.98,.5),this.grip=[K,k,D]}{let U=-j;this.rot(l["clav"+g],Ge(Ee,0,0,1,-U*.1*(1-h))),h>0&&this.rot(l["clav"+g],Ge(Ee,0,1,0,-U*.3*h));let G=this.at(l["arm"+g],ce),I=(g==="L"?C-E:E-C)*.5*u,V=G[0]+U*(.085+.02*u),A=G[1]-.52+Pe(I)*.12,ct=G[2]+.07+I*.62,Z=[-U*.02,-1,.16+I*.8],ot=[-U,0,-.15],ht=.3,xt=.1;if(h>0&&i){let ut=i,R=this.bd||.24,w=ut.bx-ut.dx*0,J=me(t.r),at=ze(t.r),pt=ye(ut.dx,ut.dz)||1,st=ut.dx/pt,Rt=ut.dz/pt,Mt=ut.cx-st*R,Tt=ut.cz-Rt*R,Bt=this.bed(Mt,Tt,st,Rt),gt=ut.ty+(R-.036)*ut.sl,At=$e(Bt+.047,gt-.024);this.local(t,Mt-st*.115+Rt*f*.062,At,Tt-Rt*.115-st*f*.062,ae);{let H=st*at-Rt*J,It=st*J+Rt*at,it=this.slide(G,ae[0],ae[1],ae[2],H,0,It,.512,-1);it&&(ae[0]+=H*it,ae[2]+=It*it,ae[1]=$e(this.bed(Mt+st*(it-.115),Tt+Rt*(it-.115),st,Rt)+.047,ae[1]-it*ut.sl))}let Ft=Zs(this.b*1.1-.1),Wt=me(si*Ft);V=se(V,ae[0],Ft),A=se(A,ae[1],Ft)+.1*Wt,ct=se(ct,ae[2],Ft);let Ut=st+-Rt*f*.42,ee=Rt+st*f*.42,Kt=Ut*at-ee*J,ge=Ut*J+ee*at;Z=[se(Z[0],Kt,Ft),se(Z[1],-.1,Ft),se(Z[2],ge,Ft)],ot=[se(ot[0],0,Ft),se(0,-1,Ft),se(ot[2],0,Ft)],ht=se(ht,.09,Ft),xt=se(xt,.05,Ft)}this.arm2=ye(V-G[0],A-G[1],ct-G[2]),this.sh=[G[0],G[1],G[2]],this.reach2=this.ik(l["arm"+g],l["fore"+g],l["hand"+g],V,A,ct,G[0]+se(U*.7,U*1.1,h),G[1]+se(-.4,.25,h),G[2]+se(-1.2,.3,h)),this.palm(g,Z,ot,ht,xt),h>.4&&(this.ground(t,g),this.ground(t,x))}}bed(t,e,i,s){let r=0;for(let a of[-.12,0,.09])(Pe(t+i*a)>this.L-.012||Pe(e+s*a)>this.W-.012)&&(r=.0475);return r}cloth(t,e){if(!this.D.NP){this.cv=0;return}let{D:i,q:s,o:r,rest:a,R:o,t:l,w:c}=this,{cloth:h,NC:u,NL:f,NG:p,NP:x,ix:g}=i,d=u*f,m=me(t.r),y=ze(t.r),M=(k,D,$,rt,dt,nt,St)=>{let O=D*9,lt=D*3;St[nt]=o[O]*$+o[O+1]*rt+o[O+2]*dt+l[lt],St[nt+1]=o[O+3]*$+o[O+4]*rt+o[O+5]*dt+l[lt+1],St[nt+2]=o[O+6]*$+o[O+7]*rt+o[O+8]*dt+l[lt+2]},v=(k,D)=>{let $=k[D],rt=k[D+2];k[D]=t.x+$*y+rt*m,k[D+1]+=Li,k[D+2]=t.z-$*m+rt*y},S=this.tw_||=new Float64Array(x*3),E=[0,0,0],C=[0,0,0];for(let k=0;k<x;k++){let D=k*3,$=k<d;if($){let rt=k%u*3,dt=.3;if(M(k,0,h[rt],h[rt+1],h[rt+2],0,E),k<u)a[D]=E[0],a[D+1]=E[1],a[D+2]=E[2];else{let nt=h[D]-h[rt],St=h[D+1]-h[rt+1],O=h[D+2]-h[rt+2];a[D]=E[0]+nt+(o[0]*nt+o[1]*St+o[2]*O-nt)*dt,a[D+1]=E[1]+St+(o[3]*nt+o[4]*St+o[5]*O-St)*dt,a[D+2]=E[2]+O+(o[6]*nt+o[7]*St+o[8]*O-O)*dt}}else{let rt=k<d+p?.45:.75,dt=(k-d)*3,nt=this.skin_||=new Float64Array(p*12),St=ye(h[D],h[D+2])||1;M(k,g.head,h[D],h[D+1],h[D+2],0,E),M(k,g.chest,h[D],h[D+1],h[D+2],0,C),M(k,g.chest,h[D]*(1+1/St),h[D+1],h[D+2]*(1+1/St),dt+p*6,nt);for(let O=0;O<3;O++)nt[dt+O]=C[O];v(nt,dt),v(nt,dt+p*6);for(let O=0;O<3;O++)nt[dt+p*6+O]-=nt[dt+O];for(let O=0;O<3;O++)a[D+O]=E[O]+(C[O]-E[O])*rt}v(a,D),k<u?(M(k,0,this.top[D],this.top[D+1],this.top[D+2],D,S),v(S,D)):!$&&k<d+p&&(M(k,g.head,this.top[D],this.top[D+1],this.top[D+2],D,S),v(S,D))}this.fresh&&(s.set(a),r.set(a),this.acc=0);let P=this.cap||=[0,1,2,3].map(()=>new Float64Array(7)),b=0;for(let k of"LR"){this.at(g["thigh"+k],An),this.at(g["shin"+k],vi),this.at(g["foot"+k],Js);for(let[D,$,rt,dt]of[[An,vi,.115,.108],[vi,Js,.108,.1]]){let nt=P[b++];nt[0]=D[0],nt[1]=D[1],nt[2]=D[2],v(nt,0),nt[3]=$[0],nt[4]=$[1],nt[5]=$[2];{let St=nt[3],O=nt[5];nt[3]=t.x+St*y+O*m,nt[4]+=Li,nt[5]=t.z-St*m+O*y}nt[6]=rt,nt.r2=dt}}let _=this.toe_||=[new Float64Array(6),new Float64Array(6)];["L","R"].forEach((k,D)=>{let $=g["foot"+k],rt=$*9,dt=$*3,nt=_[D];for(let[St,O,lt]of[[0,0,0],[3,-.02,.17]]){nt[St]=o[rt+1]*O+o[rt+2]*lt+l[dt],nt[St+1]=o[rt+4]*O+o[rt+5]*lt+l[dt+1],nt[St+2]=o[rt+7]*O+o[rt+8]*lt+l[dt+2];let yt=nt[St],et=nt[St+2];nt[St]=t.x+yt*y+et*m,nt[St+1]+=Li,nt[St+2]=t.z-yt*m+et*y}}),this.at(g.hips,An);let L=t.x+An[0]*y+An[2]*m,W=An[1]+Li-.02,N=t.z-An[0]*m+An[2]*y;this.acc=gn(this.acc+e,.05);let X=0,j=this.L+.185,K=this.W+.185;for(;this.acc>=1/60;){this.acc-=1/60;for(let k=0;k<x;k++){let D=k*3,$=k<d,rt=$?.955:.93,dt=$?f>1?.02+.03*(3-(k/u|0)):.12:k<d+p?.2:.1;for(let nt=0;nt<3;nt++){let St=je(s[D+nt]-r[D+nt],-.09,.09)*rt;r[D+nt]=s[D+nt],s[D+nt]+=St+(nt===1?-9.8/3600:0)+(a[D+nt]-s[D+nt]-St)*dt}}for(let k=0;k<4;k++){for(let D=0;D<x;D++){let $=D*3,rt=D<d,dt=rt?D<u:D<d+p,nt=dt?$:$-(rt?u:p)*3,St=dt?S:s,O=s[$]-St[nt],lt=s[$+1]-St[nt+1],yt=s[$+2]-St[nt+2],et=ye(O,lt,yt)||1e-6,Et=this.len[D],F=(et-Et)/et;dt?(s[$]-=O*F,s[$+1]-=lt*F,s[$+2]-=yt*F):(s[$]-=O*F*.8,s[$+1]-=lt*F*.8,s[$+2]-=yt*F*.8,s[nt]+=O*F*.2,s[nt+1]+=lt*F*.2,s[nt+2]+=yt*F*.2)}for(let D=0;D<x;D++){let $=this.side[D];if(!$)continue;let rt=D<d,dt=rt?(D/u|0)*u+(D+1)%u:D+1,nt=D*3,St=dt*3,O=s[St]-s[nt],lt=s[St+1]-s[nt+1],yt=s[St+2]-s[nt+2],et=ye(O,lt,yt)||1e-6,Et=$*(rt?1.3:1.12),F=$*.55,U=et>Et?(et-Et)/et/2:et<F?(et-F)/et/2:0;U&&(O*=U,lt*=U,yt*=U,s[nt]+=O,s[nt+1]+=lt,s[nt+2]+=yt,s[St]-=O,s[St+1]-=lt,s[St+2]-=yt)}for(let D=0;D<d;D++){let $=D*3,rt=$-u*3,dt=t.r+D%u*2*si/u,nt=me(dt),St=ze(dt);for(let O of P)for(let lt=D<u?1:0;lt<2;lt++){let yt=lt?s[$]:(s[$]+s[rt])/2,et=lt?s[$+1]:(s[$+1]+s[rt+1])/2,Et=lt?s[$+2]:(s[$+2]+s[rt+2])/2,F=O[4]-O[1],U=je((et-O[1])/(Pe(F)<.05?-.05:F),0,1),G=yt-O[0]-(O[3]-O[0])*U,I=Et-O[2]-(O[5]-O[2])*U,V=se(O[6],O.r2,U),A=G*St-I*nt;if(Pe(A)>=V)continue;let ct=fs(V*V-A*A)-G*nt-I*St;ct>0&&(s[$]+=nt*ct,s[$+2]+=St*ct,lt||(s[rt]+=nt*ct*.6,s[rt+2]+=St*ct*.6))}if(D<u){let O=s[$]-L,lt=s[$+1]-W,yt=s[$+2]-N,et=ye(O,lt,yt)||1e-6;if(et<.165){let Et=.165/et;s[$]=L+O*Et,s[$+1]=W+lt*Et,s[$+2]=N+yt*Et}}if(s[$+1]>-.24&&s[$+1]<.05&&Pe(s[$])<j&&Pe(s[$+2])<K&&(j-Pe(s[$])<K-Pe(s[$+2])?s[$]=j*Pl(s[$]):s[$+2]=K*Pl(s[$+2])),s[$+1]<Li+.02&&(s[$+1]=Li+.02),f>1&&D>=d-u)for(let O of _){let lt=O[3]-O[0],yt=O[5]-O[2],et=je(((s[$]-O[0])*lt+(s[$+2]-O[2])*yt)/(lt*lt+yt*yt||1),0,1),Et=ye(s[$]-O[0]-lt*et,s[$+2]-O[2]-yt*et),F=se(O[1],O[4],et)+.09-je((Et-.11)/.08,0,1)*.12;Et<.19&&s[$+1]<F&&(s[$+1]=F)}}}for(let k=d;k<x;k++){let D=k*3,$=(k-d)*3,rt=$+p*6,dt=this.skin_,nt=(s[D]-dt[$])*dt[rt]+(s[D+1]-dt[$+1])*dt[rt+1]+(s[D+2]-dt[$+2])*dt[rt+2]+.004;nt<0&&(s[D]-=dt[rt]*nt,s[D+1]-=dt[rt+1]*nt,s[D+2]-=dt[rt+2]*nt)}for(let k=0;k<x*3;k++)X=$e(X,Pe(s[k]-r[k]))}this.cv=X;for(let k=0;k<x*3;k++)if(!(Pe(s[k])<9)){this.fresh=!0;return}for(let k=0;k<x;k++)this.local(t,s[k*3],s[k*3+1],s[k*3+2],E),c[k*3]=E[0],c[k*3+1]=E[1],c[k*3+2]=E[2]}write(){this.wrote=!0;let t=this.sk.boneMatrices,{R:e,t:i,D:s,w:r}=this,{N:a,NC:o,NL:l,NG:c,NP:h,cloth:u,ix:f}=s,p=o*l,x=(g,d,m,y,M,v)=>{let S=g*16;t[S]=d[m],t[S+1]=d[m+3],t[S+2]=d[m+6],t[S+3]=0,t[S+4]=d[m+1],t[S+5]=d[m+4],t[S+6]=d[m+7],t[S+7]=0,t[S+8]=d[m+2],t[S+9]=d[m+5],t[S+10]=d[m+8],t[S+11]=0,t[S+12]=y,t[S+13]=M,t[S+14]=v,t[S+15]=1};for(let g=0;g<a;g++)x(g,e,g*9,i[g*3],i[g*3+1],i[g*3+2]);for(let g=0;g<h;g++){let d=g*3,m=g<p,y=m?g<o:g<p+c,M=m?0:f.chest,v=M*9,S=y?-1:d-(m?o:c)*3,E=u[d]-(y?this.top[d]:u[S]),C=u[d+1]-(y?this.top[d+1]:u[S+1]),P=u[d+2]-(y?this.top[d+2]:u[S+2]);if(on(an,e[v]*E+e[v+1]*C+e[v+2]*P,e[v+3]*E+e[v+4]*C+e[v+5]*P,e[v+6]*E+e[v+7]*C+e[v+8]*P),y){let b=this.top,_=m?0:f.head,L=_*9,W=_*3;on(ae,r[d]-(e[L]*b[d]+e[L+1]*b[d+1]+e[L+2]*b[d+2]+i[W]),r[d+1]-(e[L+3]*b[d]+e[L+4]*b[d+1]+e[L+5]*b[d+2]+i[W+1]),r[d+2]-(e[L+6]*b[d]+e[L+7]*b[d+1]+e[L+8]*b[d+2]+i[W+2]))}else on(ae,r[d]-r[S],r[d+1]-r[S+1],r[d+2]-r[S+2]);Pu(rn,Oa(Ee,an,ae),0,e,v),x(a+g,rn,0,r[d]-(rn[0]*u[d]+rn[1]*u[d+1]+rn[2]*u[d+2]),r[d+1]-(rn[3]*u[d]+rn[4]*u[d+1]+rn[5]*u[d+2]),r[d+2]-(rn[6]*u[d]+rn[7]*u[d+1]+rn[8]*u[d+2]))}}step(t,e,i,s,r){r>.09&&(r=.09),this.pos&&ye(t.x-this.pos[0],t.z-this.pos[1])>.5&&(this.fresh=!0),this.time+=r,this.miss=0;let a=i||e,o=ye(a.x-t.x,a.z-t.z),l=i&&o<.05&&Pe(Fa(t.r,i.r))<.2&&this.v<.12;if(this.b>.02&&(!i||o>.35||i.h!==this.hand)){this.b=$e(0,this.b-r/.8),this.v=this.vx=this.vz=0,this.left=0,this.turn=0;let u=this.here||={};u.x=t.x,u.z=t.z,u.r=t.r,a=u}else i&&this.b<.05&&(this.hand=i.h),this.walkTo(t,a,r),(l||i&&this.b>.05)&&(this.b=gn(1,this.b+r/.8));if(i){let u=1-za(-r*6);this.tw+=(i.tw*i.h-this.tw)*u,this.sg+=(i.s-this.sg)*u,this.bd=i.bd,this.lean+=(je(.62+gn(.2,i.over*1.5)+(this.need||0),.46,1.02)-this.lean)*u}this.walk+=((this.v>.15?1:0)-this.walk)*(1-za(-r*7)),this.feet(t,a,r),s&&(this.cs=s);let c=this.b>0?this.cs:null;return this.b>.9&&i?this.need=je((this.need||0)+(this.arm2>.49?1:this.arm2<.43?-1:0)*r*.7,-.16,.5):i||(this.need=0),this.pose(t,i,c,r),this.cloth(t,r),this.fresh&&(this.fresh=!1,this.cloth(t,0)),this.write(),this.pos=[t.x,t.z],o>.004||this.swing||Pe(Fa(t.r,a.r))>.01||(i?this.b<1:this.b>0)||this.cv>.0012?2:1}};var Ba=(n,t,e)=>new z(n,t,e),Dl=2.2,mp=-.8,Wr={tee:{n:"تيشيرت",c:[15921386,2237739,11740714,2052008,2059077,14260764]},shirt:{n:"قميص",c:[3885675,15921386,2500654,7021104,4151877,10122832]},stripe:{n:"مقلّم",c:[16777215,16758944,10469631]},jacket:{n:"جاكيت",c:[16777215,16767400,10335456]},suit:{n:"بدلة",c:[16777215,9414360,14201994]},thobe:{n:"ثوب وشماغ",c:[11736605,16052198],cn:["شماغ أحمر","غترة بيضا"]}},zu={short02:"قصير",short01:"كثيف",short04:"مرجّع"},_p=[16771544,14726284,12158048,8213048],yp=[15713184,13605488,10447944,6701096];var gp=(n,t,e)=>t.includes(n)?n:e,xp=(n,t)=>Number.isInteger(n)&&n>=0&&n<t?n:0,js=(n,t=0)=>{n=n&&typeof n=="object"?n:{o:["tee","shirt","jacket","stripe"][t%4],c:[3,0,0,0][t%4],h:["short02","short04","short01","short02"][t%4],b:t%2?0:1,s:1};let e=gp(n.o,Object.keys(Wr),"tee");return{o:e,c:xp(n.c,Wr[e].c.length),h:gp(n.h,Object.keys(zu),"short02"),b:n.b?1:0,s:xp(n.s,_p.length)}},Uu=new Map,sM=(n,t)=>{let e=Uu.get(n);return e||(e=t(),Uu.set(n,e),e.catch(()=>Uu.delete(n))),e},rM=n=>sM("t"+n,()=>new Promise((t,e)=>{let i=new Image;i.onload=()=>{let s=new mn(i);s.colorSpace=sn,s.anisotropy=4,s.needsUpdate=!0,t(s)},i.onerror=e,i.src=`img/man-${n}.webp?v=1`})),aM=n=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.fillStyle="#f4efe6",e.fillRect(0,0,128,128),n!==16052198){e.fillStyle="#b3161d";for(let s=0;s<4;s++)for(let r=0;r<4;r++)(r+s)%2&&(e.fillRect(r*32+3,s*32+3,26,26),e.fillRect(r*32-4,s*32+12,40,8),e.fillRect(r*32+12,s*32-4,8,40))}let i=new Yi(t);return i.colorSpace=sn,i.anisotropy=4,i.wrapS=i.wrapT=Yn,i.repeat.set(17,13),i},Ul=(n,t)=>{let e=document.createElement("canvas");return e.width=e.height=n,t(e.getContext("2d"),n/1024),e},Nu=n=>"#"+n.toString(16).padStart(6,"0"),vp=["face","hand","armL","armR"],oM=(n,[t,e,i,s],r)=>{let a=n.atlas,o={face:t,hand:t,armL:t,armR:t,eye:e,brow:i,shoe:s},l=Ul(1024,f=>{let p=(x,g,d=4)=>{f.fillStyle=g,f.fillRect(x[0]-d,x[1]-d,x[2]+2*d,x[3]+2*d)};a.cloth&&(p(a.cloth[0],"#f0ece3"),p(a.black[0],"#0d0c0c"));for(let x in o){if(!a[x])continue;let[g,d]=a[x],m=o[x].image,y=m.width,M=m.height,v=S=>f.drawImage(m,d[0]*y,d[1]*M,(d[2]-d[0])*y,(d[3]-d[1])*M,g[0]-S,g[1]-S,g[2]+2*S,g[3]+2*S);f.save(),f.beginPath(),f.rect(g[0]-2,g[1]-2,g[2]+4,g[3]+4),f.clip(),x!=="brow"&&v(2),v(0),vp.includes(x)&&(f.globalCompositeOperation="multiply",p(g,Nu(_p[r.s]))),x==="brow"&&(f.globalCompositeOperation="source-in",p(g,"#241a14")),f.restore()}}),c=Ul(128,(f,p)=>{f.fillStyle="#00eb00",f.fillRect(0,0,128,128);for(let[x,g]of[...vp.map(d=>[d,158]),["eye",64],["shoe",140]]){if(!a[x])continue;let d=a[x][0];f.fillStyle=`rgb(0,${g},0)`,f.fillRect(d[0]*p,d[1]*p,d[2]*p,d[3]*p)}}),h=new Yi(l),u=new Yi(c);return h.colorSpace=sn,h.anisotropy=4,h.flipY=u.flipY=!1,[h,u]},lM=(n,t,e,i)=>{let s=Ul(1024,a=>{if(a.drawImage(n.image,0,0,1024,1024),a.globalCompositeOperation="multiply",a.fillStyle=Nu(i),!e)return a.fillRect(0,0,1024,1024);let o=Ul(1024,l=>{let c=t.attributes.uv,h=t.index.array;l.fillStyle=Nu(i),l.fillRect(0,0,1024,1024),l.globalCompositeOperation="destination-out",l.lineWidth=4,l.lineJoin="round",l.beginPath();for(let u=e;u<h.length;u+=3){for(let f=0;f<3;f++)l[f?"lineTo":"moveTo"](c.getX(h[u+f])*1024,(1-c.getY(h[u+f]))*1024);l.closePath()}l.fill("nonzero"),l.stroke()});a.drawImage(o,0,0)}),r=new Yi(s);return r.colorSpace=sn,r.anisotropy=4,r};async function cM(n,t,e,i){let s=n.o==="thobe",[r,a,...o]=await Promise.all([Du(n.o),s?null:Du("hair"),...[n.b?"beard":"skin","eye","brow",n.o+"-s",...s?[]:[n.o,n.h]].map(rM)]),[l,c]=oM(r.h,o,n),h=Wr[n.o].c[n.c],u=[l,c],f={side:Dn,vertexColors:!0,envMapIntensity:1.25},p=S=>{let E=new Ua({...f,...S});return u.push(E),E},x=[["body",r.geo,p({map:l,roughnessMap:c,roughness:1,alphaTest:.3})]];if(s){let S=aM(h);u.push(S),x.push(["ghutra",r.geo,p({map:S,roughness:.92})])}else{let S=o[4];h!==16777215&&u.push(S=lM(S,r.geo.wear,n.o==="suit"?0:r.h.tint,h)),x.push(["wear",r.geo,p({map:S,roughness:.92})],[n.h,a.geo,p({map:o[5],color:7234138,roughness:.7,alphaTest:.35})])}let g=new zn,d=x.map(([S,E,C])=>{let P=new al(E[S],C);return P.name=S,P.src=E,P.bindMode="detached",P.boundingSphere=new Sn(Ba(0,.42,.1),.85),P.scale.setScalar(Dl),g.add(P),P}),m=new Ll(r,d[0],e,i),y=new Qt().makeScale(Dl,Dl,Dl);for(let S of d)S.bind(m.sk,y);u.push(m.sk);let M=t.clone();M.visible=!0;let v=!1;return{g,rig:m,cue:M,lod(S){let E=S>(v?2.9:3.2);if(E!==v){v=E;for(let C of d)C.geometry=C.src[C.name+(E?"2":"")]}},free(){for(let S of u)S.dispose()}}}function Mp(n,t,e,i,s,r,a){let o=new Map,l=JSON.stringify,c=(v,S)=>Math.atan2(Math.sin(S-v),Math.cos(S-v)),h=null,u=[0,0,0],f=Ba(0,0,0),p=Ba(0,0,0),x=Ba(0,1,0),g={},d=v=>{v.m&&(n.remove(v.m.g),n.remove(v.m.cue),v.m.free(),v.m=null)},m=(v,S)=>{let E=l(S);v.k!==E&&(v.k=E,cM(S,e(),i,s).then(C=>{if(v.k!==E||!o.has(v.id))return C.free();d(v),v.m=C,C.g.visible=!1,C.cue.visible=!1,n.add(C.g,C.cue),r()}).catch(()=>{v.k="",setTimeout(()=>o.get(v.id)===v&&!v.k&&m(v,S),5e3)}))},y=v=>{let S=v.m,E=Math.hypot(t.position.x-v.x,t.position.z-v.z);S.g.position.set(v.x,mp,v.z),S.g.rotation.y=v.r,S.g.visible=E>(t.position.y>1.3?.2:.6)&&(t.near<.1||f.set(v.x,.9-.32*v.b,v.z).sub(t.position).dot(t.getWorldDirection(p))>t.near+.1),S.lod(Math.hypot(E,t.position.y-.2)*Math.tan(t.fov/114.6)/.45),S.g.visible||(S.cue.visible=!1)},M=(v,S,E,C)=>{let P=v.m,b=P.rig,_=h?.id===v.id,L=e(),W=a(),N=null;if(_){let nt=h.c.x+","+h.c.z+","+h.ang;nt!==v.sk&&!(C&&v.st)&&(v.sk=nt,v.st=dp(h.c,h.ang,i,s,v.st)),N=v.st}else v.sk=v.st=null;if(v.face!=null?(v.x=v.tx,v.z=v.tz,v.r=v.face,b.spin=!0):b.spin=!1,N&&L.visible){f.set(0,1,0).applyQuaternion(L.quaternion);let nt=Math.hypot(f.x,f.z)||1;g.x=L.position.x,g.y=L.position.y,g.z=L.position.z,g.dx=f.x,g.dy=f.y,g.dz=f.z,g.cx=h.c.x,g.cz=h.c.z,g.sl=-f.y/nt,(!C||g.ty==null||g.id!==v.id)&&(g.ty=g.y-((h.c.x-g.x)*f.x/nt+(h.c.z-g.z)*f.z/nt)*g.sl,g.id=v.id)}let X=v.goal||={};X.x=v.tx,X.z=v.tz,X.r=v.face!=null?v.face:Math.atan2(-v.tx,-v.tz);let j=1-Math.exp(-S*6),K=_&&(C||b.b>.8)?.8:0,k=v.face!=null?v.x+Math.sin(v.r)*3:_?h.c.x+Math.cos(h.ang)*K:W.x,D=v.face!=null?v.z+Math.cos(v.r)*3:_?h.c.z+Math.sin(h.ang)*K:W.z;if(b.look[0]+=(k-b.look[0])*j,b.look[1]=v.face!=null?.85:0,b.look[2]+=(D-b.look[2])*j,!E&&!_&&v.rest&&(v.busy=Math.hypot(X.x-v.x,X.z-v.z)>.004,!v.busy))return!1;let $=b.step(v,X,N,N&&g.id===v.id?g:null,S);v.b=b.b,v.rest=$<2;let rt=P.cue,dt=!C||b.b>.98||!_;return rt.visible=dt,dt&&(rt.position.fromArray(b.cue.p),rt.quaternion.setFromUnitVectors(x,p.fromArray(b.cue.d)),_&&(L.visible=!1)),$>1};return{men:o,person(v,S,E,C,P,b){let _=o.get(v);return _||(_={id:v,x:S,z:E,r:Math.atan2(-S,-E),b:0,k:""},o.set(v,_)),Object.assign(_,{tx:S,tz:E,n:C,face:b}),m(_,P),_},shooter(v,S){h=v&&o.has(v)?{id:v,...S}:null},ready(v){let S=o.get(v);return!S||!S.m||S.b>.995},step(v,S=!0,E=!1){let C=!1;for(let P of o.values()){if(!P.m){P.x=P.tx,P.z=P.tz;continue}let b=e(),_=b.visible;C=M(P,v,S,E)||C,y(P),h?.id===P.id&&!P.m.g.visible&&(b.visible=_)}return C},tags(){let v=[];for(let[S,E]of o){if(!E.m?.g.visible||!E.n)continue;let C=Math.sin(E.r),P=Math.cos(E.r),b=E.m.rig.at(E.m.rig.D.ix.head,u),_=Ba(E.x+b[0]*P+b[2]*C,mp+b[1]+.3,E.z-b[0]*C+b[2]*P).project(t);_.z<1&&Math.abs(_.x)<1.1&&Math.abs(_.y)<1.1&&v.push({id:S,n:E.n,x:(_.x+1)/2,y:(1-_.y)/2})}return v},leave(v){for(let[S,E]of o)(!v||S===v)&&(o.delete(S),d(E));(!v||h?.id===v)&&(h=null)}}}var Fu=()=>({value:Array.from({length:16},()=>new ue)}),fn={uRf:{value:1},uC:Fu(),uY:Fu(),uZ:Fu(),uB:{value:Array.from({length:16},()=>new ue)},uN:{value:16},uLp:{value:[new z,new z,new z]},uLc:{value:new $t},uAm:{value:new $t},uSoft:{value:9},uCl:{value:new $t},uFelt:{value:null},uPk:{value:Array.from({length:6},()=>new z)}},bp=`
uniform vec4 uB[16];uniform vec3 uLp[3];uniform vec3 uLc,uAm,uCl;uniform float uSoft;uniform vec3 uPk[6];
float ballAO(vec3 p,vec3 n){float a=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05||l2<b.w*b.w*1.03&&dot(n,d)<0.)continue;float l=sqrt(l2);a*=1.-clamp(dot(n,d)/l,0.,1.)*min(1.,b.w*b.w/l2)*.96;}return a;}
// نفس نتيجة ballAO و ballSh للمبات الثلاث، بدورة وحدة. الكور الموجودة أول القائمة
vec4 ballAll(vec3 p,vec3 n){vec3 r0=normalize(uLp[0]-p),r1=normalize(uLp[1]-p),r2=normalize(uLp[2]-p);vec4 o=vec4(1.);for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05)continue;float w2=b.w*b.w;
 if(!(l2<w2*1.03&&dot(n,d)<0.))o.w*=1.-clamp(dot(n,d)/sqrt(l2),0.,1.)*min(1.,w2/l2)*.96;
 if(l2<=.045){vec3 q=-vec3(dot(d,r0),dot(d,r1),dot(d,r2)),h=q*q-(l2-w2),e=-b.w+sqrt(max(vec3(0.),w2-h)),t=-q-sqrt(max(vec3(0.),h));o.xyz*=mix(vec3(1.),smoothstep(vec3(-.12),vec3(1.),1.4*uSoft*e/max(t,vec3(1e-5))+.25),step(vec3(1e-5),t));}}return o;}
float ballSh(vec3 p,vec3 lp){vec3 rd=normalize(lp-p);float s=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 oc=p-b.xyz;float c2=dot(oc,oc);if(c2>.045)continue;float q=dot(oc,rd),c=c2-b.w*b.w,h=q*q-c;float d=-b.w+sqrt(max(0.,b.w*b.w-h)),t=-q-sqrt(max(0.,h));if(t>0.)s*=smoothstep(-.12,1.,1.4*uSoft*d/t+.25);}return s;}
`,hM="varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",Sp=()=>new Kn({uniforms:{...fn},vertexShader:hM,fragmentShader:bp+`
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
 gl_FragColor=vec4(c,1.);}`.replace(/L_/g,1.12.toFixed(4)).replace(/W_/g,.56.toFixed(4))}),uM=`uniform float uRf;uniform vec4 uC[16],uY[16],uZ[16];
vec4 ballRef(vec3 p,vec3 r,float px,out float ao){ao=1.;float tm=1e5,cv=0.;int id=-1;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float q=dot(d,r);if(q<=0.)continue;float l2=dot(d,d),w2=b.w*b.w,h2=l2-q*q;
 if(l2<.05)ao*=1.-q/sqrt(l2)*min(1.,w2/l2)*.96;if(h2>=w2||q>=tm)continue;tm=q;id=i;cv=smoothstep(0.,clamp(q*px,.0004,b.w*.6),b.w-sqrt(h2));}
 if(id<0)return vec4(0.);vec4 b=uB[id],k=uC[id];vec3 o=p-b.xyz;float q=dot(o,r);vec3 h=p+r*(-q-sqrt(max(0.,q*q-dot(o,o)+b.w*b.w))),n=(h-b.xyz)/b.w;
 float ny=abs(dot(n,uY[id].xyz)),nz=abs(dot(n,uZ[id].xyz)),e=clamp(tm*px/b.w,.02,.5);vec3 wh=vec3(.93,.875,.74),c=k.rgb;if(k.w>.5)c=mix(c,wh,smoothstep(.689-e,.689+e,ny));if(k.w>-.5)c=mix(c,wh,smoothstep(.857-e*.5,.857+e*.5,nz));
 float g=smoothstep(-1.,.35,n.y);vec3 li=uAm*3.,gl=vec3(0.),m=reflect(r,n);for(int i=0;i<3;i++){vec3 l=uLp[i]-h;float d2=dot(l,l);l/=sqrt(d2);li+=uLc*.92*max(0.,dot(n,l))/d2;gl+=uLc*smoothstep(.985,.998,dot(m,l));}
 return vec4(c*(li*mix(.22,1.,g)+uCl*uLc*.16*(1.-g))+gl*1.5,cv);}
`;function wp(n){let t=new Vs({map:n,roughness:.16,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1,ior:1.52});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,fn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`+bp+uM).replace("#include <opaque_fragment>",`
 {vec3 n=normalize(vBn),v=normalize(cameraPosition-vBw),r=reflect(-v,n);float ao=ballAO(vBw,n);float g=smoothstep(-1.,.35,n.y);float gao=mix(.22,1.,g)*mix(.45,1.,ao);
 float up=smoothstep(-.75,.12,r.y);vec3 dfl=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse;
 float cr,nv=max(.08,dot(n,v));vec4 rf=vec4(0.);if(uRf>.5)rf=ballRef(vBw,r,distance(cameraPosition,vBw)*.085/nv,cr);else cr=ballAO(vBw,r);
 vec3 bounce=uCl*diffuseColor.rgb*uLc*.16*(1.-g)*ao;
 outgoingLight=dfl*gao+bounce+(outgoingLight-dfl-0.*n)*mix(.3,1.,up)*mix(.35,1.,cr)*(1.-rf.w)+rf.rgb*rf.w*(.115+.86*pow(1.-nv,5.));}
#include <opaque_fragment>`)},t}function Ou(n,t={}){n&&(n.wrapS=n.wrapT=Yn);let e=new Vs({map:n,roughness:.42,clearcoat:.85,clearcoatRoughness:.09,...t});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,fn),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`).replace("#include <opaque_fragment>",`{vec3 dd=reflectedLight.directDiffuse,df=dd+reflectedLight.indirectDiffuse,sp=max(vec3(0.),outgoingLight-df);float side=smoothstep(.75,.2,vBn.y);
 df=mix(df,dd+diffuseColor.rgb*vec3(.2,.15,.1),side);sp=mix(sp,vec3(dot(sp,vec3(.33)))*.25,side);sp=sp/(1.+max(sp.r,max(sp.g,sp.b))*1.1);outgoingLight=df+sp;}
#include <opaque_fragment>`),n&&(i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`{float ax=abs(vBw.x)-${1.12.toFixed(3)},az=abs(vBw.z)-${.56.toFixed(3)};bool lng=az>ax;vec2 q=lng?vec2(vBw.x*.62+(vBw.z>0.?.37:0.),(vBw.z+vBw.y*sign(vBw.z)*-1.)*2.4):vec2(vBw.z*.62+(vBw.x>0.?.61:.13),(vBw.x+vBw.y*sign(vBw.x)*-1.)*2.4);vec4 t=texture2D(map,q);diffuseColor*=t;float mt=abs(ax-az);if(vBn.y>.5)diffuseColor.rgb*=mix(.45,1.,smoothstep(0.,.0016,mt));float un=smoothstep(-.02,-.2,vBw.y);diffuseColor.rgb*=1.-.6*un;}`))},e}var fM="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",Nl=class{constructor(t){this.gl=t;let e=(r,a)=>{let o=new gi(4,4,{type:Ws,samples:a||0,depthBuffer:!!r,minFilter:Un,magFilter:Un});return r&&(o.depthTexture=new Fr(4,4,$i)),o};this.main=e(1,4),this.a=e(),this.b=e(),this.g1=e(),this.g2=e(),this.g3=e(),this.g4=e(),this.cam=new Ta(-1,1,1,-1,0,1),this.quad=new le(new Ci(2,2)),this.sc=new Or,this.sc.add(this.quad),this.quad.frustumCulled=!1;let i=(r,a)=>new Kn({uniforms:Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{value:l}])),vertexShader:fM,fragmentShader:"varying vec2 vU;"+a,depthTest:!1,depthWrite:!1}),s="uniform sampler2D tD;uniform float n,f,zf,zr;float vz(vec2 u){float d=texture2D(tD,u).r;return n*f/(f-d*(f-n));}float coc(vec2 u){return clamp((vz(u)-zf)/zr,0.,1.);}";this.down=i({t:null,tD:null,n:0,f:0,zf:0,zr:1},s+"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;gl_FragColor=vec4(min(c,vec3(9.)),coc(vU));}"),this.blur=i({t:null,px:new bt,r:9},"uniform sampler2D t;uniform vec2 px;uniform float r;void main(){vec4 c=texture2D(t,vU);float R=c.a*r;vec3 s=c.rgb;float w=1.;if(R>.4)for(int i=1;i<20;i++){float k=float(i),q=sqrt(k/20.)*R,a=k*2.39996;vec4 e=texture2D(t,vU+vec2(cos(a),sin(a))*q*px);float g=smoothstep(q-1.5,q+.5,e.a*r);s+=e.rgb*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}"),this.bright=i({t:null},"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l)*min(1.,5./max(l,.01)),1.);}"),this.gauss=i({t:null,d:new bt},"uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+d*1.41).rgb+texture2D(t,vU-d*1.41).rgb)*.297;s+=(texture2D(t,vU+d*3.29).rgb+texture2D(t,vU-d*3.29).rgb)*.0945;s+=(texture2D(t,vU+d*5.2).rgb+texture2D(t,vU-d*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}"),this.fin=i({t:null,tB:null,tG:null,tH:null,tD:null,n:0,f:0,zf:0,zr:1,ex:1,tm:0,sat:1.16},s+`uniform sampler2D t,tB,tG,tH;uniform float ex,tm,sat;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(t,vU).rgb;vec4 b=texture2D(tB,vU);vec2 e=vec2(dFdx(vU.x),dFdy(vU.y))*.9;float k=0.;for(int i=0;i<4;i++){k+=smoothstep(.02,.2,coc(vU+(i==1?vec2(-1.,.4)*e:i==2?vec2(.4,1.)*e:i==0?vec2(-.4,-1.)*e:vec2(1.,-.4)*e)));}c=mix(c,b.rgb,k*.25);c+=texture2D(tG,vU).rgb*.1+texture2D(tH,vU).rgb*.16;
 vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));c=aces(c);c=pow(c,vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`)}size(t,e,i){let s=Math.round(t*i),r=Math.round(e*i);this.w=s,this.h=r,this.main.setSize(s,r);let a=o=>[Math.max(2,s>>o),Math.max(2,r>>o)];this.a.setSize(...a(1)),this.b.setSize(...a(1)),this.g1.setSize(...a(2)),this.g2.setSize(...a(2)),this.g3.setSize(...a(4)),this.g4.setSize(...a(4))}pass(t,e){this.quad.material=t,this.gl.setRenderTarget(e),this.gl.render(this.sc,this.cam)}render(t,e,i,s,r,a){let o=this.gl,l=(p,x)=>{for(let g in x)p.uniforms[g].value=x[g];return p},c={tD:this.main.depthTexture,n:e.near,f:e.far,zf:i,zr:s},h=this.a.height;o.setRenderTarget(this.main),o.render(t,e),this.pass(l(this.down,{t:this.main.texture,...c}),this.a),this.blur.uniforms.px.value.set(1/this.a.width,1/h),this.pass(l(this.blur,{t:this.a.texture,r:h*.0135}),this.b),this.pass(l(this.blur,{t:this.b.texture,r:h*.0045}),this.a);let u=(p,x,g)=>{this.pass(l(this.bright,{t:g}),p)};this.pass(l(this.bright,{t:this.a.texture}),this.g1);let f=(p,x,g)=>{this.gauss.uniforms.d.value.set(g/p.width,0),this.pass(l(this.gauss,{t:p.texture}),x),this.gauss.uniforms.d.value.set(0,g/p.height),this.pass(l(this.gauss,{t:x.texture}),p)};f(this.g1,this.g2,1.4),this.gauss.uniforms.d.value.set(1/this.g3.width,0),this.pass(l(this.gauss,{t:this.g1.texture}),this.g3),f(this.g3,this.g4,1.3),f(this.g3,this.g4,2.2),this.pass(l(this.fin,{t:this.main.texture,tB:this.a.texture,tG:this.g1.texture,tH:this.g3.texture,...c,ex:r,tm:a%10}),null)}};function Tp(n,t,e,i){let s=t.width,r=t.height,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);let l=o.getImageData(0,0,s,r).data,c=new Float32Array(s*r*4),h=Float32Array.from({length:256},(x,g)=>g?Math.pow(2,g/255*16-9):0);for(let x=0;x<r;x++){let g=(.5-(x+.5)/r)*Math.PI,d=Math.sin(g),m=Math.cos(g);for(let y=0;y<s;y++){let M=(x*s+y)*4,v=((r-1-x)*s+y)*4,S=h[l[M]],E=h[l[M+1]],C=h[l[M+2]];if(d<0){let P=((y+.5)/s-.5)*2*Math.PI,b=.147/-d,_=Math.cos(P)*m*b,L=Math.sin(P)*m*b;Math.abs(_)<1.12&&Math.abs(L)<.56&&(S*=e.r*4,E*=e.g*4,C*=e.b*4)}c[v]=S*i[0],c[v+1]=E*i[1],c[v+2]=C*i[2],c[v+3]=1}}let u=new Br(c,s,r,Nn,qn);u.mapping=Ma,u.colorSpace=Ii,u.minFilter=u.magFilter=Un,u.needsUpdate=!0;let f=new zr(n),p=f.fromEquirectangular(u);return f.dispose(),u.dispose(),p}var zl=.05,Ze=(n,t,e)=>new z(n,t,e),Xr={green:748344,blue:675776,wine:9179433,camel:11040314},qr=[16249312,15904e3,737198,13834002,5053324,15882752,27448,7997976,657932],dM="٠١٢٣٤٥٦٧٨٩",kn=n=>String(n).replace(/\d/g,t=>dM[t]),ds=n=>"#"+n.toString(16).padStart(6,"0"),Bu=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},ku=(n,t=0,e=t)=>{let i=new Yi(n);return i.colorSpace=sn,i.anisotropy=4,t&&(i.wrapS=i.wrapT=Yn,i.repeat.set(t,e)),i};function Ep(n){return ku(Bu(1024,512,(t,e,i)=>{t.scale(2,2),e/=2,i/=2;let s=ds(qr[n>8?n-8:n]);if(t.fillStyle=n>8||!n?ds(qr[0]):s,t.fillRect(0,0,e,i),n>8&&(t.fillStyle=s,t.fillRect(0,66,e,124)),!n){t.fillStyle="#c9302c";for(let[r,a]of[[128,128],[384,128],[0,128],[512,128],[256,128]])t.beginPath(),t.arc(r,a,9,0,7),t.fill();return}for(let r of[128,384])t.fillStyle="#f8f3e6",t.beginPath(),t.arc(r,128,44,0,7),t.fill(),t.fillStyle="#17171b",t.font=`700 ${n>9?52:64}px Marhey, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(kn(n),r,132)}))}var Bn=Math.PI,Fl={yard:{p:[[-.72,1.16,0],[0,1.16,0],[.72,1.16,0]],c:[1,.87,.7],wb:[.8,.98,1.25],k:1.02,soft:7,am:[.05,.036,.024],ex:1.12,e:1.25},hall:{p:[[-.75,1.24,0],[0,1.24,0],[.75,1.24,0]],c:[.92,.96,1],wb:[1.05,1,.92],k:.95,soft:4.5,am:[.03,.045,.08],ex:1.1,e:1.25}},Ol=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n}),ka=(n,t={})=>{let e=new mn(n);return e.colorSpace=sn,e.anisotropy=8,e.needsUpdate=!0,Object.assign(e,t)},pM=Array.from({length:16},(n,t)=>{let e=new $t(qr[t>8?t-8:t]);return new ue(e.r,e.g,e.b,t?+(t>8):-1)});function Ap(n){let t=new rl({canvas:n,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.toneMapping=Ai,t.outputColorSpace=Ii;let e=new Or,i=new bn(46,1,.03,14),s=new Nl(t),r=Math.min(1.5,devicePixelRatio||1),a=0,o=0;e.background=new $t(328450);let l=null,c=null,h=null,u=Sp(),f=Fl.yard,p=[2.6,1.8],x=new Map,g={},d={},m=(F,U=16777215)=>{let G=new Vs({color:U,...F});return G.envMap=h,G},y=F=>{e.remove(F),F.traverse(U=>U.geometry?.dispose())},M=async F=>g[F]||=await Ol("img/"+F+".webp");function v(F){l&&y(l),l=new zn;let U=Zi(F.pocket),G=F.place==="hall",I=Pt=>(l.add(Pt),Pt);et.pk=U.pockets,fn.uCl.value.set(Xr[F.cloth]||Xr.green),U.pockets.forEach((Pt,he)=>fn.uPk.value[he].set(Pt.x,Pt.z,Pt.r));let V=new Bs,A=1.12+.11,ct=.56+.125;V.moveTo(-A,-ct),V.lineTo(A,-ct),V.lineTo(A,ct),V.lineTo(-A,ct),V.closePath();for(let Pt of U.pockets){let he=new Fs;he.absarc(Pt.x,Pt.z,Pt.r,0,Bn*2),V.holes.push(he)}let Z=new _l(V,48);Z.rotateX(-Bn/2),I(new le(Z,u));let ot=Pt=>new ti({color:16777215,transparent:!0,opacity:Pt,depthWrite:!1}),ht=I(new le(new Ci(.0028,.56*2-.004),ot(.16)));ht.rotation.x=-Bn/2,ht.position.set(-1.12/2,6e-4,0);let xt=I(new le(new Os(.0075,24),ot(.4)));xt.rotation.x=-Bn/2,xt.position.set(1.12/2,6e-4,0);let ut=[],R=Ze(0,0,0),w=(...Pt)=>{for(let he=0;he<Pt.length;he+=3){let[Ue,pe,Te]=Pt.slice(he,he+3),Se=Ze(...pe).sub(Ze(...Ue)).cross(Ze(...Te).sub(Ze(...Ue))),cn=Ze(...Ue).add(Ze(...pe)).add(Ze(...Te)).divideScalar(3).sub(R);Se.dot(cn)<0&&([pe,Te]=[Te,pe]),ut.push(...Ue,...pe,...Te)}},J=[[.017,0],[.004,.024],[8e-4,.029],[0,.0325],[.0012,.036],[.0045,.0385],[.011,.0402]],at=J.length-1;for(let Pt of U.cush){let he=Math.abs(Math.abs(Pt[1][1])-.56)<1e-6&&Math.abs(Math.abs(Pt[2][1])-.56)<1e-6,Ue=Math.sign(he?Pt[1][1]:Pt[1][0]),pe=(Pt[1][0]+Pt[2][0])/2,Te=(Pt[1][1]+Pt[2][1])/2,Se=(T,B)=>he?[T[0],J[B][1],T[1]+Ue*J[B][0]]:[T[0]+Ue*J[B][0],J[B][1],T[1]],cn=T=>he?[T[0],.0435,Ue*(.56+zl+.004)]:[Ue*(1.12+zl+.004),.0435,T[1]];for(let T=0;T<3;T++){R=T===1?he?Ze(pe,.012,Te+Ue*.03):Ze(pe+Ue*.03,.012,Te):Ze(...he?[Pt[1+(T>0)][0]*.6+pe*.4,.012,Ue*(.56+.045)]:[Ue*(1.12+.045),.012,Pt[1+(T>0)][1]*.6+Te*.4]);for(let B=0;B<at;B++)w(Se(Pt[T],B),Se(Pt[T+1],B),Se(Pt[T+1],B+1),Se(Pt[T],B),Se(Pt[T+1],B+1),Se(Pt[T],B+1));w(Se(Pt[T],at),Se(Pt[T+1],at),cn(Pt[T+1]),Se(Pt[T],at),cn(Pt[T+1]),cn(Pt[T]))}}let pt=new Ye;pt.setAttribute("position",new fe(ut,3)),pt.computeVertexNormals();{let Pt=pt.attributes.normal,he=new Map,Ue=Te=>[0,1,2].map(Se=>Math.round(ut[Te*3+Se]*5e4)).join();for(let Te=0;Te<Pt.count;Te++){let Se=Ue(Te);(he.get(Se)||he.set(Se,[]).get(Se)).push(Te)}let pe=Pt.array.slice();for(let Te of he.values())for(let Se of Te){let cn=0,T=0,B=0;for(let tt of Te)pe[Se*3]*pe[tt*3]+pe[Se*3+1]*pe[tt*3+1]+pe[Se*3+2]*pe[tt*3+2]>.55&&(cn+=pe[tt*3],T+=pe[tt*3+1],B+=pe[tt*3+2]);let Q=Math.hypot(cn,T,B)||1;Pt.setXYZ(Se,cn/Q,T/Q,B/Q)}}I(new le(pt,u));let st=1.12+zl,Rt=.56+zl,Mt=1.12+.172,Tt=.56+.172,Bt=.1,gt=new Bs;gt.moveTo(-Mt+Bt,-Tt),gt.lineTo(Mt-Bt,-Tt),gt.absarc(Mt-Bt,-Tt+Bt,Bt,-Bn/2,0),gt.lineTo(Mt,Tt-Bt),gt.absarc(Mt-Bt,Tt-Bt,Bt,0,Bn/2),gt.lineTo(-Mt+Bt,Tt),gt.absarc(-Mt+Bt,Tt-Bt,Bt,Bn/2,Bn),gt.lineTo(-Mt,-Tt+Bt),gt.absarc(-Mt+Bt,-Tt+Bt,Bt,Bn,1.5*Bn);let At=U.pockets[5],Ft=U.pockets[3],Wt=At.r+.003,Ut=Ft.r+.003,ee=At.z-Math.sqrt(Wt*Wt-(st-At.x)**2),Kt=At.x-Math.sqrt(Wt*Wt-(Rt-At.z)**2),ge=Math.atan2(ee-At.z,st-At.x),H=Math.atan2(Rt-At.z,Kt-At.x),It=Math.sqrt(Ut*Ut-(Rt-Ft.z)**2),it=Math.atan2(Rt-Ft.z,It),ft=Bn,Ct=new Fs;Ct.moveTo(st,-ee),Ct.lineTo(st,ee),Ct.absarc(At.x,At.z,Wt,ge,H),Ct.absarc(0,Ft.z,Ut,it,ft-it),Ct.absarc(-At.x,At.z,Wt,ft-H,ft-ge),Ct.absarc(-At.x,-At.z,Wt,ft+ge,ft+H),Ct.absarc(0,-Ft.z,Ut,ft+it,2*ft-it),Ct.absarc(At.x,-At.z,Wt,2*ft-H,2*ft-ge),Ct.closePath(),gt.holes.push(Ct);let Dt=G?d.lac||=Ou(null,{color:1053466,roughness:.4,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:.6}):d.wood,Yt=new vl(gt,{depth:.186,bevelEnabled:!0,bevelThickness:.011,bevelSize:.01,bevelOffset:-.01,bevelSegments:5,curveSegments:24});Yt.rotateX(-ft/2),Yt.translate(0,-.15,0);let Xe=I(new le(Yt,Dt));((Pt,he,Ue,pe,Te,Se)=>{let cn=I(new le(new us(Pt,he,Ue),Dt));return cn.position.set(pe,Te,Se),cn})(Mt*2-.14,.1,Tt*2-.14,0,-.2,0);for(let Pt of[-1,1])for(let he of[-1,1])I(new le(new Ca([[.055,-.8],[.062,-.76],[.045,-.73],[.05,-.6],[.072,-.42],[.07,-.34],[.052,-.31],[.08,-.28],[.085,-.24]].map(pe=>new bt(...pe)),24),Dt)).position.set(Pt*(1.12-.12),0,he*(.56-.05));let be=new ti({color:131586,side:Dn}),Hn=m(G?{roughness:.22,metalness:1}:{roughness:.48,clearcoat:.35,clearcoatRoughness:.4,map:d.leather,bumpMap:d.leather,bumpScale:1.6},G?10135224:6962204),hi=m({roughness:.2,metalness:1},G?13161702:14263361);for(let Pt of U.pockets){I(new le(new xl(Pt.r+.0015,Pt.r*.85,.2,36,1,!0),be)).position.set(Pt.x,-.1005,Pt.z);let Ue=I(new le(new Os(Pt.r,24),be));Ue.rotation.x=-ft/2,Ue.position.set(Pt.x,-.14,Pt.z);let pe=Pt.x?Math.atan2(Pt.z,Pt.x)*0+Math.atan2(Math.sign(Pt.z),Math.sign(Pt.x)):Math.sign(Pt.z)*ft/2,Te=Pt.x?(H-ge)/2+.02:ft/2-it+.04,Se=new yl(Pt.r+.0125,.0135,14,44,Te*2);Se.scale(1,1,.95);let cn=I(new le(Se,Hn));cn.rotation.set(ft/2,0,0),cn.position.set(Pt.x,.0435,Pt.z),Se.rotateZ(pe-Te);for(let T of[-1,1]){let B=pe+T*Te*.985,Q=I(new le(new Da(.0145,20,14),hi));Q.scale.set(1,.95,1),Q.position.set(Pt.x+Math.cos(B)*(Pt.r+.0125),.0435,Pt.z+Math.sin(B)*(Pt.r+.0125))}}let na=new Os(.0068,4);na.scale(.72,1,1);let ar=new cl(na,m({roughness:.2,clearcoat:1,clearcoatRoughness:.05},15985366),18),Si=new Qt,ia=new Zn().setFromEuler(new Jn(-ft/2,0,0)),po=new Zn().setFromEuler(new Jn(-ft/2,0,ft/2)),sa=0,ws=.0474;for(let Pt of[-1,1])for(let he of[-.75,-.5,-.25,.25,.5,.75])ar.setMatrixAt(sa++,Si.compose(Ze(he*1.12,ws,Pt*(.56+.112)),ia,Ze(1,1,1)));for(let Pt of[-1,1])for(let he of[-.5,0,.5])ar.setMatrixAt(sa++,Si.compose(Ze(Pt*(1.12+.112),ws,he*.56),po,Ze(1,1,1)));if(I(ar),G){let Pt=new ti({color:new $t(.35,.72,1.5).multiplyScalar(2.4)}),he=(pe,Te,Se,cn,T,B)=>{I(new le(new us(pe,Te,Se),Pt)).position.set(cn,T,B)},Ue=1.12-U.s-.13;for(let pe of[-1,1])for(let Te of[-1,1])he(Ue,.003,.004,Te*(U.s+.04+Ue/2),.0465,pe*(.56+.066));for(let pe of[-1,1])he(.004,.003,.56*2-.22,pe*(1.12+.066),.0465,0)}e.add(l)}let S=async(F,U)=>{let G=`img/${U}-${F}.bin`,I="DecompressionStream"in window,V=await fetch(I?G+".gz":G);if(!V.ok)throw 0;let A=await(I?new Response(V.body.pipeThrough(new DecompressionStream("gzip"))):V).arrayBuffer(),[ct,Z]=new Uint32Array(A,0,2),ot=new Ye;ot.setAttribute("position",new Ke(new Int16Array(A,8,ct*3),3,!0));let ht=8+ct*6;return F==="glow"?ot.setAttribute("color",new Ke(new Uint16Array(A,ht,ct*3),3,!0)):ot.setAttribute("uv",new Ke(new Uint16Array(A,ht,ct*2),2,!0)),ot.setIndex(new Ke(new Uint32Array(A,Math.ceil((ht+ct*(F==="glow"?6:4))/4)*4,Z),1)),ot.boundingSphere=new Sn(Ze(0,0,0),1.4),ot},E={value:0},C=F=>{F.uniforms.uCut=E,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCw;`).replace("#include <project_vertex>",`#include <project_vertex>
vCw=(modelMatrix*vec4(transformed,1.)).xyz;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCw;uniform float uCut;`).replace("#include <map_fragment>",`if(uCut>.5&&vCw.y>.8&&abs(vCw.x)<1.6&&abs(vCw.z)<.75)discard;
#include <map_fragment>`)};async function P(F){let[U,G,I,V,A,ct]=await Promise.all([Ol(`img/${F}-pano.webp`),Ol(`img/${F}-floor.webp`),Ol(`img/${F}-walls.webp`),S("floor",F),S("walls",F),S("glow",F)]);if(et.pl!==F)return;c&&(c.traverse(ot=>{ot.geometry?.dispose(),ot.material?.map?.dispose(),ot.material?.dispose()}),e.remove(c)),c=new zn,c.scale.setScalar(4.5),f=Fl[F],et.pan=U;for(let[ot,ht]of[[V,G],[A,I]]){let xt=new le(ot,new ti({map:ka(ht,{anisotropy:4}),color:new $t(2,2,2).multiplyScalar(F==="yard"?1.9:2.1),side:Dn}));xt.material.onBeforeCompile=C,xt.frustumCulled=!1,c.add(xt)}let Z=new le(ct,new ti({vertexColors:!0,color:new $t(13,13,13)}));if(Z.material.onBeforeCompile=C,Z.frustumCulled=!1,c.add(Z),F==="hall"){let ot=Bu(1024,384,(xt,ut,R)=>{xt.font="700 230px Marhey, sans-serif",xt.textAlign="center",xt.textBaseline="middle",xt.direction="rtl",xt.lineJoin="round",xt.fillStyle="#000",xt.fillRect(0,0,ut,R);for(let[w,J,at]of[[50,"#123c7a",16],[18,"#4a90ff",11],[0,"#f2f8ff",6]])xt.shadowBlur=w,xt.shadowColor="#2f7dff",xt.strokeStyle=J,xt.lineWidth=at,xt.strokeText("بلياردو",ut/2,R/2)}),ht=new ti({map:ku(ot),blending:Zo,transparent:!0,depthWrite:!1,color:new $t(1.7,2,2.6)});for(let xt of[-1,1]){let ut=new le(new Ci(2.1,.79),ht);ut.scale.setScalar(1/4.5),ut.position.set(xt*3.5/4.5,.6/4.5,0),ut.rotation.y=-xt*Bn/2,c.add(ut)}}e.add(c)}let b=[0,1,2].map(()=>{let F=new bl(16777215,1,0,2);return e.add(F),F}),_=F=>{f=Fl[F.place]||Fl.yard,f.p.forEach((G,I)=>fn.uLp.value[I].set(...G)),fn.uLc.value.setRGB(...f.c).multiplyScalar(f.k),fn.uAm.value.setRGB(...f.am),fn.uSoft.value=f.soft,b.forEach((G,I)=>{G.position.set(...f.p[I]),G.color.setRGB(...f.c),G.intensity=f.k*2.9});let U=h;h=Tp(t,et.pan,new $t(Xr[F.cloth]||Xr.green),f.wb),e.environment=h.texture,e.environmentIntensity=f.e,U?.dispose(),h=h},L=new Da(.028575,56,40),W=F=>{let U=x.get(F);return U||(U=new le(L,wp(Ep(F))),U.userData.id=F,e.add(U),x.set(F,U)),U};for(let F=0;F<16;F++)W(F).visible=!1;let N=new zn,X=()=>{let F=(I,V)=>{let A=new Ca(I.map(([Z,ot])=>new bt(Z,-ot)).reverse(),32),ct=new le(A,V);N.add(ct)},U=ku(Bu(1024,2048,(I,V,A)=>{I.drawImage(g.wood,0,0,2048,512,0,0,V,A),I.save(),I.translate(V/2,A/2),I.rotate(Bn/2),I.filter="none",I.drawImage(g.wood,-A/2,-V/2,A,V),I.restore(),I.fillStyle="rgba(26,6,2,.35)",I.fillRect(0,0,V,A);let ct=(Z,ot,ht,xt,ut)=>{I.fillStyle=ut,I.beginPath(),I.moveTo(Z-xt,ot),I.lineTo(Z+xt,ot),I.lineTo(Z,ht),I.fill()};for(let Z=0;Z<4;Z++){let ot=(Z+.5)*V/4;ct(ot,0,820,118,"#efe2c4"),ct(ot,0,770,106,"#0f0b0a"),ct(ot,0,560,74,"#a3231c"),ct(ot,0,500,62,"#0f0b0a")}I.fillStyle="#0c0a0a",I.fillRect(0,960,V,560);for(let Z=0;Z<2600;Z++)I.fillStyle=`rgba(${Math.random()<.5?"235,225,205":"60,50,48"},${Math.random()*.5})`,I.fillRect(Math.random()*V,960+Math.random()*560,5,2);I.fillStyle="#efe2c4";for(let Z of[940,952,1520,1532])I.fillRect(0,Z,V,6);for(let Z=0;Z<8;Z++){let ot=(Z+.5)*V/8;I.fillStyle="#efe2c4",I.beginPath(),I.moveTo(ot-52,1860),I.lineTo(ot+52,1860),I.lineTo(ot,1660),I.fill(),I.fillStyle="#a3231c",I.beginPath(),I.moveTo(ot-32,1850),I.lineTo(ot+32,1850),I.lineTo(ot,1722),I.fill()}I.fillStyle="#efe2c4",I.fillRect(0,1870,V,8),I.fillStyle="#0c0a0a",I.fillRect(0,1930,V,118)})),G=ka(g.maple,{wrapS:Yn,wrapT:Yn,rotation:Bn/2});G.repeat.set(1.4,.45),U.anisotropy=8,F([[0,-.0022],[.003,-.002],[.0052,-8e-4],[.0062,.001],[.0063,.008]],m({roughness:1},3112900)),F([[.0063,.008],[.0064,.011]],m({roughness:.8},4860440)),F([[.0064,.011],[.0065,.034]],m({roughness:.28,clearcoat:1,clearcoatRoughness:.1},16051416)),F([[.0065,.034],[.0068,.3],[.0085,.6],[.0104,.78]],m({map:G,roughness:.38,clearcoat:.8,clearcoatRoughness:.12})),F([[.0104,.78],[.0109,.782],[.0109,.8],[.0106,.802]],m({roughness:.18,metalness:1},14462546)),F([[.0106,.802],[.0125,1.1],[.0147,1.42],[.0147,1.43]],m({map:U,roughness:.32,clearcoat:1,clearcoatRoughness:.05})),F([[.0147,1.43],[.0142,1.45],[.01,1.458],[0,1.459]],m({roughness:.9},1118481))};e.add(N),N.visible=!1;let j=(F,U=16777215)=>new ti({color:U,transparent:!0,opacity:F,depthWrite:!1}),K=F=>{let U=new le(new Ci(1,.0042).translate(.5,0,0).rotateX(-Math.PI/2),j(F));return U.renderOrder=2,e.add(U),U},k=new le(new kr(.028575*.9,.028575,36).rotateX(-Math.PI/2),j(.85));e.add(k);let D=K(.75),$=K(.9),rt=K(.62),dt=new le(new kr(.028575*1.45,.028575*1.7,40).rotateX(-Math.PI/2),j(.9,9425151));e.add(dt);let nt=(F,U,G,I,V)=>{F.visible=V>.002,F.position.set(U,.0025,G),F.rotation.y=-I,F.scale.x=Math.max(V,1e-4)},St=new zn;e.add(St);let O=new zn;for(let F=0;F<6;F++){let U=new le(new kr(.86,1.08,44).rotateX(-Math.PI/2),j(.6));U.renderOrder=3,O.add(U)}O.visible=!1,e.add(O);let lt=new le(new Os(1,32).rotateX(-Math.PI/2),j(.55,2794751));lt.renderOrder=3,O.add(lt);let yt=async()=>{try{let[F,,U,G]=await Promise.all([M("wood"),M("maple"),M("felt"),M("leather"),document.fonts.load("700 60px Marhey","٨ب").catch(()=>{})]),I={wrapS:Yn,wrapT:Yn};d.woodT=ka(F,I),d.wood=Ou(d.woodT),d.leather=ka(G,I),d.leather.repeat.set(9,1),fn.uFelt.value=ka(U,{...I,colorSpace:Ei,anisotropy:16});for(let[V,A]of x)A.material.map.dispose(),A.material.map=Ep(V);X()}catch(F){throw et.base=null,F}},et={gl:t,scene:e,cam:i,balls:x,async setup(F){let U=F.place+F.cloth+F.pocket;if(et.k===U)return!0;et.k=U;try{await(et.base||=yt()),et.pl!==F.place&&(et.pl=F.place,et.room=P(F.place)),await et.room}catch(I){throw et.k=et.pl="",I}if(et.k!==U)return!1;_(F),v(F),e.traverse(I=>{I.material?.envMap&&(I.material.envMap=null,I.material.needsUpdate=!0)}),et.ready=!0;let G=[];return e.traverse(I=>{I.visible||(G.push(I),I.visible=!0)}),et.render(),G.forEach(I=>I.visible=!1),!0},set(F){let U=new Set;for(let G of F){U.add(G.id);let I=W(G.id);I.visible=!G.out,I.position.set(G.x,.028575,G.z),G.q&&I.quaternion.set(...G.q)}for(let[G,I]of x)U.has(G)||(I.visible=!1)},frame(F,U){let G=F.frames.length-1,I=Math.min(G,Math.max(0,U*60)),V=Math.floor(I),A=I-V,ct=F.frames[V],Z=F.frames[Math.min(G,V+1)],ot=new Zn;F.ids.forEach((ht,xt)=>{let ut=xt*Na,R=W(ht);R.visible=!ct[ut+7],R.visible&&(R.position.set(ct[ut]+(Z[ut]-ct[ut])*A,.028575+ct[ut+1]+(Z[ut+1]-ct[ut+1])*A,ct[ut+2]+(Z[ut+2]-ct[ut+2])*A),R.quaternion.set(ct[ut+3],ct[ut+4],ct[ut+5],ct[ut+6]).slerp(ot.set(Z[ut+3],Z[ut+4],Z[ut+5],Z[ut+6]),A))})},cue(F,U,G,I=0,V=0,A=0,ct=0){if(N.visible=!!F,!F)return;let Z=Math.max(.03,ct),ot=Math.cos(G),ht=Math.sin(G),xt=.028575+.008+I,ut=-ht*V*.028575,R=ot*V*.028575;N.position.set(U.x-ot*xt*Math.cos(Z)+ut,.028575+A*.028575+xt*Math.sin(Z),U.z-ht*xt*Math.cos(Z)+R),N.quaternion.setFromUnitVectors(Ze(0,1,0),Ze(ot*Math.cos(Z),-Math.sin(Z),ht*Math.cos(Z)))},aim(F,U,G,I,V,A,ct=9){let Z=!!F&&V!=="none";if(k.visible=Z,D.visible=$.visible=rt.visible=!1,!Z)return;let ot=V==="long"?1:.3;if(nt(D,F.x+Math.cos(U)*.028575,F.z+Math.sin(U)*.028575,U,G.d-2*.028575),k.position.set(G.x,.003,G.z),I){let ht=A&&A.o!==null?A.o:Math.atan2(I.z-G.z,I.x-G.x),xt=Math.cos(ht-U),ut=Math.sin(U-ht)>=0?ht+Math.PI/2:ht-Math.PI/2,R=ot*Math.max(.15,xt);if(V==="long"){let w=Math.cos(ht),J=Math.sin(ht),at=(pt,st,Rt)=>Rt?((Rt>0?pt-.028575:-pt+.028575)-st)/Rt:9;R=Math.max(0,Math.min(at(1.12,I.x,w),at(.56,I.z,J)))}R=Math.min(R,Math.max(0,A?.far??ct)),nt($,I.x+Math.cos(ht)*.028575,I.z+Math.sin(ht)*.028575,ht,R),A?nt(rt,G.x,G.z,A.a,A.d>.03?A.d:0):nt(rt,G.x,G.z,ut,.16*Math.abs(Math.sin(U-ht)))}},ringColor(F){k.material.color.set(F?16777215:16747130)},calls(F,U,G=0){if(O.visible=!!F,!F)return;O.children.forEach((V,A)=>{if(V===lt)return;let ct=et.pk[A],Z=A===U;V.position.set(ct.x,.062,ct.z),V.scale.setScalar((ct.r+.016)*(Z?1.12:1)),V.visible=Z||U==null,V.material.color.set(Z?2794751:16183780),V.material.opacity=Z?1:.45+.35*Math.sin(G/260)});let I=et.pk[U];lt.visible=!!I,I&&(lt.position.set(I.x,.02,I.z),lt.scale.setScalar(I.r*.8))},halo(F,U=!0){dt.visible=!!F,F&&(dt.position.set(F.x,.003,F.z),dt.material.color.set(U?9425151:16743018))},trail(F){if(!F){St.children.forEach(V=>V.geometry.dispose()),St.clear();return}for(;St.children.length>5;){let V=St.children[0];V.geometry.dispose(),St.remove(V)}St.children.forEach(V=>V.material.opacity*=.55);let U=F.ids.indexOf(0)*Na,G=[];for(let V of F.frames)V[U+7]||G.push(V[U],.004,V[U+2]);let I=new Ye;I.setAttribute("position",new fe(G,3)),St.add(new fl(I,new Aa({color:12575999,transparent:!0,opacity:.9})))},size(F,U){a=F,o=U,t.setPixelRatio(r),t.setSize(F,U,!1),s.size(F,U,r),i.aspect=F/U,i.fov=F<U?60:42,i.updateProjectionMatrix()},slower(F){let U=F?1:1.2;return r<=U?fn.uRf.value?(fn.uRf.value=0,!0):!1:(r=Math.max(U,r-.3),et.size(a,o),!0)},mirror(F){fn.uRf.value=F?1:0},focus(F,U){p[0]+=(F-p[0])*.12,p[1]+=(U-p[1])*.12},render(F=0){E.value=i.near>.1?1:0;let U=0;if(et.ready){for(let G of x.values())if(G.visible){let I=G.quaternion;fn.uB.value[U].set(G.position.x,G.position.y,G.position.z,.028575),fn.uC.value[U].copy(pM[G.userData.id]),fn.uY.value[U].set(2*(I.x*I.y-I.w*I.z),1-2*(I.x*I.x+I.z*I.z),2*(I.y*I.z+I.w*I.x),0),fn.uZ.value[U++].set(2*(I.x*I.z+I.w*I.y),2*(I.y*I.z-I.w*I.x),1-2*(I.x*I.x+I.y*I.y),0)}}for(;U<16;)fn.uB.value[U++].w=0;s.render(e,i,p[0],p[1],f.ex,F)},pick(F,U){let G=new Sl;G.setFromCamera(new bt(F,U),i);let I=Ze();return G.ray.intersectPlane(new mi(Ze(0,1,0),-.028575),I)?{x:I.x,z:I.z}:null},fitLight(F){f.p.forEach((U,G)=>{b[G].position.set(...F&&G<2?[G?2.35:1.1,.95,-.1]:U),b[G].intensity=F?1.5:f.k*2.9})},screen(F,U){let G=Ze(F,.028575,U).project(i);return{x:(G.x+1)/2,y:(1-G.y)/2}},view(F,U,G,I){let V=new Qt().lookAt(F,U,G),A=new Zn().setFromRotationMatrix(V);I>=1?(i.position.copy(F),i.quaternion.copy(A)):(i.position.lerp(F,I),i.quaternion.slerp(A,I))},V:Ze},Et=Mp(e,i,()=>N,1.12,.56,()=>et.dirty?.(),()=>x.get(0)?.position||i.position);return Object.assign(et,{person:Et.person,shooter:Et.shooter,ready4:Et.ready,people:Et.step,tags:Et.tags,leave:Et.leave,men:Et.men}),et}var Vn=-1.12/2,Cp=1.12/2,Va=n=>n===8?2:n<8?0:1,Rp=["السادة","المخطط"];function Vu(n=Math.random){let t=[1,2,3,4,5,6,7],e=[9,10,11,12,13,14,15],i=c=>{for(let h=c.length-1;h>0;h--){let u=Math.floor(n()*(h+1));[c[h],c[u]]=[c[u],c[h]]}return c};i(t),i(e);let s=Array(15);s[4]=8;let r=n()<.5;s[10]=r?t.pop():e.pop(),s[14]=r?e.pop():t.pop();let a=i([...t,...e]);for(let c=0;c<15;c++)s[c]??=a.pop();let o=[ni(0,Vn-.1,0)],l=0;for(let c=0;c<5;c++)for(let h=0;h<=c;h++){let u=Math.PI*n(),f=n()*6;o.push({...ni(s[l++],Cp+c*(.028575*Math.sqrt(3)+1e-4)+(n()-.5)*1e-4,(h-c/2)*(2*.028575+1e-4)+(n()-.5)*1e-4),q:[Math.sin(u/2)*Math.cos(f),0,Math.sin(u/2)*Math.sin(f),Math.cos(u/2)]})}return o}var $r=(n,t,e=0,i=[0,0])=>({cfg:n,teams:t,score:i,team:e,start:e,who:[0,0],grp:null,brk:!0,hand:2,over:null,b:Vu(),n:0}),ri=n=>n.teams[n.team][n.who[n.team]%n.teams[n.team].length],Ha=(n,t=n.team)=>n.grp===null?null:t===0?n.grp:1-n.grp,Ga=(n,t)=>{let e=Ha(n,t);return e===null?null:n.b.filter(i=>i.id&&!i.out&&Va(i.id)===e).length},ps=(n,t)=>{if(!t)return!1;let e=Ha(n);return e===null?n.brk||Va(t)!==2:Ga(n,n.team)?Va(t)===e:t===8},Ji=(n,t,e)=>Il(n.b,t,e)&&(n.hand!==2||t<=Vn+1e-6),mM=(n,t,e)=>{let i=n.find(a=>a.id===t);i.out=0,i.q=[0,0,0,1],i.z=0;let s=a=>n.every(o=>o===i||o.out||(o.x-a)**2+o.z**2>=4.02*.028575*.028575),r=e;for(;!s(r)&&r<1.12-.028575;)r+=.002;if(!s(r))for(r=e;!s(r)&&r>-1.12+.028575;)r-=.002;i.x=r},Bl=n=>!n.brk&&n.grp!==null&&Ga(n,n.team)===0;function Wa(n,t,e){let i=structuredClone(n),s={left:Ga(n,n.team),g:Ha(n)},r=t.potted.map(f=>f.id),a=[];i.n++,i.b=t.balls.map(f=>({...f})),i.hand=0;let o=r.includes(0),l=r.includes(8),c=r.filter(f=>f&&f!==8),h="";o?h="طاحت البيضا":t.first===null?h="البيضا ما لمست أي كورة":ps(n,t.first)||(h=s.g===null?"ضرب السودا أول":s.left?`ضرب كورة مو من ${Rp[s.g]}`:"لازم يضرب السودا أول");let u=!1;if(n.brk)i.brk=!1,l&&(mM(i.b,8,Cp),a.push("السودا طاحت بالكسرة ورجعت مكانها")),u=!h&&r.length>0,h&&(i.hand=2);else{if(l){let f=s.g!==null&&s.left===0,p=t.potted.find(g=>g.id===8).p===e,x=!h&&f&&p;return i.over=x?n.team:1-n.team,i.why=x?"نزّل السودا بالجيب اللي اختاره":f?h?`السودا طاحت مع فاول: ${h}`:"السودا طاحت بجيب غير اللي اختاره":"السودا طاحت قبل وقتها",i.score[i.over]++,i.foul="",{S:i,foul:"",msg:a,pot:r}}if(!h&&s.g===null&&c.length){let f=Va(c[0]);i.grp=n.team===0?f:1-f,a.push(`${Rp[f]} له`),u=!0,i.set=!0}else!h&&s.g!==null&&(u=c.some(f=>Va(f)===s.g));h&&(i.hand=1)}if(o){let f=i.b.find(p=>p.id===0);f.out=0,f.q=[0,0,0,1],gM(i)}return u||(i.who[n.team]++,i.team=1-n.team),i.foul=h,{S:i,foul:h,msg:a,pot:r,keep:u}}function gM(n){let t=n.b.find(e=>e.id===0);for(let e=Vn-.1;e>-1.12+.028575;e-=.03)for(let i of[0,.1,-.1,.25,-.25])if(Ji(n,e,i)){t.x=e,t.z=i;return}}var Hu=n=>{let t=structuredClone(n);return t.n++,t.who[n.team]++,t.team=1-n.team,t.hand=n.brk?2:1,t.foul="خلص وقته",t};var Gu={easy:.036,mid:.0095,hard:.0022},xM={easy:8,mid:22,hard:60},Ip=(n,t,e,i,s,r)=>{let a=i-t,o=s-e,l=a*a+o*o;return n.every(c=>{if(c.out||r.includes(c.id))return!0;let h=Math.max(0,Math.min(1,((c.x-t)*a+(c.z-e)*o)/l));return Math.hypot(c.x-t-h*a,c.z-e-h*o)>2*.028575*.99})},Wu=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());function kl(n,t,e){let i=Zi(n.cfg.pocket),s=[];for(let r of n.b)if(!(r.out||!ps(n,r.id)))for(let a of i.pockets){let o=a.mx-r.x,l=a.mz-r.z,c=Math.hypot(o,l)||1e-6,h=r.x-o/c*2*.028575,u=r.z-l/c*2*.028575;if(Math.abs(h)>1.12-.028575||Math.abs(u)>.56-.028575)continue;let f=h-t,p=u-e,x=Math.hypot(f,p)||1e-6,g=Math.acos(Math.max(-1,Math.min(1,(f*o+p*l)/(x*c))));if(g>1.25)continue;let d=a.x===0?Math.abs(l)/c:1;d<.55||!Ip(n.b,r.x,r.z,a.mx,a.mz,[r.id,0])||!Ip(n.b,t,e,h,u,[r.id,0])||s.push({ang:Math.atan2(p,f),id:r.id,k:i.pockets.indexOf(a),px:o,pz:l,pd:c,cd:x,cut:g,ease:Math.cos(g)*d/((.35+c)*(.45+x))})}return s.sort((r,a)=>a.ease-r.ease)}var vM=(n,t,e,i,s)=>{let r=Math.atan2(e.pz,e.px),a=e.ang;for(let o=0;o<2;o++){let l=$s([ni(0,n.x,n.z),ni(1,t.x,t.z)],{s:qs(a,i,0,s)},"normal",{fast:1,stop:1,max:3});if(l.dir===null||l.dir===void 0)return e.ang;r-=Math.atan2(Math.sin(l.dir-Math.atan2(e.pz,e.px)),Math.cos(l.dir-Math.atan2(e.pz,e.px))),a=Math.atan2(t.z-Math.sin(r)*2*.028575-n.z,t.x-Math.cos(r)*2*.028575-n.x)}return a},_M=n=>Math.min(5.5,1.05+1.15*Math.sqrt(n.cd*.5+n.pd)/Math.max(.35,Math.cos(n.cut)));async function Xu(n,t){let e=()=>new Promise(g=>setTimeout(g,0)),i=n.b.find(g=>g.id===0),s=null;if(n.brk){let g=(Math.random()-.5)*.3;Ji(n,Vn-.06,g)&&(s={x:Vn-.06,z:g});let d=s||i,m=n.b.filter(y=>y.id).reduce((y,M)=>M.x<y.x?M:y);return{place:s,shot:{ang:Math.atan2(m.z-d.z,m.x-d.x)+Wu()*Gu[t]*.3,v:t==="easy"?7.4:10+Math.random()*.9,a:0,b:0,el:0}}}if(n.hand){let g=-1,d=Zi(n.cfg.pocket);for(let m of n.b)if(!m.out&&ps(n,m.id))for(let y of d.pockets)for(let M of[.2,.32,.5])for(let v of[0,.3,-.3]){let S=Math.atan2(y.mz-m.z,y.mx-m.x)+v,E=m.x-Math.cos(S)*M,C=m.z-Math.sin(S)*M;if(!Ji(n,E,C))continue;let P=kl(n,E,C)[0];P&&P.ease>g&&(g=P.ease,s={x:E,z:C})}s&&(n=structuredClone(n),Object.assign(n.b.find(m=>m.id===0),s))}let r=n.b.find(g=>g.id===0),a=kl(n,r.x,r.z).slice(0,t==="hard"?9:t==="mid"?5:3),o=n.b.map(({id:g,x:d,z:m,out:y})=>({id:g,x:d,z:m,out:y})),l=()=>{let g=n.b.find(m=>m.id===8),d=Zi(n.cfg.pocket).pockets;return d.reduce((m,y,M)=>Math.hypot(y.x-g.x,y.z-g.z)<Math.hypot(d[m].x-g.x,d[m].z-g.z)?M:m,0)},c=null,h=0,u=Bl(n),f=async(g,d)=>{let m=$s(o,g,n.cfg.pocket,{fast:1,max:16});u&&g.k==null&&(g.k=m.potted.find(v=>v.id===8)?.p??l());let y=Wa({...n,hand:0},m,g.k),M=0;if(y.S.over!==null)M=y.S.over===n.team?1e3:-1e3;else if(y.foul)M=-60;else if(y.keep){let v=y.S.b.find(E=>E.id===0),S=kl(y.S,v.x,v.z)[0];M=60+d*14+(S?Math.min(3,S.ease)*(t==="hard"?16:5):-10)}else{let v=y.S.b.find(E=>E.id===0),S=kl(y.S,v.x,v.z)[0];M=S?-Math.min(3,S.ease)*8:8}(!c||M>c.v)&&(c={v:M,shot:g}),++h%2===0&&await e()},p=xM[t];for(let g of a)for(let d of[1,1.35,.85])for(let m of t==="easy"?[0]:[0,.35,-.35])if(h<p){let y=_M(g)*d;await f({ang:vM(r,n.b.find(M=>M.id===g.id),g,y,m),v:y,a:0,b:m,el:0,k:g.k},g.ease)}if(!c||c.v<0){h=0;let g=n.b.filter(d=>!d.out&&ps(n,d.id));for(let d of g)await f({ang:Math.atan2(d.z-r.z,d.x-r.x)+(Math.random()-.5)*.04,v:1.8,a:0,b:0,el:0},0);for(let d=0;d<70&&(c.v<0||d<12);d++)await f({ang:Math.random()*6.2832,v:1.6+Math.random()*2,a:0,b:0,el:0},0)}let x={...c.shot};return x.ang+=Wu()*Gu[t],x.v*=1+Wu()*Gu[t]*3,{place:s,shot:x}}var Qe=null,Vl=null,ai={off:!1},tr=()=>{try{if(Qe||=new(window.AudioContext||window.webkitAudioContext),Qe.state!=="running"&&Qe.resume(),!Vl){Vl=Qe.createBuffer(1,Qe.sampleRate*.4,Qe.sampleRate);let n=Vl.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{Qe=null}},Xa=(n,t,e,i,s="bandpass")=>{let r=Qe.createBufferSource(),a=Qe.createBiquadFilter(),o=Qe.createGain(),l=Qe.currentTime;r.buffer=Vl,a.type=s,a.frequency.value=n,a.Q.value=t,o.gain.setValueAtTime(i,l),o.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(a).connect(o).connect(Qe.destination),r.start(l,Math.random()*.1,e+.02)},Yr=(n,t,e,i=n)=>{let s=Qe.createOscillator(),r=Qe.createGain(),a=Qe.currentTime;s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(i,a+t),r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(1e-4,a+t),s.connect(r).connect(Qe.destination),s.start(a),s.stop(a+t+.02)},Pp=0,Lp=0;function _i(n,t=1){if(ai.off||!Qe||Qe.state!=="running")return;let e=Qe.currentTime;if(e-Pp>.02&&(Pp=e,Lp=0),!(++Lp>4))if(n==="ball"){let i=Math.min(1,t/4)**.7;Xa(2600+900*i,3,.035,.9*i),Yr(1900,.03,.22*i,1500)}else if(n==="rail"){let i=Math.min(1,t/5);Xa(260,.8,.11,.9*i,"lowpass")}else if(n==="pot")Xa(420,1,.2,.7),Yr(150,.16,.35,70),setTimeout(()=>Qe&&!ai.off&&Xa(900,2,.06,.3),170);else if(n==="cue"){let i=.25+Math.min(1,t/7)*.7;Xa(1300,1.5,.045,i),Yr(320,.05,.3*i,180)}else n==="turn"?Yr(520,.09,.09):n==="tick"?Yr(880,.05,.08):n==="win"&&[523,659,784].forEach((i,s)=>setTimeout(()=>Qe&&!ai.off&&Yr(i,.3,.12),s*130))}var Up=new URLSearchParams(location.search),Hl=["localhost","127.0.0.1"].includes(location.hostname)?Up.get("ps"):null,Np="bilyardo-ksa-",zp=()=>{if(!Hl)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[n,t]=Hl.split(":");return{host:n,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},Dp=null,Fp=()=>Dp||=new Promise((n,t)=>{if(window.Peer)return n();let e=document.createElement("script");e.src="vendor/peerjs.min.js",e.onload=n,e.onerror=()=>{Dp=null,t()},document.head.append(e)}),qu=n=>location.origin+location.pathname+"?r="+n+(Hl?"&ps="+Hl:""),qa=(Up.get("r")||"").replace(/\D/g,"").slice(0,5),Gl=n=>{let t=3735928559,e=1103547991;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function Op({room:n,onHi:t,onMsg:e,onDrop:i,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||Fp().then(()=>{o||(a=new window.Peer(Np+n,zp()),a.on("open",()=>s("")),a.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let f=()=>{let p=r.get(u);r.delete(u),p?.id&&![...r.values()].some(x=>x.id===p.id)&&i(p.id)};u.on("data",p=>{let x=r.get(u);if(!(!x||!p||typeof p!="object")&&(x.at=Date.now(),p.t!=="p"))if(p.t==="hi"){let g=String(p.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(g))return;let d=Gl(g);p.id=d;let m=t(d,p);if(m){u.send({t:"no",m});return}for(let[y,M]of[...r])y!==u&&M.id===d&&r.delete(y);x.id=d,e(d,p)}else if(p.t==="bye"){let g=x.id;x.id=null,g&&i(g,1)}else x.id&&e(x.id,p)}),u.on("close",f),u.on("error",f)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",u=>{if(u.type==="unavailable-id"){s("نجهز الغرفة…");try{a.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("النت ضعيف، نحاول نرجع…")}))}).catch(()=>{s("النت ضعيف، نحاول نرجع…"),setTimeout(l,3e3)})};l();let c=(u,f)=>{try{u.open&&u.send(f)}catch{}},h=setInterval(()=>{for(let[u,f]of[...r])if(Date.now()-f.at>15e3){r.delete(u);try{u.close()}catch{}f.id&&![...r.values()].some(p=>p.id===f.id)&&i(f.id)}else c(u,{t:"p"})},4e3);return{to:(u,f)=>{for(let[p,x]of r)x.id===u&&c(p,f)},all:(u,f)=>{for(let[p,x]of r)x.id&&x.id!==f&&c(p,u)},close(){for(let u of r.keys())c(u,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function Bp({room:n,hello:t,onMsg:e,onNet:i,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,u=(m=2500)=>{if(!c){if(l){if(m)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let y=a;a=null;try{y&&y.close()}catch{}if(h||!m)try{r&&r.destroy()}catch{}x()},m)}},f=()=>{h++,o=Date.now(),i(h>1?"لقينا الغرفة، بس ما وصلنا لها. تأكدوا إن الغرفة مفتوحة عند صاحبها، وادخلوا كلكم على نفس الواي فاي. نحاول لحالنا…":"الاتصال بطيء، نحاول مرة ثانية…"),u()},p=m=>{if(!c){c=!0,clearInterval(g);try{r.destroy()}catch{}s(m)}},x=()=>{c||Fp().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(zp()),r.on("error",y=>{i(y.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز وإنها مفتوحة.":"النت ضعيف، نحاول مرة ثانية…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let m=()=>{let y=r.connect(Np+n,{reliable:!0,serialization:"json"});if(!y)return u();a=y,o=Date.now(),y.on("open",()=>{y.was=1,h=0,o=Date.now(),i(""),y.send({t:"hi",...t()})}),y.on("data",M=>{if(o=Date.now(),!(!M||M.t==="p")){if(M.t==="no")return p(M.m);if(M.t==="end")return p("صاحب الغرفة قفلها.");e(M)}}),y.on("close",()=>{a===y&&!c&&!l&&(y.was&&i("انقطع الاتصال، نرجع نتصل…"),u())}),y.on("error",()=>{a===y&&!c&&!l&&!y.was&&f()})};r.open?m():r.once("open",m)}).catch(()=>{i("النت ضعيف، نحاول مرة ثانية…"),u()})},g=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return f();o&&Date.now()-o>14e3&&(o=Date.now(),i("انقطع الاتصال، نرجع نتصل…"),u())},4e3),d=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&u(0)};return addEventListener("online",d),document.addEventListener("visibilitychange",d),i("ندخلك الغرفة…"),x(),{send:m=>{try{if(a?.open)return a.send(m),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>p(""),200)}}}var en=n=>document.getElementById(n),ms=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ae={get(n,t){try{return JSON.parse(localStorage.getItem("bl-"+n))??t}catch{return t}},set(n,t){try{t==null?localStorage.removeItem("bl-"+n):localStorage.setItem("bl-"+n,JSON.stringify(t))}catch{}}},MM=n=>String(n).replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)),ve=(n,t,e)=>Math.min(e,Math.max(t,n)),lf=n=>structuredClone(n),Rn=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,Je={menu:Rn('<path d="M5 7h14M5 12h14M5 17h9"/>'),back:Rn('<path d="M9 5l7 7-7 7"/>'),top:Rn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10" opacity=".5"/>'),eye:Rn('<path d="M3 17L21 7M3 17l3-5M21 7l-6 0"/>'),rep:Rn('<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>'),play:Rn('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),stop:Rn('<path d="M8 5v14M16 5v14"/>'),hand:Rn('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),down:Rn('<path d="M12 5v13M6 13l6 6 6-6"/>'),on:Rn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'),off:Rn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),cpu:Rn('<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 11v2M14 11v2M12 3v3M3 12h3M18 12h3"/>'),two:Rn('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19q1-5 5-5t5 5M13 15q6-3 8 4"/>'),key:Rn('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>'),free:Rn('<path d="M4 20L17 7M17 7l3-3M14 4l6 6"/>')},bM={place:"yard",cloth:"green",pocket:"normal",aim:"short",clock:0,race:1},ln={...bM,...Ae.get("cfg",{})},ja=Ae.get("level","mid"),jr=Ae.get("cnt",2),Di=Ae.get("names",[]),Qa=Ae.get("me",""),Ki=[0,1,2,3].map(n=>js(Ae.get("looks",[])[n],n)),Qr=0,cf=0;Qa||(Qa="p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(36)).join("").slice(0,18).padEnd(12,"0"),Ae.set("me",Qa));var ys=Gl(Qa);ai.off=!!Ae.get("mute",0);var ir=Ae.get("mir",1),SM={place:{yard:"المجلس",hall:"الصالة"},cloth:{green:"أخضر",blue:"أزرق",wine:"عنابي",camel:"وبري"},pocket:{wide:"واسعة",normal:"عادية",tight:"ضيقة"},aim:{long:"طويل",short:"قصير",none:"بدون"},clock:{0:"مفتوح",30:"٣٠ ثانية",45:"٤٥ ثانية",60:"٦٠ ثانية"},race:{1:"شوط واحد",2:"شوطين",3:"٣ أشواط",5:"٥ أشواط"},level:{easy:"سهل",mid:"وسط",hard:"صعب"},cnt:{2:"اثنين",4:"أربعة، فريقين"}},kp={cue:"خلف العصا",full:"الطاولة كاملة",top:"من فوق"},_t=Ap(en("cv"));_t.dirty=()=>{to=performance.now()};_t.mirror(ir);var q=null,vt="menu",mt={ang:0,a:0,b:0,el:0,p:0,k:null},xn=!1,gs=Ae.get("tilt",.34),li=innerWidth<innerHeight?0:-Math.PI/2,_n=!1,no=!1,bi=Ae.get("pv","cue"),Nt={on:!1,x:0,h:.85,z:0,y:0,p:0},io=0,$a=0,ci=innerHeight;var Me=null,Jt=null,to=0,wM=!1,ta=0,kt=null,Ni=null,yi=null,tc="",Tn={a:.6,p:.5,d:2.4},Ot=null,tn=!1,TM=!0,Oe=null,_s=0,Vp=Ae.get("tip",0),de=()=>{to=performance.now()},Hp=()=>q.S,Ve=()=>q.S.b.find(n=>n.id===0),De=()=>!!q&&(q.mode==="free"||q.mode==="local"||q.mode==="ai"&&Hp().team===0||q.mode==="net"&&ri(Hp())?.id===ys),ac=(n=mt.ang)=>Math.max(mt.el,Cu(q.S.b,Ve(),n,mt.a,mt.b)),Ms=()=>!!q&&q.mode!=="free"&&q.S.over===null&&Bl(q.S),Yl=n=>q.S.teams[n].map(t=>t.n).join(" و"),Gp=0,We=(n,t=0,e=0)=>{let i=en("toast");if(!n){i.className="";return}i.textContent=n,i.className="on"+(t?" foul":""),clearTimeout(Gp),Gp=setTimeout(()=>i.className="",e||2200+n.length*35)},tm=()=>{!q||q.mode==="free"||q.mode==="net"&&!kt||Ae.set("save",q.S.over!==null&&hf()?null:{t:Date.now(),mode:q.mode,S:{...q.S},level:q.level,room:kt?.room,pl:kt?.pl})},hf=()=>q&&q.S.over!==null&&Math.max(...q.S.score)>=q.S.cfg.race,Mi=(n,t,e=SM[n])=>`<div class="seg" role="group" style="--n:${Object.keys(e).length}">${Object.keys(e).map(i=>`<button data-a="opt" data-k="${n}" data-v="${i}" aria-pressed="${String(t)===i}">${n==="cloth"?`<i class="sw" style="--k:${ds(Xr[i])}"></i>`:""}${e[i]}</button>`).join("")}</div>`,Ya=(n,t="menu")=>`<div class="top"><button class="sq" data-a="${t}" aria-label="رجوع">${Je.back}</button><h2>${n}</h2></div>`,EM=(n,t)=>({stripe:{16777215:5909040,16758944:7023132,10469631:2894408},jacket:{16777215:4608063,16767400:6048300,10335456:3096402},suit:{16777215:2829360,9414360:1845056,14201994:3812384}})[n]?.[t]??t,Wl=(n,t,e,i,s,r)=>`<li><button data-a="${n}"><span class="ico${e?" s":""}" style="--k:${t}"><i>${i}</i></span><span><b>${s}</b><small>${r}</small></span></button></li>`,Zr=(n,t,e)=>`<input type="text" data-n="${n}" maxlength="16" autocomplete="off" aria-label="${t}" placeholder="${t}" value="${ms(e||"")}">`,Wp=()=>`<h3>المكان</h3>${Mi("place",ln.place)}<h3>لون القماش</h3>${Mi("cloth",ln.cloth)}<h3>الجيوب</h3>${Mi("pocket",ln.pocket)}<h3>خط التصويب</h3>${Mi("aim",ln.aim)}`,$u=()=>`<h3>وقت الضربة</h3>${Mi("clock",ln.clock)}<h3>الفوز بـ</h3>${Mi("race",ln.race)}`,te="menu",Yu=null,Xl=["",""],AM=n=>Xl[0]===n?Xl[1]:(Yu||=new Promise((t,e)=>{let i=document.createElement("script");i.src="vendor/qrcode.js",i.onload=t,i.onerror=e,document.head.append(i)}),Yu.then(()=>{if(Xl[0]===n)return;let t=window.qrcode(0,"M");t.addData(qu(n)),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);Xl=[n,`<div class="qr"><svg viewBox="-2 -2 ${e+4} ${e+4}" role="img" aria-label="باركود الغرفة"><path d="${i}"/></svg></div><p class="wait qrt">خويك يصوّر الباركود ويدخل</p>`],te==="lobby"&&xe()}).catch(()=>{Yu=null}),""),RM=()=>{let n=bi==="top"?{x:innerWidth<innerHeight?1:0,z:-.001}:{x:Math.cos(mt.ang),z:Math.sin(mt.ang)},t=Math.abs(n.x)>=Math.abs(n.z)?n.x>0?0:2:n.z>0?1:3,e=(o,l)=>[[l,-o],[-o,-l],[-l,o],[o,l]][t],i=t%2===0,s=i?.56:1.12,r=i?1.12:.56,a=Zi(q.S.cfg.pocket).pockets;return`<div class="plan" style="aspect-ratio:${(s+.16)/(r+.16)};--w:${i?"min(210px,56vw,34dvh)":"100%"}">${q.S.b.filter(o=>!o.out).map(o=>{let[l,c]=e(o.x,o.z);return`<i class="${o.id>8?"s":""}" style="left:${50+l/(s+.16)*50}%;top:${50+c/(r+.16)*50}%;--k:${ds(qr[o.id>8?o.id-8:o.id])};width:${.028575/(s+.16)*130}%"></i>`}).join("")}${a.map((o,l)=>{let[c,h]=e(Math.sign(o.x)*1.12,Math.sign(o.z)*.56);return`<button data-a="pick" data-v="${l}" aria-pressed="${mt.k===l}" aria-label="جيب ${kn(l+1)}" style="left:${50+c/(s+.16)*50}%;top:${50+h/(r+.16)*50}%"></button>`}).join("")}</div>`},CM={menu:()=>{let n=Ae.get("save",null);return`<div class="menu"><h1>بلياردو</h1>${n&&n.S&&Date.now()-n.t<24*36e5?`<button class="pri wide" data-a="resume">كمّل لعبتك${n.S.cfg.race>1?`، ${kn(n.S.score.join(" - "))}`:""}</button>`:""}<ul class="modes">${Wl("ai","#e9b01e",0,Je.cpu,"ضد الكمبيوتر","سهل أو وسط أو صعب")}${Wl("local","#1f4fa8",1,Je.two,"مع الربع","اثنين أو أربعة، كل واحد بدوره")}${Wl("room","#c9302c",0,Je.key,"غرفة برمز","يدخلون عليك من أي مكان")}${Wl("free","#1c7a48",1,Je.free,"تمرين حر","رتّب الكور وعيد الضربة لين تضبط")}</ul><div class="foot"><button data-a="wear">لبسك</button><button data-a="look">الطاولة</button><button class="sq" style="flex:none" data-a="mute" aria-label="الصوت" aria-pressed="${!ai.off}">${ai.off?Je.off:Je.on}</button></div></div>`},wear:()=>{let n=Ki[Qr],t=Wr[n.o],e=(i,s,r,a)=>`<div class="pal">${s.map((o,l)=>`<button data-a="dress" data-k="${i}" data-v="${l}" aria-pressed="${n[i]===l}" aria-label="${a} ${kn(l+1)}"><i style="--k:${r(o)}"></i></button>`).join("")}</div>`;return`<div class="sheet wear">${Ya("اللبس")}<div class="seg" style="--n:4">${["أنت","لاعب ٢","لاعب ٣","لاعب ٤"].map((i,s)=>`<button data-a="who" data-k="who" data-v="${s}" aria-pressed="${Qr===s}">${i}</button>`).join("")}</div><h3>اللبس</h3><div class="seg" style="--n:3">${Object.entries(Wr).map(([i,s])=>`<button data-a="dress" data-k="o" data-v="${i}" aria-pressed="${n.o===i}">${s.n}</button>`).join("")}</div><h3>${t.cn?"الشماغ":"اللون"}</h3>${t.cn?`<div class="seg" style="--n:2">${t.cn.map((i,s)=>`<button data-a="dress" data-k="c" data-v="${s}" aria-pressed="${n.c===s}">${i}</button>`).join("")}</div>`:e("c",t.c,i=>ds(EM(n.o,i)),"لون")}${t.cn?"":`<h3>الشعر</h3><div class="seg" style="--n:3">${Object.entries(zu).map(([i,s])=>`<button data-a="dress" data-k="h" data-v="${i}" aria-pressed="${n.h===i}">${s}</button>`).join("")}</div>`}<h3>اللحية</h3><div class="seg" style="--n:2">${["بدون","بلحية"].map((i,s)=>`<button data-a="dress" data-k="b" data-v="${s}" aria-pressed="${n.b===s}">${i}</button>`).join("")}</div><h3>البشرة</h3>${e("s",yp,ds,"بشرة")}<p class="wait" style="padding:14px 0 0">لاعب ٢ و٣ و٤ لـ«مع الربع». بالغرفة كل واحد يلبس من عنده.</p></div>`},look:()=>`<div class="sheet">${Ya("الطاولة والمكان")}${Wp()}<div class="go"><button class="pri wide" data-a="menu">تمام</button></div></div>`,ai:()=>`<div class="sheet">${Ya("ضد الكمبيوتر")}<h3>مستواه</h3>${Mi("level",ja)}${$u()}<h3>خط التصويب</h3>${Mi("aim",ln.aim)}<h3>اسمك</h3>${Zr(0,"اسمك",Di[0])}<div class="go"><button class="pri wide" data-a="startai">ابدأ</button></div></div>`,local:()=>`<div class="sheet">${Ya("مع الربع")}<h3>كم لاعب؟</h3>${Mi("cnt",jr)}<h3>${jr==4?"الفريق الأول":"الأسماء"}</h3><div class="two">${Zr(0,"لاعب ١",Di[0])}${Zr(1,"لاعب ٢",Di[1])}</div>${jr==4?`<h3>الفريق الثاني</h3><div class="two">${Zr(2,"لاعب ٣",Di[2])}${Zr(3,"لاعب ٤",Di[3])}</div>`:""}${$u()}<h3>خط التصويب</h3>${Mi("aim",ln.aim)}<div class="go"><button class="pri wide" data-a="startlocal">ابدأ</button></div></div>`,room:()=>`<div class="sheet">${Ya("غرفة برمز")}<h3>اسمك</h3>${Zr(0,"اسمك",Di[0])}<h3>عندك رمز؟</h3><div class="two" style="grid-template-columns:1fr auto"><input type="text" id="code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="رمز الغرفة" placeholder="٥ أرقام" value="${kn(qa)}"><button class="${qa?"pri":""}" data-a="join">ادخل</button></div>${qa?"":'<h3>أو افتح غرفتك</h3><button class="pri wide" data-a="open">افتح غرفة</button>'}</div>`,lobby:()=>{let n=!!kt,t=yi?.pl||[];return`<div class="sheet"><div class="top"><button class="sq" data-a="leave" aria-label="اطلع">${Je.back}</button><h2>الغرفة</h2></div>${yi?`<p class="code" dir="ltr">${kn(yi.room)}</p>`:""}${tc?`<p class="wait" style="text-align:center">${ms(tc)}</p>`:""}${n&&yi?`${AM(yi.room)}<button class="wide" data-a="share">أرسل رابط الغرفة</button>`:""}<h3>اللي بالغرفة</h3><ul class="pls">${t.map((e,i)=>`<li>${ms(e.n)}<span>${e.on?t.length>2?i%2?"الفريق الثاني":"الفريق الأول":"":"طلع"}</span></li>`).join("")}</ul>${n?`${$u()}${Wp()}<div class="go">${t.length<2?"<p>ننتظر واحد يدخل على الأقل، ولين أربعة.</p>":""}<button class="pri wide" data-a="startnet" ${t.filter(e=>e.on).length<2?"disabled":""}>ابدأ</button></div>`:yi?'<div class="go"><p>صاحب الغرفة يبدأ اللعبة.</p></div>':""}</div>`},pause:()=>`<div class="sheet"><div class="top"><h2>وقفة</h2></div><div class="stack"><button class="pri" data-a="closeui">كمّل</button>${q.mode==="net"&&!kt?"":`<button data-a="again">${q.mode==="free"?"رص الكور من جديد":"عيد الشوط من أول"}</button>`}${kt&&q.S.over===null&&!De()?'<button data-a="skip">تخطَّ دور اللي يلعب</button>':""}<button data-a="mute" aria-pressed="${!ai.off}">الصوت: ${ai.off?"مقفل":"شغال"}</button><button data-a="mirror" aria-pressed="${!!ir}">انعكاس الكور: ${ir?"شغال":"مقفل"}</button><button class="quiet" data-a="quit">${q.mode==="net"?kt?"اقفل الغرفة":"اطلع من الغرفة":"القائمة"}</button></div>${q.mode==="net"&&!kt?"":`<h3>خط التصويب</h3>${Mi("aim",q.S.cfg.aim)}`}</div>`,end:()=>{let n=q.S.over,t=hf(),e=q.mode!=="net"||kt;return`<div class="sheet end"><p style="margin:0">${t&&q.S.cfg.race>1?"فاز بالمباراة":"فاز بالشوط"}</p><h2>${ms(Yl(n))}</h2><p>${ms(q.S.why)}</p><div class="sc"><small>${ms(Yl(0))}</small>${kn(q.S.score[0])}<small>-</small>${kn(q.S.score[1])}<small>${ms(Yl(1))}</small></div><div class="stack" style="margin-top:16px">${e?`<button class="pri" data-a="next">${t?"مباراة جديدة":"الشوط الجاي"}</button>`:"<p>صاحب الغرفة يبدأ الشوط الجاي.</p>"}<button data-a="replay">شوف آخر ضربة</button><button class="quiet" data-a="quit">${q.mode==="net"?"اطلع":"القائمة"}</button></div></div>`},spin:()=>`<div class="sheet spin"><div class="top"><h2>وين تضرب البيضا؟</h2></div><div class="big" id="big" role="application" aria-label="مكان الضربة على البيضا"><i class="pt" id="bp"></i></div><p id="bt"></p><h3>رفع العصا</h3><input type="range" id="el" min="0" max="60" step="1" value="${Math.round(mt.el*57.3)}" aria-label="رفع العصا"><p id="et"></p><div class="foot"><button data-a="mid">بالوسط</button><button class="pri" data-a="closeui">تمام</button></div></div>`,call:()=>`<div class="sheet"><div class="top"><h2>بأي جيب تنزّل السودا؟</h2></div>${RM()}<p class="wait" style="padding:10px 0 0;text-align:center">لو طاحت بجيب ثاني خسرت، ولو طاحت معها البيضا خسرت.</p></div>`,replay:()=>`<div class="sheet rep"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="وقت الإعادة"><div class="seg">${[["back","خلف الضربة"],["ball","مع البيضا"],["pocket","من الجيب"],["side","من الجنب"],["top","من فوق"]].map(([n,t])=>`<button data-a="cam" data-v="${n}" aria-pressed="${Ot.cam===n}">${t}</button>`).join("")}</div><div class="foot"><button class="sq" style="flex:none" data-a="pp" aria-label="${Ot.on?"وقّف":"شغّل"}">${Ot.on?Je.stop:Je.play}</button><button data-a="spd">${{1:"سرعة عادية",.5:"نص السرعة",.25:"ربع السرعة"}[Ot.spd]}</button><button data-a="video" ${Oe&&!Oe.file?"disabled":""}>${Oe?Oe.file?"شارك الفيديو":"نسجل…":"احفظ فيديو"}</button><button class="pri" data-a="endrep" style="min-height:48px;font-size:17px">رجوع</button></div></div>`},xe=()=>{let n=en("ui"),t=document.activeElement?.dataset?.k,e=document.activeElement?.dataset?.v,i=n.firstChild?.scrollTop,s=n.dataset.s===te;n.innerHTML=te?CM[te]():"",n.dataset.s=te||"",s&&i&&(n.firstChild.scrollTop=i),t&&n.querySelector(`[data-k="${t}"][data-v="${e}"]`)?.focus({preventScroll:!0}),te==="spin"&&uf(),em(),de()},wn=n=>{te=n,xe()},IM=n=>{let t=q.S,e=Ha(t,n);return e===null?`<span>${t.brk?"الكسرة":"ما تحدد نوعه"}</span>`:Ga(t,n)?[1,2,3,4,5,6,7].map(s=>{let r=e?s+8:s;return`<i class="dot${e?" s":""}${t.b.find(a=>a.id===r)?.out?" x":""}" style="--k:${ds(qr[s])}"></i>`}).join(""):'<i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>باقي السودا</span>'};function em(){let n=en("hud");if(n.hidden=!q||vt==="menu"||vt==="replay",en("walk").hidden=n.hidden||!ao()||!!te||tn,en("walk").hidden&&(io=0),n.hidden){n.innerHTML="";return}let t=q.S,e=vt==="aim"&&De(),i=e&&!_n,s=vt==="place"&&De(),r=q.mode==="free",a=!!te;n.innerHTML=`<div class="bar"><button class="sq" data-a="pause" aria-label="القائمة">${Je.menu}</button>${r?"":[0,1].map(l=>`<div class="pl${t.team===l&&t.over===null?" on":""}"><div><span>${ms(t.team===l&&t.teams[l].length>1?ri(t).n:Yl(l))}</span>${t.cfg.race>1?`<b>${kn(t.score[l])}</b>`:""}</div><p>${IM(l)}</p>${t.team===l&&t.cfg.clock&&(vt==="aim"||vt==="place")?'<i class="clk" id="clk"></i>':""}</div>`).join("")}</div>`+(a?"":`<div class="tools">${Me&&(vt==="aim"||vt==="place")?`<button data-a="replay">${Je.rep}الإعادة</button>`:""}${r&&(e||s)?`${q.prev?'<button data-a="redo">عيد الضربة</button>':""}<button data-a="arr" aria-pressed="${tn}">${tn?"خلصت الترتيب":"رتّب الكور"}</button>${tn&&t.b.some(l=>l.out)?'<button data-a="all">رجّع الطايحة</button>':""}`:""}${e&&t.hand&&!r?`<button data-a="mv">${Je.hand}حرّك البيضا</button>`:""}${i?`<button data-a="view" aria-label="غيّر المنظور، الحين ${kp[bi]}">${bi==="top"?Je.top:Je.eye}${kp[bi]}</button><button class="cueb" data-a="spin" aria-label="وين تضرب البيضا"><i class="pt" id="sp"></i></button>`:""}${i?`<button data-a="rise">${Je.back}اترك العصا</button>`:""}${i&&Ms()?`<button data-a="call" class="${mt.k==null?"need":""}"><i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i>${mt.k==null?"اختر جيب السودا":"غيّر الجيب"}</button>`:""}${vt==="run"&&q.mode!=="net"?`<button data-a="fast" aria-pressed="${!!Jt?.fast}">${Je.play}${Jt?.fast?"سرعة عادية":"سرّع"}</button>`:""}${!i&&!tn?Nt.on||xn?`<button data-a="whole">${Je.top}الطاولة كاملة</button>`:`<button data-a="above">${Je.top}من فوق</button>`:""}</div>`+(e&&_n&&!tn?'<button class="pri mid hold" data-a="grab">امسك البيضا</button>':"")+(s&&!tn?'<button class="pri mid hold" data-a="ok">تمام هنا</button>':"")+(i?`<div class="pow${xn?" t":""}" id="pow" role="slider" tabindex="0" aria-label="قوة الضربة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em></em><b>اسحب<br>واترك</b>${Je.down}<u></u></div>`:""));let o=en("sp");o&&(o.style.left=50+mt.a*50+"%",o.style.top=50-mt.b*50+"%")}var uf=()=>{let n=en("bp");if(!n)return;n.style.left=50+mt.a*50+"%",n.style.top=50-mt.b*50+"%";let t=Math.abs(mt.b)<.08?"":mt.b>0?"تكمل قدام":"ترجع ورا",e=Math.abs(mt.a)<.08?"":mt.a>0?"دوران يمين":"دوران يسار";en("bt").textContent=[t,e].filter(Boolean).join("، ")||"ضربة بالوسط",en("et").textContent=mt.el>.1?e?"البيضا تلف بمسارها":"ارفعها مع دوران عشان تلف البيضا":"العصا نايمة";let i=en("sp");i&&(i.style.left=n.style.left,i.style.top=n.style.top)};function er(n,t,e){_s++,e||(e=$r({...ln},t,Math.random()<.5?0:1)),q={mode:n,S:e,level:ja,prev:null},Me=null,Jt=null,tn=xn=Nt.on=!1,_t.trail(null),Ss(q.S.cfg),te="",zi(!0)}function Qu(){let n=Ve(),t=q.S,e=q.mode==="free"||t.brk?t.b.filter(r=>r.id&&!r.out):t.b.filter(r=>!r.out&&ps(t,r.id));if(!e.length)return;let i=e.filter(r=>Ys(t.b,n.x,n.z,Math.atan2(r.z-n.z,r.x-n.x)).id===r.id),s=(i.length?i:e).reduce((r,a)=>Math.hypot(r.x-n.x,r.z-n.z)<Math.hypot(a.x-n.x,a.z-n.z)?r:a);mt.ang=Math.atan2(s.z-n.z,s.x-n.x)}function zi(n){let t=q.S;if(Object.assign(mt,{a:0,b:0,el:0,p:0,k:null}),oi=null,_t.set(t.b),tm(),wM=!1,Jt=null,t.over!==null){vt="over",_t.cue(0),_t.aim(null),n!==2&&_i("win"),wn("end");return}if(["end","spin","call"].includes(te)&&(te=""),Qu(),ta=t.cfg.clock&&q.mode!=="free"?Date.now()+t.cfg.clock*1e3:0,no=!1,q.mode==="ai"&&t.team===1){vt="think",ta=0;let e=++_s;ef(),xe();let i=Date.now();Xu(lf(t),q.level).then(s=>setTimeout(()=>{if(e!==_s||vt!=="think")return;s.place&&Object.assign(Ve(),s.place),_t.set(q.S.b),Ms()&&s.shot.k!=null&&(mt.k=s.shot.k,We("الكمبيوتر اختار جيب السودا.",0,2600));let r=mt.ang,a=Math.atan2(Math.sin(s.shot.ang-r),Math.cos(s.shot.ang-r)),o=0,l=Date.now();vs={id:"q"+q.S.teams.flat().indexOf(ri(q.S)),ang:s.shot.ang};let h=setInterval(()=>{if(e!==_s||vt!=="think")return vs=null,clearInterval(h);if(de(),!o&&Date.now()-l<6500&&!_t.ready4(vs.id))return;o++;let u=Math.min(1,o/22);mt.ang=r+a*(1-(1-u)**3),mt.p=Math.max(0,(o-22)/14)*ff(s.shot.v),de(),o>=36&&(clearInterval(h),ho(s.shot))},28)},Math.max(0,500-Date.now()+i)));return}vt=t.hand===1&&q.mode!=="free"?"place":"aim",_n=vt==="aim"&&De(),ef(),xe(),In(1),De()&&(!n&&q.mode!=="free"&&_i("turn"),Vp||(Vp=1,Ae.set("tip",1),setTimeout(()=>We("المس البيضا وتمسكها. بعدها حرّك إصبعك عشان تصوّب، واسحب القوة لتحت واترك.",0,7500),700)))}var eo=n=>{if(!(vt!=="aim"||!De())){if(_n=!1,xn=bi==="top",Nt.on=!1,Ms()&&mt.k==null&&(te="call"),n?.id){let t=Ve();mt.ang=Math.atan2(n.z-t.z,n.x-t.x)}_i("turn"),xe(),In(1)}},nm=10.6,ec=n=>.12+Math.pow(n,2.2)*nm,ff=n=>ve((n-.12)/nm,0,1)**(1/2.2);function ho(n,t){if(vt==="run")return;vt==="replay"&&uo(!0),n={...n,el:Math.max(n.el||0,Cu(q.S.b,Ve(),n.ang,n.a,n.b))},n={...n,s:n.s||qs(n.ang,n.v,n.a,n.b,n.el)};let e=q.S,i=lf(e.b);_s++;let s=$s(i,n,e.cfg.pocket);if(s.ids=i.map(o=>o.id),s.shot=n,s.start=i,s.cfg=e.cfg,Me=s,De()&&!_n&&!xn&&pf(),q.mode==="net")for(let o of oc.keys())df(o);q.prev={b:i,aim:{...mt,ang:n.ang}};let r=Math.max(.05,mt.p*.3),a=Ys(i,Ve().x,Ve().z,n.ang);Jt={mine:De(),t:-ve(2.2*r/n.v,.1,.3),e:0,pull:r,go:ve((a.d??.05)-.004,.003,a.id==null?.05:.12),res:t||null,c:{...Ve()},end:(s.frames.length-1)/60},q.mode==="net"&&(kt?(Jt.res=Wa(e,s,n.k),kt.net.all({t:"shot",n:e.n,shot:n,b:i,res:Jt.res}),Ae.set("save",{t:Date.now(),mode:"net",S:Jt.res.S,room:kt.room,pl:kt.pl})):t||Ni.net.send({t:"shot",n:e.n,shot:n,x:Ve().x,z:Ve().z})),Jt.t0=Jt.t,vt="run",ta=0,["spin","pause","call"].includes(te)&&(te=""),_t.aim(null),_t.halo(null),xe()}function im(){let n=q.S;if(q.mode==="free"){n.b=Me.balls.map(i=>({...i}));let e=Ve();if(e.out){e.out=0,e.q=[0,0,0,1],n.hand=0;let i=[[Vn,0],[Vn-.1,0],[Vn,.2],[Vn,-.2],[Vn-.2,.3]].find(s=>Il(n.b,...s))||[0,0];e.x=i[0],e.z=i[1]}return TM&&(_t.trail(null),_t.trail(Me)),zi()}let t=q.mode==="net"?Jt.res:Wa(n,Me,Me.shot.k);t&&sm(t)}function sm(n){let t=ri(q.S);q.S=n.S,Jt=null;let e=q.S.over===null?ri(q.S):null,i=n.msg.map(s=>s.endsWith(" له")?`${t.n} له ${s.slice(0,-3)}`:s);q.S.over===null&&(n.foul?We(`فاول على ${t.n}: ${n.foul}. ${e.n} يحط البيضا ${q.S.hand===2?"ورا الخط":"وين ما يبي"}.`,1):i.length?We(i.join(". ")):n.keep||We(`دور ${e.n}`,0,1500)),zi()}var PM=()=>{let n=ri(q.S).n;q.S=Hu(q.S),We(`خلص وقت ${n}. دور ${ri(q.S).n}.`,1),kt&&kt.net.all({t:"st",S:q.S,m:`خلص وقت ${n}. دور ${ri(q.S).n}.`}),zi()};function LM(){let n=q.S,t=hf(),e=1-n.start,i=$r(n.cfg,n.teams,e,t?[0,0]:n.score);q.S=i,Me=null,q.prev=null,_t.trail(null),kt&&kt.net.all({t:"st",S:i}),te="",zi()}function DM(){Me&&(Ot={back:vt,scr:te,t:0,on:!0,spd:.5,cam:"back",e:0},vt="replay",_t.cue(0),_t.aim(null),_t.halo(null),Ss(Me.cfg),We(""),wn("replay"))}function uo(n){if(!Ot)return;rm(!0),vt=Ot.back;let t=Ot.scr;Ot=null,_t.set(q.S.b),n?te="":(te=t,xe())}function UM(){if(Oe?.file){let e=Oe.file;if(navigator.canShare?.({files:[e]}))navigator.share({files:[e]}).catch(()=>{});else{let i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=e.name,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3)}return}let n=en("cv"),t=window.MediaRecorder&&["video/mp4","video/webm;codecs=vp9","video/webm"].find(e=>MediaRecorder.isTypeSupported(e));if(!t||!n.captureStream)return We("جهازك ما يدعم حفظ الفيديو من هنا. جرّب تسجيل الشاشة.");try{let e=new MediaRecorder(n.captureStream(60),{mimeType:t,videoBitsPerSecond:9e6}),i=[];Oe={r:e},e.ondataavailable=s=>s.data.size&&i.push(s.data),e.onstop=()=>{if(!Oe||Oe.r!==e)return;if(Oe.drop){Oe=null;return}let s=t.split(";")[0];Oe={r:e,file:new File(i,"بلياردو."+s.split("/")[1],{type:s})},vt==="replay"&&(xe(),We("الفيديو جاهز."))},e.start(),Ot.t=-.4,Ot.e=0,Ot.on=!0,xe()}catch{Oe=null,We("ما قدرنا نسجل. جرّب تسجيل الشاشة.")}}var rm=n=>{if(Oe){if(Oe.file){n&&(Oe=null);return}Oe.drop=n,Oe.r.state!=="inactive"&&Oe.r.stop()}},nc=()=>(Di[0]||"").trim()||"لاعب",am=n=>{tc=n,te==="lobby"?xe():n&&q&&We(n)},Zl=()=>{yi={room:kt.room,pl:kt.pl.map(n=>({n:n.n,on:n.on}))},kt.net.all({t:"lob",lob:yi,cfg:ln}),te==="lobby"&&xe()};function Xp(n){kt={room:n?.room||String(1e4+Math.floor(Math.random()*89999)),pl:n?.pl||[{id:ys,n:nc(),on:!0,k:Ki[0]}]},kt.pl.forEach(e=>e.on=e.id===ys);let t=()=>q?.mode==="net";kt.net=Op({room:kt.room,onNet:am,onHi(e,i){let s=kt.pl.find(a=>a.id===e);if(!s&&t())return"اللعبة بدأت، انتظرهم يخلصون.";if(!s&&kt.pl.length>=4)return"الغرفة مليانة.";let r=String(i.n||"").trim().slice(0,16)||"لاعب";return s?(s.on=!0,i.k&&(s.k=js(i.k))):kt.pl.push({id:e,k:i.k?js(i.k):void 0,n:kt.pl.some(a=>a.n===r)?r+" "+kn(kt.pl.length+1):r,on:!0}),""},onMsg(e,i){let s=kt.pl.find(a=>a.id===e);if(!s)return;if(i.t==="hi"){Zl(),t()&&(kt.net.to(e,{t:"st",S:Jt?.res?Jt.res.S:q.S}),We(`${s.n} رجع`));return}if(!t())return;let r=["aim","place","replay"].includes(vt)&&ri(q.S)?.id===e&&q.S.over===null;if(i.t==="pos"){let a={...i,id:e};lm(a),kt.net.all(a,e);return}i.t==="aim"&&r?(om(i),kt.net.all(i,e)):i.t==="shot"&&r&&i.n===q.S.n&&NM(i.shot)&&(q.S.hand&&Ji(q.S,+i.x,+i.z)&&Object.assign(Ve(),{x:+i.x,z:+i.z}),mt.p=ff(i.shot.v),mt.ang=i.shot.ang,ho(i.shot))},onDrop(e,i){let s=kt.pl.find(r=>r.id===e);s&&(s.on=!1,_t.leave(e),t()?We(i?`${s.n} طلع من اللعبة. تقدر تتخطى دوره من القائمة.`:`${s.n} انقطع اتصاله. ننتظره، أو تخطَّ دوره من القائمة.`,0,5e3):kt.pl=kt.pl.filter(r=>r.id!==e),Zl())}}),te="lobby",vt="menu",Zl(),xe()}var NM=n=>n&&[n.ang,n.v,n.a,n.b,n.el].every(Number.isFinite)&&n.v>0&&n.v<=11.1&&n.a*n.a+n.b*n.b<=.31&&n.el>=0&&n.el<=1.06&&(n.k==null||Number.isInteger(n.k)&&n.k>=0&&n.k<6)&&(delete n.s,!0),om=n=>{if(!(vt==="replay"||vt==="run"||De()||![n.g,n.p,n.x,n.z,n.a,n.b,n.e].every(Number.isFinite))){if(no=!!n.s,Object.assign(mt,{ang:n.g,p:ve(n.p,0,1),a:n.a,b:n.b,el:n.e,k:Number.isInteger(n.k)&&n.k>=0&&n.k<6?n.k:null}),q.S.hand){let t=Ve();t.x=ve(n.x,-1.12,1.12),t.z=ve(n.z,-.56,.56),_t.set(q.S.b),vt==="place"&&n.d&&(vt="aim")}de()}};function zM(n){Ni={},yi=null,Ni.net=Bp({room:n,onNet:am,hello:()=>({id:Qa,n:nc(),k:Ki[0]}),onEnd(t){Ni=null,yi=null,t&&We(t,0,5e3),nf()},onMsg(t){t.t==="lob"?(yi=t.lob,t.cfg&&!q&&Ss({...ln,...t.cfg}),te==="lobby"&&xe()):t.t==="aim"&&q?om(t):t.t==="pos"?lm(t):t.t==="st"&&t.S?(t.m&&We(t.m,1),q?(vt==="replay"&&uo(!0),_s++,q.S=t.S,Ss(t.S.cfg),te==="end"&&(te=""),zi(t.S.over!==null?2:0)):er("net",null,t.S)):t.t==="shot"&&q&&(vt==="run"&&Jt&&t.n===q.S.n?(Jt.res=t.res,Jt.done&&im()):t.n===q.S.n?(q.S.b=t.b,mt.p=ff(t.shot.v),mt.ang=t.shot.ang,ho(t.shot,t.res)):(q.S=t.res.S,zi()))}}),te="lobby",vt="menu",xe()}var lm=n=>{if(typeof n.id=="string"&&n.id!==ys&&Number.isFinite(n.x)&&Number.isFinite(n.z)){let t=q?.S.teams.flat();(t?t.findIndex(i=>i.id===n.id):-1)>=0&&(oc.set(n.id,n),df(n.id),de())}},cm=n=>{let t=q.S.teams.flat()[n];return q.mode==="net"?t.id===ys?Ki[0]:js(t.k,n):q.mode==="ai"?js({o:"suit",c:0,h:"short04",b:0,s:0}):Ki[FM(n)]},FM=n=>{let t=q.S.teams[0].length;return n<t?t>1?n:0:t>1?n:1},tf=n=>q.mode==="net"?q.S.teams.flat()[n].id:"q"+n,ic=()=>{let n=q.S.teams.flat(),t=ri(q.S);return n.indexOf(t)},ef=()=>{if(q.mode==="net")return;if(q.mode==="free")return _t.leave();let n=q.S.teams.flat(),t=q.mode==="ai"?0:ic();_t.leave("q"+t);let e=0;n.forEach((i,s)=>{if(s===t)return;let[r,a]=gf(li+[.5,-.5,.95][e++],.45);_t.person("q"+s,r,a,i.n,cm(s))})},oc=new Map,df=n=>{let t=oc.get(n),e=q.S.teams.flat(),i=e.findIndex(o=>o.id===n);if(i<0)return;let s=e.filter(o=>o.id!==ys).findIndex(o=>o.id===n),[r,a]=t.r?gf(li+[.5,-.5,.95][s],.42):[ve(t.x,-2.6,2.6),ve(t.z,-2.2,2.2)];_t.person(n,r,a,e[i].n,cm(i))},Zu=0,qp="",OM=n=>{if(q?.mode!=="net"||n-Zu<160)return;let[t,e]=qM().map(a=>Math.round(a*100)/100),i=!Nt.on&&!(vt==="aim"&&De()&&!_n)&&!(vt==="run"&&Jt?.mine)?1:0,s=t+","+e+i;if(s===qp&&n-Zu<3e3)return;Zu=n,qp=s;let r={t:"pos",id:ys,x:t,z:e,r:i};kt?kt.net.all(r):Ni?.net.send(r)},$p=0,In=n=>{if(q?.mode!=="net"||!De())return;let t=performance.now();if(!n&&t-$p<90)return;$p=t;let e=Ve(),i={t:"aim",g:mt.ang,p:mt.p,a:mt.a,b:mt.b,e:mt.el,x:e.x,z:e.z,d:vt==="aim"?1:0,s:_n?1:0,k:mt.k};kt?kt.net.all(i):Ni?.net.send(i)};function nf(){_s++,q=null,vt="menu",Jt=null,Me=null,Ot=null,xn=!1,kt=Ni=null,tc="",_t.cue(0),_t.aim(null),_t.halo(null),_t.trail(null),_t.leave(),hm(),Ss(ln),wn("menu")}var Jl=()=>{_t.person("fit",1.95,-1.25,"",Ki[Qr],cf),_t.fitLight(1),de()},BM=()=>{_t.men.has("fit")&&(_t.leave("fit"),_t.fitLight(0))},hm=()=>{let n=Vu(()=>.37);n[0].x=Vn,_t.set(n)},so={menu:()=>{BM(),wn("menu")},wear:()=>{cf=.35,Jl(),wn("wear")},who(n){Qr=+n.dataset.v,Jl(),xe()},dress(n){let t=n.dataset.k,e=n.dataset.v,i={...Ki[Qr],[t]:t==="o"||t==="h"?e:+e};t==="o"&&(i.c=0),Ki[Qr]=js(i),Ae.set("looks",Ki),Jl(),xe()},look:()=>wn("look"),ai:()=>wn("ai"),local:()=>wn("local"),room:()=>wn("room"),closeui(){te="",xe()},pause:()=>wn("pause"),opt(n){let t=n.dataset.k,e=n.dataset.v;t==="level"?(ja=e,Ae.set("level",e)):t==="cnt"?(jr=+e,Ae.set("cnt",jr)):((t==="clock"||t==="race")&&(e=+e),te==="pause"&&(q.S.cfg={...q.S.cfg,[t]:e},kt&&kt.net.all({t:"st",S:q.S})),ln={...ln,[t]:e},Ae.set("cfg",ln),q||Ss(ln),kt&&!q&&Zl()),xe()},mirror(){ir=ir?0:1,Ae.set("mir",ir),_t.mirror(ir),xe()},mute(){ai.off=!ai.off,Ae.set("mute",ai.off?1:0),xe(),_i("turn")},startai:()=>er("ai",[[{n:nc()==="لاعب"?"أنت":nc()}],[{n:"الكمبيوتر"}]]),startlocal(){let n={},t=e=>{let i=(Di[e]||"").trim()||"لاعب "+kn(e+1);for(;n[i];)i+=" "+kn(e+1);return n[i]=1,{n:i}};er("local",jr===4?[[t(0),t(1)],[t(2),t(3)]]:[[t(0)],[t(1)]])},free(){let n=$r({...ln,clock:0,race:1},[[{n:""}],[{n:""}]],0);n.hand=0,er("free",null,n)},resume(){let n=Ae.get("save",null);if(!n)return wn("menu");n=JSON.parse(JSON.stringify(n).replace(/"id":"(p-[a-z0-9]+)"/g,(t,e)=>`"id":"${Gl(e)}"`)),ja=n.level||ja,n.mode==="net"?(Xp(n),er("net",null,n.S)):er(n.mode,null,n.S)},open:()=>Xp(),join(){let n=MM(en("code").value).replace(/\D/g,"");if(n.length!==5)return We("الرمز ٥ أرقام.");zM(n)},share(){let n=qu(kt.room);navigator.share?navigator.share({title:"بلياردو",text:`تعال نلعب بلياردو. رمز الغرفة ${kn(kt.room)}`,url:n}).catch(()=>{}):navigator.clipboard?.writeText(n).then(()=>We("نسخنا لك الرابط.")).catch(()=>We(n))},startnet(){let n=kt.pl.filter(e=>e.on).map(({id:e,n:i,k:s})=>({id:e,n:i,k:s}));if(kt.pl=kt.pl.filter(e=>e.on),n.length<2)return;let t=$r({...ln},[n.filter((e,i)=>i%2===0),n.filter((e,i)=>i%2)],Math.random()<.5?0:1);er("net",null,t),kt.net.all({t:"st",S:t})},leave(){if(kt&&kt.net.close(),Ni){let n=Ni.net;Ni=null,n.close()}nf()},quit(){q?.mode==="net"?(kt&&Ae.set("save",null),so.leave()):nf()},again(){if(q.mode==="free")return so.free();let n=q.S;Nt.on=xn=!1,q.S=$r(n.cfg,n.teams,n.start,(n.over!==null,n.score)),Me=null,_s++,kt&&kt.net.all({t:"st",S:q.S}),te="",vt==="replay"&&(Ot=null),zi()},skip(){if(vt==="run")return;let n=ri(q.S).n;q.S=Hu(q.S),q.S.hand=0,q.S.foul="",q.S.brk&&(q.S.hand=2),kt.net.all({t:"st",S:q.S}),We(`تخطينا دور ${n}`),te="",zi()},next:LM,replay:DM,endrep:()=>uo(),cam(n){Ot.cam=n.dataset.v,Ot.jump=1,xe()},pp(){!Ot.on&&Ot.t>=(Me.frames.length-1)/60&&(Ot.t=0,Ot.e=0),Ot.on=!Ot.on,xe()},spd(){Ot.spd={1:.25,.25:.5,.5:1}[Ot.spd],xe()},video:UM,view(){bi={cue:"full",full:"top",top:"cue"}[bi],Ae.set("pv",bi),xn=bi==="top",xe()},whole(){Nt.on=xn=!1,xe()},above(){Nt.on=!1,xn=!0,xe()},rise(){xn||pf(),_n=!0,mt.p=0,xe(),In(1)},fast(){Jt&&(Jt.fast=!Jt.fast),xe()},call:()=>wn("call"),pick(n){xm(+n.dataset.v)},grab(){eo()},spin:()=>wn("spin"),mid(){mt.a=mt.b=mt.el=0,xe(),In(1)},mv(){vt="place",xe()},ok(){let n=Ve();if(!Ji(q.S,n.x,n.z))return We("ما ينفع هنا، حرّكها شوي.");vt="aim",Qu(),eo()},arr(){tn=!tn,vt=tn?"place":"aim",xn=tn,tn||(Qu(),_n=!0),xe()},all(){for(let n of q.S.b)if(n.out){let t=0;do n.x=(Math.random()-.5)*1.8,n.z=(Math.random()-.5)*.9;while(q.S.b.some(e=>e!==n&&!e.out&&Math.hypot(e.x-n.x,e.z-n.z)<2.1*.028575)&&t++<200);n.out=0,n.q||=[0,0,0,1]}_t.set(q.S.b),xe()},redo(){let n=q.prev;q.S.b=lf(n.b),_t.set(q.S.b),Object.assign(mt,n.aim,{p:0}),vt="aim",tn=!1,eo()}};document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");!t||t.disabled||(tr(),so[t.dataset.a]?.(t))});document.addEventListener("input",n=>{let t=n.target;t.dataset.n!=null?(Di[+t.dataset.n]=t.value.slice(0,16),Ae.set("names",Di)):t.id==="el"?(mt.el=t.value/57.3,uf(),de(),In()):t.id==="scrub"&&(Ot.on=!1,Ot.t=t.value/1e3*(Me.frames.length-1)/60,Ot.e=Me.ev.findIndex(e=>e.t>Ot.t),Ot.e<0&&(Ot.e=Me.ev.length),de())});document.addEventListener("change",n=>{n.target.id==="scrub"&&um()});var um=()=>{let n=document.querySelector("[data-a=pp]");n&&(n.innerHTML=Ot.on?Je.stop:Je.play,n.setAttribute("aria-label",Ot.on?"وقّف":"شغّل"))},bs=en("cv"),xs=new Map,Ui=null,Kr=0,ro=0,sc=0,sr=[],nr="",Kl=0,jl=0,sf=0,ql=0,ao=()=>!xn&&!tn&&(vt==="aim"&&(_n||!De())||["place","think","run"].includes(vt)),pf=()=>{let n=_t.cam.position,t=_t.cam.getWorldDirection(_t.V(0,0,0));Object.assign(Nt,{on:!0,x:n.x,h:n.y,z:n.z,y:Math.atan2(t.z,t.x),p:Math.asin(ve(t.y,-1,1))})},oo=()=>{Nt.x=ve(Nt.x,-2.55,2.55),Nt.z=ve(Nt.z,-2.1,2.1),Nt.h=ve(Nt.h,Math.abs(Nt.x)<1.12+.25&&Math.abs(Nt.z)<.56+.25?.24:.1,1.5)},lo=1.12+.17,co=.56+.17,fm=n=>{let t=Math.PI/2*n;return[2*co,t,2*lo,t,2*co,t,2*lo,t]},rf=(n,t)=>{let e=fm(t),i=e.reduce((f,p)=>f+p);n=(n%i+i)%i;let s=0;for(;s<7&&n>e[s];)n-=e[s++];let r=(s>>1)*Math.PI/2,a=Math.round(Math.cos(r)),o=Math.round(Math.sin(r)),l=s>>1&1?lo:co,c=s>>1&1?co:lo,[h,u]=s&1?[c+t*Math.cos(n/t),l+t*Math.sin(n/t)]:[c+t,n-l];return[h*a-u*o,h*o+u*a]},kM=(n,t,e)=>{let i=fm(e),s=i.reduce((o,l)=>o+l),r=0,a=1e9;for(let o=s/64,l=0,c=s;o>.001;l=r-o,c=r+o,o/=8)for(let h=l;h<=c;h+=o){let[u,f]=rf(h,e),p=(u-n)**2+(f-t)**2;p<a&&(a=p,r=h)}return r},fo=n=>{let t=ve(Math.hypot(Math.max(0,Math.abs(Nt.x)-lo),Math.max(0,Math.abs(Nt.z)-co)),.4,1.15),e=kM(Nt.x,Nt.z,t),[i,s]=rf(e,t),[r,a]=rf(e+n*1.35,t),o=Math.min(1,Math.abs(n)*6),l=Math.atan2(-Nt.z,-Nt.x);Nt.x+=r-i+(i-Nt.x)*o,Nt.z+=a-s+(s-Nt.z)*o;let c=Math.atan2(-Nt.z,-Nt.x);Nt.y+=Math.atan2(Math.sin(c-l),Math.cos(c-l)),oo()},dm=n=>{Nt.x+=Math.cos(Nt.y)*n,Nt.z+=Math.sin(Nt.y)*n,oo()},ea=()=>{Nt.on||(pf(),Nt.h>1.5&&(oo(),Nt.y=Math.atan2(-Nt.z,-Nt.x),Nt.p=Math.atan2(-Nt.h,Math.hypot(Nt.x,Nt.z)*.8)),em(),Ae.get("tip2",0)||(Ae.set("tip2",1),We("اسحب بإصبعك وتلفّت بمكانك، والأسهم تمشّيك.",0,4500)))};for(let n of en("walk").querySelectorAll("button")){let t=()=>{io=0,de()};n.addEventListener("pointerdown",e=>{tr(),n.setPointerCapture(e.pointerId),ea(),io=+n.dataset.w,de()});for(let e of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(e,t);n.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.stopPropagation(),ea(),fo(n.dataset.w*.12),de())})}var rc=n=>[n.clientX/innerWidth*2-1,1-n.clientY/ci*2];bs.addEventListener("pointerdown",n=>{if(tr(),bs.setPointerCapture(n.pointerId),xs.set(n.pointerId,[n.clientX,n.clientY]),xs.size>1?sc=1:(ro=0,sc=0),sr=[],nr="",Kl=jl=0,sf=n.timeStamp,["spin","pause","call"].includes(te)&&(te="",xe()),vt==="place"&&De()){let t=_t.pick(...rc(n));if(!t)return;let e=Ve();if(tn&&(e=q.S.b.filter(i=>!i.out).reduce((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)<Math.hypot(s.x-t.x,s.z-t.z)?i:s),Math.hypot(e.x-t.x,e.z-t.z)>.028575*3&&(e=null)),e){let i=Math.hypot(e.x-t.x,e.z-t.z)<.028575*4;if(!i&&!xn&&!tn){let s=_t.screen(e.x,e.z);if(Math.hypot(s.x*innerWidth-n.clientX,s.y*ci-n.clientY)>46)return}Ui={o:e,dx:i?e.x-t.x:0,dz:i?e.z-t.z:0},mf(t)}}});var mf=n=>{let t=Ui.o,e=ve(n.x+Ui.dx,-1.12+.028575,q.S.hand===2&&!tn?Vn:1.12-.028575),i=ve(n.z+Ui.dz,-.56+.028575,.56-.028575);q.S.b.every(s=>s===t||s.out||(s.x-e)**2+(s.z-i)**2>=4.05*.028575*.028575)&&(t.x=e,t.z=i,_t.set(q.S.b),de(),In())};bs.addEventListener("pointermove",n=>{let t=xs.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(xs.set(n.pointerId,[n.clientX,n.clientY]),ro+=Math.abs(e)+Math.abs(i),de(),xs.size===2){let[s,r]=[...xs.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Kr&&(vt==="replay"?(Tn.d=ve(Tn.d*Kr/a,.5,2.9),Ot.cam="free"):ao()?(ea(),dm((a-Kr)*.005),fo(-e*.0031),Nt.h+=i*.002,oo()):gs=ve(gs-(a-Kr)*.003,0,1)),Kr=a;return}if(Ui){let s=_t.pick(...rc(n));s&&mf(s);return}if(te==="wear"){cf+=e*.012,Jl();return}if(vt==="replay"){Ot.cam!=="free"&&(GM(),Ot.cam="free",document.querySelectorAll("[data-a=cam]").forEach(s=>s.setAttribute("aria-pressed",!1))),Tn.a-=e*.007,Tn.p=ve(Tn.p+i*.005,.12,1.5);return}if(ao()){ro>8&&(ea(),oo(),Nt.y+=e*.0042,Nt.p=ve(Nt.p-i*.003,-1.4,.6));return}if(vt==="aim"&&De()){if(xn){let s=_t.screen(Ve().x,Ve().z),r=s.x*innerWidth,a=s.y*ci,o=Math.atan2(n.clientY-a,n.clientX-r),l=Math.atan2(n.clientY-i-a,n.clientX-e-r);Math.hypot(n.clientX-r,n.clientY-a)>24&&(mt.ang+=ve(Math.atan2(Math.sin(o-l),Math.cos(o-l)),-.4,.4))}else{if(Kl+=e,jl+=i,nr==="x")for(sr.push([n.timeStamp,mt.ang,n.clientX]);sr.length>2&&n.timeStamp-sr[1][0]>110;)sr.shift();!nr&&Math.hypot(Kl,jl)>7&&(nr=bi==="cue"&&Math.abs(jl)>Math.abs(Kl)*1.6?"y":"x",ql=0);let s=Math.max(4,n.timeStamp-sf);sf=n.timeStamp,nr==="x"?(ql+=(Math.abs(e)/s-ql)*.35,mt.ang+=e*(7e-4+.0034*Math.min(1,ql/.9)**1.3)):nr==="y"&&(gs=ve(gs+i*.003,0,1),Ae.set("tilt",gs))}In()}});var pm=n=>{if(xs.delete(n.pointerId)){if(Kr=0,nr==="x"&&vt==="aim"&&De()&&!xn&&!xs.size){let t=sr.find(e=>n.timeStamp-e[0]<=110);t&&Math.abs(n.clientX-t[2])<9&&(mt.ang=t[1],de(),In(1))}if(sr=[],Ui){Ui=null,In(1);return}if(ro<9&&!sc&&vt==="place"&&De()&&!tn){let t=_t.pick(...rc(n));t&&Math.abs(t.x)<1.12+.05&&Math.abs(t.z)<.56+.05&&(Ui={o:Ve(),dx:0,dz:0},mf(t),Ui=null,In(1));return}if(ro<9&&!sc&&vt==="aim"&&De()){let t=_t.pick(...rc(n));if(t&&Ms()){let e=_t.pk.findIndex(i=>Math.hypot(i.x-t.x,i.z-t.z)<.12);if(e>=0)return xm(e)}if(t){let e=Ve(),i=q.S.b.filter(s=>!s.out&&(_n||s.id)).map(s=>[Math.hypot(s.x-t.x,s.z-t.z),s]).sort((s,r)=>s[0]-r[0]).find(s=>s[0]<.028575*(_n?3.2:2.4))?.[1];i&&_n?eo(i):i&&(mt.ang=Math.atan2(i.z-e.z,i.x-e.x),de(),In(1))}}}};bs.addEventListener("pointerup",pm);bs.addEventListener("pointercancel",pm);bs.addEventListener("wheel",n=>{vt==="replay"?Tn.d=ve(Tn.d*(1+n.deltaY*.001),.5,2.9):ao()?(ea(),dm(-n.deltaY*.001)):gs=ve(gs+n.deltaY*6e-4,0,1),de()},{passive:!0});var af=n=>q.S.b.filter(t=>t.id&&!t.out&&t.id!==n.id&&(t.x-n.x)**2+(t.z-n.z)**2<.0225).map(t=>ni(t.id,t.x,t.z)),Yp=(n,t,e,i)=>$s([ni(0,n.x,n.z),ni(t.id,t.x,t.z),...af(t)],{s:qs(e,i,mt.a,mt.b,ac(e))},q.S.cfg.pocket,{max:2.5,stop:1}).dir,oi=null,VM=()=>{if(!De()||q.S.cfg.aim==="none")return;if(mt.p<=.03){oi&&(mt.ang=oi.ang,oi=null);return}let n=Ve();if(!oi){let s=Ys(q.S.b,n.x,n.z,mt.ang),r=s.id!=null&&q.S.b.find(o=>o.id===s.id),a=r?Yp(n,r,mt.ang,ec(.42)):null;oi={ang:mt.ang,o:a===null?null:r,w:a}}if(!oi.o)return;let t=oi.ang,e=ec(mt.p),i=s=>{let r=Yp(n,oi.o,s,e);return r===null?null:Math.atan2(Math.sin(r-oi.w),Math.cos(r-oi.w))};for(let s=0;s<2;s++){let r=i(t),a=i(t+5e-4);if(r===null||a===null||a===r)return;t-=ve(r*5e-4/(a-r),-.004,.004)}Math.abs(t-oi.ang)<.012&&(mt.ang=t)},Cn=null,rr=n=>{mt.p=ve(n,0,1),VM();let t=en("pow");t&&(t.children[0].style.transform=`scaleY(${mt.p})`,t.children[1].style.top=mt.p*100+"%",t.children[2].style.opacity=t.children[3].style.opacity=mt.p>.02?0:1,t.children[4].textContent=mt.p>.02?mt.p<.3?"هادية":mt.p<.6?"وسط":mt.p<.85?"قوية":"كسرة":"",t.setAttribute("aria-valuenow",Math.round(mt.p*100))),de(),In()},mm=()=>{Cn?.to!=null&&(rr(Cn.to),Cn.to=null)},gm=()=>{if(vt==="aim"&&De()&&!_n&&mt.p>.03){if(Ms()&&mt.k==null)return rr(0),wn("call"),We("اختر جيب السودا أول.");ho({ang:mt.ang,v:ec(mt.p),a:mt.a,b:mt.b,el:mt.el,k:Ms()?mt.k:null})}else rr(0)},xm=n=>{mt.k=n,te==="call"&&(te=""),_i("turn"),xe(),In(1)};document.addEventListener("pointerdown",n=>{let t=n.target.closest("#pow");t&&(tr(),Cn={y:n.clientY,h:t.clientHeight*.86,id:n.pointerId},t.setPointerCapture(n.pointerId),rr(0));let e=n.target.closest("#big");e&&(e.setPointerCapture(n.pointerId),e.on=1,vm(e,n))});document.addEventListener("pointermove",n=>{Cn&&n.pointerId===Cn.id&&(Cn.to=(n.clientY-Cn.y)/Cn.h,de());let t=n.target.closest?.("#big");t?.on&&vm(t,n)});document.addEventListener("pointerup",n=>{Cn&&n.pointerId===Cn.id&&(mm(),Cn=null,gm());let t=en("big");t&&(t.on=0)});document.addEventListener("pointercancel",()=>{Cn&&(Cn=null,rr(0))});var vm=(n,t)=>{let e=n.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2,r=Math.hypot(i,s);r>.55&&(i*=.55/r,s*=.55/r),r<.06&&(i=s=0),mt.a=i,mt.b=s,uf(),de(),In()};addEventListener("keydown",n=>{if(n.target.matches("input"))return;if(n.key==="Escape"){if(vt==="replay")return uo();if(q&&vt!=="over")return te?so.closeui():wn("pause")}if(vt!=="aim"||!De()||te)return;if(_n){n.key==="ArrowLeft"||n.key==="ArrowRight"?(ea(),fo(n.key==="ArrowLeft"?.08:-.08),de()):(n.key==="Enter"||n.key===" ")&&!n.target.closest("button")&&eo();return}let t=n.shiftKey?.001:.012;if(n.key==="ArrowLeft")mt.ang-=t;else if(n.key==="ArrowRight")mt.ang+=t;else if(n.key==="ArrowDown")n.preventDefault(),rr(mt.p+.03);else if(n.key==="ArrowUp")n.preventDefault(),rr(mt.p-.03);else if((n.key==="Enter"||n.key===" ")&&!n.target.closest("button"))tr(),gm();else return;de(),In()});var Le=_t.V,HM=Le(0,1,0),GM=()=>{let n=_t.cam.position;Tn.d=ve(n.length(),.5,2.9),Tn.p=ve(Math.asin(ve(n.y/n.length(),-1,1)),.12,1.5),Tn.a=Math.atan2(n.z,n.x)},Zp=n=>{let t=innerWidth,e=ci,i=t<e,s=Math.tan(_t.cam.fov*Math.PI/360),r=n?12:76,a=innerHeight-(n?190:i?226:12),o=Math.min((t-(i?16:n?40:300))/(i?1.46:2.6),(a-r)/(i?2.6:1.46)),l=e/o/(2*s),c=(e/2-(r+a)/2)/o;return[i?Le(-c,l,0):Le(0,l,c),i?Le(-c,0,0):Le(0,0,c),i?Le(1,0,0):Le(0,0,-1),l]},WM=n=>innerWidth<innerHeight?Math.cos(n)>=0?0:Math.PI:(Math.sin(n)>=0?1:-1)*Math.PI/2,Ql=(n,t,e=26,i=78)=>{e+=ci-innerHeight;let s=innerWidth,r=ci,a=Math.tan(_t.cam.fov*Math.PI/360),o=s/r,l=Le(Math.cos(n)*Math.cos(t),-Math.sin(t),Math.sin(n)*Math.cos(t)),c=Le(-Math.sin(n),0,Math.cos(n)),h=c.clone().cross(l),u=-1+16/s,f=1-2*i/r,p=-1+2*e/r,x=Le(0,0,0),g=3;for(let d=0;d<14;d++){let m=x.clone().addScaledVector(l,-g),y=9,M=-9,v=9,S=-9;for(let E of[-1,1])for(let C of[-1,1]){let P=Le(E*(1.12+.17),.045,C*(.56+.17)).sub(m),b=Math.max(.1,P.dot(l)),_=P.dot(c)/(b*a*o),L=P.dot(h)/(b*a);y=Math.min(y,_),M=Math.max(M,_),v=Math.min(v,L),S=Math.max(S,L)}x.addScaledVector(c,(y+M)/2*g*a*o*.8).addScaledVector(h,((v+S)/2-(p+f)/2)*g*a*.8),g*=1+.75*(Math.max((M-y)/(-2*u),(S-v)/(f-p))-1)}return[x.clone().addScaledVector(l,-g),x]},gf=(n,t)=>[ve(Math.cos(n)*(1.12+.17+t),-2.55,2.55),ve(Math.sin(n)*(.56+.17+t),-2.1,2.1)],XM=n=>{if(!Nt.on)return Ql(li,.95,n,q.mode==="net"&&innerHeight>innerWidth?250:78);let t=Math.cos(Nt.p);return[Le(Nt.x,Nt.h,Nt.z),Le(Nt.x+Math.cos(Nt.y)*t,Nt.h+Math.sin(Nt.p),Nt.z+Math.sin(Nt.y)*t)]},qM=()=>{if(vt==="aim"&&De()&&!_n){let n=Ve(),t=-Math.cos(mt.ang),e=-Math.sin(mt.ang),i=0;for(;Math.abs(n.x+t*i)<1.12+.42&&Math.abs(n.z+e*i)<.56+.42;)i+=.03;return[n.x+t*i,n.z+e*i]}if(Nt.on){let n=Math.hypot(Nt.x/(1.12+.45),Nt.z/(.56+.45));return n<1?[Nt.x/(n||1),Nt.z/(n||1)]:[Nt.x,Nt.z]}return gf(li+Math.PI+$M(ys)*.7,.6)},$M=n=>Math.max(0,q?.S.teams.flat().findIndex(t=>t.id===n)??0),YM=()=>{let n=_t.cam.position,t=_t.cam.getWorldDirection(Le()),e=(r,a,o)=>{let l=ve((r-a)/(o-a),0,1);return l*l*(3-2*l)},i=Math.max(e(n.y,1.35,1.75),e(Math.abs(n.x),2.8,3.1),e(Math.abs(n.z),2.4,2.8));if(!i)return .03;let s=99;for(let r of[-1,1])for(let a of[-1,1])s=Math.min(s,Le(r*(1.12+.18),.05,a*(.56+.18)).sub(n).dot(t));return Math.max(.03,(s-.12)*i)},of=!0,Ju=0,vs=null;function ZM(n,t){let e=_t.cam.aspect<1,i,s,r=HM,a=1-Math.exp(-t*7),o=.03,l=(h,u,f,p,x=0)=>{let g=(p||(e?1.15:.8))+f*1,d=Math.max(.24+f*.95,x),m=Math.cos(u),y=Math.sin(u);return[Le(h.x-m*g*Math.cos(d),.028575+g*Math.sin(d),h.z-y*g*Math.cos(d)),Le(h.x+m*.55*(1-f),0,h.z+y*.55*(1-f))]};if(vt==="menu"&&te==="wear"){let h=innerWidth>=820;i=Le(1.9,.5,h?1.35:1.5),s=Le(h?2.62:1.95,h?.08:e?-.3:-.45,-1.25),a=1-Math.exp(-t*5),de()}else if(vt==="menu"){let h=.3+Math.sin(n/9e3)*.28,u=innerWidth>=820;if(i=Le(Math.cos(h)*2.45,1.05,Math.sin(h)*1.9),s=Le(.1,e?-.95:0,0),u){let f=Le(-Math.sin(h),0,Math.cos(h));s.addScaledVector(f,-.75)}a=1-Math.exp(-t*3),de()}else if(vt==="replay"){let h=Me,u=Math.max(0,Ot.t),f=h.start.find(p=>p.id===0);if(Ot.cam==="free"){let p=Math.cos(Tn.p)*Tn.d;i=Le(Math.cos(Tn.a)*p,Math.sin(Tn.p)*Tn.d,Math.sin(Tn.a)*p),s=Le(0,0,0),a=1}else if(Ot.cam==="top")[i,s,r,o]=Zp(1),o-=.9;else if(Ot.cam==="ball"){let p=_t.balls.get(0).position;[i,s]=l({x:p.x,z:p.z},h.shot.ang,.12,.62),a=1-Math.exp(-t*5)}else if(Ot.cam==="pocket"){let p=h.potted[0]?h.potted[0].p:5,x=[-1,-1,0,0,1,1][p],g=p%2?1:-1;i=Le(x*(1.12+.4),.42,g*(.56+(x?.32:.6))),s=Le(x*.35,-.05,-g*.05)}else Ot.cam==="side"?[i,s]=Ql(-Math.PI/2,.5,190):[i,s]=Ql(WM(h.shot.ang),.62,190);(Ot.jump||!Ot.seen)&&(a=1,Ot.jump=0,Ot.seen=1)}else if(xn&&vt!=="over")[i,s,r,o]=Zp(),o-=.9;else if(vt==="over"){let h=n/6e3;i=Le(Math.cos(h)*2.1,1.1,Math.sin(h)*1.7),s=Le(0,e?-.6:0,0),de(),a=1-Math.exp(-t*2)}else vt==="run"||ao()?([i,s]=XM(e?158:96),a=1-Math.exp(-t*(Nt.on?15:3.4))):bi==="full"?[i,s]=Ql(mt.ang,.8,e?150:26):(Ju+=(ac()+.2-Ju)*(1-Math.exp(-t*6)),[i,s]=l(Ve(),mt.ang,gs,0,Ju),e||(s.y+=.09),te==="spin"&&e&&(s.y-=.32));let c=_t.cam.position.distanceToSquared(i)+(vt==="menu"?1:0);_t.view(i,s,r,of?1:a),o=YM(),_t.cam.near=o,_t.cam.updateProjectionMatrix();{let h=_t.cam.position,u=0;for(let p of[-1.12,1.12])for(let x of[-.56,.56])u=Math.max(u,Math.hypot(h.x-p,h.y,h.z-x));let f=o>.5;if(te==="wear")_t.focus(2.6,3);else if(vt==="replay"&&Ot.cam==="ball"){let p=_t.balls.get(0).position;_t.focus(h.distanceTo(p)+.45,1.4)}else _t.focus(f?9:u+.05,2.2)}c>1e-6&&de(),of=!1}var $l=new Map;function JM(){let n=q&&vt!=="replay"&&vt!=="over"&&!["end","pause","spin"].includes(te),t=n?_t.tags():[];for(let[e,i]of $l)t.some(s=>s.id===e)||(i.remove(),$l.delete(e));for(let e of t){let i=$l.get(e.id);i||(i=document.createElement("span"),i.className="tag",en("tags").append(i),$l.set(e.id,i)),i.textContent!==e.n&&(i.textContent=e.n),i.style.transform=`translate(${(e.x*innerWidth).toFixed(1)}px,${(e.y*ci).toFixed(1)}px) translate(-50%,-100%)`}}var Jp="",Ku=null,KM=(n,t,e)=>{let i=ec(mt.p>.03?mt.p:.42),s=[mt.ang,mt.a,mt.b,mt.el,i,n.x,n.z,t.x,t.z,...af(t).flatMap(u=>[u.x,u.z])].join();if(s===Jp)return Ku;Jp=s;let r=$s([ni(0,n.x,n.z),ni(t.id,t.x,t.z),...af(t)],{s:qs(mt.ang,i,mt.a,mt.b,ac())},q.S.cfg.pocket,{max:e.d/i*1.6+.5});if(r.first===null)return Ku=null;let a=Math.min(r.frames.length-1,Math.round((r.firstT+.32)*60)),o=r.frames[a],l=o[0]-e.x,c=o[2]-e.z,h=Math.hypot(l,c);return Ku={a:Math.atan2(c,l),d:o[7]?0:Math.min(.24,h),o:r.dir,far:r.dir===null?9:Ys(q.S.b.filter(u=>u.id!==t.id),t.x,t.z,r.dir).d}},Jr=null,Za=0,jM=n=>{if(Jr!==null){let r=Math.atan2(Math.sin(Jr-li),Math.cos(Jr-li));if(Math.abs(r)<.004)if(li=Jr,Jr=null,q?.mode==="net")for(let a of oc.keys())df(a);else q&&ef();else li+=Math.sign(r)*Math.min(Math.abs(r)*3.2+.05,2.4)*n;de();return}if(!(q&&!De()&&!xn&&!no&&te!=="pause"&&(vt==="think"&&vs||vt==="aim"))){Za=0;return}let e=_t.men.get(tf(ic()))?.st;if(!e)return;let{x:i,z:s}=e;if(Nt.on){let r=_t.men.get(tf(ic()));if(!r)return;let a=Nt.x-r.x,o=Nt.z-r.z;if(Math.hypot(a,o)<.85){let l=Nt.x*r.z-Nt.z*r.x;fo((l>0?-1:1)*Math.min(n,.05)*.8),de()}return}Za=i*Math.cos(li)+s*Math.sin(li)<(innerWidth<innerHeight?-.1:-.06)?Za+n:0,Za>.35&&(Za=0,Jr=Math.atan2(Math.sin(li+Math.PI),Math.cos(li+Math.PI)))},Kp=0,Ja=0,jp=0,Qp=0,ju=.016,_m=0;for(let n of["pointerdown","keydown","resize"])addEventListener(n,()=>{_m=performance.now()},!0);function ym(n){requestAnimationFrame(ym);let t=Math.min(.1,(n-Kp)/1e3||.016);if(Kp=n,mm(),vt==="run"){let e=Jt.t;Jt.t+=t*(Jt.fast?2.5:1),de();let i=Jt.c,s=Me.shot;if(Jt.t<0){let r=1-Jt.t/Jt.t0;_t.cue(1,i,s.ang,Jt.pull*(1-r*r),s.a,s.b,s.el)}else{e<0&&_i("cue",Me.shot.v);{let r=Jt.t,a=Math.min(Jt.go,.008+s.v*.014),o=ve((r-.1)/.45,0,1);_t.cue(r<.55,i,s.ang,r<.1?-a*Math.sin(r/.1*Math.PI/2):-a+(a+.3)*o*o,s.a,s.b,s.el+.12*o*o)}for(_t.frame(Me,Jt.t);Jt.e<Me.ev.length&&Me.ev[Jt.e].t<=Jt.t;){let r=Me.ev[Jt.e++];_i(r.k,r.v),r.k==="pot"&&navigator.vibrate?.(18)}Jt.t>=Jt.end+.25&&!Jt.done&&(Jt.done=1,im())}}else if(vt==="replay"){let e=(Me.frames.length-1)/60,i=Ot.t;if(Ot.on){for(Ot.t+=t*Ot.spd,de(),(i<0&&Ot.t>=0||i===0)&&_i("cue",Me.shot.v);Ot.e<Me.ev.length&&Me.ev[Ot.e].t<=Ot.t;){let r=Me.ev[Ot.e++];_i(r.k,r.v)}Ot.t>=e+(Oe&&!Oe.file?.5:0)&&(Ot.t=e,Ot.on=!1,Oe&&!Oe.file?rm():um());let s=en("scrub");s&&(s.value=1e3*ve(Ot.t/e,0,1))}_t.frame(Me,Math.max(0,Ot.t)),_t.cue(0)}else if(q&&["aim","place","think"].includes(vt)&&n-to<700){let e=Ve();if(vt!=="place")if(De()?_n:no)_t.cue(0),_t.aim(null),_t.halo(De()?e:null);else{let s=Ys(q.S.b,e.x,e.z,mt.ang),r=s.id!=null&&q.S.b.find(a=>a.id===s.id);_t.aim(vt==="think"?null:e,mt.ang,s,r,De()?q.S.cfg.aim:"short",r&&De()&&q.S.cfg.aim!=="none"?KM(e,r,s):null,r?Ys(q.S.b.filter(a=>a!==r),r.x,r.z,Math.atan2(r.z-s.z,r.x-s.x)).d:9),_t.ringColor(q.mode==="free"||!r||ps(q.S,s.id)),_t.cue(1,e,mt.ang,.012+mt.p*.3,mt.a,mt.b,ac()),_t.halo(null)}else _t.cue(0),_t.aim(null),_t.halo(tn?Ui?.o:e,tn||Ji(q.S,e.x,e.z))}{let e=q&&vt!=="menu"&&vt!=="over"&&!De()&&!no&&(vt==="think"&&vs||vt==="aim"||vt==="run"&&!Jt.mine&&Jt.t<.8),i=e?ic():-1;vt!=="think"&&vt!=="run"&&(vs=null),_t.shooter(e?tf(i):null,e?{c:vt==="run"?Jt.c:Ve(),ang:vt==="run"?Me.shot.ang:vs?vs.ang:mt.ang}:null)}if(jM(t),_t.calls(vt==="aim"&&Ms()||vt==="run"&&Me.shot.k!=null||vt==="think"&&mt.k!=null,vt==="run"?Me.shot.k:mt.k,n),vt==="aim"&&Ms()&&mt.k==null&&de(),ta&&q&&(vt==="aim"||vt==="place"||vt==="replay")){let e=ta-Date.now(),i=en("clk"),s=Math.ceil(e/1e3);i&&(i.style.transform=`scaleX(${ve(e/1e3/q.S.cfg.clock,0,1)})`,i.classList.toggle("low",e<8e3)),s!==jp&&s<=5&&s>0&&(jp=s,_i("tick")),e<=(kt&&!De()?-1500:0)&&!(q.mode==="net"&&!kt)&&(ta=0,vt==="replay"&&uo(!0),Cn=null,PM())}$a+=(io-$a)*(1-Math.exp(-t*8)),Math.abs($a)>.01&&Nt.on?(fo($a*.95*t),de()):io||($a=0),vt!=="menu"&&OM(n),_t.people(t,n-to<700,vt==="run")&&de(),ZM(n,t),JM(),!((vt==="menu"||vt==="over")&&(n-Qp<30||n-_m>6e4))&&(Qp=n,(n-to<700||Oe&&!Oe.file)&&(_t.render(n/1e3),Ja=t>.022&&vt!=="menu"&&vt!=="over"?Ja+1:Math.max(0,Ja-1),ju+=(t-ju)*.05,Ja>40&&(Ja=0,_t.slower(ju>.042)&&de())))}var Mm=()=>{let n=navigator.standalone&&innerWidth<innerHeight?screen.height-innerHeight:0;ci=innerHeight+(n>0&&n<100?n:0),bs.style.height=ci+"px",document.documentElement.style.height=document.body.style.height=ci>innerHeight?ci+"px":"",_t.size(innerWidth,ci),of=!0,de()};addEventListener("resize",Mm);document.addEventListener("visibilitychange",()=>{de(),document.hidden||tr()});document.addEventListener("touchstart",n=>{n.cancelable&&n.target.closest?.("#walk,#pow,#big,#cv")&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());var Ka=null;setInterval(()=>{q&&!document.hidden&&!Ka&&navigator.wakeLock&&(Ka=1,navigator.wakeLock.request("screen").then(n=>{Ka=n,n.addEventListener("release",()=>Ka=null)}).catch(()=>{setTimeout(()=>Ka=null,6e4)}))},5e3);_t.cue(0);_t.aim(null);_t.halo(null);bs.addEventListener("webglcontextlost",n=>{n.preventDefault(),tm();let t=Date.now();t-Ae.get("lost",0)>3e4?(Ae.set("lost",t),location.reload()):We("الجهاز ضغط على الرسم. افتح الصفحة من جديد.",1,9e3)});var Ss=n=>_t.setup(n).then(t=>{t&&(en("cv").className="rdy"),de()}).catch(()=>{We("ما كملت صور الطاولة. نحاول مرة ثانية…",0,4e3),setTimeout(()=>Ss(q?q.S.cfg:ln),4e3)});Mm();hm();Ss(ln);wn(qa?"room":"menu");requestAnimationFrame(ym);["localhost","127.0.0.1"].includes(location.hostname)&&(window.T={get M(){return q},get ph(){return vt},get aim(){return mt},get rep(){return Me},get H(){return kt},get rec(){return Oe},get run(){return Jt},shoot:ho,think:Xu,A:so,G:_t,canPlace:Ji,apply:sm,turn:zi,set M_(n){n(q)}});
