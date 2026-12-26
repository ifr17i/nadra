{let n=r=>r&&r.nodeType===3?r.parentElement:r,t=r=>!!n(r)?.closest?.("input,textarea"),e=r=>!!n(r)?.closest?.("a,button,label,select,summary,[role=button],[onclick]"),i=document.createElement("style");i.textContent="*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}",document.head.append(i);for(let r of["selectstart","contextmenu","dragstart"])document.addEventListener(r,a=>{t(a.target)||a.preventDefault()},!0);document.addEventListener("selectionchange",()=>{let r=getSelection();r&&!r.isCollapsed&&!t(document.activeElement)&&!t(r.anchorNode)&&r.removeAllRanges()});let s=0;document.addEventListener("touchend",r=>{let a=r.timeStamp-s;s=r.timeStamp,a<400&&r.cancelable&&!t(r.target)&&!e(r.target)&&getComputedStyle(n(r.target)).cursor!=="pointer"&&r.preventDefault()},{passive:!1})}var ym=0,df=1,Mm=2;var Ed=1,bm=2,bi=3,Yi=0,vn=1,tn=2,$i=0,ur=1,No=2,pf=3,mf=4,Sm=5,xs=100,wm=101,Tm=102,Em=103,Am=104,Rm=200,Cm=201,Im=202,Pm=203,Dc=204,Uc=205,Lm=206,Dm=207,Um=208,Nm=209,zm=210,Fm=211,Om=212,Bm=213,km=214,Nc=0,zc=1,Fc=2,mr=3,Oc=4,Bc=5,kc=6,Vc=7,Ad=0,Vm=1,Hm=2,li=0,Gm=1,Wm=2,Xm=3,$m=4,qm=5,Ym=6,Zm=7;var Rd=300,gr=301,xr=302,oa=303,Hc=304,hl=306,Cn=1e3,_s=1001,Gc=1002,Rn=1003,Jm=1004;var ja=1005;var xn=1006,Jl=1007;var ys=1008;var Ei=1009,Cd=1010,Id=1011,la=1012,ru=1013,Ai=1014,On=1015,Cs=1016,au=1017,ou=1018,vr=1020,Pd=35902,Ld=1021,Dd=1022,An=1023,Ud=1024,Nd=1025,fr=1026,_r=1027,lu=1028,cu=1029,zd=1030,hu=1031;var uu=1033,Io=33776,Po=33777,Lo=33778,Do=33779,Wc=35840,Xc=35841,$c=35842,qc=35843,Yc=36196,Zc=37492,Jc=37496,Kc=37808,jc=37809,Qc=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,ah=37817,oh=37818,lh=37819,ch=37820,hh=37821,Uo=36492,uh=36494,fh=36495,Fd=36283,dh=36284,ph=36285,mh=36286;var zo=2300,gh=2301,Kl=2302,gf=2400,xf=2401,vf=2402;var Km=3200,jm=3201;var Od=0,Qm=1,ai="",je="srgb",hi="srgb-linear",ul="linear",Se="srgb";var Ws=7680;var _f=519,t0=512,e0=513,n0=514,Bd=515,i0=516,s0=517,r0=518,a0=519,xh=35044;var yf="300 es",Si=2e3,Fo=2001,Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jl=Math.PI/180,vh=180/Math.PI;function wi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function Qe(n,t,e){return Math.max(t,Math.min(e,n))}function o0(n,t){return(n%t+t)%t}function Ql(n,t,e){return(1-e)*n+e*t}function oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],x=s[0],m=s[3],d=s[6],y=s[1],b=s[4],S=s[7],L=s[2],E=s[5],I=s[8];return r[0]=a*x+o*y+l*L,r[3]=a*m+o*b+l*E,r[6]=a*d+o*S+l*I,r[1]=c*x+h*y+f*L,r[4]=c*m+h*b+f*E,r[7]=c*d+h*S+f*I,r[2]=p*x+u*y+g*L,r[5]=p*m+u*b+g*E,r[8]=p*d+u*S+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,g=e*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(tc.makeScale(t,e)),this}rotate(t){return this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tc=new te;function kd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l0(){let n=Oo("canvas");return n.style.display="block",n}var Mf={};function na(n){n in Mf||(Mf[n]=!0,console.warn(n))}function c0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function h0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function u0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ai?ul:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bf=[.64,.33,.3,.6,.15,.06],Sf=[.2126,.7152,.0722],wf=[.3127,.329],Tf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[hi]:{primaries:bf,whitePoint:wf,transfer:ul,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:Sf,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:bf,whitePoint:wf,transfer:Se,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:Sf,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});var Xs,_h=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xs===void 0&&(Xs=Oo("canvas")),Xs.width=t.width,Xs.height=t.height;let i=Xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,Bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_h.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d0=0,en=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_s,s=_s,r=xn,a=ys,o=An,l=Ei,c=n.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=wi(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cn:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cn:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Rd;en.DEFAULT_ANISOTROPY=1;var pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(u+1)/2,L=(d+1)/2,E=(h+p)/4,I=(f+x)/4,D=(g+m)/4;return b>S&&b>L?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=I/i):S>L?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=D/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=I/r,s=D/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(p-h)/y,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yh=class extends Zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Bo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends yh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ko=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mh=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==u||h!==g){let m=1-o,d=l*p+c*u+h*g+f*x,y=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let L=Math.sqrt(b),E=Math.atan2(L,d*y);m=Math.sin(m*E)/L,o=Math.sin(o*E)/L}let S=o*y;if(l=l*m+p*S,c=c*m+u*S,h=h*m+g*S,f=f*m+x*S,m===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*u-c*p,t[e+1]=l*g+h*p+c*f-o*u,t[e+2]=c*g+h*u+o*p-l*f,t[e+3]=h*g-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),p=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new N,Af=new In,Ri=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),to.subVectors(this.max,Xr),$s.subVectors(t.a,Xr),qs.subVectors(t.b,Xr),Ys.subVectors(t.c,Xr),Bi.subVectors(qs,$s),ki.subVectors(Ys,qs),hs.subVectors($s,Ys);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-hs.z,hs.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,hs.z,0,-hs.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-hs.y,hs.x,0];return!ic(e,$s,qs,Ys,to)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,$s,qs,Ys,to))?!1:(eo.crossVectors(Bi,ki),e=[eo.x,eo.y,eo.z],ic(e,$s,qs,Ys,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},xi=[new N,new N,new N,new N,new N,new N,new N,new N],Zn=new N,Qa=new Ri,$s=new N,qs=new N,Ys=new N,Bi=new N,ki=new N,hs=new N,Xr=new N,to=new N,eo=new N,us=new N;function ic(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var p0=new Ri,$r=new N,sc=new N,Bn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):p0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(sc)),this.expandByPoint($r.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new N,rc=new N,no=new N,Vi=new N,ac=new N,io=new N,oc=new N,ca=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rc.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=Vi.dot(this.direction),l=-Vi.dot(no),c=Vi.lengthSq(),h=Math.abs(1-a*a),f,p,u,g;if(h>0)if(f=a*l-o,p=a*o-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rc).addScaledVector(no,p),u}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,s,r){ac.subVectors(e,t),io.subVectors(i,t),oc.crossVectors(ac,io);let a=this.direction.dot(oc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,t);let l=o*this.direction.dot(io.crossVectors(Vi,io));if(l<0)return null;let c=o*this.direction.dot(ac.cross(Vi));if(c<0||l+c>a)return null;let h=-o*Vi.dot(oc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,a,o,l,c,h,f,p,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,p,u,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,f,p,u,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),a=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p+x*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p-x*o,e[4]=-a*f,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-p*f,e[8]=g*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+x,e[5]=a*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=o*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m0,t,g0)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Hi.crossVectors(i,Tn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Hi.crossVectors(i,Tn)),Hi.normalize(),so.crossVectors(Tn,Hi),s[0]=Hi.x,s[4]=so.x,s[8]=Tn.x,s[1]=Hi.y,s[5]=so.y,s[9]=Tn.y,s[2]=Hi.z,s[6]=so.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],x=i[6],m=i[10],d=i[14],y=i[3],b=i[7],S=i[11],L=i[15],E=s[0],I=s[4],D=s[8],w=s[12],M=s[1],R=s[5],q=s[9],B=s[13],Y=s[2],j=s[6],J=s[10],lt=s[14],K=s[3],vt=s[7],Rt=s[11],Lt=s[15];return r[0]=a*E+o*M+l*Y+c*K,r[4]=a*I+o*R+l*j+c*vt,r[8]=a*D+o*q+l*J+c*Rt,r[12]=a*w+o*B+l*lt+c*Lt,r[1]=h*E+f*M+p*Y+u*K,r[5]=h*I+f*R+p*j+u*vt,r[9]=h*D+f*q+p*J+u*Rt,r[13]=h*w+f*B+p*lt+u*Lt,r[2]=g*E+x*M+m*Y+d*K,r[6]=g*I+x*R+m*j+d*vt,r[10]=g*D+x*q+m*J+d*Rt,r[14]=g*w+x*B+m*lt+d*Lt,r[3]=y*E+b*M+S*Y+L*K,r[7]=y*I+b*R+S*j+L*vt,r[11]=y*D+b*q+S*J+L*Rt,r[15]=y*w+b*B+S*lt+L*Lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*o*p+i*c*p+s*o*u-i*l*u)+x*(+e*l*u-e*c*p+r*a*p-s*a*u+s*c*h-r*l*h)+m*(+e*c*f-e*o*u-r*a*f+i*a*u+r*o*h-i*c*h)+d*(-s*o*h-e*l*f+e*o*p+s*a*f-i*a*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],d=t[15],y=f*m*c-x*p*c+x*l*u-o*m*u-f*l*d+o*p*d,b=g*p*c-h*m*c-g*l*u+a*m*u+h*l*d-a*p*d,S=h*x*c-g*f*c+g*o*u-a*x*u-h*o*d+a*f*d,L=g*f*l-h*x*l-g*o*p+a*x*p+h*o*m-a*f*m,E=e*y+i*b+s*S+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=y*I,t[1]=(x*p*r-f*m*r-x*s*u+i*m*u+f*s*d-i*p*d)*I,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*I,t[3]=(f*l*r-o*p*r-f*s*c+i*p*c+o*s*u-i*l*u)*I,t[4]=b*I,t[5]=(h*m*r-g*p*r+g*s*u-e*m*u-h*s*d+e*p*d)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*I,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*u+e*l*u)*I,t[8]=S*I,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*d-e*f*d)*I,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*d+e*o*d)*I,t[11]=(h*o*r-a*f*r-h*i*c+e*f*c+a*i*u-e*o*u)*I,t[12]=L*I,t[13]=(h*x*s-g*f*s+g*i*p-e*x*p-h*i*m+e*f*m)*I,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*I,t[15]=(a*f*s-h*o*s+h*i*l-e*f*l-a*i*p+e*o*p)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,g=r*f,x=a*h,m=a*f,d=o*f,y=l*c,b=l*h,S=l*f,L=i.x,E=i.y,I=i.z;return s[0]=(1-(x+d))*L,s[1]=(u+S)*L,s[2]=(g-b)*L,s[3]=0,s[4]=(u-S)*E,s[5]=(1-(p+d))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+b)*I,s[9]=(m-y)*I,s[10]=(1-(p+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),o=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,h=1/a,f=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Si){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),u,g;if(o===Si)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Fo)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Si){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(a-r),p=(e+t)*c,u=(i+s)*h,g,x;if(o===Si)g=(a+r)*f,x=-2*f;else if(o===Fo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Zs=new N,Jn=new ge,m0=new N(0,0,0),g0=new N(1,1,1),Hi=new N,so=new N,Tn=new N,Rf=new ge,Cf=new In,Pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x0=0,If=new N,Js=new In,_i=new ge,ro=new N,qr=new N,v0=new N,_0=new In,Pf=new N(1,0,0),Lf=new N(0,1,0),Df=new N(0,0,1),Uf={type:"added"},y0={type:"removed"},Ks={type:"childadded",child:null},lc={type:"childremoved",child:null},_n=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Pn,i=new In,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new te}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Df,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ro.copy(t):ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(qr,ro,this.up):_i.lookAt(ro,qr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(_i),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y0),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,v0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new N(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new N,yi=new N,cc=new N,Mi=new N,js=new N,Qs=new N,Nf=new N,hc=new N,uc=new N,fc=new N,dc=new pe,pc=new pe,mc=new pe,Xi=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),yi.subVectors(i,e),cc.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(yi),l=Kn.dot(cc),c=yi.dot(yi),h=yi.dot(cc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,i),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),yi.subVectors(t,e),Kn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Kn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,i),Qs.subVectors(r,i),hc.subVectors(t,i);let l=js.dot(hc),c=Qs.dot(hc);if(l<=0&&c<=0)return e.copy(i);uc.subVectors(t,s);let h=js.dot(uc),f=Qs.dot(uc);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(js,a);fc.subVectors(t,r);let u=js.dot(fc),g=Qs.dot(fc);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Qs,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Nf.subVectors(r,s),o=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Nf,o);let d=1/(m+x+p);return a=x*d,o=p*d,e.copy(i).addScaledVector(js,a).addScaledVector(Qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ao={h:0,s:0,l:0};function gc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=o0(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gc(a,r,t+1/3),this.g=gc(a,r,t),this.b=gc(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Vd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return de.fromWorkingColorSpace(on.copy(this),t),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=je){de.fromWorkingColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(ao);let i=Ql(Gi.h,ao.h,e),s=Ql(Gi.s,ao.s,e),r=Ql(Gi.l,ao.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new qt;qt.NAMES=Vd;var M0=0,Ci=class extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=wi(),this.name="",this.blending=ur,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Uc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Uc&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_f&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ln=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new N,oo=new dt,Ne=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xh,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}};var Vo=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ho=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},b0=0,Fn=new ge,xc=new _n,tr=new N,En=new Ri,Yr=new Ri,Ke=new N,Le=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?Ho:Vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(En.min,Yr.min),En.expandByPoint(Ke),Ke.addVectors(En.max,Yr.max),En.expandByPoint(Ke)):(En.expandByPoint(Yr.min),En.expandByPoint(Yr.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(t,c),Ke.add(tr)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new N,l[D]=new N;let c=new N,h=new N,f=new N,p=new dt,u=new dt,g=new dt,x=new N,m=new N;function d(D,w,M){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),p.fromBufferAttribute(r,D),u.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let R=1/(u.x*g.y-g.x*u.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(R),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(x),o[w].add(x),o[M].add(x),l[D].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,w=y.length;D<w;++D){let M=y[D],R=M.start,q=M.count;for(let B=R,Y=R+q;B<Y;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new N,S=new N,L=new N,E=new N;function I(D){L.fromBufferAttribute(s,D),E.copy(L);let w=o[D];b.copy(w),b.sub(L.multiplyScalar(L.dot(w))).normalize(),S.crossVectors(E,w);let R=S.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,R)}for(let D=0,w=y.length;D<w;++D){let M=y[D],R=M.start,q=M.count;for(let B=R,Y=R+q;B<Y;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new Ne(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zf=new ge,fs=new ca,lo=new Bn,Ff=new N,co=new N,ho=new N,uo=new N,vc=new N,fo=new N,Of=new N,po=new N,Qt=class extends _n{constructor(t=new Le,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(vc.fromBufferAttribute(f,t),a?fo.addScaledVector(vc,h):fo.addScaledVector(vc.sub(e),h))}e.add(fo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(lo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(lo,Ff)===null||fs.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(zf.copy(r).invert(),fs.copy(t.ray).applyMatrix4(zf),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let S=y,L=b;S<L;S+=3){let E=o.getX(S),I=o.getX(S+1),D=o.getX(S+2);s=mo(this,d,t,i,c,h,f,E,I,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let y=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=mo(this,a,t,i,c,h,f,y,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let S=y,L=b;S<L;S+=3){let E=S,I=S+1,D=S+2;s=mo(this,d,t,i,c,h,f,E,I,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let y=m,b=m+1,S=m+2;s=mo(this,a,t,i,c,h,f,y,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function S0(n,t,e,i,s,r,a,o){let l;if(t.side===vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;po.copy(o),po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,co),n.getVertexPosition(l,ho),n.getVertexPosition(c,uo);let h=S0(n,t,e,i,co,ho,uo,Of);if(h){let f=new N;Xi.getBarycoord(Of,co,ho,uo,f),s&&(h.uv=Xi.getInterpolatedAttribute(s,o,l,c,f,new dt)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,o,l,c,f,new dt)),a&&(h.normal=Xi.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new N,materialIndex:0};Xi.getNormal(co,ho,uo,p.normal),h.face=p,h.barycoord=f}return h}var Ji=class n extends Le{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(f,2));function g(x,m,d,y,b,S,L,E,I,D,w){let M=S/I,R=L/D,q=S/2,B=L/2,Y=E/2,j=I+1,J=D+1,lt=0,K=0,vt=new N;for(let Rt=0;Rt<J;Rt++){let Lt=Rt*R-B;for(let Zt=0;Zt<j;Zt++){let ue=Zt*M-q;vt[x]=ue*y,vt[m]=Lt*b,vt[d]=Y,c.push(vt.x,vt.y,vt.z),vt[x]=0,vt[m]=0,vt[d]=E>0?1:-1,h.push(vt.x,vt.y,vt.z),f.push(Zt/I),f.push(1-Rt/D),lt+=1}}for(let Rt=0;Rt<D;Rt++)for(let Lt=0;Lt<I;Lt++){let Zt=p+Lt+j*Rt,ue=p+Lt+j*(Rt+1),et=p+(Lt+1)+j*(Rt+1),pt=p+(Lt+1)+j*Rt;l.push(Zt,ue,pt),l.push(ue,et,pt),K+=6}o.addGroup(u,K,w),u+=K,p+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=yr(n[e]);for(let s in i)t[s]=i[s]}return t}function w0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var T0={clone:yr,merge:dn},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=w0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Go=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new N,Bf=new dt,kf=new dt,ln=class extends Go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vh*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,kf),e.subVectors(kf,Bf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},er=-90,nr=1,bh=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new ln(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new ln(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new ln(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new ln(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new ln(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wo=class extends en{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sh=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:$i});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===ys&&(e.minFilter=xn),new bh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},_c=new N,R0=new N,C0=new te,jn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_c.subVectors(i,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_c),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||C0.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Bn,go=new N,ua=class{constructor(t=new jn,e=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],u=s[8],g=s[9],x=s[10],m=s[11],d=s[12],y=s[13],b=s[14],S=s[15];if(i[0].setComponents(l-r,p-c,m-u,S-d).normalize(),i[1].setComponents(l+r,p+c,m+u,S+d).normalize(),i[2].setComponents(l+a,p+h,m+g,S+y).normalize(),i[3].setComponents(l-a,p-h,m-g,S-y).normalize(),i[4].setComponents(l-o,p-f,m-x,S-b).normalize(),e===Si)i[5].setComponents(l+o,p+f,m+x,S+b).normalize();else if(e===Fo)i[5].setComponents(o,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function I0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ci=class n extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,p=e/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*p-a;for(let b=0;b<c;b++){let S=b*f-r;g.push(S,-y,0),x.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let b=y+c*d,S=y+c*(d+1),L=y+1+c*(d+1),E=y+1+c*d;u.push(b,S,E),u.push(S,L,E)}this.setIndex(u),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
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
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,sv=`uniform float size;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:U0,alphatest_fragment:N0,alphatest_pars_fragment:z0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:B0,batching_vertex:k0,begin_vertex:V0,beginnormal_vertex:H0,bsdfs:G0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:j0,color_vertex:Q0,common:tg,cube_uv_reflection_fragment:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:Mg,lights_pars_begin:bg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Ig,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:zg,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:kg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Gg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:$g,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:rx,premultiplied_alpha_fragment:ax,project_vertex:ox,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:dx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:xx,skinning_vertex:vx,skinnormal_vertex:_x,specularmap_fragment:yx,specularmap_pars_fragment:Mx,tonemapping_fragment:bx,tonemapping_pars_fragment:Sx,transmission_fragment:wx,transmission_pars_fragment:Tx,uv_pars_fragment:Ex,uv_pars_vertex:Ax,uv_vertex:Rx,worldpos_vertex:Cx,background_vert:Ix,background_frag:Px,backgroundCube_vert:Lx,backgroundCube_frag:Dx,cube_vert:Ux,cube_frag:Nx,depth_vert:zx,depth_frag:Fx,distanceRGBA_vert:Ox,distanceRGBA_frag:Bx,equirect_vert:kx,equirect_frag:Vx,linedashed_vert:Hx,linedashed_frag:Gx,meshbasic_vert:Wx,meshbasic_frag:Xx,meshlambert_vert:$x,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:Zx,meshnormal_vert:Jx,meshnormal_frag:Kx,meshphong_vert:jx,meshphong_frag:Qx,meshphysical_vert:tv,meshphysical_frag:ev,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:sv,points_frag:rv,shadow_vert:av,shadow_frag:ov,sprite_vert:lv,sprite_frag:cv},Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ri={basic:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:dn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:dn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:dn([Et.points,Et.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:dn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:dn([Et.common,Et.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:dn([Et.sprite,Et.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:dn([Et.common,Et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:dn([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var xo={r:0,b:0,g:0},ps=new Pn,hv=new ge;function uv(n,t,e,i,s,r,a){let o=new qt(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function x(y){let b=!1,S=g(y);S===null?d(o,l):S&&S.isColor&&(d(S,1),b=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,b){let S=g(b);S&&(S.isCubeTexture||S.mapping===hl)?(h===void 0&&(h=new Qt(new Ji(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:yr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(b.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(ps)),h.material.toneMapped=de.getTransfer(S.colorSpace)!==Se,(f!==S||p!==S.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,p=S.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Qt(new ci(2,2),new Dn({name:"BackgroundMaterial",uniforms:yr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=de.getTransfer(S.colorSpace)!==Se,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,p=S.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,b){y.getRGB(xo,Hd(n)),i.buffers.color.setClear(xo.r,xo.g,xo.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:x,addToRenderList:m}}function fv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(M,R,q,B,Y){let j=!1,J=f(B,q,R);r!==J&&(r=J,c(r.object)),j=u(M,B,q,Y),j&&g(M,B,q,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(M,R,q,B),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,R,q){let B=q.wireframe===!0,Y=i[M.id];Y===void 0&&(Y={},i[M.id]=Y);let j=Y[R.id];j===void 0&&(j={},Y[R.id]=j);let J=j[B];return J===void 0&&(J=p(l()),j[B]=J),J}function p(M){let R=[],q=[],B=[];for(let Y=0;Y<e;Y++)R[Y]=0,q[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:q,attributeDivisors:B,object:M,attributes:{},index:null}}function u(M,R,q,B){let Y=r.attributes,j=R.attributes,J=0,lt=q.getAttributes();for(let K in lt)if(lt[K].location>=0){let Rt=Y[K],Lt=j[K];if(Lt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Lt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Lt=M.instanceColor)),Rt===void 0||Rt.attribute!==Lt||Lt&&Rt.data!==Lt.data)return!0;J++}return r.attributesNum!==J||r.index!==B}function g(M,R,q,B){let Y={},j=R.attributes,J=0,lt=q.getAttributes();for(let K in lt)if(lt[K].location>=0){let Rt=j[K];Rt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Rt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Rt=M.instanceColor));let Lt={};Lt.attribute=Rt,Rt&&Rt.data&&(Lt.data=Rt.data),Y[K]=Lt,J++}r.attributes=Y,r.attributesNum=J,r.index=B}function x(){let M=r.newAttributes;for(let R=0,q=M.length;R<q;R++)M[R]=0}function m(M){d(M,0)}function d(M,R){let q=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;q[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),Y[M]!==R&&(n.vertexAttribDivisor(M,R),Y[M]=R)}function y(){let M=r.newAttributes,R=r.enabledAttributes;for(let q=0,B=R.length;q<B;q++)R[q]!==M[q]&&(n.disableVertexAttribArray(q),R[q]=0)}function b(M,R,q,B,Y,j,J){J===!0?n.vertexAttribIPointer(M,R,q,Y,j):n.vertexAttribPointer(M,R,q,B,Y,j)}function S(M,R,q,B){x();let Y=B.attributes,j=q.getAttributes(),J=R.defaultAttributeValues;for(let lt in j){let K=j[lt];if(K.location>=0){let vt=Y[lt];if(vt===void 0&&(lt==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),lt==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor)),vt!==void 0){let Rt=vt.normalized,Lt=vt.itemSize,Zt=t.get(vt);if(Zt===void 0)continue;let ue=Zt.buffer,et=Zt.type,pt=Zt.bytesPerElement,Ct=et===n.INT||et===n.UNSIGNED_INT||vt.gpuType===ru;if(vt.isInterleavedBufferAttribute){let xt=vt.data,kt=xt.stride,Jt=vt.offset;if(xt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<K.locationSize;Yt++)d(K.location+Yt,xt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Yt=0;Yt<K.locationSize;Yt++)m(K.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Yt=0;Yt<K.locationSize;Yt++)b(K.location+Yt,Lt/K.locationSize,et,Rt,kt*pt,(Jt+Lt/K.locationSize*Yt)*pt,Ct)}else{if(vt.isInstancedBufferAttribute){for(let xt=0;xt<K.locationSize;xt++)d(K.location+xt,vt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let xt=0;xt<K.locationSize;xt++)m(K.location+xt);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let xt=0;xt<K.locationSize;xt++)b(K.location+xt,Lt/K.locationSize,et,Rt,Lt*pt,Lt/K.locationSize*xt*pt,Ct)}}else if(J!==void 0){let Rt=J[lt];if(Rt!==void 0)switch(Rt.length){case 2:n.vertexAttrib2fv(K.location,Rt);break;case 3:n.vertexAttrib3fv(K.location,Rt);break;case 4:n.vertexAttrib4fv(K.location,Rt);break;default:n.vertexAttrib1fv(K.location,Rt)}}}}y()}function L(){D();for(let M in i){let R=i[M];for(let q in R){let B=R[q];for(let Y in B)h(B[Y].object),delete B[Y];delete R[q]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let q in R){let B=R[q];for(let Y in B)h(B[Y].object),delete B[Y];delete R[q]}delete i[M.id]}function I(M){for(let R in i){let q=i[R];if(q[M.id]===void 0)continue;let B=q[M.id];for(let Y in B)h(B[Y].object),delete B[Y];delete q[M.id]}}function D(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function dv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==An&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let D=I===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ei&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==On&&!D)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:L,maxSamples:E}}function mv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new jn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,b=y*4,S=d.clippingState||null;l.value=S,S=h(g,p,b,u);for(let L=0;L!==b;++L)S[L]=e[L];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,S=u;b!==x;++b,S+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function gv(n){let t=new WeakMap;function e(a,o){return o===oa?a.mapping=gr:o===Hc&&(a.mapping=xr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===oa||o===Hc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Sh(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var fa=class extends Go{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cr=4,Vf=[.125,.215,.35,.446,.526,.582],vs=20,yc=new fa,Hf=new qt,Mc=null,bc=0,Sc=0,wc=!1,gs=(1+Math.sqrt(5))/2,ir=1/gs,Gf=[new N(-gs,ir,0),new N(gs,ir,0),new N(-ir,0,gs),new N(ir,0,gs),new N(0,gs,-ir),new N(0,gs,ir),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mc,bc,Sc),this._renderer.xr.enabled=wc,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Sc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Cs,format:An,colorSpace:hi,depthBuffer:!1},s=Wf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(r)),this._blurMaterial=vv(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,yc)}_sceneToCubeUV(t,e,i,s){let o=new ln(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Hf),h.toneMapping=li,h.autoClear=!1;let u=new Ln({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new Qt(new Ji,u),x=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,x=!0):(u.color.copy(Hf),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let b=this._cubeSize;vo(s,y*b,d>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===gr||t.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;vo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,yc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gf[(s-r-1)%Gf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Qt(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let d=[],y=0;for(let I=0;I<vs;++I){let D=I/x,w=Math.exp(-D*D/2);d.push(w),I===0?y+=w:I<m&&(y+=2*w)}for(let I=0;I<d.length;I++)d[I]=d[I]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-i;let S=this._sizeLods[s],L=3*S*(s>b-cr?s-b+cr:0),E=4*(this._cubeSize-S);vo(e,L,E,3*S,2*S),l.setRenderTarget(e),l.render(f,yc)}};function xv(n){let t=[],e=[],i=[],s=n,r=n-cr+1+Vf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-cr?l=Vf[a-n+cr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*u),b=new Float32Array(m*g*u),S=new Float32Array(d*g*u);for(let E=0;E<u;E++){let I=E%3*2/3-1,D=E>2?0:-1,w=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];y.set(w,x*g*E),b.set(p,m*g*E);let M=[E,E,E,E,E,E];S.set(M,d*g*E)}let L=new Le;L.setAttribute("position",new Ne(y,x)),L.setAttribute("uv",new Ne(b,m)),L.setAttribute("faceIndex",new Ne(S,d)),t.push(L),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wf(n,t,e){let i=new Qn(n,t,e);return i.texture.mapping=hl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function vv(n,t,e){let i=new Float32Array(vs),s=new N(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Xf(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function $f(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function fu(){return`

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
	`}function _v(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===oa||l===Hc,h=l===gr||l===xr;if(c||h){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Mr(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Mr(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function yv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&na("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mv(n,t,e,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)t.update(p[g],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let x=u[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let b=0,S=y.length;b<S;b+=3){let L=y[b+0],E=y[b+1],I=y[b+2];p.push(L,E,E,I,I,L)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,S=y.length/3-1;b<S;b+=3){let L=b+0,E=b+1,I=b+2;p.push(L,E,E,I,I,L)}}else return;let m=new(kd(p)?Ho:Vo)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function bv(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*a),e.update(u,i,1)}function c(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,p*a,g),e.update(u,i,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];e.update(m,i,1)}function f(p,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=u[y]*x[y];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Sv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wv(n,t,e){let i=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;u===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*L*4*f),I=new ko(E,S,L,f);I.type=On,I.needsUpdate=!0;let D=b*4;for(let M=0;M<f;M++){let R=m[M],q=d[M],B=y[M],Y=S*L*4*M;for(let j=0;j<R.count;j++){let J=j*D;u===!0&&(s.fromBufferAttribute(R,j),E[Y+J+0]=s.x,E[Y+J+1]=s.y,E[Y+J+2]=s.z,E[Y+J+3]=0),g===!0&&(s.fromBufferAttribute(q,j),E[Y+J+4]=s.x,E[Y+J+5]=s.y,E[Y+J+6]=s.z,E[Y+J+7]=0),x===!0&&(s.fromBufferAttribute(B,j),E[Y+J+8]=s.x,E[Y+J+9]=s.y,E[Y+J+10]=s.z,E[Y+J+11]=B.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new dt(S,L)},i.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Tv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var br=class extends en{constructor(t,e,i,s,r,a,o,l,c,h=fr){if(h!==fr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===fr&&(i=Ai),i===void 0&&h===_r&&(i=vr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wd=new en,qf=new br(1,1),Xd=new ko,$d=new Mh,qd=new Wo,Yf=[],Zf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),jf=new Float32Array(4);function Er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fl(n,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;jf.set(i),n.uniformMatrix2fv(this.addr,!1,jf),Ye(e,i)}}function Pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Kf.set(i),n.uniformMatrix3fv(this.addr,!1,Kf),Ye(e,i)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),Ye(e,i)}}function Dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Fv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qf.compareFunction=Bd,r=qf):r=Wd,e.setTexture2D(t||r,s)}function Hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$d,s)}function Gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||qd,s)}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xd,s)}function Xv(n){switch(n){case 5126:return Ev;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return zv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Wv}}function $v(n,t){n.uniform1fv(this.addr,t)}function qv(n,t){let e=Er(t,this.size,2);n.uniform2fv(this.addr,e)}function Yv(n,t){let e=Er(t,this.size,3);n.uniform3fv(this.addr,e)}function Zv(n,t){let e=Er(t,this.size,4);n.uniform4fv(this.addr,e)}function Jv(n,t){let e=Er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Kv(n,t){let e=Er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jv(n,t){let e=Er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qv(n,t){n.uniform1iv(this.addr,t)}function t_(n,t){n.uniform2iv(this.addr,t)}function e_(n,t){n.uniform3iv(this.addr,t)}function n_(n,t){n.uniform4iv(this.addr,t)}function i_(n,t){n.uniform1uiv(this.addr,t)}function s_(n,t){n.uniform2uiv(this.addr,t)}function r_(n,t){n.uniform3uiv(this.addr,t)}function a_(n,t){n.uniform4uiv(this.addr,t)}function o_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Wd,r[a])}function l_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$d,r[a])}function c_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qd,r[a])}function h_(n,t,e){let i=this.cache,s=t.length,r=fl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xd,r[a])}function u_(n){switch(n){case 5126:return $v;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return Jv;case 35675:return Kv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}var wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xv(e.type)}},Th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u_(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Qf(n,t){n.seq.push(t),n.map[t.id]=t}function f_(n,t,e){let i=n.name,s=i.length;for(Tc.lastIndex=0;;){let r=Tc.exec(i),a=Tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qf(e,c===void 0?new wh(o,n,t):new Th(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Eh(o),Qf(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);f_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function td(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var d_=37297,p_=0;function m_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ed=new te;function g_(n){de._getMatrix(ed,de.workingColorSpace,n);let t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case ul:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m_(n.getShaderSource(t),a)}else return s}function x_(n,t){let e=g_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v_(n,t){let e;switch(t){case Gm:e="Linear";break;case Wm:e="Reinhard";break;case Xm:e="Cineon";break;case $m:e="ACESFilmic";break;case Ym:e="AgX";break;case Zm:e="Neutral";break;case qm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new N;function __(){de.getLuminanceCoefficients(_o);let n=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function M_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ia(n){return n!==""}function id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(S_,T_)}var w_=new Map;function T_(n,t){let e=ie[t];if(e===void 0){let i=w_.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ah(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(E_,A_)}function A_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function R_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ed?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function C_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gr:case xr:t="ENVMAP_TYPE_CUBE";break;case hl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xr&&(t="ENVMAP_MODE_REFRACTION"),t}function P_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ad:t="ENVMAP_BLENDING_MULTIPLY";break;case Vm:t="ENVMAP_BLENDING_MIX";break;case Hm:t="ENVMAP_BLENDING_ADD";break}return t}function L_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function D_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R_(e),c=C_(e),h=I_(e),f=P_(e),p=L_(e),u=y_(e),g=M_(r),x=s.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),d.length>0&&(d+=`
`)):(m=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),d=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ie.tonemapping_pars_fragment:"",e.toneMapping!==li?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=Ah(a),a=id(a,e),a=sd(a,e),o=Ah(o),o=id(o,e),o=sd(o,e),a=rd(a),o=rd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=y+m+a,S=y+d+o,L=td(s,s.VERTEX_SHADER,b),E=td(s,s.FRAGMENT_SHADER,S);s.attachShader(x,L),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(R){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(L).trim(),Y=s.getShaderInfoLog(E).trim(),j=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,L,E);else{let lt=nd(s,L,"vertex"),K=nd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+lt+`
`+K)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(B===""||Y==="")&&(J=!1);J&&(R.diagnostics={runnable:j,programLog:q,vertexShader:{log:B,prefix:m},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(L),s.deleteShader(E),D=new pr(s,x),w=b_(s,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,d_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=E,this}var U_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ch(t),e.set(t,i)),i}},Ch=class{constructor(t){this.id=U_++,this.code=t,this.usedTimes=0}};function N_(n,t,e,i,s,r,a){let o=new ha,l=new Rh,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,R,q,B){let Y=q.fog,j=B.geometry,J=w.isMeshStandardMaterial?q.environment:null,lt=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),K=lt&&lt.mapping===hl?lt.image.height:null,vt=g[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let Rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Lt=Rt!==void 0?Rt.length:0,Zt=0;j.morphAttributes.position!==void 0&&(Zt=1),j.morphAttributes.normal!==void 0&&(Zt=2),j.morphAttributes.color!==void 0&&(Zt=3);let ue,et,pt,Ct;if(vt){let fe=ri[vt];ue=fe.vertexShader,et=fe.fragmentShader}else ue=w.vertexShader,et=w.fragmentShader,l.update(w),pt=l.getVertexShaderID(w),Ct=l.getFragmentShaderID(w);let xt=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),Jt=B.isInstancedMesh===!0,Yt=B.isBatchedMesh===!0,ne=!!w.map,at=!!w.matcap,gt=!!lt,P=!!w.aoMap,Ft=!!w.lightMap,Q=!!w.bumpMap,It=!!w.normalMap,A=!!w.displacementMap,H=!!w.emissiveMap,k=!!w.metalnessMap,v=!!w.roughnessMap,_=w.anisotropy>0,z=w.clearcoat>0,W=w.dispersion>0,$=w.iridescence>0,X=w.sheen>0,ft=w.transmission>0,ct=_&&!!w.anisotropyMap,ht=z&&!!w.clearcoatMap,St=z&&!!w.clearcoatNormalMap,ot=z&&!!w.clearcoatRoughnessMap,bt=$&&!!w.iridescenceMap,Ut=$&&!!w.iridescenceThicknessMap,Vt=X&&!!w.sheenColorMap,Pt=X&&!!w.sheenRoughnessMap,jt=!!w.specularMap,$t=!!w.specularColorMap,ce=!!w.specularIntensityMap,F=ft&&!!w.transmissionMap,_t=ft&&!!w.thicknessMap,Z=!!w.gradientMap,st=!!w.alphaMap,yt=w.alphaTest>0,Tt=!!w.alphaHash,Kt=!!w.extensions,Ie=li;w.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let ze={shaderID:vt,shaderType:w.type,shaderName:w.name,vertexShader:ue,fragmentShader:et,defines:w.defines,customVertexShaderID:pt,customFragmentShaderID:Ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Yt,batchingColor:Yt&&B._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&B.instanceColor!==null,instancingMorph:Jt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:hi,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:at,envMap:gt,envMapMode:gt&&lt.mapping,envMapCubeUVHeight:K,aoMap:P,lightMap:Ft,bumpMap:Q,normalMap:It,displacementMap:p&&A,emissiveMap:H,normalMapObjectSpace:It&&w.normalMapType===Qm,normalMapTangentSpace:It&&w.normalMapType===Od,metalnessMap:k,roughnessMap:v,anisotropy:_,anisotropyMap:ct,clearcoat:z,clearcoatMap:ht,clearcoatNormalMap:St,clearcoatRoughnessMap:ot,dispersion:W,iridescence:$,iridescenceMap:bt,iridescenceThicknessMap:Ut,sheen:X,sheenColorMap:Vt,sheenRoughnessMap:Pt,specularMap:jt,specularColorMap:$t,specularIntensityMap:ce,transmission:ft,transmissionMap:F,thicknessMap:_t,gradientMap:Z,opaque:w.transparent===!1&&w.blending===ur&&w.alphaToCoverage===!1,alphaMap:st,alphaTest:yt,alphaHash:Tt,combine:w.combine,mapUv:ne&&x(w.map.channel),aoMapUv:P&&x(w.aoMap.channel),lightMapUv:Ft&&x(w.lightMap.channel),bumpMapUv:Q&&x(w.bumpMap.channel),normalMapUv:It&&x(w.normalMap.channel),displacementMapUv:A&&x(w.displacementMap.channel),emissiveMapUv:H&&x(w.emissiveMap.channel),metalnessMapUv:k&&x(w.metalnessMap.channel),roughnessMapUv:v&&x(w.roughnessMap.channel),anisotropyMapUv:ct&&x(w.anisotropyMap.channel),clearcoatMapUv:ht&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:St&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(w.sheenRoughnessMap.channel),specularMapUv:jt&&x(w.specularMap.channel),specularColorMapUv:$t&&x(w.specularColorMap.channel),specularIntensityMapUv:ce&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:_t&&x(w.thicknessMap.channel),alphaMapUv:st&&x(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(It||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(ne||st),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:kt,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&de.getTransfer(w.map.colorSpace)===Se,decodeVideoTextureEmissive:H&&w.emissiveMap.isVideoTexture===!0&&de.getTransfer(w.emissiveMap.colorSpace)===Se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===tn,flipSided:w.side===vn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Kt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&w.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(M,w),b(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function S(w){let M=g[w.type],R;if(M){let q=ri[M];R=T0.clone(q.uniforms)}else R=w.uniforms;return R}function L(w,M){let R;for(let q=0,B=h.length;q<B;q++){let Y=h[q];if(Y.cacheKey===M){R=Y,++R.usedTimes;break}}return R===void 0&&(R=new D_(n,M,w,r),h.push(R)),R}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function I(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:L,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:D}}function z_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function F_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function od(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ld(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,p,u,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function o(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):e.push(d)}function l(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||F_),i.length>1&&i.sort(p||od),s.length>1&&s.sort(p||od)}function h(){for(let f=t,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function O_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ld,n.set(i,[a])):s>=r.length?(a=new ld,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function B_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new qt};break;case"SpotLight":e={position:new N,direction:new N,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function k_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var V_=0;function H_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function G_(n){let t=new B_,e=k_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new ge,a=new ge;function o(c){let h=0,f=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,y=0,b=0,S=0,L=0,E=0,I=0;c.sort(H_);for(let w=0,M=c.length;w<M;w++){let R=c[w],q=R.color,B=R.intensity,Y=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=q.r*B,f+=q.g*B,p+=q.b*B;else if(R.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(R.sh.coefficients[J],B);I++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let lt=R.shadow,K=e.get(R);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,i.directionalShadow[u]=K,i.directionalShadowMap[u]=j,i.directionalShadowMatrix[u]=R.shadow.matrix,y++}i.directional[u]=J,u++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(q).multiplyScalar(B),J.distance=Y,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,i.spot[x]=J;let lt=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,lt.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=lt.matrix,R.castShadow){let K=e.get(R);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=j,S++}x++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(q).multiplyScalar(B),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=J,m++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let lt=R.shadow,K=e.get(R);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,K.shadowCameraNear=lt.camera.near,K.shadowCameraFar=lt.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=R.shadow.matrix,b++}i.point[g]=J,g++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(B),J.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[d]=J,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let D=i.hash;(D.directionalLength!==u||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==y||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==L||D.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+L-E,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,D.directionalLength=u,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=y,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=L,D.numLightProbes=I,i.version=V_++)}function l(c,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let b=c[d];if(b.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=i.spot[u];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function cd(n){let t=new G_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function W_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cd(n),t.set(s,[o])):r>=a.length?(o=new cd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ih=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ph=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`;function q_(n,t,e){let i=new ua,s=new dt,r=new dt,a=new pe,o=new Ih({depthPacking:jm}),l=new Ph,c={},h=e.maxTextureSize,f={[Yi]:vn,[vn]:Yi,[tn]:tn},p=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:X_,fragmentShader:$_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let d=this.type;this.render=function(E,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),q=n.state;q.setBlending($i),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let B=d!==bi&&this.type===bi,Y=d===bi&&this.type!==bi;for(let j=0,J=E.length;j<J;j++){let lt=E[j],K=lt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let vt=K.getFrameExtents();if(s.multiply(vt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,K.mapSize.y=r.y)),K.map===null||B===!0||Y===!0){let Lt=this.type!==bi?{minFilter:Rn,magFilter:Rn}:{};K.map!==null&&K.map.dispose(),K.map=new Qn(s.x,s.y,Lt),K.map.texture.name=lt.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let Rt=K.getViewportCount();for(let Lt=0;Lt<Rt;Lt++){let Zt=K.getViewport(Lt);a.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),q.viewport(a),K.updateMatrices(lt,Lt),i=K.getFrustum(),S(I,D,K.camera,lt,this.type)}K.isPointLightShadow!==!0&&this.type===bi&&y(K,D),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,R)};function y(E,I){let D=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qn(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,D,p,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,D,u,x,null)}function b(E,I,D,w){let M=null,R=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=D.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let q=M.uuid,B=I.uuid,Y=c[q];Y===void 0&&(Y={},c[q]=Y);let j=Y[B];j===void 0&&(j=M.clone(),Y[B]=j,I.addEventListener("dispose",L)),M=j}if(M.visible=I.visible,M.wireframe=I.wireframe,w===bi?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:f[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let q=n.properties.get(M);q.light=D}return M}function S(E,I,D,w,M){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===bi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let B=t.update(E),Y=E.material;if(Array.isArray(Y)){let j=B.groups;for(let J=0,lt=j.length;J<lt;J++){let K=j[J],vt=Y[K.materialIndex];if(vt&&vt.visible){let Rt=b(E,vt,w,M);E.onBeforeShadow(n,E,I,D,B,Rt,K),n.renderBufferDirect(D,null,B,Rt,E,K),E.onAfterShadow(n,E,I,D,B,Rt,K)}}}else if(Y.visible){let j=b(E,Y,w,M);E.onBeforeShadow(n,E,I,D,B,j,null),n.renderBufferDirect(D,null,B,j,E,null),E.onAfterShadow(n,E,I,D,B,j,null)}}let q=E.children;for(let B=0,Y=q.length;B<Y;B++)S(q[B],I,D,w,M)}function L(E){E.target.removeEventListener("dispose",L);for(let D in c){let w=c[D],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Y_={[Nc]:zc,[Fc]:kc,[Oc]:Vc,[mr]:Bc,[zc]:Nc,[kc]:Fc,[Vc]:Oc,[Bc]:mr};function Z_(n,t){function e(){let F=!1,_t=new pe,Z=null,st=new pe(0,0,0,0);return{setMask:function(yt){Z!==yt&&!F&&(n.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){F=yt},setClear:function(yt,Tt,Kt,Ie,ze){ze===!0&&(yt*=Ie,Tt*=Ie,Kt*=Ie),_t.set(yt,Tt,Kt,Ie),st.equals(_t)===!1&&(n.clearColor(yt,Tt,Kt,Ie),st.copy(_t))},reset:function(){F=!1,Z=null,st.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,Z=null,st=null,yt=null;return{setReversed:function(Tt){if(_t!==Tt){let Kt=t.get("EXT_clip_control");_t?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=yt;yt=null,this.setClear(Ie)}_t=Tt},getReversed:function(){return _t},setTest:function(Tt){Tt?xt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Tt){Z!==Tt&&!F&&(n.depthMask(Tt),Z=Tt)},setFunc:function(Tt){if(_t&&(Tt=Y_[Tt]),st!==Tt){switch(Tt){case Nc:n.depthFunc(n.NEVER);break;case zc:n.depthFunc(n.ALWAYS);break;case Fc:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Oc:n.depthFunc(n.EQUAL);break;case Bc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Vc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){yt!==Tt&&(_t&&(Tt=1-Tt),n.clearDepth(Tt),yt=Tt)},reset:function(){F=!1,Z=null,st=null,yt=null,_t=!1}}}function s(){let F=!1,_t=null,Z=null,st=null,yt=null,Tt=null,Kt=null,Ie=null,ze=null;return{setTest:function(fe){F||(fe?xt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(fe){_t!==fe&&!F&&(n.stencilMask(fe),_t=fe)},setFunc:function(fe,bn,un){(Z!==fe||st!==bn||yt!==un)&&(n.stencilFunc(fe,bn,un),Z=fe,st=bn,yt=un)},setOp:function(fe,bn,un){(Tt!==fe||Kt!==bn||Ie!==un)&&(n.stencilOp(fe,bn,un),Tt=fe,Kt=bn,Ie=un)},setLocked:function(fe){F=fe},setClear:function(fe){ze!==fe&&(n.clearStencil(fe),ze=fe)},reset:function(){F=!1,_t=null,Z=null,st=null,yt=null,Tt=null,Kt=null,Ie=null,ze=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,y=null,b=null,S=null,L=null,E=null,I=new qt(0,0,0),D=0,w=!1,M=null,R=null,q=null,B=null,Y=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,lt=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=lt>=1):K.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=lt>=2);let vt=null,Rt={},Lt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),ue=new pe().fromArray(Lt),et=new pe().fromArray(Zt);function pt(F,_t,Z,st){let yt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(F,Tt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<Z;Kt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(_t+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Tt}let Ct={};Ct[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(mr),Q(!1),It(df),xt(n.CULL_FACE),P($i);function xt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function kt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Jt(F,_t){return f[F]!==_t?(n.bindFramebuffer(F,_t),f[F]=_t,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_t),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function Yt(F,_t){let Z=u,st=!1;if(F){Z=p.get(_t),Z===void 0&&(Z=[],p.set(_t,Z));let yt=F.textures;if(Z.length!==yt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,Kt=yt.length;Tt<Kt;Tt++)Z[Tt]=n.COLOR_ATTACHMENT0+Tt;Z.length=yt.length,st=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,st=!0);st&&n.drawBuffers(Z)}function ne(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let at={[xs]:n.FUNC_ADD,[wm]:n.FUNC_SUBTRACT,[Tm]:n.FUNC_REVERSE_SUBTRACT};at[Em]=n.MIN,at[Am]=n.MAX;let gt={[Rm]:n.ZERO,[Cm]:n.ONE,[Im]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[zm]:n.SRC_ALPHA_SATURATE,[Um]:n.DST_COLOR,[Lm]:n.DST_ALPHA,[Pm]:n.ONE_MINUS_SRC_COLOR,[Uc]:n.ONE_MINUS_SRC_ALPHA,[Nm]:n.ONE_MINUS_DST_COLOR,[Dm]:n.ONE_MINUS_DST_ALPHA,[Fm]:n.CONSTANT_COLOR,[Om]:n.ONE_MINUS_CONSTANT_COLOR,[Bm]:n.CONSTANT_ALPHA,[km]:n.ONE_MINUS_CONSTANT_ALPHA};function P(F,_t,Z,st,yt,Tt,Kt,Ie,ze,fe){if(F===$i){x===!0&&(kt(n.BLEND),x=!1);return}if(x===!1&&(xt(n.BLEND),x=!0),F!==Sm){if(F!==m||fe!==w){if((d!==xs||S!==xs)&&(n.blendEquation(n.FUNC_ADD),d=xs,S=xs),fe)switch(F){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.ONE,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,b=null,L=null,E=null,I.set(0,0,0),D=0,m=F,w=fe}return}yt=yt||_t,Tt=Tt||Z,Kt=Kt||st,(_t!==d||yt!==S)&&(n.blendEquationSeparate(at[_t],at[yt]),d=_t,S=yt),(Z!==y||st!==b||Tt!==L||Kt!==E)&&(n.blendFuncSeparate(gt[Z],gt[st],gt[Tt],gt[Kt]),y=Z,b=st,L=Tt,E=Kt),(Ie.equals(I)===!1||ze!==D)&&(n.blendColor(Ie.r,Ie.g,Ie.b,ze),I.copy(Ie),D=ze),m=F,w=!1}function Ft(F,_t){F.side===tn?kt(n.CULL_FACE):xt(n.CULL_FACE);let Z=F.side===vn;_t&&(Z=!Z),Q(Z),F.blending===ur&&F.transparent===!1?P($i):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let st=F.stencilWrite;o.setTest(st),st&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),H(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function It(F){F!==ym?(xt(n.CULL_FACE),F!==R&&(F===df?n.cullFace(n.BACK):F===Mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),R=F}function A(F){F!==q&&(J&&n.lineWidth(F),q=F)}function H(F,_t,Z){F?(xt(n.POLYGON_OFFSET_FILL),(B!==_t||Y!==Z)&&(n.polygonOffset(_t,Z),B=_t,Y=Z)):kt(n.POLYGON_OFFSET_FILL)}function k(F){F?xt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function v(F){F===void 0&&(F=n.TEXTURE0+j-1),vt!==F&&(n.activeTexture(F),vt=F)}function _(F,_t,Z){Z===void 0&&(vt===null?Z=n.TEXTURE0+j-1:Z=vt);let st=Rt[Z];st===void 0&&(st={type:void 0,texture:void 0},Rt[Z]=st),(st.type!==F||st.texture!==_t)&&(vt!==Z&&(n.activeTexture(Z),vt=Z),n.bindTexture(F,_t||Ct[F]),st.type=F,st.texture=_t)}function z(){let F=Rt[vt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function W(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){ue.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ue.copy(F))}function Pt(F){et.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),et.copy(F))}function jt(F,_t){let Z=c.get(_t);Z===void 0&&(Z=new WeakMap,c.set(_t,Z));let st=Z.get(F);st===void 0&&(st=n.getUniformBlockIndex(_t,F.name),Z.set(F,st))}function $t(F,_t){let st=c.get(_t).get(F);l.get(_t)!==st&&(n.uniformBlockBinding(_t,st,F.__bindingPointIndex),l.set(_t,st))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},vt=null,Rt={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,y=null,b=null,S=null,L=null,E=null,I=new qt(0,0,0),D=0,w=!1,M=null,R=null,q=null,B=null,Y=null,ue.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:kt,bindFramebuffer:Jt,drawBuffers:Yt,useProgram:ne,setBlending:P,setMaterial:Ft,setFlipSided:Q,setCullFace:It,setLineWidth:A,setPolygonOffset:H,setScissorTest:k,activeTexture:v,bindTexture:_,unbindTexture:z,compressedTexImage2D:W,compressedTexImage3D:$,texImage2D:bt,texImage3D:Ut,updateUBOMapping:jt,uniformBlockBinding:$t,texStorage2D:St,texStorage3D:ot,texSubImage2D:X,texSubImage3D:ft,compressedTexSubImage2D:ct,compressedTexSubImage3D:ht,scissor:Vt,viewport:Pt,reset:ce}}function hd(n,t,e,i){let s=J_(i);switch(e){case Ld:return n*t;case Ud:return n*t;case Nd:return n*t*2;case lu:return n*t/s.components*s.byteLength;case cu:return n*t/s.components*s.byteLength;case zd:return n*t*2/s.components*s.byteLength;case hu:return n*t*2/s.components*s.byteLength;case Dd:return n*t*3/s.components*s.byteLength;case An:return n*t*4/s.components*s.byteLength;case uu:return n*t*4/s.components*s.byteLength;case Io:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:case qc:return Math.max(n,16)*Math.max(t,8)/4;case Wc:case $c:return Math.max(n,8)*Math.max(t,8)/2;case Yc:case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Uo:case uh:case fh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fd:case dh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ph:case mh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J_(n){switch(n){case Ei:case Cd:return{byteLength:1,components:1};case la:case Id:case Cs:return{byteLength:2,components:1};case au:case ou:return{byteLength:2,components:4};case Ai:case ru:case On:return{byteLength:4,components:1};case Pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function K_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,_){return u?new OffscreenCanvas(v,_):Oo("canvas")}function x(v,_,z){let W=1,$=k(v);if(($.width>z||$.height>z)&&(W=z/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let X=Math.floor(W*$.width),ft=Math.floor(W*$.height);f===void 0&&(f=g(X,ft));let ct=_?g(X,ft):f;return ct.width=X,ct.height=ft,ct.getContext("2d").drawImage(v,0,0,X,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+ft+")."),ct}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),v;return v}function m(v){return v.generateMipmaps}function d(v){n.generateMipmap(v)}function y(v){return v.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?n.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(v,_,z,W,$=!1){if(v!==null){if(n[v]!==void 0)return n[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let X=_;if(_===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8)),_===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),_===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8)),_===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),_===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),_===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),_===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),_===n.RGBA){let ft=$?ul:de.getTransfer(W);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=ft===Se?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function S(v,_){let z;return v?_===null||_===Ai||_===vr?z=n.DEPTH24_STENCIL8:_===On?z=n.DEPTH32F_STENCIL8:_===la&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ai||_===vr?z=n.DEPTH_COMPONENT24:_===On?z=n.DEPTH_COMPONENT32F:_===la&&(z=n.DEPTH_COMPONENT16),z}function L(v,_){return m(v)===!0||v.isFramebufferTexture&&v.minFilter!==Rn&&v.minFilter!==xn?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function E(v){let _=v.target;_.removeEventListener("dispose",E),D(_),_.isVideoTexture&&h.delete(_)}function I(v){let _=v.target;_.removeEventListener("dispose",I),M(_)}function D(v){let _=i.get(v);if(_.__webglInit===void 0)return;let z=v.source,W=p.get(z);if(W){let $=W[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(v),Object.keys(W).length===0&&p.delete(z)}i.remove(v)}function w(v){let _=i.get(v);n.deleteTexture(_.__webglTexture);let z=v.source,W=p.get(z);delete W[_.__cacheKey],a.memory.textures--}function M(v){let _=i.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),i.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let $=0;$<_.__webglFramebuffer[W].length;$++)n.deleteFramebuffer(_.__webglFramebuffer[W][$]);else n.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)n.deleteFramebuffer(_.__webglFramebuffer[W]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=v.textures;for(let W=0,$=z.length;W<$;W++){let X=i.get(z[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(z[W])}i.remove(v)}let R=0;function q(){R=0}function B(){let v=R;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),R+=1,v}function Y(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function j(v,_){let z=i.get(v);if(v.isVideoTexture&&A(v),v.isRenderTargetTexture===!1&&v.version>0&&z.__version!==v.version){let W=v.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(z,v,_);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+_)}function J(v,_){let z=i.get(v);if(v.version>0&&z.__version!==v.version){et(z,v,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+_)}function lt(v,_){let z=i.get(v);if(v.version>0&&z.__version!==v.version){et(z,v,_);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+_)}function K(v,_){let z=i.get(v);if(v.version>0&&z.__version!==v.version){pt(z,v,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+_)}let vt={[Cn]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},Rt={[Rn]:n.NEAREST,[Jm]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},Lt={[t0]:n.NEVER,[a0]:n.ALWAYS,[e0]:n.LESS,[Bd]:n.LEQUAL,[n0]:n.EQUAL,[r0]:n.GEQUAL,[i0]:n.GREATER,[s0]:n.NOTEQUAL};function Zt(v,_){if(_.type===On&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===xn||_.magFilter===Jl||_.magFilter===ja||_.magFilter===ys||_.minFilter===xn||_.minFilter===Jl||_.minFilter===ja||_.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(v,n.TEXTURE_WRAP_S,vt[_.wrapS]),n.texParameteri(v,n.TEXTURE_WRAP_T,vt[_.wrapT]),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,vt[_.wrapR]),n.texParameteri(v,n.TEXTURE_MAG_FILTER,Rt[_.magFilter]),n.texParameteri(v,n.TEXTURE_MIN_FILTER,Rt[_.minFilter]),_.compareFunction&&(n.texParameteri(v,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(v,n.TEXTURE_COMPARE_FUNC,Lt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Rn||_.minFilter!==ja&&_.minFilter!==ys||_.type===On&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(v,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ue(v,_){let z=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",E));let W=_.source,$=p.get(W);$===void 0&&($={},p.set(W,$));let X=Y(_);if(X!==v.__cacheKey){$[X]===void 0&&($[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[X].usedTimes++;let ft=$[v.__cacheKey];ft!==void 0&&($[v.__cacheKey].usedTimes--,ft.usedTimes===0&&w(_)),v.__cacheKey=X,v.__webglTexture=$[X].texture}return z}function et(v,_,z){let W=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=n.TEXTURE_3D);let $=ue(v,_),X=_.source;e.bindTexture(W,v.__webglTexture,n.TEXTURE0+z);let ft=i.get(X);if(X.version!==ft.__version||$===!0){e.activeTexture(n.TEXTURE0+z);let ct=de.getPrimaries(de.workingColorSpace),ht=_.colorSpace===ai?null:de.getPrimaries(_.colorSpace),St=_.colorSpace===ai||ct===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let ot=x(_.image,!1,s.maxTextureSize);ot=H(_,ot);let bt=r.convert(_.format,_.colorSpace),Ut=r.convert(_.type),Vt=b(_.internalFormat,bt,Ut,_.colorSpace,_.isVideoTexture);Zt(W,_);let Pt,jt=_.mipmaps,$t=_.isVideoTexture!==!0,ce=ft.__version===void 0||$===!0,F=X.dataReady,_t=L(_,ot);if(_.isDepthTexture)Vt=S(_.format===_r,_.type),ce&&($t?e.texStorage2D(n.TEXTURE_2D,1,Vt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Vt,ot.width,ot.height,0,bt,Ut,null));else if(_.isDataTexture)if(jt.length>0){$t&&ce&&e.texStorage2D(n.TEXTURE_2D,_t,Vt,jt[0].width,jt[0].height);for(let Z=0,st=jt.length;Z<st;Z++)Pt=jt[Z],$t?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,bt,Ut,Pt.data):e.texImage2D(n.TEXTURE_2D,Z,Vt,Pt.width,Pt.height,0,bt,Ut,Pt.data);_.generateMipmaps=!1}else $t?(ce&&e.texStorage2D(n.TEXTURE_2D,_t,Vt,ot.width,ot.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,bt,Ut,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,ot.width,ot.height,0,bt,Ut,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){$t&&ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Vt,jt[0].width,jt[0].height,ot.depth);for(let Z=0,st=jt.length;Z<st;Z++)if(Pt=jt[Z],_.format!==An)if(bt!==null)if($t){if(F)if(_.layerUpdates.size>0){let yt=hd(Pt.width,Pt.height,_.format,_.type);for(let Tt of _.layerUpdates){let Kt=Pt.data.subarray(Tt*yt/Pt.data.BYTES_PER_ELEMENT,(Tt+1)*yt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,Tt,Pt.width,Pt.height,1,bt,Kt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,ot.depth,bt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Vt,Pt.width,Pt.height,ot.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,ot.depth,bt,Ut,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Vt,Pt.width,Pt.height,ot.depth,0,bt,Ut,Pt.data)}else{$t&&ce&&e.texStorage2D(n.TEXTURE_2D,_t,Vt,jt[0].width,jt[0].height);for(let Z=0,st=jt.length;Z<st;Z++)Pt=jt[Z],_.format!==An?bt!==null?$t?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,bt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Vt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,bt,Ut,Pt.data):e.texImage2D(n.TEXTURE_2D,Z,Vt,Pt.width,Pt.height,0,bt,Ut,Pt.data)}else if(_.isDataArrayTexture)if($t){if(ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Vt,ot.width,ot.height,ot.depth),F)if(_.layerUpdates.size>0){let Z=hd(ot.width,ot.height,_.format,_.type);for(let st of _.layerUpdates){let yt=ot.data.subarray(st*Z/ot.data.BYTES_PER_ELEMENT,(st+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,ot.width,ot.height,1,bt,Ut,yt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,bt,Ut,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,ot.width,ot.height,ot.depth,0,bt,Ut,ot.data);else if(_.isData3DTexture)$t?(ce&&e.texStorage3D(n.TEXTURE_3D,_t,Vt,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,bt,Ut,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,ot.width,ot.height,ot.depth,0,bt,Ut,ot.data);else if(_.isFramebufferTexture){if(ce)if($t)e.texStorage2D(n.TEXTURE_2D,_t,Vt,ot.width,ot.height);else{let Z=ot.width,st=ot.height;for(let yt=0;yt<_t;yt++)e.texImage2D(n.TEXTURE_2D,yt,Vt,Z,st,0,bt,Ut,null),Z>>=1,st>>=1}}else if(jt.length>0){if($t&&ce){let Z=k(jt[0]);e.texStorage2D(n.TEXTURE_2D,_t,Vt,Z.width,Z.height)}for(let Z=0,st=jt.length;Z<st;Z++)Pt=jt[Z],$t?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,bt,Ut,Pt):e.texImage2D(n.TEXTURE_2D,Z,Vt,bt,Ut,Pt);_.generateMipmaps=!1}else if($t){if(ce){let Z=k(ot);e.texStorage2D(n.TEXTURE_2D,_t,Vt,Z.width,Z.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ut,ot)}else e.texImage2D(n.TEXTURE_2D,0,Vt,bt,Ut,ot);m(_)&&d(W),ft.__version=X.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function pt(v,_,z){if(_.image.length!==6)return;let W=ue(v,_),$=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+z);let X=i.get($);if($.version!==X.__version||W===!0){e.activeTexture(n.TEXTURE0+z);let ft=de.getPrimaries(de.workingColorSpace),ct=_.colorSpace===ai?null:de.getPrimaries(_.colorSpace),ht=_.colorSpace===ai||ft===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let St=_.isCompressedTexture||_.image[0].isCompressedTexture,ot=_.image[0]&&_.image[0].isDataTexture,bt=[];for(let st=0;st<6;st++)!St&&!ot?bt[st]=x(_.image[st],!0,s.maxCubemapSize):bt[st]=ot?_.image[st].image:_.image[st],bt[st]=H(_,bt[st]);let Ut=bt[0],Vt=r.convert(_.format,_.colorSpace),Pt=r.convert(_.type),jt=b(_.internalFormat,Vt,Pt,_.colorSpace),$t=_.isVideoTexture!==!0,ce=X.__version===void 0||W===!0,F=$.dataReady,_t=L(_,Ut);Zt(n.TEXTURE_CUBE_MAP,_);let Z;if(St){$t&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,jt,Ut.width,Ut.height);for(let st=0;st<6;st++){Z=bt[st].mipmaps;for(let yt=0;yt<Z.length;yt++){let Tt=Z[yt];_.format!==An?Vt!==null?$t?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,0,0,Tt.width,Tt.height,Vt,Tt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,jt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,0,0,Tt.width,Tt.height,Vt,Pt,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,jt,Tt.width,Tt.height,0,Vt,Pt,Tt.data)}}}else{if(Z=_.mipmaps,$t&&ce){Z.length>0&&_t++;let st=k(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,jt,st.width,st.height)}for(let st=0;st<6;st++)if(ot){$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,bt[st].width,bt[st].height,Vt,Pt,bt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,jt,bt[st].width,bt[st].height,0,Vt,Pt,bt[st].data);for(let yt=0;yt<Z.length;yt++){let Kt=Z[yt].image[st].image;$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,0,0,Kt.width,Kt.height,Vt,Pt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,jt,Kt.width,Kt.height,0,Vt,Pt,Kt.data)}}else{$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Vt,Pt,bt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,jt,Vt,Pt,bt[st]);for(let yt=0;yt<Z.length;yt++){let Tt=Z[yt];$t?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,0,0,Vt,Pt,Tt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,jt,Vt,Pt,Tt.image[st])}}}m(_)&&d(n.TEXTURE_CUBE_MAP),X.__version=$.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function Ct(v,_,z,W,$,X){let ft=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),ht=b(z.internalFormat,ft,ct,z.colorSpace),St=i.get(_),ot=i.get(z);if(ot.__renderTarget=_,!St.__hasExternalTextures){let bt=Math.max(1,_.width>>X),Ut=Math.max(1,_.height>>X);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,X,ht,bt,Ut,_.depth,0,ft,ct,null):e.texImage2D($,X,ht,bt,Ut,0,ft,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,v),It(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,$,ot.__webglTexture,0,Q(_)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,$,ot.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(v,_,z){if(n.bindRenderbuffer(n.RENDERBUFFER,v),_.depthBuffer){let W=_.depthTexture,$=W&&W.isDepthTexture?W.type:null,X=S(_.stencilBuffer,$),ft=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Q(_);It(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,X,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,X,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,X,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,v)}else{let W=_.textures;for(let $=0;$<W.length;$++){let X=W[$],ft=r.convert(X.format,X.colorSpace),ct=r.convert(X.type),ht=b(X.internalFormat,ft,ct,X.colorSpace),St=Q(_);z&&It(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,ht,_.width,_.height):It(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,ht,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ht,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(v,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);let $=W.__webglTexture,X=Q(_);if(_.depthTexture.format===fr)It(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(_.depthTexture.format===_r)It(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Jt(v){let _=i.get(v),z=v.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==v.depthTexture){let W=v.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=W}if(v.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");kt(_.__webglFramebuffer,v)}else if(z){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=n.createRenderbuffer(),xt(_.__webglDepthbuffer[W],v,!1);else{let $=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,X)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),xt(_.__webglDepthbuffer,v,!1);else{let W=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(v,_,z){let W=i.get(v);_!==void 0&&Ct(W.__webglFramebuffer,v,v.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Jt(v)}function ne(v){let _=v.texture,z=i.get(v),W=i.get(_);v.addEventListener("dispose",I);let $=v.textures,X=v.isWebGLCubeRenderTarget===!0,ft=$.length>1;if(ft||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=_.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let ht=0;ht<_.mipmaps.length;ht++)z.__webglFramebuffer[ct][ht]=n.createFramebuffer()}else z.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<_.mipmaps.length;ct++)z.__webglFramebuffer[ct]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ft)for(let ct=0,ht=$.length;ct<ht;ct++){let St=i.get($[ct]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),a.memory.textures++)}if(v.samples>0&&It(v)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<$.length;ct++){let ht=$[ct];z.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);let St=r.convert(ht.format,ht.colorSpace),ot=r.convert(ht.type),bt=b(ht.internalFormat,St,ot,ht.colorSpace,v.isXRRenderTarget===!0),Ut=Q(v);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,bt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),v.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(z.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,_);for(let ct=0;ct<6;ct++)if(_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)Ct(z.__webglFramebuffer[ct][ht],v,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else Ct(z.__webglFramebuffer[ct],v,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(_)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let ct=0,ht=$.length;ct<ht;ct++){let St=$[ct],ot=i.get(St);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),Zt(n.TEXTURE_2D,St),Ct(z.__webglFramebuffer,v,St,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),m(St)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ct=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,W.__webglTexture),Zt(ct,_),_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)Ct(z.__webglFramebuffer[ht],v,_,n.COLOR_ATTACHMENT0,ct,ht);else Ct(z.__webglFramebuffer,v,_,n.COLOR_ATTACHMENT0,ct,0);m(_)&&d(ct),e.unbindTexture()}v.depthBuffer&&Jt(v)}function at(v){let _=v.textures;for(let z=0,W=_.length;z<W;z++){let $=_[z];if(m($)){let X=y(v),ft=i.get($).__webglTexture;e.bindTexture(X,ft),d(X),e.unbindTexture()}}}let gt=[],P=[];function Ft(v){if(v.samples>0){if(It(v)===!1){let _=v.textures,z=v.width,W=v.height,$=n.COLOR_BUFFER_BIT,X=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(v),ct=_.length>1;if(ct)for(let ht=0;ht<_.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<_.length;ht++){if(v.resolveDepthBuffer&&(v.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let St=i.get(_[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,z,W,0,0,z,W,$,n.NEAREST),l===!0&&(gt.length=0,P.length=0,gt.push(n.COLOR_ATTACHMENT0+ht),v.depthBuffer&&v.resolveDepthBuffer===!1&&(gt.push(X),P.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let ht=0;ht<_.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let St=i.get(_[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&l){let _=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Q(v){return Math.min(s.maxSamples,v.samples)}function It(v){let _=i.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function A(v){let _=a.render.frame;h.get(v)!==_&&(h.set(v,_),v.update())}function H(v,_){let z=v.colorSpace,W=v.format,$=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||z!==hi&&z!==ai&&(de.getTransfer(z)===Se?(W!==An||$!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function k(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=q,this.setTexture2D=j,this.setTexture2DArray=J,this.setTexture3D=lt,this.setTextureCube=K,this.rebindTextures=Yt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=It}function j_(n,t){function e(i,s=ai){let r,a=de.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===au)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ou)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.BYTE;if(i===Id)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===ru)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Cs)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===Dd)return n.RGB;if(i===An)return n.RGBA;if(i===Ud)return n.LUMINANCE;if(i===Nd)return n.LUMINANCE_ALPHA;if(i===fr)return n.DEPTH_COMPONENT;if(i===_r)return n.DEPTH_STENCIL;if(i===lu)return n.RED;if(i===cu)return n.RED_INTEGER;if(i===zd)return n.RG;if(i===hu)return n.RG_INTEGER;if(i===uu)return n.RGBA_INTEGER;if(i===Io||i===Po||i===Lo||i===Do)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===Xc||i===$c||i===qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===Zc||i===Jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yc||i===Zc)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kc||i===jc||i===Qc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===th)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ih)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ah)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ch)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uo||i===uh||i===fh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Uo)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fd||i===dh||i===ph||i===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Lh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},nn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q_={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,x=new Dh,m=e.getContextAttributes(),d=null,y=null,b=[],S=[],L=new dt,E=null,I=new ln;I.viewport=new pe;let D=new ln;D.viewport=new pe;let w=[I,D],M=new Lh,R=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=b[et];return pt===void 0&&(pt=new sa,b[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=b[et];return pt===void 0&&(pt=new sa,b[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=b[et];return pt===void 0&&(pt=new sa,b[et]=pt),pt.getHandSpace()};function B(et){let pt=S.indexOf(et.inputSource);if(pt===-1)return;let Ct=b[pt];Ct!==void 0&&(Ct.update(et.inputSource,et.frame,c||a),Ct.dispatchEvent({type:et.type,data:et.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",j);for(let et=0;et<b.length;et++){let pt=S[et];pt!==null&&(S[et]=null,b[et].disconnect(pt))}R=null,q=null,x.reset(),t.setRenderTarget(d),u=null,p=null,f=null,s=null,y=null,ue.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Qn(u.framebufferWidth,u.framebufferHeight,{format:An,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let pt=null,Ct=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?_r:fr,Ct=m.stencil?vr:Ai);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(kt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Qn(p.textureWidth,p.textureHeight,{format:An,type:Ei,depthTexture:new br(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(et){for(let pt=0;pt<et.removed.length;pt++){let Ct=et.removed[pt],xt=S.indexOf(Ct);xt>=0&&(S[xt]=null,b[xt].disconnect(Ct))}for(let pt=0;pt<et.added.length;pt++){let Ct=et.added[pt],xt=S.indexOf(Ct);if(xt===-1){for(let Jt=0;Jt<b.length;Jt++)if(Jt>=S.length){S.push(Ct),xt=Jt;break}else if(S[Jt]===null){S[Jt]=Ct,xt=Jt;break}if(xt===-1)break}let kt=b[xt];kt&&kt.connect(Ct)}}let J=new N,lt=new N;function K(et,pt,Ct){J.setFromMatrixPosition(pt.matrixWorld),lt.setFromMatrixPosition(Ct.matrixWorld);let xt=J.distanceTo(lt),kt=pt.projectionMatrix.elements,Jt=Ct.projectionMatrix.elements,Yt=kt[14]/(kt[10]-1),ne=kt[14]/(kt[10]+1),at=(kt[9]+1)/kt[5],gt=(kt[9]-1)/kt[5],P=(kt[8]-1)/kt[0],Ft=(Jt[8]+1)/Jt[0],Q=Yt*P,It=Yt*Ft,A=xt/(-P+Ft),H=A*-P;if(pt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(H),et.translateZ(A),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),kt[10]===-1)et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let k=Yt+A,v=ne+A,_=Q-H,z=It+(xt-H),W=at*ne/v*k,$=gt*ne/v*k;et.projectionMatrix.makePerspective(_,z,W,$,k,v),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function vt(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let pt=et.near,Ct=et.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(Ct=x.depthFar)),M.near=D.near=I.near=pt,M.far=D.far=I.far=Ct,(R!==M.near||q!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,q=M.far),I.layers.mask=et.layers.mask|2,D.layers.mask=et.layers.mask|4,M.layers.mask=I.layers.mask|D.layers.mask;let xt=et.parent,kt=M.cameras;vt(M,xt);for(let Jt=0;Jt<kt.length;Jt++)vt(kt[Jt],xt);kt.length===2?K(M,I,D):M.projectionMatrix.copy(I.projectionMatrix),Rt(et,M,xt)};function Rt(et,pt,Ct){Ct===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(Ct.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=vh*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(et){l=et,p!==null&&(p.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Lt=null;function Zt(et,pt){if(h=pt.getViewerPose(c||a),g=pt,h!==null){let Ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let xt=!1;Ct.length!==M.cameras.length&&(M.cameras.length=0,xt=!0);for(let Jt=0;Jt<Ct.length;Jt++){let Yt=Ct[Jt],ne=null;if(u!==null)ne=u.getViewport(Yt);else{let gt=f.getViewSubImage(p,Yt);ne=gt.viewport,Jt===0&&(t.setRenderTargetTextures(y,gt.colorTexture,p.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(y))}let at=w[Jt];at===void 0&&(at=new ln,at.layers.enable(Jt),at.viewport=new pe,w[Jt]=at),at.matrix.fromArray(Yt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Yt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ne.x,ne.y,ne.width,ne.height),Jt===0&&(M.matrix.copy(at.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xt===!0&&M.cameras.push(at)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Jt=f.getDepthInformation(Ct[0]);Jt&&Jt.isValid&&Jt.texture&&x.init(t,Jt,s.renderState)}}for(let Ct=0;Ct<b.length;Ct++){let xt=S[Ct],kt=b[Ct];xt!==null&&kt!==void 0&&kt.update(xt,pt,c||a)}Lt&&Lt(et,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let ue=new Gd;ue.setAnimationLoop(Zt),this.setAnimationLoop=function(et){Lt=et},this.dispose=function(){}}},ms=new Pn,ny=new ge;function iy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Hd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,b,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===vn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===vn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),b=y.envMap,S=y.envMapRotation;b&&(m.envMap.value=b,ms.copy(S),ms.x*=-1,ms.y*=-1,ms.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(ms)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===vn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sy(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let S=b.program;i.uniformBlockBinding(y,S)}function c(y,b){let S=s[y.id];S===void 0&&(g(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",m));let L=b.program;i.updateUBOMapping(y,L);let E=t.render.frame;r[y.id]!==E&&(p(y),r[y.id]=E)}function h(y){let b=f();y.__bindingPointIndex=b;let S=n.createBuffer(),L=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let b=s[y.id],S=y.uniforms,L=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,I=S.length;E<I;E++){let D=Array.isArray(S[E])?S[E]:[S[E]];for(let w=0,M=D.length;w<M;w++){let R=D[w];if(u(R,E,w,L)===!0){let q=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],Y=0;for(let j=0;j<B.length;j++){let J=B[j],lt=x(J);typeof J=="number"||typeof J=="boolean"?(R.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,q+Y,R.__data)):J.isMatrix3?(R.__data[0]=J.elements[0],R.__data[1]=J.elements[1],R.__data[2]=J.elements[2],R.__data[3]=0,R.__data[4]=J.elements[3],R.__data[5]=J.elements[4],R.__data[6]=J.elements[5],R.__data[7]=0,R.__data[8]=J.elements[6],R.__data[9]=J.elements[7],R.__data[10]=J.elements[8],R.__data[11]=0):(J.toArray(R.__data,Y),Y+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,S,L){let E=y.value,I=b+"_"+S;if(L[I]===void 0)return typeof E=="number"||typeof E=="boolean"?L[I]=E:L[I]=E.clone(),!0;{let D=L[I];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return L[I]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(y){let b=y.uniforms,S=0,L=16;for(let I=0,D=b.length;I<D;I++){let w=Array.isArray(b[I])?b[I]:[b[I]];for(let M=0,R=w.length;M<R;M++){let q=w[M],B=Array.isArray(q.value)?q.value:[q.value];for(let Y=0,j=B.length;Y<j;Y++){let J=B[Y],lt=x(J),K=S%L,vt=K%lt.boundary,Rt=K+vt;S+=vt,Rt!==0&&L-Rt<lt.storage&&(S+=L-Rt),q.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=lt.storage}}}let E=S%L;return E>0&&(S+=L-E),y.__size=S,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Xo=class{constructor(t={}){let{canvas:e=l0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=li,this.toneMappingExposure=1;let S=this,L=!1,E=0,I=0,D=null,w=-1,M=null,R=new pe,q=new pe,B=null,Y=new qt(0),j=0,J=e.width,lt=e.height,K=1,vt=null,Rt=null,Lt=new pe(0,0,J,lt),Zt=new pe(0,0,J,lt),ue=!1,et=new ua,pt=!1,Ct=!1,xt=new ge,kt=new ge,Jt=new N,Yt=new pe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function gt(){return D===null?K:1}let P=i;function Ft(T,V){return e.getContext(T,V)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){let V="webgl2";if(P=Ft(V,T),P===null)throw Ft(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,It,A,H,k,v,_,z,W,$,X,ft,ct,ht,St,ot,bt,Ut,Vt,Pt,jt,$t,ce,F;function _t(){Q=new yv(P),Q.init(),$t=new j_(P,Q),It=new pv(P,Q,t,$t),A=new Z_(P,Q),It.reverseDepthBuffer&&p&&A.buffers.depth.setReversed(!0),H=new Sv(P),k=new z_,v=new K_(P,Q,A,k,It,$t,H),_=new gv(S),z=new _v(S),W=new I0(P),ce=new fv(P,W),$=new Mv(P,W,H,ce),X=new Tv(P,$,W,H),Vt=new wv(P,It,v),ot=new mv(k),ft=new N_(S,_,z,Q,It,ce,ot),ct=new iy(S,k),ht=new O_,St=new W_(Q),Ut=new uv(S,_,z,A,X,u,l),bt=new q_(S,X,It),F=new sy(P,H,It,A),Pt=new dv(P,Q,H),jt=new bv(P,Q,H),H.programs=ft.programs,S.capabilities=It,S.extensions=Q,S.properties=k,S.renderLists=ht,S.shadowMap=bt,S.state=A,S.info=H}_t();let Z=new Uh(S,P);this.xr=Z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(J,lt,!1))},this.getSize=function(T){return T.set(J,lt)},this.setSize=function(T,V,U=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,lt=V,e.width=Math.floor(T*K),e.height=Math.floor(V*K),U===!0&&(e.style.width=T+"px",e.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(J*K,lt*K).floor()},this.setDrawingBufferSize=function(T,V,U){J=T,lt=V,K=U,e.width=Math.floor(T*U),e.height=Math.floor(V*U),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(Lt)},this.setViewport=function(T,V,U,G){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,V,U,G),A.viewport(R.copy(Lt).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(Zt)},this.setScissor=function(T,V,U,G){T.isVector4?Zt.set(T.x,T.y,T.z,T.w):Zt.set(T,V,U,G),A.scissor(q.copy(Zt).multiplyScalar(K).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){A.setScissorTest(ue=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Rt=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(T=!0,V=!0,U=!0){let G=0;if(T){let O=!1;if(D!==null){let nt=D.texture.format;O=nt===uu||nt===hu||nt===cu}if(O){let nt=D.texture.type,ut=nt===Ei||nt===Ai||nt===la||nt===vr||nt===au||nt===ou,mt=Ut.getClearColor(),wt=Ut.getClearAlpha(),Mt=mt.r,Nt=mt.g,Dt=mt.b;ut?(g[0]=Mt,g[1]=Nt,g[2]=Dt,g[3]=wt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Mt,x[1]=Nt,x[2]=Dt,x[3]=wt,P.clearBufferiv(P.COLOR,0,x))}else G|=P.COLOR_BUFFER_BIT}V&&(G|=P.DEPTH_BUFFER_BIT),U&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ht.dispose(),St.dispose(),k.dispose(),_.dispose(),z.dispose(),X.dispose(),ce.dispose(),F.dispose(),ft.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",We),Z.removeEventListener("sessionend",Sn),qn.stop()};function st(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=H.autoReset,V=bt.enabled,U=bt.autoUpdate,G=bt.needsUpdate,O=bt.type;_t(),H.autoReset=T,bt.enabled=V,bt.autoUpdate=U,bt.needsUpdate=G,bt.type=O}function Tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Kt(T){let V=T.target;V.removeEventListener("dispose",Kt),Ie(V)}function Ie(T){ze(T),k.remove(T)}function ze(T){let V=k.get(T).programs;V!==void 0&&(V.forEach(function(U){ft.releaseProgram(U)}),T.isShaderMaterial&&ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,U,G,O,nt){V===null&&(V=ne);let ut=O.isMesh&&O.matrixWorld.determinant()<0,mt=Ka(T,V,U,G,O);A.setMaterial(G,ut);let wt=U.index,Mt=1;if(G.wireframe===!0){if(wt=$.getWireframeAttribute(U),wt===void 0)return;Mt=2}let Nt=U.drawRange,Dt=U.attributes.position,re=Nt.start*Mt,Te=(Nt.start+Nt.count)*Mt;nt!==null&&(re=Math.max(re,nt.start*Mt),Te=Math.min(Te,(nt.start+nt.count)*Mt)),wt!==null?(re=Math.max(re,0),Te=Math.min(Te,wt.count)):Dt!=null&&(re=Math.max(re,0),Te=Math.min(Te,Dt.count));let Re=Te-re;if(Re<0||Re===1/0)return;ce.setup(O,G,mt,U,wt);let gn,ve=Pt;if(wt!==null&&(gn=W.get(wt),ve=jt,ve.setIndex(gn)),O.isMesh)G.wireframe===!0?(A.setLineWidth(G.wireframeLinewidth*gt()),ve.setMode(P.LINES)):ve.setMode(P.TRIANGLES);else if(O.isLine){let Bt=G.linewidth;Bt===void 0&&(Bt=1),A.setLineWidth(Bt*gt()),O.isLineSegments?ve.setMode(P.LINES):O.isLineLoop?ve.setMode(P.LINE_LOOP):ve.setMode(P.LINE_STRIP)}else O.isPoints?ve.setMode(P.POINTS):O.isSprite&&ve.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ve.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ve.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Bt=O._multiDrawStarts,gi=O._multiDrawCounts,_e=O._multiDrawCount,Yn=wt?W.get(wt).bytesPerElement:1,Gs=k.get(G).currentProgram.getUniforms();for(let wn=0;wn<_e;wn++)Gs.setValue(P,"_gl_DrawID",wn),ve.render(Bt[wn]/Yn,gi[wn])}else if(O.isInstancedMesh)ve.renderInstances(re,Re,O.count);else if(U.isInstancedBufferGeometry){let Bt=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,gi=Math.min(U.instanceCount,Bt);ve.renderInstances(re,Re,gi)}else ve.render(re,Re)};function fe(T,V,U){T.transparent===!0&&T.side===tn&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Vs(T,V,U),T.side=Yi,T.needsUpdate=!0,Vs(T,V,U),T.side=tn):Vs(T,V,U)}this.compile=function(T,V,U=null){U===null&&(U=T),d=St.get(U),d.init(V),b.push(d),U.traverseVisible(function(O){O.isLight&&O.layers.test(V.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),T!==U&&T.traverseVisible(function(O){O.isLight&&O.layers.test(V.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let G=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let nt=O.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){let mt=nt[ut];fe(mt,U,O),G.add(mt)}else fe(nt,U,O),G.add(nt)}),b.pop(),d=null,G},this.compileAsync=function(T,V,U=null){let G=this.compile(T,V,U);return new Promise(O=>{function nt(){if(G.forEach(function(ut){k.get(ut).currentProgram.isReady()&&G.delete(ut)}),G.size===0){O(T);return}setTimeout(nt,10)}Q.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let bn=null;function un(T){bn&&bn(T)}function We(){qn.stop()}function Sn(){qn.start()}let qn=new Gd;qn.setAnimationLoop(un),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(T){bn=T,Z.setAnimationLoop(T),T===null?qn.stop():qn.start()},Z.addEventListener("sessionstart",We),Z.addEventListener("sessionend",Sn),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(V),V=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,V,D),d=St.get(T,b.length),d.init(V),b.push(d),kt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),et.setFromProjectionMatrix(kt),Ct=this.localClippingEnabled,pt=ot.init(this.clippingPlanes,Ct),m=ht.get(T,y.length),m.init(),y.push(m),Z.enabled===!0&&Z.isPresenting===!0){let nt=S.xr.getDepthSensingMesh();nt!==null&&ls(nt,V,-1/0,S.sortObjects)}ls(T,V,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(vt,Rt),at=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,at&&Ut.addToRenderList(m,T),this.info.render.frame++,pt===!0&&ot.beginShadows();let U=d.state.shadowsArray;bt.render(U,T,V),pt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,O=m.transmissive;if(d.setupLights(),V.isArrayCamera){let nt=V.cameras;if(O.length>0)for(let ut=0,mt=nt.length;ut<mt;ut++){let wt=nt[ut];ql(G,O,T,wt)}at&&Ut.render(T);for(let ut=0,mt=nt.length;ut<mt;ut++){let wt=nt[ut];$l(m,T,wt,wt.viewport)}}else O.length>0&&ql(G,O,T,V),at&&Ut.render(T),$l(m,T,V);D!==null&&(v.updateMultisampleRenderTarget(D),v.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(S,T,V),ce.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],pt===!0&&ot.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ls(T,V,U,G){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)U=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||et.intersectsSprite(T)){G&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(kt);let ut=X.update(T),mt=T.material;mt.visible&&m.push(T,ut,mt,U,Yt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||et.intersectsObject(T))){let ut=X.update(T),mt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Yt.copy(ut.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(kt)),Array.isArray(mt)){let wt=ut.groups;for(let Mt=0,Nt=wt.length;Mt<Nt;Mt++){let Dt=wt[Mt],re=mt[Dt.materialIndex];re&&re.visible&&m.push(T,ut,re,U,Yt.z,Dt)}}else mt.visible&&m.push(T,ut,mt,U,Yt.z,null)}}let nt=T.children;for(let ut=0,mt=nt.length;ut<mt;ut++)ls(nt[ut],V,U,G)}function $l(T,V,U,G){let O=T.opaque,nt=T.transmissive,ut=T.transparent;d.setupLightsView(U),pt===!0&&ot.setGlobalState(S.clippingPlanes,U),G&&A.viewport(R.copy(G)),O.length>0&&cs(O,V,U),nt.length>0&&cs(nt,V,U),ut.length>0&&cs(ut,V,U),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ql(T,V,U,G){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Qn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Cs:Ei,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let nt=d.state.transmissionRenderTarget[G.id],ut=G.viewport||R;nt.setSize(ut.z,ut.w);let mt=S.getRenderTarget();S.setRenderTarget(nt),S.getClearColor(Y),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),at&&Ut.render(U);let wt=S.toneMapping;S.toneMapping=li;let Mt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),pt===!0&&ot.setGlobalState(S.clippingPlanes,G),cs(T,U,G),v.updateMultisampleRenderTarget(nt),v.updateRenderTargetMipmap(nt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Dt=0,re=V.length;Dt<re;Dt++){let Te=V[Dt],Re=Te.object,gn=Te.geometry,ve=Te.material,Bt=Te.group;if(ve.side===tn&&Re.layers.test(G.layers)){let gi=ve.side;ve.side=vn,ve.needsUpdate=!0,Ja(Re,U,G,gn,ve,Bt),ve.side=gi,ve.needsUpdate=!0,Nt=!0}}Nt===!0&&(v.updateMultisampleRenderTarget(nt),v.updateRenderTargetMipmap(nt))}S.setRenderTarget(mt),S.setClearColor(Y,j),Mt!==void 0&&(G.viewport=Mt),S.toneMapping=wt}function cs(T,V,U){let G=V.isScene===!0?V.overrideMaterial:null;for(let O=0,nt=T.length;O<nt;O++){let ut=T[O],mt=ut.object,wt=ut.geometry,Mt=G===null?ut.material:G,Nt=ut.group;mt.layers.test(U.layers)&&Ja(mt,V,U,wt,Mt,Nt)}}function Ja(T,V,U,G,O,nt){T.onBeforeRender(S,V,U,G,O,nt),T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(S,V,U,G,T,nt),O.transparent===!0&&O.side===tn&&O.forceSinglePass===!1?(O.side=vn,O.needsUpdate=!0,S.renderBufferDirect(U,V,G,O,T,nt),O.side=Yi,O.needsUpdate=!0,S.renderBufferDirect(U,V,G,O,T,nt),O.side=tn):S.renderBufferDirect(U,V,G,O,T,nt),T.onAfterRender(S,V,U,G,O,nt)}function Vs(T,V,U){V.isScene!==!0&&(V=ne);let G=k.get(T),O=d.state.lights,nt=d.state.shadowsArray,ut=O.state.version,mt=ft.getParameters(T,O.state,nt,V,U),wt=ft.getProgramCacheKey(mt),Mt=G.programs;G.environment=T.isMeshStandardMaterial?V.environment:null,G.fog=V.fog,G.envMap=(T.isMeshStandardMaterial?z:_).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Mt===void 0&&(T.addEventListener("dispose",Kt),Mt=new Map,G.programs=Mt);let Nt=Mt.get(wt);if(Nt!==void 0){if(G.currentProgram===Nt&&G.lightsStateVersion===ut)return Hs(T,mt),Nt}else mt.uniforms=ft.getUniforms(T),T.onBeforeCompile(mt,S),Nt=ft.acquireProgram(mt,wt),Mt.set(wt,Nt),G.uniforms=mt.uniforms;let Dt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=ot.uniform),Hs(T,mt),G.needsLights=Zl(T),G.lightsStateVersion=ut,G.needsLights&&(Dt.ambientLightColor.value=O.state.ambient,Dt.lightProbe.value=O.state.probe,Dt.directionalLights.value=O.state.directional,Dt.directionalLightShadows.value=O.state.directionalShadow,Dt.spotLights.value=O.state.spot,Dt.spotLightShadows.value=O.state.spotShadow,Dt.rectAreaLights.value=O.state.rectArea,Dt.ltc_1.value=O.state.rectAreaLTC1,Dt.ltc_2.value=O.state.rectAreaLTC2,Dt.pointLights.value=O.state.point,Dt.pointLightShadows.value=O.state.pointShadow,Dt.hemisphereLights.value=O.state.hemi,Dt.directionalShadowMap.value=O.state.directionalShadowMap,Dt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Dt.spotShadowMap.value=O.state.spotShadowMap,Dt.spotLightMatrix.value=O.state.spotLightMatrix,Dt.spotLightMap.value=O.state.spotLightMap,Dt.pointShadowMap.value=O.state.pointShadowMap,Dt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Nt,G.uniformsList=null,Nt}function Hr(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Hs(T,V){let U=k.get(T);U.outputColorSpace=V.outputColorSpace,U.batching=V.batching,U.batchingColor=V.batchingColor,U.instancing=V.instancing,U.instancingColor=V.instancingColor,U.instancingMorph=V.instancingMorph,U.skinning=V.skinning,U.morphTargets=V.morphTargets,U.morphNormals=V.morphNormals,U.morphColors=V.morphColors,U.morphTargetsCount=V.morphTargetsCount,U.numClippingPlanes=V.numClippingPlanes,U.numIntersection=V.numClipIntersection,U.vertexAlphas=V.vertexAlphas,U.vertexTangents=V.vertexTangents,U.toneMapping=V.toneMapping}function Ka(T,V,U,G,O){V.isScene!==!0&&(V=ne),v.resetTextureUnits();let nt=V.fog,ut=G.isMeshStandardMaterial?V.environment:null,mt=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:hi,wt=(G.isMeshStandardMaterial?z:_).get(G.envMap||ut),Mt=G.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Nt=!!U.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!U.morphAttributes.position,re=!!U.morphAttributes.normal,Te=!!U.morphAttributes.color,Re=li;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Re=S.toneMapping);let gn=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ve=gn!==void 0?gn.length:0,Bt=k.get(G),gi=d.state.lights;if(pt===!0&&(Ct===!0||T!==M)){let zn=T===M&&G.id===w;ot.setState(G,T,zn)}let _e=!1;G.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==gi.state.version||Bt.outputColorSpace!==mt||O.isBatchedMesh&&Bt.batching===!1||!O.isBatchedMesh&&Bt.batching===!0||O.isBatchedMesh&&Bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Bt.instancing===!1||!O.isInstancedMesh&&Bt.instancing===!0||O.isSkinnedMesh&&Bt.skinning===!1||!O.isSkinnedMesh&&Bt.skinning===!0||O.isInstancedMesh&&Bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Bt.instancingMorph===!1&&O.morphTexture!==null||Bt.envMap!==wt||G.fog===!0&&Bt.fog!==nt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ot.numPlanes||Bt.numIntersection!==ot.numIntersection)||Bt.vertexAlphas!==Mt||Bt.vertexTangents!==Nt||Bt.morphTargets!==Dt||Bt.morphNormals!==re||Bt.morphColors!==Te||Bt.toneMapping!==Re||Bt.morphTargetsCount!==ve)&&(_e=!0):(_e=!0,Bt.__version=G.version);let Yn=Bt.currentProgram;_e===!0&&(Yn=Vs(G,V,O));let Gs=!1,wn=!1,Gr=!1,Ce=Yn.getUniforms(),si=Bt.uniforms;if(A.useProgram(Yn.program)&&(Gs=!0,wn=!0,Gr=!0),G.id!==w&&(w=G.id,wn=!0),Gs||M!==T){A.buffers.depth.getReversed()?(xt.copy(T.projectionMatrix),h0(xt),u0(xt),Ce.setValue(P,"projectionMatrix",xt)):Ce.setValue(P,"projectionMatrix",T.projectionMatrix),Ce.setValue(P,"viewMatrix",T.matrixWorldInverse);let Fi=Ce.map.cameraPosition;Fi!==void 0&&Fi.setValue(P,Jt.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&Ce.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ce.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,wn=!0,Gr=!0)}if(O.isSkinnedMesh){Ce.setOptional(P,O,"bindMatrix"),Ce.setOptional(P,O,"bindMatrixInverse");let zn=O.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Ce.setValue(P,"boneTexture",zn.boneTexture,v))}O.isBatchedMesh&&(Ce.setOptional(P,O,"batchingTexture"),Ce.setValue(P,"batchingTexture",O._matricesTexture,v),Ce.setOptional(P,O,"batchingIdTexture"),Ce.setValue(P,"batchingIdTexture",O._indirectTexture,v),Ce.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Ce.setValue(P,"batchingColorTexture",O._colorsTexture,v));let Wr=U.morphAttributes;if((Wr.position!==void 0||Wr.normal!==void 0||Wr.color!==void 0)&&Vt.update(O,U,Yn),(wn||Bt.receiveShadow!==O.receiveShadow)&&(Bt.receiveShadow=O.receiveShadow,Ce.setValue(P,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(si.envMap.value=wt,si.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&V.environment!==null&&(si.envMapIntensity.value=V.environmentIntensity),wn&&(Ce.setValue(P,"toneMappingExposure",S.toneMappingExposure),Bt.needsLights&&Yl(si,Gr),nt&&G.fog===!0&&ct.refreshFogUniforms(si,nt),ct.refreshMaterialUniforms(si,G,K,lt,d.state.transmissionRenderTarget[T.id]),pr.upload(P,Hr(Bt),si,v)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(pr.upload(P,Hr(Bt),si,v),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ce.setValue(P,"center",O.center),Ce.setValue(P,"modelViewMatrix",O.modelViewMatrix),Ce.setValue(P,"normalMatrix",O.normalMatrix),Ce.setValue(P,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let zn=G.uniformsGroups;for(let Fi=0,Oi=zn.length;Fi<Oi;Fi++){let ff=zn[Fi];F.update(ff,Yn),F.bind(ff,Yn)}}return Yn}function Yl(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Zl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,V,U){k.get(T.texture).__webglTexture=V,k.get(T.depthTexture).__webglTexture=U;let G=k.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=U===void 0,G.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){let U=k.get(T);U.__webglFramebuffer=V,U.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,U=0){D=T,E=V,I=U;let G=!0,O=null,nt=!1,ut=!1;if(T){let wt=k.get(T);if(wt.__useDefaultFramebuffer!==void 0)A.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(wt.__webglFramebuffer===void 0)v.setupRenderTarget(T);else if(wt.__hasExternalTextures)v.rebindTextures(T,k.get(T.texture).__webglTexture,k.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Dt=T.depthTexture;if(wt.__boundDepthTexture!==Dt){if(Dt!==null&&k.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(T)}}let Mt=T.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ut=!0);let Nt=k.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[V])?O=Nt[V][U]:O=Nt[V],nt=!0):T.samples>0&&v.useMultisampledRTT(T)===!1?O=k.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[U]:O=Nt,R.copy(T.viewport),q.copy(T.scissor),B=T.scissorTest}else R.copy(Lt).multiplyScalar(K).floor(),q.copy(Zt).multiplyScalar(K).floor(),B=ue;if(A.bindFramebuffer(P.FRAMEBUFFER,O)&&G&&A.drawBuffers(T,O),A.viewport(R),A.scissor(q),A.setScissorTest(B),nt){let wt=k.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,wt.__webglTexture,U)}else if(ut){let wt=k.get(T.texture),Mt=V||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.__webglTexture,U||0,Mt)}w=-1},this.readRenderTargetPixels=function(T,V,U,G,O,nt,ut){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=k.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt){A.bindFramebuffer(P.FRAMEBUFFER,mt);try{let wt=T.texture,Mt=wt.format,Nt=wt.type;if(!It.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-G&&U>=0&&U<=T.height-O&&P.readPixels(V,U,G,O,$t.convert(Mt),$t.convert(Nt),nt)}finally{let wt=D!==null?k.get(D).__webglFramebuffer:null;A.bindFramebuffer(P.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,V,U,G,O,nt,ut){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=k.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt){let wt=T.texture,Mt=wt.format,Nt=wt.type;if(!It.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-G&&U>=0&&U<=T.height-O){A.bindFramebuffer(P.FRAMEBUFFER,mt);let Dt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.bufferData(P.PIXEL_PACK_BUFFER,nt.byteLength,P.STREAM_READ),P.readPixels(V,U,G,O,$t.convert(Mt),$t.convert(Nt),0);let re=D!==null?k.get(D).__webglFramebuffer:null;A.bindFramebuffer(P.FRAMEBUFFER,re);let Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await c0(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Dt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,nt),P.deleteBuffer(Dt),P.deleteSync(Te),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,U=0){T.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-U),O=Math.floor(T.image.width*G),nt=Math.floor(T.image.height*G),ut=V!==null?V.x:0,mt=V!==null?V.y:0;v.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,U,0,0,ut,mt,O,nt),A.unbindTexture()},this.copyTextureToTexture=function(T,V,U=null,G=null,O=0){T.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],V=arguments[2],O=arguments[3]||0,U=null);let nt,ut,mt,wt,Mt,Nt,Dt,re,Te,Re=T.isCompressedTexture?T.mipmaps[O]:T.image;U!==null?(nt=U.max.x-U.min.x,ut=U.max.y-U.min.y,mt=U.isBox3?U.max.z-U.min.z:1,wt=U.min.x,Mt=U.min.y,Nt=U.isBox3?U.min.z:0):(nt=Re.width,ut=Re.height,mt=Re.depth||1,wt=0,Mt=0,Nt=0),G!==null?(Dt=G.x,re=G.y,Te=G.z):(Dt=0,re=0,Te=0);let gn=$t.convert(V.format),ve=$t.convert(V.type),Bt;V.isData3DTexture?(v.setTexture3D(V,0),Bt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(v.setTexture2DArray(V,0),Bt=P.TEXTURE_2D_ARRAY):(v.setTexture2D(V,0),Bt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let gi=P.getParameter(P.UNPACK_ROW_LENGTH),_e=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Yn=P.getParameter(P.UNPACK_SKIP_PIXELS),Gs=P.getParameter(P.UNPACK_SKIP_ROWS),wn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Re.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Mt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nt);let Gr=T.isDataArrayTexture||T.isData3DTexture,Ce=V.isDataArrayTexture||V.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let si=k.get(T),Wr=k.get(V),zn=k.get(si.__renderTarget),Fi=k.get(Wr.__renderTarget);A.bindFramebuffer(P.READ_FRAMEBUFFER,zn.__webglFramebuffer),A.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<mt;Oi++)Gr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,k.get(T).__webglTexture,O,Nt+Oi),T.isDepthTexture?(Ce&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,k.get(V).__webglTexture,O,Te+Oi),P.blitFramebuffer(wt,Mt,nt,ut,Dt,re,nt,ut,P.DEPTH_BUFFER_BIT,P.NEAREST)):Ce?P.copyTexSubImage3D(Bt,O,Dt,re,Te+Oi,wt,Mt,nt,ut):P.copyTexSubImage2D(Bt,O,Dt,re,Te+Oi,wt,Mt,nt,ut);A.bindFramebuffer(P.READ_FRAMEBUFFER,null),A.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ce?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Bt,O,Dt,re,Te,nt,ut,mt,gn,ve,Re.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Bt,O,Dt,re,Te,nt,ut,mt,gn,Re.data):P.texSubImage3D(Bt,O,Dt,re,Te,nt,ut,mt,gn,ve,Re):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,Dt,re,nt,ut,gn,ve,Re.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,Dt,re,Re.width,Re.height,gn,Re.data):P.texSubImage2D(P.TEXTURE_2D,O,Dt,re,nt,ut,gn,ve,Re);P.pixelStorei(P.UNPACK_ROW_LENGTH,gi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Yn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gs),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wn),O===0&&V.generateMipmaps&&P.generateMipmap(Bt),A.unbindTexture()},this.copyTextureToTexture3D=function(T,V,U=null,G=null,O=0){return T.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),U=arguments[0]||null,G=arguments[1]||null,T=arguments[2],V=arguments[3],O=arguments[4]||0),na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,V,U,G,O)},this.initRenderTarget=function(T){k.get(T).__webglFramebuffer===void 0&&v.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?v.setTextureCube(T,0):T.isData3DTexture?v.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?v.setTexture2DArray(T,0):v.setTexture2D(T,0),A.unbindTexture()},this.resetState=function(){E=0,I=0,D=null,A.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Sr=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new N,$o=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},da=class extends Ci{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,Zr=new N,rr=new N,ar=new N,or=new dt,Jr=new dt,Yd=new ge,yo=new N,Kr=new N,Mo=new N,ud=new dt,Ec=new dt,fd=new dt,qo=class extends _n{constructor(t=new da){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nh(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new $o(i,3,0,!1)),sr.setAttribute("uv",new $o(i,2,3,!1))}this.geometry=sr,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;bo(yo.set(-.5,-.5,0),ar,a,rr,s,r),bo(Kr.set(.5,-.5,0),ar,a,rr,s,r),bo(Mo.set(.5,.5,0),ar,a,rr,s,r),ud.set(0,0),Ec.set(1,0),fd.set(1,1);let o=t.ray.intersectTriangle(yo,Kr,Mo,!1,Zr);if(o===null&&(bo(Kr.set(-.5,.5,0),ar,a,rr,s,r),Ec.set(0,1),o=t.ray.intersectTriangle(yo,Mo,Kr,!1,Zr),o===null))return;let l=t.ray.origin.distanceTo(Zr);l<t.near||l>t.far||e.push({distance:l,point:Zr.clone(),uv:Xi.getInterpolation(Zr,yo,Kr,Mo,ud,Ec,fd,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function bo(n,t,e,i,s,r){or.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Jr.x=r*or.x-s*or.y,Jr.y=s*or.x+r*or.y):Jr.copy(or),n.copy(t),n.x+=Jr.x,n.y+=Jr.y,n.applyMatrix4(Yd)}var pa=class extends en{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Rn,h=Rn,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yo=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new ge,dd=new ge,So=[],pd=new Ri,ry=new ge,jr=new Qt,Qr=new Bn,Zo=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ry)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lr),pd.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,lr),Qr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),dd.multiplyMatrices(i,lr),jr.matrixWorld=dd,jr.raycast(t,So);for(let a=0,o=So.length;a<o;a++){let l=So[a];l.instanceId=r,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,lu,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ma=class extends Ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jo=new N,Ko=new N,md=new ge,ta=new ca,wo=new Bn,Ac=new N,gd=new N,jo=class extends _n{constructor(t=new Le,e=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Jo.fromBufferAttribute(e,s-1),Ko.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Jo.distanceTo(Ko);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;md.copy(s).invert(),ta.copy(t.ray).applyMatrix4(md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=h.getX(x),y=h.getX(x+1),b=To(this,t,ta,l,d,y);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),d=To(this,t,ta,l,x,m);d&&e.push(d)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let d=To(this,t,ta,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){let x=To(this,t,ta,l,g-1,u);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function To(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Jo.fromBufferAttribute(a,s),Ko.fromBufferAttribute(a,r),e.distanceSqToSegment(Jo,Ko,Ac,gd)>i)return;Ac.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ac);if(!(l<t.near||l>t.far))return{distance:l,point:gd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var wr=class extends en{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new N,s=[],r=[],a=[],o=new N,l=new ge;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Qe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ga=class extends kn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zh=class extends ga{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Eo=new N,Rc=new du,Cc=new du,Ic=new du,Fh=class extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,x,m),Cc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,x,m),Ic.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Cc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Ic.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(Rc.calc(l),Cc.calc(l),Ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function ay(n,t){let e=1-n;return e*e*t}function oy(n,t){return 2*(1-n)*n*t}function ly(n,t){return n*n*t}function ra(n,t,e,i){return ay(n,t)+oy(n,e)+ly(n,i)}function cy(n,t){let e=1-n;return e*e*e*t}function hy(n,t){let e=1-n;return 3*e*e*n*t}function uy(n,t){return 3*(1-n)*n*n*t}function fy(n,t){return n*n*n*t}function aa(n,t,e,i,s){return cy(n,t)+hy(n,e)+uy(n,i)+fy(n,s)}var Qo=class extends kn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(aa(t,s.x,r.x,a.x,o.x),aa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oh=class extends kn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(aa(t,s.x,r.x,a.x,o.x),aa(t,s.y,r.y,a.y,o.y),aa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends kn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bh=class extends kn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends kn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ra(t,s.x,r.x,a.x),ra(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kh=class extends kn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ra(t,s.x,r.x,a.x),ra(t,s.y,r.y,a.y),ra(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(xd(o,l.x,c.x,h.x,f.x),xd(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:zh,CatmullRomCurve3:Fh,CubicBezierCurve:Qo,CubicBezierCurve3:Oh,EllipseCurve:ga,LineCurve:tl,LineCurve3:Bh,QuadraticBezierCurve:el,QuadraticBezierCurve3:kh,SplineCurve:nl}),Hh=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Vh[s.type]().fromJSON(s))}return this}},Ms=class extends Hh{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new tl(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new el(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Qo(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new nl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ga(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xa=class n extends Le{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Qe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new N,p=new dt,u=new N,g=new N,x=new N,m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,u.x=d*1,u.y=-m,u.z=d*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let y=0;y<=e;y++){let b=i+y*h*s,S=Math.sin(b),L=Math.cos(b);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*S,f.y=t[E].y,f.z=t[E].x*L,a.push(f.x,f.y,f.z),p.x=y/e,p.y=E/(t.length-1),o.push(p.x,p.y);let I=l[3*E+0]*S,D=l[3*E+1],w=l[3*E+0]*L;c.push(I,D,w)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let S=b+y*t.length,L=S,E=S+t.length,I=S+t.length+1,D=S+1;r.push(L,E,D),r.push(I,D,E)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var bs=class n extends Le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},il=class n extends Le{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,x=[],m=i/2,d=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(u,2));function y(){let S=new N,L=new N,E=0,I=(e-t)/i;for(let D=0;D<=r;D++){let w=[],M=D/r,R=M*(e-t)+t;for(let q=0;q<=s;q++){let B=q/s,Y=B*l+o,j=Math.sin(Y),J=Math.cos(Y);L.x=R*j,L.y=-M*i+m,L.z=R*J,f.push(L.x,L.y,L.z),S.set(j,I,J).normalize(),p.push(S.x,S.y,S.z),u.push(B,1-M),w.push(g++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let M=x[w][D],R=x[w+1][D],q=x[w+1][D+1],B=x[w][D+1];(t>0||w!==0)&&(h.push(M,R,B),E+=3),(e>0||w!==r-1)&&(h.push(R,q,B),E+=3)}c.addGroup(d,E,0),d+=E}function b(S){let L=g,E=new dt,I=new N,D=0,w=S===!0?t:e,M=S===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*M,0),p.push(0,M,0),u.push(.5,.5),g++;let R=g;for(let q=0;q<=s;q++){let Y=q/s*l+o,j=Math.cos(Y),J=Math.sin(Y);I.x=w*J,I.y=m*M,I.z=w*j,f.push(I.x,I.y,I.z),p.push(0,M,0),E.x=j*.5+.5,E.y=J*.5*M+.5,u.push(E.x,E.y),g++}for(let q=0;q<s;q++){let B=L+q,Y=R+q;S===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),D+=3}c.addGroup(d,D,S===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ss=class extends Ms{constructor(t){super(t),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ms().fromJSON(s))}return this}},dy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Zd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,p,u;if(i&&(r=vy(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)f=n[g],p=n[g+1],f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>h&&(h=p);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return va(r,a,e,o,l,u,0),a}};function Zd(n,t,e,i,s){let r,a;if(s===Cy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=vd(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=vd(r,n[r],n[r+1],a);return a&&dl(a,a.next)&&(ya(a),a=a.next),a}function ws(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(dl(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ya(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function va(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Sy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?my(n,i,s,r):py(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ya(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=gy(ws(n),t,e),va(n,t,e,i,s,r,2)):a===2&&xy(n,t,e,i,s,r):va(ws(n),t,e,i,s,r,1);break}}}function py(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,p=s>r?s>a?s:a:r>a?r:a,u=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&hr(s,o,r,l,a,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function my(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,p=a.y,u=o<l?o<c?o:c:l<c?l:c,g=h<f?h<p?h:p:f<p?f:p,x=o>l?o>c?o:c:l>c?l:c,m=h>f?h>p?h:p:f>p?f:p,d=Gh(u,g,t,e,i),y=Gh(x,m,t,e,i),b=n.prevZ,S=n.nextZ;for(;b&&b.z>=d&&S&&S.z<=y;){if(b.x>=u&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&hr(o,h,l,f,c,p,b.x,b.y)&&Ue(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=u&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&hr(o,h,l,f,c,p,S.x,S.y)&&Ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=d;){if(b.x>=u&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&hr(o,h,l,f,c,p,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=y;){if(S.x>=u&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&hr(o,h,l,f,c,p,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function gy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!dl(s,r)&&Jd(s,i,i.next,r)&&_a(s,r)&&_a(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ya(i),ya(i.next),i=n=r),i=i.next}while(i!==n);return ws(i)}function xy(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ey(a,o)){let l=Kd(a,o);a=ws(a,a.next),l=ws(l,l.next),va(a,t,e,i,s,r,0),va(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function vy(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Zd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Ty(c));for(s.sort(_y),r=0;r<s.length;r++)e=yy(s[r],e);return e}function _y(n,t){return n.x-t.x}function yy(n,t){let e=My(n,t);if(!e)return t;let i=Kd(e,n);return ws(i,i.next),ws(e,e.next)}function My(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&hr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),_a(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&by(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function by(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function Sy(n,t,e,i){let s=n;do s.z===0&&(s.z=Gh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wy(s)}function wy(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function Gh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ty(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ey(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ay(n,t)&&(_a(n,t)&&_a(t,n)&&Ry(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||dl(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function dl(n,t){return n.x===t.x&&n.y===t.y}function Jd(n,t,e,i){let s=Ro(Ue(n,t,e)),r=Ro(Ue(n,t,i)),a=Ro(Ue(e,i,n)),o=Ro(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&Ao(n,e,t)||r===0&&Ao(n,i,t)||a===0&&Ao(e,n,i)||o===0&&Ao(e,t,i))}function Ao(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ro(n){return n>0?1:n<0?-1:0}function Ay(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _a(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function Ry(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Kd(n,t){let e=new Wh(n.i,n.x,n.y),i=new Wh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function vd(n,t,e,i){let s=new Wh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ya(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var qi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];_d(t),yd(i,t);let a=t.length;e.forEach(_d);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yd(i,e[l]);let o=dy.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _d(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var sl=class n extends Le{constructor(t=new Ss([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Iy,b,S=!1,L,E,I,D;d&&(b=d.getSpacedPoints(h),S=!0,p=!1,L=d.computeFrenetFrames(h,!1),E=new N,I=new N,D=new N),p||(m=0,u=0,g=0,x=0);let w=o.extractPoints(c),M=w.shape,R=w.holes;if(!qi.isClockWise(M)){M=M.reverse();for(let at=0,gt=R.length;at<gt;at++){let P=R[at];qi.isClockWise(P)&&(R[at]=P.reverse())}}let B=qi.triangulateShape(M,R),Y=M;for(let at=0,gt=R.length;at<gt;at++){let P=R[at];M=M.concat(P)}function j(at,gt,P){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(gt,P)}let J=M.length,lt=B.length;function K(at,gt,P){let Ft,Q,It,A=at.x-gt.x,H=at.y-gt.y,k=P.x-at.x,v=P.y-at.y,_=A*A+H*H,z=A*v-H*k;if(Math.abs(z)>Number.EPSILON){let W=Math.sqrt(_),$=Math.sqrt(k*k+v*v),X=gt.x-H/W,ft=gt.y+A/W,ct=P.x-v/$,ht=P.y+k/$,St=((ct-X)*v-(ht-ft)*k)/(A*v-H*k);Ft=X+A*St-at.x,Q=ft+H*St-at.y;let ot=Ft*Ft+Q*Q;if(ot<=2)return new dt(Ft,Q);It=Math.sqrt(ot/2)}else{let W=!1;A>Number.EPSILON?k>Number.EPSILON&&(W=!0):A<-Number.EPSILON?k<-Number.EPSILON&&(W=!0):Math.sign(H)===Math.sign(v)&&(W=!0),W?(Ft=-H,Q=A,It=Math.sqrt(_)):(Ft=A,Q=H,It=Math.sqrt(_/2))}return new dt(Ft/It,Q/It)}let vt=[];for(let at=0,gt=Y.length,P=gt-1,Ft=at+1;at<gt;at++,P++,Ft++)P===gt&&(P=0),Ft===gt&&(Ft=0),vt[at]=K(Y[at],Y[P],Y[Ft]);let Rt=[],Lt,Zt=vt.concat();for(let at=0,gt=R.length;at<gt;at++){let P=R[at];Lt=[];for(let Ft=0,Q=P.length,It=Q-1,A=Ft+1;Ft<Q;Ft++,It++,A++)It===Q&&(It=0),A===Q&&(A=0),Lt[Ft]=K(P[Ft],P[It],P[A]);Rt.push(Lt),Zt=Zt.concat(Lt)}for(let at=0;at<m;at++){let gt=at/m,P=u*Math.cos(gt*Math.PI/2),Ft=g*Math.sin(gt*Math.PI/2)+x;for(let Q=0,It=Y.length;Q<It;Q++){let A=j(Y[Q],vt[Q],Ft);xt(A.x,A.y,-P)}for(let Q=0,It=R.length;Q<It;Q++){let A=R[Q];Lt=Rt[Q];for(let H=0,k=A.length;H<k;H++){let v=j(A[H],Lt[H],Ft);xt(v.x,v.y,-P)}}}let ue=g+x;for(let at=0;at<J;at++){let gt=p?j(M[at],Zt[at],ue):M[at];S?(I.copy(L.normals[0]).multiplyScalar(gt.x),E.copy(L.binormals[0]).multiplyScalar(gt.y),D.copy(b[0]).add(I).add(E),xt(D.x,D.y,D.z)):xt(gt.x,gt.y,0)}for(let at=1;at<=h;at++)for(let gt=0;gt<J;gt++){let P=p?j(M[gt],Zt[gt],ue):M[gt];S?(I.copy(L.normals[at]).multiplyScalar(P.x),E.copy(L.binormals[at]).multiplyScalar(P.y),D.copy(b[at]).add(I).add(E),xt(D.x,D.y,D.z)):xt(P.x,P.y,f/h*at)}for(let at=m-1;at>=0;at--){let gt=at/m,P=u*Math.cos(gt*Math.PI/2),Ft=g*Math.sin(gt*Math.PI/2)+x;for(let Q=0,It=Y.length;Q<It;Q++){let A=j(Y[Q],vt[Q],Ft);xt(A.x,A.y,f+P)}for(let Q=0,It=R.length;Q<It;Q++){let A=R[Q];Lt=Rt[Q];for(let H=0,k=A.length;H<k;H++){let v=j(A[H],Lt[H],Ft);S?xt(v.x,v.y+b[h-1].y,b[h-1].x+P):xt(v.x,v.y,f+P)}}}et(),pt();function et(){let at=s.length/3;if(p){let gt=0,P=J*gt;for(let Ft=0;Ft<lt;Ft++){let Q=B[Ft];kt(Q[2]+P,Q[1]+P,Q[0]+P)}gt=h+m*2,P=J*gt;for(let Ft=0;Ft<lt;Ft++){let Q=B[Ft];kt(Q[0]+P,Q[1]+P,Q[2]+P)}}else{for(let gt=0;gt<lt;gt++){let P=B[gt];kt(P[2],P[1],P[0])}for(let gt=0;gt<lt;gt++){let P=B[gt];kt(P[0]+J*h,P[1]+J*h,P[2]+J*h)}}i.addGroup(at,s.length/3-at,0)}function pt(){let at=s.length/3,gt=0;Ct(Y,gt),gt+=Y.length;for(let P=0,Ft=R.length;P<Ft;P++){let Q=R[P];Ct(Q,gt),gt+=Q.length}i.addGroup(at,s.length/3-at,1)}function Ct(at,gt){let P=at.length;for(;--P>=0;){let Ft=P,Q=P-1;Q<0&&(Q=at.length-1);for(let It=0,A=h+m*2;It<A;It++){let H=J*It,k=J*(It+1),v=gt+Ft+H,_=gt+Q+H,z=gt+Q+k,W=gt+Ft+k;Jt(v,_,z,W)}}}function xt(at,gt,P){l.push(at),l.push(gt),l.push(P)}function kt(at,gt,P){Yt(at),Yt(gt),Yt(P);let Ft=s.length/3,Q=y.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);ne(Q[0]),ne(Q[1]),ne(Q[2])}function Jt(at,gt,P,Ft){Yt(at),Yt(gt),Yt(Ft),Yt(gt),Yt(P),Yt(Ft);let Q=s.length/3,It=y.generateSideWallUV(i,s,Q-6,Q-3,Q-2,Q-1);ne(It[0]),ne(It[1]),ne(It[3]),ne(It[1]),ne(It[2]),ne(It[3])}function Yt(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function ne(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Py(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vh[s.type]().fromJSON(s)),new n(i,t.options)}},Iy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(p,1-g),new dt(x,1-d)]:[new dt(o,1-l),new dt(h,1-f),new dt(u,1-g),new dt(m,1-d)]}};function Py(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ts=class n extends Le{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new N,g=new dt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*a;u.x=f*Math.cos(d),u.y=f*Math.sin(d),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=p}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let y=d+m,b=y,S=y+i+1,L=y+i+2,E=y+1;o.push(b,S,E),o.push(S,L,E)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rl=class n extends Le{constructor(t=new Ss([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(a,2));function c(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,g=p.holes;qi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];qi.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=qi.triangulateShape(u,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];u=u.concat(y)}for(let m=0,d=u.length;m<d;m++){let y=u[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,d=x.length;m<d;m++){let y=x[m],b=y[0]+f,S=y[1]+f,L=y[2]+f;i.push(b,S,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ly(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Ly(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ma=class n extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,p=new N,u=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let y=[],b=d/i,S=0;d===0&&a===0?S=.5/e:d===i&&l===Math.PI&&(S=-.5/e);for(let L=0;L<=e;L++){let E=L/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(E+S,1-b),y.push(c++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){let b=h[d][y+1],S=h[d][y],L=h[d+1][y],E=h[d+1][y+1];(d!==0||a>0)&&u.push(b,S,E),(d!==i-1||l<Math.PI)&&u.push(S,L,E)}this.setIndex(u),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var al=class n extends Le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new N,f=new N,p=new N;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let x=g/s*r,m=u/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,d=(s+1)*(u-1)+g,y=(s+1)*u+g;a.push(x,m,y),a.push(m,d,y)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ba=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Es=class extends ba{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Co(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xh=class extends Tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xf:r=t,o=2*e-i;break;case vf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xf:a=t,l=2*i-e;break;case vf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,y=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,b=(-1-u)*m+(1.5+u)*x+.5*g,S=u*m-u*x;for(let L=0;L!==o;++L)r[L]=d*a[h+L]+y*a[c+L]+b*a[l+L]+S*a[f+L];return r}},$h=class extends Tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},qh=class extends Tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Co(e,this.TimeBufferType),this.values=Co(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Co(t.times,Array),values:Co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case gh:e=this.InterpolantFactoryMethodLinear;break;case Kl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return gh;case this.InterpolantFactoryMethodSmooth:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,p=a*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=gh;var As=class extends ti{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=zo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Yh=class extends ti{};Yh.prototype.ValueTypeName="color";var Zh=class extends ti{};Zh.prototype.ValueTypeName="number";var Jh=class extends Tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},ol=class extends ti{InterpolantFactoryMethodLinear(t){return new Jh(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ti{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=zo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kh=class extends ti{};Kh.prototype.ValueTypeName="vector";var jh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Uy=new jh,Qh=class{constructor(t){this.manager=t!==void 0?t:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var tu=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Pc=new ge,Md=new N,bd=new N,eu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Md.setFromMatrixPosition(t.matrixWorld),e.position.copy(Md),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Sd=new ge,ea=new N,Lc=new N,nu=class extends eu{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ea.setFromMatrixPosition(t.matrixWorld),i.position.copy(ea),Lc.copy(i.position),Lc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Lc),i.updateMatrixWorld(),s.makeTranslation(-ea.x,-ea.y,-ea.z),Sd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd)}},ll=class extends tu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var pu="\\[\\]\\.:\\/",Ny=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",zy="[^"+pu.replace("\\.","")+"]",Fy=/((?:WC+[\/:])*)/.source.replace("WC",mu),Oy=/(WCOD+)?/.source.replace("WCOD",zy),By=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Vy=new RegExp("^"+Fy+Oy+By+ky+"$"),Hy=["material","materials","bones","map"],iu=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(t){let e=Vy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=iu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var wd=new ge,cl=class{constructor(t,e,i=0,s=1/0){this.ray=new ca(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(t,e=!0,i=[]){return su(t,this,i,e),i.sort(Td),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)su(t[s],this,i,e);return i.sort(Td),i}};function Td(n,t){return n.distance-t.distance}function su(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)su(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Gy=n=>{let t=1-1.088*Math.min(n,8)/64;for(let e=0;e<6;e++)t*=t;return .009951+.108*t},jd={wide:{corner:.13,side:.142},normal:{corner:.115,side:.128},tight:{corner:.107,side:.12}},ui=(n,t,e=0,i=0)=>Math.sqrt(n*n+t*t+e*e+i*i),pl=n=>Math.round(n*1e6)/1e6,xu={};function Ii(n="normal"){if(xu[n])return xu[n];let t=jd[n]||jd.normal,e=t.corner/Math.SQRT2,i=t.side/2,s=[],r=[],a=.06,o=38*Math.PI/180,l=74*Math.PI/180,c=pl(Math.cos(o)*a),h=pl(Math.sin(o)*a),f=pl(Math.cos(l)*.05),p=pl(Math.sin(l)*.05),u=y=>{r.push(y);for(let b=0;b<3;b++)s.push([...y[b],...y[b+1]])};for(let y of[-1,1])for(let b of[-1,1])u([[b*(i-f),y*(.56+p)],[b*i,y*.56],[b*(1.12-e),y*.56],[b*(1.12-e+c),y*(.56+h)]]);for(let y of[-1,1])u([[y*(1.12+h),-(.56-e+c)],[y*1.12,-(.56-e)],[y*1.12,.56-e],[y*(1.12+h),.56-e+c]]);let g=.0555,x=t.side*.45,m=(.042+g)/Math.SQRT2-e/2,d=[];for(let y of[-1,0,1])for(let b of[-1,1])d.push(y?{x:y*(1.12+m),z:b*(.56+m),r:g,mx:y*(1.12-e/2),mz:b*(.56-e/2)}:{x:0,z:b*(.56+x+.005),r:x,mx:0,mz:b*.56});return xu[n]={segs:s,cush:r,pockets:d,size:n,m:e,s:i}}var ke=(n,t,e,i=0)=>({id:n,x:t,z:e,out:i});function Is(n,t,e=0,i=0,s=0){let r=Math.cos(n),a=Math.sin(n),o=Math.cos(s),l=Math.sin(s),c=[r*o,-l,a*o],h=[-a,0,r],f=[r*l,o,a*l],p=Math.sqrt(Math.max(0,1-e*e-i*i)),u=[0,1,2].map(x=>e*h[x]+i*f[x]-p*c[x]),g=5*t/(2*.028575);return{vx:r*t*o,vz:a*t*o,wx:g*(u[1]*c[2]-u[2]*c[1]),wy:g*(u[2]*c[0]-u[0]*c[2]),wz:g*(u[0]*c[1]-u[1]*c[0])}}var Wy=([n,t,e])=>n===e?n>0?"X+":"X-":t>0?"Z+":"Z-",Sa=8;function ei(n,t,e,i={}){let s=Ii(e),r=n.length,a=!i.fast,o=n.map(L=>({id:L.id,x:L.x,z:L.z,y:0,out:L.out,vx:0,vz:0,wx:0,wy:0,wz:0,q:L.q?[...L.q]:[0,0,0,1],fall:0,live:!1})),l=o.find(L=>L.id===0),c=[],h=[],f=[],p=new Set,u=null,g=0,x=null,m=!1;Object.assign(l,t.s||Is(t.ang,t.v,t.a,t.b,t.el)),l.live=!0;let d=()=>{let L=new Float32Array(r*Sa);o.forEach((E,I)=>{L.set([E.x,E.y,E.z,...E.q,E.out&&!E.fall?1:0],I*Sa)}),h.push(L)};a&&d();let y=0,b=1/60,S=i.max||60;for(;y<S;){let L=0,E=!1;for(let w of o)if(w.live){E=!0;let M=w.vx*w.vx+w.vz*w.vz;M>L&&(L=M)}if(!E&&!o.some(w=>w.fall))break;let I=L>9?3:1,D=.001/I;for(let w=0;w<I;w++){for(let M of o)M.live&&Xy(M,D);for(let M of o){if(!M.live||M.out)continue;if(Math.abs(M.x)>1.12-.028575||Math.abs(M.z)>.56-.028575){let q=null;for(let B of s.pockets)(M.x-B.x)**2+(M.z-B.z)**2<B.r*B.r&&(q=B);if(!q&&(Math.abs(M.x)>1.12+.07||Math.abs(M.z)>.56+.09)&&(q=s.pockets.reduce((B,Y)=>ui(M.x-B.x,M.z-B.z)<ui(M.x-Y.x,M.z-Y.z)?B:Y)),q){M.out=1,M.fall=1e-6,M.px=q.x,M.pz=q.z,f.push({id:M.id,p:s.pockets.indexOf(q),t:y}),c.push({t:y,k:"pot",v:ui(M.vx,M.vz)});continue}for(let B=0;B<s.segs.length;B++){let Y=$y(M,s.segs[B]);Y>0&&(Y>.03&&c.push({t:y,k:"rail",v:Y,id:M.id,w:Wy(s.segs[B-B%3+1])}),p.add(M.id),u&&(m=!0))}}}for(let M=0;M<r;M++){let R=o[M];if(!R.out)for(let q=M+1;q<r;q++){let B=o[q];if(B.out||!R.live&&!B.live)continue;let Y=B.x-R.x,j=B.z-R.z,J=Y*Y+j*j;if(J>=4*.028575*.028575||J===0)continue;let lt=Jy(R,B,Y,j,Math.sqrt(J),D,o);if(lt>0&&(lt>.02&&c.push({t:y,k:"ball",v:lt,a:R.id,b:B.id}),!u&&(R===l||B===l))){u=R===l?B.id:R.id,g=y;let K=R===l?B:R;if((K.vx||K.vz)&&(x=Math.atan2(K.vz,K.vx)),i.stop)return{dir:x}}}}for(let M of o)M.fall&&(M.fall+=D,M.x+=M.vx*D,M.z+=M.vz*D,M.vx+=((M.px-M.x)*60-M.vx*9)*D,M.vz+=((M.pz-M.z)*60-M.vz*9)*D,M.y=-Math.min(.17,4.9*M.fall*M.fall),Qd(M,D),M.fall>.3&&(M.fall=0,M.live=!1,M.vx=M.vz=0));y+=D}if(a)for(;y>=b;)d(),b+=1/60}return a&&d(),{balls:o.map(L=>({id:L.id,x:L.x,z:L.z,out:L.out,q:L.q})),frames:h,ev:c,first:u,firstT:g,dir:x,potted:f,rails:[...p],railAfter:m,t:y}}function Qd(n,t){let[e,i,s,r]=n.q,a=t/2,o=n.wx*a,l=n.wy*a,c=n.wz*a,h=e+o*r+l*s-c*i,f=i+l*r+c*e-o*s,p=s+c*r+o*i-l*e,u=r-o*e-l*i-c*s,g=1/ui(h,f,p,u);n.q[0]=h*g,n.q[1]=f*g,n.q[2]=p*g,n.q[3]=u*g}function Xy(n,t){if(n.out)return;let e=n.vx+n.wz*.028575,i=n.vz-n.wx*.028575,s=ui(e,i);if(s>1e-4){let a=Math.min(1.9620000000000002*t,s*2/7),o=-e/s*a,l=-i/s*a;n.vx+=o,n.vz+=l,n.wz+=5*o/(2*.028575),n.wx-=5*l/(2*.028575)}if(s<.01){let a=ui(n.vx,n.vz),o=.013*9.81*t;if(a<=o)n.vx=n.vz=n.wx=n.wz=0;else{let l=1-o/a;n.vx*=l,n.vz*=l,n.wz=-n.vx/.028575,n.wx=n.vz/.028575}}let r=11*t;n.wy=Math.abs(n.wy)<=r?0:n.wy-Math.sign(n.wy)*r,n.x+=n.vx*t,n.z+=n.vz*t,Qd(n,t),!n.vx&&!n.vz&&!n.wx&&!n.wz&&!n.wy&&(n.live=!1)}function $y(n,[t,e,i,s]){let r=i-t,a=s-e,o=Math.max(0,Math.min(1,((n.x-t)*r+(n.z-e)*a)/(r*r+a*a))),l=n.x-t-o*r,c=n.z-e-o*a,h=ui(l,c);if(h>=.028575||h===0)return 0;let f=l/h,p=c/h;n.x+=f*(.028575-h),n.z+=p*(.028575-h);let u=n.vx*f+n.vz*p;if(u>=0)return 0;let g=n.vx*p-n.vz*f,x=-u,m=n.wx*p-n.wz*f,d=-(n.wx*f+n.wz*p),y=n.wy,b=2*.635-1,S=Math.sqrt(1-b*b),L=x/90,E=5/(2*.028575),I=.8-.02*Math.max(0,x-2.5),D=0,w=-1;for(let M=0;M<1200;M++){let R=g+d*.028575*b-y*.028575*S,q=-x*b+m*.028575,B=Math.sqrt(R*R+q*q)||1,Y=g-d*.028575,j=x+m*.028575,J=Math.sqrt(Y*Y+j*j)||1,lt=.14*R/B,K=.14*q/B,vt=Math.max(0,b+K*S),Rt=.2*Y/J*vt,Lt=.2*j/J*vt,Zt=x;if(g-=(lt+Rt)*L,x-=(S-b*K+Lt)*L,m-=E*(K+Lt)*L,d-=E*(lt*b-Rt)*L,y+=E*lt*S*L,D+=Math.abs(Zt+x)/2*S*L,w<0&&x<=0)w=D*I*I,D=0;else if(w>=0&&D>=w)break}return n.vx=g*p-x*f,n.vz=-g*f-x*p,n.wx=m*p-d*f,n.wz=-m*f-d*p,n.wy=y,-u}var qy=3e9,vu=4e-6,Yy=.115;function Zy(n,t,e){let i=[t,e];for(let l=0;l<i.length;l++)for(let c of n)!c.out&&!i.includes(c)&&(c.x-i[l].x)**2+(c.z-i[l].z)**2<(2*.028575+7e-4)**2&&i.push(c);if(i.length<3)return!1;let s=i.length,r=[],a=Yy/Math.max(.15,ui(t.vx-e.vx,t.vz-e.vz));for(let l=0;l<s;l++)for(let c=l+1;c<s;c++)(i[l].x-i[c].x)**2+(i[l].z-i[c].z)**2<(2*.028575+.012)**2&&r.push([i[l],i[c]]);let o=0;for(let l=0;l<1500&&o<60;l++){let c=!1;for(let[h,f]of r){let p=f.x-h.x,u=f.z-h.z,g=p*p+u*u;if(g>=4*.028575*.028575)continue;c=!0;let x=Math.sqrt(g),m=2*.028575-x,d=p/x,y=u/x,b=(h.vx-f.vx)*d+(h.vz-f.vz)*y,S=Math.max(0,qy*m*Math.sqrt(m)*(1+a*b))*vu;h.vx-=d*S,h.vz-=y*S,f.vx+=d*S,f.vz+=y*S}for(let h of i)h.x+=h.vx*vu,h.z+=h.vz*vu;o=c?0:o+1}for(let l of i)(l.vx||l.vz)&&(l.live=!0);return!0}function Jy(n,t,e,i,s,r,a){let o=t.vx-n.vx,l=t.vz-n.vz,c=o*o+l*l,h=e*o+i*l,f=0;h<0&&c>1e-8&&(f=Math.min(r,(-h-Math.sqrt(Math.max(0,h*h-c*(s*s-4*.028575*.028575))))/-c),f>0||(f=0),n.x-=n.vx*f,n.z-=n.vz*f,t.x-=t.vx*f,t.z-=t.vz*f,e=t.x-n.x,i=t.z-n.z,s=Math.sqrt(e*e+i*i));let p=e/s,u=i/s,g=Math.max(0,2*.028575-s)/2+1e-7;n.x-=p*g,n.z-=u*g,t.x+=p*g,t.z+=u*g;let x=(n.vx-t.vx)*p+(n.vz-t.vz)*u;if(x<=0)return 0;if(x>.15&&Zy(a,n,t))return x;let m=(1+.93)/2*x,d=-u,y=p,b=(n.vx-t.vx)*d+(n.vz-t.vz)*y-.028575*(n.wy+t.wy),S=.028575*((n.wz+t.wz)*p-(n.wx+t.wx)*u),L=ui(b,S);if(n.vx-=p*m,n.vz-=u*m,t.vx+=p*m,t.vz+=u*m,L>1e-6){let E=Math.min(Gy(L)*m,L/7),I=b/L*E,D=S/L*E,w=5/(2*.028575);n.vx-=d*I,n.vz-=y*I,t.vx+=d*I,t.vz+=y*I,n.wy+=w*I,t.wy+=w*I;let M=-w*D;n.wz+=M*p,n.wx-=M*u,t.wz+=M*p,t.wx-=M*u}return n.x+=n.vx*f,n.z+=n.vz*f,t.x+=t.vx*f,t.z+=t.vz*f,n.live=t.live=!0,x}function Ki(n,t,e,i,s){let r=Math.cos(i),a=Math.sin(i),o=9,l=null;for(let f of n){if(f.out||!f.id)continue;let p=f.x-t,u=f.z-e,g=p*r+u*a;if(g<=0)continue;let x=p*p+u*u-g*g,m=4*.028575*.028575;if(x>=m)continue;let d=g-Math.sqrt(m-x);d<o&&(o=d,l=f.id)}let c=(f,p,u)=>u>0?(f-.028575-p)/u:u<0?(-f+.028575-p)/u:9,h=Math.min(c(1.12,t,r),c(.56,e,a));return l===null||h<o?{d:Math.max(0,h),id:null,x:t+r*h,z:e+a*h}:{d:o,id:l,x:t+r*o,z:e+a*o}}var ml=(n,t,e)=>Math.abs(t)<=1.12-.028575-1e-6&&Math.abs(e)<=.56-.028575-1e-6&&!n.some(i=>i.id&&!i.out&&(i.x-t)**2+(i.z-e)**2<4.04*.028575*.028575),_u=80/57.3;function yu(n,t,e,i=0,s=0){let r=-Math.cos(e),a=-Math.sin(e),o=t.x-a*-i*.028575,l=t.z+r*-i*.028575,c=.028575+s*.028575,h=.03,f=u=>.0066+.0057*Math.min(1.45,u),p=Math.min(r>0?(1.12-o)/r:r<0?(-1.12-o)/r:9,a>0?(.56-l)/a:a<0?(-.56-l)/a:9);for(let[u,g]of[[0,.0365],[.011,.0435],[.05,.0475]]){let x=Math.max(.012,p+u);x<1.45&&(h=Math.max(h,Math.atan2(g+.002+f(x)-c,x)))}for(let u of n){if(u.out||u.id===t.id)continue;let g=u.x-o,x=u.z-l,m=g*r+x*a,d=g*a-x*r;if(m<=0||m>1.5)continue;let y=(.028575+f(m)+.0015)**2-d*d;if(y<=0)continue;let b=ui(m,c-.028575);h=Math.max(h,Math.atan2(.028575-c,m)+Math.asin(Math.min(1,Math.sqrt(y)/b)))}return Math.min(_u,h)}var gl=(n,t,e)=>new N(n,t,e),Ky=2.2,tp=-.8,Ar={tee:{n:"تيشيرت",c:[15921386,2237739,11740714,2052008,2059077,14260764]},shirt:{n:"قميص",c:[3885675,15921386,2500654,7021104,4151877,10122832]},stripe:{n:"مقلّم",c:[16777215,16758944,10469631]},jacket:{n:"جاكيت",c:[16777215,16767400,10335456]},suit:{n:"بدلة",c:[16777215,9414360,14201994]},thobe:{n:"ثوب وشماغ",c:[11736605,16052198],cn:["شماغ أحمر","غترة بيضا"]}},bu={short02:"قصير",short01:"كثيف",short04:"مرجّع"},sp=[16771544,14726284,12158048,8213048],rp=[15713184,13605488,10447944,6701096];var ep=(n,t,e)=>t.includes(n)?n:e,np=(n,t)=>Number.isInteger(n)&&n>=0&&n<t?n:0,Ps=(n,t=0)=>{n=n&&typeof n=="object"?n:{o:["tee","shirt","jacket","stripe"][t%4],c:[3,0,0,0][t%4],h:["short02","short04","short01","short02"][t%4],b:t%2?0:1,s:1};let e=ep(n.o,Object.keys(Ar),"tee");return{o:e,c:np(n.c,Ar[e].c.length),h:ep(n.h,Object.keys(bu),"short02"),b:n.b?1:0,s:np(n.s,sp.length)}},Mu=new Map,ap=(n,t)=>{let e=Mu.get(n);return e||(e=t(),Mu.set(n,e),e.catch(()=>Mu.delete(n))),e},ip=n=>ap("b"+n,async()=>{let t="DecompressionStream"in window,e=`img/man-${n}.bin${t?".gz":""}?v=1`,i=await fetch(e);if(!i.ok)throw 0;let s=await(t?new Response(i.body.pipeThrough(new DecompressionStream("gzip"))):i).arrayBuffer(),r=new Uint32Array(s,0,1)[0],a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r))),o=h=>h+(-h&3),l={},c=4+r;for(let[h,f,p]of a){let u=new Le,g=(b,S,L)=>{let E=new Ne(new b(s,c,f*S),S,!0);return c+=f*S*b.BYTES_PER_ELEMENT,E},x=g(Int16Array,3),m=g(Int16Array,3),d=g(Int8Array,3),y=g(Int8Array,3);u.setAttribute("position",x),u.setAttribute("normal",d),u.setAttribute("uv",g(Uint16Array,2)),c=o(c),u.setIndex(new Ne(new Uint16Array(s,c,p),1)),c=o(c+p*2),u.morphAttributes.position=[m],u.morphAttributes.normal=[y],u.boundingSphere=new Bn(gl(0,.42,.1),.75),l[h]=u}return l}),jy=n=>ap("t"+n,()=>new Promise((t,e)=>{let i=new Image;i.onload=()=>{let s=new en(i);s.colorSpace=je,s.anisotropy=4,s.needsUpdate=!0,t(s)},i.onerror=e,i.src=`img/man-${n}.webp?v=1`})),Qy=n=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.fillStyle="#f4efe6",e.fillRect(0,0,128,128),n!==16052198){e.fillStyle="#b3161d";for(let s=0;s<4;s++)for(let r=0;r<4;r++)(r+s)%2&&(e.fillRect(r*32+3,s*32+3,26,26),e.fillRect(r*32-4,s*32+12,40,8),e.fillRect(r*32+12,s*32-4,8,40))}let i=new wr(t);return i.colorSpace=je,i.anisotropy=4,i.wrapS=i.wrapT=Cn,i.repeat.set(17,13),i};async function tM(n,t){let e=Ar[n.o],i=n.o==="thobe",s=[n.b?"beard":"skin","eye","brow",n.o+"-s",...i?[]:[n.o,n.h]],[r,a,...o]=await Promise.all([ip("head"),ip(n.o),...s.map(jy)]),l=Object.fromEntries(s.map((d,y)=>[d,o[y]])),c=new nn,h=new nn;h.scale.setScalar(Ky),c.add(h);let f=[],p=(d,y=16777215,b={})=>{let S=new ba({map:d,color:y,roughness:.92,envMapIntensity:1.25,...b});return f.push(S),S},u=(d,y)=>{if(!d)return;let b=new Qt(d,y);b.morphTargetInfluences=[0],h.add(b)},g=p(l[s[0]],sp[n.s],{roughness:.62}),x={alphaTest:.35,side:tn};if(u(r.skin,g),u(a.arms,g),u(r.eyes,p(l.eye,16777215,{roughness:.25})),u(r.brow,p(l.brow,2365972,{alphaTest:.3})),i){let d=Qy(e.c[n.c]);f.push(d),u(a.top,p(null,15789283,{side:tn})),u(a.ghutra,p(d,16777215,{side:tn})),u(a.agal,p(null,855052))}else u(a.top,p(l[n.o],e.c[n.c],{side:tn})),u(a.legs,p(l[n.o],n.o==="suit"?e.c[n.c]:16777215)),u(r[n.h],p(l[n.h],7234138,{...x,roughness:.7}));u(a.shoes,p(l[n.o+"-s"],16777215,{roughness:.55}));let m=t.clone();return m.visible=!0,m.position.set(-.232,1.475,.374),m.rotation.set(0,0,0),c.add(m),{g:c,body:h,cue:m,free(){f.forEach(d=>d.dispose())}}}function op(n,t,e,i,s,r){let a=new Map,o=JSON.stringify,l=(u,g)=>Math.atan2(Math.sin(g-u),Math.cos(g-u)),c=null,h=u=>{u.m&&(n.remove(u.m.g),u.m.free(),u.m=null)},f=(u,g)=>{let x=o(g);u.k!==x&&(u.k=x,tM(g,e()).then(m=>{if(u.k!==x||!a.has(u.id))return m.free();h(u),u.m=m,m.g.visible=!1,n.add(m.g),r()}).catch(()=>{u.k="",setTimeout(()=>a.get(u.id)===u&&!u.k&&f(u,g),5e3)}))},p=({c:u,ang:g})=>{let x=Math.cos(g),m=Math.sin(g),d=m,y=-x,b=1.28,S=I=>[u.x-x*I+d*.145,u.z-m*I+y*.145];for(;b<1.63;){let[I,D]=S(b-.27);if(Math.abs(I)>i+.2||Math.abs(D)>s+.2)break;b+=.02}let[L,E]=S(b);return{x:L,z:E,r:Math.atan2(x,m)}};return{men:a,person(u,g,x,m,d,y){let b=a.get(u);return b||(b={id:u,x:g,z:x,r:Math.atan2(-g,-x),b:0,k:""},a.set(u,b)),Object.assign(b,{tx:g,tz:x,n:m,face:y}),f(b,d),b},shooter(u,g){c=u&&a.has(u)?{id:u,...g}:null},ready(u){let g=a.get(u);return!g||!g.m||g.b>.85},step(u){let g=!1,x=1-Math.exp(-u*5);for(let m of a.values()){let d=c?.id===m.id?p(c):null,y=d?d.x:m.tx,b=d?d.z:m.tz,S=Math.hypot(y-m.x,b-m.z),L=d&&S<.3?1:0;if(S>.004)if(g=!0,S<.45||m.face!=null){let R=1-Math.exp(-u*8);m.x+=(y-m.x)*R,m.z+=(b-m.z)*R}else{let R=Math.atan2(m.z/(s+.2),m.x/(i+.2)),q=Math.atan2(b/(s+.2),y/(i+.2)),B=Math.hypot(m.x/(i+.2),m.z/(s+.2)),Y=Math.hypot(y/(i+.2),b/(s+.2)),j=l(R,q),J=R+Math.sign(j)*Math.min(Math.abs(j),1.9*u),lt=B+(Math.max(Y,Math.abs(j)>.5?1.32:1.1)-B)*x;m.x=Math.cos(J)*lt*(i+.2),m.z=Math.sin(J)*lt*(s+.2)}let E=m.face!=null?m.face:L||d&&S<.6?d.r:Math.atan2(-m.x,-m.z),I=l(m.r,E);Math.abs(I)>.002&&(g=!0,m.r+=I*(1-Math.exp(-u*(m.b>.5?14:8))));let D=m.b+Math.max(-u*2.6,Math.min(u*2.6,L-m.b));D!==m.b&&(g=!0,m.b=D);let w=m.m;if(!w)continue;let M=m.b*m.b*(3-2*m.b);for(let R of w.body.children)R.morphTargetInfluences[0]=M;w.cue.visible=m.b<.05,w.g.position.set(m.x,tp,m.z),w.g.rotation.y=m.r,w.g.visible=Math.hypot(t.position.x-m.x,t.position.z-m.z)>(t.position.y>1.3?.2:.6)&&(t.near<.1||gl(m.x,.9-.32*m.b,m.z).sub(t.position).dot(t.getWorldDirection(gl()))>t.near+.1)}return g},tags(){let u=[];for(let[g,x]of a){if(!x.m?.g.visible||!x.n)continue;let m=Math.sin(x.r),d=Math.cos(x.r),y=gl(x.x+(m*.48+d*-.2)*x.b,tp+1.9-x.b*.36,x.z+(d*.48+m*.2)*x.b).project(t);y.z<1&&Math.abs(y.x)<1.1&&Math.abs(y.y)<1.1&&u.push({id:g,n:x.n,x:(y.x+1)/2,y:(1-y.y)/2})}return u},leave(u){for(let[g,x]of a)(!u||g===u)&&(a.delete(g),h(x));(!u||c?.id===u)&&(c=null)}}}var Su=()=>({value:Array.from({length:16},()=>new pe)}),Ze={uRf:{value:1},uC:Su(),uY:Su(),uZ:Su(),uB:{value:Array.from({length:16},()=>new pe)},uN:{value:16},uLp:{value:[new N,new N,new N]},uLc:{value:new qt},uAm:{value:new qt},uSoft:{value:9},uCl:{value:new qt},uFelt:{value:null},uPk:{value:Array.from({length:6},()=>new N)}},lp=`
uniform vec4 uB[16];uniform vec3 uLp[3];uniform vec3 uLc,uAm,uCl;uniform float uSoft;uniform vec3 uPk[6];
float ballAO(vec3 p,vec3 n){float a=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05||l2<b.w*b.w*1.03&&dot(n,d)<0.)continue;float l=sqrt(l2);a*=1.-clamp(dot(n,d)/l,0.,1.)*min(1.,b.w*b.w/l2)*.96;}return a;}
// نفس نتيجة ballAO و ballSh للمبات الثلاث، بدورة وحدة. الكور الموجودة أول القائمة
vec4 ballAll(vec3 p,vec3 n){vec3 r0=normalize(uLp[0]-p),r1=normalize(uLp[1]-p),r2=normalize(uLp[2]-p);vec4 o=vec4(1.);for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05)continue;float w2=b.w*b.w;
 if(!(l2<w2*1.03&&dot(n,d)<0.))o.w*=1.-clamp(dot(n,d)/sqrt(l2),0.,1.)*min(1.,w2/l2)*.96;
 if(l2<=.045){vec3 q=-vec3(dot(d,r0),dot(d,r1),dot(d,r2)),h=q*q-(l2-w2),e=-b.w+sqrt(max(vec3(0.),w2-h)),t=-q-sqrt(max(vec3(0.),h));o.xyz*=mix(vec3(1.),smoothstep(vec3(-.12),vec3(1.),1.4*uSoft*e/max(t,vec3(1e-5))+.25),step(vec3(1e-5),t));}}return o;}
float ballSh(vec3 p,vec3 lp){vec3 rd=normalize(lp-p);float s=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 oc=p-b.xyz;float c2=dot(oc,oc);if(c2>.045)continue;float q=dot(oc,rd),c=c2-b.w*b.w,h=q*q-c;float d=-b.w+sqrt(max(0.,b.w*b.w-h)),t=-q-sqrt(max(0.,h));if(t>0.)s*=smoothstep(-.12,1.,1.4*uSoft*d/t+.25);}return s;}
`,eM="varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",cp=()=>new Dn({uniforms:{...Ze},vertexShader:eM,fragmentShader:lp+`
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
 gl_FragColor=vec4(c,1.);}`.replace(/L_/g,1.12.toFixed(4)).replace(/W_/g,.56.toFixed(4))}),nM=`uniform float uRf;uniform vec4 uC[16],uY[16],uZ[16];
vec4 ballRef(vec3 p,vec3 r,float px,out float ao){ao=1.;float tm=1e5,cv=0.;int id=-1;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float q=dot(d,r);if(q<=0.)continue;float l2=dot(d,d),w2=b.w*b.w,h2=l2-q*q;
 if(l2<.05)ao*=1.-q/sqrt(l2)*min(1.,w2/l2)*.96;if(h2>=w2||q>=tm)continue;tm=q;id=i;cv=smoothstep(0.,clamp(q*px,.0004,b.w*.6),b.w-sqrt(h2));}
 if(id<0)return vec4(0.);vec4 b=uB[id],k=uC[id];vec3 o=p-b.xyz;float q=dot(o,r);vec3 h=p+r*(-q-sqrt(max(0.,q*q-dot(o,o)+b.w*b.w))),n=(h-b.xyz)/b.w;
 float ny=abs(dot(n,uY[id].xyz)),nz=abs(dot(n,uZ[id].xyz)),e=clamp(tm*px/b.w,.02,.5);vec3 wh=vec3(.93,.875,.74),c=k.rgb;if(k.w>.5)c=mix(c,wh,smoothstep(.689-e,.689+e,ny));if(k.w>-.5)c=mix(c,wh,smoothstep(.857-e*.5,.857+e*.5,nz));
 float g=smoothstep(-1.,.35,n.y);vec3 li=uAm*3.,gl=vec3(0.),m=reflect(r,n);for(int i=0;i<3;i++){vec3 l=uLp[i]-h;float d2=dot(l,l);l/=sqrt(d2);li+=uLc*.92*max(0.,dot(n,l))/d2;gl+=uLc*smoothstep(.985,.998,dot(m,l));}
 return vec4(c*(li*mix(.22,1.,g)+uCl*uLc*.16*(1.-g))+gl*1.5,cv);}
`;function hp(n){let t=new Es({map:n,roughness:.16,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1,ior:1.52});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ze),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`+lp+nM).replace("#include <opaque_fragment>",`
 {vec3 n=normalize(vBn),v=normalize(cameraPosition-vBw),r=reflect(-v,n);float ao=ballAO(vBw,n);float g=smoothstep(-1.,.35,n.y);float gao=mix(.22,1.,g)*mix(.45,1.,ao);
 float up=smoothstep(-.75,.12,r.y);vec3 dfl=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse;
 float cr,nv=max(.08,dot(n,v));vec4 rf=vec4(0.);if(uRf>.5)rf=ballRef(vBw,r,distance(cameraPosition,vBw)*.085/nv,cr);else cr=ballAO(vBw,r);
 vec3 bounce=uCl*diffuseColor.rgb*uLc*.16*(1.-g)*ao;
 outgoingLight=dfl*gao+bounce+(outgoingLight-dfl-0.*n)*mix(.3,1.,up)*mix(.35,1.,cr)*(1.-rf.w)+rf.rgb*rf.w*(.115+.86*pow(1.-nv,5.));}
#include <opaque_fragment>`)},t}function wu(n,t={}){n&&(n.wrapS=n.wrapT=Cn);let e=new Es({map:n,roughness:.42,clearcoat:.85,clearcoatRoughness:.09,...t});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,Ze),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`).replace("#include <opaque_fragment>",`{vec3 dd=reflectedLight.directDiffuse,df=dd+reflectedLight.indirectDiffuse,sp=max(vec3(0.),outgoingLight-df);float side=smoothstep(.75,.2,vBn.y);
 df=mix(df,dd+diffuseColor.rgb*vec3(.2,.15,.1),side);sp=mix(sp,vec3(dot(sp,vec3(.33)))*.25,side);sp=sp/(1.+max(sp.r,max(sp.g,sp.b))*1.1);outgoingLight=df+sp;}
#include <opaque_fragment>`),n&&(i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`{float ax=abs(vBw.x)-${1.12.toFixed(3)},az=abs(vBw.z)-${.56.toFixed(3)};bool lng=az>ax;vec2 q=lng?vec2(vBw.x*.62+(vBw.z>0.?.37:0.),(vBw.z+vBw.y*sign(vBw.z)*-1.)*2.4):vec2(vBw.z*.62+(vBw.x>0.?.61:.13),(vBw.x+vBw.y*sign(vBw.x)*-1.)*2.4);vec4 t=texture2D(map,q);diffuseColor*=t;float mt=abs(ax-az);if(vBn.y>.5)diffuseColor.rgb*=mix(.45,1.,smoothstep(0.,.0016,mt));float un=smoothstep(-.02,-.2,vBw.y);diffuseColor.rgb*=1.-.6*un;}`))},e}var iM="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",xl=class{constructor(t){this.gl=t;let e=(r,a)=>{let o=new Qn(4,4,{type:Cs,samples:a||0,depthBuffer:!!r,minFilter:xn,magFilter:xn});return r&&(o.depthTexture=new br(4,4,Ai)),o};this.main=e(1,4),this.a=e(),this.b=e(),this.g1=e(),this.g2=e(),this.g3=e(),this.g4=e(),this.cam=new fa(-1,1,1,-1,0,1),this.quad=new Qt(new ci(2,2)),this.sc=new Sr,this.sc.add(this.quad),this.quad.frustumCulled=!1;let i=(r,a)=>new Dn({uniforms:Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{value:l}])),vertexShader:iM,fragmentShader:"varying vec2 vU;"+a,depthTest:!1,depthWrite:!1}),s="uniform sampler2D tD;uniform float n,f,zf,zr;float vz(vec2 u){float d=texture2D(tD,u).r;return n*f/(f-d*(f-n));}float coc(vec2 u){return clamp((vz(u)-zf)/zr,0.,1.);}";this.down=i({t:null,tD:null,n:0,f:0,zf:0,zr:1},s+"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;gl_FragColor=vec4(min(c,vec3(9.)),coc(vU));}"),this.blur=i({t:null,px:new dt,r:9},"uniform sampler2D t;uniform vec2 px;uniform float r;void main(){vec4 c=texture2D(t,vU);float R=c.a*r;vec3 s=c.rgb;float w=1.;if(R>.4)for(int i=1;i<20;i++){float k=float(i),q=sqrt(k/20.)*R,a=k*2.39996;vec4 e=texture2D(t,vU+vec2(cos(a),sin(a))*q*px);float g=smoothstep(q-1.5,q+.5,e.a*r);s+=e.rgb*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}"),this.bright=i({t:null},"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l)*min(1.,5./max(l,.01)),1.);}"),this.gauss=i({t:null,d:new dt},"uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+d*1.41).rgb+texture2D(t,vU-d*1.41).rgb)*.297;s+=(texture2D(t,vU+d*3.29).rgb+texture2D(t,vU-d*3.29).rgb)*.0945;s+=(texture2D(t,vU+d*5.2).rgb+texture2D(t,vU-d*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}"),this.fin=i({t:null,tB:null,tG:null,tH:null,tD:null,n:0,f:0,zf:0,zr:1,ex:1,tm:0,sat:1},s+`uniform sampler2D t,tB,tG,tH;uniform float ex,tm,sat;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(t,vU).rgb;vec4 b=texture2D(tB,vU);vec2 e=vec2(dFdx(vU.x),dFdy(vU.y))*.9;float k=0.;for(int i=0;i<4;i++){k+=smoothstep(.02,.2,coc(vU+(i==1?vec2(-1.,.4)*e:i==2?vec2(.4,1.)*e:i==0?vec2(-.4,-1.)*e:vec2(1.,-.4)*e)));}c=mix(c,b.rgb,k*.25);c+=texture2D(tG,vU).rgb*.1+texture2D(tH,vU).rgb*.16;
 vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));c=aces(c);c=pow(c,vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`)}size(t,e,i){let s=Math.round(t*i),r=Math.round(e*i);this.w=s,this.h=r,this.main.setSize(s,r);let a=o=>[Math.max(2,s>>o),Math.max(2,r>>o)];this.a.setSize(...a(1)),this.b.setSize(...a(1)),this.g1.setSize(...a(2)),this.g2.setSize(...a(2)),this.g3.setSize(...a(4)),this.g4.setSize(...a(4))}pass(t,e){this.quad.material=t,this.gl.setRenderTarget(e),this.gl.render(this.sc,this.cam)}render(t,e,i,s,r,a){let o=this.gl,l=(u,g)=>{for(let x in g)u.uniforms[x].value=g[x];return u},c={tD:this.main.depthTexture,n:e.near,f:e.far,zf:i,zr:s},h=this.a.height;o.setRenderTarget(this.main),o.render(t,e),this.pass(l(this.down,{t:this.main.texture,...c}),this.a),this.blur.uniforms.px.value.set(1/this.a.width,1/h),this.pass(l(this.blur,{t:this.a.texture,r:h*.0135}),this.b),this.pass(l(this.blur,{t:this.b.texture,r:h*.0045}),this.a);let f=(u,g,x)=>{this.pass(l(this.bright,{t:x}),u)};this.pass(l(this.bright,{t:this.a.texture}),this.g1);let p=(u,g,x)=>{this.gauss.uniforms.d.value.set(x/u.width,0),this.pass(l(this.gauss,{t:u.texture}),g),this.gauss.uniforms.d.value.set(0,x/u.height),this.pass(l(this.gauss,{t:g.texture}),u)};p(this.g1,this.g2,1.4),this.gauss.uniforms.d.value.set(1/this.g3.width,0),this.pass(l(this.gauss,{t:this.g1.texture}),this.g3),p(this.g3,this.g4,1.3),p(this.g3,this.g4,2.2),this.pass(l(this.fin,{t:this.main.texture,tB:this.a.texture,tG:this.g1.texture,tH:this.g3.texture,...c,ex:r,tm:a%10}),null)}};function up(n,t,e,i){let s=t.width,r=t.height,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);let l=o.getImageData(0,0,s,r).data,c=new Float32Array(s*r*4),h=Float32Array.from({length:256},(g,x)=>x?Math.pow(2,x/255*16-9):0);for(let g=0;g<r;g++){let x=(.5-(g+.5)/r)*Math.PI,m=Math.sin(x),d=Math.cos(x);for(let y=0;y<s;y++){let b=(g*s+y)*4,S=((r-1-g)*s+y)*4,L=h[l[b]],E=h[l[b+1]],I=h[l[b+2]];if(m<0){let D=((y+.5)/s-.5)*2*Math.PI,w=.147/-m,M=Math.cos(D)*d*w,R=Math.sin(D)*d*w;Math.abs(M)<1.12&&Math.abs(R)<.56&&(L*=e.r*4,E*=e.g*4,I*=e.b*4)}c[S]=L*i[0],c[S+1]=E*i[1],c[S+2]=I*i[2],c[S+3]=1}}let f=new pa(c,s,r,An,On);f.mapping=oa,f.colorSpace=hi,f.minFilter=f.magFilter=xn,f.needsUpdate=!0;let p=new Mr(n),u=p.fromEquirectangular(f);return p.dispose(),f.dispose(),u}var fp=n=>{let t=n.width,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t,t),r=s.data,a=new Uint8Array(t*t),o=4;for(let l=0;l<t*t;l++)a[l]=r[l*4];for(let l=0,c=0;l<t;l++)for(let h=0;h<t;h++,c++)r[c*4+1]=128+a[l*t+(h+o)%t]-a[c],r[c*4+2]=128+a[(l-o+t)%t*t+h]-a[c];return i.putImageData(s,0,0),e};var vl=.05,Fe=(n,t,e)=>new N(n,t,e),Rr={green:2975785,blue:2382246,wine:8398906,camel:11040314},Ls=[16249312,15904e3,737198,13834002,5053324,15882752,27448,7997976,657932],sM="٠١٢٣٤٥٦٧٨٩",De=n=>String(n).replace(/\d/g,t=>sM[t]),Pi=n=>"#"+n.toString(16).padStart(6,"0"),_l=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},yl=(n,t=0,e=t)=>{let i=new wr(n);return i.colorSpace=je,i.anisotropy=4,t&&(i.wrapS=i.wrapT=Cn,i.repeat.set(t,e)),i};function dp(n){return yl(_l(1024,512,(t,e,i)=>{if(t.scale(2,2),e/=2,i/=2,n>15){t.fillStyle=Pi(Ls[8]),t.fillRect(0,0,e,i);return}let s=Pi(Ls[n>8?n-8:n]);if(t.fillStyle=n>8||!n?Pi(Ls[0]):s,t.fillRect(0,0,e,i),n>8&&(t.fillStyle=s,t.fillRect(0,66,e,124)),!n){t.fillStyle="#c9302c";for(let[r,a]of[[128,128],[384,128],[0,128],[512,128],[256,128]])t.beginPath(),t.arc(r,a,9,0,7),t.fill();return}for(let r of[128,384])t.fillStyle="#f8f3e6",t.beginPath(),t.arc(r,128,44,0,7),t.fill(),t.fillStyle="#17171b",t.font=`700 ${n>9?52:64}px Marhey, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(De(n),r,132)}))}var yn=Math.PI,Tu={yard:{p:[[-.72,1.16,0],[0,1.16,0],[.72,1.16,0]],c:[1,.87,.7],wb:[.8,.98,1.25],k:1.02,soft:7,am:[.05,.036,.024],ex:1.12,e:1.25},hall:{p:[[-.75,1.24,0],[0,1.24,0],[.75,1.24,0]],c:[.92,.96,1],wb:[1.05,1,.92],k:.95,soft:4.5,am:[.03,.045,.08],ex:1.1,e:1.25}},mp="?v=1",Eu=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>i.decode().catch(()=>{}).then(()=>t(i)),i.onerror=e,i.src=n+mp}),wa=(n,t={})=>{let e=new en(n);return e.colorSpace=je,e.anisotropy=8,e.needsUpdate=!0,Object.assign(e,t)},pp=Array.from({length:16},(n,t)=>{let e=new qt(Ls[t>8?t-8:t]);return new pe(e.r,e.g,e.b,t?+(t>8):-1)});function gp(n){let t=new Xo({canvas:n,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.toneMapping=li,t.outputColorSpace=hi;let e=new Sr,i=new ln(46,1,.03,14),s=new xl(t),r=Math.min(1.5,devicePixelRatio||1),a=0,o=0;e.background=new qt(328450);let l=null,c=null,h=null,f=cp(),p=Tu.yard,u=[2.6,1.8],g=new Map,x={},m={},d=(A,H=16777215)=>{let k=new Es({color:H,...A});return k.envMap=h,k},y=A=>{e.remove(A),A.traverse(H=>H.geometry?.dispose())},b=async A=>x[A]||=await Eu("img/"+A+".webp");function S(A){l&&y(l),l=new nn;let H=Ii(A.pocket),k=A.place==="hall",v=U=>(l.add(U),U);Q.pk=H.pockets,Ze.uCl.value.set(Rr[A.cloth]||Rr.green),H.pockets.forEach((U,G)=>Ze.uPk.value[G].set(U.x,U.z,U.r));let _=new Ss,z=1.12+.11,W=.56+.125;_.moveTo(-z,-W),_.lineTo(z,-W),_.lineTo(z,W),_.lineTo(-z,W),_.closePath();for(let U of H.pockets){let G=new Ms;G.absarc(U.x,U.z,U.r,0,yn*2),_.holes.push(G)}let $=new rl(_,48);$.rotateX(-yn/2),v(new Qt($,f));let X=U=>new Ln({color:16777215,transparent:!0,opacity:U,depthWrite:!1}),ft=v(new Qt(new ci(.0028,.56*2-.004),X(.16)));ft.rotation.x=-yn/2,ft.position.set(-1.12/2,6e-4,0);let ct=v(new Qt(new bs(.0075,24),X(.4)));ct.rotation.x=-yn/2,ct.position.set(1.12/2,6e-4,0);let ht=[],St=Fe(0,0,0),ot=(...U)=>{for(let G=0;G<U.length;G+=3){let[O,nt,ut]=U.slice(G,G+3),mt=Fe(...nt).sub(Fe(...O)).cross(Fe(...ut).sub(Fe(...O))),wt=Fe(...O).add(Fe(...nt)).add(Fe(...ut)).divideScalar(3).sub(St);mt.dot(wt)<0&&([nt,ut]=[ut,nt]),ht.push(...O,...nt,...ut)}},bt=[[.017,0],[.004,.024],[8e-4,.029],[0,.0325],[.0012,.036],[.0045,.0385],[.011,.0402]],Ut=bt.length-1;for(let U of H.cush){let G=Math.abs(Math.abs(U[1][1])-.56)<1e-6&&Math.abs(Math.abs(U[2][1])-.56)<1e-6,O=Math.sign(G?U[1][1]:U[1][0]),nt=(U[1][0]+U[2][0])/2,ut=(U[1][1]+U[2][1])/2,mt=(Mt,Nt)=>G?[Mt[0],bt[Nt][1],Mt[1]+O*bt[Nt][0]]:[Mt[0]+O*bt[Nt][0],bt[Nt][1],Mt[1]],wt=Mt=>G?[Mt[0],.0435,O*(.56+vl+.004)]:[O*(1.12+vl+.004),.0435,Mt[1]];for(let Mt=0;Mt<3;Mt++){St=Mt===1?G?Fe(nt,.012,ut+O*.03):Fe(nt+O*.03,.012,ut):Fe(...G?[U[1+(Mt>0)][0]*.6+nt*.4,.012,O*(.56+.045)]:[O*(1.12+.045),.012,U[1+(Mt>0)][1]*.6+ut*.4]);for(let Nt=0;Nt<Ut;Nt++)ot(mt(U[Mt],Nt),mt(U[Mt+1],Nt),mt(U[Mt+1],Nt+1),mt(U[Mt],Nt),mt(U[Mt+1],Nt+1),mt(U[Mt],Nt+1));ot(mt(U[Mt],Ut),mt(U[Mt+1],Ut),wt(U[Mt+1]),mt(U[Mt],Ut),wt(U[Mt+1]),wt(U[Mt]))}}let Vt=new Le;Vt.setAttribute("position",new he(ht,3)),Vt.computeVertexNormals();{let U=Vt.attributes.normal,G=new Map,O=ut=>[0,1,2].map(mt=>Math.round(ht[ut*3+mt]*5e4)).join();for(let ut=0;ut<U.count;ut++){let mt=O(ut);(G.get(mt)||G.set(mt,[]).get(mt)).push(ut)}let nt=U.array.slice();for(let ut of G.values())for(let mt of ut){let wt=0,Mt=0,Nt=0;for(let re of ut)nt[mt*3]*nt[re*3]+nt[mt*3+1]*nt[re*3+1]+nt[mt*3+2]*nt[re*3+2]>.55&&(wt+=nt[re*3],Mt+=nt[re*3+1],Nt+=nt[re*3+2]);let Dt=Math.hypot(wt,Mt,Nt)||1;U.setXYZ(mt,wt/Dt,Mt/Dt,Nt/Dt)}}v(new Qt(Vt,f));let Pt=1.12+vl,jt=.56+vl,$t=1.12+.172,ce=.56+.172,F=.1,_t=new Ss;_t.moveTo(-$t+F,-ce),_t.lineTo($t-F,-ce),_t.absarc($t-F,-ce+F,F,-yn/2,0),_t.lineTo($t,ce-F),_t.absarc($t-F,ce-F,F,0,yn/2),_t.lineTo(-$t+F,ce),_t.absarc(-$t+F,ce-F,F,yn/2,yn),_t.lineTo(-$t,-ce+F),_t.absarc(-$t+F,-ce+F,F,yn,1.5*yn);let Z=H.pockets[5],st=H.pockets[3],yt=Z.r+.003,Tt=st.r+.003,Kt=Z.z-Math.sqrt(yt*yt-(Pt-Z.x)**2),Ie=Z.x-Math.sqrt(yt*yt-(jt-Z.z)**2),ze=Math.atan2(Kt-Z.z,Pt-Z.x),fe=Math.atan2(jt-Z.z,Ie-Z.x),bn=Math.sqrt(Tt*Tt-(jt-st.z)**2),un=Math.atan2(jt-st.z,bn),We=yn,Sn=new Ms;Sn.moveTo(Pt,-Kt),Sn.lineTo(Pt,Kt),Sn.absarc(Z.x,Z.z,yt,ze,fe),Sn.absarc(0,st.z,Tt,un,We-un),Sn.absarc(-Z.x,Z.z,yt,We-fe,We-ze),Sn.absarc(-Z.x,-Z.z,yt,We+ze,We+fe),Sn.absarc(0,-st.z,Tt,We+un,2*We-un),Sn.absarc(Z.x,-Z.z,yt,2*We-fe,2*We-ze),Sn.closePath(),_t.holes.push(Sn);let qn=k?m.lac||=wu(null,{color:1053466,roughness:.4,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:.6}):m.wood,ls=new sl(_t,{depth:.186,bevelEnabled:!0,bevelThickness:.011,bevelSize:.01,bevelOffset:-.01,bevelSegments:5,curveSegments:24});ls.rotateX(-We/2),ls.translate(0,-.15,0);let $l=v(new Qt(ls,qn));((U,G,O,nt,ut,mt)=>{let wt=v(new Qt(new Ji(U,G,O),qn));return wt.position.set(nt,ut,mt),wt})($t*2-.14,.1,ce*2-.14,0,-.2,0);for(let U of[-1,1])for(let G of[-1,1])v(new Qt(new xa([[.055,-.8],[.062,-.76],[.045,-.73],[.05,-.6],[.072,-.42],[.07,-.34],[.052,-.31],[.08,-.28],[.085,-.24]].map(nt=>new dt(...nt)),24),qn)).position.set(U*(1.12-.12),0,G*(.56-.05));let cs=new Ln({color:131586,side:tn}),Ja=d(k?{roughness:.22,metalness:1}:{roughness:.48,clearcoat:.35,clearcoatRoughness:.4,map:m.leather,bumpMap:m.leather,bumpScale:1.6},k?10135224:6962204),Vs=d({roughness:.2,metalness:1},k?13161702:14263361);for(let U of H.pockets){v(new Qt(new il(U.r+.0015,U.r*.85,.2,36,1,!0),cs)).position.set(U.x,-.1005,U.z);let O=v(new Qt(new bs(U.r,24),cs));O.rotation.x=-We/2,O.position.set(U.x,-.14,U.z);let nt=U.x?Math.atan2(U.z,U.x)*0+Math.atan2(Math.sign(U.z),Math.sign(U.x)):Math.sign(U.z)*We/2,ut=U.x?(fe-ze)/2+.02:We/2-un+.04,mt=new al(U.r+.0125,.0135,14,44,ut*2);mt.scale(1,1,.95);let wt=v(new Qt(mt,Ja));wt.rotation.set(We/2,0,0),wt.position.set(U.x,.0435,U.z),mt.rotateZ(nt-ut);for(let Mt of[-1,1]){let Nt=nt+Mt*ut*.985,Dt=v(new Qt(new Ma(.0145,20,14),Vs));Dt.scale.set(1,.95,1),Dt.position.set(U.x+Math.cos(Nt)*(U.r+.0125),.0435,U.z+Math.sin(Nt)*(U.r+.0125))}}let Hr=new bs(.0068,4);Hr.scale(.72,1,1);let Hs=new Zo(Hr,d({roughness:.2,clearcoat:1,clearcoatRoughness:.05},15985366),18),Ka=new ge,Yl=new In().setFromEuler(new Pn(-We/2,0,0)),Zl=new In().setFromEuler(new Pn(-We/2,0,We/2)),T=0,V=.0474;for(let U of[-1,1])for(let G of[-.75,-.5,-.25,.25,.5,.75])Hs.setMatrixAt(T++,Ka.compose(Fe(G*1.12,V,U*(.56+.112)),Yl,Fe(1,1,1)));for(let U of[-1,1])for(let G of[-.5,0,.5])Hs.setMatrixAt(T++,Ka.compose(Fe(U*(1.12+.112),V,G*.56),Zl,Fe(1,1,1)));if(v(Hs),k){let U=new Ln({color:new qt(.35,.72,1.5).multiplyScalar(2.4)}),G=(nt,ut,mt,wt,Mt,Nt)=>{v(new Qt(new Ji(nt,ut,mt),U)).position.set(wt,Mt,Nt)},O=1.12-H.s-.13;for(let nt of[-1,1])for(let ut of[-1,1])G(O,.003,.004,ut*(H.s+.04+O/2),.0465,nt*(.56+.066));for(let nt of[-1,1])G(.004,.003,.56*2-.22,nt*(1.12+.066),.0465,0)}e.add(l)}let L=async(A,H)=>{let k=`img/${H}-${A}.bin`,v="DecompressionStream"in window,_=await fetch((v?k+".gz":k)+mp);if(!_.ok)throw 0;let z=await(v?new Response(_.body.pipeThrough(new DecompressionStream("gzip"))):_).arrayBuffer(),[W,$]=new Uint32Array(z,0,2),X=new Le;X.setAttribute("position",new Ne(new Int16Array(z,8,W*3),3,!0));let ft=8+W*6;return A==="glow"?X.setAttribute("color",new Ne(new Uint16Array(z,ft,W*3),3,!0)):X.setAttribute("uv",new Ne(new Uint16Array(z,ft,W*2),2,!0)),X.setIndex(new Ne(new Uint32Array(z,Math.ceil((ft+W*(A==="glow"?6:4))/4)*4,$),1)),X.boundingSphere=new Bn(Fe(0,0,0),1.4),X},E={value:0},I=A=>{A.uniforms.uCut=E,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCw;`).replace("#include <project_vertex>",`#include <project_vertex>
vCw=(modelMatrix*vec4(transformed,1.)).xyz;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCw;uniform float uCut;`).replace("#include <map_fragment>",`if(uCut>.5&&vCw.y>.8&&abs(vCw.x)<1.6&&abs(vCw.z)<.75)discard;
#include <map_fragment>`)};async function D(A){let H=!c,[k,v,_,z,W]=await Promise.all([Eu(`img/${A}-floor.webp`),Eu(`img/${A}-walls.webp`),L("floor",A),L("walls",A),L("glow",A)]);if(Q.pl!==A)return;let $=new nn,X=()=>{c&&(c.traverse(ct=>{ct.geometry?.dispose(),ct.material?.map?.dispose(),ct.material?.dispose()}),e.remove(c)),c=$,e.add($)};$.scale.setScalar(4.5);for(let[ct,ht]of[[_,k],[z,v]]){let St=new Qt(ct,new Ln({map:wa(ht,{anisotropy:4}),color:new qt(2,2,2).multiplyScalar(A==="yard"?1.9:2.1),side:tn}));St.material.onBeforeCompile=I,St.frustumCulled=!1,$.add(St)}let ft=new Qt(W,new Ln({vertexColors:!0,color:new qt(13,13,13)}));if(ft.material.onBeforeCompile=I,ft.frustumCulled=!1,$.add(ft),A==="hall"){let ct=_l(1024,384,(St,ot,bt)=>{St.font="700 230px Marhey, sans-serif",St.textAlign="center",St.textBaseline="middle",St.direction="rtl",St.lineJoin="round",St.fillStyle="#000",St.fillRect(0,0,ot,bt);for(let[Ut,Vt,Pt]of[[50,"#123c7a",16],[18,"#4a90ff",11],[0,"#f2f8ff",6]])St.shadowBlur=Ut,St.shadowColor="#2f7dff",St.strokeStyle=Vt,St.lineWidth=Pt,St.strokeText("بلياردو",ot/2,bt/2)}),ht=new Ln({map:yl(ct),blending:No,transparent:!0,depthWrite:!1,color:new qt(1.7,2,2.6)});for(let St of[-1,1]){let ot=new Qt(new ci(2.1,.79),ht);ot.scale.setScalar(1/4.5),ot.position.set(St*3.5/4.5,.6/4.5,0),ot.rotation.y=-St*yn/2,$.add(ot)}}if(H){for(let ct of $.children)ct.material.map&&(await new Promise(ht=>setTimeout(ht,30)),t.initTexture(ct.material.map));if(await t.compileAsync($,i,e),Q.pl!==A||c)return}if(X(),H&&!matchMedia("(prefers-reduced-motion:reduce)").matches){w=performance.now();for(let ct of $.children)ct.userData.c=ct.material.color.clone()}Q.placed=A,Q.dirty?.()}let w=0,M=()=>{let A=Math.min(1,(performance.now()-w)/1100),H=A*A*(3-2*A);for(let k of c.children)k.material.color.copy(k.userData.c).multiplyScalar(H);A<1?Q.dirty?.():w=0},R=[0,1,2].map(()=>{let A=new ll(16777215,1,0,2);return e.add(A),A}),q=A=>{p=Tu[A.place]||Tu.yard,p.p.forEach((k,v)=>Ze.uLp.value[v].set(...k)),Ze.uLc.value.setRGB(...p.c).multiplyScalar(p.k),Ze.uAm.value.setRGB(...p.am),Ze.uSoft.value=p.soft,R.forEach((k,v)=>{k.position.set(...p.p[v]),k.color.setRGB(...p.c),k.intensity=p.k*2.9});let H=h;h=up(t,Q.pan,new qt(Rr[A.cloth]||Rr.green),p.wb),e.environment=h.texture,e.environmentIntensity=p.e,H?.dispose(),h=h},B=new Ma(.028575,56,40),Y=A=>{let H=g.get(A);return H||(H=new Qt(B,hp(dp(A))),H.userData.id=A,e.add(H),g.set(A,H)),H};for(let A=0;A<16;A++)Y(A).visible=!1;let j=new nn,J=()=>{let A=(v,_)=>{let z=new xa(v.map(([$,X])=>new dt($,-X)).reverse(),32),W=new Qt(z,_);j.add(W)},H=yl(_l(1024,2048,(v,_,z)=>{v.drawImage(x.wood,0,0,2048,512,0,0,_,z),v.save(),v.translate(_/2,z/2),v.rotate(yn/2),v.filter="none",v.drawImage(x.wood,-z/2,-_/2,z,_),v.restore(),v.fillStyle="rgba(26,6,2,.35)",v.fillRect(0,0,_,z);let W=($,X,ft,ct,ht)=>{v.fillStyle=ht,v.beginPath(),v.moveTo($-ct,X),v.lineTo($+ct,X),v.lineTo($,ft),v.fill()};for(let $=0;$<4;$++){let X=($+.5)*_/4;W(X,0,820,118,"#efe2c4"),W(X,0,770,106,"#0f0b0a"),W(X,0,560,74,"#a3231c"),W(X,0,500,62,"#0f0b0a")}v.fillStyle="#0c0a0a",v.fillRect(0,960,_,560);for(let $=0;$<2600;$++)v.fillStyle=`rgba(${Math.random()<.5?"235,225,205":"60,50,48"},${Math.random()*.5})`,v.fillRect(Math.random()*_,960+Math.random()*560,5,2);v.fillStyle="#efe2c4";for(let $ of[940,952,1520,1532])v.fillRect(0,$,_,6);for(let $=0;$<8;$++){let X=($+.5)*_/8;v.fillStyle="#efe2c4",v.beginPath(),v.moveTo(X-52,1860),v.lineTo(X+52,1860),v.lineTo(X,1660),v.fill(),v.fillStyle="#a3231c",v.beginPath(),v.moveTo(X-32,1850),v.lineTo(X+32,1850),v.lineTo(X,1722),v.fill()}v.fillStyle="#efe2c4",v.fillRect(0,1870,_,8),v.fillStyle="#0c0a0a",v.fillRect(0,1930,_,118)})),k=wa(x.maple,{wrapS:Cn,wrapT:Cn,rotation:yn/2});k.repeat.set(1.4,.45),H.anisotropy=8,A([[0,-.0022],[.003,-.002],[.0052,-8e-4],[.0062,.001],[.0063,.008]],d({roughness:1},3112900)),A([[.0063,.008],[.0064,.011]],d({roughness:.8},4860440)),A([[.0064,.011],[.0065,.034]],d({roughness:.28,clearcoat:1,clearcoatRoughness:.1},16051416)),A([[.0065,.034],[.0068,.3],[.0085,.6],[.0104,.78]],d({map:k,roughness:.38,clearcoat:.8,clearcoatRoughness:.12})),A([[.0104,.78],[.0109,.782],[.0109,.8],[.0106,.802]],d({roughness:.18,metalness:1},14462546)),A([[.0106,.802],[.0125,1.1],[.0147,1.42],[.0147,1.43]],d({map:H,roughness:.32,clearcoat:1,clearcoatRoughness:.05})),A([[.0147,1.43],[.0142,1.45],[.01,1.458],[0,1.459]],d({roughness:.9},1118481))};e.add(j),j.visible=!1;let lt=(A,H=16777215)=>new Ln({color:H,transparent:!0,opacity:A,depthWrite:!1}),K=A=>{let H=new Qt(new ci(1,.0042).translate(.5,0,0).rotateX(-Math.PI/2),lt(A));return H.renderOrder=2,e.add(H),H},vt=new Qt(new Ts(.028575*.9,.028575,36).rotateX(-Math.PI/2),lt(.85));e.add(vt);let Rt=K(.75),Lt=K(.9),Zt=K(.62),ue=new Qt(new Ts(.028575*1.45,.028575*1.7,40).rotateX(-Math.PI/2),lt(.9,9425151));e.add(ue);let et=(A,H,k,v,_)=>{A.visible=_>.002,A.position.set(H,.0025,k),A.rotation.y=-v,A.scale.x=Math.max(_,1e-4)},pt=new nn;e.add(pt);let Ct=new nn,xt=new nn;e.add(Ct,xt);let kt=(A,H)=>{let k=A.length,v=new Float32Array(k*6),_=[];for(let W=0;W<k;W++){let $=A[Math.max(0,W-1)],X=A[W],ft=A[Math.min(k-1,W+1)],ct=Math.hypot(X[0]-$[0],X[1]-$[1])||1,ht=Math.hypot(ft[0]-X[0],ft[1]-X[1])||1,St=(X[0]-$[0])/ct+(ft[0]-X[0])/ht,ot=(X[1]-$[1])/ct+(ft[1]-X[1])/ht,bt=Math.hypot(St,ot)||1;if(St*=H/2/bt,ot*=H/2/bt,v.set([X[0]-ot,.0022,X[1]+St,X[0]+ot,.0022,X[1]-St],W*6),W){let Ut=W*2;_.push(Ut-2,Ut,Ut-1,Ut-1,Ut,Ut+1)}}let z=new Le;return z.setAttribute("position",new Ne(v,3)),z.setIndex(_),z},Jt={},Yt=(A,H)=>Jt[A+""+H]||=new da({alphaTest:.5,map:yl(_l(96,96,(k,v)=>{k.fillStyle=H?"#ffc21a":"#0c231c",k.beginPath(),k.arc(v/2,v/2,45,0,7),k.fill(),k.lineWidth=6,k.strokeStyle=H?"#0c231c":"#f6f1e4",k.beginPath(),k.arc(v/2,v/2,40,0,7),k.stroke(),k.fillStyle=H?"#0c231c":"#f6f1e4",k.font="700 54px Marhey, sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText(De(A),v/2,v/2+4)}))}),ne=new nn;for(let A=0;A<6;A++){let H=new Qt(new Ts(.86,1.08,44).rotateX(-Math.PI/2),lt(.6));H.renderOrder=3,ne.add(H)}ne.visible=!1,e.add(ne);let at=new Qt(new bs(1,32).rotateX(-Math.PI/2),lt(.55,2794751));at.renderOrder=3,ne.add(at);let gt=new Ts(.028575*1.4,.028575*1.72,40).rotateX(-Math.PI/2),P=lt(.95,16761370),Ft=async()=>{try{let[A,,H,k]=await Promise.all([b("wood"),b("maple"),b("felt"),b("leather"),document.fonts.load("700 60px Marhey","٨ب").catch(()=>{})]),v={wrapS:Cn,wrapT:Cn};m.woodT=wa(A,v),m.wood=wu(m.woodT),m.leather=wa(k,v),m.leather.repeat.set(9,1),Ze.uFelt.value=wa(fp(H),{...v,colorSpace:ai,anisotropy:16});for(let[_,z]of g)z.material.map.dispose(),z.material.map=dp(_);J()}catch(A){throw Q.base=null,A}},Q={gl:t,scene:e,cam:i,balls:g,async setup(A){let H=A.place+A.cloth+A.pocket;if(Q.k===H)return!0;Q.k=H;try{let[v]=await Promise.all([b(A.place+"-pano"),Q.base||=Ft()]);if(Q.pl!==A.place&&(Q.pl=A.place,Q.room=D(A.place),!c)){let _=()=>{Q.room=D(A.place),Q.room.catch(z)},z=()=>setTimeout(()=>{Q.pl===A.place&&!c&&_()},4e3);Q.room.catch(z)}c&&await Q.room,Q.k===H&&(Q.pan=v)}catch(v){throw Q.k=Q.pl="",v}if(Q.k!==H)return!1;q(A),S(A),e.traverse(v=>{v.material?.envMap&&(v.material.envMap=null,v.material.needsUpdate=!0)}),Q.ready=!0;let k=[];return e.traverse(v=>{v.visible||(k.push(v),v.visible=!0)}),Q.render(),k.forEach(v=>v.visible=!1),!0},set(A){let H=new Set;for(let k of A){H.add(k.id);let v=Y(k.id);v.visible=!k.out,v.position.set(k.x,.028575,k.z),k.q&&v.quaternion.set(...k.q)}for(let[k,v]of g)H.has(k)||(v.visible=!1)},frame(A,H){let k=A.frames.length-1,v=Math.min(k,Math.max(0,H*60)),_=Math.floor(v),z=v-_,W=A.frames[_],$=A.frames[Math.min(k,_+1)],X=new In;A.ids.forEach((ft,ct)=>{let ht=ct*Sa,St=Y(ft);St.visible=!W[ht+7],St.visible&&(St.position.set(W[ht]+($[ht]-W[ht])*z,.028575+W[ht+1]+($[ht+1]-W[ht+1])*z,W[ht+2]+($[ht+2]-W[ht+2])*z),St.quaternion.set(W[ht+3],W[ht+4],W[ht+5],W[ht+6]).slerp(X.set($[ht+3],$[ht+4],$[ht+5],$[ht+6]),z))})},cue(A,H,k,v=0,_=0,z=0,W=0){if(j.visible=!!A,!A)return;let $=Math.max(.03,W),X=Math.cos(k),ft=Math.sin(k),ct=.028575+.008+v,ht=-ft*_*.028575,St=X*_*.028575;j.position.set(H.x-X*ct*Math.cos($)+ht,.028575+z*.028575+ct*Math.sin($),H.z-ft*ct*Math.cos($)+St),j.quaternion.setFromUnitVectors(Fe(0,1,0),Fe(X*Math.cos($),-Math.sin($),ft*Math.cos($)))},aim(A,H,k,v,_,z,W=9){let $=!!A&&_!=="none";if(vt.visible=$,Rt.visible=Lt.visible=Zt.visible=!1,!$)return;let X=_==="long"?1:.3;if(et(Rt,A.x+Math.cos(H)*.028575,A.z+Math.sin(H)*.028575,H,k.d-2*.028575),vt.position.set(k.x,.003,k.z),v){let ft=z&&z.o!==null?z.o:Math.atan2(v.z-k.z,v.x-k.x),ct=Math.cos(ft-H),ht=Math.sin(H-ft)>=0?ft+Math.PI/2:ft-Math.PI/2,St=X*Math.max(.15,ct);if(_==="long"){let ot=Math.cos(ft),bt=Math.sin(ft),Ut=(Vt,Pt,jt)=>jt?((jt>0?Vt-.028575:-Vt+.028575)-Pt)/jt:9;St=Math.max(0,Math.min(Ut(1.12,v.x,ot),Ut(.56,v.z,bt)))}St=Math.min(St,Math.max(0,z?.far??W)),et(Lt,v.x+Math.cos(ft)*.028575,v.z+Math.sin(ft)*.028575,ft,St),z?et(Zt,k.x,k.z,z.a,z.d>.03?z.d:0):et(Zt,k.x,k.z,ht,.16*Math.abs(Math.sin(H-ft)))}},ringColor(A){vt.material.color.set(A?16777215:16747130)},calls(A,H,k=0){if(ne.visible=!!A,!A)return;ne.children.forEach((_,z)=>{if(_===at)return;let W=Q.pk[z],$=z===H;_.position.set(W.x,.062,W.z),_.scale.setScalar((W.r+.016)*($?1.12:1)),_.visible=$||H==null,_.material.color.set($?2794751:16183780),_.material.opacity=$?1:.45+.35*Math.sin(k/260)});let v=Q.pk[H];at.visible=!!v,v&&(at.position.set(v.x,.02,v.z),at.scale.setScalar(v.r*.8))},halo(A,H=!0){ue.visible=!!A,A&&(ue.position.set(A.x,.003,A.z),ue.material.color.set(H?9425151:16743018))},trail(A){if(!A){pt.children.forEach(_=>_.geometry.dispose()),pt.clear();return}for(;pt.children.length>5;){let _=pt.children[0];_.geometry.dispose(),pt.remove(_)}pt.children.forEach(_=>_.material.opacity*=.55);let H=A.ids.indexOf(0)*Sa,k=[];for(let _ of A.frames)_[H+7]||k.push(_[H],.004,_[H+2]);let v=new Le;v.setAttribute("position",new he(k,3)),pt.add(new jo(v,new ma({color:12575999,transparent:!0,opacity:.9})))},tryLine(A){if(!A){Ct.children.forEach(k=>{k.geometry.dispose(),k.material.dispose()}),Ct.clear();return}if(Ct.children.length>59){let k=Ct.children[0];k.geometry.dispose(),k.material.dispose(),Ct.remove(k)}for(let k of Ct.children)k.userData.keep||(k.material.opacity=.2);A.length<2&&(A=[A[0],A[0]]);let H=new Qt(kt(A,.007),new Ln({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,side:tn}));H.renderOrder=1,H.frustumCulled=!1,H.userData.p=A,Ct.add(H)},tryKeep(){let A=Ct.children.at(-1);A&&(A.geometry.setDrawRange(0,1/0),A.material.color.set(9423346),A.material.opacity=.75,A.userData.keep=1)},tryDrop(){let A=Ct.children.at(-1);A&&(A.geometry.dispose(),A.material.dispose(),Ct.remove(A))},tryGo(A){let H=Ct.children.at(-1);H&&H.geometry.setDrawRange(0,Math.max(0,Math.floor(A))*6)},tryEnd(A){let H=Ct.children.at(-1);H&&(H.geometry.setDrawRange(0,1/0),A&&(H.geometry.dispose(),H.geometry=kt(H.userData.p,.012)),H.material.color.set(A?16761370:16767428),H.material.opacity=A?1:.5,H.renderOrder=A?2:1)},goals(A,H=0){if(xt.clear(),!A)return;let k={},v={};A.rails.forEach(_=>k[_]=(k[_]||0)+1),A.rails.forEach((_,z)=>{let W=v[_]=(v[_]||0)+1,$=new qo(Yt(z+1,z<H)),X=_[1]==="+"?1:-1,ft=(W-(k[_]+1)/2)*.62+(_[0]==="Z"?.28:0);$.position.set(_[0]==="X"?X*(1.12+.07):ft,.085,_[0]==="Z"?X*(.56+.07):ft),$.scale.setScalar(.1),xt.add($)}),A.target.forEach(([_,z])=>{let W=new Qt(gt,P);W.position.set(_,.0026,z),W.renderOrder=2,xt.add(W)})},size(A,H){a=A,o=H,t.setPixelRatio(r),t.setSize(A,H,!1),s.size(A,H,r),i.aspect=A/H,i.fov=A<H?60:42,i.updateProjectionMatrix()},slower(A){let H=A?1:1.2;return r<=H?Ze.uRf.value?(Ze.uRf.value=0,!0):!1:(r=Math.max(H,r-.3),Q.size(a,o),!0)},mirror(A){Ze.uRf.value=A?1:0},focus(A,H){u[0]+=(A-u[0])*.12,u[1]+=(H-u[1])*.12},render(A=0){w&&M(),E.value=i.near>.1?1:0;let H=0;if(Q.ready){for(let k of g.values())if(k.visible&&H<16){let v=k.quaternion;Ze.uB.value[H].set(k.position.x,k.position.y,k.position.z,.028575),Ze.uC.value[H].copy(pp[k.userData.id]||pp[8]),Ze.uY.value[H].set(2*(v.x*v.y-v.w*v.z),1-2*(v.x*v.x+v.z*v.z),2*(v.y*v.z+v.w*v.x),0),Ze.uZ.value[H++].set(2*(v.x*v.z+v.w*v.y),2*(v.y*v.z-v.w*v.x),1-2*(v.x*v.x+v.y*v.y),0)}}for(;H<16;)Ze.uB.value[H++].w=0;s.render(e,i,u[0],u[1],p.ex,A)},pick(A,H){let k=new cl;k.setFromCamera(new dt(A,H),i);let v=Fe();return k.ray.intersectPlane(new jn(Fe(0,1,0),-.028575),v)?{x:v.x,z:v.z}:null},fitLight(A){p.p.forEach((H,k)=>{R[k].position.set(...A&&k<2?[k?2.35:1.1,.95,-.1]:H),R[k].intensity=A?1.5:p.k*2.9})},screen(A,H){let k=Fe(A,.028575,H).project(i);return{x:(k.x+1)/2,y:(1-k.y)/2}},view(A,H,k,v){let _=new ge().lookAt(A,H,k),z=new In().setFromRotationMatrix(_);v>=1?(i.position.copy(A),i.quaternion.copy(z)):(i.position.lerp(A,v),i.quaternion.slerp(z,v))},V:Fe},It=op(e,i,()=>j,1.12,.56,()=>Q.dirty?.());return Object.assign(Q,{person:It.person,shooter:It.shooter,ready4:It.ready,people:It.step,tags:It.tags,leave:It.leave,men:It.men}),Q}var Mn=-1.12/2,vp=1.12/2,Ta=n=>n===8?2:n<8?0:1,xp=["السادة","المخطط"];function Au(n=Math.random){let t=[1,2,3,4,5,6,7],e=[9,10,11,12,13,14,15],i=c=>{for(let h=c.length-1;h>0;h--){let f=Math.floor(n()*(h+1));[c[h],c[f]]=[c[f],c[h]]}return c};i(t),i(e);let s=Array(15);s[4]=8;let r=n()<.5;s[10]=r?t.pop():e.pop(),s[14]=r?e.pop():t.pop();let a=i([...t,...e]);for(let c=0;c<15;c++)s[c]??=a.pop();let o=[ke(0,Mn-.1,0)],l=0;for(let c=0;c<5;c++)for(let h=0;h<=c;h++){let f=Math.PI*n(),p=n()*6;o.push({...ke(s[l++],vp+c*(.028575*Math.sqrt(3)+1e-4)+(n()-.5)*1e-4,(h-c/2)*(2*.028575+1e-4)+(n()-.5)*1e-4),q:[Math.sin(f/2)*Math.cos(p),0,Math.sin(f/2)*Math.sin(p),Math.cos(f/2)]})}return o}var Ds=(n,t,e=0,i=[0,0])=>({cfg:n,teams:t,score:i,team:e,start:e,who:[0,0],grp:null,brk:!0,hand:2,over:null,b:Au(),n:0}),Hn=n=>n.teams[n.team][n.who[n.team]%n.teams[n.team].length],Ea=(n,t=n.team)=>n.grp===null?null:t===0?n.grp:1-n.grp,Aa=(n,t)=>{let e=Ea(n,t);return e===null?null:n.b.filter(i=>i.id&&!i.out&&Ta(i.id)===e).length},ji=(n,t)=>{if(!t)return!1;let e=Ea(n);return e===null?n.brk||Ta(t)!==2:Aa(n,n.team)?Ta(t)===e:t===8},Li=(n,t,e)=>ml(n.b,t,e)&&(n.hand!==2||t<=Mn+1e-6),rM=(n,t,e)=>{let i=n.find(a=>a.id===t);i.out=0,i.q=[0,0,0,1],i.z=0;let s=a=>n.every(o=>o===i||o.out||(o.x-a)**2+o.z**2>=4.02*.028575*.028575),r=e;for(;!s(r)&&r<1.12-.028575;)r+=.002;if(!s(r))for(r=e;!s(r)&&r>-1.12+.028575;)r-=.002;i.x=r},Ml=n=>!n.brk&&n.grp!==null&&Aa(n,n.team)===0;function Ra(n,t,e){let i=structuredClone(n),s={left:Aa(n,n.team),g:Ea(n)},r=t.potted.map(p=>p.id),a=[];i.n++,i.b=t.balls.map(p=>({...p})),i.hand=0;let o=r.includes(0),l=r.includes(8),c=r.filter(p=>p&&p!==8),h="";o?h="طاحت البيضا":t.first===null?h="البيضا ما لمست أي كورة":ji(n,t.first)||(h=s.g===null?"ضرب السودا أول":s.left?`ضرب كورة مو من ${xp[s.g]}`:"لازم يضرب السودا أول");let f=!1;if(n.brk)i.brk=!1,l&&(rM(i.b,8,vp),a.push("السودا طاحت بالكسرة ورجعت مكانها")),f=!h&&r.length>0,h&&(i.hand=2);else{if(l){let p=s.g!==null&&s.left===0,u=t.potted.find(x=>x.id===8).p===e,g=!h&&p&&u;return i.over=g?n.team:1-n.team,i.why=g?"نزّل السودا بالجيب اللي اختاره":p?h?`السودا طاحت مع فاول: ${h}`:"السودا طاحت بجيب غير اللي اختاره":"السودا طاحت قبل وقتها",i.score[i.over]++,i.foul="",{S:i,foul:"",msg:a,pot:r}}if(!h&&s.g===null&&c.length){let p=Ta(c[0]);i.grp=n.team===0?p:1-p,a.push(`${xp[p]} له`),f=!0,i.set=!0}else!h&&s.g!==null&&(f=c.some(p=>Ta(p)===s.g));h&&(i.hand=1)}if(o){let p=i.b.find(u=>u.id===0);p.out=0,p.q=[0,0,0,1],aM(i)}return f||(i.who[n.team]++,i.team=1-n.team),i.foul=h,{S:i,foul:h,msg:a,pot:r,keep:f}}function aM(n){let t=n.b.find(e=>e.id===0);for(let e=Mn-.1;e>-1.12+.028575;e-=.03)for(let i of[0,.1,-.1,.25,-.25])if(Li(n,e,i)){t.x=e,t.z=i;return}}var Ru=n=>{let t=structuredClone(n);return t.n++,t.who[n.team]++,t.team=1-n.team,t.hand=n.brk?2:1,t.foul="خلص وقته",t};var Cu={easy:.036,mid:.0095,hard:.0022},oM={easy:8,mid:22,hard:60},_p=(n,t,e,i,s,r)=>{let a=i-t,o=s-e,l=a*a+o*o;return n.every(c=>{if(c.out||r.includes(c.id))return!0;let h=Math.max(0,Math.min(1,((c.x-t)*a+(c.z-e)*o)/l));return Math.hypot(c.x-t-h*a,c.z-e-h*o)>2*.028575*.99})},Iu=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());function bl(n,t,e){let i=Ii(n.cfg.pocket),s=[];for(let r of n.b)if(!(r.out||!ji(n,r.id)))for(let a of i.pockets){let o=a.mx-r.x,l=a.mz-r.z,c=Math.hypot(o,l)||1e-6,h=r.x-o/c*2*.028575,f=r.z-l/c*2*.028575;if(Math.abs(h)>1.12-.028575||Math.abs(f)>.56-.028575)continue;let p=h-t,u=f-e,g=Math.hypot(p,u)||1e-6,x=Math.acos(Math.max(-1,Math.min(1,(p*o+u*l)/(g*c))));if(x>1.25)continue;let m=a.x===0?Math.abs(l)/c:1;m<.55||!_p(n.b,r.x,r.z,a.mx,a.mz,[r.id,0])||!_p(n.b,t,e,h,f,[r.id,0])||s.push({ang:Math.atan2(u,p),id:r.id,k:i.pockets.indexOf(a),px:o,pz:l,pd:c,cd:g,cut:x,ease:Math.cos(x)*m/((.35+c)*(.45+g))})}return s.sort((r,a)=>a.ease-r.ease)}var lM=(n,t,e,i,s)=>{let r=Math.atan2(e.pz,e.px),a=e.ang;for(let o=0;o<2;o++){let l=ei([ke(0,n.x,n.z),ke(1,t.x,t.z)],{s:Is(a,i,0,s)},"normal",{fast:1,stop:1,max:3});if(l.dir===null||l.dir===void 0)return e.ang;r-=Math.atan2(Math.sin(l.dir-Math.atan2(e.pz,e.px)),Math.cos(l.dir-Math.atan2(e.pz,e.px))),a=Math.atan2(t.z-Math.sin(r)*2*.028575-n.z,t.x-Math.cos(r)*2*.028575-n.x)}return a},cM=n=>Math.min(5.5,1.05+1.15*Math.sqrt(n.cd*.5+n.pd)/Math.max(.35,Math.cos(n.cut)));async function Pu(n,t){let e=()=>new Promise(x=>setTimeout(x,0)),i=n.b.find(x=>x.id===0),s=null;if(n.brk){let x=(Math.random()-.5)*.3;Li(n,Mn-.06,x)&&(s={x:Mn-.06,z:x});let m=s||i,d=n.b.filter(y=>y.id).reduce((y,b)=>b.x<y.x?b:y);return{place:s,shot:{ang:Math.atan2(d.z-m.z,d.x-m.x)+Iu()*Cu[t]*.3,v:t==="easy"?7.4:10+Math.random()*.9,a:0,b:0,el:0}}}if(n.hand){let x=-1,m=Ii(n.cfg.pocket);for(let d of n.b)if(!d.out&&ji(n,d.id))for(let y of m.pockets)for(let b of[.2,.32,.5])for(let S of[0,.3,-.3]){let L=Math.atan2(y.mz-d.z,y.mx-d.x)+S,E=d.x-Math.cos(L)*b,I=d.z-Math.sin(L)*b;if(!Li(n,E,I))continue;let D=bl(n,E,I)[0];D&&D.ease>x&&(x=D.ease,s={x:E,z:I})}s&&(n=structuredClone(n),Object.assign(n.b.find(d=>d.id===0),s))}let r=n.b.find(x=>x.id===0),a=bl(n,r.x,r.z).slice(0,t==="hard"?9:t==="mid"?5:3),o=n.b.map(({id:x,x:m,z:d,out:y})=>({id:x,x:m,z:d,out:y})),l=()=>{let x=n.b.find(d=>d.id===8),m=Ii(n.cfg.pocket).pockets;return m.reduce((d,y,b)=>Math.hypot(y.x-x.x,y.z-x.z)<Math.hypot(m[d].x-x.x,m[d].z-x.z)?b:d,0)},c=null,h=0,f=Ml(n),p=async(x,m)=>{let d=ei(o,x,n.cfg.pocket,{fast:1,max:16});f&&x.k==null&&(x.k=d.potted.find(S=>S.id===8)?.p??l());let y=Ra({...n,hand:0},d,x.k),b=0;if(y.S.over!==null)b=y.S.over===n.team?1e3:-1e3;else if(y.foul)b=-60;else if(y.keep){let S=y.S.b.find(E=>E.id===0),L=bl(y.S,S.x,S.z)[0];b=60+m*14+(L?Math.min(3,L.ease)*(t==="hard"?16:5):-10)}else{let S=y.S.b.find(E=>E.id===0),L=bl(y.S,S.x,S.z)[0];b=L?-Math.min(3,L.ease)*8:8}(!c||b>c.v)&&(c={v:b,shot:x}),++h%2===0&&await e()},u=oM[t];for(let x of a)for(let m of[1,1.35,.85])for(let d of t==="easy"?[0]:[0,.35,-.35])if(h<u){let y=cM(x)*m;await p({ang:lM(r,n.b.find(b=>b.id===x.id),x,y,d),v:y,a:0,b:d,el:0,k:x.k},x.ease)}if(!c||c.v<0){h=0;let x=n.b.filter(m=>!m.out&&ji(n,m.id));for(let m of x)await p({ang:Math.atan2(m.z-r.z,m.x-r.x)+(Math.random()-.5)*.04,v:1.8,a:0,b:0,el:0},0);for(let m=0;m<70&&(c.v<0||m<12);m++)await p({ang:Math.random()*6.2832,v:1.6+Math.random()*2,a:0,b:0,el:0},0)}let g={...c.shot};return g.ang+=Iu()*Cu[t],g.v*=1+Iu()*Cu[t]*3,{place:s,shot:g}}var Sl=[3,1],Mp=20,Di=(n,t,e,i,s)=>Array.from({length:s},(r,a)=>[n+(e-n)*a/(s-1),t+(i-t)*a/(s-1)]),sn=[{id:"one",name:"جدار واحد",lv:"سهل",goal:"اضرب الجدار، وبعده نزّل الحمرا.",tip:"اضرب وسط البيضا، واسحب لين يطلع لك قوية. صوّب على الجدار بعد جيب الوسط بشوي.",cue:[-.5,.1],target:[[1.05,.49]],block:Di(.3,.2,.3,.46,5),rails:["Z-"],solution:{ang:5.48475,v:5.1071,a:0,b:0,el:0}},{id:"two",name:"ثنتين بضربة",lv:"سهل",goal:"نزّل الحمرا والصفرا بضربة وحدة، بدون جدران.",tip:"اضرب الحمرا هادية، والبيضا فوق الوسط عشان تكمل للصفرا.",cue:[-.55,.12],target:[[0,.515],[1.045,.485]],block:[],rails:[],solution:{ang:.58423,v:2.3687,a:.0543,b:.2656,el:0}},{id:"tour",name:"لفة الطاولة",lv:"وسط",goal:"لف على ثلاث جدران بالترتيب، ونزّل الحمرا.",tip:"اضرب البيضا يمين وفوق الوسط شوي، وصوّب على الجدار بعد نص الطاولة.",cue:[-.55,.05],target:[[-1.05,-.49]],block:[...Di(-.24,.22,-.24,.48,5),[.25,0]],rails:["Z-","X+","Z+"],solution:{ang:5.58188,v:4.4837,a:.2425,b:.134,el:0}},{id:"zig",name:"رايح جاي",lv:"صعب",goal:"ثلاث جدران بالترتيب، ومن بين الصفين، ونزّل الحمرا.",tip:"اضرب البيضا تحت ويسار الوسط شوي. صوّب على الجدار قبل جيب الوسط.",cue:[-.7,.2],target:[[1.05,.49]],block:[...Di(-.1,.32,-.1,.5,4),...Di(.72,.311,.72,.5,4)],rails:["Z-","Z+","Z-"],solution:{ang:5.3256,v:6.1942,a:-.1338,b:-.3089,el:0}},{id:"curl",name:"من ورا الساتر",lv:"صعب",goal:"لف حول السودا ونزّل الحمرا، بدون جدران.",tip:"ارفع العصا فوق ٦٠ درجة، واضرب البيضا يمين، وصوّب يسار الساتر.",cue:[-.45,-.05],target:[[1.045,.485]],block:Di(-.06,.02,-.14,.24,4),rails:[],solution:{ang:6.1795,v:3.6634,a:.2858,b:-.0769,el:62/57.3}},{id:"wall",name:"ورا السور",lv:"وسط",goal:"اضرب الجدار، ولف من طرف السور، ونزّل الحمرا.",tip:"اضرب البيضا يسار وفوق، وصوّب على الجدار بعد جيب الوسط.",cue:[-.54,-.05],target:[[1.045,-.485]],block:Di(.58,.12,.58,.42,6),rails:["Z+"],solution:{ang:.932,v:4.3102,a:-.3379,b:.4439,el:0}},{id:"long",name:"على طول",lv:"سهل",goal:"نزّل الحمرا على طول، ولا تخلي البيضا تلحقها.",tip:"اضرب وسط البيضا، وصوّب على نص الحمرا بالضبط.",cue:[.139,.074],target:[[.717,.36]],block:[],rails:[],solution:{ang:.46,v:3.2,a:0,b:0,el:0}},{id:"side1",name:"جدار لجيب الوسط",lv:"سهل",goal:"اضرب الجدار، وارجع نزّل الحمرا بجيب الوسط.",tip:"اضرب وسط البيضا، وصوّب على الجدار المقابل قبل نصه بشوي.",cue:[-.55,-.06],target:[[0,.52]],block:Di(-.375,.18,-.275,.32,3),rails:["Z-"],solution:{ang:5.0975,v:5.3461,a:0,b:0,el:0}},{id:"side2",name:"جدارين لجيب الوسط",lv:"وسط",goal:"جدارين بالترتيب، ونزّل الحمرا بجيب الوسط.",tip:"اضرب البيضا فوق الوسط شوي، وهادية.",cue:[-.15,.11],target:[[0,.52]],block:Di(-.165,.315,.015,.315,4),rails:["Z-","X+"],solution:{ang:5.6187,v:2.6,a:0,b:.15,el:0}},{id:"draw",name:"ارجع لها",lv:"وسط",goal:"نزّل الحمرا، وارجع بالبيضا للصفرا اللي وراك.",tip:"النقطة تحت مرة، وصوّب على نص الحمرا.",cue:[0,.39],target:[[0,.4726],[0,-.52]],block:[],rails:[],solution:{ang:1.5677,v:2.3964,a:0,b:-.4697,el:0}},{id:"long1",name:"راجع من آخر الطاولة",lv:"صعب",goal:"اضرب آخر الطاولة، وارجع نزّل الحمرا.",tip:"النقطة يسار الوسط، وقوية. صوّب على الجدار البعيد.",cue:[-.35,-.05],target:[[-1.045,.485]],block:Di(-.55,.025,-.45,.35,4),rails:["X+"],solution:{ang:.2988,v:5.9128,a:-.2782,b:-.0283,el:0}},{id:"spin",name:"من زاوية لزاوية",lv:"صعب",goal:"نزّل الحمرا والصفرا بضربة وحدة.",tip:"النقطة يسار. البيضا تنزّل الحمرا، وبعد الجدار تطلع يسار للصفرا.",cue:[.51,.245],target:[[1.045,.485],[1.045,-.485]],block:[],rails:[],solution:{ang:.369,v:5.1331,a:-.4272,b:-.1891,el:0}}],wl=n=>[ke(0,...n.cue),...n.target.map((t,e)=>ke(Sl[e],...t)),...n.block.map((t,e)=>ke(Mp+e,...t))],bp=(n,t=99)=>{let e=[];for(let i of n.ev){if(i.t>t||i.k==="ball"&&(i.a===0||i.b===0))break;i.k==="rail"&&i.id===0&&i.w!==e.at(-1)&&e.push(i.w)}return e},Lu=(n,t,e)=>{let i=bp(t,e),s=0;for(;s<n.rails.length&&i[s]===n.rails[s];)s++;return i.length>s?-1:s},yp=n=>n===1?"جدار واحد":n===2?"جدارين":`${n} جدران`;function Sp(n,t){let e=n.rails.length,i=Lu(n,t),s=t.potted.map(a=>a.id);if(t.first>=Mp)return"لمست كورة سودا.";if(i<0)return e?bp(t).length>e?"ضربت جدار زيادة قبل الهدف.":"الجدران مو بالترتيب.":"لمست جدار قبل الهدف.";if(t.first==null)return i<e?`وقفت البيضا بعد ${i?yp(i):"الضربة"}.`:"الجدران صح، بس ما لمست الهدف.";if(i<e)return i?`ضربت ${yp(i)} بس من ${e}.`:"لازم تمر على الجدار أول.";if(s.includes(0))return"طاحت البيضا.";let r=n.target.filter((a,o)=>!s.includes(Sl[o])).length;return r?n.target.length>1&&r===1?"طاحت وحدة، وباقي الثانية.":"لمست الهدف وما طاح.":""}var cn=n=>(n*100).toFixed(1),Cr=n=>n.map(([t,e],i)=>`${i?"L":"M"}${cn(e)} ${cn(-t)}`).join(""),Ca=(n,t,e,i="")=>`<circle class="${i}" cx="${cn(t)}" cy="${cn(-n)}" r="${cn(.028575)}" fill="${e}"/>`,Ir=(n,t,e,i)=>{let s=n.balls.findIndex(a=>a.id===t)*8,r=[];for(let a=Math.max(0,Math.round(e*60));a<n.frames.length&&a<=i*60&&!n.frames[a][s+7];a++)r.push([n.frames[a][s],n.frames[a][s+2]]);return r},Du=(n,t)=>{let e=0,i=1;for(;i<n.length&&e<t;i++)e+=Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]);return n.slice(0,i)},hM={},Uu=(n,t)=>hM[n]||=t(),Nu=(n,t)=>{let[e,i]=n.at(-1),s=n[Math.max(0,n.length-5)],r=Math.atan2(-(e-s[0]),i-s[1])*57.2958;return`<path class="tip" fill="${t}" d="M3 0L-3 -3L-3 3Z" transform="translate(${cn(i)} ${cn(-e)}) rotate(${r.toFixed(0)})"/>`},zu=(n,t,e)=>`<rect x="${cn(-e)}" y="${cn(-t)}" width="${cn(2*e)}" height="${cn(t-n)}" fill="#0f6b3c"/>`,Fu=(n,t,e,i,s)=>`<svg class="fig" viewBox="${cn(-e)} ${cn(-t)} ${cn(2*e)} ${cn(t-n)}" role="img" aria-label="${i}">${s}</svg>`,Qi=["#ffd24a","#ffffff","#8cc8f0"],Ou=(n,t,e,i,s)=>`<text x="${(n.at(-1)[1]*100+i).toFixed(1)}" y="${(-n.at(-1)[0]*100+s).toFixed(1)}" fill="${e}">${t}</text>`,wp=()=>Uu("roll",()=>{let n=[-.4,.16],t=[0,.16],e=-Math.asin(.7*.028575/.4),i=[.5,0,-.5],s=["فوق","وسط","تحت"],r=[[-1,-4],[-13,1],[-1,11]],a=i.map(c=>{let h=ei([ke(0,...n),ke(1,...t)],{ang:e,v:2.4,a:0,b:c,el:0},"normal");return[h,h.ev.find(f=>f.k==="ball").t]}),[o,l]=a[0];return Fu(-.55,.5,.42,"مسار البيضا بعد الضربة: النقطة فوق تكمل قدام، وتحت ترجع ورا",zu(-.55,.5,.42)+`<path class="dim" d="${Cr(Ir(o,0,0,l))}"/><path class="dim dash" d="${Cr(Ir(o,1,l,l+.4))}"/>`+a.map(([c,h],f)=>{let p=Du(Ir(c,0,h,h+3),[.42,.26,.36][f]);return`<path stroke="${Qi[f]}" d="${Cr(p)}"/>${Nu(p,Qi[f])}${Ou(p,s[f],Qi[f],...r[f])}`}).join("")+Ca(...n,"#f6f1e4")+Ca(...t,"#c9302c"))}),Tp=()=>Uu("side",()=>{let n=1.12-.7,t=[-.5,0,.5],e=["يسار","وسط","يمين"],i=[Qi[0],Qi[1],Qi[2]],s=t.map(r=>{let a=ei([ke(0,n,0)],{ang:0,v:2.2,a:r,b:0,el:0},"normal"),o=a.ev.find(l=>l.k==="rail").t;return[a,o]});return Fu(1.12-.85,1.12+.08,.37,"مسار البيضا بعد الجدار: النقطة يمين تطلعها يمين، ويسار تطلعها يسار",zu(1.12-.85,1.12,.37)+`<rect x="-37" y="${cn(-1.12-.08)}" width="74" height="8" fill="#4a2616"/><path class="dim" d="${Cr(Ir(s[1][0],0,0,s[1][1]))}"/>`+s.map(([r,a],o)=>{let l=Du(Ir(r,0,a,a+2),o===1?.52:.36);return`<path stroke="${i[o]}" d="${Cr(l)}"/>${Nu(l,i[o])}${Ou(l,e[o],i[o],[-4,-13,4][o],o===1?3:9)}`}).join("")+Ca(n,0,"#f6f1e4"))}),Ep=()=>Uu("lift",()=>{let n=[[0,Qi[1],"نايمة"],[55,Qi[2],"مرفوعة"]].map(([t,e,i])=>{let s=ei([ke(0,-.4,0)],{ang:-.16,v:2.6,a:.4,b:0,el:t/57.3},"normal");return[Du(Ir(s,0,0,3),t?.72:.76),e,i]});return Fu(-.5,.55,.42,"مسار البيضا مع رفع العصا ودوران يمين: تلف حول الكورة",zu(-.5,.55,.42)+n.map(([t,e,i],s)=>`<path stroke="${e}" d="${Cr(t)}"/>${Nu(t,e)}${Ou(t,i,e,s?0:-4,-4)}`).join("")+Ca(-.4,0,"#f6f1e4")+Ca(-.05,.05,"#17171b","blk"))});var Ve=null,Tl=null,Gn={off:!1},Us=()=>{try{if(Ve||=new(window.AudioContext||window.webkitAudioContext),Ve.state!=="running"&&Ve.resume(),!Tl){Tl=Ve.createBuffer(1,Ve.sampleRate*.4,Ve.sampleRate);let n=Tl.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{Ve=null}},Ia=(n,t,e,i,s="bandpass")=>{let r=Ve.createBufferSource(),a=Ve.createBiquadFilter(),o=Ve.createGain(),l=Ve.currentTime;r.buffer=Tl,a.type=s,a.frequency.value=n,a.Q.value=t,o.gain.setValueAtTime(i,l),o.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(a).connect(o).connect(Ve.destination),r.start(l,Math.random()*.1,e+.02)},Pr=(n,t,e,i=n)=>{let s=Ve.createOscillator(),r=Ve.createGain(),a=Ve.currentTime;s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(i,a+t),r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(1e-4,a+t),s.connect(r).connect(Ve.destination),s.start(a),s.stop(a+t+.02)},Ap=0,Rp=0;function Wn(n,t=1){if(Gn.off||!Ve||Ve.state!=="running")return;let e=Ve.currentTime;if(e-Ap>.02&&(Ap=e,Rp=0),!(++Rp>4))if(n==="ball"){let i=Math.min(1,t/4)**.7;Ia(2600+900*i,3,.035,.9*i),Pr(1900,.03,.22*i,1500)}else if(n==="rail"){let i=Math.min(1,t/5);Ia(260,.8,.11,.9*i,"lowpass")}else if(n==="pot")Ia(420,1,.2,.7),Pr(150,.16,.35,70),setTimeout(()=>Ve&&!Gn.off&&Ia(900,2,.06,.3),170);else if(n==="cue"){let i=.25+Math.min(1,t/7)*.7;Ia(1300,1.5,.045,i),Pr(320,.05,.3*i,180)}else n==="turn"?Pr(520,.09,.09):n==="tick"?Pr(880,.05,.08):n==="win"&&[523,659,784].forEach((i,s)=>setTimeout(()=>Ve&&!Gn.off&&Pr(i,.3,.12),s*130))}var Ip=new URLSearchParams(location.search),El=["localhost","127.0.0.1"].includes(location.hostname)?Ip.get("ps"):null,Pp="bilyardo-ksa-",Lp=()=>{if(!El)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[n,t]=El.split(":");return{host:n,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},Cp=null,Dp=()=>Cp||=new Promise((n,t)=>{if(window.Peer)return n();let e=document.createElement("script");e.src="vendor/peerjs.min.js",e.onload=n,e.onerror=()=>{Cp=null,t()},document.head.append(e)}),Bu=n=>location.origin+location.pathname+"?r="+n+(El?"&ps="+El:""),Pa=(Ip.get("r")||"").replace(/\D/g,"").slice(0,5),Al=n=>{let t=3735928559,e=1103547991;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function Up({room:n,onHi:t,onMsg:e,onDrop:i,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||Dp().then(()=>{o||(a=new window.Peer(Pp+n,Lp()),a.on("open",()=>s("")),a.on("connection",f=>{r.set(f,{id:null,at:Date.now()});let p=()=>{let u=r.get(f);r.delete(f),u?.id&&![...r.values()].some(g=>g.id===u.id)&&i(u.id)};f.on("data",u=>{let g=r.get(f);if(!(!g||!u||typeof u!="object")&&(g.at=Date.now(),u.t!=="p"))if(u.t==="hi"){let x=String(u.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(x))return;let m=Al(x);u.id=m;let d=t(m,u);if(d){f.send({t:"no",m:d});return}for(let[y,b]of[...r])y!==f&&b.id===m&&r.delete(y);g.id=m,e(m,u)}else if(u.t==="bye"){let x=g.id;g.id=null,x&&i(x,1)}else g.id&&e(g.id,u)}),f.on("close",p),f.on("error",p)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",f=>{if(f.type==="unavailable-id"){s("نجهز الغرفة…");try{a.destroy()}catch{}setTimeout(l,3e3)}else f.type!=="peer-unavailable"&&s("النت ضعيف، نحاول نرجع…")}))}).catch(()=>{s("النت ضعيف، نحاول نرجع…"),setTimeout(l,3e3)})};l();let c=(f,p)=>{try{f.open&&f.send(p)}catch{}},h=setInterval(()=>{for(let[f,p]of[...r])if(Date.now()-p.at>15e3){r.delete(f);try{f.close()}catch{}p.id&&![...r.values()].some(u=>u.id===p.id)&&i(p.id)}else c(f,{t:"p"})},4e3);return{to:(f,p)=>{for(let[u,g]of r)g.id===f&&c(u,p)},all:(f,p)=>{for(let[u,g]of r)g.id&&g.id!==p&&c(u,f)},close(){for(let f of r.keys())c(f,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function Np({room:n,hello:t,onMsg:e,onNet:i,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,f=(d=2500)=>{if(!c){if(l){if(d)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let y=a;a=null;try{y&&y.close()}catch{}if(h||!d)try{r&&r.destroy()}catch{}g()},d)}},p=()=>{h++,o=Date.now(),i(h>1?"لقينا الغرفة، بس ما وصلنا لها. تأكدوا إن الغرفة مفتوحة عند صاحبها، وادخلوا كلكم على نفس الواي فاي. نحاول لحالنا…":"الاتصال بطيء، نحاول مرة ثانية…"),f()},u=d=>{if(!c){c=!0,clearInterval(x);try{r.destroy()}catch{}s(d)}},g=()=>{c||Dp().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(Lp()),r.on("error",y=>{i(y.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز وإنها مفتوحة.":"النت ضعيف، نحاول مرة ثانية…"),f()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let d=()=>{let y=r.connect(Pp+n,{reliable:!0,serialization:"json"});if(!y)return f();a=y,o=Date.now(),y.on("open",()=>{y.was=1,h=0,o=Date.now(),i(""),y.send({t:"hi",...t()})}),y.on("data",b=>{if(o=Date.now(),!(!b||b.t==="p")){if(b.t==="no")return u(b.m);if(b.t==="end")return u("صاحب الغرفة قفلها.");e(b)}}),y.on("close",()=>{a===y&&!c&&!l&&(y.was&&i("انقطع الاتصال، نرجع نتصل…"),f())}),y.on("error",()=>{a===y&&!c&&!l&&!y.was&&p()})};r.open?d():r.once("open",d)}).catch(()=>{i("النت ضعيف، نحاول مرة ثانية…"),f()})},x=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return p();o&&Date.now()-o>14e3&&(o=Date.now(),i("انقطع الاتصال، نرجع نتصل…"),f())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&f(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),i("ندخلك الغرفة…"),g(),{send:d=>{try{if(a?.open)return a.send(d),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>u(""),200)}}}var Ge=n=>document.getElementById(n),ts=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),me={get(n,t){try{return JSON.parse(localStorage.getItem("bl-"+n))??t}catch{return t}},set(n,t){try{t==null?localStorage.removeItem("bl-"+n):localStorage.setItem("bl-"+n,JSON.stringify(t))}catch{}}},fM=n=>String(n).replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)),oe=(n,t,e)=>Math.min(e,Math.max(t,n)),ef=n=>structuredClone(n),rn=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,xe={x:rn('<path d="M6 6l12 12M18 6L6 18"/>'),menu:rn('<path d="M5 7h14M5 12h14M5 17h9"/>'),back:rn('<path d="M9 5l7 7-7 7"/>'),top:rn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10" opacity=".5"/>'),eye:rn('<path d="M3 17L21 7M3 17l3-5M21 7l-6 0"/>'),rep:rn('<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>'),play:rn('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),stop:rn('<path d="M8 5v14M16 5v14"/>'),hand:rn('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),down:rn('<path d="M12 5v13M6 13l6 6 6-6"/>'),on:rn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'),off:rn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),cpu:rn('<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 11v2M14 11v2M12 3v3M3 12h3M18 12h3"/>'),two:rn('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19q1-5 5-5t5 5M13 15q6-3 8 4"/>'),key:rn('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>'),free:rn('<path d="M4 20L17 7M17 7l3-3M14 4l6 6"/>')};xe.star=rn('<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z"/>');var $u=()=>me.get("tr",{}),dM={place:"yard",cloth:"green",pocket:"normal",aim:"short",clock:0,race:1},He={...dM,...me.get("cfg",{})},Oa=me.get("level","mid"),Nr=me.get("cnt",2),fi=me.get("names",[]),Ba=me.get("me",""),Ui=[0,1,2,3].map(n=>Ps(me.get("looks",[])[n],n)),zr=0,nf=0;Ba||(Ba="p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(36)).join("").slice(0,18).padEnd(12,"0"),me.set("me",Ba));var rs=Al(Ba);Gn.off=!!me.get("mute",0);var Fs=me.get("mir",1),pM={place:{yard:"المجلس",hall:"الصالة"},cloth:{green:"أخضر",blue:"أزرق",wine:"عنابي",camel:"وبري"},pocket:{wide:"واسعة",normal:"عادية",tight:"ضيقة"},aim:{long:"طويل",short:"قصير",none:"بدون"},clock:{0:"مفتوح",30:"٣٠ ثانية",45:"٤٥ ثانية",60:"٦٠ ثانية"},race:{1:"شوط واحد",2:"شوطين",3:"٣ أشواط",5:"٥ أشواط"},level:{easy:"سهل",mid:"وسط",hard:"صعب"},cnt:{2:"اثنين",4:"أربعة، فريقين"}},qu={cue:"خلف العصا",full:"الطاولة كاملة",top:"من فوق"},it=gp(Ge("cv"));it.dirty=()=>{Ol=performance.now()};it.mirror(Fs);var C=null,rt="menu",tt={ang:0,a:0,b:0,el:0,p:0,k:null},$e=!1,ns=me.get("tilt2",0),Un=innerWidth<innerHeight?0:-Math.PI/2,Be=!1,ka=!1,ss=me.get("pv","cue"),At={on:!1,x:0,h:.85,z:0,y:0,p:0},Va=0,La=0,Nn=innerHeight;var se=null,Wt=null,Ol=0,mM=!1,Fr=0,Ot=null,pi=null,ni=null,Bl="",hn={a:.6,p:.5,d:2.4},zt=null,Oe=!1,gM=!0,Ee=null,mi=0,zp=me.get("tip",0),le=()=>{Ol=performance.now()},Fp=()=>C.S,Ae=()=>C.S.b.find(n=>n.id===0),Me=()=>!!C&&(C.mode==="free"||C.mode==="local"||C.mode==="ai"&&Fp().team===0||C.mode==="net"&&Hn(Fp())?.id===rs),Wl=(n=tt.ang)=>Math.max(tt.el,yu(C.S.b,Ae(),n,tt.a,tt.b)),zi=()=>!!C&&C.mode!=="free"&&C.S.over===null&&Ml(C.S),Ll=n=>C.S.teams[n].map(t=>t.n).join(" و"),Op=0,be=(n,t=0,e=0)=>{let i=Ge("toast");if(!n){i.className="";return}i.textContent=n,i.className="on"+(t?" foul":""),clearTimeout(Op),Op=setTimeout(()=>i.className="",e||2200+n.length*35)},Jp=()=>{!C||C.mode==="free"||C.mode==="net"&&!Ot||me.set("save",C.S.over!==null&&sf()?null:{t:Date.now(),mode:C.mode,S:{...C.S},level:C.level,room:Ot?.room,pl:Ot?.pl})},sf=()=>C&&C.S.over!==null&&Math.max(...C.S.score)>=C.S.cfg.race,ii=(n,t,e=pM[n])=>`<div class="seg" role="group" style="--n:${Object.keys(e).length}">${Object.keys(e).map(i=>`<button data-a="opt" data-k="${n}" data-v="${i}" aria-pressed="${String(t)===i}">${n==="cloth"?`<i class="sw" style="--k:${Pi(Rr[i])}"></i>`:""}${e[i]}</button>`).join("")}</div>`,Ns=(n,t="menu")=>`<div class="top"><button class="sq" data-a="${t}" aria-label="رجوع">${xe.back}</button><h2>${n}</h2></div>`,xM=(n,t)=>({stripe:{16777215:5909040,16758944:7023132,10469631:2894408},jacket:{16777215:4608063,16767400:6048300,10335456:3096402},suit:{16777215:2829360,9414360:1845056,14201994:3812384}})[n]?.[t]??t,Da=(n,t,e,i,s,r)=>`<li><button data-a="${n}"><span class="ico${e?" s":""}" style="--k:${t}"><i>${i}</i></span><span><b>${s}</b><small>${r}</small></span></button></li>`,Lr=(n,t,e)=>`<input type="text" data-n="${n}" maxlength="16" autocomplete="off" aria-label="${t}" placeholder="${t}" value="${ts(e||"")}">`,Bp=()=>`<h3>المكان</h3>${ii("place",He.place)}<h3>لون القماش</h3>${ii("cloth",He.cloth)}<h3>الجيوب</h3>${ii("pocket",He.pocket)}<h3>خط التصويب</h3>${ii("aim",He.aim)}`,ku=()=>`<h3>وقت الضربة</h3>${ii("clock",He.clock)}<h3>الفوز بـ</h3>${ii("race",He.race)}`,kp=n=>n===1?"من أول محاولة":n===2?"من محاولتين":n<11?`من ${De(n)} محاولات`:`من ${De(n)} محاولة`,Xt="menu",Vu=null,Rl=["",""],vM=n=>Rl[0]===n?Rl[1]:(Vu||=new Promise((t,e)=>{let i=document.createElement("script");i.src="vendor/qrcode.js",i.onload=t,i.onerror=e,document.head.append(i)}),Vu.then(()=>{if(Rl[0]===n)return;let t=window.qrcode(0,"M");t.addData(Bu(n)),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);Rl=[n,`<div class="qr"><svg viewBox="-2 -2 ${e+4} ${e+4}" role="img" aria-label="باركود الغرفة"><path d="${i}"/></svg></div><p class="wait qrt">خويك يصوّر الباركود ويدخل</p>`],Xt==="lobby"&&ae()}).catch(()=>{Vu=null}),""),_M=()=>{let n=ss==="top"?{x:innerWidth<innerHeight?1:0,z:-.001}:{x:Math.cos(tt.ang),z:Math.sin(tt.ang)},t=Math.abs(n.x)>=Math.abs(n.z)?n.x>0?0:2:n.z>0?1:3,e=(o,l)=>[[l,-o],[-o,-l],[-l,o],[o,l]][t],i=t%2===0,s=i?.56:1.12,r=i?1.12:.56,a=Ii(C.S.cfg.pocket).pockets;return`<div class="plan" style="aspect-ratio:${(s+.16)/(r+.16)};--w:${i?"min(210px,56vw,34dvh)":"100%"}">${C.S.b.filter(o=>!o.out).map(o=>{let[l,c]=e(o.x,o.z);return`<i class="${o.id>8?"s":""}" style="left:${50+l/(s+.16)*50}%;top:${50+c/(r+.16)*50}%;--k:${Pi(Ls[o.id>8?o.id-8:o.id])};width:${.028575/(s+.16)*130}%"></i>`}).join("")}${a.map((o,l)=>{let[c,h]=e(Math.sign(o.x)*1.12,Math.sign(o.z)*.56);return`<button data-a="pick" data-v="${l}" aria-pressed="${tt.k===l}" aria-label="جيب ${De(l+1)}" style="left:${50+c/(s+.16)*50}%;top:${50+h/(r+.16)*50}%"></button>`}).join("")}</div>`},yM={menu:()=>{let n=me.get("save",null);return`<div class="menu"><h1>بلياردو</h1>${n&&n.S&&Date.now()-n.t<24*36e5?`<button class="pri wide" data-a="resume">كمّل لعبتك${n.S.cfg.race>1?`، ${De(n.S.score.join(" - "))}`:""}</button>`:""}<ul class="modes">${Da("ai","#e9b01e",0,xe.cpu,"ضد الكمبيوتر","سهل أو وسط أو صعب")}${Da("local","#1f4fa8",1,xe.two,"مع الربع","اثنين أو أربعة، كل واحد بدوره")}${Da("room","#c9302c",0,xe.key,"غرفة برمز","يدخلون عليك من أي مكان")}${Da("free","#1c7a48",1,xe.free,"تمرين حر","رتّب الكور وعيد الضربة لين تضبط")}${Da("tricks","#e0660f",0,xe.star,"تحديات",`ضبطت ${De(Object.keys($u()).length)} من ${De(sn.length)}`)}</ul><div class="foot"><button data-a="wear">لبسك</button><button data-a="look">الطاولة</button><button class="sq" style="flex:none" data-a="mute" aria-label="الصوت" aria-pressed="${!Gn.off}">${Gn.off?xe.off:xe.on}</button></div></div>`},wear:()=>{let n=Ui[zr],t=Ar[n.o],e=(i,s,r,a)=>`<div class="pal">${s.map((o,l)=>`<button data-a="dress" data-k="${i}" data-v="${l}" aria-pressed="${n[i]===l}" aria-label="${a} ${De(l+1)}"><i style="--k:${r(o)}"></i></button>`).join("")}</div>`;return`<div class="sheet wear">${Ns("اللبس")}<div class="seg" style="--n:4">${["أنت","لاعب ٢","لاعب ٣","لاعب ٤"].map((i,s)=>`<button data-a="who" data-k="who" data-v="${s}" aria-pressed="${zr===s}">${i}</button>`).join("")}</div><h3>اللبس</h3><div class="seg" style="--n:3">${Object.entries(Ar).map(([i,s])=>`<button data-a="dress" data-k="o" data-v="${i}" aria-pressed="${n.o===i}">${s.n}</button>`).join("")}</div><h3>${t.cn?"الشماغ":"اللون"}</h3>${t.cn?`<div class="seg" style="--n:2">${t.cn.map((i,s)=>`<button data-a="dress" data-k="c" data-v="${s}" aria-pressed="${n.c===s}">${i}</button>`).join("")}</div>`:e("c",t.c,i=>Pi(xM(n.o,i)),"لون")}${t.cn?"":`<h3>الشعر</h3><div class="seg" style="--n:3">${Object.entries(bu).map(([i,s])=>`<button data-a="dress" data-k="h" data-v="${i}" aria-pressed="${n.h===i}">${s}</button>`).join("")}</div>`}<h3>اللحية</h3><div class="seg" style="--n:2">${["بدون","بلحية"].map((i,s)=>`<button data-a="dress" data-k="b" data-v="${s}" aria-pressed="${n.b===s}">${i}</button>`).join("")}</div><h3>البشرة</h3>${e("s",rp,Pi,"بشرة")}<p class="wait" style="padding:14px 0 0">لاعب ٢ و٣ و٤ لـ«مع الربع». بالغرفة كل واحد يلبس من عنده.</p></div>`},tricks:()=>{let n=$u();return`<div class="sheet">${Ns("التحديات",C?"closeui":"menu")}<p class="wait" style="padding:0">نزّل الكورة الملونة بضربة وحدة. إذا فيه أرقام على الجدران، لازم البيضا تضربها بالترتيب أول. ولا تلمس السود. احترت؟ اضغط «شوف الحل» داخل التحدي، وتنلعب قدامك، وبعدها دورك.</p><ul class="modes tr">${sn.map((t,e)=>`<li><button data-a="trick" data-v="${e}"${C?.ch?.i===e?' aria-current="true"':""}><span class="nb${n[t.id]?" ok":""}">${De(e+1)}</span><span><b>${t.name}</b><small>${t.lv}${n[t.id]?`، ضبطتها ${kp(n[t.id])}`:""}</small></span></button></li>`).join("")}</ul></div>`},solved:()=>{let n=C.ch,t=n.i===sn.length-1;return`<div class="sheet solved"><h2>ضبطت!</h2><p>${sn[n.i].name}، ${kp(n.n)}${n.rec?". هذا أحسن رقم لك.":"."}</p><div class="stack"><button class="pri" data-a="${t?"tricks":"trnext"}">${t?"كل التحديات":"التحدي الجاي"}</button><div class="foot" style="margin:0"><button data-a="replay">الإعادة</button><button data-a="retry">العبها ثاني</button></div></div></div>`},look:()=>`<div class="sheet">${Ns("الطاولة والمكان")}${Bp()}<div class="go"><button class="pri wide" data-a="menu">تمام</button></div></div>`,ai:()=>`<div class="sheet">${Ns("ضد الكمبيوتر")}<h3>مستواه</h3>${ii("level",Oa)}${ku()}<h3>خط التصويب</h3>${ii("aim",He.aim)}<h3>اسمك</h3>${Lr(0,"اسمك",fi[0])}<div class="go"><button class="pri wide" data-a="startai">ابدأ</button></div></div>`,local:()=>`<div class="sheet">${Ns("مع الربع")}<h3>كم لاعب؟</h3>${ii("cnt",Nr)}<h3>${Nr==4?"الفريق الأول":"الأسماء"}</h3><div class="two">${Lr(0,"لاعب ١",fi[0])}${Lr(1,"لاعب ٢",fi[1])}</div>${Nr==4?`<h3>الفريق الثاني</h3><div class="two">${Lr(2,"لاعب ٣",fi[2])}${Lr(3,"لاعب ٤",fi[3])}</div>`:""}${ku()}<h3>خط التصويب</h3>${ii("aim",He.aim)}<div class="go"><button class="pri wide" data-a="startlocal">ابدأ</button></div></div>`,room:()=>`<div class="sheet">${Ns("غرفة برمز")}<h3>اسمك</h3>${Lr(0,"اسمك",fi[0])}<h3>عندك رمز؟</h3><div class="two" style="grid-template-columns:1fr auto"><input type="text" id="code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="رمز الغرفة" placeholder="٥ أرقام" value="${De(Pa)}"><button class="${Pa?"pri":""}" data-a="join">ادخل</button></div>${Pa?"":'<h3>أو افتح غرفتك</h3><button class="pri wide" data-a="open">افتح غرفة</button>'}</div>`,lobby:()=>{let n=!!Ot,t=ni?.pl||[];return`<div class="sheet"><div class="top"><button class="sq" data-a="leave" aria-label="اطلع">${xe.back}</button><h2>الغرفة</h2></div>${ni?`<p class="code" dir="ltr">${De(ni.room)}</p>`:""}${Bl?`<p class="wait" style="text-align:center">${ts(Bl)}</p>`:""}${n&&ni?`${vM(ni.room)}<button class="wide" data-a="share">أرسل رابط الغرفة</button>`:""}<h3>اللي بالغرفة</h3><ul class="pls">${t.map((e,i)=>`<li>${ts(e.n)}<span>${e.on?t.length>2?i%2?"الفريق الثاني":"الفريق الأول":"":"طلع"}</span></li>`).join("")}</ul>${n?`${ku()}${Bp()}<div class="go">${t.length<2?"<p>ننتظر واحد يدخل على الأقل، ولين أربعة.</p>":""}<button class="pri wide" data-a="startnet" ${t.filter(e=>e.on).length<2?"disabled":""}>ابدأ</button></div>`:ni?'<div class="go"><p>صاحب الغرفة يبدأ اللعبة.</p></div>':""}</div>`},pause:()=>`<div class="sheet"><div class="top"><h2>القائمة</h2><button class="sq" data-a="closeui" aria-label="رجوع للعب">${xe.x}</button></div>${MM()}<div class="stack">${C.mode==="net"&&!Ot?"":`<button data-a="again">${C.ch?"امسح المحاولات وابدأ من جديد":C.mode==="free"?"رص الكور من جديد":"عيد الشوط من أول"}</button>`}${Ot&&C.S.over===null&&!Me()?'<button data-a="skip">تخطَّ دور اللي يلعب</button>':""}<button data-a="mute" aria-pressed="${!Gn.off}">الصوت: ${Gn.off?"مقفل":"شغال"}</button><button data-a="mirror" aria-pressed="${!!Fs}">انعكاس الكور: ${Fs?"شغال":"مقفل"}</button><button class="quiet" data-a="quit">${C.mode==="net"?Ot?"اقفل الغرفة":"اطلع من الغرفة":"القائمة الرئيسية"}</button></div>${C.mode==="net"&&!Ot?"":`<h3>خط التصويب</h3>${ii("aim",C.S.cfg.aim)}`}</div>`,end:()=>{let n=C.S.over,t=sf(),e=C.mode!=="net"||Ot;return`<div class="sheet end"><p style="margin:0">${t&&C.S.cfg.race>1?"فاز بالمباراة":"فاز بالشوط"}</p><h2>${ts(Ll(n))}</h2><p>${ts(C.S.why)}</p><div class="sc"><small>${ts(Ll(0))}</small>${De(C.S.score[0])}<small>-</small>${De(C.S.score[1])}<small>${ts(Ll(1))}</small></div><div class="stack" style="margin-top:16px">${e?`<button class="pri" data-a="next">${t?"مباراة جديدة":"الشوط الجاي"}</button>`:"<p>صاحب الغرفة يبدأ الشوط الجاي.</p>"}<button data-a="replay">شوف آخر ضربة</button><button class="quiet" data-a="quit">${C.mode==="net"?"اطلع":"القائمة"}</button></div></div>`},spin:()=>`<div class="sheet spin"><div class="top"><h2>وين تضرب البيضا؟</h2><button class="ask" data-a="dots">شرح</button></div><div class="big" id="big" role="application" aria-label="مكان الضربة على البيضا"><i class="pt" id="bp"></i></div><p id="bt"></p><h3>رفع العصا</h3><input type="range" id="el" min="0" max="80" step="1" value="${Math.round(tt.el*57.3)}" aria-label="رفع العصا"><p id="et"></p><div class="foot"><button data-a="mid">بالوسط</button><button class="pri" data-a="closeui">تمام</button></div></div>`,dots:()=>{let n=(t,e,i,s)=>`<section class="why"><h3>${t}</h3><div>${e}<div><p>${i}</p><p class="use">${s}</p></div></div></section>`;return`<div class="sheet">${Ns("النقطة وش تسوي؟","spin")}<p>النقطة هي مكان ضربة العصا على البيضا، وتتحكم وين تروح البيضا بعدها. أغلب ضرباتك خلها بالوسط.</p>${n("فوق وتحت",wp(),"الفرق يبان بعد ما تضرب البيضا كورة. فوق: تكمل قدام. تحت: ترجع لك.","كورتك الجاية قدام؟ حطها فوق. كورتك الجاية ورا، أو خايف البيضا تطيح بالجيب؟ حطها تحت واضرب أقوى من الهادية.")}${n("يمين ويسار",Tp(),"الفرق يبان بعد الجدار. يمين: تطلع البيضا يمين. يسار: تطلع يسار.","تنفعك إذا البيضا بتضرب جدار وتبي تغيّر طريقها. وإذا بتنزّل كورة على طول خلها بالنص، لأن الجنب يحرف الكورة شوي.")}<section class="why"><h3>الزوايا</h3><p>تجمع الاثنين. مثل فوق يمين: البيضا تكمل قدام بعد الكورة، وتطلع يمين بعد الجدار.</p><p class="use">كل ما بعدت النقطة عن الوسط زاد التأثير، وآخرها الدايرة المنقطة.</p></section>${n("رفع العصا",Ep(),"إذا رفعت العصا والنقطة يمين أو يسار، تمشي البيضا بقوس وتلف على نفس الجهة.","تنفعك إذا فيه كورة سادة الطريق وتبي تلف حولها. غير كذا خلها نايمة.")}<div class="go"><button class="pri wide" data-a="spin">فهمت</button></div></div>`},call:()=>`<div class="sheet"><div class="top"><h2>بأي جيب تنزّل السودا؟</h2></div>${_M()}<p class="wait" style="padding:10px 0 0;text-align:center">لو طاحت بجيب ثاني خسرت، ولو طاحت معها البيضا خسرت.</p></div>`,replay:()=>`<div class="sheet rep"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="وقت الإعادة"><div class="seg">${[["back","خلف الضربة"],["ball","مع البيضا"],["pocket","من الجيب"],["side","من الجنب"],["top","من فوق"]].map(([n,t])=>`<button data-a="cam" data-v="${n}" aria-pressed="${zt.cam===n}">${t}</button>`).join("")}</div><div class="foot"><button class="sq" style="flex:none" data-a="pp" aria-label="${zt.on?"وقّف":"شغّل"}">${zt.on?xe.stop:xe.play}</button><button data-a="spd">${{1:"سرعة عادية",.5:"نص السرعة",.25:"ربع السرعة"}[zt.spd]}</button><button data-a="video" ${Ee&&!Ee.file?"disabled":""}>${Ee?Ee.file?"شارك الفيديو":"نسجل…":"احفظ فيديو"}</button><button class="pri" data-a="endrep" style="min-height:48px;font-size:17px">رجوع</button></div></div>`},ae=()=>{let n=Ge("ui"),t=document.activeElement?.dataset?.k,e=document.activeElement?.dataset?.v,i=n.firstChild?.scrollTop,s=n.dataset.s===Xt;n.innerHTML=Xt?yM[Xt]():"",n.dataset.s=Xt||"",s&&i&&(n.firstChild.scrollTop=i),t&&n.querySelector(`[data-k="${t}"][data-v="${e}"]`)?.focus({preventScroll:!0}),Xt==="spin"&&rf(),Qp(),le()},Je=n=>{Xt=n,ae()},MM=()=>{let n=C.S,t=rt==="aim"&&Me(),e=t&&!Be,i=C.mode==="free",s=(a,o,l)=>`<button data-a="${a}">${o}${l}</button>`,r=[e?s("rise",xe.back,"اترك العصا"):"",se&&(rt==="aim"||rt==="place")?s("replay",xe.rep,"الإعادة"):"",e&&zi()?s("call",xe.hand,"غيّر الجيب"):"",i&&!C.ch&&t&&C.prev?s("redo",xe.rep,"عيد الضربة"):"",i&&!C.ch&&t?s("arr",xe.hand,"رتّب الكور"):"",C.ch&&!C.ch.win&&C.ch.n>3?s("tip",xe.star,"تلميح"):"",C.ch?s("tricks",xe.free,"كل التحديات"):""].join("");return(e?`<h3>الكاميرا</h3><div class="seg" role="group" style="--n:3">${Object.keys(qu).map(a=>`<button data-a="view" data-v="${a}" aria-pressed="${ss===a}">${qu[a]}</button>`).join("")}</div>`:"")+(r?`<div class="quick">${r}</div>`:"")},bM=n=>{let t=C.S,e=Ea(t,n);return e===null?n===t.team?`<span>${t.brk?"الكسرة":"ما تحدد نوعه"}</span>`:"":Aa(t,n)?[1,2,3,4,5,6,7].map(s=>{let r=e?s+8:s;return`<i class="dot${e?" s":""}${t.b.find(a=>a.id===r)?.out?" x":""}" style="--k:${Pi(Ls[s])}"></i>`}).join(""):'<i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>السودا</span>'},Kp=n=>n<.3?"هادية":n<.6?"وسط":n<.85?"قوية":"كسرة",jp=50;function Qp(){let n=Ge("hud");if(n.hidden=!C||rt==="menu"||rt==="replay",Ge("walk").hidden=n.hidden||!Wa()||!!Xt||Oe,Ge("walk").hidden&&(Va=0),n.hidden){n.innerHTML="";return}let t=C.S,e=rt==="aim"&&Me(),i=e&&!Be,s=rt==="place"&&Me(),r=C.mode==="free",a=!!Xt;n.innerHTML=`<div class="bar"><button class="sq" data-a="pause" aria-label="القائمة">${xe.menu}</button>${C.ch?`<div class="pl on"><div><span>${De(C.ch.i+1)}. ${sn[C.ch.i].name}</span></div><p class="cnt">المحاولة ${De(C.ch.n+(rt==="run"&&!C.ch.demo||C.ch.win?0:1))}</p></div>`:r?"":[0,1].map(l=>`<div class="pl${t.team===l&&t.over===null?" on":""}"><div><span>${ts(t.team===l&&t.teams[l].length>1?Hn(t).n:Ll(l))}</span>${t.cfg.race>1?`<b>${De(t.score[l])}</b>`:""}</div><p>${bM(l)}</p>${t.team===l&&t.cfg.clock&&(rt==="aim"||rt==="place")?'<i class="clk" id="clk"></i>':""}</div>`).join("")}</div>`+(s&&!a&&!Oe?'<p class="goal mvh">اسحب البيضا للمكان اللي تبيه.</p>':"")+(C.ch?.demo&&!a?wM():C.ch&&!a&&(Be||rt==="run")?`<p class="goal">${sn[C.ch.i].goal}</p>`:"")+(a?"":`<div class="tools">${C.ch&&rt==="aim"&&!C.ch.win?'<button data-a="demo">'+xe.play+"شوف الحل</button>":""}${e&&t.hand&&!r?`<button data-a="mv">${xe.hand}حرّك البيضا</button>`:""}${se&&!i&&(rt==="aim"||rt==="place")&&!r?`<button data-a="replay">${xe.rep}الإعادة</button>`:""}${r&&!C.ch&&!i&&(e||s)?`${C.prev?'<button data-a="redo">عيد الضربة</button>':""}<button data-a="arr" aria-pressed="${Oe}">${Oe?"خلصت الترتيب":"رتّب الكور"}</button>${Oe&&t.b.some(l=>l.out)?'<button data-a="all">رجّع الطايحة</button>':""}`:""}${i&&zi()&&tt.k==null?'<button data-a="call" class="need"><i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i>اختر جيب السودا</button>':""}${i?'<button class="cueb" data-a="spin" aria-label="وين تضرب البيضا"><i class="pt" id="sp"></i></button>':""}${rt==="run"&&C.ch?`<button data-a="cut">${C.ch.demo?"خلاص، دوري":xe.rep+"عيدها"}</button>`:""}${rt==="run"&&C.mode!=="net"?`<button data-a="fast" aria-pressed="${!!Wt?.fast}">${xe.play}${Wt?.fast?"سرعة عادية":"سرّع"}</button>`:""}${!i&&!Oe?At.on||$e?`<button data-a="whole">${xe.top}الطاولة كاملة</button>`:`<button data-a="above">${xe.top}من فوق</button>`:""}</div>`+(e&&Be&&!Oe?'<button class="pri mid hold" data-a="grab">امسك البيضا</button>':"")+(s&&!Oe?'<button class="pri mid hold" data-a="ok">تمام هنا</button>':"")+(i?`<div class="pow${$e?" t":""}" id="pow" role="slider" tabindex="0" aria-label="قوة الضربة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em></em><b>اسحب<br>واترك</b>${xe.down}<u></u>${C.ch?.pw?`<s style="top:${C.ch.pw*100}%"></s>`:""}</div>`:"")),jp=n.firstChild.getBoundingClientRect().bottom;let o=Ge("sp");o&&(o.style.left=50+tt.a*50+"%",o.style.top=50-tt.b*50+"%")}var rf=()=>{let n=Ge("bp");if(!n)return;n.style.left=50+tt.a*50+"%",n.style.top=50-tt.b*50+"%";let t=Math.abs(tt.b)<.08?"":tt.b>0?"تكمل قدام":"ترجع ورا",e=Math.abs(tt.a)<.08?"":tt.a>0?"تطلع يمين بعد الجدار":"تطلع يسار بعد الجدار";Ge("bt").textContent=[t,e].filter(Boolean).join("، ")||"ضربة بالوسط",Ge("et").textContent=tt.el>.1?`${De(Math.round(tt.el*57.3))} درجة. `+(e?"البيضا تلف بمسارها":"ارفعها مع دوران عشان تلف البيضا"):"العصا نايمة";let i=Ge("sp");i&&(i.style.left=n.style.left,i.style.top=n.style.top)};function es(n,t,e){mi++,e||(e=Ds({...He},t,Math.random()<.5?0:1)),C={mode:n,S:e,level:Oa,prev:null},se=null,Wt=null,Oe=$e=At.on=!1,it.trail(null),it.tryLine(null),it.goals(null),os(C.S.cfg),Xt="",$n(!0)}function Yu(){let n=Ae(),t=C.S,e=C.mode==="free"||t.brk?t.b.filter(r=>r.id&&!r.out):t.b.filter(r=>!r.out&&ji(t,r.id));if(!e.length)return;let i=e.filter(r=>Ki(t.b,n.x,n.z,Math.atan2(r.z-n.z,r.x-n.x)).id===r.id),s=(i.length?i:e).reduce((r,a)=>Math.hypot(r.x-n.x,r.z-n.z)<Math.hypot(a.x-n.x,a.z-n.z)?r:a);tt.ang=Math.atan2(s.z-n.z,s.x-n.x)}function $n(n){let t=C.S;if(Object.assign(tt,{a:0,b:0,el:0,p:0,k:null}),Xn=null,it.set(t.b),Jp(),mM=!1,Wt=null,t.over!==null){rt="over",it.cue(0),it.aim(null),n!==2&&Wn("win"),Je("end");return}if(["end","spin","call","dots"].includes(Xt)&&(Xt=""),Yu(),Fr=t.cfg.clock&&C.mode!=="free"?Date.now()+t.cfg.clock*1e3:0,ka=!1,C.mode==="ai"&&t.team===1){rt="think",Fr=0;let e=++mi;Ju(),ae();let i=Date.now();Pu(ef(t),C.level).then(s=>setTimeout(()=>{if(e!==mi||rt!=="think")return;s.place&&Object.assign(Ae(),s.place),it.set(C.S.b),zi()&&s.shot.k!=null&&(tt.k=s.shot.k,be("الكمبيوتر اختار جيب السودا.",0,2600));let r=tt.ang,a=Math.atan2(Math.sin(s.shot.ang-r),Math.cos(s.shot.ang-r)),o=0,l=Date.now();Ni={id:"q"+C.S.teams.flat().indexOf(Hn(C.S)),ang:s.shot.ang};let h=setInterval(()=>{if(e!==mi||rt!=="think")return Ni=null,clearInterval(h);if(le(),!o&&Date.now()-l<3500&&!it.ready4(Ni.id))return;o++;let f=Math.min(1,o/22);tt.ang=r+a*(1-(1-f)**3),tt.p=Math.max(0,(o-22)/14)*kr(s.shot.v),le(),o>=36&&(clearInterval(h),Vr(s.shot))},28)},Math.max(0,500-Date.now()+i)));return}rt=t.hand===1&&C.mode!=="free"?"place":"aim",Be=rt==="aim"&&Me(),rt==="place"&&Me()&&(At.on=!1),Ju(),ae(),mn(1),Me()&&(!n&&C.mode!=="free"&&Wn("turn"),zp||(zp=1,me.set("tip",1),setTimeout(()=>be("المس البيضا وتمسكها. بعدها حرّك إصبعك عشان تصوّب، واسحب القوة لتحت واترك.",0,7500),700)))}var Bs=n=>{if(!(rt!=="aim"||!Me()||Xt==="solved")){if(Be=!1,$e=ss==="top",At.on=!1,zi()&&tt.k==null&&(Xt="call"),n?.id){let t=Ae();tt.ang=Math.atan2(n.z-t.z,n.x-t.x)}Wn("turn"),ae(),mn(1)}},tm=10.6,kl=n=>.12+Math.pow(n,2.2)*tm,kr=n=>oe((n-.12)/tm,0,1)**(1/2.2);function Vr(n,t){if(rt==="run")return;rt==="replay"&&Ya(!0),n={...n,el:Math.max(n.el||0,yu(C.S.b,Ae(),n.ang,n.a,n.b))},n={...n,s:n.s||Is(n.ang,n.v,n.a,n.b,n.el)};let e=C.S,i=ef(e.b);mi++;let s=ei(i,n,e.cfg.pocket);if(s.ids=i.map(o=>o.id),s.shot=n,s.start=i,s.cfg=e.cfg,se=s,Me()&&!Be&&!$e&&!C.ch&&cf(),C.mode==="net")for(let o of Xl.keys())lf(o);C.prev={b:i,aim:{...tt,ang:n.ang}};let r=Math.max(.05,tt.p*.3),a=Ki(i,Ae().x,Ae().z,n.ang);Wt={mine:Me(),t:-oe(2.2*r/n.v,.1,.3),e:0,pull:r,go:a.id==null?.05:oe(a.d-.004,.003,.05),res:t||null,c:{...Ae()},end:(s.frames.length-1)/60},C.mode==="net"&&(Ot?(Wt.res=Ra(e,s,n.k),Ot.net.all({t:"shot",n:e.n,shot:n,b:i,res:Wt.res}),me.set("save",{t:Date.now(),mode:"net",S:Wt.res.S,room:Ot.room,pl:Ot.pl})):t||pi.net.send({t:"shot",n:e.n,shot:n,x:Ae().x,z:Ae().z})),Wt.t0=Wt.t,C.ch&&SM(s),rt="run",Fr=0,["spin","pause","call","dots"].includes(Xt)&&(Xt=""),it.aim(null),it.halo(null),ae()}function af(){let n=C.S;if(C.ch)return AM();if(C.mode==="free"){n.b=se.balls.map(i=>({...i}));let e=Ae();if(e.out){e.out=0,e.q=[0,0,0,1],n.hand=0;let i=[[Mn,0],[Mn-.1,0],[Mn,.2],[Mn,-.2],[Mn-.2,.3]].find(s=>ml(n.b,...s))||[0,0];e.x=i[0],e.z=i[1]}return gM&&(it.trail(null),it.trail(se)),$n()}let t=C.mode==="net"?Wt.res:Ra(n,se,se.shot.k);t&&em(t)}function em(n){let t=Hn(C.S);C.S=n.S,Wt=null;let e=C.S.over===null?Hn(C.S):null,i=n.msg.map(s=>s.endsWith(" له")?`${t.n} له ${s.slice(0,-3)}`:s);C.S.over===null&&(n.foul?be(`فاول على ${t.n}: ${n.foul}. ${e.n} يحط البيضا ${C.S.hand===2?"ورا الخط":"وين ما يبي"}.`,1):i.length?be(i.join(". ")):n.keep||be(`دور ${e.n}`,0,1500)),$n()}function Hu(n){let t=sn[n],e=Ds({...He,pocket:"normal",clock:0,race:1},[[{n:""}],[{n:""}]],0);e.brk=!1,e.hand=0,e.b=wl(t),Un=innerWidth<innerHeight?0:-Math.PI/2,es("free",null,e),C.ch={i:n,n:0};let[i,s]=t.target[0];tt.ang=Math.atan2(s-t.cue[1],i-t.cue[0]),it.goals(t),ae()}var SM=n=>{let t=C.ch,e=sn[t.i].rails.length,i=n.ev.filter(o=>o.k==="rail"&&o.id===0),s=Math.min(n.first==null?99:n.firstT+.4,i[e+2]?.t??99),r=n.ids.indexOf(0)*8,a=[];for(let o=0;o<n.frames.length&&o<=s*60+1&&!n.frames[o][r+7];o++)a.push([n.frames[o][r],n.frames[o][r+2]]);t.demo||t.n++,t.k=0,it.tryLine(a),it.tryGo(0)},wM=()=>{let n=sn[C.ch.i].solution,t=Math.round(n.el*57.3);return`<p class="goal demo"><span class="mini"><i class="pt" style="left:${50+n.a*50}%;top:${50-n.b*50}%"></i></span><span>شوف وين يصوّب ووين النقطة. القوة: ${Kp(kr(n.v))}${t?`، والعصا مرفوعة ${De(t)} درجة`:""}.</span></p>`};function TM(){let n=C?.ch;if(!n||n.win||n.demo||rt!=="aim")return;let t=C,e=sn[n.i].solution,i=++mi,s=tt.ang,r=Math.atan2(Math.sin(e.ang-s),Math.cos(e.ang-s)),a=performance.now(),o=kr(e.v);n.demo={aim:{...tt},prev:C.prev,rep:se,stand:Be},be(""),Xt="",rt="think",Be=$e=At.on=!1,Object.assign(tt,{a:e.a,b:e.b,el:e.el,p:0}),ae();let l=setInterval(()=>{if(i!==mi||C!==t||rt!=="think")return clearInterval(l);let c=(performance.now()-a)/1e3,h=oe((c-.5)/1.1,0,1);if(tt.ang=s+r*(1-(1-h)**3),tt.p=o*oe((c-2.8)/.8,0,1),le(),c>3.75){clearInterval(l),Vr({...e});let f=se.potted.filter(p=>Sl.includes(p.id)).at(-1);f&&(Wt.end=Math.min(Wt.end,f.t+1.2))}},16)}function EM(){let n=C.ch,t=sn[n.i],e=n.demo;n.demo=null,n.pw?it.tryDrop():it.tryKeep(),n.pw=kr(t.solution.v),se=e.rep,C.S.b=wl(t),it.goals(t),$n(1),C.prev=e.prev,Object.assign(tt,{a:t.solution.a,b:t.solution.b,el:t.solution.el,p:0,ang:e.aim.ang}),e.stand||Bs(),Or=!0,ae(),be("دورك. النقطة جاهزة، صوّب مع الخط الأزرق، واسحب القوة لين العلامة.",0,4500)}function AM(){if(C.ch.demo)return EM();let n=C.ch,t=sn[n.i],e=Sp(t,se);if(Wt=null,it.tryEnd(!e),e)return be(e,0,2600),Zu();let i=$u();n.win=1,n.rec=!i[t.id]||n.n<i[t.id],n.rec&&me.set("tr",{...i,[t.id]:n.n}),C.S.b=se.balls.map(s=>({...s})),it.set(C.S.b),it.goals({...t,target:[]},t.rails.length),rt="aim",Be=!0,$e=At.on=!1,Wn("win"),Je("solved")}function Zu(){let n=C.ch,t=sn[n.i],e=C.prev?.aim;n.win&&(n.win=n.pw=0,n.n=0,it.tryLine(null)),C.S.b=wl(t),it.goals(t),Xt==="solved"&&(Xt=""),$n(1),e&&Object.assign(tt,e,{p:0}),Bs(),Or=!0}var RM=()=>{let n=Hn(C.S).n;C.S=Ru(C.S),be(`خلص وقت ${n}. دور ${Hn(C.S).n}.`,1),Ot&&Ot.net.all({t:"st",S:C.S,m:`خلص وقت ${n}. دور ${Hn(C.S).n}.`}),$n()};function CM(){let n=C.S,t=sf(),e=1-n.start,i=Ds(n.cfg,n.teams,e,t?[0,0]:n.score);C.S=i,se=null,C.prev=null,it.trail(null),Ot&&Ot.net.all({t:"st",S:i}),Xt="",$n()}function IM(){se&&(zt={back:rt,scr:Xt,t:0,on:!0,spd:.5,cam:"back",e:0},rt="replay",it.cue(0),it.aim(null),it.halo(null),os(se.cfg),be(""),Je("replay"))}function Ya(n){if(!zt)return;nm(!0),rt=zt.back;let t=zt.scr;zt=null,it.set(C.S.b),n?Xt="":(Xt=t,ae())}function PM(){if(Ee?.file){let e=Ee.file;if(navigator.canShare?.({files:[e]}))navigator.share({files:[e]}).catch(()=>{});else{let i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=e.name,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3)}return}let n=Ge("cv"),t=window.MediaRecorder&&["video/mp4","video/webm;codecs=vp9","video/webm"].find(e=>MediaRecorder.isTypeSupported(e));if(!t||!n.captureStream)return be("جهازك ما يدعم حفظ الفيديو من هنا. جرّب تسجيل الشاشة.");try{let e=new MediaRecorder(n.captureStream(60),{mimeType:t,videoBitsPerSecond:9e6}),i=[];Ee={r:e},e.ondataavailable=s=>s.data.size&&i.push(s.data),e.onstop=()=>{if(!Ee||Ee.r!==e)return;if(Ee.drop){Ee=null;return}let s=t.split(";")[0];Ee={r:e,file:new File(i,"بلياردو."+s.split("/")[1],{type:s})},rt==="replay"&&(ae(),be("الفيديو جاهز."))},e.start(),zt.t=-.4,zt.e=0,zt.on=!0,ae()}catch{Ee=null,be("ما قدرنا نسجل. جرّب تسجيل الشاشة.")}}var nm=n=>{if(Ee){if(Ee.file){n&&(Ee=null);return}Ee.drop=n,Ee.r.state!=="inactive"&&Ee.r.stop()}},Vl=()=>(fi[0]||"").trim()||"لاعب",im=n=>{Bl=n,Xt==="lobby"?ae():n&&C&&be(n)},Dl=()=>{ni={room:Ot.room,pl:Ot.pl.map(n=>({n:n.n,on:n.on}))},Ot.net.all({t:"lob",lob:ni,cfg:He}),Xt==="lobby"&&ae()};function Vp(n){Ot={room:n?.room||String(1e4+Math.floor(Math.random()*89999)),pl:n?.pl||[{id:rs,n:Vl(),on:!0,k:Ui[0]}]},Ot.pl.forEach(e=>e.on=e.id===rs);let t=()=>C?.mode==="net";Ot.net=Up({room:Ot.room,onNet:im,onHi(e,i){let s=Ot.pl.find(a=>a.id===e);if(!s&&t())return"اللعبة بدأت، انتظرهم يخلصون.";if(!s&&Ot.pl.length>=4)return"الغرفة مليانة.";let r=String(i.n||"").trim().slice(0,16)||"لاعب";return s?(s.on=!0,i.k&&(s.k=Ps(i.k))):Ot.pl.push({id:e,k:i.k?Ps(i.k):void 0,n:Ot.pl.some(a=>a.n===r)?r+" "+De(Ot.pl.length+1):r,on:!0}),""},onMsg(e,i){let s=Ot.pl.find(a=>a.id===e);if(!s)return;if(i.t==="hi"){Dl(),t()&&(Ot.net.to(e,{t:"st",S:Wt?.res?Wt.res.S:C.S}),be(`${s.n} رجع`));return}if(!t())return;let r=["aim","place","replay"].includes(rt)&&Hn(C.S)?.id===e&&C.S.over===null;if(i.t==="pos"){let a={...i,id:e};rm(a),Ot.net.all(a,e);return}i.t==="aim"&&r?(sm(i),Ot.net.all(i,e)):i.t==="shot"&&r&&i.n===C.S.n&&LM(i.shot)&&(C.S.hand&&Li(C.S,+i.x,+i.z)&&Object.assign(Ae(),{x:+i.x,z:+i.z}),tt.p=kr(i.shot.v),tt.ang=i.shot.ang,Vr(i.shot))},onDrop(e,i){let s=Ot.pl.find(r=>r.id===e);s&&(s.on=!1,it.leave(e),t()?be(i?`${s.n} طلع من اللعبة. تقدر تتخطى دوره من القائمة.`:`${s.n} انقطع اتصاله. ننتظره، أو تخطَّ دوره من القائمة.`,0,5e3):Ot.pl=Ot.pl.filter(r=>r.id!==e),Dl())}}),Xt="lobby",rt="menu",Dl(),ae()}var LM=n=>n&&[n.ang,n.v,n.a,n.b,n.el].every(Number.isFinite)&&n.v>0&&n.v<=11.1&&n.a*n.a+n.b*n.b<=.31&&n.el>=0&&n.el<=_u+.004&&(n.k==null||Number.isInteger(n.k)&&n.k>=0&&n.k<6)&&(delete n.s,!0),sm=n=>{if(!(rt==="replay"||rt==="run"||Me()||![n.g,n.p,n.x,n.z,n.a,n.b,n.e].every(Number.isFinite))){if(ka=!!n.s,Object.assign(tt,{ang:n.g,p:oe(n.p,0,1),a:n.a,b:n.b,el:n.e,k:Number.isInteger(n.k)&&n.k>=0&&n.k<6?n.k:null}),C.S.hand){let t=Ae();t.x=oe(n.x,-1.12,1.12),t.z=oe(n.z,-.56,.56),it.set(C.S.b),rt==="place"&&n.d&&(rt="aim")}le()}};function DM(n){pi={},ni=null,pi.net=Np({room:n,onNet:im,hello:()=>({id:Ba,n:Vl(),k:Ui[0]}),onEnd(t){pi=null,ni=null,t&&be(t,0,5e3),Ku()},onMsg(t){t.t==="lob"?(ni=t.lob,t.cfg&&!C&&os({...He,...t.cfg}),Xt==="lobby"&&ae()):t.t==="aim"&&C?sm(t):t.t==="pos"?rm(t):t.t==="st"&&t.S?(t.m&&be(t.m,1),C?(rt==="replay"&&Ya(!0),mi++,C.S=t.S,os(t.S.cfg),Xt==="end"&&(Xt=""),$n(t.S.over!==null?2:0)):es("net",null,t.S)):t.t==="shot"&&C&&(rt==="run"&&Wt&&t.n===C.S.n?(Wt.res=t.res,Wt.done&&af()):t.n===C.S.n?(C.S.b=t.b,tt.p=kr(t.shot.v),tt.ang=t.shot.ang,Vr(t.shot,t.res)):(C.S=t.res.S,$n()))}}),Xt="lobby",rt="menu",ae()}var rm=n=>{if(typeof n.id=="string"&&n.id!==rs&&Number.isFinite(n.x)&&Number.isFinite(n.z)){let t=C?.S.teams.flat();(t?t.findIndex(i=>i.id===n.id):-1)>=0&&(Xl.set(n.id,n),lf(n.id),le())}},am=n=>{let t=C.S.teams.flat()[n];return C.mode==="net"?t.id===rs?Ui[0]:Ps(t.k,n):C.mode==="ai"?Ps({o:"suit",c:0,h:"short04",b:0,s:0}):Ui[UM(n)]},UM=n=>{let t=C.S.teams[0].length;return n<t?t>1?n:0:t>1?n:1},om=n=>C.mode==="net"?C.S.teams.flat()[n].id:"q"+n,of=()=>{let n=C.S.teams.flat(),t=Hn(C.S);return n.indexOf(t)},Ju=()=>{if(C.mode==="net")return;if(C.mode==="free")return it.leave();let n=C.S.teams.flat(),t=C.mode==="ai"?0:of();it.leave("q"+t);let e=0;n.forEach((i,s)=>{if(s===t)return;let[r,a]=uf(Un+[.5,-.5,.95][e++],.45);it.person("q"+s,r,a,i.n,am(s))})},Xl=new Map,lf=n=>{let t=Xl.get(n),e=C.S.teams.flat(),i=e.findIndex(o=>o.id===n);if(i<0)return;let s=e.filter(o=>o.id!==rs).findIndex(o=>o.id===n),[r,a]=t.r?uf(Un+[.5,-.5,.95][s],.42):[oe(t.x,-2.6,2.6),oe(t.z,-2.2,2.2)];it.person(n,r,a,e[i].n,am(i))},Gu=0,Hp="",NM=n=>{if(C?.mode!=="net"||n-Gu<160)return;let[t,e]=GM().map(a=>Math.round(a*100)/100),i=!At.on&&!(rt==="aim"&&Me()&&!Be)&&!(rt==="run"&&Wt?.mine)?1:0,s=t+","+e+i;if(s===Hp&&n-Gu<3e3)return;Gu=n,Hp=s;let r={t:"pos",id:rs,x:t,z:e,r:i};Ot?Ot.net.all(r):pi?.net.send(r)},Gp=0,mn=n=>{if(C?.mode!=="net"||!Me())return;let t=performance.now();if(!n&&t-Gp<90)return;Gp=t;let e=Ae(),i={t:"aim",g:tt.ang,p:tt.p,a:tt.a,b:tt.b,e:tt.el,x:e.x,z:e.z,d:rt==="aim"?1:0,s:Be?1:0,k:tt.k};Ot?Ot.net.all(i):pi?.net.send(i)};function Ku(){mi++,C=null,rt="menu",Wt=null,se=null,zt=null,$e=!1,Ot=pi=null,Bl="",it.cue(0),it.aim(null),it.halo(null),it.trail(null),it.tryLine(null),it.goals(null),it.leave(),lm(),os(He),Je("menu")}var Ul=()=>{it.person("fit",1.95,-1.25,"",Ui[zr],nf),it.fitLight(1),le()},zM=()=>{it.men.has("fit")&&(it.leave("fit"),it.fitLight(0))},lm=()=>{let n=Au(()=>.37);n[0].x=Mn,it.set(n)},Ha={menu:()=>{zM(),Je("menu")},wear:()=>{nf=.35,Ul(),Je("wear")},who(n){zr=+n.dataset.v,Ul(),ae()},dress(n){let t=n.dataset.k,e=n.dataset.v,i={...Ui[zr],[t]:t==="o"||t==="h"?e:+e};t==="o"&&(i.c=0),Ui[zr]=Ps(i),me.set("looks",Ui),Ul(),ae()},look:()=>Je("look"),ai:()=>Je("ai"),local:()=>Je("local"),room:()=>Je("room"),closeui(){if(Xt="",C?.ch?.win)return Zu();ae()},tricks:()=>Je("tricks"),trick(n){Hu(+n.dataset.v)},trnext(){Hu(C.ch.i+1)},retry:Zu,cut(){rt==="run"&&!Wt.done&&(Wt.done=1,af())},tip(){Xt="",ae(),be(sn[C.ch.i].tip,0,8e3)},pause:()=>Je("pause"),opt(n){let t=n.dataset.k,e=n.dataset.v;t==="level"?(Oa=e,me.set("level",e)):t==="cnt"?(Nr=+e,me.set("cnt",Nr)):((t==="clock"||t==="race")&&(e=+e),Xt==="pause"&&(C.S.cfg={...C.S.cfg,[t]:e},Ot&&Ot.net.all({t:"st",S:C.S})),He={...He,[t]:e},me.set("cfg",He),C||os(He),Ot&&!C&&Dl()),ae()},mirror(){Fs=Fs?0:1,me.set("mir",Fs),it.mirror(Fs),ae()},mute(){Gn.off=!Gn.off,me.set("mute",Gn.off?1:0),ae(),Wn("turn")},startai:()=>es("ai",[[{n:Vl()==="لاعب"?"أنت":Vl()}],[{n:"الكمبيوتر"}]]),startlocal(){let n={},t=e=>{let i=(fi[e]||"").trim()||"لاعب "+De(e+1);for(;n[i];)i+=" "+De(e+1);return n[i]=1,{n:i}};es("local",Nr===4?[[t(0),t(1)],[t(2),t(3)]]:[[t(0)],[t(1)]])},free(){let n=Ds({...He,clock:0,race:1},[[{n:""}],[{n:""}]],0);n.hand=0,es("free",null,n)},resume(){let n=me.get("save",null);if(!n)return Je("menu");n=JSON.parse(JSON.stringify(n).replace(/"id":"(p-[a-z0-9]+)"/g,(t,e)=>`"id":"${Al(e)}"`)),Oa=n.level||Oa,n.mode==="net"?(Vp(n),es("net",null,n.S)):es(n.mode,null,n.S)},open:()=>Vp(),join(){let n=fM(Ge("code").value).replace(/\D/g,"");if(n.length!==5)return be("الرمز ٥ أرقام.");DM(n)},share(){let n=Bu(Ot.room);navigator.share?navigator.share({title:"بلياردو",text:`تعال نلعب بلياردو. رمز الغرفة ${De(Ot.room)}`,url:n}).catch(()=>{}):navigator.clipboard?.writeText(n).then(()=>be("نسخنا لك الرابط.")).catch(()=>be(n))},startnet(){let n=Ot.pl.filter(e=>e.on).map(({id:e,n:i,k:s})=>({id:e,n:i,k:s}));if(Ot.pl=Ot.pl.filter(e=>e.on),n.length<2)return;let t=Ds({...He},[n.filter((e,i)=>i%2===0),n.filter((e,i)=>i%2)],Math.random()<.5?0:1);es("net",null,t),Ot.net.all({t:"st",S:t})},leave(){if(Ot&&Ot.net.close(),pi){let n=pi.net;pi=null,n.close()}Ku()},quit(){C?.mode==="net"?(Ot&&me.set("save",null),Ha.leave()):Ku()},again(){if(C.ch)return Hu(C.ch.i);if(C.mode==="free")return Ha.free();let n=C.S;At.on=$e=!1,C.S=Ds(n.cfg,n.teams,n.start,(n.over!==null,n.score)),se=null,mi++,Ot&&Ot.net.all({t:"st",S:C.S}),Xt="",rt==="replay"&&(zt=null),$n()},skip(){if(rt==="run")return;let n=Hn(C.S).n;C.S=Ru(C.S),C.S.hand=0,C.S.foul="",C.S.brk&&(C.S.hand=2),Ot.net.all({t:"st",S:C.S}),be(`تخطينا دور ${n}`),Xt="",$n()},next:CM,replay:IM,endrep:()=>Ya(),cam(n){zt.cam=n.dataset.v,zt.jump=1,ae()},pp(){!zt.on&&zt.t>=(se.frames.length-1)/60&&(zt.t=0,zt.e=0),zt.on=!zt.on,ae()},spd(){zt.spd={1:.25,.25:.5,.5:1}[zt.spd],ae()},video:PM,view(n){ss=qu[n.dataset.v]?n.dataset.v:"cue",me.set("pv",ss),$e=ss==="top",ae()},whole(){At.on=$e=!1,ae()},above(){At.on=!1,$e=!0,ae()},rise(){$e||cf(),Be=!0,tt.p=0,ae(),mn(1)},fast(){Wt&&(Wt.fast=!Wt.fast),ae()},call:()=>Je("call"),pick(n){mm(+n.dataset.v)},grab(){Bs()},spin:()=>Je("spin"),dots(){be(""),Je("dots")},demo:TM,mid(){tt.a=tt.b=tt.el=0,ae(),mn(1)},mv(){rt="place",At.on=!1,ae()},ok(){let n=Ae();if(!Li(C.S,n.x,n.z))return be("ما ينفع هنا، حرّكها شوي.");rt="aim",Yu(),Bs()},arr(){Oe=!Oe,rt=Oe?"place":"aim",$e=Oe,Oe||(Yu(),Be=!0),ae()},all(){for(let n of C.S.b)if(n.out){let t=0;do n.x=(Math.random()-.5)*1.8,n.z=(Math.random()-.5)*.9;while(C.S.b.some(e=>e!==n&&!e.out&&Math.hypot(e.x-n.x,e.z-n.z)<2.1*.028575)&&t++<200);n.out=0,n.q||=[0,0,0,1]}it.set(C.S.b),ae()},redo(){let n=C.prev;C.S.b=ef(n.b),it.set(C.S.b),Object.assign(tt,n.aim,{p:0}),rt="aim",Oe=!1,Bs()}};document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");!t||t.disabled||(Us(),Xt==="pause"&&["view","rise","replay","mv","call","redo","arr"].includes(t.dataset.a)&&(Xt=""),Ha[t.dataset.a]?.(t))});document.addEventListener("input",n=>{let t=n.target;t.dataset.n!=null?(fi[+t.dataset.n]=t.value.slice(0,16),me.set("names",fi)):t.id==="el"?(tt.el=t.value/57.3,rf(),le(),mn()):t.id==="scrub"&&(zt.on=!1,zt.t=t.value/1e3*(se.frames.length-1)/60,zt.e=se.ev.findIndex(e=>e.t>zt.t),zt.e<0&&(zt.e=se.ev.length),le())});document.addEventListener("change",n=>{n.target.id==="scrub"&&cm()});var cm=()=>{let n=document.querySelector("[data-a=pp]");n&&(n.innerHTML=zt.on?xe.stop:xe.play,n.setAttribute("aria-label",zt.on?"وقّف":"شغّل"))},as=Ge("cv"),is=new Map,di=null,Ur=0,Ga=0,Hl=0,Os=[],zs="",Nl=0,zl=0,ju=0,Cl=0,Wa=()=>!(rt==="think"&&C?.ch?.demo)&&!$e&&!Oe&&(rt==="aim"&&(Be||!Me())||["place","think","run"].includes(rt)),cf=()=>{let n=it.cam.position,t=it.cam.getWorldDirection(it.V(0,0,0));Object.assign(At,{on:!0,x:n.x,h:n.y,z:n.z,y:Math.atan2(t.z,t.x),p:Math.asin(oe(t.y,-1,1))})},Xa=()=>{At.x=oe(At.x,-2.55,2.55),At.z=oe(At.z,-2.1,2.1),At.h=oe(At.h,Math.abs(At.x)<1.12+.25&&Math.abs(At.z)<.56+.25?.24:.1,1.5)},$a=1.12+.17,qa=.56+.17,hm=n=>{let t=Math.PI/2*n;return[2*qa,t,2*$a,t,2*qa,t,2*$a,t]},Qu=(n,t)=>{let e=hm(t),i=e.reduce((p,u)=>p+u);n=(n%i+i)%i;let s=0;for(;s<7&&n>e[s];)n-=e[s++];let r=(s>>1)*Math.PI/2,a=Math.round(Math.cos(r)),o=Math.round(Math.sin(r)),l=s>>1&1?$a:qa,c=s>>1&1?qa:$a,[h,f]=s&1?[c+t*Math.cos(n/t),l+t*Math.sin(n/t)]:[c+t,n-l];return[h*a-f*o,h*o+f*a]},FM=(n,t,e)=>{let i=hm(e),s=i.reduce((o,l)=>o+l),r=0,a=1e9;for(let o=s/64,l=0,c=s;o>.001;l=r-o,c=r+o,o/=8)for(let h=l;h<=c;h+=o){let[f,p]=Qu(h,e),u=(f-n)**2+(p-t)**2;u<a&&(a=u,r=h)}return r},Za=n=>{let t=oe(Math.hypot(Math.max(0,Math.abs(At.x)-$a),Math.max(0,Math.abs(At.z)-qa)),.4,1.15),e=FM(At.x,At.z,t),[i,s]=Qu(e,t),[r,a]=Qu(e+n*1.35,t),o=Math.min(1,Math.abs(n)*6),l=Math.atan2(-At.z,-At.x);At.x+=r-i+(i-At.x)*o,At.z+=a-s+(s-At.z)*o;let c=Math.atan2(-At.z,-At.x);At.y+=Math.atan2(Math.sin(c-l),Math.cos(c-l)),Xa()},um=n=>{At.x+=Math.cos(At.y)*n,At.z+=Math.sin(At.y)*n,Xa()},Br=()=>{At.on||(cf(),At.h>1.5&&(Xa(),At.y=Math.atan2(-At.z,-At.x),At.p=Math.atan2(-At.h,Math.hypot(At.x,At.z)*.8)),Qp(),me.get("tip2",0)||(me.set("tip2",1),be("اسحب بإصبعك وتلفّت بمكانك، والأسهم تمشّيك.",0,4500)))};for(let n of Ge("walk").querySelectorAll("button")){let t=()=>{Va=0,le()};n.addEventListener("pointerdown",e=>{Us(),n.setPointerCapture(e.pointerId),Br(),Va=+n.dataset.w,le()});for(let e of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(e,t);n.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.stopPropagation(),Br(),Za(n.dataset.w*.12),le())})}var Gl=n=>[n.clientX/innerWidth*2-1,1-n.clientY/Nn*2];as.addEventListener("pointerdown",n=>{if(Us(),as.setPointerCapture(n.pointerId),is.set(n.pointerId,[n.clientX,n.clientY]),is.size>1?Hl=1:(Ga=0,Hl=0),Os=[],zs="",Nl=zl=0,ju=n.timeStamp,["spin","pause","call","dots"].includes(Xt)&&(Xt="",ae()),rt==="place"&&Me()){let t=it.pick(...Gl(n));if(!t)return;let e=Ae();if(Oe&&(e=C.S.b.filter(i=>!i.out).reduce((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)<Math.hypot(s.x-t.x,s.z-t.z)?i:s),Math.hypot(e.x-t.x,e.z-t.z)>.028575*3&&(e=null)),e){let i=Math.hypot(e.x-t.x,e.z-t.z)<.028575*4;if(!i&&!$e&&!Oe){let s=it.screen(e.x,e.z);if(Math.hypot(s.x*innerWidth-n.clientX,s.y*Nn-n.clientY)>46)return}di={o:e,dx:i?e.x-t.x:0,dz:i?e.z-t.z:0},hf(t)}}});var hf=n=>{let t=di.o,e=.028575+2e-6,i=oe(n.x+di.dx,-1.12+e,C.S.hand===2&&!Oe?Mn:1.12-e),s=oe(n.z+di.dz,-.56+e,.56-e);C.S.b.every(r=>r===t||r.out||(r.x-i)**2+(r.z-s)**2>=4.05*.028575*.028575)&&(t.x=i,t.z=s,it.set(C.S.b),le(),mn())};as.addEventListener("pointermove",n=>{let t=is.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(is.set(n.pointerId,[n.clientX,n.clientY]),Ga+=Math.abs(e)+Math.abs(i),le(),is.size===2){let[s,r]=[...is.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Ur&&(rt==="replay"?(hn.d=oe(hn.d*Ur/a,.5,2.9),zt.cam="free"):Wa()?(Br(),um((a-Ur)*.005),Za(-e*.0031),At.h+=i*.002,Xa()):ns=oe(ns-(a-Ur)*.003,0,1)),Ur=a;return}if(di){let s=it.pick(...Gl(n));s&&hf(s);return}if(Xt==="wear"){nf+=e*.012,Ul();return}if(rt==="replay"){zt.cam!=="free"&&(kM(),zt.cam="free",document.querySelectorAll("[data-a=cam]").forEach(s=>s.setAttribute("aria-pressed",!1))),hn.a-=e*.007,hn.p=oe(hn.p+i*.005,.12,1.5);return}if(Wa()){Ga>8&&(Br(),Xa(),At.y+=e*.0042,At.p=oe(At.p-i*.003,-1.4,.6));return}if(rt==="aim"&&Me()){if($e){let s=it.screen(Ae().x,Ae().z),r=s.x*innerWidth,a=s.y*Nn,o=Math.atan2(n.clientY-a,n.clientX-r),l=Math.atan2(n.clientY-i-a,n.clientX-e-r);Math.hypot(n.clientX-r,n.clientY-a)>24&&(tt.ang+=oe(Math.atan2(Math.sin(o-l),Math.cos(o-l)),-.4,.4))}else{if(Nl+=e,zl+=i,zs==="x")for(Os.push([n.timeStamp,tt.ang,n.clientX]);Os.length>2&&n.timeStamp-Os[1][0]>110;)Os.shift();!zs&&Math.hypot(Nl,zl)>7&&(zs=ss==="cue"&&Math.abs(zl)>Math.abs(Nl)*1.6?"y":"x",Cl=0);let s=Math.max(4,n.timeStamp-ju);ju=n.timeStamp,zs==="x"?(Cl+=(Math.abs(e)/s-Cl)*.35,tt.ang+=e*(7e-4+.0034*Math.min(1,Cl/.9)**1.3)):zs==="y"&&(ns=oe(ns+i*.003,0,1),me.set("tilt2",ns))}mn()}});var fm=n=>{if(is.delete(n.pointerId)){if(Ur=0,zs==="x"&&rt==="aim"&&Me()&&!$e&&!is.size){let t=Os.find(e=>n.timeStamp-e[0]<=110);t&&Math.abs(n.clientX-t[2])<9&&(tt.ang=t[1],le(),mn(1))}if(Os=[],di){di=null,mn(1);return}if(Ga<9&&!Hl&&rt==="place"&&Me()&&!Oe){let t=it.pick(...Gl(n));t&&Math.abs(t.x)<1.12+.05&&Math.abs(t.z)<.56+.05&&(di={o:Ae(),dx:0,dz:0},hf(t),di=null,mn(1));return}if(Ga<9&&!Hl&&rt==="aim"&&Me()){let t=it.pick(...Gl(n));if(t&&zi()){let e=it.pk.findIndex(i=>Math.hypot(i.x-t.x,i.z-t.z)<.12);if(e>=0)return mm(e)}if(t){let e=Ae(),i=C.S.b.filter(s=>!s.out&&(Be||s.id)).map(s=>[Math.hypot(s.x-t.x,s.z-t.z),s]).sort((s,r)=>s[0]-r[0]).find(s=>s[0]<.028575*(Be?3.2:2.4))?.[1];i&&Be?Bs(i):i&&(tt.ang=Math.atan2(i.z-e.z,i.x-e.x),le(),mn(1))}}}};as.addEventListener("pointerup",fm);as.addEventListener("pointercancel",fm);as.addEventListener("wheel",n=>{rt==="replay"?hn.d=oe(hn.d*(1+n.deltaY*.001),.5,2.9):Wa()?(Br(),um(-n.deltaY*.001)):ns=oe(ns+n.deltaY*6e-4,0,1),le()},{passive:!0});var tf=n=>C.S.b.filter(t=>t.id&&!t.out&&t.id!==n.id&&(t.x-n.x)**2+(t.z-n.z)**2<.0225).map(t=>ke(t.id,t.x,t.z)),Wp=(n,t,e,i)=>ei([ke(0,n.x,n.z),ke(t.id,t.x,t.z),...tf(t)],{s:Is(e,i,tt.a,tt.b,Wl(e))},C.S.cfg.pocket,{max:2.5,stop:1}).dir,Xn=null,OM=()=>{if(!Me()||C.S.cfg.aim==="none")return;if(tt.p<=.03){Xn&&(tt.ang=Xn.ang,Xn=null);return}let n=Ae();if(!Xn){let s=Ki(C.S.b,n.x,n.z,tt.ang),r=s.id!=null&&C.S.b.find(o=>o.id===s.id),a=r?Wp(n,r,tt.ang,kl(.42)):null;Xn={ang:tt.ang,o:a===null?null:r,w:a}}if(!Xn.o)return;let t=Xn.ang,e=kl(tt.p),i=s=>{let r=Wp(n,Xn.o,s,e);return r===null?null:Math.atan2(Math.sin(r-Xn.w),Math.cos(r-Xn.w))};for(let s=0;s<2;s++){let r=i(t),a=i(t+5e-4);if(r===null||a===null||a===r)return;t-=oe(r*5e-4/(a-r),-.004,.004)}Math.abs(t-Xn.ang)<.012&&(tt.ang=t)},pn=null,ks=n=>{tt.p=oe(n,0,1),OM();let t=Ge("pow");t&&(t.children[0].style.transform=`scaleY(${tt.p})`,t.children[1].style.top=tt.p*100+"%",t.children[2].style.opacity=t.children[3].style.opacity=tt.p>.02?0:1,t.children[4].textContent=tt.p>.02?Kp(tt.p):"",t.setAttribute("aria-valuenow",Math.round(tt.p*100))),le(),mn()},dm=()=>{pn?.to!=null&&(ks(pn.to),pn.to=null)},pm=()=>{if(rt==="aim"&&Me()&&!Be&&tt.p>.03){if(zi()&&tt.k==null)return ks(0),Je("call"),be("اختر جيب السودا أول.");Vr({ang:tt.ang,v:kl(tt.p),a:tt.a,b:tt.b,el:tt.el,k:zi()?tt.k:null})}else ks(0)},mm=n=>{tt.k=n,Xt==="call"&&(Xt=""),Wn("turn"),ae(),mn(1)};document.addEventListener("pointerdown",n=>{let t=n.target.closest("#pow");t&&(Us(),pn={y:n.clientY,h:t.clientHeight*.86,id:n.pointerId},t.setPointerCapture(n.pointerId),ks(0));let e=n.target.closest("#big");e&&(e.setPointerCapture(n.pointerId),e.on=1,gm(e,n))});document.addEventListener("pointermove",n=>{pn&&n.pointerId===pn.id&&(pn.to=(n.clientY-pn.y)/pn.h,le());let t=n.target.closest?.("#big");t?.on&&gm(t,n)});document.addEventListener("pointerup",n=>{pn&&n.pointerId===pn.id&&(dm(),pn=null,pm());let t=Ge("big");t&&(t.on=0)});document.addEventListener("pointercancel",()=>{pn&&(pn=null,ks(0))});var gm=(n,t)=>{let e=n.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2,r=Math.hypot(i,s);r>.55&&(i*=.55/r,s*=.55/r),r<.06&&(i=s=0),tt.a=i,tt.b=s,rf(),le(),mn()};addEventListener("keydown",n=>{if(n.target.matches("input"))return;if(n.key==="Escape"){if(rt==="replay")return Ya();if(C&&rt!=="over")return Xt?Ha.closeui():Je("pause")}if(rt!=="aim"||!Me()||Xt)return;if(Be){n.key==="ArrowLeft"||n.key==="ArrowRight"?(Br(),Za(n.key==="ArrowLeft"?.08:-.08),le()):(n.key==="Enter"||n.key===" ")&&!n.target.closest("button")&&Bs();return}let t=n.shiftKey?.001:.012;if(n.key==="ArrowLeft")tt.ang-=t;else if(n.key==="ArrowRight")tt.ang+=t;else if(n.key==="ArrowDown")n.preventDefault(),ks(tt.p+.03);else if(n.key==="ArrowUp")n.preventDefault(),ks(tt.p-.03);else if((n.key==="Enter"||n.key===" ")&&!n.target.closest("button"))Us(),pm();else return;le(),mn()});var ye=it.V,BM=ye(0,1,0),kM=()=>{let n=it.cam.position;hn.d=oe(n.length(),.5,2.9),hn.p=oe(Math.asin(oe(n.y/n.length(),-1,1)),.12,1.5),hn.a=Math.atan2(n.z,n.x)},Xp=n=>{let t=innerWidth,e=Nn,i=t<e,s=Math.tan(it.cam.fov*Math.PI/360),r=n?12:58,a=innerHeight-(n?190:i?226:12),o=Math.min((t-(i?16:n?40:300))/(i?1.46:2.6),(a-r)/(i?2.6:1.46)),l=e/o/(2*s),c=(e/2-(r+a)/2)/o;return[i?ye(-c,l,0):ye(0,l,c),i?ye(-c,0,0):ye(0,0,c),i?ye(1,0,0):ye(0,0,-1),l]},VM=n=>innerWidth<innerHeight?Math.cos(n)>=0?0:Math.PI:(Math.sin(n)>=0?1:-1)*Math.PI/2,Fl=(n,t,e=26,i=58,s=0)=>{e+=Nn-innerHeight;let r=innerWidth,a=Nn,o=Math.tan(it.cam.fov*Math.PI/360),l=r/a,c=ye(Math.cos(n)*Math.cos(t),-Math.sin(t),Math.sin(n)*Math.cos(t)),h=ye(-Math.sin(n),0,Math.cos(n)),f=h.clone().cross(c),p=-1+16/r,u=1-(16+2*s)/r,g=1-2*i/a,x=-1+2*e/a,m=ye(0,0,0),d=3;for(let y=0;y<14;y++){let b=m.clone().addScaledVector(c,-d),S=9,L=-9,E=9,I=-9;for(let D of[-1,1])for(let w of[-1,1]){let M=ye(D*(1.12+.17),.045,w*(.56+.17)).sub(b),R=Math.max(.1,M.dot(c)),q=M.dot(h)/(R*o*l),B=M.dot(f)/(R*o);S=Math.min(S,q),L=Math.max(L,q),E=Math.min(E,B),I=Math.max(I,B)}m.addScaledVector(h,((S+L)/2-(p+u)/2)*d*o*l*.8).addScaledVector(f,((E+I)/2-(x+g)/2)*d*o*.8),d*=1+.75*(Math.max((L-S)/(u-p),(I-E)/(g-x))-1)}return[m.clone().addScaledVector(c,-d),m]},uf=(n,t)=>[oe(Math.cos(n)*(1.12+.17+t),-2.55,2.55),oe(Math.sin(n)*(.56+.17+t),-2.1,2.1)],HM=n=>{if(!At.on)return Fl(Un,.95,Xt==="solved"&&innerWidth<innerHeight?300:n,C.mode==="net"&&innerHeight>innerWidth?250:58,Xt==="solved"&&innerWidth>innerHeight?300:0);let t=Math.cos(At.p);return[ye(At.x,At.h,At.z),ye(At.x+Math.cos(At.y)*t,At.h+Math.sin(At.p),At.z+Math.sin(At.y)*t)]},GM=()=>{if(rt==="aim"&&Me()&&!Be){let n=Ae(),t=-Math.cos(tt.ang),e=-Math.sin(tt.ang),i=0;for(;Math.abs(n.x+t*i)<1.12+.42&&Math.abs(n.z+e*i)<.56+.42;)i+=.03;return[n.x+t*i,n.z+e*i]}if(At.on){let n=Math.hypot(At.x/(1.12+.45),At.z/(.56+.45));return n<1?[At.x/(n||1),At.z/(n||1)]:[At.x,At.z]}return uf(Un+Math.PI+WM(rs)*.7,.6)},WM=n=>Math.max(0,C?.S.teams.flat().findIndex(t=>t.id===n)??0),XM=()=>{let n=it.cam.position,t=it.cam.getWorldDirection(ye()),e=(r,a,o)=>{let l=oe((r-a)/(o-a),0,1);return l*l*(3-2*l)},i=Math.max(e(n.y,1.35,1.75),e(Math.abs(n.x),2.8,3.1),e(Math.abs(n.z),2.4,2.8));if(!i)return .03;let s=99;for(let r of[-1,1])for(let a of[-1,1])s=Math.min(s,ye(r*(1.12+.18),.05,a*(.56+.18)).sub(n).dot(t));return Math.max(.03,(s-.12)*i)},Or=!0,Il=0,Ua=0,Ni=null;function $M(n,t){let e=it.cam.aspect<1,i,s,r=BM,a=1-Math.exp(-t*7),o=.03,l=(u,g,x,m,d=0)=>{let y=(m||(e?1.15:.8))+x*1,b=Math.max(.24+x*.95,d),S=Math.cos(g),L=Math.sin(g);return[ye(u.x-S*y*Math.cos(b),.028575+y*Math.sin(b),u.z-L*y*Math.cos(b)),ye(u.x+S*.55*(1-x),0,u.z+L*.55*(1-x))]},c=()=>{let u=Ae(),g=Ki(C.S.b,u.x,u.z,tt.ang),x=oe((g.d-.6)/1.2,0,1);Ua+=(x-Ua)*(1-Math.exp(-t*3)),Math.abs(x-Ua)>.004&&le();let m=Math.min(1,ns+Ua*.04),d=oe((Il-.8)/.6,0,1),y=.41+m*1.65+d*.55*(1-m)+tt.p*.26*(1-m)*(1-d),b=(Xt==="spin"||Xt==="dots")&&e,S=b?-.5:.44-m*.3-tt.p*.16*(1-m),L=1+Ua*.14,E=Math.atan(S*Math.tan(it.cam.fov*Math.PI/360)/L),I=Math.min(1.5,1.52+E,Math.max(.37+m*.82,Il)),D=I-E,w=Math.cos(tt.ang),M=Math.sin(tt.ang),R=ye(u.x-w*y*Math.cos(I),.028575+y*Math.sin(I),u.z-M*y*Math.cos(I));h=L,f=g.d+y;for(let q of C.S.b)q.out||(f=Math.max(f,Math.hypot(q.x-R.x,q.z-R.z)));return[R,ye(R.x+w*Math.cos(D),R.y-Math.sin(D),R.z+M*Math.cos(D))]},h=1,f=0;if(rt==="menu"&&Xt==="wear"){let u=innerWidth>=820;i=ye(1.9,.5,u?1.35:1.5),s=ye(u?2.62:1.95,u?.08:e?-.3:-.45,-1.25),a=1-Math.exp(-t*5),le()}else if(rt==="menu"){let u=.3+Math.sin(n/9e3)*.28,g=innerWidth>=820;if(i=ye(Math.cos(u)*2.45,1.05,Math.sin(u)*1.9),s=ye(.1,e?-.95:0,0),g){let x=ye(-Math.sin(u),0,Math.cos(u));s.addScaledVector(x,-.75)}a=1-Math.exp(-t*3),le()}else if(rt==="replay"){let u=se,g=Math.max(0,zt.t),x=u.start.find(m=>m.id===0);if(zt.cam==="free"){let m=Math.cos(hn.p)*hn.d;i=ye(Math.cos(hn.a)*m,Math.sin(hn.p)*hn.d,Math.sin(hn.a)*m),s=ye(0,0,0),a=1}else if(zt.cam==="top")[i,s,r,o]=Xp(1),o-=.9;else if(zt.cam==="ball"){let m=it.balls.get(0).position;[i,s]=l({x:m.x,z:m.z},u.shot.ang,.12,.62),a=1-Math.exp(-t*5)}else if(zt.cam==="pocket"){let m=u.potted[0]?u.potted[0].p:5,d=[-1,-1,0,0,1,1][m],y=m%2?1:-1;i=ye(d*(1.12+.4),.42,y*(.56+(d?.32:.6))),s=ye(d*.35,-.05,-y*.05)}else zt.cam==="side"?[i,s]=Fl(-Math.PI/2,.5,190):[i,s]=Fl(VM(u.shot.ang),.62,190);(zt.jump||!zt.seen)&&(a=1,zt.jump=0,zt.seen=1)}else if($e&&rt!=="over")[i,s,r,o]=Xp(),o-=.9;else if(rt==="over"){let u=n/6e3;i=ye(Math.cos(u)*2.1,1.1,Math.sin(u)*1.7),s=ye(0,e?-.6:0,0),le(),a=1-Math.exp(-t*2)}else rt==="run"||Wa()?([i,s]=HM(e?158:96),a=1-Math.exp(-t*(At.on?15:3.4))):ss==="full"&&!C.ch?.demo?[i,s]=Fl(tt.ang,.8,e?150:26):(Il+=(Wl()+.2-Il)*(1-Math.exp(-t*6)),[i,s]=c());let p=it.cam.position.distanceToSquared(i)+(rt==="menu"?1:0);it.view(i,s,r,Or?1:a),o=XM(),it.cam.near=o,it.cam.zoom+=(h-it.cam.zoom)*(Or?1:a),it.cam.updateProjectionMatrix();{let u=it.cam.position,g=0;for(let m of[-1.12,1.12])for(let d of[-.56,.56])g=Math.max(g,Math.hypot(u.x-m,u.y,u.z-d));let x=o>.5;if(Xt==="wear")it.focus(2.6,3);else if(rt==="replay"&&zt.cam==="ball"){let m=it.balls.get(0).position;it.focus(u.distanceTo(m)+.45,1.4)}else f?it.focus(f+.1,1.5):it.focus(x?9:g+.05,2.2)}p>1e-6&&le(),Or=!1}var Pl=new Map;function qM(){let n=C&&rt!=="replay"&&rt!=="over"&&!["end","pause","spin"].includes(Xt),t=n?it.tags().filter(e=>e.y*Nn>jp+30):[];for(let[e,i]of Pl)t.some(s=>s.id===e)||(i.remove(),Pl.delete(e));for(let e of t){let i=Pl.get(e.id);i||(i=document.createElement("span"),i.className="tag",Ge("tags").append(i),Pl.set(e.id,i)),i.textContent!==e.n&&(i.textContent=e.n),i.style.transform=`translate(${(e.x*innerWidth).toFixed(1)}px,${(e.y*Nn).toFixed(1)}px) translate(-50%,-100%)`}}var $p="",Wu=null,YM=(n,t,e)=>{let i=kl(tt.p>.03?tt.p:.42),s=[tt.ang,tt.a,tt.b,tt.el,i,n.x,n.z,t.x,t.z,...tf(t).flatMap(f=>[f.x,f.z])].join();if(s===$p)return Wu;$p=s;let r=ei([ke(0,n.x,n.z),ke(t.id,t.x,t.z),...tf(t)],{s:Is(tt.ang,i,tt.a,tt.b,Wl())},C.S.cfg.pocket,{max:e.d/i*1.6+.5});if(r.first===null)return Wu=null;let a=Math.min(r.frames.length-1,Math.round((r.firstT+.32)*60)),o=r.frames[a],l=o[0]-e.x,c=o[2]-e.z,h=Math.hypot(l,c);return Wu={a:Math.atan2(c,l),d:o[7]?0:Math.min(.24,h),o:r.dir,far:r.dir===null?9:Ki(C.S.b.filter(f=>f.id!==t.id),t.x,t.z,r.dir).d}},Dr=null,Na=0,ZM=n=>{if(Dr!==null){let a=Math.atan2(Math.sin(Dr-Un),Math.cos(Dr-Un));if(Math.abs(a)<.004)if(Un=Dr,Dr=null,C?.mode==="net")for(let o of Xl.keys())lf(o);else C&&Ju();else Un+=Math.sign(a)*Math.min(Math.abs(a)*3.2+.05,2.4)*n;le();return}if(!(C&&!Me()&&!$e&&!ka&&Xt!=="pause"&&(rt==="think"&&Ni||rt==="aim"))){Na=0;return}let e=Ae(),i=Ni?Ni.ang:tt.ang,s=e.x-Math.cos(i)*1.3,r=e.z-Math.sin(i)*1.3;if(At.on){let a=it.men.get(om(of()));if(!a)return;let o=At.x-a.x,l=At.z-a.z;if(Math.hypot(o,l)<.85){let c=At.x*a.z-At.z*a.x;Za((c>0?-1:1)*Math.min(n,.05)*.8),le()}return}Na=s*Math.cos(Un)+r*Math.sin(Un)<(innerWidth<innerHeight?-.1:-.06)?Na+n:0,Na>.35&&(Na=0,Dr=Math.atan2(Math.sin(Un+Math.PI),Math.cos(Un+Math.PI)))},qp=0,za=0,Yp=0,Zp=0,Xu=.016,xm=0;for(let n of["pointerdown","keydown","resize"])addEventListener(n,()=>{xm=performance.now()},!0);function vm(n){requestAnimationFrame(vm);let t=Math.min(.1,(n-qp)/1e3||.016);if(qp=n,dm(),rt==="run"){let e=Wt.t;Wt.t+=t*(Wt.fast?2.5:1),le();let i=Wt.c,s=se.shot;if(Wt.t<0){let r=1-Wt.t/Wt.t0;it.cue(1,i,s.ang,Wt.pull*(1-r*r),s.a,s.b,s.el)}else{e<0&&Wn("cue",se.shot.v);{let r=Wt.t,a=Math.min(Wt.go,.008+s.v*.012),o=oe((r-.1)/.45,0,1);it.cue(r<.55,i,s.ang,r<.1?-a*Math.sin(r/.1*Math.PI/2):-a+(a+.3)*o*o,s.a,s.b,s.el+.12*o*o)}if(it.frame(se,Wt.t),C.ch){it.tryGo(Wt.t*60);let r=Lu(sn[C.ch.i],se,Wt.t);r>C.ch.k&&(C.ch.k=r,it.goals(sn[C.ch.i],r))}for(;Wt.e<se.ev.length&&se.ev[Wt.e].t<=Wt.t;){let r=se.ev[Wt.e++];Wn(r.k,r.v),r.k==="pot"&&navigator.vibrate?.(18)}Wt.t>=Wt.end+.25&&!Wt.done&&(Wt.done=1,af())}}else if(rt==="replay"){let e=(se.frames.length-1)/60,i=zt.t;if(zt.on){for(zt.t+=t*zt.spd,le(),(i<0&&zt.t>=0||i===0)&&Wn("cue",se.shot.v);zt.e<se.ev.length&&se.ev[zt.e].t<=zt.t;){let r=se.ev[zt.e++];Wn(r.k,r.v)}zt.t>=e+(Ee&&!Ee.file?.5:0)&&(zt.t=e,zt.on=!1,Ee&&!Ee.file?nm():cm());let s=Ge("scrub");s&&(s.value=1e3*oe(zt.t/e,0,1))}it.frame(se,Math.max(0,zt.t)),it.cue(0)}else if(C&&["aim","place","think"].includes(rt)&&n-Ol<700){let e=Ae();if(rt!=="place")if(Me()?Be:ka)it.cue(0),it.aim(null),it.halo(Me()?e:null);else{let s=Ki(C.S.b,e.x,e.z,tt.ang),r=s.id!=null&&C.S.b.find(a=>a.id===s.id);it.aim(rt==="think"&&!C.ch?.demo?null:e,tt.ang,s,r,Me()?C.S.cfg.aim:"short",r&&Me()&&C.S.cfg.aim!=="none"?YM(e,r,s):null,r?Ki(C.S.b.filter(a=>a!==r),r.x,r.z,Math.atan2(r.z-s.z,r.x-s.x)).d:9),it.ringColor(C.mode==="free"||!r||ji(C.S,s.id)),it.cue(1,e,tt.ang,.012+tt.p*.3,tt.a,tt.b,Wl()),it.halo(null)}else it.cue(0),it.aim(null),it.halo(Oe?di?.o:e,Oe||Li(C.S,e.x,e.z))}{let e=C&&rt!=="menu"&&rt!=="over"&&!Me()&&!ka&&(rt==="think"||rt==="aim"||rt==="run"&&!Wt.mine&&Wt.t<.8),i=e?of():-1;rt!=="think"&&rt!=="run"&&(Ni=null),it.shooter(e?om(i):null,e?{c:rt==="run"?Wt.c:Ae(),ang:rt==="run"?se.shot.ang:Ni?Ni.ang:tt.ang}:null)}if(ZM(t),it.calls(rt==="aim"&&zi()||rt==="run"&&se.shot.k!=null||rt==="think"&&tt.k!=null,rt==="run"?se.shot.k:tt.k,n),rt==="aim"&&zi()&&tt.k==null&&le(),Fr&&C&&(rt==="aim"||rt==="place"||rt==="replay")){let e=Fr-Date.now(),i=Ge("clk"),s=Math.ceil(e/1e3);i&&(i.style.transform=`scaleX(${oe(e/1e3/C.S.cfg.clock,0,1)})`,i.classList.toggle("low",e<8e3)),s!==Yp&&s<=5&&s>0&&(Yp=s,Wn("tick")),e<=(Ot&&!Me()?-1500:0)&&!(C.mode==="net"&&!Ot)&&(Fr=0,rt==="replay"&&Ya(!0),pn=null,RM())}La+=(Va-La)*(1-Math.exp(-t*8)),Math.abs(La)>.01&&At.on?(Za(La*.95*t),le()):Va||(La=0),rt!=="menu"&&NM(n),it.people(t)&&le(),$M(n,t),qM(),!((rt==="menu"||rt==="over")&&(n-Zp<30||n-xm>6e4))&&(Zp=n,(n-Ol<700||Ee&&!Ee.file)&&(it.render(n/1e3),za=t>.022&&rt!=="menu"&&rt!=="over"?za+1:Math.max(0,za-1),Xu+=(t-Xu)*.05,za>40&&(za=0,it.slower(Xu>.042)&&(it.render(n/1e3),le()))))}var _m=()=>{let n=navigator.standalone&&innerWidth<innerHeight?screen.height-innerHeight:0;Nn=innerHeight+(n>0&&n<100?n:0),as.style.height=Nn+"px",document.documentElement.style.height=document.body.style.height=Nn>innerHeight?Nn+"px":"",it.size(innerWidth,Nn),Or=!0,le()};addEventListener("resize",_m);document.addEventListener("visibilitychange",()=>{le(),document.hidden||Us()});document.addEventListener("touchstart",n=>{n.cancelable&&n.target.closest?.("#walk,#pow,#big,#cv")&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());var Fa=null;setInterval(()=>{C&&!document.hidden&&!Fa&&navigator.wakeLock&&(Fa=1,navigator.wakeLock.request("screen").then(n=>{Fa=n,n.addEventListener("release",()=>Fa=null)}).catch(()=>{setTimeout(()=>Fa=null,6e4)}))},5e3);it.cue(0);it.aim(null);it.halo(null);as.addEventListener("webglcontextlost",n=>{n.preventDefault(),Jp();let t=Date.now();t-me.get("lost",0)>3e4?(me.set("lost",t),location.reload()):be("الجهاز ضغط على الرسم. افتح الصفحة من جديد.",1,9e3)});var os=n=>it.setup(n).then(t=>{t&&(Ge("cv").className="rdy"),le()}).catch(()=>{be("ما كملت صور الطاولة. نحاول مرة ثانية…",0,4e3),setTimeout(()=>os(C?C.S.cfg:He),4e3)});_m();lm();os(He);Je(Pa?"room":"menu");requestAnimationFrame(vm);if("serviceWorker"in navigator){let n=()=>navigator.serviceWorker.ready.then(e=>e.active?.postMessage({keep:performance.getEntriesByType("resource").map(i=>i.name)})).catch(()=>{}),t=()=>it.placed?n():setTimeout(t,1e3);navigator.serviceWorker.register("sw.js").then(t).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden&&it.placed&&n()})}["localhost","127.0.0.1"].includes(location.hostname)&&(window.T={get M(){return C},get ph(){return rt},get aim(){return tt},get rep(){return se},get H(){return Ot},get rec(){return Ee},get run(){return Wt},shoot:Vr,think:Pu,A:Ha,G:it,canPlace:Li,apply:em,turn:$n,set M_(n){n(C)}});
