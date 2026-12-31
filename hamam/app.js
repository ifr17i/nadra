var vm=0,mf=1,Mm=2;var Pd=1,au=2,Pi=3,rs=0,Ke=1,cn=2,ns=0,is=1,go=2,gf=3,xf=4,Sm=5,As=100,bm=101,wm=102,Tm=103,Em=104,Am=200,Cm=201,Rm=202,Im=203,Bc=204,kc=205,Pm=206,Lm=207,Dm=208,Um=209,Nm=210,Fm=211,Om=212,zm=213,Bm=214,Vc=0,Hc=1,Gc=2,Mr=3,Wc=4,Xc=5,qc=6,Yc=7,Ld=0,km=1,Vm=2,ss=0,Hm=1,Gm=2,Wm=3,lu=4,Xm=5,qm=6,Ym=7,_f="attached",Zm="detached",Dd=300,Sr=301,br=302,Zc=303,$c=304,Tl=306,xo=1e3,Rs=1001,Jc=1002,Pn=1003,$m=1004;var la=1005;var ci=1006,ec=1007;var Is=1008;var Ni=1009,Ud=1010,Nd=1011,_o=1012,cu=1013,Ps=1014,$n=1015,Lo=1016,hu=1017,uu=1018,wr=1020,Fd=35902,Od=1021,zd=1022,Fn=1023,Bd=1024,kd=1025,_r=1026,Tr=1027,fu=1028,du=1029,Vd=1030,pu=1031;var mu=1033,za=33776,Ba=33777,ka=33778,Va=33779,Kc=35840,jc=35841,Qc=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37808,rh=37809,oh=37810,ah=37811,lh=37812,ch=37813,hh=37814,uh=37815,fh=37816,dh=37817,ph=37818,mh=37819,gh=37820,xh=37821,Ha=36492,_h=36494,yh=36495,Hd=36283,vh=36284,Mh=36285,Sh=36286;var Ga=2300,bh=2301,nc=2302,yf=2400,vf=2401,Mf=2402;var Jm=3200,Km=3201;var Gd=0,jm=1,ts="",_n="srgb",Dr="srgb-linear",El="linear",de="srgb";var Ks=7680;var Sf=519,Qm=512,t0=513,e0=514,Wd=515,n0=516,i0=517,s0=518,r0=519,wh=35044;var bf="300 es",Di=2e3,Wa=2001,os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,Th=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function o0(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],_=n[8],M=s[0],m=s[3],d=s[6],b=s[1],v=s[4],S=s[7],U=s[2],C=s[5],x=s[8];return r[0]=o*M+a*b+l*U,r[3]=o*m+a*v+l*C,r[6]=o*d+a*S+l*x,r[1]=c*M+h*b+u*U,r[4]=c*m+h*v+u*C,r[7]=c*d+h*S+u*x,r[2]=f*M+p*b+_*U,r[5]=f*m+p*v+_*C,r[8]=f*d+p*S+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,_=e*u+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Kt;function Xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function a0(){let i=Xa("canvas");return i.style.display="block",i}var wf={};function co(i){i in wf||(wf[i]=!0,console.warn(i))}function l0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function c0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function h0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=yr(i.r),i.g=yr(i.g),i.b=yr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?El:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tf=[.64,.33,.3,.6,.15,.06],Ef=[.2126,.7152,.0722],Af=[.3127,.329],Cf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Dr]:{primaries:Tf,whitePoint:Af,transfer:El,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:Ef,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:Tf,whitePoint:Af,transfer:de,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:Ef,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});var js,Eh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{js===void 0&&(js=Xa("canvas")),js.width=t.width,js.height=t.height;let n=js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u0=0,qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f0=0,hn=class i extends os{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rs,s=Rs,r=ci,o=Is,a=Fn,l=Ni,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=hi(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Dd;hn.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],_=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,S=(p+1)/2,U=(d+1)/2,C=(h+f)/4,x=(u+M)/4,w=(_+m)/4;return v>S&&v>U?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=x/n):S>U?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=C/s,r=w/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=x/r,s=w/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(u-M)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ah=class extends os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Ah{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ya=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ch=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=M;return}if(u!==M||l!==f||c!==p||h!==_){let m=1-a,d=l*f+c*p+h*_+u*M,b=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let U=Math.sqrt(v),C=Math.atan2(U,d*b);m=Math.sin(m*C)/U,a=Math.sin(a*C)/U}let S=a*b;if(l=l*m+f*S,c=c*m+p*S,h=h*m+_*S,u=u*m+M*S,m===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*p-c*f,t[e+1]=l*_+h*f+c*u-a*p,t[e+2]=c*_+h*p+a*f-l*u,t[e+3]=h*_-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"YZX":this._x=f*h*u+c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u-f*p*_;break;case"XZY":this._x=f*h*u-c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new F,If=new ui,On=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),ha.subVectors(this.max,Qr),Qs.subVectors(t.a,Qr),tr.subVectors(t.b,Qr),er.subVectors(t.c,Qr),Zi.subVectors(tr,Qs),$i.subVectors(er,tr),vs.subVectors(Qs,er);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-vs.z,vs.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,vs.z,0,-vs.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-vs.y,vs.x,0];return!lc(e,Qs,tr,er,ha)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,Qs,tr,er,ha))?!1:(ua.crossVectors(Zi,$i),e=[ua.x,ua.y,ua.z],lc(e,Qs,tr,er,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ei=[new F,new F,new F,new F,new F,new F,new F,new F],qn=new F,ca=new On,Qs=new F,tr=new F,er=new F,Zi=new F,$i=new F,vs=new F,Qr=new F,ha=new F,ua=new F,Ms=new F;function lc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var d0=new On,to=new F,cc=new F,Jn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(cc)),this.expandByPoint(to.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new F,hc=new F,fa=new F,Ji=new F,uc=new F,da=new F,fc=new F,Za=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=Ji.dot(this.direction),l=-Ji.dot(fa),c=Ji.lengthSq(),h=Math.abs(1-o*o),u,f,p,_;if(h>0)if(u=o*l-a,f=o*a-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let M=1/h;u*=M,f*=M,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(fa,f),p}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){uc.subVectors(e,t),da.subVectors(n,t),fc.crossVectors(uc,da);let o=this.direction.dot(fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,t);let l=a*this.direction.dot(da.crossVectors(Ji,da));if(l<0)return null;let c=a*this.direction.dot(uc.cross(Ji));if(c<0||l+c>o)return null;let h=-a*Ji.dot(fc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,_,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,_,M,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,_,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=_,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,_=a*h,M=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+_*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,_=c*h,M=c*u;e[0]=f+M*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,_=c*h,M=c*u;e[0]=f-M*a,e[4]=-o*u,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,_=a*h,M=a*u;e[0]=l*h,e[4]=_*c-p,e[8]=f*c+M,e[1]=l*u,e[5]=M*c+f,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,_=a*l,M=a*c;e[0]=l*h,e[4]=M-f*u,e[8]=_*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+_,e[10]=f-M*u}else if(t.order==="XZY"){let f=o*l,p=o*c,_=a*l,M=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+M,e[5]=o*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=a*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p0,t,m0)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ki.crossVectors(n,Rn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ki.crossVectors(n,Rn)),Ki.normalize(),pa.crossVectors(Rn,Ki),s[0]=Ki.x,s[4]=pa.x,s[8]=Rn.x,s[1]=Ki.y,s[5]=pa.y,s[9]=Rn.y,s[2]=Ki.z,s[6]=pa.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],_=n[2],M=n[6],m=n[10],d=n[14],b=n[3],v=n[7],S=n[11],U=n[15],C=s[0],x=s[4],w=s[8],y=s[12],g=s[1],E=s[5],L=s[9],I=s[13],D=s[2],H=s[6],P=s[10],V=s[14],z=s[3],K=s[7],O=s[11],B=s[15];return r[0]=o*C+a*g+l*D+c*z,r[4]=o*x+a*E+l*H+c*K,r[8]=o*w+a*L+l*P+c*O,r[12]=o*y+a*I+l*V+c*B,r[1]=h*C+u*g+f*D+p*z,r[5]=h*x+u*E+f*H+p*K,r[9]=h*w+u*L+f*P+p*O,r[13]=h*y+u*I+f*V+p*B,r[2]=_*C+M*g+m*D+d*z,r[6]=_*x+M*E+m*H+d*K,r[10]=_*w+M*L+m*P+d*O,r[14]=_*y+M*I+m*V+d*B,r[3]=b*C+v*g+S*D+U*z,r[7]=b*x+v*E+S*H+U*K,r[11]=b*w+v*L+S*P+U*O,r[15]=b*y+v*I+S*V+U*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],_=t[3],M=t[7],m=t[11],d=t[15];return _*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+M*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],_=t[12],M=t[13],m=t[14],d=t[15],b=u*m*c-M*f*c+M*l*p-a*m*p-u*l*d+a*f*d,v=_*f*c-h*m*c-_*l*p+o*m*p+h*l*d-o*f*d,S=h*M*c-_*u*c+_*a*p-o*M*p-h*a*d+o*u*d,U=_*u*l-h*M*l-_*a*f+o*M*f+h*a*m-o*u*m,C=e*b+n*v+s*S+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/C;return t[0]=b*x,t[1]=(M*f*r-u*m*r-M*s*p+n*m*p+u*s*d-n*f*d)*x,t[2]=(a*m*r-M*l*r+M*s*c-n*m*c-a*s*d+n*l*d)*x,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*x,t[4]=v*x,t[5]=(h*m*r-_*f*r+_*s*p-e*m*p-h*s*d+e*f*d)*x,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*d-e*l*d)*x,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*x,t[8]=S*x,t[9]=(_*u*r-h*M*r-_*n*p+e*M*p+h*n*d-e*u*d)*x,t[10]=(o*M*r-_*a*r+_*n*c-e*M*c-o*n*d+e*a*d)*x,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*x,t[12]=U*x,t[13]=(h*M*s-_*u*s+_*n*f-e*M*f-h*n*m+e*u*m)*x,t[14]=(_*a*s-o*M*s-_*n*l+e*M*l+o*n*m-e*a*m)*x,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*x,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,_=r*u,M=o*h,m=o*u,d=a*u,b=l*c,v=l*h,S=l*u,U=n.x,C=n.y,x=n.z;return s[0]=(1-(M+d))*U,s[1]=(p+S)*U,s[2]=(_-v)*U,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(f+d))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(_+v)*x,s[9]=(m-b)*x,s[10]=(1-(f+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(a===Di)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Wa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,p=(n+s)*h,_,M;if(a===Di)_=(o+r)*u,M=-2*u;else if(a===Wa)_=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new F,Yn=new Wt,p0=new F(0,0,0),m0=new F(1,1,1),Ki=new F,pa=new F,Rn=new F,Pf=new Wt,Lf=new ui,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g0=0,Df=new F,ir=new ui,Ci=new Wt,ma=new F,eo=new F,x0=new F,_0=new ui,Uf=new F(1,0,0),Nf=new F(0,1,0),Ff=new F(0,0,1),Of={type:"added"},y0={type:"removed"},sr={type:"childadded",child:null},dc={type:"childremoved",child:null},un=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new zn,n=new ui,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Kt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(eo,ma,this.up):Ci.lookAt(ma,eo,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ci),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(y0),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new F(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new F,Ri=new F,pc=new F,Ii=new F,rr=new F,or=new F,zf=new F,mc=new F,gc=new F,xc=new F,_c=new oe,yc=new oe,vc=new oe,es=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),Ri.subVectors(n,e),pc.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(Ri),l=Zn.dot(pc),c=Ri.dot(Ri),h=Ri.dot(pc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return _c.setScalar(0),yc.setScalar(0),vc.setScalar(0),_c.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_c,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),Ri.subVectors(t,e),Zn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Zn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),mc.subVectors(t,n);let l=rr.dot(mc),c=or.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,s);let h=rr.dot(gc),u=or.dot(gc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rr,o);xc.subVectors(t,r);let p=rr.dot(xc),_=or.dot(xc);if(_>=0&&p<=_)return e.copy(r);let M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(or,a);let m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return zf.subVectors(r,s),a=(u-h)/(u-h+(p-_)),e.copy(s).addScaledVector(zf,a);let d=1/(m+M+f);return o=M*d,a=f*d,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=o0(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mc(o,r,t+1/3),this.g=Mc(o,r,t),this.b=Mc(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ie.fromWorkingColorSpace(an.copy(this),t),Math.round(Je(an.r*255,0,255))*65536+Math.round(Je(an.g*255,0,255))*256+Math.round(Je(an.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=_n){ie.fromWorkingColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(ga);let n=sc(ji.h,ga.h,e),s=sc(ji.s,ga.s,e),r=sc(ji.l,ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Gt;Gt.NAMES=qd;var v0=0,as=class extends os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=hi(),this.name="",this.blending=is,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bc&&(n.blendSrc=this.blendSrc),this.blendDst!==kc&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fi=class extends as{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new F,xa=new dt,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wh&&(t.usage=this.usage),t}};var Ja=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ka=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},M0=0,Nn=new Wt,Sc=new un,ar=new F,In=new On,no=new On,He=new F,we=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xd(t)?Ka:Ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(In.min,no.min),In.expandByPoint(He),He.addVectors(In.max,no.max),In.expandByPoint(He)):(In.expandByPoint(no.min),In.expandByPoint(no.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(t,c),He.add(ar)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new F,l[w]=new F;let c=new F,h=new F,u=new F,f=new dt,p=new dt,_=new dt,M=new F,m=new F;function d(w,y,g){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,g),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,g),h.sub(c),u.sub(c),p.sub(f),_.sub(f);let E=1/(p.x*_.y-_.x*p.y);isFinite(E)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(E),a[w].add(M),a[y].add(M),a[g].add(M),l[w].add(m),l[y].add(m),l[g].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,y=b.length;w<y;++w){let g=b[w],E=g.start,L=g.count;for(let I=E,D=E+L;I<D;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new F,S=new F,U=new F,C=new F;function x(w){U.fromBufferAttribute(s,w),C.copy(U);let y=a[w];v.copy(y),v.sub(U.multiplyScalar(U.dot(y))).normalize(),S.crossVectors(C,y);let E=S.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,E)}for(let w=0,y=b.length;w<y;++w){let g=b[w],E=g.start,L=g.count;for(let I=E,D=E+L;I<D;I+=3)x(t.getX(I+0)),x(t.getX(I+1)),x(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,_=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*h;for(let d=0;d<h;d++)f[_++]=c[p++]}return new se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bf=new Wt,Ss=new Za,_a=new Jn,kf=new F,ya=new F,va=new F,Ma=new F,bc=new F,Sa=new F,Vf=new F,ba=new F,ye=class extends un{constructor(t=new we,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,t),o?Sa.addScaledVector(bc,h):Sa.addScaledVector(bc.sub(e),h))}e.add(Sa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(_a.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(_a,kf)===null||Ss.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(Bf.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let m=f[_],d=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,U=v;S<U;S+=3){let C=a.getX(S),x=a.getX(S+1),w=a.getX(S+2);s=wa(this,d,t,n,c,h,u,C,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){let b=a.getX(m),v=a.getX(m+1),S=a.getX(m+2);s=wa(this,o,t,n,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let m=f[_],d=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,U=v;S<U;S+=3){let C=S,x=S+1,w=S+2;s=wa(this,d,t,n,c,h,u,C,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){let b=m,v=m+1,S=m+2;s=wa(this,o,t,n,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function S0(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===rs,a),l===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:i}}function wa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ya),i.getVertexPosition(l,va),i.getVertexPosition(c,Ma);let h=S0(i,t,e,n,ya,va,Ma,Vf);if(h){let u=new F;es.getBarycoord(Vf,ya,va,Ma,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};es.getNormal(ya,va,Ma,f.normal),h.face=f,h.barycoord=u}return h}var Ls=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function _(M,m,d,b,v,S,U,C,x,w,y){let g=S/x,E=U/w,L=S/2,I=U/2,D=C/2,H=x+1,P=w+1,V=0,z=0,K=new F;for(let O=0;O<P;O++){let B=O*E-I;for(let Z=0;Z<H;Z++){let X=Z*g-L;K[M]=X*b,K[m]=B*v,K[d]=D,c.push(K.x,K.y,K.z),K[M]=0,K[m]=0,K[d]=C>0?1:-1,h.push(K.x,K.y,K.z),u.push(Z/x),u.push(1-O/w),V+=1}}for(let O=0;O<w;O++)for(let B=0;B<x;B++){let Z=f+B+H*O,X=f+B+H*(O+1),Y=f+(B+1)+H*(O+1),tt=f+(B+1)+H*O;l.push(Z,X,tt),l.push(X,Y,tt),z+=6}a.addGroup(p,z,y),p+=z,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Er(i[e]);for(let s in n)t[s]=n[s]}return t}function b0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var w0={clone:Er,merge:xn},T0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends as{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ja=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new F,Hf=new dt,Gf=new dt,ln=class extends ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Th*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Th*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Gf),e.subVectors(Gf,Hf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lr=-90,cr=1,Rh=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new ln(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new ln(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new ln(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new ln(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new ln(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Qa=class extends hn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Sr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ih=class extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ns});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=ci),new Rh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},wc=new F,A0=new F,C0=new Kt,Li=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wc.subVectors(n,e).cross(A0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new Jn,Ta=new F,yo=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],_=s[9],M=s[10],m=s[11],d=s[12],b=s[13],v=s[14],S=s[15];if(n[0].setComponents(l-r,f-c,m-p,S-d).normalize(),n[1].setComponents(l+r,f+c,m+p,S+d).normalize(),n[2].setComponents(l+o,f+h,m+_,S+b).normalize(),n[3].setComponents(l-o,f-h,m-_,S-b).normalize(),n[4].setComponents(l-a,f-u,m-M,S-v).normalize(),e===Di)n[5].setComponents(l+a,f+u,m+M,S+v).normalize();else if(e===Wa)n[5].setComponents(a,u,M,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<u.length;p++){let _=u[f],M=u[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,u[f]=M)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let M=u[p];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ar=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],_=[],M=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let v=0;v<c;v++){let S=v*u-r;_.push(S,-b,0),M.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let v=b+c*d,S=b+c*(d+1),U=b+1+c*(d+1),C=b+1+c*d;p.push(v,S,C),p.push(S,U,C)}this.setIndex(p),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(M,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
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
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q0=`#define PI 3.141592653589793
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
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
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
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
}`,Rg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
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
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,zx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,$x=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,o_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:I0,alphahash_pars_fragment:P0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:z0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:V0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:Z0,color_fragment:$0,color_pars_fragment:J0,color_pars_vertex:K0,color_vertex:j0,common:Q0,cube_uv_reflection_fragment:tg,defaultnormal_vertex:eg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:vg,lights_pars_begin:Mg,lights_toon_fragment:bg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Cg,lights_fragment_begin:Rg,lights_fragment_maps:Ig,lights_fragment_end:Pg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:zg,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:$g,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:ex,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ox,dithering_fragment:ax,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:fx,shadowmap_vertex:dx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:yx,specularmap_pars_fragment:vx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Sx,transmission_fragment:bx,transmission_pars_fragment:wx,uv_pars_fragment:Tx,uv_pars_vertex:Ex,uv_vertex:Ax,worldpos_vertex:Cx,background_vert:Rx,background_frag:Ix,backgroundCube_vert:Px,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Ux,depth_vert:Nx,depth_frag:Fx,distanceRGBA_vert:Ox,distanceRGBA_frag:zx,equirect_vert:Bx,equirect_frag:kx,linedashed_vert:Vx,linedashed_frag:Hx,meshbasic_vert:Gx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:Zx,meshnormal_vert:$x,meshnormal_frag:Jx,meshphong_vert:Kx,meshphong_frag:jx,meshphysical_vert:Qx,meshphysical_frag:t_,meshtoon_vert:e_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:o_,sprite_vert:a_,sprite_frag:l_},vt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ai={basic:{uniforms:xn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:xn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:xn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:xn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:xn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:xn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:xn([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:xn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:xn([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:xn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:xn([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:xn([vt.common,vt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:xn([vt.lights,vt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ai.physical={uniforms:xn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ea={r:0,b:0,g:0},ws=new zn,c_=new Wt;function h_(i,t,e,n,s,r,o){let a=new Gt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function _(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function M(b){let v=!1,S=_(b);S===null?d(a,l):S&&S.isColor&&(d(S,1),v=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){let S=_(v);S&&(S.isCubeTexture||S.mapping===Tl)?(h===void 0&&(h=new ye(new Ls(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Er(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(v.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(ws)),h.material.toneMapped=ie.getTransfer(S.colorSpace)!==de,(u!==S||f!==S.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ye(new Ar(2,2),new di({name:"BackgroundMaterial",uniforms:Er(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ie.getTransfer(S.colorSpace)!==de,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,v){b.getRGB(Ea,Yd(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:M,addToRenderList:m}}function u_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(g,E,L,I,D){let H=!1,P=u(I,L,E);r!==P&&(r=P,c(r.object)),H=p(g,I,L,D),H&&_(g,I,L,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(g,E,L,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,E,L){let I=L.wireframe===!0,D=n[g.id];D===void 0&&(D={},n[g.id]=D);let H=D[E.id];H===void 0&&(H={},D[E.id]=H);let P=H[I];return P===void 0&&(P=f(l()),H[I]=P),P}function f(g){let E=[],L=[],I=[];for(let D=0;D<e;D++)E[D]=0,L[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:I,object:g,attributes:{},index:null}}function p(g,E,L,I){let D=r.attributes,H=E.attributes,P=0,V=L.getAttributes();for(let z in V)if(V[z].location>=0){let O=D[z],B=H[z];if(B===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(B=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(B=g.instanceColor)),O===void 0||O.attribute!==B||B&&O.data!==B.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function _(g,E,L,I){let D={},H=E.attributes,P=0,V=L.getAttributes();for(let z in V)if(V[z].location>=0){let O=H[z];O===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(O=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(O=g.instanceColor));let B={};B.attribute=O,O&&O.data&&(B.data=O.data),D[z]=B,P++}r.attributes=D,r.attributesNum=P,r.index=I}function M(){let g=r.newAttributes;for(let E=0,L=g.length;E<L;E++)g[E]=0}function m(g){d(g,0)}function d(g,E){let L=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;L[g]=1,I[g]===0&&(i.enableVertexAttribArray(g),I[g]=1),D[g]!==E&&(i.vertexAttribDivisor(g,E),D[g]=E)}function b(){let g=r.newAttributes,E=r.enabledAttributes;for(let L=0,I=E.length;L<I;L++)E[L]!==g[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function v(g,E,L,I,D,H,P){P===!0?i.vertexAttribIPointer(g,E,L,D,H):i.vertexAttribPointer(g,E,L,I,D,H)}function S(g,E,L,I){M();let D=I.attributes,H=L.getAttributes(),P=E.defaultAttributeValues;for(let V in H){let z=H[V];if(z.location>=0){let K=D[V];if(K===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(K=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(K=g.instanceColor)),K!==void 0){let O=K.normalized,B=K.itemSize,Z=t.get(K);if(Z===void 0)continue;let X=Z.buffer,Y=Z.type,tt=Z.bytesPerElement,et=Y===i.INT||Y===i.UNSIGNED_INT||K.gpuType===cu;if(K.isInterleavedBufferAttribute){let j=K.data,mt=j.stride,Ft=K.offset;if(j.isInstancedInterleavedBuffer){for(let Ut=0;Ut<z.locationSize;Ut++)d(z.location+Ut,j.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ut=0;Ut<z.locationSize;Ut++)m(z.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ut=0;Ut<z.locationSize;Ut++)v(z.location+Ut,B/z.locationSize,Y,O,mt*tt,(Ft+B/z.locationSize*Ut)*tt,et)}else{if(K.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)d(z.location+j,K.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,X);for(let j=0;j<z.locationSize;j++)v(z.location+j,B/z.locationSize,Y,O,B*tt,B/z.locationSize*j*tt,et)}}else if(P!==void 0){let O=P[V];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(z.location,O);break;case 3:i.vertexAttrib3fv(z.location,O);break;case 4:i.vertexAttrib4fv(z.location,O);break;default:i.vertexAttrib1fv(z.location,O)}}}}b()}function U(){w();for(let g in n){let E=n[g];for(let L in E){let I=E[L];for(let D in I)h(I[D].object),delete I[D];delete E[L]}delete n[g]}}function C(g){if(n[g.id]===void 0)return;let E=n[g.id];for(let L in E){let I=E[L];for(let D in I)h(I[D].object),delete I[D];delete E[L]}delete n[g.id]}function x(g){for(let E in n){let L=n[E];if(L[g.id]===void 0)continue;let I=L[g.id];for(let D in I)h(I[D].object),delete I[D];delete L[g.id]}}function w(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function f_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let M=0;M<u;M++)_+=h[M]*f[M];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function d_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ni&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==$n&&!w)}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:U,maxSamples:C}}function p_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Li,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let _=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,v=b*4,S=d.clippingState||null;l.value=S,S=h(_,f,v,p);for(let U=0;U!==v;++U)S[U]=e[U];d.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,_){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let d=p+M*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,S=p;v!==M;++v,S+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function m_(i){let t=new WeakMap;function e(o,a){return a===Zc?o.mapping=Sr:a===$c&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zc||a===$c)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ih(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var tl=class extends ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gr=4,Wf=[.125,.215,.35,.446,.526,.582],Cs=20,Tc=new tl,Xf=new Gt,Ec=null,Ac=0,Cc=0,Rc=!1,Es=(1+Math.sqrt(5))/2,hr=1/Es,qf=[new F(-Es,hr,0),new F(Es,hr,0),new F(-hr,0,Es),new F(hr,0,Es),new F(0,Es,-hr),new F(0,Es,hr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,Ac,Cc),this._renderer.xr.enabled=Rc,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Lo,format:Fn,colorSpace:Dr,depthBuffer:!1},s=Yf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g_(r)),this._blurMaterial=x_(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,s){let a=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Xf),h.toneMapping=ss,h.autoClear=!1;let p=new fi({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),_=new ye(new Ls,p),M=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,M=!0):(p.color.copy(Xf),M=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):b===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;Aa(s,b*v,d>2?v:0,v,v),h.setRenderTarget(s),M&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Sr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qf[(s-r-1)%qf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ye(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Cs-1),M=r/_,m=isFinite(r)?1+Math.floor(h*M):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let d=[],b=0;for(let x=0;x<Cs;++x){let w=x/M,y=Math.exp(-w*w/2);d.push(y),x===0?b+=y:x<m&&(b+=2*y)}for(let x=0;x<d.length;x++)d[x]=d[x]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-n;let S=this._sizeLods[s],U=3*S*(s>v-gr?s-v+gr:0),C=4*(this._cubeSize-S);Aa(e,U,C,3*S,2*S),l.setRenderTarget(e),l.render(u,Tc)}};function g_(i){let t=[],e=[],n=[],s=i,r=i-gr+1+Wf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-gr?l=Wf[o-i+gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,M=3,m=2,d=1,b=new Float32Array(M*_*p),v=new Float32Array(m*_*p),S=new Float32Array(d*_*p);for(let C=0;C<p;C++){let x=C%3*2/3-1,w=C>2?0:-1,y=[x,w,0,x+2/3,w,0,x+2/3,w+1,0,x,w,0,x+2/3,w+1,0,x,w+1,0];b.set(y,M*_*C),v.set(f,m*_*C);let g=[C,C,C,C,C,C];S.set(g,d*_*C)}let U=new we;U.setAttribute("position",new se(b,M)),U.setAttribute("uv",new se(v,m)),U.setAttribute("faceIndex",new se(S,d)),t.push(U),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yf(i,t,e){let n=new Fi(i,t,e);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function x_(i,t,e){let n=new Float32Array(Cs),s=new F(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Zf(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function $f(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function __(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zc||l===$c,h=l===Sr||l===br;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Cr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Cr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v_(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let M=f.morphAttributes[_];for(let m=0,d=M.length;m<d;m++)t.remove(M[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let _ in p){let M=p[_];for(let m=0,d=M.length;m<d;m++)t.update(M[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,_=u.attributes.position,M=0;if(p!==null){let b=p.array;M=p.version;for(let v=0,S=b.length;v<S;v+=3){let U=b[v+0],C=b[v+1],x=b[v+2];f.push(U,C,C,x,x,U)}}else if(_!==void 0){let b=_.array;M=_.version;for(let v=0,S=b.length/3-1;v<S;v+=3){let U=v+0,C=v+1,x=v+2;f.push(U,C,C,x,x,U)}}else return;let m=new(Xd(f)?Ka:Ja)(f,1);m.version=M;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function M_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),e.update(p,n,_))}function h(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];e.update(m,n,1)}function u(f,p,_,M){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],M[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,M,0,_);let d=0;for(let b=0;b<_;b++)d+=p[b]*M[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function S_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b_(i,t,e){let n=new WeakMap,s=new oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;p===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let S=a.attributes.position.count*v,U=1;S>t.maxTextureSize&&(U=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let C=new Float32Array(S*U*4*u),x=new Ya(C,S,U,u);x.type=$n,x.needsUpdate=!0;let w=v*4;for(let g=0;g<u;g++){let E=m[g],L=d[g],I=b[g],D=S*U*4*g;for(let H=0;H<E.count;H++){let P=H*w;p===!0&&(s.fromBufferAttribute(E,H),C[D+P+0]=s.x,C[D+P+1]=s.y,C[D+P+2]=s.z,C[D+P+3]=0),_===!0&&(s.fromBufferAttribute(L,H),C[D+P+4]=s.x,C[D+P+5]=s.y,C[D+P+6]=s.z,C[D+P+7]=0),M===!0&&(s.fromBufferAttribute(I,H),C[D+P+8]=s.x,C[D+P+9]=s.y,C[D+P+10]=s.z,C[D+P+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new dt(S,U)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function w_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var el=class extends hn{constructor(t,e,n,s,r,o,a,l,c,h=_r){if(h!==_r&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_r&&(n=Ps),n===void 0&&h===Tr&&(n=wr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$d=new hn,Jf=new el(1,1),Jd=new Ya,Kd=new Ch,jd=new Qa,Kf=[],jf=[],Qf=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),Ve(e,n)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),Ve(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),Ve(e,n)}}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jf.compareFunction=Wd,r=Jf):r=$d,e.setTexture2D(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kd,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jd,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function W_(i){switch(i){case 5126:return T_;case 35664:return E_;case 35665:return A_;case 35666:return C_;case 35674:return R_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return O_;case 36295:return z_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}function X_(i,t){i.uniform1fv(this.addr,t)}function q_(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Y_(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Z_(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function $_(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J_(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K_(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j_(i,t){i.uniform1iv(this.addr,t)}function Q_(i,t){i.uniform2iv(this.addr,t)}function ty(i,t){i.uniform3iv(this.addr,t)}function ey(i,t){i.uniform4iv(this.addr,t)}function ny(i,t){i.uniform1uiv(this.addr,t)}function iy(i,t){i.uniform2uiv(this.addr,t)}function sy(i,t){i.uniform3uiv(this.addr,t)}function ry(i,t){i.uniform4uiv(this.addr,t)}function oy(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$d,r[o])}function ay(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kd,r[o])}function ly(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jd,r[o])}function cy(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jd,r[o])}function hy(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return Z_;case 35674:return $_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}},Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hy(e.type)}},Dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function nd(i,t){i.seq.push(t),i.map[t.id]=t}function uy(i,t,e){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),o=Ic.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nd(e,c===void 0?new Ph(a,i,t):new Lh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Dh(a),nd(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);uy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function id(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fy=37297,dy=0;function py(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sd=new Kt;function my(i){ie._getMatrix(sd,ie.workingColorSpace,i);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case El:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+py(i.getShaderSource(t),o)}else return s}function gy(i,t){let e=my(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xy(i,t){let e;switch(t){case Hm:e="Linear";break;case Gm:e="Reinhard";break;case Wm:e="Cineon";break;case lu:e="ACESFilmic";break;case qm:e="AgX";break;case Ym:e="Neutral";break;case Xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ca=new F;function _y(){ie.getLuminanceCoefficients(Ca);let i=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function vy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function My(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ho(i){return i!==""}function od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(Sy,wy)}var by=new Map;function wy(i,t){let e=jt[t];if(e===void 0){let n=by.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uh(e)}var Ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(Ty,Ey)}function Ey(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ay(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Cy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case br:t="ENVMAP_TYPE_CUBE";break;case Tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ry(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===br&&(t="ENVMAP_MODE_REFRACTION"),t}function Iy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ld:t="ENVMAP_BLENDING_MULTIPLY";break;case km:t="ENVMAP_BLENDING_MIX";break;case Vm:t="ENVMAP_BLENDING_ADD";break}return t}function Py(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ly(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ay(e),c=Cy(e),h=Ry(e),u=Iy(e),f=Py(e),p=yy(e),_=vy(r),M=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ho).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ho).join(`
`),d.length>0&&(d+=`
`)):(m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),d=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?jt.tonemapping_pars_fragment:"",e.toneMapping!==ss?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,gy("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=Uh(o),o=od(o,e),o=ad(o,e),a=Uh(a),a=od(a,e),a=ad(a,e),o=ld(o),a=ld(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=b+m+o,S=b+d+a,U=id(s,s.VERTEX_SHADER,v),C=id(s,s.FRAGMENT_SHADER,S);s.attachShader(M,U),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function x(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(M).trim(),I=s.getShaderInfoLog(U).trim(),D=s.getShaderInfoLog(C).trim(),H=!0,P=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,U,C);else{let V=rd(s,U,"vertex"),z=rd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+V+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||D==="")&&(P=!1);P&&(E.diagnostics={runnable:H,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:D,prefix:d}})}s.deleteShader(U),s.deleteShader(C),w=new vr(s,M),y=My(s,M)}let w;this.getUniforms=function(){return w===void 0&&x(this),w};let y;this.getAttributes=function(){return y===void 0&&x(this),y};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,fy)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=U,this.fragmentShader=C,this}var Dy=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}};function Uy(i,t,e,n,s,r,o){let a=new $a,l=new Nh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,g,E,L,I){let D=L.fog,H=I.geometry,P=y.isMeshStandardMaterial?L.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||P),z=V&&V.mapping===Tl?V.image.height:null,K=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let O=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,B=O!==void 0?O.length:0,Z=0;H.morphAttributes.position!==void 0&&(Z=1),H.morphAttributes.normal!==void 0&&(Z=2),H.morphAttributes.color!==void 0&&(Z=3);let X,Y,tt,et;if(K){let ue=ai[K];X=ue.vertexShader,Y=ue.fragmentShader}else X=y.vertexShader,Y=y.fragmentShader,l.update(y),tt=l.getVertexShaderID(y),et=l.getFragmentShaderID(y);let j=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,Ut=I.isBatchedMesh===!0,Xt=!!y.map,st=!!y.matcap,at=!!V,N=!!y.aoMap,It=!!y.lightMap,ht=!!y.bumpMap,Et=!!y.normalMap,xt=!!y.displacementMap,Ot=!!y.emissiveMap,wt=!!y.metalnessMap,R=!!y.roughnessMap,T=y.anisotropy>0,q=y.clearcoat>0,nt=y.dispersion>0,ot=y.iridescence>0,it=y.sheen>0,Rt=y.transmission>0,_t=T&&!!y.anisotropyMap,Mt=q&&!!y.clearcoatMap,te=q&&!!y.clearcoatNormalMap,ft=q&&!!y.clearcoatRoughnessMap,At=ot&&!!y.iridescenceMap,zt=ot&&!!y.iridescenceThicknessMap,Vt=it&&!!y.sheenColorMap,Ct=it&&!!y.sheenRoughnessMap,ne=!!y.specularMap,qt=!!y.specularColorMap,fe=!!y.specularIntensityMap,k=Rt&&!!y.transmissionMap,yt=Rt&&!!y.thicknessMap,Q=!!y.gradientMap,rt=!!y.alphaMap,Tt=y.alphaTest>0,St=!!y.alphaHash,$t=!!y.extensions,Le=ss;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Le=i.toneMapping);let rn={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:Y,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Dr,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:st,envMap:at,envMapMode:at&&V.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:It,bumpMap:ht,normalMap:Et,displacementMap:f&&xt,emissiveMap:Ot,normalMapObjectSpace:Et&&y.normalMapType===jm,normalMapTangentSpace:Et&&y.normalMapType===Gd,metalnessMap:wt,roughnessMap:R,anisotropy:T,anisotropyMap:_t,clearcoat:q,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:ft,dispersion:nt,iridescence:ot,iridescenceMap:At,iridescenceThicknessMap:zt,sheen:it,sheenColorMap:Vt,sheenRoughnessMap:Ct,specularMap:ne,specularColorMap:qt,specularIntensityMap:fe,transmission:Rt,transmissionMap:k,thicknessMap:yt,gradientMap:Q,opaque:y.transparent===!1&&y.blending===is&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:Tt,alphaHash:St,combine:y.combine,mapUv:Xt&&M(y.map.channel),aoMapUv:N&&M(y.aoMap.channel),lightMapUv:It&&M(y.lightMap.channel),bumpMapUv:ht&&M(y.bumpMap.channel),normalMapUv:Et&&M(y.normalMap.channel),displacementMapUv:xt&&M(y.displacementMap.channel),emissiveMapUv:Ot&&M(y.emissiveMap.channel),metalnessMapUv:wt&&M(y.metalnessMap.channel),roughnessMapUv:R&&M(y.roughnessMap.channel),anisotropyMapUv:_t&&M(y.anisotropyMap.channel),clearcoatMapUv:Mt&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:te&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&M(y.sheenRoughnessMap.channel),specularMapUv:ne&&M(y.specularMap.channel),specularColorMapUv:qt&&M(y.specularColorMap.channel),specularIntensityMapUv:fe&&M(y.specularIntensityMap.channel),transmissionMapUv:k&&M(y.transmissionMap.channel),thicknessMapUv:yt&&M(y.thicknessMap.channel),alphaMapUv:rt&&M(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Et||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Xt||rt),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Z,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:Ot&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$t&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&y.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function d(y){let g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)g.push(E),g.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(b(g,y),v(g,y),g.push(i.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function b(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function v(y,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){let g=_[y.type],E;if(g){let L=ai[g];E=w0.clone(L.uniforms)}else E=y.uniforms;return E}function U(y,g){let E;for(let L=0,I=h.length;L<I;L++){let D=h[L];if(D.cacheKey===g){E=D,++E.usedTimes;break}}return E===void 0&&(E=new Ly(i,g,y,r),h.push(E)),E}function C(y){if(--y.usedTimes===0){let g=h.indexOf(y);h[g]=h[h.length-1],h.pop(),y.destroy()}}function x(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:U,releaseProgram:C,releaseShaderCache:x,programs:h,dispose:w}}function Ny(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ud(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,_,M,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:M,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=M,d.group=m),t++,d}function a(u,f,p,_,M,m){let d=o(u,f,p,_,M,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,_,M,m){let d=o(u,f,p,_,M,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Fy),n.length>1&&n.sort(f||hd),s.length>1&&s.sort(f||hd)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Oy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ud,i.set(n,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Gt};break;case"SpotLight":e={position:new F,direction:new F,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ky=0;function Vy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hy(i){let t=new zy,e=By(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Wt,o=new Wt;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,M=0,m=0,d=0,b=0,v=0,S=0,U=0,C=0,x=0;c.sort(Vy);for(let y=0,g=c.length;y<g;y++){let E=c[y],L=E.color,I=E.intensity,D=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*I,u+=L.g*I,f+=L.b*I;else if(E.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(E.sh.coefficients[P],I);x++}else if(E.isDirectionalLight){let P=t.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,z=e.get(E);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=E.shadow.matrix,b++}n.directional[p]=P,p++}else if(E.isSpotLight){let P=t.get(E);P.position.setFromMatrixPosition(E.matrixWorld),P.color.copy(L).multiplyScalar(I),P.distance=D,P.coneCos=Math.cos(E.angle),P.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),P.decay=E.decay,n.spot[M]=P;let V=E.shadow;if(E.map&&(n.spotLightMap[U]=E.map,U++,V.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[M]=V.matrix,E.castShadow){let z=e.get(E);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[M]=z,n.spotShadowMap[M]=H,S++}M++}else if(E.isRectAreaLight){let P=t.get(E);P.color.copy(L).multiplyScalar(I),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=P,m++}else if(E.isPointLight){let P=t.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),P.distance=E.distance,P.decay=E.decay,E.castShadow){let V=E.shadow,z=e.get(E);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[_]=z,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=E.shadow.matrix,v++}n.point[_]=P,_++}else if(E.isHemisphereLight){let P=t.get(E);P.skyColor.copy(E.color).multiplyScalar(I),P.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[d]=P,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==p||w.pointLength!==_||w.spotLength!==M||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==b||w.numPointShadows!==v||w.numSpotShadows!==S||w.numSpotMaps!==U||w.numLightProbes!==x)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=m,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=x,w.directionalLength=p,w.pointLength=_,w.spotLength=M,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=b,w.numPointShadows=v,w.numSpotShadows=S,w.numSpotMaps=U,w.numLightProbes=x,n.version=ky++)}function l(c,h){let u=0,f=0,p=0,_=0,M=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let v=c[d];if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=n.hemi[M];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),M++}}}return{setup:a,setupView:l,state:n}}function fd(i){let t=new Hy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Gy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fd(i),t.set(s,[a])):r>=o.length?(a=new fd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Oh=class extends as{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zh=class extends as{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`;function qy(i,t,e){let n=new yo,s=new dt,r=new dt,o=new oe,a=new Oh({depthPacking:Km}),l=new zh,c={},h=e.maxTextureSize,u={[rs]:Ke,[Ke]:rs,[cn]:cn},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new we;_.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ye(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pd;let d=this.type;this.render=function(C,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),g=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ns),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=d!==Pi&&this.type===Pi,D=d===Pi&&this.type!==Pi;for(let H=0,P=C.length;H<P;H++){let V=C[H],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||I===!0||D===!0){let B=this.type!==Pi?{minFilter:Pn,magFilter:Pn}:{};z.map!==null&&z.map.dispose(),z.map=new Fi(s.x,s.y,B),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let O=z.getViewportCount();for(let B=0;B<O;B++){let Z=z.getViewport(B);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(o),z.updateMatrices(V,B),n=z.getFrustum(),S(x,w,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Pi&&b(z,w),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,g,E)};function b(C,x){let w=t.update(M);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Fi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,M,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(x,null,w,p,M,null)}function v(C,x,w,y){let g=null,E=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)g=E;else if(g=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let L=g.uuid,I=x.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let H=D[I];H===void 0&&(H=g.clone(),D[I]=H,x.addEventListener("dispose",U)),g=H}if(g.visible=x.visible,g.wireframe=x.wireframe,y===Pi?g.side=x.shadowSide!==null?x.shadowSide:x.side:g.side=x.shadowSide!==null?x.shadowSide:u[x.side],g.alphaMap=x.alphaMap,g.alphaTest=x.alphaTest,g.map=x.map,g.clipShadows=x.clipShadows,g.clippingPlanes=x.clippingPlanes,g.clipIntersection=x.clipIntersection,g.displacementMap=x.displacementMap,g.displacementScale=x.displacementScale,g.displacementBias=x.displacementBias,g.wireframeLinewidth=x.wireframeLinewidth,g.linewidth=x.linewidth,w.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let L=i.properties.get(g);L.light=w}return g}function S(C,x,w,y,g){if(C.visible===!1)return;if(C.layers.test(x.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&g===Pi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let I=t.update(C),D=C.material;if(Array.isArray(D)){let H=I.groups;for(let P=0,V=H.length;P<V;P++){let z=H[P],K=D[z.materialIndex];if(K&&K.visible){let O=v(C,K,y,g);C.onBeforeShadow(i,C,x,w,I,O,z),i.renderBufferDirect(w,null,I,O,C,z),C.onAfterShadow(i,C,x,w,I,O,z)}}}else if(D.visible){let H=v(C,D,y,g);C.onBeforeShadow(i,C,x,w,I,H,null),i.renderBufferDirect(w,null,I,H,C,null),C.onAfterShadow(i,C,x,w,I,H,null)}}let L=C.children;for(let I=0,D=L.length;I<D;I++)S(L[I],x,w,y,g)}function U(C){C.target.removeEventListener("dispose",U);for(let w in c){let y=c[w],g=C.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}var Yy={[Vc]:Hc,[Gc]:qc,[Wc]:Yc,[Mr]:Xc,[Hc]:Vc,[qc]:Gc,[Yc]:Wc,[Xc]:Mr};function Zy(i,t){function e(){let k=!1,yt=new oe,Q=null,rt=new oe(0,0,0,0);return{setMask:function(Tt){Q!==Tt&&!k&&(i.colorMask(Tt,Tt,Tt,Tt),Q=Tt)},setLocked:function(Tt){k=Tt},setClear:function(Tt,St,$t,Le,rn){rn===!0&&(Tt*=Le,St*=Le,$t*=Le),yt.set(Tt,St,$t,Le),rt.equals(yt)===!1&&(i.clearColor(Tt,St,$t,Le),rt.copy(yt))},reset:function(){k=!1,Q=null,rt.set(-1,0,0,0)}}}function n(){let k=!1,yt=!1,Q=null,rt=null,Tt=null;return{setReversed:function(St){if(yt!==St){let $t=t.get("EXT_clip_control");yt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Le=Tt;Tt=null,this.setClear(Le)}yt=St},getReversed:function(){return yt},setTest:function(St){St?j(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(St){Q!==St&&!k&&(i.depthMask(St),Q=St)},setFunc:function(St){if(yt&&(St=Yy[St]),rt!==St){switch(St){case Vc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Gc:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case qc:i.depthFunc(i.GREATER);break;case Yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=St}},setLocked:function(St){k=St},setClear:function(St){Tt!==St&&(yt&&(St=1-St),i.clearDepth(St),Tt=St)},reset:function(){k=!1,Q=null,rt=null,Tt=null,yt=!1}}}function s(){let k=!1,yt=null,Q=null,rt=null,Tt=null,St=null,$t=null,Le=null,rn=null;return{setTest:function(ue){k||(ue?j(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(ue){yt!==ue&&!k&&(i.stencilMask(ue),yt=ue)},setFunc:function(ue,Wn,wi){(Q!==ue||rt!==Wn||Tt!==wi)&&(i.stencilFunc(ue,Wn,wi),Q=ue,rt=Wn,Tt=wi)},setOp:function(ue,Wn,wi){(St!==ue||$t!==Wn||Le!==wi)&&(i.stencilOp(ue,Wn,wi),St=ue,$t=Wn,Le=wi)},setLocked:function(ue){k=ue},setClear:function(ue){rn!==ue&&(i.clearStencil(ue),rn=ue)},reset:function(){k=!1,yt=null,Q=null,rt=null,Tt=null,St=null,$t=null,Le=null,rn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],_=null,M=!1,m=null,d=null,b=null,v=null,S=null,U=null,C=null,x=new Gt(0,0,0),w=0,y=!1,g=null,E=null,L=null,I=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,V=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=V>=2);let K=null,O={},B=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),X=new oe().fromArray(B),Y=new oe().fromArray(Z);function tt(k,yt,Q,rt){let Tt=new Uint8Array(4),St=i.createTexture();i.bindTexture(k,St),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Q;$t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(yt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return St}let et={};et[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Mr),ht(!1),Et(mf),j(i.CULL_FACE),N(ns);function j(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function mt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ft(k,yt){return u[k]!==yt?(i.bindFramebuffer(k,yt),u[k]=yt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Ut(k,yt){let Q=p,rt=!1;if(k){Q=f.get(yt),Q===void 0&&(Q=[],f.set(yt,Q));let Tt=k.textures;if(Q.length!==Tt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=Tt.length;St<$t;St++)Q[St]=i.COLOR_ATTACHMENT0+St;Q.length=Tt.length,rt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,rt=!0);rt&&i.drawBuffers(Q)}function Xt(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let st={[As]:i.FUNC_ADD,[bm]:i.FUNC_SUBTRACT,[wm]:i.FUNC_REVERSE_SUBTRACT};st[Tm]=i.MIN,st[Em]=i.MAX;let at={[Am]:i.ZERO,[Cm]:i.ONE,[Rm]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[Nm]:i.SRC_ALPHA_SATURATE,[Dm]:i.DST_COLOR,[Pm]:i.DST_ALPHA,[Im]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[Um]:i.ONE_MINUS_DST_COLOR,[Lm]:i.ONE_MINUS_DST_ALPHA,[Fm]:i.CONSTANT_COLOR,[Om]:i.ONE_MINUS_CONSTANT_COLOR,[zm]:i.CONSTANT_ALPHA,[Bm]:i.ONE_MINUS_CONSTANT_ALPHA};function N(k,yt,Q,rt,Tt,St,$t,Le,rn,ue){if(k===ns){M===!0&&(mt(i.BLEND),M=!1);return}if(M===!1&&(j(i.BLEND),M=!0),k!==Sm){if(k!==m||ue!==y){if((d!==As||S!==As)&&(i.blendEquation(i.FUNC_ADD),d=As,S=As),ue)switch(k){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,v=null,U=null,C=null,x.set(0,0,0),w=0,m=k,y=ue}return}Tt=Tt||yt,St=St||Q,$t=$t||rt,(yt!==d||Tt!==S)&&(i.blendEquationSeparate(st[yt],st[Tt]),d=yt,S=Tt),(Q!==b||rt!==v||St!==U||$t!==C)&&(i.blendFuncSeparate(at[Q],at[rt],at[St],at[$t]),b=Q,v=rt,U=St,C=$t),(Le.equals(x)===!1||rn!==w)&&(i.blendColor(Le.r,Le.g,Le.b,rn),x.copy(Le),w=rn),m=k,y=!1}function It(k,yt){k.side===cn?mt(i.CULL_FACE):j(i.CULL_FACE);let Q=k.side===Ke;yt&&(Q=!Q),ht(Q),k.blending===is&&k.transparent===!1?N(ns):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let rt=k.stencilWrite;a.setTest(rt),rt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ot(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(k){g!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),g=k)}function Et(k){k!==vm?(j(i.CULL_FACE),k!==E&&(k===mf?i.cullFace(i.BACK):k===Mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),E=k}function xt(k){k!==L&&(P&&i.lineWidth(k),L=k)}function Ot(k,yt,Q){k?(j(i.POLYGON_OFFSET_FILL),(I!==yt||D!==Q)&&(i.polygonOffset(yt,Q),I=yt,D=Q)):mt(i.POLYGON_OFFSET_FILL)}function wt(k){k?j(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+H-1),K!==k&&(i.activeTexture(k),K=k)}function T(k,yt,Q){Q===void 0&&(K===null?Q=i.TEXTURE0+H-1:Q=K);let rt=O[Q];rt===void 0&&(rt={type:void 0,texture:void 0},O[Q]=rt),(rt.type!==k||rt.texture!==yt)&&(K!==Q&&(i.activeTexture(Q),K=Q),i.bindTexture(k,yt||et[k]),rt.type=k,rt.texture=yt)}function q(){let k=O[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(k){X.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),X.copy(k))}function Ct(k){Y.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function ne(k,yt){let Q=c.get(yt);Q===void 0&&(Q=new WeakMap,c.set(yt,Q));let rt=Q.get(k);rt===void 0&&(rt=i.getUniformBlockIndex(yt,k.name),Q.set(k,rt))}function qt(k,yt){let rt=c.get(yt).get(k);l.get(yt)!==rt&&(i.uniformBlockBinding(yt,rt,k.__bindingPointIndex),l.set(yt,rt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,O={},u={},f=new WeakMap,p=[],_=null,M=!1,m=null,d=null,b=null,v=null,S=null,U=null,C=null,x=new Gt(0,0,0),w=0,y=!1,g=null,E=null,L=null,I=null,D=null,X.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:mt,bindFramebuffer:Ft,drawBuffers:Ut,useProgram:Xt,setBlending:N,setMaterial:It,setFlipSided:ht,setCullFace:Et,setLineWidth:xt,setPolygonOffset:Ot,setScissorTest:wt,activeTexture:R,bindTexture:T,unbindTexture:q,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:At,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:te,texStorage3D:ft,texSubImage2D:it,texSubImage3D:Rt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Mt,scissor:Vt,viewport:Ct,reset:fe}}function dd(i,t,e,n){let s=$y(n);switch(e){case Od:return i*t;case Bd:return i*t;case kd:return i*t*2;case fu:return i*t/s.components*s.byteLength;case du:return i*t/s.components*s.byteLength;case Vd:return i*t*2/s.components*s.byteLength;case pu:return i*t*2/s.components*s.byteLength;case zd:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case mu:return i*t*4/s.components*s.byteLength;case za:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:case th:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case Qc:return Math.max(i,8)*Math.max(t,8)/2;case eh:case nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ha:case _h:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hd:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $y(i){switch(i){case Ni:case Ud:return{byteLength:1,components:1};case _o:case Nd:case Lo:return{byteLength:2,components:1};case hu:case uu:return{byteLength:2,components:4};case Ps:case cu:case $n:return{byteLength:4,components:1};case Fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Jy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return p?new OffscreenCanvas(R,T):Xa("canvas")}function M(R,T,q){let nt=1,ot=wt(R);if((ot.width>q||ot.height>q)&&(nt=q/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let it=Math.floor(nt*ot.width),Rt=Math.floor(nt*ot.height);u===void 0&&(u=_(it,Rt));let _t=T?_(it,Rt):u;return _t.width=it,_t.height=Rt,_t.getContext("2d").drawImage(R,0,0,it,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+it+"x"+Rt+")."),_t}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,T,q,nt,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it=T;if(T===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),T===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),T===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),T===i.RGBA){let Rt=ot?El:ie.getTransfer(nt);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=Rt===de?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function S(R,T){let q;return R?T===null||T===Ps||T===wr?q=i.DEPTH24_STENCIL8:T===$n?q=i.DEPTH32F_STENCIL8:T===_o&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ps||T===wr?q=i.DEPTH_COMPONENT24:T===$n?q=i.DEPTH_COMPONENT32F:T===_o&&(q=i.DEPTH_COMPONENT16),q}function U(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==ci?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=R.target;T.removeEventListener("dispose",C),w(T),T.isVideoTexture&&h.delete(T)}function x(R){let T=R.target;T.removeEventListener("dispose",x),g(T)}function w(R){let T=n.get(R);if(T.__webglInit===void 0)return;let q=R.source,nt=f.get(q);if(nt){let ot=nt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&y(R),Object.keys(nt).length===0&&f.delete(q)}n.remove(R)}function y(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let q=R.source,nt=f.get(q);delete nt[T.__cacheKey],o.memory.textures--}function g(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ot=0;ot<T.__webglFramebuffer[nt].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[nt][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=R.textures;for(let nt=0,ot=q.length;nt<ot;nt++){let it=n.get(q[nt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(q[nt])}n.remove(R)}let E=0;function L(){E=0}function I(){let R=E;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function D(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function H(R,T){let q=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let nt=R.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,R,T);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function P(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Y(q,R,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function V(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Y(q,R,T);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function z(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){tt(q,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let K={[xo]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[Jc]:i.MIRRORED_REPEAT},O={[Pn]:i.NEAREST,[$m]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[ci]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},B={[Qm]:i.NEVER,[r0]:i.ALWAYS,[t0]:i.LESS,[Wd]:i.LEQUAL,[e0]:i.EQUAL,[s0]:i.GEQUAL,[n0]:i.GREATER,[i0]:i.NOTEQUAL};function Z(R,T){if(T.type===$n&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ci||T.magFilter===ec||T.magFilter===la||T.magFilter===Is||T.minFilter===ci||T.minFilter===ec||T.minFilter===la||T.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,K[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,K[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,K[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,O[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,B[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==la&&T.minFilter!==Is||T.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function X(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C));let nt=T.source,ot=f.get(nt);ot===void 0&&(ot={},f.set(nt,ot));let it=D(T);if(it!==R.__cacheKey){ot[it]===void 0&&(ot[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[it].usedTimes++;let Rt=ot[R.__cacheKey];Rt!==void 0&&(ot[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(T)),R.__cacheKey=it,R.__webglTexture=ot[it].texture}return q}function Y(R,T,q){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);let ot=X(R,T),it=T.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+q);let Rt=n.get(it);if(it.version!==Rt.__version||ot===!0){e.activeTexture(i.TEXTURE0+q);let _t=ie.getPrimaries(ie.workingColorSpace),Mt=T.colorSpace===ts?null:ie.getPrimaries(T.colorSpace),te=T.colorSpace===ts||_t===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ft=M(T.image,!1,s.maxTextureSize);ft=Ot(T,ft);let At=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),Vt=v(T.internalFormat,At,zt,T.colorSpace,T.isVideoTexture);Z(nt,T);let Ct,ne=T.mipmaps,qt=T.isVideoTexture!==!0,fe=Rt.__version===void 0||ot===!0,k=it.dataReady,yt=U(T,ft);if(T.isDepthTexture)Vt=S(T.format===Tr,T.type),fe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Vt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Vt,ft.width,ft.height,0,At,zt,null));else if(T.isDataTexture)if(ne.length>0){qt&&fe&&e.texStorage2D(i.TEXTURE_2D,yt,Vt,ne[0].width,ne[0].height);for(let Q=0,rt=ne.length;Q<rt;Q++)Ct=ne[Q],qt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,At,zt,Ct.data):e.texImage2D(i.TEXTURE_2D,Q,Vt,Ct.width,Ct.height,0,At,zt,Ct.data);T.generateMipmaps=!1}else qt?(fe&&e.texStorage2D(i.TEXTURE_2D,yt,Vt,ft.width,ft.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,At,zt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,ft.width,ft.height,0,At,zt,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Vt,ne[0].width,ne[0].height,ft.depth);for(let Q=0,rt=ne.length;Q<rt;Q++)if(Ct=ne[Q],T.format!==Fn)if(At!==null)if(qt){if(k)if(T.layerUpdates.size>0){let Tt=dd(Ct.width,Ct.height,T.format,T.type);for(let St of T.layerUpdates){let $t=Ct.data.subarray(St*Tt/Ct.data.BYTES_PER_ELEMENT,(St+1)*Tt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,St,Ct.width,Ct.height,1,At,$t)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,ft.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Vt,Ct.width,Ct.height,ft.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,ft.depth,At,zt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Vt,Ct.width,Ct.height,ft.depth,0,At,zt,Ct.data)}else{qt&&fe&&e.texStorage2D(i.TEXTURE_2D,yt,Vt,ne[0].width,ne[0].height);for(let Q=0,rt=ne.length;Q<rt;Q++)Ct=ne[Q],T.format!==Fn?At!==null?qt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Vt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,At,zt,Ct.data):e.texImage2D(i.TEXTURE_2D,Q,Vt,Ct.width,Ct.height,0,At,zt,Ct.data)}else if(T.isDataArrayTexture)if(qt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Vt,ft.width,ft.height,ft.depth),k)if(T.layerUpdates.size>0){let Q=dd(ft.width,ft.height,T.format,T.type);for(let rt of T.layerUpdates){let Tt=ft.data.subarray(rt*Q/ft.data.BYTES_PER_ELEMENT,(rt+1)*Q/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ft.width,ft.height,1,At,zt,Tt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,At,zt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,ft.width,ft.height,ft.depth,0,At,zt,ft.data);else if(T.isData3DTexture)qt?(fe&&e.texStorage3D(i.TEXTURE_3D,yt,Vt,ft.width,ft.height,ft.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,At,zt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,ft.width,ft.height,ft.depth,0,At,zt,ft.data);else if(T.isFramebufferTexture){if(fe)if(qt)e.texStorage2D(i.TEXTURE_2D,yt,Vt,ft.width,ft.height);else{let Q=ft.width,rt=ft.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Vt,Q,rt,0,At,zt,null),Q>>=1,rt>>=1}}else if(ne.length>0){if(qt&&fe){let Q=wt(ne[0]);e.texStorage2D(i.TEXTURE_2D,yt,Vt,Q.width,Q.height)}for(let Q=0,rt=ne.length;Q<rt;Q++)Ct=ne[Q],qt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At,zt,Ct):e.texImage2D(i.TEXTURE_2D,Q,Vt,At,zt,Ct);T.generateMipmaps=!1}else if(qt){if(fe){let Q=wt(ft);e.texStorage2D(i.TEXTURE_2D,yt,Vt,Q.width,Q.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,zt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Vt,At,zt,ft);m(T)&&d(nt),Rt.__version=it.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function tt(R,T,q){if(T.image.length!==6)return;let nt=X(R,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let it=n.get(ot);if(ot.version!==it.__version||nt===!0){e.activeTexture(i.TEXTURE0+q);let Rt=ie.getPrimaries(ie.workingColorSpace),_t=T.colorSpace===ts?null:ie.getPrimaries(T.colorSpace),Mt=T.colorSpace===ts||Rt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let te=T.isCompressedTexture||T.image[0].isCompressedTexture,ft=T.image[0]&&T.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!te&&!ft?At[rt]=M(T.image[rt],!0,s.maxCubemapSize):At[rt]=ft?T.image[rt].image:T.image[rt],At[rt]=Ot(T,At[rt]);let zt=At[0],Vt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),ne=v(T.internalFormat,Vt,Ct,T.colorSpace),qt=T.isVideoTexture!==!0,fe=it.__version===void 0||nt===!0,k=ot.dataReady,yt=U(T,zt);Z(i.TEXTURE_CUBE_MAP,T);let Q;if(te){qt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ne,zt.width,zt.height);for(let rt=0;rt<6;rt++){Q=At[rt].mipmaps;for(let Tt=0;Tt<Q.length;Tt++){let St=Q[Tt];T.format!==Fn?Vt!==null?qt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,St.width,St.height,Vt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,ne,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,St.width,St.height,Vt,Ct,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,ne,St.width,St.height,0,Vt,Ct,St.data)}}}else{if(Q=T.mipmaps,qt&&fe){Q.length>0&&yt++;let rt=wt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ne,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ft){qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,Vt,Ct,At[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,At[rt].width,At[rt].height,0,Vt,Ct,At[rt].data);for(let Tt=0;Tt<Q.length;Tt++){let $t=Q[Tt].image[rt].image;qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,$t.width,$t.height,Vt,Ct,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,ne,$t.width,$t.height,0,Vt,Ct,$t.data)}}else{qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Vt,Ct,At[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,Vt,Ct,At[rt]);for(let Tt=0;Tt<Q.length;Tt++){let St=Q[Tt];qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,Vt,Ct,St.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,ne,Vt,Ct,St.image[rt])}}}m(T)&&d(i.TEXTURE_CUBE_MAP),it.__version=ot.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function et(R,T,q,nt,ot,it){let Rt=r.convert(q.format,q.colorSpace),_t=r.convert(q.type),Mt=v(q.internalFormat,Rt,_t,q.colorSpace),te=n.get(T),ft=n.get(q);if(ft.__renderTarget=T,!te.__hasExternalTextures){let At=Math.max(1,T.width>>it),zt=Math.max(1,T.height>>it);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,it,Mt,At,zt,T.depth,0,Rt,_t,null):e.texImage2D(ot,it,Mt,At,zt,0,Rt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ot,ft.__webglTexture,0,ht(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ot,ft.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(R,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let nt=T.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,it=S(T.stencilBuffer,ot),Rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=ht(T);Et(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,it,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,it,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,it,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,R)}else{let nt=T.textures;for(let ot=0;ot<nt.length;ot++){let it=nt[ot],Rt=r.convert(it.format,it.colorSpace),_t=r.convert(it.type),Mt=v(it.internalFormat,Rt,_t,it.colorSpace),te=ht(T);q&&Et(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Mt,T.width,T.height):Et(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let ot=nt.__webglTexture,it=ht(T);if(T.depthTexture.format===_r)Et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(T.depthTexture.format===Tr)Et(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ft(R){let T=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=nt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");mt(T.__webglFramebuffer,R)}else if(q){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),j(T.__webglDepthbuffer[nt],R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),j(T.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(R,T,q){let nt=n.get(R);T!==void 0&&et(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ft(R)}function Xt(R){let T=R.texture,q=n.get(R),nt=n.get(T);R.addEventListener("dispose",x);let ot=R.textures,it=R.isWebGLCubeRenderTarget===!0,Rt=ot.length>1;if(Rt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,o.memory.textures++),it){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)q.__webglFramebuffer[_t][Mt]=i.createFramebuffer()}else q.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)q.__webglFramebuffer[_t]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let _t=0,Mt=ot.length;_t<Mt;_t++){let te=n.get(ot[_t]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Et(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<ot.length;_t++){let Mt=ot[_t];q.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let te=r.convert(Mt.format,Mt.colorSpace),ft=r.convert(Mt.type),At=v(Mt.internalFormat,te,ft,Mt.colorSpace,R.isXRRenderTarget===!0),zt=ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,At,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),j(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Z(i.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)et(q.__webglFramebuffer[_t][Mt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Mt);else et(q.__webglFramebuffer[_t],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(T)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let _t=0,Mt=ot.length;_t<Mt;_t++){let te=ot[_t],ft=n.get(te);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),Z(i.TEXTURE_2D,te),et(q.__webglFramebuffer,R,te,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),m(te)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_t=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,nt.__webglTexture),Z(_t,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)et(q.__webglFramebuffer[Mt],R,T,i.COLOR_ATTACHMENT0,_t,Mt);else et(q.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,_t,0);m(T)&&d(_t),e.unbindTexture()}R.depthBuffer&&Ft(R)}function st(R){let T=R.textures;for(let q=0,nt=T.length;q<nt;q++){let ot=T[q];if(m(ot)){let it=b(R),Rt=n.get(ot).__webglTexture;e.bindTexture(it,Rt),d(it),e.unbindTexture()}}}let at=[],N=[];function It(R){if(R.samples>0){if(Et(R)===!1){let T=R.textures,q=R.width,nt=R.height,ot=i.COLOR_BUFFER_BIT,it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(R),_t=T.length>1;if(_t)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);let te=n.get(T[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,q,nt,0,0,q,nt,ot,i.NEAREST),l===!0&&(at.length=0,N.length=0,at.push(i.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(it),N.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);let te=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ht(R){return Math.min(s.maxSamples,R.samples)}function Et(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Ot(R,T){let q=R.colorSpace,nt=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Dr&&q!==ts&&(ie.getTransfer(q)===de?(nt!==Fn||ot!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=P,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=Ut,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=et,this.useMultisampledRTT=Et}function Ky(i,t){function e(n,s=ts){let r,o=ie.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===hu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ud)return i.BYTE;if(n===Nd)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===cu)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Lo)return i.HALF_FLOAT;if(n===Od)return i.ALPHA;if(n===zd)return i.RGB;if(n===Fn)return i.RGBA;if(n===Bd)return i.LUMINANCE;if(n===kd)return i.LUMINANCE_ALPHA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===fu)return i.RED;if(n===du)return i.RED_INTEGER;if(n===Vd)return i.RG;if(n===pu)return i.RG_INTEGER;if(n===mu)return i.RGBA_INTEGER;if(n===za||n===Ba||n===ka||n===Va)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===jc||n===Qc||n===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===nh||n===ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===nh)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ih)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ph)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===_h||n===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ha)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hd||n===vh||n===Mh||n===Sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bh=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Tn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},jy={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:Qy,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends os{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,_=null,M=new kh,m=e.getContextAttributes(),d=null,b=null,v=[],S=[],U=new dt,C=null,x=new ln;x.viewport=new oe;let w=new ln;w.viewport=new oe;let y=[x,w],g=new Bh,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=v[Y];return tt===void 0&&(tt=new uo,v[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=v[Y];return tt===void 0&&(tt=new uo,v[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=v[Y];return tt===void 0&&(tt=new uo,v[Y]=tt),tt.getHandSpace()};function I(Y){let tt=S.indexOf(Y.inputSource);if(tt===-1)return;let et=v[tt];et!==void 0&&(et.update(Y.inputSource,Y.frame,c||o),et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<v.length;Y++){let tt=S[Y];tt!==null&&(S[Y]=null,v[Y].disconnect(tt))}E=null,L=null,M.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,b=null,X.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Fi(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,et=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Tr:_r,et=m.stencil?wr:Ps);let mt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Fi(f.textureWidth,f.textureHeight,{format:Fn,type:Ni,depthTexture:new el(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function H(Y){for(let tt=0;tt<Y.removed.length;tt++){let et=Y.removed[tt],j=S.indexOf(et);j>=0&&(S[j]=null,v[j].disconnect(et))}for(let tt=0;tt<Y.added.length;tt++){let et=Y.added[tt],j=S.indexOf(et);if(j===-1){for(let Ft=0;Ft<v.length;Ft++)if(Ft>=S.length){S.push(et),j=Ft;break}else if(S[Ft]===null){S[Ft]=et,j=Ft;break}if(j===-1)break}let mt=v[j];mt&&mt.connect(et)}}let P=new F,V=new F;function z(Y,tt,et){P.setFromMatrixPosition(tt.matrixWorld),V.setFromMatrixPosition(et.matrixWorld);let j=P.distanceTo(V),mt=tt.projectionMatrix.elements,Ft=et.projectionMatrix.elements,Ut=mt[14]/(mt[10]-1),Xt=mt[14]/(mt[10]+1),st=(mt[9]+1)/mt[5],at=(mt[9]-1)/mt[5],N=(mt[8]-1)/mt[0],It=(Ft[8]+1)/Ft[0],ht=Ut*N,Et=Ut*It,xt=j/(-N+It),Ot=xt*-N;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ot),Y.translateZ(xt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let wt=Ut+xt,R=Xt+xt,T=ht-Ot,q=Et+(j-Ot),nt=st*Xt/R*wt,ot=at*Xt/R*wt;Y.projectionMatrix.makePerspective(T,q,nt,ot,wt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function K(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,et=Y.far;M.texture!==null&&(M.depthNear>0&&(tt=M.depthNear),M.depthFar>0&&(et=M.depthFar)),g.near=w.near=x.near=tt,g.far=w.far=x.far=et,(E!==g.near||L!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),E=g.near,L=g.far),x.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,g.layers.mask=x.layers.mask|w.layers.mask;let j=Y.parent,mt=g.cameras;K(g,j);for(let Ft=0;Ft<mt.length;Ft++)K(mt[Ft],j);mt.length===2?z(g,x,w):g.projectionMatrix.copy(x.projectionMatrix),O(Y,g,j)};function O(Y,tt,et){et===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Th*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(g)};let B=null;function Z(Y,tt){if(h=tt.getViewerPose(c||o),_=tt,h!==null){let et=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let j=!1;et.length!==g.cameras.length&&(g.cameras.length=0,j=!0);for(let Ft=0;Ft<et.length;Ft++){let Ut=et[Ft],Xt=null;if(p!==null)Xt=p.getViewport(Ut);else{let at=u.getViewSubImage(f,Ut);Xt=at.viewport,Ft===0&&(t.setRenderTargetTextures(b,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(b))}let st=y[Ft];st===void 0&&(st=new ln,st.layers.enable(Ft),st.viewport=new oe,y[Ft]=st),st.matrix.fromArray(Ut.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ut.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ft===0&&(g.matrix.copy(st.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),j===!0&&g.cameras.push(st)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){let Ft=u.getDepthInformation(et[0]);Ft&&Ft.isValid&&Ft.texture&&M.init(t,Ft,s.renderState)}}for(let et=0;et<v.length;et++){let j=S[et],mt=v[et];j!==null&&mt!==void 0&&mt.update(j,tt,c||o)}B&&B(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}let X=new Zd;X.setAnimationLoop(Z),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}},Ts=new zn,ev=new Wt;function nv(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Yd(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,v,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ke&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ke&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),v=b.envMap,S=b.envMapRotation;v&&(m.envMap.value=v,Ts.copy(S),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Ts)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let S=v.program;n.uniformBlockBinding(b,S)}function c(b,v){let S=s[b.id];S===void 0&&(_(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let U=v.program;n.updateUBOMapping(b,U);let C=t.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let v=u();b.__bindingPointIndex=v;let S=i.createBuffer(),U=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],S=b.uniforms,U=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,x=S.length;C<x;C++){let w=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,g=w.length;y<g;y++){let E=w[y];if(p(E,C,y,U)===!0){let L=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],D=0;for(let H=0;H<I.length;H++){let P=I[H],V=M(P);typeof P=="number"||typeof P=="boolean"?(E.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,L+D,E.__data)):P.isMatrix3?(E.__data[0]=P.elements[0],E.__data[1]=P.elements[1],E.__data[2]=P.elements[2],E.__data[3]=0,E.__data[4]=P.elements[3],E.__data[5]=P.elements[4],E.__data[6]=P.elements[5],E.__data[7]=0,E.__data[8]=P.elements[6],E.__data[9]=P.elements[7],E.__data[10]=P.elements[8],E.__data[11]=0):(P.toArray(E.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,v,S,U){let C=b.value,x=v+"_"+S;if(U[x]===void 0)return typeof C=="number"||typeof C=="boolean"?U[x]=C:U[x]=C.clone(),!0;{let w=U[x];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return U[x]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function _(b){let v=b.uniforms,S=0,U=16;for(let x=0,w=v.length;x<w;x++){let y=Array.isArray(v[x])?v[x]:[v[x]];for(let g=0,E=y.length;g<E;g++){let L=y[g],I=Array.isArray(L.value)?L.value:[L.value];for(let D=0,H=I.length;D<H;D++){let P=I[D],V=M(P),z=S%U,K=z%V.boundary,O=z+K;S+=K,O!==0&&U-O<V.storage&&(S+=U-O),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=V.storage}}}let C=S%U;return C>0&&(S+=U-C),b.__size=S,b.__cache={},this}function M(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var nl=class{constructor(t={}){let{canvas:e=a0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),M=new Int32Array(4),m=null,d=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=ss,this.toneMappingExposure=1;let S=this,U=!1,C=0,x=0,w=null,y=-1,g=null,E=new oe,L=new oe,I=null,D=new Gt(0),H=0,P=e.width,V=e.height,z=1,K=null,O=null,B=new oe(0,0,P,V),Z=new oe(0,0,P,V),X=!1,Y=new yo,tt=!1,et=!1,j=new Wt,mt=new Wt,Ft=new F,Ut=new oe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function at(){return w===null?z:1}let N=n;function It(A,G){return e.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let G="webgl2";if(N=It(G,A),N===null)throw It(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ht,Et,xt,Ot,wt,R,T,q,nt,ot,it,Rt,_t,Mt,te,ft,At,zt,Vt,Ct,ne,qt,fe,k;function yt(){ht=new y_(N),ht.init(),qt=new Ky(N,ht),Et=new d_(N,ht,t,qt),xt=new Zy(N,ht),Et.reverseDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),Ot=new S_(N),wt=new Ny,R=new Jy(N,ht,xt,wt,Et,qt,Ot),T=new m_(S),q=new __(S),nt=new R0(N),fe=new u_(N,nt),ot=new v_(N,nt,Ot,fe),it=new w_(N,ot,nt,Ot),Vt=new b_(N,Et,R),ft=new p_(wt),Rt=new Uy(S,T,q,ht,Et,fe,ft),_t=new nv(S,wt),Mt=new Oy,te=new Gy(ht),zt=new h_(S,T,q,xt,it,p,l),At=new qy(S,it,Et),k=new iv(N,Ot,Et,xt),Ct=new f_(N,ht,Ot),ne=new M_(N,ht,Ot),Ot.programs=Rt.programs,S.capabilities=Et,S.extensions=ht,S.properties=wt,S.renderLists=Mt,S.shadowMap=At,S.state=xt,S.info=Ot}yt();let Q=new Vh(S,N);this.xr=Q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(P,V,!1))},this.getSize=function(A){return A.set(P,V)},this.setSize=function(A,G,$=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=A,V=G,e.width=Math.floor(A*z),e.height=Math.floor(G*z),$===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(P*z,V*z).floor()},this.setDrawingBufferSize=function(A,G,$){P=A,V=G,z=$,e.width=Math.floor(A*$),e.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(B)},this.setViewport=function(A,G,$,J){A.isVector4?B.set(A.x,A.y,A.z,A.w):B.set(A,G,$,J),xt.viewport(E.copy(B).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(Z)},this.setScissor=function(A,G,$,J){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,G,$,J),xt.scissor(L.copy(Z).multiplyScalar(z).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(A){xt.setScissorTest(X=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){O=A},this.getClearColor=function(A){return A.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(A=!0,G=!0,$=!0){let J=0;if(A){let W=!1;if(w!==null){let gt=w.texture.format;W=gt===mu||gt===pu||gt===du}if(W){let gt=w.texture.type,bt=gt===Ni||gt===Ps||gt===_o||gt===wr||gt===hu||gt===uu,Pt=zt.getClearColor(),Lt=zt.getClearAlpha(),Ht=Pt.r,Jt=Pt.g,Dt=Pt.b;bt?(_[0]=Ht,_[1]=Jt,_[2]=Dt,_[3]=Lt,N.clearBufferuiv(N.COLOR,0,_)):(M[0]=Ht,M[1]=Jt,M[2]=Dt,M[3]=Lt,N.clearBufferiv(N.COLOR,0,M))}else J|=N.COLOR_BUFFER_BIT}G&&(J|=N.DEPTH_BUFFER_BIT),$&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Mt.dispose(),te.dispose(),wt.dispose(),T.dispose(),q.dispose(),it.dispose(),fe.dispose(),k.dispose(),Rt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",af),Q.removeEventListener("sessionend",lf),ys.stop()};function rt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let A=Ot.autoReset,G=At.enabled,$=At.autoUpdate,J=At.needsUpdate,W=At.type;yt(),Ot.autoReset=A,At.enabled=G,At.autoUpdate=$,At.needsUpdate=J,At.type=W}function St(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){let G=A.target;G.removeEventListener("dispose",$t),Le(G)}function Le(A){rn(A),wt.remove(A)}function rn(A){let G=wt.get(A).programs;G!==void 0&&(G.forEach(function($){Rt.releaseProgram($)}),A.isShaderMaterial&&Rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,$,J,W,gt){G===null&&(G=Xt);let bt=W.isMesh&&W.matrixWorld.determinant()<0,Pt=xm(A,G,$,J,W);xt.setMaterial(J,bt);let Lt=$.index,Ht=1;if(J.wireframe===!0){if(Lt=ot.getWireframeAttribute($),Lt===void 0)return;Ht=2}let Jt=$.drawRange,Dt=$.attributes.position,re=Jt.start*Ht,_e=(Jt.start+Jt.count)*Ht;gt!==null&&(re=Math.max(re,gt.start*Ht),_e=Math.min(_e,(gt.start+gt.count)*Ht)),Lt!==null?(re=Math.max(re,0),_e=Math.min(_e,Lt.count)):Dt!=null&&(re=Math.max(re,0),_e=Math.min(_e,Dt.count));let Se=_e-re;if(Se<0||Se===1/0)return;fe.setup(W,J,Pt,$,Lt);let wn,le=Ct;if(Lt!==null&&(wn=nt.get(Lt),le=ne,le.setIndex(wn)),W.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*at()),le.setMode(N.LINES)):le.setMode(N.TRIANGLES);else if(W.isLine){let Nt=J.linewidth;Nt===void 0&&(Nt=1),xt.setLineWidth(Nt*at()),W.isLineSegments?le.setMode(N.LINES):W.isLineLoop?le.setMode(N.LINE_LOOP):le.setMode(N.LINE_STRIP)}else W.isPoints?le.setMode(N.POINTS):W.isSprite&&le.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)le.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))le.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Nt=W._multiDrawStarts,Ti=W._multiDrawCounts,ce=W._multiDrawCount,Xn=Lt?nt.get(Lt).bytesPerElement:1,Js=wt.get(J).currentProgram.getUniforms();for(let Cn=0;Cn<ce;Cn++)Js.setValue(N,"_gl_DrawID",Cn),le.render(Nt[Cn]/Xn,Ti[Cn])}else if(W.isInstancedMesh)le.renderInstances(re,Se,W.count);else if($.isInstancedBufferGeometry){let Nt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ti=Math.min($.instanceCount,Nt);le.renderInstances(re,Se,Ti)}else le.render(re,Se)};function ue(A,G,$){A.transparent===!0&&A.side===cn&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,aa(A,G,$),A.side=rs,A.needsUpdate=!0,aa(A,G,$),A.side=cn):aa(A,G,$)}this.compile=function(A,G,$=null){$===null&&($=A),d=te.get($),d.init(G),v.push(d),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let bt=0;bt<gt.length;bt++){let Pt=gt[bt];ue(Pt,$,W),J.add(Pt)}else ue(gt,$,W),J.add(gt)}),v.pop(),d=null,J},this.compileAsync=function(A,G,$=null){let J=this.compile(A,G,$);return new Promise(W=>{function gt(){if(J.forEach(function(bt){wt.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){W(A);return}setTimeout(gt,10)}ht.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Wn=null;function wi(A){Wn&&Wn(A)}function af(){ys.stop()}function lf(){ys.start()}let ys=new Zd;ys.setAnimationLoop(wi),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(A){Wn=A,Q.setAnimationLoop(A),A===null?ys.stop():ys.start()},Q.addEventListener("sessionstart",af),Q.addEventListener("sessionend",lf),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,G,w),d=te.get(A,v.length),d.init(G),v.push(d),mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Y.setFromProjectionMatrix(mt),et=this.localClippingEnabled,tt=ft.init(this.clippingPlanes,et),m=Mt.get(A,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let gt=S.xr.getDepthSensingMesh();gt!==null&&tc(gt,G,-1/0,S.sortObjects)}tc(A,G,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(K,O),st=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,st&&zt.addToRenderList(m,A),this.info.render.frame++,tt===!0&&ft.beginShadows();let $=d.state.shadowsArray;At.render($,A,G),tt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(d.setupLights(),G.isArrayCamera){let gt=G.cameras;if(W.length>0)for(let bt=0,Pt=gt.length;bt<Pt;bt++){let Lt=gt[bt];hf(J,W,A,Lt)}st&&zt.render(A);for(let bt=0,Pt=gt.length;bt<Pt;bt++){let Lt=gt[bt];cf(m,A,Lt,Lt.viewport)}}else W.length>0&&hf(J,W,A,G),st&&zt.render(A),cf(m,A,G);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(S,A,G),fe.resetDefaultState(),y=-1,g=null,v.pop(),v.length>0?(d=v[v.length-1],tt===!0&&ft.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function tc(A,G,$,J){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){J&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);let bt=it.update(A),Pt=A.material;Pt.visible&&m.push(A,bt,Pt,$,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){let bt=it.update(A),Pt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ut.copy(bt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(Pt)){let Lt=bt.groups;for(let Ht=0,Jt=Lt.length;Ht<Jt;Ht++){let Dt=Lt[Ht],re=Pt[Dt.materialIndex];re&&re.visible&&m.push(A,bt,re,$,Ut.z,Dt)}}else Pt.visible&&m.push(A,bt,Pt,$,Ut.z,null)}}let gt=A.children;for(let bt=0,Pt=gt.length;bt<Pt;bt++)tc(gt[bt],G,$,J)}function cf(A,G,$,J){let W=A.opaque,gt=A.transmissive,bt=A.transparent;d.setupLightsView($),tt===!0&&ft.setGlobalState(S.clippingPlanes,$),J&&xt.viewport(E.copy(J)),W.length>0&&oa(W,G,$),gt.length>0&&oa(gt,G,$),bt.length>0&&oa(bt,G,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function hf(A,G,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new Fi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Lo:Ni,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let gt=d.state.transmissionRenderTarget[J.id],bt=J.viewport||E;gt.setSize(bt.z,bt.w);let Pt=S.getRenderTarget();S.setRenderTarget(gt),S.getClearColor(D),H=S.getClearAlpha(),H<1&&S.setClearColor(16777215,.5),S.clear(),st&&zt.render($);let Lt=S.toneMapping;S.toneMapping=ss;let Ht=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),tt===!0&&ft.setGlobalState(S.clippingPlanes,J),oa(A,$,J),R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Dt=0,re=G.length;Dt<re;Dt++){let _e=G[Dt],Se=_e.object,wn=_e.geometry,le=_e.material,Nt=_e.group;if(le.side===cn&&Se.layers.test(J.layers)){let Ti=le.side;le.side=Ke,le.needsUpdate=!0,uf(Se,$,J,wn,le,Nt),le.side=Ti,le.needsUpdate=!0,Jt=!0}}Jt===!0&&(R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt))}S.setRenderTarget(Pt),S.setClearColor(D,H),Ht!==void 0&&(J.viewport=Ht),S.toneMapping=Lt}function oa(A,G,$){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,gt=A.length;W<gt;W++){let bt=A[W],Pt=bt.object,Lt=bt.geometry,Ht=J===null?bt.material:J,Jt=bt.group;Pt.layers.test($.layers)&&uf(Pt,G,$,Lt,Ht,Jt)}}function uf(A,G,$,J,W,gt){A.onBeforeRender(S,G,$,J,W,gt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(S,G,$,J,A,gt),W.transparent===!0&&W.side===cn&&W.forceSinglePass===!1?(W.side=Ke,W.needsUpdate=!0,S.renderBufferDirect($,G,J,W,A,gt),W.side=rs,W.needsUpdate=!0,S.renderBufferDirect($,G,J,W,A,gt),W.side=cn):S.renderBufferDirect($,G,J,W,A,gt),A.onAfterRender(S,G,$,J,W,gt)}function aa(A,G,$){G.isScene!==!0&&(G=Xt);let J=wt.get(A),W=d.state.lights,gt=d.state.shadowsArray,bt=W.state.version,Pt=Rt.getParameters(A,W.state,gt,G,$),Lt=Rt.getProgramCacheKey(Pt),Ht=J.programs;J.environment=A.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(A.isMeshStandardMaterial?q:T).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",$t),Ht=new Map,J.programs=Ht);let Jt=Ht.get(Lt);if(Jt!==void 0){if(J.currentProgram===Jt&&J.lightsStateVersion===bt)return df(A,Pt),Jt}else Pt.uniforms=Rt.getUniforms(A),A.onBeforeCompile(Pt,S),Jt=Rt.acquireProgram(Pt,Lt),Ht.set(Lt,Jt),J.uniforms=Pt.uniforms;let Dt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=ft.uniform),df(A,Pt),J.needsLights=ym(A),J.lightsStateVersion=bt,J.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.directionalShadowMap.value=W.state.directionalShadowMap,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotShadowMap.value=W.state.spotShadowMap,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMap.value=W.state.pointShadowMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Jt,J.uniformsList=null,Jt}function ff(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=vr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function df(A,G){let $=wt.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function xm(A,G,$,J,W){G.isScene!==!0&&(G=Xt),R.resetTextureUnits();let gt=G.fog,bt=J.isMeshStandardMaterial?G.environment:null,Pt=w===null?S.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Dr,Lt=(J.isMeshStandardMaterial?q:T).get(J.envMap||bt),Ht=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Jt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,_e=!!$.morphAttributes.color,Se=ss;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Se=S.toneMapping);let wn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,le=wn!==void 0?wn.length:0,Nt=wt.get(J),Ti=d.state.lights;if(tt===!0&&(et===!0||A!==g)){let Un=A===g&&J.id===y;ft.setState(J,A,Un)}let ce=!1;J.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ti.state.version||Nt.outputColorSpace!==Pt||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==Lt||J.fog===!0&&Nt.fog!==gt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ft.numPlanes||Nt.numIntersection!==ft.numIntersection)||Nt.vertexAlphas!==Ht||Nt.vertexTangents!==Jt||Nt.morphTargets!==Dt||Nt.morphNormals!==re||Nt.morphColors!==_e||Nt.toneMapping!==Se||Nt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Nt.__version=J.version);let Xn=Nt.currentProgram;ce===!0&&(Xn=aa(J,G,W));let Js=!1,Cn=!1,Kr=!1,be=Xn.getUniforms(),oi=Nt.uniforms;if(xt.useProgram(Xn.program)&&(Js=!0,Cn=!0,Kr=!0),J.id!==y&&(y=J.id,Cn=!0),Js||g!==A){xt.buffers.depth.getReversed()?(j.copy(A.projectionMatrix),c0(j),h0(j),be.setValue(N,"projectionMatrix",j)):be.setValue(N,"projectionMatrix",A.projectionMatrix),be.setValue(N,"viewMatrix",A.matrixWorldInverse);let qi=be.map.cameraPosition;qi!==void 0&&qi.setValue(N,Ft.setFromMatrixPosition(A.matrixWorld)),Et.logarithmicDepthBuffer&&be.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&be.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),g!==A&&(g=A,Cn=!0,Kr=!0)}if(W.isSkinnedMesh){be.setOptional(N,W,"bindMatrix"),be.setOptional(N,W,"bindMatrixInverse");let Un=W.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),be.setValue(N,"boneTexture",Un.boneTexture,R))}W.isBatchedMesh&&(be.setOptional(N,W,"batchingTexture"),be.setValue(N,"batchingTexture",W._matricesTexture,R),be.setOptional(N,W,"batchingIdTexture"),be.setValue(N,"batchingIdTexture",W._indirectTexture,R),be.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&be.setValue(N,"batchingColorTexture",W._colorsTexture,R));let jr=$.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Vt.update(W,$,Xn),(Cn||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,be.setValue(N,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(oi.envMap.value=Lt,oi.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(oi.envMapIntensity.value=G.environmentIntensity),Cn&&(be.setValue(N,"toneMappingExposure",S.toneMappingExposure),Nt.needsLights&&_m(oi,Kr),gt&&J.fog===!0&&_t.refreshFogUniforms(oi,gt),_t.refreshMaterialUniforms(oi,J,z,V,d.state.transmissionRenderTarget[A.id]),vr.upload(N,ff(Nt),oi,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vr.upload(N,ff(Nt),oi,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&be.setValue(N,"center",W.center),be.setValue(N,"modelViewMatrix",W.modelViewMatrix),be.setValue(N,"normalMatrix",W.normalMatrix),be.setValue(N,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Un=J.uniformsGroups;for(let qi=0,Yi=Un.length;qi<Yi;qi++){let pf=Un[qi];k.update(pf,Xn),k.bind(pf,Xn)}}return Xn}function _m(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function ym(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,G,$){wt.get(A.texture).__webglTexture=G,wt.get(A.depthTexture).__webglTexture=$;let J=wt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){let $=wt.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,$=0){w=A,C=G,x=$;let J=!0,W=null,gt=!1,bt=!1;if(A){let Lt=wt.get(A);if(Lt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(Lt.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Lt.__hasExternalTextures)R.rebindTextures(A,wt.get(A.texture).__webglTexture,wt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Dt=A.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&wt.has(Dt)&&(A.width!==Dt.image.width||A.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(bt=!0);let Jt=wt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[G])?W=Jt[G][$]:W=Jt[G],gt=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?W=wt.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?W=Jt[$]:W=Jt,E.copy(A.viewport),L.copy(A.scissor),I=A.scissorTest}else E.copy(B).multiplyScalar(z).floor(),L.copy(Z).multiplyScalar(z).floor(),I=X;if(xt.bindFramebuffer(N.FRAMEBUFFER,W)&&J&&xt.drawBuffers(A,W),xt.viewport(E),xt.scissor(L),xt.setScissorTest(I),gt){let Lt=wt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,$)}else if(bt){let Lt=wt.get(A.texture),Ht=G||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.__webglTexture,$||0,Ht)}y=-1},this.readRenderTargetPixels=function(A,G,$,J,W,gt,bt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){xt.bindFramebuffer(N.FRAMEBUFFER,Pt);try{let Lt=A.texture,Ht=Lt.format,Jt=Lt.type;if(!Et.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-J&&$>=0&&$<=A.height-W&&N.readPixels(G,$,J,W,qt.convert(Ht),qt.convert(Jt),gt)}finally{let Lt=w!==null?wt.get(w).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,J,W,gt,bt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){let Lt=A.texture,Ht=Lt.format,Jt=Lt.type;if(!Et.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-J&&$>=0&&$<=A.height-W){xt.bindFramebuffer(N.FRAMEBUFFER,Pt);let Dt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Dt),N.bufferData(N.PIXEL_PACK_BUFFER,gt.byteLength,N.STREAM_READ),N.readPixels(G,$,J,W,qt.convert(Ht),qt.convert(Jt),0);let re=w!==null?wt.get(w).__webglFramebuffer:null;xt.bindFramebuffer(N.FRAMEBUFFER,re);let _e=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await l0(N,_e,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Dt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,gt),N.deleteBuffer(Dt),N.deleteSync(_e),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,$=0){A.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);let J=Math.pow(2,-$),W=Math.floor(A.image.width*J),gt=Math.floor(A.image.height*J),bt=G!==null?G.x:0,Pt=G!==null?G.y:0;R.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,bt,Pt,W,gt),xt.unbindTexture()},this.copyTextureToTexture=function(A,G,$=null,J=null,W=0){A.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],G=arguments[2],W=arguments[3]||0,$=null);let gt,bt,Pt,Lt,Ht,Jt,Dt,re,_e,Se=A.isCompressedTexture?A.mipmaps[W]:A.image;$!==null?(gt=$.max.x-$.min.x,bt=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,Lt=$.min.x,Ht=$.min.y,Jt=$.isBox3?$.min.z:0):(gt=Se.width,bt=Se.height,Pt=Se.depth||1,Lt=0,Ht=0,Jt=0),J!==null?(Dt=J.x,re=J.y,_e=J.z):(Dt=0,re=0,_e=0);let wn=qt.convert(G.format),le=qt.convert(G.type),Nt;G.isData3DTexture?(R.setTexture3D(G,0),Nt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Nt=N.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let Ti=N.getParameter(N.UNPACK_ROW_LENGTH),ce=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xn=N.getParameter(N.UNPACK_SKIP_PIXELS),Js=N.getParameter(N.UNPACK_SKIP_ROWS),Cn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Lt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jt);let Kr=A.isDataArrayTexture||A.isData3DTexture,be=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let oi=wt.get(A),jr=wt.get(G),Un=wt.get(oi.__renderTarget),qi=wt.get(jr.__renderTarget);xt.bindFramebuffer(N.READ_FRAMEBUFFER,Un.__webglFramebuffer),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<Pt;Yi++)Kr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(A).__webglTexture,W,Jt+Yi),A.isDepthTexture?(be&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(G).__webglTexture,W,_e+Yi),N.blitFramebuffer(Lt,Ht,gt,bt,Dt,re,gt,bt,N.DEPTH_BUFFER_BIT,N.NEAREST)):be?N.copyTexSubImage3D(Nt,W,Dt,re,_e+Yi,Lt,Ht,gt,bt):N.copyTexSubImage2D(Nt,W,Dt,re,_e+Yi,Lt,Ht,gt,bt);xt.bindFramebuffer(N.READ_FRAMEBUFFER,null),xt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else be?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Nt,W,Dt,re,_e,gt,bt,Pt,wn,le,Se.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,W,Dt,re,_e,gt,bt,Pt,wn,Se.data):N.texSubImage3D(Nt,W,Dt,re,_e,gt,bt,Pt,wn,le,Se):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,W,Dt,re,gt,bt,wn,le,Se.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,W,Dt,re,Se.width,Se.height,wn,Se.data):N.texSubImage2D(N.TEXTURE_2D,W,Dt,re,gt,bt,wn,le,Se);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ti),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Js),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Cn),W===0&&G.generateMipmaps&&N.generateMipmap(Nt),xt.unbindTexture()},this.copyTextureToTexture3D=function(A,G,$=null,J=null,W=0){return A.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,A=arguments[2],G=arguments[3],W=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,$,J,W)},this.initRenderTarget=function(A){wt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),xt.unbindTexture()},this.resetState=function(){C=0,x=0,w=null,xt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var il=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},sl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new F,vo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mo=class extends as{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ur,io=new F,fr=new F,dr=new F,pr=new dt,so=new dt,Qd=new Wt,Ra=new F,ro=new F,Ia=new F,pd=new dt,Pc=new dt,md=new dt,rl=class extends un{constructor(t=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sl(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new vo(n,3,0,!1)),ur.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=ur,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pa(Ra.set(-.5,-.5,0),dr,o,fr,s,r),Pa(ro.set(.5,-.5,0),dr,o,fr,s,r),Pa(Ia.set(.5,.5,0),dr,o,fr,s,r),pd.set(0,0),Pc.set(1,0),md.set(1,1);let a=t.ray.intersectTriangle(Ra,ro,Ia,!1,io);if(a===null&&(Pa(ro.set(-.5,.5,0),dr,o,fr,s,r),Pc.set(0,1),a=t.ray.intersectTriangle(Ra,Ia,ro,!1,io),a===null))return;let l=t.ray.origin.distanceTo(io);l<t.near||l>t.far||e.push({distance:l,point:io.clone(),uv:es.getInterpolation(io,Ra,ro,Ia,pd,Pc,md,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pa(i,t,e,n,s,r){pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(so.x=r*pr.x-s*pr.y,so.y=s*pr.x+r*pr.y):so.copy(pr),i.copy(t),i.x+=so.x,i.y+=so.y,i.applyMatrix4(Qd)}var gd=new F,xd=new oe,_d=new oe,sv=new F,yd=new Wt,La=new F,Lc=new Jn,vd=new Wt,Dc=new Za,ol=class extends ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_f,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(s),t.ray.intersectsSphere(Lc)!==!1&&(vd.copy(s).invert(),Dc.copy(t.ray).applyMatrix4(vd),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;xd.fromBufferAttribute(s.attributes.skinIndex,t),_d.fromBufferAttribute(s.attributes.skinWeight,t),gd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=_d.getComponent(r);if(o!==0){let a=xd.getComponent(r);yd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(sv.copy(gd).applyMatrix4(yd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},So=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},al=class extends hn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pn,h=Pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new Wt,rv=new Wt,ll=class i{constructor(t=[],e=[]){this.uuid=hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:rv;Md.multiplyMatrices(a,e[r]),Md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new al(e,t,t,Fn,$n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new So),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},bo=class extends se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new Wt,Sd=new Wt,Da=[],bd=new On,ov=new Wt,oo=new ye,ao=new Jn,Ir=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ov)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),bd.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),ao.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),t.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Sd.multiplyMatrices(n,mr),oo.matrixWorld=Sd,oo.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(s*this.count),s,this.count,fu,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pr=class extends hn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],o=[],a=new F,l=new Wt;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Je(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hh=class extends wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ua=new F,Uc=new xu,Nc=new xu,Fc=new xu,To=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ua.subVectors(s[0],s[1]).add(s[0]),c=Ua);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),p),M=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),Uc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,M,m),Nc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,M,m),Fc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,M,m)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Nc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Fc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Uc.calc(l),Nc.calc(l),Fc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function av(i,t){let e=1-i;return e*e*t}function lv(i,t){return 2*(1-i)*i*t}function cv(i,t){return i*i*t}function fo(i,t,e,n){return av(i,t)+lv(i,e)+cv(i,n)}function hv(i,t){let e=1-i;return e*e*e*t}function uv(i,t){let e=1-i;return 3*e*e*i*t}function fv(i,t){return 3*(1-i)*i*i*t}function dv(i,t){return i*i*i*t}function po(i,t,e,n,s){return hv(i,t)+uv(i,e)+fv(i,n)+dv(i,s)}var cl=class extends Bn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gh=class extends Bn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Bn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wh=class extends Bn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Bn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Bn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y),fo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wd(a,l.x,c.x,h.x,u.x),wd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:To,CubicBezierCurve:cl,CubicBezierCurve3:Gh,EllipseCurve:wo,LineCurve:hl,LineCurve3:Wh,QuadraticBezierCurve:ul,QuadraticBezierCurve3:fl,SplineCurve:dl}),Xh=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},ml=class extends Xh{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hl(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ul(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new cl(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new dl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new wo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gl=class i extends we{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,f=new dt,p=new F,_=new F,M=new F,m=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(_)}for(let b=0;b<=e;b++){let v=n+b*h*s,S=Math.sin(v),U=Math.cos(v);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*S,u.y=t[C].y,u.z=t[C].x*U,o.push(u.x,u.y,u.z),f.x=b/e,f.y=C/(t.length-1),a.push(f.x,f.y);let x=l[3*C+0]*S,w=l[3*C+1],y=l[3*C+0]*U;c.push(x,w,y)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let S=v+b*t.length,U=S,C=S+t.length,x=S+t.length+1,w=S+1;r.push(U,C,w),r.push(x,w,C)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var xl=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ds=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],_=0,M=[],m=n/2,d=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function b(){let S=new F,U=new F,C=0,x=(e-t)/n;for(let w=0;w<=r;w++){let y=[],g=w/r,E=g*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,D=I*l+a,H=Math.sin(D),P=Math.cos(D);U.x=E*H,U.y=-g*n+m,U.z=E*P,u.push(U.x,U.y,U.z),S.set(H,x,P).normalize(),f.push(S.x,S.y,S.z),p.push(I,1-g),y.push(_++)}M.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let g=M[y][w],E=M[y+1][w],L=M[y+1][w+1],I=M[y][w+1];(t>0||y!==0)&&(h.push(g,E,I),C+=3),(e>0||y!==r-1)&&(h.push(E,L,I),C+=3)}c.addGroup(d,C,0),d+=C}function v(S){let U=_,C=new dt,x=new F,w=0,y=S===!0?t:e,g=S===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*g,0),f.push(0,g,0),p.push(.5,.5),_++;let E=_;for(let L=0;L<=s;L++){let D=L/s*l+a,H=Math.cos(D),P=Math.sin(D);x.x=y*P,x.y=m*g,x.z=y*H,u.push(x.x,x.y,x.z),f.push(0,g,0),C.x=H*.5+.5,C.y=P*.5*g+.5,p.push(C.x,C.y),_++}for(let L=0;L<s;L++){let I=U+L,D=E+L;S===!0?h.push(D,D+1,I):h.push(D+1,D,I),w+=3}c.addGroup(d,w,S===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qh=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new F,S=new F,U=new F;for(let C=0;C<e.length;C+=3)p(e[C+0],v),p(e[C+1],S),p(e[C+2],U),l(v,S,U,b)}function l(b,v,S,U){let C=U+1,x=[];for(let w=0;w<=C;w++){x[w]=[];let y=b.clone().lerp(S,w/C),g=v.clone().lerp(S,w/C),E=C-w;for(let L=0;L<=E;L++)L===0&&w===C?x[w][L]=y:x[w][L]=y.clone().lerp(g,L/E)}for(let w=0;w<C;w++)for(let y=0;y<2*(C-w)-1;y++){let g=Math.floor(y/2);y%2===0?(f(x[w][g+1]),f(x[w+1][g]),f(x[w][g])):(f(x[w][g+1]),f(x[w+1][g+1]),f(x[w+1][g]))}}function c(b){let v=new F;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(b),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function h(){let b=new F;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let S=m(b)/2/Math.PI+.5,U=d(b)/Math.PI+.5;o.push(S,1-U)}_(),u()}function u(){for(let b=0;b<o.length;b+=6){let v=o[b+0],S=o[b+2],U=o[b+4],C=Math.max(v,S,U),x=Math.min(v,S,U);C>.9&&x<.1&&(v<.2&&(o[b+0]+=1),S<.2&&(o[b+2]+=1),U<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,v){let S=b*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function _(){let b=new F,v=new F,S=new F,U=new F,C=new dt,x=new dt,w=new dt;for(let y=0,g=0;y<r.length;y+=9,g+=6){b.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),S.set(r[y+6],r[y+7],r[y+8]),C.set(o[g+0],o[g+1]),x.set(o[g+2],o[g+3]),w.set(o[g+4],o[g+5]),U.copy(b).add(v).add(S).divideScalar(3);let E=m(U);M(C,g+0,b,E),M(x,g+2,v,E),M(w,g+4,S,E)}}function M(b,v,S,U){U<0&&b.x===1&&(o[v]=b.x-1),S.x===0&&S.z===0&&(o[v]=U/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Eo=class extends ml{constructor(t){super(t),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ml().fromJSON(s))}return this}},pv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(n&&(r=yv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let _=e;_<s;_+=e)u=i[_],f=i[_+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ao(r,o,e,a,l,p,0),o}};function tp(i,t,e,n,s){let r,o;if(s===Iv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Td(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Td(r,i[r],i[r+1],o);return o&&Cl(o,o.next)&&(Ro(o),o=o.next),o}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cl(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ao(i,t,e,n,s,r,o){if(!i)return;!o&&r&&wv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?gv(i,n,s,r):mv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xv(Us(i),t,e),Ao(i,t,e,n,s,r,2)):o===2&&_v(i,t,e,n,s,r):Ao(Us(i),t,e,n,s,r,1);break}}}function mv(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=p&&xr(s,a,r,l,o,c,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function gv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,_=h<u?h<f?h:f:u<f?u:f,M=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=Yh(p,_,t,e,n),b=Yh(M,m,t,e,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=d&&S&&S.z<=b;){if(v.x>=p&&v.x<=M&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&xr(a,h,l,u,c,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=p&&S.x<=M&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&xr(a,h,l,u,c,f,S.x,S.y)&&Re(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=M&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&xr(a,h,l,u,c,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=M&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&xr(a,h,l,u,c,f,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function xv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Cl(s,r)&&ep(s,n,n.next,r)&&Co(s,r)&&Co(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ro(n),Ro(n.next),n=i=r),n=n.next}while(n!==i);return Us(n)}function _v(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Av(o,a)){let l=np(o,a);o=Us(o,o.next),l=Us(l,l.next),Ao(o,t,e,n,s,r,0),Ao(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=tp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ev(c));for(s.sort(vv),r=0;r<s.length;r++)e=Mv(s[r],e);return e}function vv(i,t){return i.x-t.x}function Mv(i,t){let e=Sv(i,t);if(!e)return t;let n=np(e,i);return Us(n,n.next),Us(e,e.next)}function Sv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&xr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Co(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&bv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function bv(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function wv(i,t,e,n){let s=i;do s.z===0&&(s.z=Yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tv(s)}function Tv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ev(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Av(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cv(i,t)&&(Co(i,t)&&Co(t,i)&&Rv(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Cl(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cl(i,t){return i.x===t.x&&i.y===t.y}function ep(i,t,e,n){let s=Fa(Re(i,t,e)),r=Fa(Re(i,t,n)),o=Fa(Re(e,n,i)),a=Fa(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&Na(i,e,t)||r===0&&Na(i,n,t)||o===0&&Na(e,i,n)||a===0&&Na(e,t,n))}function Na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fa(i){return i>0?1:i<0?-1:0}function Cv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ep(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Co(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Rv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function np(i,t){let e=new Zh(i.i,i.x,i.y),n=new Zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Td(i,t,e,n){let s=new Zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Iv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mo=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ed(t),Ad(n,t);let o=t.length;e.forEach(Ed);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ad(n,e[l]);let a=pv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _l=class i extends we{constructor(t=new Eo([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Pv,v,S=!1,U,C,x,w;d&&(v=d.getSpacedPoints(h),S=!0,f=!1,U=d.computeFrenetFrames(h,!1),C=new F,x=new F,w=new F),f||(m=0,p=0,_=0,M=0);let y=a.extractPoints(c),g=y.shape,E=y.holes;if(!mo.isClockWise(g)){g=g.reverse();for(let st=0,at=E.length;st<at;st++){let N=E[st];mo.isClockWise(N)&&(E[st]=N.reverse())}}let I=mo.triangulateShape(g,E),D=g;for(let st=0,at=E.length;st<at;st++){let N=E[st];g=g.concat(N)}function H(st,at,N){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(at,N)}let P=g.length,V=I.length;function z(st,at,N){let It,ht,Et,xt=st.x-at.x,Ot=st.y-at.y,wt=N.x-st.x,R=N.y-st.y,T=xt*xt+Ot*Ot,q=xt*R-Ot*wt;if(Math.abs(q)>Number.EPSILON){let nt=Math.sqrt(T),ot=Math.sqrt(wt*wt+R*R),it=at.x-Ot/nt,Rt=at.y+xt/nt,_t=N.x-R/ot,Mt=N.y+wt/ot,te=((_t-it)*R-(Mt-Rt)*wt)/(xt*R-Ot*wt);It=it+xt*te-st.x,ht=Rt+Ot*te-st.y;let ft=It*It+ht*ht;if(ft<=2)return new dt(It,ht);Et=Math.sqrt(ft/2)}else{let nt=!1;xt>Number.EPSILON?wt>Number.EPSILON&&(nt=!0):xt<-Number.EPSILON?wt<-Number.EPSILON&&(nt=!0):Math.sign(Ot)===Math.sign(R)&&(nt=!0),nt?(It=-Ot,ht=xt,Et=Math.sqrt(T)):(It=xt,ht=Ot,Et=Math.sqrt(T/2))}return new dt(It/Et,ht/Et)}let K=[];for(let st=0,at=D.length,N=at-1,It=st+1;st<at;st++,N++,It++)N===at&&(N=0),It===at&&(It=0),K[st]=z(D[st],D[N],D[It]);let O=[],B,Z=K.concat();for(let st=0,at=E.length;st<at;st++){let N=E[st];B=[];for(let It=0,ht=N.length,Et=ht-1,xt=It+1;It<ht;It++,Et++,xt++)Et===ht&&(Et=0),xt===ht&&(xt=0),B[It]=z(N[It],N[Et],N[xt]);O.push(B),Z=Z.concat(B)}for(let st=0;st<m;st++){let at=st/m,N=p*Math.cos(at*Math.PI/2),It=_*Math.sin(at*Math.PI/2)+M;for(let ht=0,Et=D.length;ht<Et;ht++){let xt=H(D[ht],K[ht],It);j(xt.x,xt.y,-N)}for(let ht=0,Et=E.length;ht<Et;ht++){let xt=E[ht];B=O[ht];for(let Ot=0,wt=xt.length;Ot<wt;Ot++){let R=H(xt[Ot],B[Ot],It);j(R.x,R.y,-N)}}}let X=_+M;for(let st=0;st<P;st++){let at=f?H(g[st],Z[st],X):g[st];S?(x.copy(U.normals[0]).multiplyScalar(at.x),C.copy(U.binormals[0]).multiplyScalar(at.y),w.copy(v[0]).add(x).add(C),j(w.x,w.y,w.z)):j(at.x,at.y,0)}for(let st=1;st<=h;st++)for(let at=0;at<P;at++){let N=f?H(g[at],Z[at],X):g[at];S?(x.copy(U.normals[st]).multiplyScalar(N.x),C.copy(U.binormals[st]).multiplyScalar(N.y),w.copy(v[st]).add(x).add(C),j(w.x,w.y,w.z)):j(N.x,N.y,u/h*st)}for(let st=m-1;st>=0;st--){let at=st/m,N=p*Math.cos(at*Math.PI/2),It=_*Math.sin(at*Math.PI/2)+M;for(let ht=0,Et=D.length;ht<Et;ht++){let xt=H(D[ht],K[ht],It);j(xt.x,xt.y,u+N)}for(let ht=0,Et=E.length;ht<Et;ht++){let xt=E[ht];B=O[ht];for(let Ot=0,wt=xt.length;Ot<wt;Ot++){let R=H(xt[Ot],B[Ot],It);S?j(R.x,R.y+v[h-1].y,v[h-1].x+N):j(R.x,R.y,u+N)}}}Y(),tt();function Y(){let st=s.length/3;if(f){let at=0,N=P*at;for(let It=0;It<V;It++){let ht=I[It];mt(ht[2]+N,ht[1]+N,ht[0]+N)}at=h+m*2,N=P*at;for(let It=0;It<V;It++){let ht=I[It];mt(ht[0]+N,ht[1]+N,ht[2]+N)}}else{for(let at=0;at<V;at++){let N=I[at];mt(N[2],N[1],N[0])}for(let at=0;at<V;at++){let N=I[at];mt(N[0]+P*h,N[1]+P*h,N[2]+P*h)}}n.addGroup(st,s.length/3-st,0)}function tt(){let st=s.length/3,at=0;et(D,at),at+=D.length;for(let N=0,It=E.length;N<It;N++){let ht=E[N];et(ht,at),at+=ht.length}n.addGroup(st,s.length/3-st,1)}function et(st,at){let N=st.length;for(;--N>=0;){let It=N,ht=N-1;ht<0&&(ht=st.length-1);for(let Et=0,xt=h+m*2;Et<xt;Et++){let Ot=P*Et,wt=P*(Et+1),R=at+It+Ot,T=at+ht+Ot,q=at+ht+wt,nt=at+It+wt;Ft(R,T,q,nt)}}}function j(st,at,N){l.push(st),l.push(at),l.push(N)}function mt(st,at,N){Ut(st),Ut(at),Ut(N);let It=s.length/3,ht=b.generateTopUV(n,s,It-3,It-2,It-1);Xt(ht[0]),Xt(ht[1]),Xt(ht[2])}function Ft(st,at,N,It){Ut(st),Ut(at),Ut(It),Ut(at),Ut(N),Ut(It);let ht=s.length/3,Et=b.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);Xt(Et[0]),Xt(Et[1]),Xt(Et[3]),Xt(Et[1]),Xt(Et[2]),Xt(Et[3])}function Ut(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Xt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,t.options)}},Pv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],_=t[s*3+2],M=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-u),new dt(f,1-_),new dt(M,1-d)]:[new dt(a,1-l),new dt(h,1-u),new dt(p,1-_),new dt(m,1-d)]}};function Lv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Io=class i extends qh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ns=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,p=[],_=[],M=[],m=[];for(let d=0;d<=n;d++){let b=[],v=d/n,S=0;d===0&&o===0?S=.5/e:d===n&&l===Math.PI&&(S=-.5/e);for(let U=0;U<=e;U++){let C=U/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+v*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),m.push(C+S,1-v),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let v=h[d][b+1],S=h[d][b],U=h[d+1][b],C=h[d+1][b+1];(d!==0||o>0)&&p.push(v,S,C),(d!==n-1||l<Math.PI)&&p.push(S,U,C)}this.setIndex(p),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(M,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Po=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let M=_/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let M=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,b=(s+1)*p+_;o.push(M,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var yl=class i extends we{constructor(t=new fl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new dt,h=new F,u=[],f=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function M(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),d()}function m(v){h=t.getPointAt(v/e,h);let S=o.normals[v],U=o.binormals[v];for(let C=0;C<=s;C++){let x=C/s*Math.PI*2,w=Math.sin(x),y=-Math.cos(x);l.x=y*S.x+w*U.x,l.y=y*S.y+w*U.y,l.z=y*S.z+w*U.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let S=1;S<=s;S++){let U=(s+1)*(v-1)+(S-1),C=(s+1)*v+(S-1),x=(s+1)*v+S,w=(s+1)*(v-1)+S;_.push(U,C,w),_.push(C,x,w)}}function b(){for(let v=0;v<=e;v++)for(let S=0;S<=s;S++)c.x=v/e,c.y=S/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var je=class extends as{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$h=class extends Lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vf:r=t,a=2*e-n;break;case Mf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vf:o=t,l=2*n-e;break;case Mf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),M=_*_,m=M*_,d=-f*m+2*f*M-f*_,b=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*_+1,v=(-1-p)*m+(1.5+p)*M+.5*_,S=p*m-p*M;for(let U=0;U!==a;++U)r[U]=d*o[h+U]+b*o[c+U]+v*o[l+U]+S*o[u+U];return r}},Jh=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Kh=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oa(e,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oa(t.times,Array),values:Oa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $h(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ga:e=this.InterpolantFactoryMethodDiscrete;break;case bh:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let _=0;_!==n;++_){let M=e[u+_];if(M!==e[f+_]||M!==e[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=bh;var Fs=class extends Kn{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Ga;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var jh=class extends Kn{};jh.prototype.ValueTypeName="color";var Qh=class extends Kn{};Qh.prototype.ValueTypeName="number";var tu=class extends Lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},vl=class extends Kn{InterpolantFactoryMethodLinear(t){return new tu(this.times,this.values,this.getValueSize(),t)}};vl.prototype.ValueTypeName="quaternion";vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Kn{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ga;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends Kn{};eu.prototype.ValueTypeName="vector";var nu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},Uv=new nu,iu=class{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};iu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ml=class extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Oc=new Wt,Cd=new F,Rd=new F,Sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rd),e.updateMatrixWorld(),Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Id=new Wt,lo=new F,zc=new F,su=class extends Sl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(t.matrixWorld),n.position.copy(lo),zc.copy(n.position),zc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zc),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),Id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id)}},bl=class extends Ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ru=class extends Sl{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wl=class extends Ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new ru}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _u="\\[\\]\\.:\\/",Nv=new RegExp("["+_u+"]","g"),yu="[^"+_u+"]",Fv="[^"+_u.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",yu),zv=/(WCOD+)?/.source.replace("WCOD",Fv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Vv=new RegExp("^"+Ov+zv+Bv+kv+"$"),Hv=["material","materials","bones","map"],ou=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nv,"")}static parseTrackName(t){let e=Vv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=ou;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function vu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new we,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let _=0;_<p.count;++_)u.push(p.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ip(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let M=0;M<o[h].length;++M)p.push(o[h][M][f]);let _=ip(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function ip(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new se(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let _=0;_<e;_++){let M=h.getComponent(f,_);a.setComponent(f+u,_,M)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:ls}=Math,Gv=i=>{let t=new Eo;return i.forEach(([e,n],s)=>s?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t},Wv=i=>new Gt(i),pi=(i,t)=>{i=i.index?i.toNonIndexed():i;for(let r of Object.keys(i.attributes))["position","normal"].includes(r)||i.deleteAttribute(r);let e=i.attributes.position.count,n=new Float32Array(e*3),s=Wv(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new se(n,3)),i},En=(i,t,e,n=.006)=>{let s=new _l(Gv(i),{depth:t-n*2,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:4});return s.translate(0,0,-(t-n*2)/2),s.rotateY(-ls/2),pi(s,e)},Qe=(i,t,e,n,s,r=0,o=i,a=14)=>{let l=new Ds(o,i,t,a);return l.rotateX(ls/2),l.translate(r,n,e+t/2),pi(l,s)},Ge=(i,t,e,n,s,r,o)=>{let a=new Ls(i,t,e);return a.translate(n,s,r),pi(a,o)},Uo=(i,t,e,n,s,r,o)=>{let a=new Po(i,t,6,14);return o==="x"&&a.rotateY(ls/2),a.translate(e,n,s),pi(a,r)},Ln="#3b4047",yn="#1c1f23",Mu="#6d3f22",Oi="#7b838b",sp,zs=(i,t=[])=>{let e=new Tn;return sp||=[new je({vertexColors:!0,metalness:.82,roughness:.34}),new je({vertexColors:!0,metalness:0,roughness:.55})],[i,t].forEach((n,s)=>{if(n.length){let r=new ye(vu(n),sp[s]);r.castShadow=!0,e.add(r)}}),e};function Rl(i){let t,e;return i==="rev"?(t=zs([En([[-.05,.035],[.04,.03],[.05,.045],[.13,.045],[.135,.125],[-.02,.125],[-.045,.095]],.036,Ln),Qe(.017,.2,.12,.108,Ln),En([[.13,.066],[.3,.07],[.3,.086],[.13,.086]],.022,Ln),Qe(.036,.085,.035,.082,Oi,0,.036,12),...[0,1,2,3,4,5].map(n=>Qe(.009,.087,.034,.082+Math.sin(n*ls/3)*.03,yn,Math.cos(n*ls/3)*.03,.009,8)),En([[-.052,.1],[-.075,.135],[-.055,.142],[-.028,.118]],.014,Oi),Ge(.007,.02,.03,0,.134,.295,yn),Uo(.027,.005,0,.018,.055,Ln,"x"),Qe(.01,.012,.318,.108,"#050505")],[En([[-.055,.045],[.022,.04],[0,-.03],[-.022,-.105],[-.095,-.1],[-.075,-.03]],.044,Mu,.012)]),e=[0,.108,.34]):i==="smg"?(t=zs([En([[-.12,.03],[.22,.03],[.24,.055],[.24,.11],[-.12,.115]],.046,Ln),Qe(.013,.15,.23,.083,yn),Qe(.021,.07,.3,.083,Ln),En([[.06,.03],[.105,.03],[.125,-.15],[.085,-.16]],.03,yn),En([[-.12,.09],[-.3,.085],[-.3,-.02],[-.275,-.02],[-.27,.065],[-.12,.068]],.022,yn),Ge(.012,.035,.012,0,.13,.2,yn),Ge(.02,.025,.02,0,.128,-.07,yn),Uo(.025,.005,0,.012,.035,Ln,"x"),...[0,1,2,3].map(n=>Ge(.05,.012,.014,0,.083,.13+n*.026,yn))],[En([[-.045,.035],[.018,.035],[0,-.1],[-.055,-.095]],.038,"#24282b",.01)]),e=[0,.083,.38]):i==="shot"?(t=zs([Qe(.017,.5,.06,.1,Ln,-.0175),Qe(.017,.5,.06,.1,Ln,.0175),En([[-.09,.045],[.08,.05],[.1,.085],[.08,.122],[-.05,.12],[-.1,.085]],.044,Oi),Qe(.011,.004,.557,.1,"#050505",-.0175),Qe(.011,.004,.557,.1,"#050505",.0175),Uo(.026,.005,0,.028,0,Ln,"x"),Ge(.008,.012,.012,0,.124,.54,"#c8a24a")],[En([[-.08,.115],[-.09,.05],[-.16,.02],[-.36,-.055],[-.375,.045],[-.2,.08]],.04,Mu,.012),En([[.09,.058],[.32,.066],[.32,.092],[.09,.092]],.046,Mu,.01)]),e=[0,.1,.57]):i==="snip"?(t=zs([Qe(.013,.52,.1,.095,Ln),Qe(.021,.06,.6,.095,yn),En([[-.1,.06],[.14,.06],[.14,.118],[-.1,.118]],.038,Ln),Qe(.021,.2,-.05,.165,yn),Qe(.031,.055,.14,.165,yn,0,.031),Qe(.027,.045,-.09,.165,yn),Ge(.014,.035,.02,0,.135,0,yn),Ge(.014,.035,.02,0,.135,.1,yn),Qe(.024,.003,.195,.165,"#35607a"),En([[0,.06],[.055,.06],[.05,-.015],[.005,-.012]],.026,yn),Ge(.05,.01,.01,-.035,.105,-.04,Oi),Uo(.024,.005,0,.038,-.045,Ln,"x")],[En([[.3,.055],[.3,.088],[-.1,.1],[-.2,.09],[-.4,.1],[-.41,-.035],[-.3,-.02],[-.17,.035],[-.125,-.06],[-.075,-.055],[-.06,.045]],.042,"#4c5337",.01)]),e=[0,.095,.67]):(t=zs([Qe(.015,.05,0,0,Oi),Ge(.012,.012,.075,.022,0,.02,Oi),Uo(.02,.003,0,.036,.04,Oi)].map(n=>n.rotateX(-ls/2)),[pi(new Ns(.058,14,10).scale(1,1.18,1).translate(0,-.045,0),"#46552f"),...[-.09,-.045,0].map(n=>pi(new Po(n===-.045?.058:.046,.005,5,16).rotateX(ls/2).translate(0,n,0),"#364224"))]),e=[0,0,0]),t.tip=new F(...e),t.scale.setScalar(1.18),t}function rp(){let i=o=>new gl(o.map(a=>new dt(...a)),40),t=zs([],[pi(i([[0,.118],[.045,.116],[.074,.1],[.082,.03],[.086,.006]]),"#17181b"),pi(i([[.086,.03],[.0875,.03],[.0885,.008],[.086,.008]]),"#8e2b2f"),pi(i([[.082,.01],[.105,.003],[.142,.008],[.15,.018],[.143,.012],[.104,-.004],[.08,0]]),"#17181b")]),e=t.children[0];e.material=e.material.clone(),e.material.side=cn,e.position.set(0,.078,.03),e.rotation.set(-.1,0,.1);let n=[1,-1].map(o=>{let a=new Ds(.031,.031,.01,24);return a.rotateZ(ls/2),a.rotateY(o*-.22),a.translate(o*.086,.044,.052),pi(a,"#0b0c0e")}),s=[Ge(.166,.009,.009,0,.064,.082,"#0b0c0e"),...[1,-1].map(o=>Ge(.007,.008,.075,o*.085,.058,.018,"#0b0c0e"))],r=new ye(vu([...n,...s]),new je({vertexColors:!0,roughness:.12,metalness:.2}));return t.add(r),t}function op(){let n="#4f5a3c",s="#39422b";return zs([...[-1,1].map(o=>Ge(.05,.1,.04,o*.3,.44639999999999996,.42000000000000004,Oi)),...[-1,1].map(o=>Ge(.03,.05,.3,o*.595,.396,0,Oi))],[Ge(1.15,.5184,.8,0,.2592,0,n),Ge(1.2,.17279999999999998,.8500000000000001,0,.612,0,s),...[-1,1].map(o=>Ge(.09,.5327999999999999,.8300000000000001,o*.42,.26639999999999997,0,s)),Ge(.52,.17,.012,0,.2592,.41200000000000003,"#f2c23e"),...[-1,0,1].map(o=>Ge(.045,.1,.014,o*.11,.2592,.41800000000000004,"#2b2f22"))])}var Ie=[{id:"seed",name:"حب",n:3,gap:.7},{id:"rev",name:"مسدس",mag:6,spare:1/0,dmg:38,head:2.7,gap:.33,load:1.5,spread:.007,kick:.03,range:90},{id:"smg",name:"رشاش",mag:24,spare:48,dmg:11,head:1.8,gap:.085,load:1.8,spread:.024,kick:.01,range:60,auto:1},{id:"shot",name:"شوزن",mag:2,spare:10,dmg:13,head:1.4,gap:.42,load:1.6,spread:.062,kick:.06,range:26,pel:8},{id:"snip",name:"قناصة",mag:3,spare:6,dmg:100,head:3,gap:1.15,load:2.2,spread:.045,kick:.055,range:160,zoom:1},{id:"nade",name:"قنبلة",n:2,gap:.9}],No=()=>Ie.map(i=>({n:i.mag||i.n,spare:i.spare||0})),Il=i=>{Ie.forEach((t,e)=>{i[e].n=t.mag||t.n,i[e].spare=t.spare||0})},Pl=i=>!!Ie[i]?.mag,ap=1.7,Su=6.2;var{sin:Dn,cos:Ll,PI:cs,max:Fr,min:Fo,abs:aM,exp:Xv,sqrt:lM,atan2:Ul,acos:qv}=Math,Bs=(i,t,e)=>Fr(t,Fo(e,i)),Ue=(i,t,e)=>i+(t-i)*e,bu=(i,t,e)=>(e=Bs((e-i)/(t-i),0,1),e*e*(3-2*e)),Oo,up,Dl,Tu,Yv={"<f4":Float32Array,"|i1":Int8Array,"<u2":Uint16Array,"|u1":Uint8Array};function lp(i){let t=new Uint32Array(i,0,1)[0],e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=o=>{let[a,l,c]=e.a[o];return new Yv[c](i,n+a,l)},r=new we;return r.setAttribute("position",new se(s("p"),3)),r.setAttribute("normal",new se(s("n"),3,!0)),r.setAttribute("uv",new se(s("uv"),2,!0)),r.setAttribute("skinIndex",new se(s("j"),4)),r.setAttribute("skinWeight",new se(s("w"),4,!0)),r.setAttribute("iri",new se(s("r"),1,!0)),r.setIndex(new se(s("i"),1)),r.boundingSphere=new Jn(new F(0,.5,0),1.6),[r,e.bones]}function fp(i,t,e){[Oo,Dl]=lp(t),up=e?lp(e)[0]:Oo,Tu=[0,1,2,3].map(n=>{let s=new je({map:i["bird"+n],normalMap:i.birdn,roughness:.72,metalness:0});return s.normalScale.set(.55,.55),s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float iri; varying float vIri;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vIri = iri;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vIri;`).replace("#include <opaque_fragment>",`float fz = 1. - abs(dot(normal, normalize(vViewPosition))); vec3 sh = mix(vec3(.05,.40,.31), vec3(.44,.16,.42), smoothstep(.12,.62,fz)); outgoingLight = mix(outgoingLight, outgoingLight * .72 + sh * (.03 + .34 * dot(reflectedLight.directDiffuse, vec3(.6))), vIri * .75);
#include <opaque_fragment>`)},s})}var Nr=Math.hypot(.125,.035),wu=Math.hypot(.2,.035),Zv=Ul(-.035,.125),$v=Ul(.035,.2),cp=.46,Jv={},hp=(i,t)=>{let e=Jv[i]||=t(),n=e.clone();return n.tip=e.tip,n};function dp(i=0){let t={},e=[];for(let l of Dl){let c=new So;c.name=l.n;let h=l.p<0?[0,0,0]:Dl[l.p].at;c.position.set(l.at[0]-h[0],l.at[1]-h[1],l.at[2]-h[2]),l.p>=0&&e[l.p].add(c),e.push(c),t[l.n]=c}let n=e.map(l=>l.position.clone()),s=new ll(e,Dl.map(l=>new Wt().makeTranslation(-l.at[0],-l.at[1],-l.at[2]))),r=new ol(Oo,Tu[i]);r.add(t.root),r.bind(s,new Wt),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!0,r.boundingSphere=Oo.boundingSphere,r.rotation.order="YXZ";let o={ph:Math.random()*6,walk:0,peck:0,pk:0,air:0,open:0,flap:Math.random()*6,pitch:0,bank:0,ly:0,lp:0,arm:0,dead:0,puff:0,sp:0,py:0,fold:1,crouch:0,glide:0,coo:0},a={mesh:r,bone:t,e:o,coat:i,far(l){let c=l?up:Oo;r.geometry!==c&&(r.geometry=c)},setCoat(l){a.coat=l,r.material=Tu[l]},wear(l,c){if(l&&!a.hat&&(a.hat=hp("hat",rp),t.head.add(a.hat),a.hold=new Tn,r.add(a.hold)),!!a.hat&&(a.hat.visible!==l&&(a.hat.visible=l,l&&(o.pop=1)),c!==a.w&&(a.gun&&(a.gun.visible=!1),a.w=c,a.gun=null,c&&c!==0))){let h="g"+c;a[h]||=(()=>{let u=hp(c,()=>Rl(Ie[c].id));return a.hold.add(u),u})(),a.gun=a[h],a.gun.visible=!0}},snap(){o.walk=o.peck=o.air=o.open=o.dead=o.pitch=o.bank=0},pose(l,c){let h=j=>1-Xv(-c*j),u=o;c=Fo(c,.1),u.sp+=(l.sp-u.sp)*h(12),u.air+=((l.air?1:0)-u.air)*h(11),u.walk+=((!l.air&&l.sp>.12?1:0)-u.walk)*h(14),u.peck+=((l.peck||0)-u.peck)*h(l.peck>u.peck?17:12),u.arm+=((l.aim?1:0)-u.arm)*h(13),u.dead+=((l.dead?1:0)-u.dead)*h(9),u.coo+=((l.coo?1:0)-u.coo)*h(6),u.puff+=((l.puff||0)-u.puff)*h(4),u.ly+=((l.ly||0)-u.ly)*h(16),u.lp+=((l.lp||0)-u.lp)*h(16);let f=u.ly;u.ph+=l.sp*c/cp*2*cs;let p=u.walk*(1-u.air)*(1-u.dead),_=bu(2.6,5,u.sp),M=cp*.5*Ue(.62,.86,_)*Fo(1,.35+u.sp/1.4);for(let j=0;j<e.length;j++)e[j].position.copy(n[j]);let m=l.air?Bs((l.vy+3)/5,0,1):0,d=l.air?Bs(l.sp/9,0,1):0;u.glide+=((l.air&&l.vy<-1.4&&l.sp>3.5?1:0)-u.glide)*h(5);let b=1-u.glide;u.flap+=c*Ue(26,38,m)*(.15+.85*b);let v=Dn(u.flap),S=Dn(u.flap-1.05),U=Ue(.95,1.15,m)*b,C=Fr(u.air,0)>.12||l.dead&&u.dead<.8?1:0;u.open+=(C-u.open)*h(C?26:16);let x=Fr(u.open,u.dead*.75),w=x>.5?.001:1;for(let[j,mt]of[["L",1],["R",-1]]){let Ft=j==="R"&&u.arm>.04&&u.air<.5&&!l.dead;t["fold"+j].scale.setScalar(Ft?.001:w);let Ut=t["arm"+j],Xt=t["hand"+j],st=Ft?Ue(.3,.62,u.arm):x>.5?Ue(.35,1,bu(.5,1,x)):.001;if(Ut.scale.setScalar(st),Ut.rotation.order="YZX",Ft)Ut.rotation.set(-1.25*u.arm,-mt*1.28*u.arm,mt*-.42),Xt.rotation.set(0,mt*.5,mt*-.35),Xt.scale.set(.72,1,.55);else{Xt.scale.setScalar(1);let at=u.dead;Ut.rotation.set(Ue(-.12-.35*Ll(u.flap)*U*(1-at),0,at),mt*Ue(Ue(.12,-.1,d),.35,at),mt*Ue(.1+v*U+u.glide*.16,-.12,at)),Xt.rotation.set(0,mt*Ue((.28-.28*Ll(u.flap))*-b*.9+u.glide*-.1,-.3,at),mt*Ue((S*.62-.12)*U-u.glide*.06,-.15,at))}}let y=Dn(u.ph*2)*.012*p,g=u.peck,E=Ue(-.62,.02,d)+(l.air?Bs(-l.vy*.035,-.12,.3):0)*d;u.pitch+=((l.air?E:0)-u.pitch)*h(8),u.bank+=((l.air?Bs(-(l.turn||0)*.22,-.6,.6):Bs(-(l.turn||0)*.02,-.06,.06))-u.bank)*h(6);let L=1.02,I=u.peck,D=u.pitch+I*L+_*p*.1+u.arm*(1-I)*-.16*(1-u.air)+u.coo*.1,H=Dn(u.ph)*.055*p*(1-_*.5);t.body.rotation.order="YXZ",t.body.rotation.set(D,H*.5-f*0,u.bank+Dn(u.ph)*.045*p),t.body.position.y+=y-.026*p-.012*I-u.arm*0,t.body.position.x+=Dn(u.ph)*.016*p;let P=1+u.puff*.05+u.coo*.045*(.5+.5*Dn(u.flap*.35));t.body.scale.set(P,1+(P-1)*.5,1);let V=(u.ph/cs%1+1)%1,z=V<.62?1-V/.62*2:-1+2*bu(.62,1,V),K=z*.3*p*(1-_*.35)*(1-I),O=u.arm*(1-I)*.06,B=l.pp===void 0?0:l.pp,Z=I*(1-.16*B),X=u.air*Ue(.35,.95,d),Y=-u.pitch-u.arm*0,tt=u.lp*(1-I);t.neck.rotation.order=t.neck2.rotation.order=t.head.rotation.order="YXZ",t.neck.rotation.set(K*.9+Z*.92+X*.85+O+u.dead*.95,f*.3,0),t.neck2.rotation.set(K*.5+Z*.55-X*.1-tt*.25+u.dead*.55,f*.32,0),t.head.rotation.set(-K*1.4+Z*.02-X*.75+Y*(1-X*.4)*(1-I)-tt*.75-_*p*.1*(1-I)+u.arm*.1-u.coo*-.35,f*.38,(l.tilt||0)*(1-I)*.5),u.coo>.02?t.neck.scale.setScalar(1+u.coo*.16*(.6+.4*Dn(u.flap*.35))):t.neck.scale.setScalar(1),t.tail.rotation.set(-u.air*Ue(.35,-.05,d)-I*.3+y*2+u.coo*.4,0,0);let et=1+u.air*Ue(1.25,.35,d)+u.dead*.4+u.coo*.5;t.tail.scale.set(et,1,1);for(let[j,mt]of[["L",0],["R",cs]]){let Ft=((u.ph+mt)/(2*cs)%1+1)%1,Ut,Xt=0,st=0;if(Ft<.58)Ut=Ue(M,-M,Ft/.58);else{let Q=(Ft-.58)/.42;Ut=Ue(-M,M,Q*Q*(3-2*Q)),Xt=Dn(cs*Q)*Ue(.075,.13,_),st=Dn(cs*Fo(1,Q*1.25))*.75}Ut*=p,Xt*=p,st*=p;let at=Fr(u.air,u.dead*.8),N=t["leg"+j],It=t["shin"+j],ht=t["foot"+j],Et=t.body.position.y,xt=t.body.position.z,Ot=n[12].y,wt=n[12].z,R=Ll(D),T=Dn(D),q=Et+Ot*R-wt*T,nt=xt+Ot*T+wt*R,ot=.035+Xt,it=-.02+Ut,Rt=ot-q,_t=it-nt,Mt=Fo(Math.hypot(Rt,_t),(Nr+wu)*.999),te=Ul(_t,-Rt),ft=qv(Bs((Nr*Nr+Mt*Mt-wu*wu)/(2*Nr*Mt),-1,1)),At=te-ft,zt=-Ll(At)*Nr,Vt=Dn(At)*Nr,Ct=Math.hypot(Rt,_t)||1,ne=Rt/Ct*Mt,qt=_t/Ct*Mt,fe=Ul(qt-Vt,-(ne-zt)),k=-(At-Zv),yt=-(fe-$v);k=Ue(k,D+.75,at),yt=Ue(yt,D+1.55,at),N.rotation.x=k-D,It.rotation.x=yt-k,ht.rotation.x=Ue(-yt+st,.9,at)}if(a.hat){u.pop=Fr(0,(u.pop||0)-c*5),a.hat.scale.setScalar(1+Dn((1-u.pop)*cs)*.35),u.kick=Fr(0,(u.kick||0)-c*7);let j=u.kick*u.kick;a.hold.visible=u.arm>.35,a.hold.position.set(-.255-.02*u.air,t.body.position.y+.06+(1-u.arm)*-.25+y,.235+(1-u.arm)*-.12-j*.07),a.hold.rotation.set(-(l.lp||0)-j*.42+(u.load||0)*.7,0,(u.load||0)*.5)}if(r.rotation.z=0,u.dead>.001){let j=u.dead;t.root.rotation.z=j*cs*.97,t.root.position.y=j*.655}else t.root.rotation.z=0,t.root.position.y=0}};return a}var fn={x:42,z:30,solids:[["b",-43.1,0,-31.1,43.1,2.84,-30],["b",-43.1,0,30,43.1,2.84,31.1],["b",-43.1,0,-30,-42,2.84,30],["b",42,0,-30,43.1,2.84,30],["b",-43.7,0,-31.7,-41.1,4.2,-29.1],["b",-43.95,4.2,-31.95,-40.85,4.6,-28.85],["b",-43.7,0,29.1,-41.1,4.2,31.7],["b",-43.95,4.2,28.85,-40.85,4.6,31.95],["b",41.1,0,-31.7,43.7,4.2,-29.1],["b",40.85,4.2,-31.95,43.95,4.6,-28.85],["b",41.1,0,29.1,43.7,4.2,31.7],["b",40.85,4.2,28.85,43.95,4.6,31.95],["b",-36.5,0,-23.5,-21.5,9,-10.5],["b",-37.2,9,-24.2,-20.8,9.7,-9.8],["b",-21.5,0,-17.8,-19.7,.28,-13.2],["b",-21.6,7.5,-18.1,-19.4,7.8,-12.9],["b",-25.9,3.4,-10.65,-23.3,5.3,-9.35],["b",31.3,0,11.1,35.1,1.1,15.3],["c",33.2,1.26,13.2,2.3,6.16],["b",31.3,0,16.5,35.1,1.1,20.7],["c",33.2,1.26,18.6,2.3,6.16],["c",-32.6,9.76,-19,2,13.86],["b",-2.7,0,-7.8,5.7,4.25,-3.2],["b",-11.6,0,-25.65,-7.4,3.45,-23.35],["b",-5.5,0,-25.65,-1.3,3.45,-23.35],["b",.6,0,-25.65,4.8,3.45,-23.35],["b",-38.2,0,6.8,-35.8,3.45,11.2],["b",5.6,0,-6.45,13.2,2.6,-4.55],["b",-21.1,0,1.9,-18.9,3.2,4.1],["b",13.9,0,3.9,16.1,3.2,6.1],["b",22.9,0,-2.1,25.1,3.2,.1],["b",-8.1,0,-15.1,-5.9,3.2,-12.9],["c",-33,0,21,.7,2.1],["c",9,0,-14,.7,2.6],["c",36,0,-23,.7,2.2],["c",19,0,15,.7,2.3],["c",-14,0,25,.7,2],["c",-15.5,0,-7,.24,2.8],["c",26.5,0,7,.24,2.8],["c",12.5,0,23,.24,2.8],["c",-3,0,6,.24,2.8],["b",36.3,0,2.3,39.7,6.2,5.7],["b",35.95,6.2,1.95,40.05,6.65,6.05],["c",24,0,-20,4.6,.95],["c",24,.95,-20,4.15,8.8],["c",24,8.8,-20,3.8,11.8],["c",24,11.8,-20,2.2,13],["c",24,13,-20,.8,15.6],["b",-14.248,0,8.252,-11.752,2.64,10.748],["b",-11.284,0,9.116,-9.116,2.04,11.284],["b",-13.789,2.64,8.411,-11.811,4.38,10.389],["b",11.848,0,-20.152,14.152,2.44,-17.848],["b",-39.848,0,-5.248,-37.352,2.64,-2.752],["b",-39.455,0,-2.255,-37.345,2.04,-.145],["b",28.777,0,-7.723,31.223,2.24,-5.277],["b",-4.4,0,20.3,.4,1.86,24.7],["c",5.2,0,13.2,.56,1.12],["c",6.4,0,14,.56,1.12],["c",-24,0,26,.56,1.12],["c",-28,0,17,.22,7.2],["c",-11,0,17,.22,7.2],["b",-9.1,0,25.4,-6.9,3.6,27.6],["b",7.065,0,26.065,8.935,3.06,27.935],["b",35.29,0,-11.21,37.71,3.96,-8.79],["b",-25.99,9.76,-14.99,-24.01,13,-13.01],["b",11.2,0,-15.4,18.8,1.34,-10.6],["b",18.8,0,27.15,29.2,.85,28.85],["b",18.875,.85,28.075,21.325,2.2,28.825],["b",21.475,.85,28.075,23.925,2.2,28.825],["b",24.075,.85,28.075,26.525,2.2,28.825],["b",26.675,.85,28.075,29.125,2.2,28.825],["b",16.75,0,21.4,18.45,.85,27],["b",16.775,.85,21.475,17.525,2.2,24.125],["b",16.775,.85,24.275,17.525,2.2,26.925],["c",23.7,0,23.4,.36,1.1],["b",-35.3,0,24.1,-29.9,1,26.9]],wires:[[[-28,7.2,15.2],[-11,7.2,15.2],.25],[[-28,7.2,18.8],[-11,7.2,18.8],.25],[[-44.8,14.5,-6.2],[4.2,14.5,-32.6],1.6],[[-44.8,14.5,-9.8],[44.8,14.5,13.8],4.2],[[-10,14.5,32.6],[44.8,14.5,10.2],2.6],[[7.8,14.5,-32.6],[44.8,14.5,11.4],2.6],[[-11.8,14.5,32.6],[-44.8,14.5,-8.6],2.2]]};var jv={"|i1":Int8Array,"<u2":Uint16Array,"|u1":Uint8Array,"<u4":Uint32Array},{sin:pp,cos:mp,PI:hs,floor:Qv}=Math,t1=new F(.62,.8,.46).normalize(),gp=["floor","floorn","brick","brickn","plaster","plastern","paint","paintn","city0","city1","sky","shade","bird0","bird1","bird2","bird3","birdn"];async function xp(i,t,e=8){let n={},s=0;return await Promise.all(gp.map(async r=>{let o=await new Promise((l,c)=>{let h=new Image;h.onload=()=>l(h),h.onerror=()=>c(Error(r)),h.src=i(r+".webp")});await o.decode?.().catch(()=>{});let a=n[r]=new hn(o);r!=="sky"&&(a.wrapS=a.wrapT=xo),a.anisotropy=e,!/n$/.test(r)&&r!=="shade"&&(a.colorSpace=_n),(r==="shade"||/^bird/.test(r))&&(a.flipY=!1),a.needsUpdate=!0,t?.(++s/gp.length)})),n}var e1=i=>{let t=i;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)};function _p(i,t,e,n){let s=new Uint32Array(n,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),o=4+s,a=y=>{let[g,E,L]=r.a[y];return new jv[L](n,o+g,E)},l=(y,g,E,L)=>{let I=a(y),D=new Float32Array(I.length);for(let H=0;H<I.length;H++)D[H]=g[H%L]+I[H]/65535*(E[H%L]-g[H%L]);return D},c=l("p",r.lo,r.hi,3),h=l("uv",r.ul,r.uh,2),u=a("n"),f=a("uv1"),p=a("c"),_=a("i"),M=new Uint8Array(256);for(let y=0;y<256;y++)M[y]=Math.round(new Gt().setRGB(y/255,0,0,_n).r*255);let m=p.map(y=>M[y]),d=new Tn;i.add(d);let b=0,v=0,S=y=>new je({vertexColors:!0,aoMap:e.shade,...y}),U={floor:S({map:e.floor,normalMap:e.floorn,roughness:.93}),brick:S({map:e.brick,normalMap:e.brickn,roughness:.9}),plaster:S({map:e.plaster,normalMap:e.plastern,roughness:.88}),paint:S({map:e.paint,normalMap:e.paintn,roughness:.58,side:cn}),gloss:S({map:e.paint,roughness:.28,side:cn})};e.shade.channel=1,U.floor.normalScale.set(.8,.8),U.paint.normalScale.set(.35,.35),U.floor.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <map_fragment>",`#include <map_fragment>
float q1 = texture2D(map, vW * .0137 + .3).g, q2 = texture2D(map, vW.yx * .031 + .7).g; diffuseColor.rgb *= .74 + .62 * smoothstep(.05, .42, q1 * .6 + q2 * .4);`)};for(let[y,g,E]of r.g){let L=new we;L.setAttribute("position",new se(c.subarray(b*3,(b+g)*3),3)),L.setAttribute("normal",new se(u.subarray(b*3,(b+g)*3),3,!0)),L.setAttribute("uv",new se(h.subarray(b*2,(b+g)*2),2)),L.setAttribute("uv1",new se(f.subarray(b*2,(b+g)*2),2,!0)),L.setAttribute("color",new se(m.subarray(b*3,(b+g)*3),3,!0));let I=_.subarray(v,v+E);L.setIndex(new se(g<65536?new Uint16Array(I):I,1));let D=new ye(L,U[y]);D.castShadow=y!=="floor",D.receiveShadow=!0,D.matrixAutoUpdate=!1,d.add(D),b+=g,v+=E}let C=(y,g)=>{let E=new Ns(y,48,24,0,2*hs,0,hs/2+.12),L=E.attributes.uv,I=E.attributes.position;for(let H=0;H<L.count;H++)L.setY(H,Math.max(.004,Math.asin(Math.min(1,Math.max(0,I.getY(H)/y)))/(hs/2)));let D=new ye(E,new fi({map:e.sky,side:Ke,depthWrite:!1,fog:!1,color:new Gt(g,g,g),toneMapped:!0}));return D.renderOrder=-2,D},x=C(900,1.5);x.frustumCulled=!1,i.add(x);{let y=new Rr,g=C(50,1.25);g.material.color.setRGB(1.5,1.2,.84);let E=new ye(new Ns(49,24,12,0,2*hs,hs/2+.02,hs/2),new fi({color:new Gt(.3,.28,.26),side:Ke}));y.add(g,E);let L=new Cr(t);i.environment=L.fromScene(y,.02,.1,100).texture,i.environmentIntensity=.92,L.dispose()}let w=new wl(16772296,4.1);w.position.copy(t1).multiplyScalar(90),w.castShadow=!0,i.add(w,w.target),i.fog=new il(12834534,90,620);{let y=w.shadow,g=y.camera;w.updateMatrixWorld();let E=new Wt().lookAt(w.position,new F,new F(0,1,0)).invert(),L=new On,I=new F;for(let D of[-fn.x-2,fn.x+2])for(let H of[-fn.z-2,fn.z+2])for(let P of[0,15])L.expandByPoint(I.set(D,P,H).applyMatrix4(E));Object.assign(g,{left:L.min.x,right:L.max.x,top:L.max.y,bottom:L.min.y,near:20,far:170}),g.updateProjectionMatrix(),y.bias=-6e-4,y.normalBias=.035,y.radius=2.2}return n1(d,e),s1(d),{root:d,sun:w,sky:x,mats:U}}function n1(i,t){let e=e1(77),n=[[],[]],s=[[],[]],r=[[],[]],o=[[],[]],a=[[],[]],l=new Gt,c=["#e6d9bf","#d9c7a6","#efe8da","#cdb58f","#c9a48a","#d8d3c8","#cfb496","#e9dfc8","#a9b5b8"],h=(d,b,v,S,U,C,x,w,y,g)=>{let E=n[d].length/3;for(let L of[b,v,S,U])n[d].push(...L);for(let L=0;L<4;L++)r[d].push(...C),o[d].push(y.r,y.g,y.b);s[d].push(...g?[0,0,0,0,0,0,0,0].map((L,I)=>I%2?.985:.02):[0,0,x,0,x,w,0,w]),a[d].push(E,E+1,E+2,E,E+2,E+3)},u=(d,b,v,S,U,C,x,w,y)=>{let g=d-S/2,E=d+S/2,L=v-C/2,I=v+C/2,D=b+U,H=34,P=Math.max(1,Math.round(U/H*4))/4,V=z=>Math.max(1,Math.round(z/H*4))/4;h(x,[g,b,I],[E,b,I],[E,D,I],[g,D,I],[0,0,1],V(S),P,w,y),h(x,[E,b,L],[g,b,L],[g,D,L],[E,D,L],[0,0,-1],V(S),P,w,y),h(x,[E,b,I],[E,b,L],[E,D,L],[E,D,I],[1,0,0],V(C),P,w,y),h(x,[g,b,L],[g,b,I],[g,D,I],[g,D,L],[-1,0,0],V(C),P,w,y),h(x,[g,D,I],[E,D,I],[E,D,L],[g,D,L],[0,1,0],0,0,w,!0)},f=-86,p=(d,b)=>d.clone().multiplyScalar(b);u(0,f,0,fn.x*2+2.1,-f-.04,fn.z*2+2.1,0,l.set("#e6d9bf").clone());for(let d=-8;d<=8;d++)for(let b=-8;b<=8;b++){let v=d*104+(e()-.5)*14,S=b*82+(e()-.5)*12,U=Math.hypot(v,S);if(Math.abs(d)<1&&Math.abs(b)<1||U>720)continue;let C=Math.abs(d)<=1&&Math.abs(b)<=1,x=!C&&e()<.2,w=50+e()*32,y=40+e()*24,g=C?-12-e()*14+(e()<.3?14:0):x?26+e()*74:-26+e()*40,E=e()<.55?0:1;l.set(c[Qv(e()*c.length)]);let L=l.clone();u(v,f,S,w,g-f,y,E,L);for(let I of[-1,1])u(v+I*(w/2-.6),g,S,1.2,2.4,y,E,L,1),u(v,g,S+I*(y/2-.6),w,2.4,1.2,E,L,1);if(u(v+(e()-.5)*w*.5,g,S+(e()-.5)*y*.5,11,8,9,E,p(L,.92),1),U<420)for(let I=0;I<5;I++)u(v+(e()-.5)*w*.8,g,S+(e()-.5)*y*.8,2+e()*5,1.6+e()*3,2+e()*4,E,l.set(["#dfe0dc","#8f959a","#b7b2a6"][I%3]).clone(),1)}u(-250,f,-330,34,270,34,1,l.set("#b9c9d2").clone()),u(300,f,-260,40,215,30,0,l.set("#d4c4a6").clone());let _=(d,b,v,S)=>{let U=n[1].length/3,C=14;for(let[x,w]of v)for(let y=0;y<=C;y++){let g=y/C*2*hs;n[1].push(d+mp(g)*x,w,b+pp(g)*x),r[1].push(mp(g),.15,pp(g)),o[1].push(S.r,S.g,S.b),s[1].push(.02,.985)}for(let x=0;x<v.length-1;x++)for(let w=0;w<C;w++){let y=U+x*(C+1)+w,g=y+C+1;a[1].push(y,g,y+1,g,g+1,y+1)}},M=l.set("#f3ead6").clone();_(150,190,[[8,f],[7,0],[7,12],[10,14],[10,17],[6,17.5],[5.4,44],[8.4,46],[8.4,49],[4.4,49.5],[4.2,60],[5.4,61],[5,65],[3,70],[.6,73],[.4,80],[0,80]],M),_(190,215,[[26,f],[26,-8],[27,-6],[24,6],[17,15],[8,20],[1,22],[.8,30],[0,30]],M),_(-175,260,[[6,f],[5.4,8],[8,10],[8,13],[4.6,13.5],[4.2,38],[6.4,40],[6.4,42],[3,43],[2.6,52],[.4,60],[0,66]],M);for(let d of[0,1]){let b=new we;b.setAttribute("position",new Qt(n[d],3)),b.setAttribute("normal",new Qt(r[d],3)),b.setAttribute("uv",new Qt(s[d],2)),b.setAttribute("color",new Qt(o[d],3)),b.setIndex(a[d]);let v=new ye(b,new je({map:t["city"+d],vertexColors:!0,roughness:1,color:15921129}));v.matrixAutoUpdate=!1,i.add(v)}let m=new ye(new xl(900,32),new je({color:10129796,roughness:1}));m.rotation.x=-hs/2,m.position.y=f,i.add(m)}var i1=([i,t,e],n)=>[i[0]+(t[0]-i[0])*n,i[1]+(t[1]-i[1])*n-e*4*n*(1-n),i[2]+(t[2]-i[2])*n];function s1(i){let t=new je({color:1513498,roughness:.7});for(let e of fn.wires){let n=new To(Array.from({length:25},(r,o)=>new F(...i1(e,o/24)))),s=new ye(new yl(n,48,e[2]<1?.045:.07,5),t);s.castShadow=!0,s.matrixAutoUpdate=!1,i.add(s)}}var{sin:jn,cos:fs,PI:Eu,max:zo,min:Or,random:ee}=Math,We=(i=0,t=0,e=0)=>new F(i,t,e),Bo=new Wt,yp=new ui,vp=new zn,mi=We(),us=We(),Nl=new Gt,zr=new Wt().makeScale(0,0,0),r1=()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");for(let e=0;e<26;e++){let n=ee()*6.28,s=ee()*34,r=64+fs(n)*s,o=64+jn(n)*s,a=14+ee()*20,l=t.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,.17)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(0,0,128,128)}return new Pr(i)},o1=()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.translate(64,64);let e=t.createRadialGradient(0,0,0,0,0,60);e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,226,150,.95)"),e.addColorStop(.6,"rgba(255,140,40,.4)"),e.addColorStop(1,"rgba(255,90,0,0)"),t.fillStyle=e,t.beginPath();for(let n=0;n<22;n++){let s=n/22*6.283,r=n%2?22:40+n*37%23;t.lineTo(fs(s)*r,jn(s)*r)}return t.fill(),new Pr(i)};function Mp(i,t,e){let n=new Tn;i.add(n);let s=r1(),r=o1(),o=0,a=(O,B,Z)=>Array.from({length:O},()=>{let X=new rl(new Mo({map:B,transparent:!0,depthWrite:!1,blending:Z?go:is}));return X.visible=!1,n.add(X),{s:X,t:9,d:1,v:We(),a:0,r0:0,r1:0,o:1}}),l=a(40,s),c=a(14,r,!0),h=0,u=0,f=(O,B,Z,X,Y,tt=.7,et)=>{let j=l[h=(h+1)%l.length];j.s.position.copy(O),j.s.material.color.set(Y),j.s.material.rotation=ee()*6,j.r0=B,j.r1=Z,j.d=X,j.t=0,j.o=tt,j.v.copy(et||We(0,.3,0)),j.s.visible=!0},p=(O,B,Z)=>{let X=c[u=(u+1)%c.length];X.s.position.copy(O),X.s.material.rotation=ee()*6,X.r0=B,X.r1=B*1.25,X.d=Z,X.t=0,X.o=1,X.v.set(0,0,0),X.s.visible=!0},_=(O,B,Z)=>{let X=new Ir(B,Z,O);X.frustumCulled=!1,X.castShadow=!1;for(let Y=0;Y<O;Y++)X.setMatrixAt(Y,zr),X.setColorAt(Y,Nl.set("#fff"));return n.add(X),{m:X,l:Array.from({length:O},()=>({t:99,d:0,p:We(),v:We(),r:We(),w:We(),s:1})),i:0}},M=new we;{let O=[],B=[];for(let X=0;X<=7;X++){let Y=X/7,tt=.034*jn(Eu*Or(1,Y*.85+.1))**.7,et=(Y-.5)*.22,j=.02*(Y-.5)**2*8;if(O.push(-tt,j,et,0,j+.006,et,tt,j,et),X<7){let mt=X*3;B.push(mt,mt+3,mt+1,mt+1,mt+3,mt+4,mt+1,mt+4,mt+2,mt+2,mt+4,mt+5)}}M.setAttribute("position",new Qt(O,3)),M.setIndex(B),M.computeVertexNormals()}let m=_(110,M,new je({side:cn,roughness:.8})),d=_(90,new Io(.05,0),new je({roughness:.9,flatShading:!0})),b=[["#a9b1bb","#6c7581","#33695f"],["#6c7581","#3b3f47","#8f98a4"],["#454b55","#33373f","#555c67"],["#ece8e2","#b39a8d","#7a4436"]],v=(O,B,Z,X,Y,tt)=>{let et=O.i=(O.i+1)%O.l.length,j=O.l[et];j.p.copy(B),j.v.copy(Z),j.r.set(ee()*6,ee()*6,ee()*6),j.w.set(ee()*8-4,ee()*8-4,ee()*8-4),j.s=X,j.t=0,j.d=Y,j.rest=!1,O.m.setColorAt(et,Nl.set(tt)),O.m.instanceColor.needsUpdate=!0},S=(()=>{let O=document.createElement("canvas");O.width=O.height=64;let B=O.getContext("2d"),Z=B.createRadialGradient(32,32,3,32,32,30);return Z.addColorStop(0,"rgba(12,12,12,.95)"),Z.addColorStop(.3,"rgba(30,28,26,.8)"),Z.addColorStop(.5,"rgba(150,145,138,.45)"),Z.addColorStop(1,"rgba(120,115,108,0)"),B.fillStyle=Z,B.fillRect(0,0,64,64),new Pr(O)})(),U=new Ir(new Ar(.26,.26),new fi({map:S,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),80);U.frustumCulled=!1;for(let O=0;O<80;O++)U.setMatrixAt(O,zr);n.add(U);let C=0,x=new Ds(.008,.008,1,5);x.rotateX(Eu/2),x.translate(0,0,.5);let w=Array.from({length:16},()=>{let O=new ye(x,new fi({color:16769696,transparent:!0,depthWrite:!1,blending:go}));return O.visible=!1,n.add(O),{m:O,t:9}}),y=0,g=new bl(16756832,0,14,1.6);n.add(g);let E=0,L=260,I=new Ir(new Io(.058,1).scale(1,.72,1.25),new je({color:16777215,roughness:.55}),L);I.castShadow=!0,I.receiveShadow=!0,I.frustumCulled=!1;let D=new Map,H=[];for(let O=L-1;O>=0;O--)I.setMatrixAt(O,zr),I.setColorAt(O,Nl.set("#fff")),H.push(O);n.add(I);let P=[],V=["#f3c84a","#e9b233","#f6dc8a","#d99a2b","#c9b48a"],z={root:n,smoke:f,clearGrain(){for(let[,O]of D)I.setMatrixAt(O.i,zr),H.push(O.i);D.clear(),P.length=0,I.instanceMatrix.needsUpdate=!0},grains:D,addGrain(O,B,Z,X){if(D.has(O)||!H.length)return;let Y=H.pop(),tt={i:Y,x:B,z:Z,r:O*1.7%6.28,s:.85+O*37%10/22};D.set(O,tt),I.setColorAt(Y,Nl.set(V[O%V.length])),I.instanceColor.needsUpdate=!0,X?P.push({g:tt,id:O,t:0,d:.45+ee()*.2,from:X}):K(tt,B,.045,Z)},dropGrain(O){let B=D.get(O);B&&(D.delete(O),I.setMatrixAt(B.i,zr),I.instanceMatrix.needsUpdate=!0,H.push(B.i))},feathers(O,B,Z=16,X=1){for(let Y=0;Y<Z;Y++){let tt=ee()*6.28,et=1.2+ee()*2.6*X;v(m,us.copy(O).add(mi.set(ee()*.3-.15,ee()*.3,ee()*.3-.15)),mi.set(fs(tt)*et,1+ee()*2.6*X,jn(tt)*et),.7+ee()*.9,13+ee()*9,b[B][Y%3])}f(O,.3,1.1,.5,"#e9ebee",.5)},muzzle(O,B,Z){let X=Z===3?.95:Z===4?.85:Z===2?.42:.62;p(us.copy(O).addScaledVector(B,.08),X,.055);for(let Y=0;Y<(Z===2?1:3);Y++)f(us.copy(O).addScaledVector(B,.15+Y*.22),.14,.6+ee()*.5,.55+ee()*.4,"#dfe0df",Z===2?.22:.42,We(B.x*1.3,.45+B.y,B.z*1.3));g.position.copy(O).addScaledVector(B,.3),E=1},streak(O,B){let Z=w[y=(y+1)%w.length],X=O.distanceTo(B);X<1.4||(Z.m.position.copy(O),Z.m.lookAt(B),Z.l=X,Z.t=0,Z.a=O.clone(),Z.b=B.clone(),Z.m.visible=!0)},strike(O,B,Z){Bo.lookAt(We(B[0],B[1],B[2]),We(),Math.abs(B[1])>.9?We(1,0,0):We(0,1,0)),Bo.setPosition(O.x+B[0]*.012,O.y+B[1]*.012,O.z+B[2]*.012),C=(C+1)%80,U.setMatrixAt(C,Bo),U.instanceMatrix.needsUpdate=!0,f(us.copy(O).add(mi.set(B[0]*.12,B[1]*.12,B[2]*.12)),.12,.62,.55,Z?"#b9b9b9":"#d6cbb8",.55,We(B[0]*.9,B[1]*.9+.2,B[2]*.9));for(let X=0;X<5;X++)v(d,O,mi.set(B[0]*2+ee()*3-1.5,B[1]*2+ee()*2.6,B[2]*2+ee()*3-1.5),.3+ee()*.6,1.6,Z?"#77787c":"#b98a70")},boom(O){p(O,4.6,.12),p(us.copy(O).add(mi.set(0,.6,0)),3.4,.2);for(let B=0;B<12;B++){let Z=ee()*6.28,X=ee()*1.8;f(us.set(O.x+fs(Z)*X,O.y+.3+ee()*1.4,O.z+jn(Z)*X),.8,2.8+ee()*1.6,1.3+ee()*.9,B%3?"#8d8a86":"#4e4a46",.75,We(fs(Z)*1.4,1+ee(),jn(Z)*1.4))}for(let B=0;B<26;B++){let Z=ee()*6.28;v(d,O,mi.set(fs(Z)*(2+ee()*6),3+ee()*6,jn(Z)*(2+ee()*6)),.6+ee()*1.3,2.6,B%2?"#5b5c60":"#8a8b8e")}g.position.copy(O).add(mi.set(0,1,0)),E=4},dust(O){for(let B=0;B<3;B++){let Z=ee()*6.28;f(us.copy(O).add(mi.set(fs(Z)*.2,.08,jn(Z)*.2)),.14,.7,.5,"#c9c5bd",.28,We(fs(Z)*.8,.25,jn(Z)*.8))}},tick(O){for(let B of[l,c])for(let Z of B)if(Z.t<Z.d){Z.t+=O;let X=Or(1,Z.t/Z.d);Z.s.position.addScaledVector(Z.v,O),Z.v.multiplyScalar(1-O*1.6),Z.s.scale.setScalar(Z.r0+(Z.r1-Z.r0)*(1-(1-X)**2)),Z.s.material.opacity=Z.o*(B===c?1-X*X:Or(1,(1-X)*1.5)),X>=1&&(Z.s.visible=!1)}for(let B of[m,d]){let Z=!1;B.l.forEach((X,Y)=>{if(X.t>=X.d)return;Z=!0,X.t+=O;let tt=B===m,et=X.p.y<14?t.ground(X.p.x,X.p.z,X.p.y,.02)+(tt?.012:.03):0;X.rest||(X.v.y-=(tt?5:16)*O,tt&&(X.v.multiplyScalar(1-O*2.4),X.v.y=zo(X.v.y,-.75),X.v.x+=jn(X.t*5+Y)*O*2.2),X.p.addScaledVector(X.v,O),X.r.addScaledVector(X.w,O*(tt?.4:1.6)),X.p.y<=et&&(X.p.y=et,tt||Math.abs(X.v.y)<1.4?(X.rest=!0,tt&&(X.r.x=0,X.r.z=0)):(X.v.y*=-.32,X.v.x*=.6,X.v.z*=.6)));let j=X.s*Or(1,(X.d-X.t)*2);X.t>=X.d?B.m.setMatrixAt(Y,zr):B.m.setMatrixAt(Y,Bo.compose(X.p,yp.setFromEuler(vp.set(X.r.x,X.r.y,X.r.z)),mi.setScalar(j)))}),Z&&(B.m.instanceMatrix.needsUpdate=!0)}for(let B of w)if(B.m.visible){B.t+=O;let Z=Or(B.l,B.t*260),X=zo(0,Z-7);if(X>=B.l-.1){B.m.visible=!1;continue}B.m.position.lerpVectors(B.a,B.b,X/B.l),B.m.scale.set(1,1,zo(.1,Z-X)),B.m.material.opacity=.75}for(let B=P.length-1;B>=0;B--){let Z=P[B];Z.t+=O;let X=Or(1,Z.t/Z.d);D.has(Z.id)&&K(Z.g,Z.from.x+(Z.g.x-Z.from.x)*X,Z.from.y*(1-X)+jn(X*Eu)*.55+.045,Z.from.z+(Z.g.z-Z.from.z)*X),X>=1&&P.splice(B,1)}E=zo(0,E-O*14*zo(1,E)),g.intensity=E*26},warm(O){for(let B of[l,c])B[0].s.visible=O;w[0].m.visible=O,O&&(w[0].l=1,w[0].t=0,w[0].a=We(),w[0].b=We())}};function K(O,B,Z,X){I.setMatrixAt(O.i,Bo.compose(us.set(B,Z,X),yp.setFromEuler(vp.set(0,O.r,0)),mi.setScalar(O.s))),I.instanceMatrix.needsUpdate=!0}return z}var{min:kn,max:Vn,abs:vn,sqrt:Sp,hypot:gi,sin:bp,cos:wp,atan2:a1,PI:Fl}=Math,ge=(i,t,e)=>Vn(t,kn(e,i)),Mn=i=>(i=(i+Fl)%(2*Fl),i<0?i+Fl:i-Fl);function Ol(i){let t=i.solids,e=i.x+1,n=i.z+1,s=t.filter(x=>x[0]==="b").map(x=>x.slice(1)),r=t.filter(x=>x[0]==="c").map(x=>x.slice(1)),o=i.wires;{let x=[...s,...r.map(g=>[g[0]-g[3],g[1],g[2]-g[3],g[0]+g[3],g[4],g[2]+g[3]])],w=.27*2+.08,y=[];for(let g of x)for(let E of x)if(g!==E)for(let[L,I]of[[0,2],[2,0]]){let D=E[L]-g[L+3],H=Vn(g[I],E[I]),P=kn(g[I+3],E[I+3]),V=Vn(g[1],E[1]),z=kn(g[4],E[4]);if(D>0&&D<w&&P-H>.05&&z-V>.3){let K=[0,V,0,0,z,0];K[L]=g[L+3],K[L+3]=E[L],K[I]=H,K[I+3]=P,y.push(K)}}s.push(...y)}let a=([x,w,y],g)=>x[1]+(w[1]-x[1])*g-y*4*g*(1-g);function l(x,w,y,g=.16){let E=0,L=0;for(let I of s)I[4]>E&&I[4]<=y+.3&&x>I[0]-g&&x<I[3]+g&&w>I[2]-g&&w<I[5]+g&&(E=I[4]);for(let I of r)I[4]>E&&I[4]<=y+.3&&gi(x-I[0],w-I[2])<I[3]+g*.5&&(E=I[4]);for(let I of o){let[D,H]=I,P=H[0]-D[0],V=H[2]-D[2],z=ge(((x-D[0])*P+(w-D[2])*V)/(P*P+V*V),0,1);if(gi(D[0]+P*z-x,D[2]+V*z-w)<.3){let K=a(I,z)+.06;K>E&&K<=y+.12&&(E=K,L=1)}}return l.wire=L,E}let c=(x,w,y,g=.27,E=.92)=>{for(let L of s)if(w+E>L[1]&&w+.3<L[4]&&x>L[0]-g&&x<L[3]+g&&y>L[2]-g&&y<L[5]+g)return!0;for(let L of r)if(w+E>L[1]&&w+.3<L[4]&&gi(x-L[0],y-L[2])<L[3]+g)return!0;return!1};function h(x){for(let w=0;w<3;w++){let y=!1;for(let g of s)if(x.y+.92>g[1]&&x.y+.3<g[4]){let E=g[0]-.27,L=g[3]+.27,I=g[2]-.27,D=g[5]+.27;if(x.x>E&&x.x<L&&x.z>I&&x.z<D){let H=x.x-E,P=L-x.x,V=x.z-I,z=D-x.z,K=kn(H,P,V,z);K===H?x.x=E:K===P?x.x=L:K===V?x.z=I:x.z=D,y=!0}}for(let g of r)if(x.y+.92>g[1]&&x.y+.3<g[4]){let E=x.x-g[0],L=x.z-g[2],I=gi(E,L),D=g[3]+.27;if(I<D){let H=I>1e-4?D/I:0;x.x=H?g[0]+E*H:g[0]+D,x.z=H?g[2]+L*H:g[2],y=!0}}if(x.x=ge(x.x,-e,e),x.z=ge(x.z,-n,n),!y)return w>0}return!0}function u(x,w,y){let g=Vn(1,Math.ceil(y/.017)),E=y/g;for(let L=0;L<g;L++)f(x,w,E)}function f(x,w,y){let g=kn(1,gi(w.mx,w.mz)),E=x.air?9.5*(w.run?1.15:1):w.run?5.4:2.1,L=x.air?13:24,I=w.mx*E*(w.slow||1),D=w.mz*E*(w.slow||1),H=I-x.vx,P=D-x.vz,V=gi(H,P),z=kn(1,L*y/Vn(V,1e-6));x.vx+=H*z,x.vz+=P*z;let K=w.face!==void 0?w.face:g>.05?a1(w.mx,w.mz):x.yaw,O=ge(Mn(K-x.yaw),-1,1)*(w.face!==void 0?16:x.air?6:9)*y,B=x.yaw;if(x.yaw=Mn(x.yaw+(vn(Mn(K-x.yaw))<vn(O)?Mn(K-x.yaw):O)),x.turn=Mn(x.yaw-B)/y,w.up&&(x.st>.04||!x.air&&x.st>.12))x.air?x.vy=kn(x.vy+26*y,5.4):(x.air=1,x.vy=4.6,x.y+=.02,x.st-=.03),x.st=Vn(0,x.st-y*.115),x.y>21&&(x.vy=kn(x.vy,0));else if(x.air){let et=gi(x.vx,x.vz)>3?-3.1:-5.6;x.vy=x.vy>et?Vn(et,x.vy-15*y):kn(et,x.vy+20*y)}x.air||(x.st=kn(1,x.st+y*.22)),x.x+=x.vx*y,x.z+=x.vz*y;let Z=x.y;x.air&&(x.y+=x.vy*y);let X=x.x,Y=x.z;if(x.air&&x.vy>0)for(let et of s)et[1]>.5&&x.x>et[0]-.27&&x.x<et[3]+.27&&x.z>et[2]-.27&&x.z<et[5]+.27&&Z+.92<=et[1]+.01&&x.y+.92>et[1]&&(x.y=et[1]-.92,x.vy=0);h(x),vn(x.x-X)+vn(x.z-Y)>1e-6?(x.vx=x.vx*.8,x.vz=x.vz*.8,x.bump=1):x.bump=0;let tt=l(x.x,x.z,Vn(x.y,Z));x.wire=l.wire,x.air?x.vy<=0&&x.y<=tt+.001&&(x.y=tt,x.vy=0,x.air=0,x.land=1):tt<x.y-.02?x.y-tt>.3?(x.air=1,x.vy=0):x.y=Vn(tt,x.y-6*y):x.y=tt}let p={t:0,n:[0,1,0]};function _(x,w,y=200){let g=y,E=0,L=0,I=0;if(w[1]<-1e-6){let D=-x[1]/w[1];D>0&&D<g&&vn(x[0]+w[0]*D)<e+1&&vn(x[2]+w[2]*D)<n+1&&(g=D,L=1)}for(let D of s){let H=0,P=g,V=-1,z=0,K=!0;for(let O=0;O<3;O++){let B=D[O],Z=D[O+3];if(vn(w[O])<1e-9){if(x[O]<B||x[O]>Z){K=!1;break}}else{let X=(B-x[O])/w[O],Y=(Z-x[O])/w[O],tt=-1;if(X>Y){let et=X;X=Y,Y=et,tt=1}if(X>H&&(H=X,V=O,z=tt),Y<P&&(P=Y),H>P){K=!1;break}}}K&&V>=0&&H<g&&(g=H,E=V===0?z:0,L=V===1?z:0,I=V===2?z:0)}for(let D of r){let H=x[0]-D[0],P=x[2]-D[2],V=w[0]*w[0]+w[2]*w[2],z=H*w[0]+P*w[2],K=H*H+P*P-D[3]*D[3],O=z*z-V*K;if(V>1e-9&&O>0){let B=(-z-Sp(O))/V,Z=x[1]+w[1]*B;B>0&&B<g&&Z>D[1]&&Z<D[4]&&(g=B,E=(H+w[0]*B)/D[3],L=0,I=(P+w[2]*B)/D[3])}if(w[1]<0){let B=(D[4]-x[1])/w[1];B>0&&B<g&&gi(H+w[0]*B,P+w[2]*B)<D[3]&&(g=B,E=I=0,L=1)}}return p.t=g,p.n=[E,L,I],g}let M=(x,w)=>{let y=[w[0]-x[0],w[1]-x[1],w[2]-x[2]],g=gi(...y);return g<.01?!0:_(x,[y[0]/g,y[1]/g,y[2]/g],g)>=g-.02},m=(x,w=[])=>{let y=x.peck?.42:(x.air,.3),g=x.peck?.16:x.air?.72:.9;return w[0]=x.x+bp(x.yaw)*y,w[1]=x.y+g,w[2]=x.z+wp(x.yaw)*y,w},d=(x,w,y,g,E,L)=>{let I=x[0]-y,D=x[1]-g,H=x[2]-E,P=I*w[0]+D*w[1]+H*w[2],V=I*I+D*D+H*H-L*L,z=P*P-V;if(z<0)return-1;let K=-P-Sp(z);return K>0?K:V<0?0:-1},b=[];function v(x,w,y,g=0){let E=bp(y.yaw),L=wp(y.yaw),I=y.y+(y.dead?.2:.5);m(y,b);let D=d(x,w,b[0],b[1],b[2],.155+g*.6),H=d(x,w,y.x+E*.05,I,y.z+L*.05,.27+g),P=d(x,w,y.x-E*.22,I-.04,y.z-L*.22,.2+g),V=[D,H,P].filter(K=>K>=0);if(!V.length)return null;let z=kn(...V);return{t:z,head:D>=0&&D<=z+.12}}let S=(x,w,y=.6)=>vn(x)<i.x-.8&&vn(w)<i.z-.8&&!c(x,0,w,y,1.2);function U(x,w){x.vy-=16*w;let y=gi(x.vx,x.vy,x.vz);if(y<.02)return;let g=[x.vx/y,x.vy/y,x.vz/y],E=y*w,L=_([x.x,x.y,x.z],g,E+.12);if(L<E+.12){let I=p.n,D=Vn(0,L-.12);x.x+=g[0]*D,x.y+=g[1]*D,x.z+=g[2]*D;let H=x.vx*I[0]+x.vy*I[1]+x.vz*I[2];x.vx=(x.vx-1.42*H*I[0])*.72,x.vy=(x.vy-1.42*H*I[1])*.72,x.vz=(x.vz-1.42*H*I[2])*.72,x.hits=(x.hits||0)+1}else x.x+=x.vx*w,x.y+=x.vy*w,x.z+=x.vz*w;x.y<.1&&vn(x.x)<e&&vn(x.z)<n&&(x.y=.1,x.vy=vn(x.vy)*.3)}let C=[];for(let x of s)if(x[4]>1.5&&x[3]-x[0]>.9&&x[5]-x[2]>.9){let w=x[3]-x[0],y=x[5]-x[2],g=Vn(1,kn(8,Math.round(Vn(w,y)/6)));for(let E=0;E<g;E++){let L=(E+.5)/g,I=ge(w>=y?x[0]+w*L:(x[0]+x[3])/2,-e+.1,e-.1),D=ge(w>=y?(x[2]+x[5])/2:x[2]+y*L,-n+.1,n-.1);vn(l(I,D,x[4]+.1)-x[4])<.02&&!c(I,x[4],D,.3)&&C.push([I,x[4],D])}}for(let x of o)for(let w of[.25,.4,.5,.6,.75]){let y=x[0][0]+(x[1][0]-x[0][0])*w,g=x[0][2]+(x[1][2]-x[0][2])*w;vn(y)<i.x&&vn(g)<i.z&&C.push([y,a(x,w)+.06,g])}return{move:u,ground:l,inside:c,ray:_,hit:p,sees:M,hitBird:v,headAt:m,free:S,ball:U,spots:C,box:s,cyl:r,X:e,Z:n}}var{min:Br,max:dn,abs:ds,hypot:he,sin:zi,cos:Bi,atan2:Tp,PI:_M,floor:Au,round:Te}=Math,Qn=1,kr=2,ks=4,Vs=8,kl=16,Ho=32,ko=7,zl=8,Cu=30,Bl={mode:"pts",min:4,rounds:3,bots:5,level:1,flock:28},l1=["زاجل","نفّاخ","هزّاز","شقلباز","قطيفي","يماني","بخاري","مسكي"],Ru=[{react:1.35,err:.105,sharp:.35,thr:1.25},{react:.85,err:.062,sharp:.6,thr:1},{react:.48,err:.034,sharp:.9,thr:.85}],c1=i=>{let t="";for(let e=0;e<i.length;e+=4096)t+=String.fromCharCode(...i.subarray(e,e+4096));return btoa(t)},Ep=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Vo=class{constructor(t,{send:e,tap:n=null,rnd:s=Math.random,now:r=()=>performance.now(),keep:o=null}){this.P=Ol(t),this.MAP=t,this.sendTo=e,this.tap=n,this.R=s,this.now=r,this.cfg={...Bl},this.ag=new Map,this.birds=[],this.grains=new Map,this.gid=1,this.on="lobby",this.lead=null,this.round=0,this.t=0,this.ev=[],this.acc=0,this.hist=[],this.nades=[],this.past={},o&&(this.past=o.past||{},this.cfg={...Bl,...o.cfg},this.resume=o.on==="play",this.round=dn(0,(o.round||0)-(this.resume?1:0)),this.oldBots=o.bots||[],this.was=o.was||[])}humans(){return[...this.ag.values()].filter(t=>!t.bot&&t.on)}can(t){return this.kicked?.has(t)?"صاحب الغرفة طلّعك.":!this.ag.get(t)&&this.humans().length>=zl?"الغرفة مليانة.":""}join(t,e){let n=this.ag.get(t);if(!n){if(this.humans().length>=zl)return"الغرفة مليانة.";if(this.ag.size>=zl){let r=[...this.ag.values()].find(o=>o.bot)||[...this.ag.values()].find(o=>!o.on);r&&this.remove(r.id)}let s=this.past[t];n={id:t,name:"",bot:!1,pts:s?.pts||0,ko:s?.ko||0,bad:s?.bad||0,on:!0,alive:!1,body:-1,back:0},this.ag.set(t,n),this.on==="play"&&(n.back=this.cfg.mode==="pts"&&this.phase==="live"?this.t+1.5:1/0)}return n.on=!0,n.name=this.clean(e,n),this.lead||=t,this.on==="play"&&n.alive?this.tell(n,this.goMsg(n)):this.on==="play"&&this.tell(n,this.goMsg(n)),n.back===1/0&&this.phase==="live"&&(this.cfg.mode==="pts"||n.grace>this.t)&&(n.back=this.t+.6),n.grace=0,this.view(),""}clean(t,e){t=String(t||"").replace(/[<>&"]/g,"").replace(/\s+/g," ").trim().slice(0,12)||"حمامة";let n=[...this.ag.values()].filter(o=>o!==e).map(o=>o.name),s=t,r=2;for(;n.includes(s);)s=t+" "+r++;return s}remove(t){let e=this.ag.get(t);e&&(e.body>=0&&this.free(e),this.ag.delete(t))}drop(t,e){let n=this.ag.get(t);!n||n.bot||(this.past[t]={pts:n.pts,ko:n.ko,bad:n.bad},n.on=!1,n.grace=n.alive&&!e?this.t+15:0,n.body>=0&&this.free(n),n.alive=!1,n.back=1/0,(e||this.on==="lobby")&&this.ag.delete(t),this.view())}free(t){let e=this.birds[t.body];e&&e.who===t.id&&(e.who=null,e.armed=!1,e.hat=!1,e.lp=0,this.calm(e)),t.body=-1}tell(t,e){!t.bot&&t.on&&this.sendTo(t.id,e)}all(t){this.tap?.(t);for(let e of this.ag.values())this.tell(e,t)}view(){this.all({t:"v",on:this.on,cfg:this.cfg,round:this.round,phase:this.phase,left:this.left(),lead:this.lead,win:this.win||null,ps:[...this.ag.values()].map(t=>({id:t.id,name:t.name,pts:t.pts,ko:t.ko,bad:t.bad,bot:t.bot?1:0,on:t.on?1:0,up:t.alive?1:0}))})}left(){return this.on==="play"?dn(0,this.phase==="live"?this.end-this.t:this.next-this.t):0}save(){let t={...this.past};for(let e of this.ag.values())e.bot||(t[e.id]={pts:e.pts,ko:e.ko,bad:e.bad});return{cfg:this.cfg,round:this.round,on:this.on,past:t,was:this.humans().map(e=>e.id),bots:this.oldBots?.length?this.oldBots:[...this.ag.values()].filter(e=>e.bot).map(e=>({name:e.name,pts:e.pts,ko:e.ko,bad:e.bad}))}}setCfg(t){let e=this.cfg;["pts","last"].includes(t.mode)&&(e.mode=t.mode);for(let[n,s,r]of[["min",1,15],["rounds",1,99],["bots",0,7],["level",0,2],["flock",14,40]])Number.isFinite(t[n])&&(e[n]=ge(Te(t[n]),s,r));this.view()}start(t){if(!t){this.round=0,this.past={},this.oldBots=[];for(let e of this.ag.values())e.pts=e.ko=e.bad=0}this.on="play",this.win=null,this.fill(),this.newRound()}fill(){for(let[s,r]of[...this.ag])r.on||this.ag.delete(s);let t=this.humans().length,e=this.demo?0:ge(dn(t<2?1:0,this.cfg.bots),0,zl-t),n=[...this.ag.values()].filter(s=>s.bot);for(let s of n.slice(e))this.ag.delete(s.id);for(let s=n.length;s<e;s++){let r=this.oldBots?.shift(),o=r?.name||l1.find(l=>![...this.ag.values()].some(c=>c.name===l))||"بوت "+s,a="b"+this.gid++;this.ag.set(a,{id:a,name:o,bot:!0,pts:r?.pts||0,ko:r?.ko||0,bad:r?.bad||0,on:!0,alive:!1,body:-1,back:0})}}spot(t=.7){for(let e=0;e<60;e++){let n=(this.R()*2-1)*(this.MAP.x-2),s=(this.R()*2-1)*(this.MAP.z-2);if(this.P.free(n,s,t))return[n,s]}return[0,8]}newBird(t,e,n){let s=this.R();return{x:t,y:e,z:n,vx:0,vy:0,vz:0,yaw:this.R()*6.28-3.14,air:0,st:1,dead:!1,who:null,coat:s<.5?0:s<.74?1:s<.89?2:3,peck:0,coo:0,armed:!1,hat:!1,w:0,lp:0,turn:0,br:{s:"idle",t:this.R()*2,n:0}}}newRound(){this.round++,this.phase="live",this.t=0,this.end=this.cfg.min*60,this.open=8,this.birds=[],this.grains.clear(),this.nades=[],this.hist=[],this.crate=null,this.crateT=25+this.R()*10,this.feedT=0,this.ev=[],this.warned=!1;let t=this.cfg.flock+this.ag.size;for(let n=0;n<5;n++)this.feed(!0);let e=[...this.grains.values()];for(let n=0;n<t;n++){let s=null;for(let r=0;r<30&&!s;r++){let o=e[Au(this.R()*e.length)],a=this.R()*6.28,l=1+this.R()*9,c=o.x+Bi(a)*l,h=o.z+zi(a)*l;this.P.free(c,h,.4)&&!this.birds.some(u=>he(u.x-c,u.z-h)<.8)&&(s=[c,h])}s||=this.spot(),this.birds.push(this.newBird(s[0],0,s[1]))}for(let n of this.ag.values())n.alive=!1,n.body=-1,n.back=0,n.grace=0,n.on&&this.embody(n,!0);this.kos=0;for(let n of this.ag.values())this.tell(n,this.goMsg(n));this.tap?.(this.goMsg({body:-1})),this.view()}goMsg(t){let e=this.birds[t.body];return{t:"go",round:this.round,open:this.open-this.t,you:t.alive?t.body:-1,at:e&&t.alive?[e.x,e.y,e.z,e.yaw]:null,coats:this.birds.map(n=>n.coat).join(""),gr:[...this.grains.values()].map(n=>[n.id,Te(n.x*100)/100,Te(n.z*100)/100]),crate:this.crate,bag:t.bag&&t.alive?t.bag.map(n=>[n.n,n.spare===1/0?-1:n.spare]):null,hp:t.hp||100}}embody(t,e){let n=[...this.ag.values()].filter(l=>l!==t&&l.alive).map(l=>this.birds[l.body]),s=this.birds.map((l,c)=>[l,c]).filter(([l])=>!l.who&&!l.dead&&!l.gone);if(!s.length){let[l,c]=this.spot();if(this.birds.forEach((h,u)=>{!s.length&&!h.who&&(Object.assign(h,this.newBird(l,14,c),{air:1,coat:h.coat}),s.push([h,u]))}),!s.length)return!1}let r=s.map(([l,c])=>[Br(26,...n.map(h=>he(h.x-l.x,h.z-l.z)))+this.R()*8-(l.air?30:0)-(l.y>.5?12:0),c]).sort((l,c)=>c[0]-l[0]),o=r[0][1],a=this.birds[o];return a.who=t.id,a.peck=0,a.armed=a.hat=!1,Object.assign(t,{body:o,alive:!0,hp:100,slot:1,drawn:!1,hatT:0,bag:No(),gap:0,load:0,ate:0,seedT:0,lastM:this.t,sus:null,foe:-1,st:"blend"}),t.bot?this.calm(a):a.vx=a.vz=0,e||(this.tell(t,{t:"be",i:o,at:[a.x,a.y,a.z,a.yaw],air:a.air}),this.view()),!0}addGrain(t,e){if(this.grains.size>170||ds(t)>this.MAP.x-.4||ds(e)>this.MAP.z-.4||this.P.inside(t,0,e,.1,.3))return;let n={id:this.gid++,x:t,z:e};return this.grains.set(n.id,n),n}feed(t){let[e,n]=this.spot(1.6),s=[];for(let r=0,o=10+Au(this.R()*8);r<o;r++){let a=this.R()*6.28,l=this.R()**.6*2.4,c=this.addGrain(e+Bi(a)*l,n+zi(a)*l);c&&s.push([c.id,Te(c.x*100)/100,Te(c.z*100)/100])}!t&&s.length&&this.ev.push({t:"g",a:s})}eat(t){let e=t.x+zi(t.yaw)*.42,n=t.z+Bi(t.yaw)*.42;if(t.y>.4)return 0;let s=null,r=.62;for(let a of this.grains.values()){let l=he(a.x-e,a.z-n);l<r&&(r=l,s=a)}if(!s)return 0;this.grains.delete(s.id),this.ev.push({t:"g",d:[s.id]});let o=t.who&&this.ag.get(t.who);return o&&(o.hp=Br(100,o.hp+7),o.ate++,o.ate%8===0&&this.intel(o),this.tell(o,{t:"ate",n:o.ate%8,hp:o.hp})),1}intel(t){let e=this.birds[t.body],n=null,s=1e9;for(let o of this.ag.values())if(o!==t&&o.alive){let a=this.birds[o.body],l=he(a.x-e.x,a.z-e.z);l<s&&(s=l,n=o)}if(!n)return;let r=this.birds[n.body];this.tell(t,{t:"intel",at:[r.x,r.y,r.z]}),t.bot&&(t.sus||={},t.sus[n.body]=(t.sus[n.body]||0)+Ru[this.cfg.level].sharp)}msg(t,e){let n=this.ag.get(t);if(!n||!e)return;let s=t===this.lead;if(e.t==="cfg"&&s&&this.on==="lobby")return this.setCfg(e.c||{});if(e.t==="start"&&s&&this.on!=="play")return this.start();if(e.t==="lobby"&&s)return this.toLobby();if(e.t==="kick"&&s&&e.id!==t&&this.ag.has(e.id)){let a=this.ag.get(e.id);return this.tell(a,{t:"out"}),this.remove(e.id),delete this.past[e.id],this.kicked=(this.kicked||new Set).add(e.id),this.view()}if(e.t==="name")return n.name=this.clean(e.n,n),this.view();if(e.t==="again")return this.tell(n,this.goMsg(n));if(this.on!=="play"||!n.alive)return;let r=this.birds[n.body],o=a=>Number.isFinite(a);if(e.t==="m"){if(e.i!==n.body||![e.x,e.y,e.z,e.r].every(o))return;let a=dn(.02,this.t-n.lastM);if(he(e.x-r.x,e.y-r.y,e.z-r.z)>13*a+2.2||ds(e.x)>this.P.X+.1||ds(e.z)>this.P.Z+.1||e.y<-.1||e.y>24)return this.tell(n,{t:"put",i:n.body,at:[r.x,r.y,r.z,r.yaw]});n.lastM=this.t,r.x=e.x,r.y=e.y,r.z=e.z,r.yaw=Mn(e.r),r.air=e.f&Qn?1:0,r.lp=o(e.p)?ge(e.p,-1.5,1.5):0,r.spd=o(e.s)?e.s:0}else e.t==="peck"?this.peck(r):e.t==="coo"?r.air||(r.coo=1.3):this.act(n,e)}peck(t){return t.peck>.05||t.air||t.armed?!1:(t.peck=.42,t.bite=!0,!0)}act(t,e){let n=this.birds[t.body];if(e.t==="draw"){let s=e.s|0;if(s<0||s>=Ie.length||this.t<this.open-.3)return;t.slot=s,t.load=0,t.drawn=Pl(s)||s===5,n.w=s,n.armed=t.drawn,t.drawn&&(n.hat=!0,t.gap=this.t+.22)}else e.t==="hide"?(t.drawn&&(t.hatT=this.t+2.2),t.drawn=!1,n.armed=!1,t.load=0):e.t==="load"?this.reload(t):e.t==="shot"?this.fire(t,e)||this.tell(t,{t:"am",s:t.slot,n:t.bag[t.slot].n,spare:t.bag[t.slot].spare===1/0?-1:t.bag[t.slot].spare}):e.t==="throw"&&this.toss(t,e)}reload(t){let e=Ie[t.slot],n=t.bag[t.slot];!e.mag||!t.drawn||t.load||n.n>=e.mag||n.spare<=0||(t.load=this.t+e.load)}loaded(t){t.load=0;let e=Ie[t.slot],n=t.bag[t.slot],s=Br(e.mag-n.n,n.spare);n.n+=s,n.spare-=s}scare(t,e,n,s=0){this.birds.forEach(r=>{if(r.dead||r.who&&!this.ag.get(r.who)?.bot)return;let o=he(r.x-t,r.z-e);if(!(o>n)&&this.R()<dn(s,1.15-o/n)&&r.br.s!=="fly"){if(r.who&&this.ag.get(r.who).st!=="blend")return;r.br.scare=.06+this.R()*.4+o*.012,r.br.from=[t,e]}})}fire(t,e){let n=Ie[t.slot],s=t.bag[t.slot],r=this.birds[t.body];if(t.load&&this.t>=t.load-.35&&this.loaded(t),!n.mag||!t.drawn||t.load||s.n<=0||this.t<t.gap-.3||!Array.isArray(e.o)||!Array.isArray(e.d)||r.air>1)return!1;let o=u=>Array.isArray(u)&&u.length===3&&u.every(Number.isFinite);if(!o(e.o)||!e.d.length||e.d.length>(n.pel||1)||!e.d.every(o)||he(e.o[0]-r.x,e.o[1]-r.y,e.o[2]-r.z)>9)return!1;s.n--,t.gap=dn(t.gap,this.t)+n.gap,r.hat=!0,t.shotAt=this.t;let a=this.rewind(e.vt),l=[],c=new Map,h=[r.x,r.y+.8,r.z];for(let u of e.d){let f=he(...u)||1;u=u.map(d=>d/f);let p=this.P.ray(e.o,u,n.range+8),_=-1,M=!1;for(let d=0;d<this.birds.length;d++){let b=this.birds[d];if(d===t.body||b.dead||b.gone)continue;let v=this.P.hitBird(e.o,u,a?{...a[d],dead:!1}:b,e.pad?.07:.02);v&&v.t<p&&(p=v.t,_=d,M=v.head)}let m=[e.o[0]+u[0]*p,e.o[1]+u[1]*p,e.o[2]+u[2]*p];if(_>=0){let d=[m[0]-u[0]*.3,m[1]-u[1]*.3,m[2]-u[2]*.3];if(!this.P.sees(h,d)){let b=[d[0]-h[0],d[1]-h[1],d[2]-h[2]],v=he(...b),S=this.P.ray(h,b.map(U=>U/v),v);m[0]=h[0]+b[0]/v*S,m[1]=h[1]+b[1]/v*S,m[2]=h[2]+b[2]/v*S,_=-1}}if(l.push([Te(m[0]*100)/100,Te(m[1]*100)/100,Te(m[2]*100)/100,_>=0?1:p<n.range?0:2]),_>=0){let d=ge(1.25-p/n.range,.35,1),b=c.get(_)||{d:0,h:!1};b.d+=n.dmg*(M?n.head:1)*(n.pel?d:dn(.7,d)),b.h||=M,c.set(_,b)}}this.ev.push({t:"sh",i:t.body,w:t.slot,h:l});for(let[u,f]of c)this.hurt(u,f.d,t,f.h,h);this.scare(r.x,r.z,n.id==="smg"?11:15);for(let u of l)this.scare(u[0],u[2],4,.6);return this.heard(t),!s.n&&s.spare>0&&this.reload(t),!0}rewind(t){if(!Number.isFinite(t)||!this.hist.length)return null;let e=ge(t,this.clock()-700,this.clock()),n=null,s=1e9;for(let r of this.hist){let o=ds(r.t-e);o<s&&(s=o,n=r)}return n&&n.b.length===this.birds.length?n.b:null}clock(){return this.t*1e3}toss(t,e){let n=e.s|0,s=Ie[n],r=this.birds[t.body];if(!s||s.mag||!t.bag[n]||t.bag[n].n<=0||this.t<(t.tossT||0)||!Array.isArray(e.d)||e.d.length!==3||!e.d.every(Number.isFinite)||n===5&&(!t.drawn||t.slot!==5))return!1;t.tossT=this.t+s.gap-.05,t.bag[n].n--;let o=he(...e.d)||1,a=e.d.map(l=>l/o);if(n===0){let l=[],c=r.x+a[0]*2.6,h=r.z+a[2]*2.6;for(let u=0;u<12;u++){let f=this.R()*6.28,p=this.R()**.6*1.9,_=this.addGrain(c+Bi(f)*p,h+zi(f)*p);_&&l.push([_.id,Te(_.x*100)/100,Te(_.z*100)/100])}this.ev.push({t:"g",a:l,i:t.body}),t.seedT=this.t;for(let u of this.birds)!u.who&&!u.dead&&!u.air&&he(u.x-c,u.z-h)<16&&this.R()<.7&&(u.br={s:"idle",t:this.R()*.8,n:0,hub:[c,h]})}else{let l={id:this.gid++,x:r.x+zi(r.yaw)*.3,y:r.y+.9,z:r.z+Bi(r.yaw)*.3,vx:a[0]*13,vy:a[1]*13+3.6,vz:a[2]*13,t:ap,by:t.id};this.nades.push(l),this.ev.push({t:"nade",id:l.id,p:[l.x,l.y,l.z,l.vx,l.vy,l.vz].map(c=>Te(c*1e3)/1e3),i:t.body}),r.hat=!0}return!0}boom(t){this.ev.push({t:"boom",id:t.id,at:[Te(t.x*100)/100,Te(t.y*100)/100,Te(t.z*100)/100]});let e=this.ag.get(t.by);this.birds.forEach((n,s)=>{if(n.dead||n.gone)return;let r=he(n.x-t.x,n.y+.4-t.y,n.z-t.z);r<Su&&this.P.sees([t.x,t.y+.25,t.z],[n.x,n.y+.7,n.z])&&this.hurt(s,135*(1-r/Su)**.8,e||null,!1,[t.x,t.y,t.z])}),this.scare(t.x,t.z,34,.9)}hurt(t,e,n,s,r){let o=this.birds[t];if(o.dead||this.phase!=="live")return;let a=o.who&&this.ag.get(o.who);if(!a){this.ko(t,n,s);return}if(a.hp-=e,n&&n!==a&&n.alive!==void 0&&this.tell(n,{t:"mark",h:s?1:0,d:Te(e)}),a.hp<=0){this.ko(t,n,s);return}this.tell(a,{t:"hp",hp:Te(a.hp),from:[r[0],r[2]]}),a.bot&&(a.sus||={},n&&n.alive&&n!==a&&(a.sus[n.body]=3,(a.st!=="hunt"||a.foe!==n.body)&&this.hunt(a,n.body,.3)))}ko(t,e,n){let s=this.birds[t],r=s.who&&this.ag.get(s.who);s.dead=!0,s.deadT=this.t+7,s.armed=s.hat=!1,s.peck=s.coo=0,s.vx=s.vz=0,s.who=null,s.lp=0,s.fall=s.y>.05;let o=0;e&&e!==r?(r?(o=3,e.ko++):(o=-1,e.bad++),e.pts+=o):e&&e===r&&(e.pts-=1,o=-1),r&&(r.alive=!1,r.body=-1,r.drawn=!1,r.back=this.cfg.mode==="pts"?this.t+4:1/0,r.st="dead"),this.ev.push({t:"ko",i:t,by:e?.id||"",at:r?.id||"",h:n?1:0,p:o}),e&&!r&&this.tell(e,{t:"mark",h:0,d:0,bad:1}),r?(this.tell(r,{t:"dead",by:e?.id||"",back:this.cfg.mode==="pts"?4:0}),this.kos++,this.view()):e&&this.view()}toLobby(){for(let[t,e]of[...this.ag])e.bot||!e.on?this.ag.delete(t):(e.alive=!1,e.body=-1);this.on="lobby",this.birds=[],this.round=0,this.view()}tick(t){if(this.on!=="play")return;this.acc=Br(this.acc+t,.5);let e=0;for(;this.acc>=1/Cu-1e-6;)if(this.acc-=1/Cu,this.step(1/Cu),e++,this.on!=="play")return;e&&this.flush()}flush(){let t=this.birds.length,e=new Int16Array(t*ko);this.birds.forEach((r,o)=>{let a=o*ko;e[a]=Te(r.x*100),e[a+1]=Te(r.y*100),e[a+2]=Te(r.z*100),e[a+3]=Te(r.yaw*5e3),e[a+4]=this.flags(r)|r.w<<8,e[a+5]=Te(r.lp*5e3),e[a+6]=(this.hist.length,0)});let n=c1(new Uint8Array(e.buffer)),s=this.ev;this.ev=[],this.all({t:"s",n:Te(this.clock()),l:Te(this.left()*10)/10,b:n,...s.length?{e:s}:{}})}flags(t){return(t.air?Qn:0)|(t.peck>0?kr:0)|(t.dead?ks:0)|(t.armed?Vs:0)|(t.hat?kl:0)|(t.coo>0?Ho:0)}step(t){if(this.t+=t,this.phase==="end"){if(this.birds.forEach((s,r)=>this.live(s,r,t)),this.t>=this.next){if(this.round>=this.cfg.rounds)return this.finish();this.fill(),this.newRound()}return}if((this.feedT-=t)<=0&&(this.feedT=7+this.R()*6,this.grains.size<90&&this.feed()),!this.crate&&this.t>this.crateT){let[s,r]=this.spot(1.2);this.crate=[Te(s*10)/10,Te(r*10)/10],this.ev.push({t:"crate",at:this.crate})}for(let s of[...this.nades])this.P.ball(s,t/2),this.P.ball(s,t/2),(s.t-=t)<=0&&(this.nades.splice(this.nades.indexOf(s),1),this.boom(s));for(let s of this.ag.values()){if(!s.alive){s.on&&this.t>=s.back&&s.back!==1/0&&this.embody(s);continue}let r=this.birds[s.body];s.load&&this.t>=s.load&&this.loaded(s),r.hat&&!s.drawn&&this.t>s.hatT&&(r.hat=!1),s.bag[0].n<3&&this.t-(s.seedT||0)>14&&(s.bag[0].n++,s.seedT=this.t,this.tell(s,{t:"seed",n:s.bag[0].n})),this.crate&&he(r.x-this.crate[0],r.z-this.crate[1])<1.25&&r.y<1&&(Il(s.bag),s.hp=Br(100,s.hp+50),this.crate=null,this.crateT=this.t+30+this.R()*15,this.ev.push({t:"crate",at:null}),this.tell(s,{t:"bag",hp:s.hp})),s.bot&&this.think(s,r,t)}this.birds.forEach((s,r)=>this.live(s,r,t)),this.hist.push({t:this.clock(),b:this.birds.map(s=>({x:s.x,y:s.y,z:s.z,yaw:s.yaw,air:s.air,peck:s.peck>0}))}),this.hist.length>24&&this.hist.shift();let e=[...this.ag.values()].filter(s=>s.alive||s.grace>this.t),n=e.filter(s=>!s.bot).length;if(this.cfg.mode==="last"&&this.ag.size>1){if(e.length<=1)return this.endRound(e[0]);!n&&this.humans().length&&this.end-this.t>25&&(this.end=this.t+25)}this.t>=this.end&&!this.demo&&this.endRound(null)}endRound(t){this.cfg.mode==="last"&&t?(t.pts+=5,this.win=t.id):this.win=null,this.phase="end",this.next=this.t+9;for(let e of this.ag.values()){e.drawn=!1;let n=this.birds[e.body];n&&(n.armed=n.hat=!1)}this.view()}finish(){this.on="over",this.phase="";for(let t of this.ag.values())t.alive=!1,t.body=-1;this.view()}live(t,e,n){if(t.dead){if(t.y>0){let r=this.P.ground(t.x,t.z,t.y);t.vy=dn(-12,(t.vy||0)-16*n),t.y=dn(r,t.y+t.vy*n),t.y===r&&(t.vy=0)}if(this.t>t.deadT&&this.phase==="live"){let r=this.R()<.5?-1:1,o=this.R()<.5;Object.assign(t,{dead:!1,x:o?r*this.P.X:(this.R()*2-1)*this.P.X,z:o?(this.R()*2-1)*this.P.Z:r*this.P.Z,y:13+this.R()*4,vx:0,vy:0,vz:0,air:1,st:1,peck:0}),this.flyTo(t,...this.landing())}return}if(t.peck>0){let r=t.peck;t.peck-=n,t.bite&&r>.24&&t.peck<=.24&&(t.bite=!1,this.eat(t)),t.peck<=0&&(t.peck=0)}t.coo>0&&(t.coo-=n);let s=t.who&&this.ag.get(t.who);s&&!s.bot||s&&s.st!=="blend"||this.brain(t,n)}calm(t){t.br={s:t.air?"fly":"idle",t:.3+this.R()*1.5,n:0},t.air&&this.flyTo(t,...this.landing())}landing(t){for(let s=0;s<20;s++){if(this.R()<.3&&this.P.spots.length){let a=this.P.spots[Au(this.R()*this.P.spots.length)];if((!t||he(a[0]-t[0],a[2]-t[1])>22)&&!this.birds.some(l=>!l.dead&&he(l.x-a[0],l.z-a[2])<.9&&ds(l.y-a[1])<1))return a}let[r,o]=this.spot();if(!t||he(r-t[0],o-t[1])>20)return[r,0,o]}let[e,n]=this.spot();return[e,0,n]}flyTo(t,e,n,s){t.br={s:"fly",x:e,y:n,z:s,t:0,top:dn(n+2.5,5+this.R()*6),dn:!1}}wing(t,e,n){let s=t.br;s.t+=e;let r=s.x-t.x,o=s.z-t.z,a=he(r,o),l=t.y-s.y;!s.dn&&t.y<s.top&&s.t<3.2&&a>3?s.up=!0:s.dn?s.up=a>1.2&&l<a*.16+.25:(s.up=t.y<Br(s.top,s.y+a*.42)&&t.vy<1,a<l*2.9+1&&(s.dn=!0)),t.bump&&t.air&&(s.up=!0,s.bumps=(s.bumps||0)+1),a<.5&&l<.5&&(s.up=!1);let c=a<.06?0:ge(a/3.2,.1,1),h=t.bump?.7:0,u=r*c/(a||1),f=o*c/(a||1);if(this.P.move(t,{mx:u+f*h,mz:f-u*h,up:s.up,run:n},e),!t.air&&s.t>.3){if(a<2.4||s.t>9)return t.vx=t.vz=0,!0;if(t.st=dn(t.st,.3),s.dn=!1,s.top=t.y+4,s.t=0,s.n=(s.n||0)+1,s.n>3)return!0}if(s.t>12){let[p,_]=this.spot();Object.assign(s,{x:p,y:0,z:_,t:3.3,dn:!1,top:t.y+1})}return t.st=dn(t.st,.15),!1}brain(t,e){let n=t.br,s=this.R,r=this.P;if(n.scare!==void 0&&(n.scare-=e)<=0){this.flyTo(t,...this.landing(n.from)),t.peck=0;return}if(n.s==="fly"){this.wing(t,e,n.fast)&&(t.br={s:"idle",t:.5+s()*1.6,n:0});return}if(t.peck>0){r.move(t,{mx:0,mz:0},e);return}if(t.air){r.move(t,{mx:0,mz:0},e),t.air||(n.t=.4);return}if(n.s==="walk"){let p=n.x-t.x,_=n.z-t.z,M=he(p,_);if(n.t-=e,n.stk=t.bump?(n.stk||0)+e:0,M<(n.g?.46:.3)||n.t<=0||n.stk>.4){t.br={s:"idle",t:n.g&&M<.6?.02:s()*.8,n:n.g&&M<.6?1+(s()<.4)+(s()<.2):0,hub:n.hub};return}let m=p/M,d=_/M;for(let v of this.birds)if(v!==t&&!v.dead&&ds(v.y-t.y)<1){let S=t.x-v.x,U=t.z-v.z,C=he(S,U);C<.75&&C>.01&&(m+=S/C*(1-C/.75)*1.5,d+=U/C*(1-C/.75)*1.5)}let b=dn(1,he(m,d));r.move(t,{mx:m/b,mz:d/b,run:n.run,slow:n.slow},e);return}if(r.move(t,{mx:0,mz:0},e),(n.t-=e)>0)return;if(n.n>0){n.n--,this.peck(t),n.t=.05+s()*.3;return}let o=t.y>.5,a=s();if(o?a<.16:a<.013){this.flyTo(t,...this.landing());return}if(a>.955){t.coo=1.3,n.t=1.4+s();return}if(o){n.t=1+s()*3.5;return}if(a>.8){n.t=.8+s()*2.6;return}let l=null,c=a<.5?11:5;for(let p of this.grains.values()){let _=he(p.x-t.x,p.z-t.z)+s()*1.6;_<c&&(c=_,l=p)}let h=(p,_)=>{let M=Math.ceil(he(p-t.x,_-t.z)/.5);for(let m=1;m<=M;m++)if(r.inside(t.x+(p-t.x)*m/M,0,t.z+(_-t.z)*m/M,.3))return!1;return!0},u=.55+s()*.45,f=s()<.05;if(l&&h(l.x,l.z)){t.br={s:"walk",x:l.x,z:l.z,g:1,t:7,slow:u,run:f,hub:n.hub};return}for(let p=0;p<6;p++){let _=n.hub&&s()<.8?n.hub:null,M=_?Tp(_[0]-t.x,_[1]-t.z)+(s()-.5):t.yaw+(s()-.5)*(p<3?2.6:6.2),m=1+s()*(_?5:5.5),d=t.x+zi(M)*m,b=t.z+Bi(M)*m;if(r.free(d,b,.4)&&h(d,b)){t.br={s:"walk",x:d,z:b,t:6,slow:u,run:f},s()<.45&&(t.br.g=1);return}}n.t=.5}heard(t){let e=this.birds[t.body];for(let n of this.ag.values())if(n.bot&&n!==t&&n.alive){let s=this.birds[n.body],r=he(e.x-s.x,e.z-s.z);r<45&&this.P.sees([s.x,s.y+.85,s.z],[e.x,e.y+.7,e.z])&&(n.sus||={},n.sus[t.body]=dn(n.sus[t.body]||0,r<28?1.4:.9))}}hunt(t,e,n=1){let s=Ru[this.cfg.level];t.st="hunt",t.foe=e,t.lost=0,t.aim=s.react*(.7+this.R()*.6)*n+.25,t.err=s.err*2.4,t.side=this.R()<.5?1:-1,t.rest=0}think(t,e,n){let s=Ru[this.cfg.level],r=this.R,o=t.sus||={};if((t.lookT=(t.lookT||0)-n)<=0){t.lookT=.25;for(let v in o)(o[v]-=.02)<=0&&delete o[v];let b=[e.x,e.y+.85,e.z];this.t>this.open&&this.birds.forEach((v,S)=>{if(S===t.body||v.dead||v.gone){v.dead&&delete o[S];return}let U=he(v.x-e.x,v.y-e.y,v.z-e.z);if(U>42||!this.P.sees(b,[v.x,v.y+.75,v.z]))return;let C=U<14?1:.5,x=0;v.hat&&(x+=(.1+s.sharp*.55)*C);let w=v.spd??he(v.vx,v.vz);!v.air&&w>3.4&&(x+=.05*s.sharp*C);let y=t.mem||={},g=y[S]||={x:v.x,z:v.z,t:this.t};he(g.x-v.x,g.z-v.z)>.25||v.peck>0||v.air?(g.x=v.x,g.z=v.z,g.t=this.t):this.t-g.t>9&&(x+=.035*s.sharp*C),x&&(o[S]=(o[S]||0)+x)})}if(t.st==="blend"){if(this.t>this.open+4)for(let b in o){let v=this.birds[b];if(o[b]>s.thr&&v&&!v.dead&&he(v.x-e.x,v.z-e.z)<38&&!e.air){this.hunt(t,+b),e.br={s:"idle",t:1,n:0};break}}return}let a=this.birds[t.foe],l=[e.x,e.y+.82,e.z];if(!a||a.dead){t.wait=(t.wait||0)+n,this.P.move(e,{mx:0,mz:0},n),t.wait>.7+r()*.4&&(t.wait=0,delete o[t.foe],this.leave(t,e));return}let c=[a.x,a.y+.5,a.z],h=he(c[0]-l[0],c[1]-l[1],c[2]-l[2]),u=this.P.sees(l,c),f=Tp(a.x-e.x,a.z-e.z);if(t.lost=u?0:t.lost+n,t.lost>3.2)return delete o[t.foe],this.leave(t,e);let p=h<11&&t.bag[3].n+t.bag[3].spare>0?3:h>24&&t.bag[4].n+t.bag[4].spare>0?4:h<24&&t.bag[2].n+t.bag[2].spare>0&&t.aim>0?t.lean??=r()<.5?2:1:1;t.drawn?!t.bag[t.slot].n&&!t.load&&(t.bag[t.slot].spare>0?this.reload(t):this.act(t,{t:"draw",s:1})):this.act(t,{t:"draw",s:p}),t.aim-=n,t.err+=(s.err-t.err)*n*1.6;let _=Ie[t.slot];e.lp=Math.asin(ge((c[1]-l[1])/dn(h,.1),-1,1)),(t.turnT=(t.turnT||0)-n)<=0&&(t.turnT=.5+r()*.9,r()<.4&&(t.side*=-1),t.go=h>16?.7:h<6?-.7:(r()-.4)*.6),e.bump&&(t.side*=-1);let M=zi(f)*t.go+Bi(f)*t.side*.75,m=Bi(f)*t.go-zi(f)*t.side*.75,d=dn(1,he(M,m));if(this.P.move(e,{mx:M/d,mz:m/d,face:f,run:u?this.cfg.level>0&&r()<.5:!0,up:t.hop>this.t},n),r()<n*.12*(1+this.cfg.level)&&(t.hop=this.t+.5),u&&t.aim<=0&&ds(Mn(e.yaw-f))<.25&&this.t>=t.gap&&this.t>=t.rest&&!t.load&&t.bag[t.slot].n>0&&_.mag){let b=t.err*(1+(a.spd??he(a.vx,a.vz))*.1)*(e.air?1.8:1),v=()=>(r()+r()+r()-1.5)*1.15,S=[(c[0]-l[0])/h,(c[1]-l[1])/h,(c[2]-l[2])/h],U=[],C=v()*b,x=v()*b;for(let w=0;w<(_.pel||1);w++){let y=C+(_.pel?v()*_.spread:0),g=x+(_.pel?v()*_.spread:0);U.push([S[0]+Bi(f)*y,S[1]+g,S[2]-zi(f)*y])}this.fire(t,{o:l,d:U}),_.auto?r()<.16&&(t.rest=this.t+.35+r()*.5):t.rest=this.t+_.gap+.15+r()*(.55-this.cfg.level*.15)}}leave(t,e){t.st="blend",t.foe=-1,t.lean=void 0,this.act(t,{t:"hide"}),e.lp=0,this.R()<.75?this.flyTo(e,...this.landing([e.x,e.z])):e.br={s:"idle",t:1.5,n:1}}};var{hypot:Vr,abs:Ap,max:vM,min:Vl,sign:Cp}=Math;function Rp({P:i,cv:t,playing:e,onPress:n,onDevice:s,menu:r}){let o={x:0,y:0,dx:0,dy:0,run:!1,fly:!1,fire:!1,aim:!1,dev:matchMedia("(pointer:coarse)").matches?"touch":"mouse",sens:1,pad:null},a=new Set,l={x:0,y:0,run:!1,fly:!1,fire:!1,aim:!1},c={x:0,y:0,run:!1,fly:!1,fire:!1,aim:!1},h={fire:!1,aim:!1},u=P=>{o.dev!==P&&(o.dev=P,c.x=c.y=0,s(P))},f={KeyE:"peck",KeyQ:"swap",KeyR:"load",KeyF:"coo",Tab:"board",Digit1:"s0",Digit2:"s1",Digit3:"s2",Digit4:"s3",Digit5:"s4",Digit6:"s5",KeyM:"pause"};addEventListener("keydown",P=>{if(!P.target.matches?.("input")){if(!e()){["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(P.code)?(P.preventDefault(),r.move(P.code==="ArrowRight"?1:P.code==="ArrowLeft"?-1:0,P.code==="ArrowDown"?1:P.code==="ArrowUp"?-1:0)):P.code==="Escape"&&r.back();return}u("mouse"),["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(P.code)&&P.preventDefault(),!P.repeat&&(a.add(P.code),f[P.code]&&n(f[P.code],!0),P.code==="Escape"&&!document.pointerLockElement&&n("pause",!0))}}),addEventListener("keyup",P=>{a.delete(P.code),P.code==="Tab"&&n("board",!1)}),addEventListener("blur",()=>{a.clear(),h.fire=h.aim=!1});let p=!1,_=0;t.addEventListener("mousedown",P=>{if(!(!e()||P.sourceCapabilities?.firesTouchEvents)){if(u("mouse"),!document.pointerLockElement){p=!0;try{t.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(t.requestPointerLock)return}P.button===0&&(h.fire=!0,n("fire",!0)),P.button===2&&(h.aim=!0,n("aim",!0))}}),addEventListener("mouseup",P=>{p=!1,P.button===0&&(h.fire=!1),P.button===2&&(h.aim=!1)}),addEventListener("contextmenu",P=>{P.target.matches?.("input")||P.preventDefault()}),addEventListener("mousemove",P=>{if(!e()||!(document.pointerLockElement||p))return;let V=Vr(P.movementX,P.movementY),z=V>130&&_<14;_=V,!(z||V>700)&&(o.dx+=P.movementX*.0022*o.sens,o.dy+=P.movementY*.0022*o.sens)}),addEventListener("wheel",P=>{e()&&n(P.deltaY>0?"next":"prev",!0)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement||(h.fire=h.aim=!1,e()&&o.dev==="mouse"&&n("pause",!0))});let M=document.getElementById("joy"),m=M.firstElementChild,d=new Map,b=null,v=()=>.0062*o.sens,S=58,U=(P,V,z)=>{if(P.pointerType==="mouse")return!1;u("touch");let[K,O]=i(P);return d.set(P.pointerId,{kind:V,act:z,x:K,y:O,x0:K,y0:O}),!0};t.addEventListener("pointerdown",P=>{if(!e()||P.pointerType==="mouse")return;let[V]=i(P),z=o.W();V<z*.42&&![...d.values()].some(K=>K.kind==="joy")?(U(P,"joy"),C(P)):U(P,"look")}),M.addEventListener("pointerdown",P=>{e()&&(P.preventDefault(),![...d.values()].some(V=>V.kind==="joy")&&U(P,"joy")&&C(P))});let C=P=>{let[V,z]=i(P);b||=o.joyAt();let K=V-b[0],O=z-b[1],B=Vr(K,O),Z=Vl(1,B/S);l.run=B>S*1.45,M.classList.toggle("run",l.run),B>8?(l.x=K/B*Z,l.y=-O/B*Z):l.x=l.y=0;let X=Vl(B,S*1.05)/(B||1);m.style.transform=`translate(${K*X}px,${O*X}px)`};document.querySelectorAll("[data-t]").forEach(P=>{P.addEventListener("pointerdown",V=>{if(!e())return;V.preventDefault(),V.stopPropagation();let z=P.dataset.t;if(V.pointerType==="mouse"){n(z,!0);return}U(V,"btn",z),P.classList.add("dn"),(z==="fire"||z==="fly")&&(l[z]=!0),z==="aim"&&(l.aim=!l.aim,P.classList.toggle("on",l.aim)),n(z,!0)})}),addEventListener("pointermove",P=>{let V=d.get(P.pointerId);if(!V)return;if(V.kind==="joy")return C(P);let[z,K]=i(P);(V.kind==="look"||V.act==="fire"||V.act==="aim")&&(o.dx+=(z-V.x)*v(),o.dy+=(K-V.y)*v()),V.x=z,V.y=K});let x=P=>{let V=d.get(P.pointerId);V&&(d.delete(P.pointerId),V.kind==="joy"&&(l.x=l.y=0,l.run=!1,b=null,m.style.transform="",M.classList.remove("run")),V.kind==="btn"&&([...d.values()].some(z=>z.act===V.act)||((V.act==="fire"||V.act==="fly")&&(l[V.act]=!1),document.querySelectorAll(`[data-t=${V.act}]`).forEach(z=>z.classList.remove("dn"))),V.act==="board"&&n("board",!1)))};addEventListener("pointerup",x),addEventListener("pointercancel",x),o.unaim=()=>{l.aim=!1,document.querySelector("[data-t=aim]")?.classList.remove("on")},o.reset=()=>{a.clear(),d.clear(),b=null,l.x=l.y=0,l.run=l.fly=l.fire=!1,o.unaim(),h.fire=h.aim=!1,m.style.transform="",o.dx=o.dy=0,y=new Set(w),o.fire=o.fly=o.aim=!1,document.querySelectorAll(".dn").forEach(P=>P.classList.remove("dn"))};let w=new Set,y=new Set,g=!1,E=0,L=0,I=(P,V,z=.14)=>{let K=Vr(P,V);if(K<z)return[0,0];let O=Vl(1,(K-z)/(.95-z))/K;return[P*O,V*O]},D={1:"swap",2:"load",3:"coo",4:"prev",5:"next",8:"board",9:"pause",11:"board",12:"s0",13:"s5",17:"board"};function H(P){let V=[...navigator.getGamepads?.()||[]].find(et=>et&&et.connected&&(et.mapping==="standard"||et.buttons.length>=12));if(o.pad=V||null,!V){o.dev==="pad"&&u(matchMedia("(pointer:coarse)").matches?"touch":"mouse"),c.x=c.y=0,c.fly=c.fire=c.aim=c.run=!1;return}let z=new Set;V.buttons.forEach((et,j)=>{(et.pressed||et.value>.35)&&z.add(j)});let[K,O]=I(V.axes[0]||0,V.axes[1]||0),[B,Z]=I(V.axes[2]||0,V.axes[3]||0,.1);if((z.size||K||O||B||Z)&&o.dev!=="pad"){u("pad"),w=z,y=new Set(z),L=0;return}let X=et=>z.has(et)&&!w.has(et),Y=et=>!z.has(et)&&w.has(et);for(let et of[...y])z.has(et)||y.delete(et);let tt=et=>z.has(et)&&!y.has(et);if(o.dev==="pad")if(e()){c.x=K,c.y=-O,X(10)&&(g=!g),Vr(K,O)<.4&&(g=!1),c.run=g,c.fly=tt(0),c.fire=tt(7),c.aim=tt(6);let et=Vr(B,Z),j=et*et*.75+et*.25;et&&(o.dx+=B/et*j*3.5*P*o.sens,o.dy+=Z/et*j*2.3*P*o.sens),X(7)&&n("fire",!0),X(6)&&n("aim",!0),X(0)&&n("fly",!0);for(let mt in D)X(+mt)&&n(D[mt],!0),D[mt]==="board"&&Y(+mt)&&n("board",!1)}else{c.x=c.y=0,c.fly=c.fire=c.aim=!1;let et=z.has(15)?1:z.has(14)?-1:Ap(K)>.55?Cp(K):0,j=z.has(13)?1:z.has(12)?-1:Ap(O)>.55?Cp(O):0,mt=et*10+j;mt!==L?(L=mt,E=.38,mt&&r.move(j?0:et,j)):mt&&(E-=P)<=0&&(E=.13,r.move(j?0:et,j)),X(0)&&(y.add(0),r.ok()),X(1)&&(y.add(1),r.back()),X(9)&&(y.add(9),r.start())}w=z}return o.buzz=(P,V=.5,z=.3)=>{if(o.dev==="pad")try{o.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:P,strongMagnitude:V,weakMagnitude:z})?.catch?.(()=>{})}catch{}else if(o.dev==="touch")try{navigator.vibrate?.(Vl(60,P/3))}catch{}},o.tick=P=>{H(P);let V=(a.has("KeyD")||a.has("ArrowRight")?1:0)-(a.has("KeyA")||a.has("ArrowLeft")?1:0),z=(a.has("KeyW")||a.has("ArrowUp")?1:0)-(a.has("KeyS")||a.has("ArrowDown")?1:0),K=Vr(V,z)||1,O=o.dev==="pad"?c:o.dev==="touch"?l:null;O?(o.x=O.x,o.y=O.y,o.run=O.run,o.fly=O.fly,o.fire=O.fire,o.aim=O.aim):(o.x=V/K,o.y=z/K,o.run=a.has("ShiftLeft")||a.has("ShiftRight"),o.fly=a.has("Space"),o.fire=h.fire,o.aim=h.aim)},o}var Ip={flap:[[.1,1],[1.22,.9],[2.24,1]],burst:[[3.36,.9],[4.38,.75]],coo:[[5.25,.95],[6.32,.95],[7.39,1.9]],rev:[[9.41,.8]],smg:[[10.33,.3]],shot:[[10.75,1.05]],snip:[[11.92,1.7]],boom:[[13.74,2.9]],load1:[[16.76,.5],[17.38,.5]],load2:[[18,.5]],bolt:[[18.62,.95]],dry:[[19.69,.18]],pin:[[19.99,.5]],seed:[[20.61,.9]],peck:[[21.63,.055],[21.805,.055],[21.98,.055],[22.155,.055]],thud:[[22.33,.5]],puff:[[22.95,.4],[23.47,.35]],crate:[[23.94,.55]],ric:[[24.61,.5],[25.23,.45]],ding:[[25.8,1.7]]};var De,Xo,Gs,Go,Hs,Hl,qo=!1,Iu=!1,Pp={},u1=1,f1={flap:.3,burst:.34,coo:.42,rev:.85,smg:.55,shot:.95,snip:1,boom:1.1,load1:.5,load2:.5,bolt:.5,dry:.4,pin:.5,seed:.5,peck:.3,thud:.6,puff:.55,crate:.7,ric:.3,ding:.45},d1={flap:.12,peck:.04,smg:.05,coo:.25,ric:.06},Lp=async i=>{let t=await fetch(`snd/${i}.mp3?v=${u1}`);if(!t.ok)throw Error(i);return De.decodeAudioData(await t.arrayBuffer())};function ps(){if(!De){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;De=new i,Go=De.createDynamicsCompressor(),Go.threshold.value=-14,Go.ratio.value=5,Gs=De.createGain(),Gs.gain.value=qo?0:1,Gs.connect(Go),Go.connect(De.destination),Hl=De.createGain(),Hl.gain.value=.16,Hl.connect(Gs)}De.state!=="running"&&!document.hidden&&De.resume().catch(()=>{}),!Iu&&(!Xo||!Hs)&&(Iu=!0,(async()=>{try{if(Xo||=await Lp("fx"),!Hs){let i=await Lp("air");Hs=De.createBufferSource(),Hs.buffer=i,Hs.loop=!0,Hs.connect(Hl),Hs.start()}}catch{}Iu=!1})())}function xi(i,t=1,e=0,n=0,s=1){if(!Xo||qo||t<.015||De.state!=="running")return;let r=De.currentTime,o=Ip[i];if(!o||r-(Pp[i]??-9)<(d1[i]||.02))return;Pp[i]=r;let[a,l]=o[Math.floor(Math.random()*o.length)],c=De.createBufferSource(),h=De.createGain();c.buffer=Xo,c.playbackRate.value=s*(.96+Math.random()*.08),h.gain.value=t*(f1[i]||.5),c.connect(h);let u=h;if(n>.15){let f=De.createBiquadFilter();f.type="lowpass",f.frequency.value=9e3*(1-n)**1.5+700,u.connect(f),u=f}if(e&&De.createStereoPanner){let f=De.createStereoPanner();f.pan.value=Math.max(-1,Math.min(1,e))*.85,u.connect(f),u=f}u.connect(Gs),c.start(0,a,l+.03)}var Wo=window.Aswat;Wo&&(Wo.muted=()=>qo,addEventListener("load",()=>Wo.load(["join","clap","tap"])));var tn=(i,t)=>{try{Wo?.play(i,t)}catch{}},Pu=i=>{qo=i,i&&Wo?.hush?.(),Gs&&Gs.gain.setTargetAtTime(i?0:1,De.currentTime,.03)},Gl=()=>qo,Dp=()=>!!Xo&&De?.state==="running";document.addEventListener("visibilitychange",()=>{De&&(document.hidden?De.suspend():De.resume().catch(()=>{}))});var Np=new URLSearchParams(location.search),Wl=["localhost","127.0.0.1"].includes(location.hostname)?Np.get("ps"):null,Fp="hamam-ksa-",Op=()=>{if(!Wl)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[i,t]=Wl.split(":");return{host:i,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},Up=null,zp=()=>Up||=new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src="vendor/peerjs.min.js?v=1",e.onload=i,e.onerror=()=>{Up=null,t()},document.head.append(e)}),Lu=i=>location.origin+location.pathname+"?r="+i+(Wl?"&ps="+Wl:""),ki=(Np.get("r")||"").replace(/\D/g,"").slice(0,5),Du=1,Uu=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function Bp({room:i,onHi:t,onMsg:e,onDrop:n,onNet:s}){let r=new Map,o=null,a=!1,l=()=>{a||zp().then(()=>{a||(o=new window.Peer(Fp+i,Op()),o.on("open",()=>s("")),o.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let f=()=>{let p=r.get(u);r.delete(u),p?.id&&![...r.values()].some(_=>_.id===p.id)&&n(p.id)};u.on("data",p=>{let _=r.get(u);if(!(!_||!p||typeof p!="object")&&(_.at=Date.now(),p.t!=="p"))if(p.t==="hi"){let M=String(p.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(M))return;let m=Uu(M);p.id=m;let d=t(m,p);if(d){u.send({t:"no",m:d});return}for(let[b,v]of[...r])b!==u&&v.id===m&&r.delete(b);_.id=m,e(m,p)}else if(p.t==="bye"){let M=_.id;_.id=null,M&&n(M,1)}else _.id&&e(_.id,p)}),u.on("close",f),u.on("error",f)}),o.on("disconnected",()=>setTimeout(()=>{try{o.destroyed||o.reconnect()}catch{}},1500)),o.on("error",u=>{if(u.type==="unavailable-id"){s("نجهّز الغرفة…");try{o.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("النت ضعيف، نحاول مرة ثانية…")}))}).catch(()=>{s("النت ضعيف، نحاول مرة ثانية…"),setTimeout(l,3e3)})};l();let c=(u,f)=>{try{u.open&&u.send(f)}catch{}},h=setInterval(()=>{for(let[u,f]of[...r])if(Date.now()-f.at>15e3){r.delete(u);try{u.close()}catch{}f.id&&![...r.values()].some(p=>p.id===f.id)&&n(f.id)}else c(u,{t:"p"})},4e3);return{to:(u,f)=>{for(let[p,_]of r)_.id===u&&c(p,f)},all:(u,f)=>{for(let[p,_]of r)_.id&&_.id!==f&&c(p,u)},close(){for(let u of r.keys())c(u,{t:"end"});a=!0,clearInterval(h),setTimeout(()=>{try{o.destroy()}catch{}},400)}}}function kp({room:i,hello:t,onMsg:e,onNet:n,onEnd:s}){let r=null,o=null,a=0,l=null,c=!1,h=0,u=(d=2500)=>{if(!c){if(l){if(d)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let b=o;o=null;try{b&&b.close()}catch{}if(h||!d)try{r&&r.destroy()}catch{}_()},d)}},f=()=>{h++,a=Date.now(),n(h>1?"لقينا الغرفة وما قدرنا نوصلها. جرّبوا نفس الواي فاي. نحاول…":"النت بطيء، نحاول مرة ثانية…"),u()},p=d=>{if(!c){c=!0,clearInterval(M);try{r.destroy()}catch{}s(d)}},_=()=>{c||zp().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(Op()),r.on("error",b=>{n(b.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز. نحاول…":"النت ضعيف، نحاول مرة ثانية…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let d=()=>{let b=r.connect(Fp+i,{reliable:!0,serialization:"json"});if(!b)return u();o=b,a=Date.now(),b.on("open",()=>{b.was=1,h=0,a=Date.now(),n(""),b.send({t:"hi",...t()})}),b.on("data",v=>{if(a=Date.now(),!(!v||v.t==="p")){if(v.t==="no")return p(v.m);if(v.t==="end")return p("صاحب الغرفة قفلها.");e(v)}}),b.on("close",()=>{o===b&&!c&&!l&&(b.was&&n("صاحب الغرفة طلع، ننتظره…"),u())}),b.on("error",()=>{o===b&&!c&&!l&&!b.was&&f()})};r.open?d():r.once("open",d)}).catch(()=>{n("النت ضعيف، نحاول مرة ثانية…"),u()})},M=setInterval(()=>{try{o?.open&&o.send({t:"p"})}catch{}if(o&&!o.open&&!o.was&&!l&&a&&Date.now()-a>11e3)return f();a&&Date.now()-a>14e3&&(a=Date.now(),n("صاحب الغرفة طلع، ننتظره…"),u())},4e3),m=()=>{!c&&!document.hidden&&!o?.open&&Date.now()-a>1500&&u(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),n("ندخلك الغرفة…"),_(),{send:d=>{try{if(o?.open)return o.send(d),!0}catch{}return!1},close(){try{o?.open&&o.send({t:"bye"})}catch{}setTimeout(()=>p(""),200)}}}var{min:nn,max:sn,abs:ni,ceil:m1,hypot:ii,sin:pn,cos:bn,atan2:g1,PI:qr,exp:Jo,tan:Ou,atan:NM,random:Xe,floor:Zp,round:Wr,sqrt:x1}=Math,ut=i=>document.getElementById(i),_s=ut("app"),$p=["localhost","127.0.0.1"].includes(location.hostname),Ce={get(i,t){try{return JSON.parse(localStorage.getItem("hamam-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("hamam-"+i,JSON.stringify(t))}catch{}},del(i){try{localStorage.removeItem("hamam-"+i)}catch{}}},Me=(i,t)=>{i=typeof i=="string"?ut(i):i,i.hidden===!!t&&(i.hidden=!t)},Ye=(i,t)=>{i.textContent!==t&&(i.textContent=t)},me=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Be=()=>performance.now()/1e3,_1=i=>String(i).padStart(2,"0"),Ko=Ce.get("id","");/^p-[a-z0-9]{10,24}$/.test(Ko)||(Ko="p-"+[...crypto.getRandomValues(new Uint8Array(16))].map(i=>(i%36).toString(36)).join(""),Ce.set("id",Ko));var Ae=Uu(Ko),ra=ut("cv"),qe=new nl({canvas:ra,antialias:!0,powerPreference:"high-performance"});qe.toneMapping=lu;qe.toneMappingExposure=1;qe.shadowMap.enabled=!0;qe.shadowMap.type=au;var _i=new Rr,Yt=new ln(58,1,.06,1200),Gn=Ol(fn),mn=(i=0,t=0,e=0)=>new F(i,t,e),zu,Ne,vi,Gi=1,ti=1,Hr=!1,Jp=0,jo=Ce.get("scale",1),$l=1,y1=i=>Hr?[i.clientY,Jp-i.clientX]:[i.clientX,i.clientY],kt=null,Zt=null,Ys=null,Oe="",Si=null,$e=!1,bi=!1,$u=!1,pt=null,Ze=-1,Mi=100,Ju=0,Ku=0,Bu=0,Jl=0,Fe=null,ae=null,Kp=0,Gr=0,ms=null,An=null,Ws=0,ku=0,ct={slot:1,last:1,drawn:!1,bag:No(),gap:0,load:0,bloom:0,toss:0},lt={yaw:.6,pitch:-.12,kick:0,d:2.9,off:0,fov:58,y:0,shake:0,eye:0},Zr=()=>kt?.on==="play"&&kt.phase==="live",Wi=()=>kt?.on==="play",jl=()=>Wi()&&!$e&&!bi&&ut("turn").hidden;var gs=i=>kt?.ps.find(t=>t.id===i)?.name||"حمامة",Xi=i=>{Zt&&!Si||Zt?Zt.msg(Ae,i):Ys?.send(i)},xe=[],Hn=[],xs=0,yi=null,Qo=0,ta=[],jp=0,Qp=!0,v1=()=>{Hn.length=0,ta=[],yi=null,Qo=0};function tm(i){for(xs=i.length;xe.length<xs;){let t={m:dp(0),s:{sp:0,vy:0,turn:0},f:0,x:0,y:0,z:0,yaw:0,sp:0,vy:0,turn:0,lt:Xe()*2,ly:0,lp:0,tl:0,ft:0};t.m.mesh.matrixAutoUpdate=!0,_i.add(t.m.mesh),xe.push(t)}xe.forEach((t,e)=>{t.m.mesh.visible=e<xs,e<xs&&(t.m.setCoat(+i[e]),t.m.wear(!1,0),t.m.snap(),t.fresh=!0,t.f=0,t.fell=!1)})}function M1(i){let t=i.n,e=performance.now(),n=e-t;yi===null||ni(n-yi)>400?(yi=n,Qo=0):(Qo+=(nn(120,ni(n-yi))-Qo)*.06,yi+=(n-yi)*(n<yi?.25:.03));let s=Ep(i.b),r=new Int16Array(s.buffer,0,s.length>>1);if(!(r.length<xs*ko)&&!(Hn.length&&t<=Hn.at(-1).n)&&(Hn.push({n:t,q:r}),Hn.length>40&&Hn.shift(),i.e))for(let o of i.e)o.t==="sh"&&o.i===Ze&&pt?nm(o,!0):ta.push({n:t,e:o})}var S1=()=>yi===null?0:performance.now()-yi-(Qp?42:ge(75+Qo*2.2,85,240)),b1=mn(0,1,0),ve=mn(),ea=mn(),w1=(i,t,e,n)=>{if(ni(t)>1.1||ni(n)>1.1)return!1;let s=pn(i.yaw),r=bn(i.yaw),o=lt.eye>.5?.8:1.15;return((t*r-n*s)/(.52*o))**2+((e+.5)/(.72*o))**2+((t*s+n*r)/(.85*o))**2<1};function T1(i){let t=jp=S1();for(;ta.length&&ta[0].n<=t;)nm(ta.shift().e);for(;Hn.length>2&&Hn[1].n<=t;)Hn.shift();let e=Hn[0],n=Hn[1]||e;if(!e)return;let s=n===e?0:ge((t-e.n)/(n.n-e.n),0,1.15),r=sn(.001,(n.n-e.n)/1e3),o=lt.fov/58,a=Yt.position,l=1-Jo(-i*14);for(let c=0;c<xs;c++){let h=xe[c],u=c*ko,f=e.q,p=n.q,_=c===Ze&&pt,M,m,d=0;if(_){let E=pt;h.x=E.x,h.y=E.y,h.z=E.z,h.yaw=E.yaw,h.sp=ii(E.vx,E.vz),h.vy=E.vy,h.turn=E.turn||0,M=(E.air?Qn:0)|(pt.peck>0?kr:0)|(ct.drawn?Vs:0)|(ct.drawn||ct.hat>Be()?kl:0)|(pt.coo>0?Ho:0),m=ct.slot,d=ct.drawn?lt.pitch+lt.kick:0}else{let E=f[u]/100,L=f[u+1]/100,I=f[u+2]/100,D=p[u]/100,H=p[u+1]/100,P=p[u+2]/100,V=h.fresh||ii(D-E,H-L,P-I)>3,z=V?1:s;h.x=E+(D-E)*z,h.y=L+(H-L)*z,h.z=I+(P-I)*z;let K=f[u+3]/5e3,O=Mn(p[u+3]/5e3-K);h.yaw=Mn(K+O*z),V?(h.sp=h.vy=h.turn=0,h.m.snap()):(h.sp+=(ii(D-E,P-I)/r-h.sp)*l,h.vy+=((H-L)/r-h.vy)*l,h.turn+=(O/r-h.turn)*l),M=p[u+4]&255,m=p[u+4]>>8,d=p[u+5]/5e3}let b=h.x-a.x,v=h.y-a.y,S=h.z-a.z,U=ii(b,v,S),C=h.fresh?M:h.f;h.fresh=!1,h.f=M;let x=E=>M&E&&!(C&E);x(Qn)?(Sn(Xe()<.5?"burst":"flap",h,_?.8:1,30),h.y<1&&U<16&&Ne.dust(ve.set(h.x,h.y,h.z)),h.ft=.5):M&Qn&&!(M&ks)&&h.vy>-1.5&&(h.ft-=i)<=0&&(h.ft=.55+Xe()*.3,Sn("flap",h,_?.55:.7,22)),x(kr)&&Sn("peck",h,_?.8:.7,9),x(Ho)&&Sn("coo",h,.9,20),C&Qn&&!(M&Qn)&&!(M&ks)&&U<12&&h.y<1&&Ne.dust(ve.set(h.x,h.y,h.z));let w=h.sp<.15&&!(M&(Qn|kr|ks|Vs));if(w){if((h.lt-=i)<=0){h.lt=.35+Xe()*2.1;let E=Xe();h.ly=(Xe()-.5)*2,h.lp=E<.25?.45:(Xe()-.5)*.3,h.tl=Xe()<.3?(Xe()-.5)*1.2:0}}else h.ly=h.lp=h.tl=0;let y=h.s;y.sp=h.sp,y.vy=h.vy,y.turn=h.turn,y.air=!!(M&Qn),y.peck=M&kr?1:0,y.dead=!!(M&ks),y.aim=!!(M&Vs),y.coo=!!(M&Ho),y.ly=h.ly,y.lp=M&Vs?d:h.lp,y.tilt=h.tl,y.puff=w&&h.lt>1.6?1:0,h.m.e.load=_&&ct.load?pn(nn(1,sn(0,1-(ct.load-Be())/Ie[ct.slot].load))*qr):0,h.m.wear(!!(M&kl),M&Vs?m:0);let g=h.m.mesh;g.position.set(h.x,h.y,h.z),g.rotation.y=h.yaw,h.d=U,h.m.far(U*o>11),g.visible=_?!(lt.eye>.5||lt.now<.7):!(Wi()&&w1(h,b,v,S)),h.m.pose(y,i)}}var Xl=mn();function Sn(i,t,e=1,n=40,s=1){let r=t.x-Yt.position.x,o=t.y-Yt.position.y,a=t.z-Yt.position.z,l=ii(r,o,a);l>n*3||(Xl.setFromMatrixColumn(Yt.matrixWorld,0),xi(i,e/(1+(l/n*2.2)**2),l<1?0:(r*Xl.x+o*Xl.y+a*Xl.z)/l,ge(l/(n*2.4),0,.9),s))}var ei=[],Xs=mn(),E1={1:"rev",2:"smg",3:"shot",4:"snip"},Zl=[],ju=(i,t)=>{let e=i?.m.gun;return e?(i.m.mesh.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),t.copy(e.tip).applyMatrix4(e.matrixWorld)):t.set(i.x,i.y+.8,i.z)};function em(i,t,e,n){let s=xe[i];if(!s)return;s.m.e.kick=1,ju(s,Xs);let r=ve.copy(e).sub(Xs);r.lengthSq()<.01&&r.set(pn(s.yaw),0,bn(s.yaw)),r.normalize(),n&&lt.eye>.5||Ne.muzzle(Xs,r,t),Sn(E1[t],s,1,t===4?70:48),t===4&&n&&setTimeout(()=>pt&&Sn("bolt",pt,.7),380)}function nm(i,t){if(i.t==="g"){for(let n of i.d||[])Ne.dropGrain(n);let e=i.i!==void 0&&xe[i.i];for(let[n,s,r]of i.a||[])Ne.addGrain(n,s,r,e?mn(e.x,e.y+.7,e.z):mn(s,9,r));e&&Sn("seed",e,.8,16)}else if(i.t==="sh"){if(!xe[i.i])return;if(!t){em(i.i,i.w,ea.set(...i.h[0]),!1),ju(xe[i.i],Xs);let n=i.w===3?3:1;for(let s=0;s<nn(n,i.h.length);s++)Ne.streak(Xs,ea.set(...i.h[s]))}let e=0;for(let n of i.h)if(ve.set(n[0],n[1],n[2]),n[3]===1)Ne.smoke(ve,.12,.5,.3,"#f2f2f2",.6);else if(n[3]===0){let s=ea.set(xe[i.i].x,xe[i.i].y+.8,xe[i.i].z),r=ve.clone().sub(s),o=r.length();if(o>.05){r.divideScalar(o);let a=ve.clone().addScaledVector(r,-.4);Gn.ray([a.x,a.y,a.z],[r.x,r.y,r.z],1.2),Gn.hit.t<1.1&&Ne.strike(ve.clone(),Gn.hit.n.slice(),ve.y<.05),e++||Sn("ric",ve,.6,14)}}}else if(i.t==="ko"){let e=xe[i.i];if(e&&(Ne.feathers(ve.set(e.x,e.y+.5,e.z),e.m.coat,i.at?30:18,i.at?1.25:1),Sn("puff",e,1,30),setTimeout(()=>Sn("thud",e,.7,16),230)),!Wi())return;let n=i.by,s=i.at;n&&s&&n!==s?Nu([gs(n)," طيّح ",gs(s)],n===Ae||s===Ae):s?Nu([gs(s)," طاح بقنبلته"],s===Ae):n&&Nu([gs(n)," طيّح حمامة بريئة"],n===Ae),n===Ae&&s&&s!==Ae?(Gr++,si(Gr>1?`${gs(s)} برّا. ${["","","ثنتين ورا بعض","ثلاث ورا بعض","أربع ورا بعض"][nn(4,Gr)]}`:`طيّحت ${gs(s)}، زادك 3`,"good"),Bt.buzz(160,.8,.5)):n===Ae&&!s&&(Gr=0,si("هذي حمامة بريئة، نقصك 1","bad"))}else if(i.t==="nade"){let e=Zl.find(n=>!n.visible);if(!e)return;e.visible=!0,ei.push({id:i.id,o:e,t:0,acc:0,b:{x:i.p[0],y:i.p[1],z:i.p[2],vx:i.p[3],vy:i.p[4],vz:i.p[5]},p:mn(i.p[0],i.p[1],i.p[2]),hits:0}),xe[i.i]&&Sn("pin",xe[i.i],.8,14)}else if(i.t==="boom"){let e=ei.findIndex(s=>s.id===i.id);e>=0&&(ei[e].o.visible=!1,ei.splice(e,1)),ve.set(...i.at),Ne.boom(ve.clone()),Sn("boom",ve,1,80);let n=ve.distanceTo(Yt.position);lt.shake=sn(lt.shake,ge(1.1-n/32,0,1)),n<18&&Bt.buzz(280,1,.8)}else i.t==="crate"&&(i.at?(im(i.at),Wi()&&si("نزل صندوق ذخيرة")):(An&&Sn("crate",{x:An[0],y:.5,z:An[1]},1,24),An=null,vi.visible=!1))}function im(i,t){An=i,vi.visible=!!i,i&&(vi.position.set(i[0],t?0:16,i[1]),vi.rotation.y=i[0]*7%6,Ws=t?0:16,ku=0)}function A1(i){for(let t of ei){for(t.acc+=i,t.t+=i;t.acc>=1/60;)t.acc-=1/60,Gn.ball(t.b,1/60);t.o.position.set(t.b.x,t.b.y,t.b.z);let e=ii(t.b.vx,t.b.vz);t.o.rotation.x+=e*i*1.6,t.o.rotation.z+=i*e*.7,(t.b.hits||0)>t.hits&&(t.hits=t.b.hits,t.hits<4&&Sn("dry",t.b,.8,14,.7)),t.t>4&&(t.dead=!0)}for(let t=ei.length-1;t>=0;t--)ei[t].dead&&(ei[t].o.visible=!1,ei.splice(t,1));if(An&&Ws>0){if(ku+=22*i,Ws-=ku*i,Ws<=0){Ws=0;let t=mn(An[0],0,An[1]);Sn("crate",t,1,30);for(let e=0;e<3;e++)Ne.dust(t)}vi.position.y=Ws}}function Vu(i,t){if(i.t==="go"){Qp=t,v1(),tm(i.coats),Ne.clearGrain();for(let[e,n,s]of i.gr)Ne.addGrain(e,n,s);im(i.crate,!0);for(let e of ei)e.o.visible=!1;ei.length=0}else i.t==="s"&&M1(i)}function C1(i){let t=i[3],e=-1;for(let n=0;n<12;n++){let s=Mn(i[3]+(n%2?1:-1)*m1(n/2)*qr/6),r=[i[0],i[1]+.95,i[2]],o=nn(3.6,Gn.ray(r,[-pn(s),.12,-bn(s)],5))*2+nn(7,Gn.ray(r,[pn(s),0,bn(s)],9))-n*.15;o>e&&(e=o,t=s)}return t}function Vp(i,t,e){Ze=i,pt={x:t[0],y:t[1],z:t[2],yaw:t[3],vx:0,vy:0,vz:0,air:e?1:0,st:1,peck:0,coo:0},lt.yaw=C1(t),lt.pitch=-.12,lt.kick=0,lt.y=t[1],Object.assign(ct,{slot:1,last:1,drawn:!1,bag:No(),gap:0,load:0,bloom:0,hat:0,toss:0}),Mi=100,Ju=0,Gr=0,Fe=ae=null,Bt.unaim(),xe[i]&&(xe[i].ly=0),en()}function Qu(i){if(i.t==="v"){let t=kt,e=t?.on;kt={...i},Bu=i.left,Jl=Be(),t&&i.on==="lobby"&&e==="lobby"&&i.ps.length>t.ps.length&&tn("join",.7),i.on==="play"&&i.phase==="end"&&t?.phase==="live"&&(ct.drawn=!1,Bt.unaim(),tn(i.win===Ae?"win":"clap",.7)),i.on==="over"&&e!=="over"&&(pt=null,Ze=-1,$e=!1,document.exitPointerLock?.(),tn("win",.8)),i.on!=="play"?(pt=null,Ze=-1,Fe=ae=null,tf()):Si=null,e!==i.on&&($e=!1,Bt.reset(),i.on!=="play"&&document.exitPointerLock?.()),ri()}else if(i.t==="go")Si=null,pt=null,Ze=-1,ms=null,ut("feed").replaceChildren(),ut("hurt").style.opacity=0,Vu(i,!!Zt),Ku=Be()+sn(0,i.open),Fe=null,ae=null,i.at&&i.you>=0?(Vp(i.you,i.at,0),i.bag&&i.bag.forEach(([t,e],n)=>{ct.bag[n].n=t,ct.bag[n].spare=e<0?1/0:e}),Mi=i.hp,Xi({t:"hide"}),i.open>0&&(tn("start",.6),si("تصرّف مثل الحمام. الأسلحة تفتح بعد شوي"))):(ae={x:0,y:5,z:14,vx:0,vy:0,vz:0},lt.yaw=qr,lt.pitch=-.3),en();else if(i.t==="s")Vu(i),Bu=i.l,Jl=Be();else if(i.t==="be")Vp(i.i,i.at,i.air),si("رجعت بحمامة ثانية. محد يعرفك");else if(i.t==="put")pt&&i.i===Ze&&([pt.x,pt.y,pt.z]=i.at,pt.vx=pt.vy=pt.vz=0);else if(i.t==="am"){let t=ct.bag[i.s];t&&(t.n=i.n,t.spare=i.spare<0?1/0:i.spare,en())}else if(i.t==="ate")Ju=i.n,Mi=i.hp,en();else if(i.t==="intel")ms={p:mn(...i.at),t:Be()+6},xi("ding",.9),si("الحب جاب لك خبر: فيه عميل هناك","good");else if(i.t==="seed")ct.bag[0].n=i.n,en();else if(i.t==="bag")Il(ct.bag),Mi=i.hp,si("تعبّت ذخيرتك وصحتك","good"),en();else if(i.t==="mark"){if(!i.bad){let t=ut("hitm");t.className="",t.offsetWidth,t.className=i.h?"go head":"go",xi("puff",.5,0,0,1.3)}Bt.buzz(60,.3,.4)}else if(i.t==="hp")Mi=i.hp,R1(i.from),en();else if(i.t==="dead"){let t=xe[Ze];Fe={by:i.by,back:i.back?Be()+i.back:0,i:Ze,t:Be(),p:mn(pt?.x||0,pt?.y||0,pt?.z||0)},Mi=0,pt=null,ct.drawn=!1,Gr=0,Bt.unaim(),Bt.buzz(400,1,1),en(),t&&(t.lt=1)}else i.t==="out"&&Jr("صاحب الغرفة طلّعك")}function R1(i){xi("puff",.8),lt.shake=sn(lt.shake,.35),Bt.buzz(140,.8,.4);let t=ut("hurt");if(t.style.transition="none",t.style.opacity=.75,requestAnimationFrame(()=>{t.style.transition="opacity .7s",t.style.opacity=Mi<30?.28:0}),pt){let e=g1(i[0]-pt.x,i[1]-pt.z),n=ut("from");n.style.transform=`rotate(${-Mn(e-lt.yaw)}rad)`,n.style.transition="none",n.style.opacity=1,requestAnimationFrame(()=>{n.style.transition="opacity 1.1s .3s",n.style.opacity=0})}}function tf(){if(Si||!Ne)return;let i=Si=new Vo(fn,{send:()=>{},tap:e=>{i===Si&&Vu(e,!0)}});i.demo=!0,i.cfg.flock=34;let t=i.spot.bind(i);i.spot=(e=.7)=>{for(let n=0;n<40;n++){let s=-8+Xe()*12,r=8+Xe()*11;if(Gn.free(s,r,e))return[s,r]}return t(e)},i.crate=0,i.start(),i.crateT=1/0;for(let e=0;e<40;e++)i.step(1/30)}var Pe=mn(),Bt=Rp({P:y1,cv:ra,playing:jl,onPress:sm,onDevice:F1,menu:{move:G1,ok:W1,back:X1,start:q1}});Bt.W=()=>Gi;Bt.joyAt=()=>{let i=ut("joy");return[i.offsetLeft+i.offsetWidth/2,i.offsetTop+i.offsetHeight/2]};Bt.sens=.4+Ce.get("sens",5)*.12;var Xr=()=>Bt.aim&&!!pt&&Zr()||Bt.aim&&!!pt&&!ct.drawn,Hu=()=>Xr()&&(!ct.drawn||Ie[ct.slot].zoom);function sm(i){if(i==="pause"){Wi()&&($e=!$e,$e&&(Bt.reset(),document.exitPointerLock?.()),ri());return}if(i==="board"){$u=arguments[1],ri();return}if(!pt)return;let t=Be();if(i==="fire")return ct.drawn?ct.slot===5?Hp(5):om(!0):Wu();if(i==="coo"){!pt.air&&pt.coo<=0&&(pt.coo=1.3,$r(),Xi({t:"coo"}));return}if(i==="peck")return ct.drawn?null:Wu();if(i==="load")return Kl();if(i==="swap")return ct.drawn?Gu():ql(ct.last);if(i==="s0")return Hp(0);if(/^s\d$/.test(i)){let e=+i[1];return ct.drawn&&ct.slot===e?Gu():ql(e)}if(i==="next"||i==="prev"){if(!ct.drawn)return ql(ct.last);let e=ct.slot;for(let n=0;n<5;n++){e=(e-1+(i==="next"?1:4))%5+1;let s=ct.bag[e];if(s.n+(s.spare||0)>0)break}e!==ct.slot&&ql(e)}}function ql(i){if(!Zr())return;let t=Ku-Be();if(t>0)return si(`الأسلحة تفتح بعد ${Math.ceil(t)}`);let e=ct.bag[i];if(e.n+(e.spare||0)<=0)return si(i===5?"خلصت القنابل":"خلصت ذخيرته");Object.assign(ct,{slot:i,last:i,drawn:!0,load:0,gap:Be()+.24,bloom:0}),Bt.unaim(),pt.peck=0,xi("load2",.5),$r(),Xi({t:"draw",s:i}),Pl(i)&&e.n<=0&&Kl(),en()}function Gu(){ct.drawn=!1,ct.load=0,ct.hat=Be()+2.2,Bt.unaim(),xi("load2",.35,0,0,.85),Xi({t:"hide"}),en()}function Wu(){!pt||pt.air||pt.peck>.05||ct.drawn||(pt.peck=.42,$r(),Xi({t:"peck"}))}function Kl(){let i=Ie[ct.slot],t=ct.bag[ct.slot];!ct.drawn||!i.mag||ct.load||t.n>=i.mag||t.spare<=0||(ct.load=Be()+i.load,Bt.unaim(),xi(ct.slot===1?"load1":"load2",.9),setTimeout(()=>ct.load&&xi(ct.slot===4?"bolt":"load1",.8),i.load*620),Xi({t:"load"}),en())}function Hp(i){let t=Be(),e=ct.bag[i];if(!(!Zr()||t<ct.toss||t<ct.gap&&i===5)){if(e.n<=0)return si(i?"خلصت القنابل":"خلص الحب. يرجع لحاله بعد شوي");ct.toss=t+Ie[i].gap,e.n--,$r(),Yr(Pe),Xi({t:"throw",s:i,d:i?[Pe.x,Pe.y+.12,Pe.z]:[pn(lt.yaw),0,bn(lt.yaw)]}),i===5&&e.n<=0&&setTimeout(()=>ct.drawn&&ct.slot===5&&Gu(),500),en()}}var Yr=i=>{let t=lt.pitch+lt.kick;return i.set(pn(lt.yaw)*bn(t),pn(t),bn(lt.yaw)*bn(t))};function rm(){let i=Ie[ct.slot],t=pt?ii(pt.vx,pt.vz):0,e=Xr();return i.zoom&&e?.0012+t*.004+(pt.air?.02:0):(i.spread+t*.0032+(pt.air?.02:0)+ct.bloom)*(e?.5:1)}function om(i){let t=Ie[ct.slot],e=ct.bag[ct.slot],n=Be();if(!Zr()||!pt||!t.mag||ct.load||n<ct.gap)return;if(e.n<=0){e.spare>0?Kl():i&&(xi("dry",1),si("خلصت ذخيرته، بدّل السلاح"));return}ct.gap=sn(ct.gap,n-.05)+t.gap,e.n--,Yr(Pe);let s=Yt.position,r=ve.set(pt.x,pt.y+.85,pt.z),o=sn(0,r.sub(s).dot(Pe)),a=[s.x+Pe.x*o,s.y+Pe.y*o,s.z+Pe.z*o],l=rm(),c=-bn(lt.yaw),h=pn(lt.yaw),u=lt.pitch+lt.kick,f=-pn(lt.yaw)*pn(u),p=bn(u),_=-bn(lt.yaw)*pn(u),M=[],m=()=>(Xe()+Xe()+Xe()-1.5)*1.15;for(let v=0;v<(t.pel||1);v++){let S=m()*l,U=m()*l;M.push([Pe.x+c*S+f*U,Pe.y+p*U,Pe.z+h*S+_*U].map(C=>Wr(C*1e5)/1e5))}pt.yaw=lt.yaw,$r(),Xi({t:"shot",o:a.map(v=>Wr(v*1e3)/1e3),d:M,vt:jp,pad:Bt.dev==="mouse"?0:1});let d=Gn.ray(a,M[0],t.range),b=mn(a[0]+M[0][0]*d,a[1]+M[0][1]*d,a[2]+M[0][2]*d);if(xe[Ze]&&(xe[Ze].m.pose(xe[Ze].s,1e-4),em(Ze,ct.slot,b,!0),ju(xe[Ze],Xs),lt.eye<.5))for(let v=0;v<nn(3,M.length);v++)Ne.streak(Xs,v?mn(a[0]+M[v][0]*d,a[1]+M[v][1]*d,a[2]+M[v][2]*d):b);lt.kick=nn(.16,lt.kick+t.kick),lt.yaw=Mn(lt.yaw+(Xe()-.5)*t.kick*.35),ct.bloom=nn(.05,ct.bloom+t.kick*.45),lt.shake=sn(lt.shake,t.id==="smg"?.1:.22),Bt.buzz(t.id==="smg"?45:110,t.id==="smg"?.3:.8,.4),!e.n&&e.spare>0&&setTimeout(()=>pt&&ct.drawn&&!ct.bag[ct.slot].n&&Kl(),260),en()}function $r(){if(!pt)return;Kp=0;let i=t=>Wr(t*100)/100;Xi({t:"m",i:Ze,x:i(pt.x),y:i(pt.y),z:i(pt.z),r:Wr(pt.yaw*1e3)/1e3,p:ct.drawn?Wr((lt.pitch+lt.kick)*1e3)/1e3:0,f:pt.air?Qn:0,s:i(ii(pt.vx,pt.vz))})}function I1(){if(Bt.dev==="mouse"||!ct.drawn||!pt)return 1;Yr(Pe);for(let i=0;i<xs;i++){let t=xe[i];if(i===Ze||t.f&ks)continue;let e=t.x-Yt.position.x,n=t.y+.5-Yt.position.y,s=t.z-Yt.position.z,r=e*Pe.x+n*Pe.y+s*Pe.z;if(!(r<1.5||r>45)&&ii(e-Pe.x*r,n-Pe.y*r,s-Pe.z*r)<.42+r*.012)return .5}return 1}function P1(i){Bt.tick(i);let t=jl();t||(Bt.dx=Bt.dy=0);let e=Ou(lt.fov*qr/360)/Ou(29*qr/180),n=I1()*(Hu()?e*1.15:Xr()?.72:1);lt.yaw=Mn(lt.yaw-Bt.dx*n),lt.pitch=ge(lt.pitch-Bt.dy*n,-1.35,1.2),Bt.dx=Bt.dy=0,lt.kick*=Jo(-i*7),ct.bloom*=Jo(-i*5);let s=Be();if(ct.load&&s>=ct.load){ct.load=0;let u=Ie[ct.slot],f=ct.bag[ct.slot],p=nn(u.mag-f.n,f.spare);f.n+=p,f.spare-=p,en()}let r=t?Bt.x:0,o=t?Bt.y:0,a=pn(lt.yaw),l=bn(lt.yaw),c=a*o-l*r,h=l*o+a*r;if(pt){pt.peck>0&&(pt.peck=sn(0,pt.peck-i)),pt.coo>0&&(pt.coo-=i);let u=pt.peck>0&&!pt.air,f=ct.drawn||Hu()&&!pt.air&&ii(r,o)<.05&&!1?lt.yaw:void 0;Gn.move(pt,{mx:u?0:c,mz:u?0:h,run:t&&Bt.run&&!Xr(),up:t&&Bt.fly,slow:pt.air||Bt.run?1:Xr()?.6:.85,face:f},i),t&&Bt.fire&&(ct.drawn?Ie[ct.slot].auto&&om(!1):Wu()),(Kp+=i)>.048&&$r()}else if(ae){let u=Bt.run?16:9,f=1-Jo(-i*7);Yr(Pe),ae.vx+=((Pe.x*o-l*r)*u-ae.vx)*f,ae.vz+=((Pe.z*o+a*r)*u-ae.vz)*f,ae.vy+=((Pe.y*o+(t&&Bt.fly?.8:0))*u-ae.vy)*f,ae.x=ge(ae.x+ae.vx*i,-fn.x,fn.x),ae.z=ge(ae.z+ae.vz*i,-fn.z,fn.z),ae.y=ge(ae.y+ae.vy*i,.8,24)}Fe&&!Fe.back&&s-Fe.t>3&&!ae&&Zr()&&(ae={x:Fe.p.x,y:Fe.p.y+4,z:Fe.p.z,vx:0,vy:0,vz:0},lt.pitch=-.4,en())}var Yo=.9,Vi=mn(),Hi=mn(),Yl=(i,t,e,n)=>{if(e<.01)return 0;let s=Gn.ray([i.x,i.y,i.z],[t.x,t.y,t.z],e+n);return sn(0,nn(e,s-n))};function L1(i){let t=(s,r,o)=>s+(r-s)*(1-Jo(-i*o)),e=58,n=0;if(Wi())if(ae)Yt.position.set(ae.x,ae.y,ae.z),Yr(Vi),Yt.lookAt(ve.copy(Yt.position).add(Vi)),lt.fov=t(lt.fov,58,10),lt.now=9,lt.eye=0;else{let s=pt||Fe&&xe[Fe.i]||{x:0,y:0,z:14},r=Hu();if(Yr(Vi),lt.y=ni(s.y-lt.y)>3?s.y:pt?.air?t(lt.y,s.y,30):t(lt.y,s.y,14),n=r?1:0,lt.eye=t(lt.eye,n,22),lt.eye>.5)Yt.position.set(s.x+Vi.x*.12,lt.y+.93,s.z+Vi.z*.12),e=ct.drawn?11:15.8,lt.now=0;else{let o=pt&&ct.drawn,a=o&&Xr();lt.d=t(lt.d,(a?1.35:o?2.25:pt?.air?3.7:3)*(ti<520?1.17:1),10),lt.off=t(lt.off,o?.56:0,10),e=a?42:pt?.air?64:58;let l=-bn(lt.yaw),c=pn(lt.yaw),h=Fe&&!pt?.5:o?.98:.92;Hi.set(s.x,lt.y+h,s.z);let u=Yl(Hi,ve.set(l,0,c),lt.off,.16);Hi.x+=l*u,Hi.z+=c*u;let f=Yl(Hi,ve.copy(Vi).negate(),lt.d,.16);f<2&&(Hi.y+=Yl(Hi,b1,(2-f)*.32,.2),f=Yl(Hi,ve.copy(Vi).negate(),lt.d,.16)),lt.now=lt.now===void 0||f<lt.now?f:t(lt.now,f,9),Yt.position.copy(Hi).addScaledVector(Vi,-lt.now),Yt.position.y=sn(.12,Yt.position.y)}if(lt.fov=lt.eye>.5||ni(e-lt.fov)>30?e:t(lt.fov,e,13),Yt.lookAt(ve.copy(Yt.position).add(Vi)),lt.shake>.005){let o=lt.shake**2*.05*(lt.fov/58);Yt.rotation.z+=(Xe()-.5)*o,Yt.rotation.x+=(Xe()-.5)*o,Yt.rotation.y+=(Xe()-.5)*o}lt.shake=sn(0,lt.shake-i*2.4)}else{Yo+=i*.035;let s=7.5,r=pn(Yo)*s,o=14+bn(Yo)*s;lt.fov=50,Yt.position.set(r-2,1.5,o),Yt.lookAt(-2-pn(Yo)*6,1.55,14-bn(Yo)*6),lt.now=9,lt.eye=0}Yt.fov!==lt.fov&&(Yt.fov=lt.fov,Yt.updateProjectionMatrix()),Yt.updateMatrixWorld()}var $o=0;function si(i,t=""){let e=ut("say");e.textContent=i,e.className="on "+t,$o=Be()+2.2}function Nu(i,t){let e=me("li",t?"me":"");i.forEach((s,r)=>e.append(r%2?s:r===0||i.length>2?me("b","",s):s));let n=ut("feed");for(n.append(e);n.children.length>4;)n.firstChild.remove();setTimeout(()=>e.remove(),6e3)}ut("slots").replaceChildren(...Ie.map((i,t)=>{let e=me("button");return e.dataset.t2=t,e.setAttribute("aria-label",i.name),e.innerHTML=`<em>${t+1}</em><svg viewBox="0 0 44 28"><use href="#w${t}"/></svg><b></b>`,e.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),jl()&&sm("s"+t)}),e}));for(let i=0;i<8;i++)ut("corn").append(me("i"));var D1={mouse:[["كليك يسار","انقر الحب","أطلق"],["كليك يمين","منظار","صوّب"],["Space","طر"],["Shift","اركض"],["Q","اسحب السلاح","خبّ السلاح"],["1","ارم حب"],["Tab","النقاط"]],pad:[["R2","انقر الحب","أطلق"],["L2","منظار","صوّب"],["✕","طر"],["L3","اركض"],["○","اسحب السلاح","خبّ السلاح"],["R1","بدّل السلاح"],["▲","ارم حب"]]},U1=0;function en(){let i=ct.bag[ct.slot],t=!!pt&&ct.drawn,e=Ie[ct.slot];[...ut("slots").children].forEach((r,o)=>{let a=ct.bag[o],l=a.n+(a.spare||0);r.classList.toggle("on",t&&ct.slot===o),r.classList.toggle("no",l<=0),Ye(r.lastElementChild,o===1?"":String(l))}),Me("ammo",t),t&&(Ye(ut("ammo").firstElementChild,ct.load?"…":String(i.n)),Ye(ut("ammo").lastElementChild,e.mag?"/ "+(i.spare===1/0?"∞":i.spare):"")),ut("life").firstElementChild.style.transform=`scaleX(${ge(Mi/100,0,1)})`,ut("life").classList.toggle("low",Mi<35),[...ut("corn").children].forEach((r,o)=>r.classList.toggle("on",o<Ju)),ut("cross").className=t?"":"calm";for(let r of["mid","slots","cross"])Me(r,!!pt);let n=(r,o,a)=>{let l=ut(r).querySelector("use");l.getAttribute("href")!==o&&l.setAttribute("href",o),Ye(ut(r).querySelector("span"),a)};n("bFire",t?ct.slot===5?"#i-throw":"#i-fire":"#i-peck",t?ct.slot===5?"ارم":"أطلق":"انقر"),n("bAim",t?"#i-aim":"#i-bino",t?"صوّب":"منظار"),n("bSwap","#i-hat",t?"خبّ السلاح":"اسحب السلاح"),Me("bLoad",t&&!!e.mag);for(let r of["bFire","bAim","bSwap","bCoo"])Me(r,!!pt);let s=D1[Bt.dev];if(Me("keys",!!s&&!!pt),s){let r=Bt.dev+t;ut("keys").dataset.k!==r&&(ut("keys").dataset.k=r,ut("keys").replaceChildren(...s.map(([o,a,l])=>{let c=me("p");return c.append(me("kbd","",o),t&&l||a),c})))}}var Fu={};function Gp(i,t,e,n){let s=Fu[i];if(!t){s&&(s.remove(),delete Fu[i]);return}s||(s=Fu[i]=me("i",n?"hot":""),ut("marks").append(s)),ve.copy(t).applyMatrix4(Yt.matrixWorldInverse);let r=ve.z>-.1;ve.copy(t).project(Yt);let o=ve.x,a=ve.y;if(r){o=-o,a=-1;let c=sn(ni(o),.01);ni(o)<.9&&(o=o/c*.9)}let l=r||ni(o)>.88||ni(a)>.8;o=ge(o,-.86,.86),a=ge(a,-.35,.74),s.classList.toggle("off",l),Ye(s,e+(l?o<0?" ◂":" ▸":"")),s.style.transform=`translate(${(o+1)/2*Gi}px,${(1-a)/2*ti}px)`}function N1(i){if(!Wi())return;let t=Be();$o&&t>$o&&($o=0,ut("say").className="");let e=sn(0,Bu-(kt.phase==="live"&&!(Zt&&$e&&am()),t-Jl)),n=Math.ceil(e);kt.phase==="live"&&(Ye(ut("clock"),Zp(n/60)+":"+_1(n%60)),ut("clock").className=n<=30?"hot":"");let s=Ku-t;Ye(ut("sub"),kt.phase==="live"&&s>0?`الأسلحة تفتح بعد ${Math.ceil(s)}`:`جولة ${kt.round} من ${kt.cfg.rounds}`),pt&&(ut("wing").firstElementChild.style.transform=`scaleX(${ge(pt.st,0,1)})`,ct.drawn&&ut("cross").style.setProperty("--g",(4+rm()/Ou(lt.fov*qr/360)*ti*.5).toFixed(1)+"px"));let r=!!pt&&lt.eye>.5;Me("bino",r&&!ct.drawn),Me("scope",r&&ct.drawn),ut("cross").style.opacity=r&&ct.drawn?0:1,ms&&t>ms.t&&(ms=null),Gp("intel",(pt||ae)&&ms&&ea.copy(ms.p).setY(ms.p.y+1.1),"عميل هنا",!0);let a=An&&pt?ii(pt.x-An[0],pt.z-An[1]):0;Gp("crate",An&&pt&&!r&&a>2.5?ea.set(An[0],Ws+1.05,An[1]):null,"ذخيرة "+Wr(a/2)+"م"),Fe?(Me("down",kt.phase==="live"&&!ae),Ye(ut("down").firstElementChild,Fe.by&&Fe.by!==Ae?`طيّحك ${gs(Fe.by)}`:"طحت"),Ye(ut("down").lastElementChild,Fe.back?`ترجع بحمامة ثانية بعد ${sn(1,Math.ceil(Fe.back-t))}`:"بتتفرج لين تخلص الجولة")):Me("down",!1),ae&&Zr()&&!$o&&Ye(ut("sub"),kt.cfg.mode==="pts"?"لحظة وتنزل":"تتفرج لين الجولة الجاية. تحرّك وطر براحتك"),kt.phase==="end"&&Ye(ut("board").querySelector(".next"),kt.round>=kt.cfg.rounds?`النتيجة النهائية بعد ${Math.ceil(e)}`:`الجولة الجاية بعد ${Math.ceil(e)}`),Me("lock",Bt.dev==="mouse"&&jl()&&!document.pointerLockElement&&!!ra.requestPointerLock)}var am=()=>!!Zt&&!Oe,na=()=>["help","pause","board","lobby","home"].map(ut).find(i=>!i.hidden&&(i.id!=="board"||kt?.on==="over"));function ri(){let i=kt?.on,t=i==="over",e=Bt.dev;_s.classList.toggle("touch",e==="touch"),_s.classList.toggle("nt",e!=="touch"),_s.classList.toggle("pad",e==="pad"),Me("home",!kt&&!qs),Me("lobby",i==="lobby"),Me("hud",i==="play"),Me("touch",e==="touch"&&!$e),Me("pause",$e&&Wi()&&!bi),Me("help",bi),Me("board",t||i==="play"&&!$e&&!bi&&($u||kt.phase==="end")),Me("wait",qs&&!kt),$e&&(Me("prc",!!Oe),ut("prc").querySelector("b").textContent=Oe,Me("stop",!!Zt)),i==="lobby"&&B1(),(i==="play"||t)&&k1(),en();let n=na();e==="pad"&&n&&!n.contains(document.activeElement)&&rf(n)}function F1(){ri(),en(),bi&&ef(Bt.dev),U1=0}var O1=[["mode","نوع اللعب",["pts","last"],i=>i==="pts"?"نقاط":"آخر واحد يبقى",i=>i==="pts"?"إذا طحت ترجع بحمامة ثانية":"اللي يطيح يطلع لين الجولة الجاية"],["min","مدة الجولة",[1,2,3,4,5,6,8,10,15],i=>i===1?"دقيقة":i===2?"دقيقتين":i<11?i+" دقايق":i+" دقيقة"],["rounds","الجولات",null,i=>i===1?"جولة":i===2?"جولتين":i<11?i+" جولات":i+" جولة"],["bots","عملاء الكمبيوتر",null,i=>i===0?"بدون":String(i)],["level","ذكاء الكمبيوتر",[0,1,2],i=>["سهل","متوسط","صعب"][i]],["flock","الحمام البريء",[14,20,28,34,40],i=>String(i),()=>"كل ما زاد صار التخفي أسهل"]],Wp={rounds:[1,99],bots:[0,7]},z1=O1.map(([i,t,e,n,s])=>{let r=me("div","ln"),o=me("span","",t),a=me("div","st"),l=me("button","","−"),c=me("b"),h=me("button","","+");l.setAttribute("aria-label",t+" أقل"),h.setAttribute("aria-label",t+" أكثر");let u=s&&o.appendChild(me("small"));a.append(l,c,h),r.append(o,a),ut("set").append(r);let f=_=>{let M=kt.cfg[i];if(e){let d=e.indexOf(M);return d<0&&(d=e.findIndex(b=>b>=M)),e[d+_]}let m=M+_;return m>=(i==="bots"&&am()?1:Wp[i][0])&&m<=Wp[i][1]?m:void 0},p=_=>{let M=f(_);M!==void 0&&(tn("tap"),Zt.msg(Ae,{t:"cfg",c:{[i]:M}}),Ce.set("cfg",kt.cfg))};return l.onclick=()=>p(-1),h.onclick=()=>p(1),()=>{Ye(c,n(kt.cfg[i])),u&&Ye(u,s(kt.cfg[i])),l.disabled=!Zt||f(-1)===void 0,h.disabled=!Zt||f(1)===void 0}});function B1(){z1.forEach(t=>t()),Me("qrbox",!!Oe),ut("who").querySelector("ul").replaceChildren(...kt.ps.filter(t=>!t.bot).map(t=>{let e=me("li",t.on?"":"off");if(e.append(t.name+(t.id===Ae?" (أنت)":t.id===kt.lead?" (صاحب الغرفة)":"")),Zt&&t.id!==Ae){let n=me("button","","طلّعه");n.onclick=()=>{if(n.dataset.s)return Zt.msg(Ae,{t:"kick",id:t.id});n.dataset.s=1,n.textContent="متأكد؟",setTimeout(()=>{delete n.dataset.s,n.textContent="طلّعه"},2500)},e.append(n)}return e})),Me("start",!0),ut("start").disabled=!Zt,Ye(ut("start"),Zt?"ابدأ":"ننتظر صاحب الغرفة يبدأ"),Ye(ut("back"),Oe?"اطلع من الغرفة":"رجوع")}function k1(){let i=kt.on==="over",t=[...kt.ps].filter(n=>n.on||n.pts||n.ko).sort((n,s)=>s.pts-n.pts||s.ko-n.ko||n.bad-s.bad),e=ut("board");Ye(e.querySelector("h2"),i?t.length>1&&t[0].pts===t[1].pts&&t[0].ko===t[1].ko?"تعادل":t[0]?.id===Ae?"فزت باللعبة":`الفايز ${t[0]?.name||""}`:kt.phase==="end"?kt.cfg.mode==="last"?kt.win?kt.win===Ae?"أنت آخر واحد بقى":`آخر واحد بقى: ${gs(kt.win)}`:"خلص الوقت ومحد فاز":`خلصت الجولة ${kt.round}`:`جولة ${kt.round} من ${kt.cfg.rounds}`),e.querySelector("tbody").replaceChildren(...t.map(n=>{let s=me("tr",n.id===Ae?"me":"");return s.append(...[n.name,n.ko,n.bad,n.pts].map(r=>me("td","",String(r)))),s.lastChild.dir="ltr",s})),Me("overbtn",i),Me("again",!!Zt),kt.phase!=="end"&&Ye(e.querySelector(".next"),i&&!Zt?"ننتظر صاحب الغرفة يبدأ لعبة ثانية":""),ut("tops").replaceChildren(...[...new Set([...t.slice(0,3),t.find(n=>n.id===Ae)])].filter(Boolean).map(n=>{let s=me("li",n.id===Ae?"me":""),r=me("b","",String(n.pts));return r.dir="ltr",s.append(n.name,r),s}))}var V1={touch:[["العصا يسار","امش، وادفعها بعيد تركض"],["اسحب يمين الشاشة","لف الكاميرا"],["انقر","كل الحب مثل الحمام"],["منظار","راقب من بعيد"],["طر","خلك ضاغط عشان ترتفع"],["اسحب السلاح","تطلع القبعة وينكشف أمرك"],["المربعات تحت","اختر سلاح أو ارم حب"],["هديل","سوّ صوت حمامة"]],pad:[["العصا اليسار","امش"],["العصا اليمين","لف الكاميرا"],["R2","انقر الحب، وبالسلاح أطلق"],["L2","منظار، وبالسلاح صوّب"],["✕","طر، خلك ضاغط"],["L3","اركض"],["○","اسحب السلاح وخبّه"],["L1 و R1","بدّل السلاح"],["□","عبّي"],["△","هديل"],["السهم فوق","ارم حب"],["السهم تحت","قنبلة"],["لوحة اللمس","النقاط"],["Options","القائمة"]],mouse:[["W A S D","امش"],["الماوس","لف الكاميرا"],["كليك يسار","انقر الحب، وبالسلاح أطلق"],["كليك يمين","منظار، وبالسلاح صوّب"],["Space","طر، خلك ضاغط"],["Shift","اركض"],["Q","اسحب السلاح وخبّه"],["2 لين 6","اختر سلاح"],["R","عبّي"],["F","هديل"],["1","ارم حب"],["Tab","النقاط"],["Esc","القائمة"]]},H1=["السرب فيه حمام بريء وفيه عملاء متخفين مثلك. محد يعرف مين مين.","تطيّح عميل يزيدك 3 نقاط. تطيّح بريء ينقصك 1.","كل ما أكلت 8 حبات يجيك خبر بمكان عميل. والحب يرجّع صحتك.","إذا سحبت السلاح طلعت قبعتك وعرفوك. خبّه واختلط بالسرب."];function ef(i){document.querySelectorAll(".tabs button").forEach(t=>{t.classList.toggle("on",t.dataset.h===i),t.setAttribute("aria-pressed",t.dataset.h===i)}),ut("help").querySelector("dl").replaceChildren(...V1[i].map(([t,e])=>{let n=me("div"),s=me("dt"),r=me("dd","",e);return s.append(me("kbd","",t)),n.append(r,s),n}))}ut("rules").append(...(()=>{let i=me("ul");return H1.forEach(t=>i.append(me("li","",t))),[i]})());document.querySelectorAll(".tabs button").forEach(i=>{i.onclick=()=>{tn("tap"),ef(i.dataset.h)}});var Ql=i=>{tn("tap"),bi=i,i&&ef(Bt.dev),ri()};ut("how").onclick=ut("how2").onclick=()=>Ql(!0);ut("hclose").onclick=()=>Ql(!1);var Xp,ia=i=>{let t=ut("toast");t.textContent=i,t.className="on",clearTimeout(Xp),Xp=setTimeout(()=>{t.className=""},2600)},nf=()=>{if(Bt.dev==="mouse")try{ra.requestPointerLock?.()?.catch?.(()=>{})}catch{}};ut("cont").onclick=()=>{tn("tap"),$e=!1,Bt.reset(),ri(),nf()};ut("sens").value=Ce.get("sens",5);ut("sens").oninput=i=>{Ce.set("sens",+i.target.value),Bt.sens=.4+i.target.value*.12};var lm=()=>Ye(ut("snd"),Gl()?"الصوت طافي":"الصوت شغّال");ut("snd").onclick=()=>{Pu(!Gl()),Ce.set("mute",Gl()),lm()};Pu(Ce.get("mute",!1));lm();var cm=(i,t,e)=>{let n=0;i.addEventListener("click",()=>{n?(clearTimeout(n),n=0,i.textContent=t(),e()):(i.textContent="متأكد؟ اضغط مرة ثانية",n=setTimeout(()=>{n=0,i.textContent=t()},2500))})};cm(ut("stop"),()=>"أنهِ اللعبة وارجع للإعدادات",()=>{$e=!1,Zt?.msg(Ae,{t:"lobby"})});cm(ut("leave"),()=>"اطلع",()=>Jr());var sf=()=>{let i=na();return i?[...i.querySelectorAll("button,input")].filter(t=>!t.disabled&&t.offsetParent):[]},qp=i=>{let t=0,e=0,n=i,s=i.offsetWidth,r=i.offsetHeight;for(;n&&n!==_s;)t+=n.offsetLeft-(n===i?0:n.scrollLeft),e+=n.offsetTop-(n===i?0:n.scrollTop),n=n.offsetParent;return[t+s/2,e+r/2]};function rf(i){(i.querySelector(".main:not([hidden]):not(:disabled)")||sf()[0])?.focus({preventScroll:!1})}function G1(i,t){let e=sf(),n=document.activeElement;if(!e.length)return;if(!e.includes(n))return rf(na());if(n.type==="range"&&i){n.value=+n.value+i*(document.dir==="rtl"?-1:1),n.dispatchEvent(new Event("input"));return}let[s,r]=qp(n),o=null,a=1e9;for(let l of e)if(l!==n){let[c,h]=qp(l),u=c-s,f=h-r,p=u*i+f*t,_=ni(i?f:u);if(p<6)continue;let M=p+_*2.2;M<a&&(a=M,o=l)}o&&(o.focus(),o.scrollIntoView?.({block:"nearest"}),tn("tap",.5))}function W1(){let i=document.activeElement;ps(),sf().includes(i)?i.tagName==="INPUT"||i.click():na()&&rf(na())}function X1(){if(bi)return Ql(!1);if($e)return ut("cont").click();if(kt?.on==="lobby")return ut("back").click()}function q1(){if(ps(),bi)return Ql(!1);if($e)return ut("cont").click();if(kt?.on==="lobby"&&Zt)return ut("start").click();if(kt?.on==="over"&&Zt)return ut("again").click();!kt&&!qs&&ut("solo").click()}var qs=!1;var sa=i=>{ut("net").textContent=i,Me("net",!!i)},hm=()=>{let i=ut("name").value.trim().replace(/[<>&"]/g,"").slice(0,12)||"لاعب";return ut("name").value.trim()&&Ce.set("name",i),i};ut("name").value=Ce.get("name","");for(let i of["name","code"])ut(i).onkeydown=t=>{t.key==="Enter"&&(t.target.blur(),i==="code"&&ut("enter").click())};function of(i){let t=Zt=new Vo(fn,{send:(n,s)=>{if(n===Ae)return Qu(s);if(s.t==="s"){t.half&&t.net?.to(n,{...s,e:t.evs.length?t.evs:void 0});return}t.net?.to(n,s)},keep:i});t.half=0,t.evs=[];let e=t.flush.bind(t);return t.flush=()=>{t.lastR!==t.round&&(t.lastR=t.round,t.evs=[]),t.evs.push(...t.ev),t.half^=1;let n=t.half;e(),n&&(t.evs=[])},i||(t.cfg={...Bl,...Ce.get("cfg",{})}),t.join(Ae,hm()),t}ut("solo").onclick=()=>{tn("tap"),document.activeElement?.blur(),ps(),Oe="",of(),Zt.cfg.bots<1&&Zt.setCfg({bots:1}),Zs()};var um=self!==window.top&&!$p;ut("make").onclick=()=>{if(um)return ia("الغرف تشتغل لما تفتح اللعبة من موقعها. هنا العب لحالك");tn("tap"),document.activeElement?.blur(),ps(),fm()};function fm(i){Oe=i?.code||String(1e4+crypto.getRandomValues(new Uint32Array(1))[0]%9e4);let t=of(i);t.net=Bp({room:Oe,onHi:(e,n)=>n.v!==Du?"اللعبة تحدثت. سكّر الصفحة وافتحها من جديد.":Zt===t?t.can(e):"الغرفة قفلت.",onMsg:(e,n)=>{if(Zt===t)if(n.t==="hi"){let s=t.join(e,String(n.name||""));s&&t.net.to(e,{t:"no",m:s})}else["cfg","start","lobby","kick"].includes(n.t)||t.msg(e,n)},onDrop:(e,n)=>Zt===t&&t.drop(e,n),onNet:sa}),ut("rcode").textContent=Oe,dm(Lu(Oe)),Zs(),ri()}function Xu(i){if(um)return ia("الغرف تشتغل لما تفتح اللعبة من موقعها");let t=String(i).replace(/[٠-٩]/g,n=>"٠١٢٣٤٥٦٧٨٩".indexOf(n)).replace(/\D/g,"");if(t.length!==5)return ia("الرمز 5 أرقام");qs=!0,Oe=t;let e=hm();Ys=kp({room:t,hello:()=>({id:Ko,name:e,v:Du}),onMsg:n=>{qs&&(qs=!1),Qu(n),n.t==="v"&&Zs()},onNet:sa,onEnd:n=>{Ys=null,Jr(n)}}),ut("rcode").textContent=Oe,dm(Lu(Oe)),ri()}ut("enter").onclick=()=>{tn("tap"),document.activeElement?.blur(),ps(),Xu(ut("code").value)};ki&&(ut("code").value=ki);function Jr(i){let t=Zt,e=Ys;Zt=Ys=null,Ce.del("room"),Ce.del("join"),t?.net?.close(),e?.close(),kt=null,pt=null,Ze=-1,Fe=ae=null,qs=!1,$e=bi=$u=!1,Oe="",sa(""),Bt.reset(),document.exitPointerLock?.(),Si=null,tf(),i&&ia(i),new URLSearchParams(location.search).has("r")&&history.replaceState(null,"",location.pathname+location.search.replace(/[?&]r=\d*/,"").replace(/^&/,"?")),ri()}ut("back").onclick=()=>{tn("tap"),Jr()};ut("nogo").onclick=()=>Jr();ut("quit").onclick=()=>{tn("tap"),Jr()};ut("start").onclick=()=>{Zt&&(tn("tap"),ps(),Zt.start(),Zs(),nf())};ut("again").onclick=()=>{Zt&&(tn("tap"),Zt.start(),Zs(),nf())};var Zs=()=>{Zt?Ce.set("room",{code:Oe,at:Date.now(),...Zt.save()}):Ys&&kt&&Oe&&Ce.set("join",{code:Oe,at:Date.now()})};setInterval(Zs,3e3);addEventListener("pagehide",Zs);function Y1(){let i=Ce.get("room",null),t=Ce.get("join",null),e=n=>n&&Date.now()-n.at<20*6e4;if(Ce.del("room"),Ce.del("join"),e(i)&&!(ki&&ki!==i.code)){i.code?fm(i):(Oe="",of(i));let n=Zt;if(!n.resume)return;let s=(n.was||[]).filter(a=>a!==Ae);if(!i.code||!s.length)return n.start(!0);sa("ننتظر أصحابك يرجعون…");let r=Be(),o=setInterval(()=>{if(Zt!==n||kt?.on==="play")return clearInterval(o);(s.every(a=>n.ag.get(a)?.on)||Be()-r>14)&&(clearInterval(o),sa(""),n.start(!0))},250);return}if(ki&&Ce.get("name","")&&e(t)&&t.code===ki)return Xu(ki);if(!ki&&e(t))return Xu(t.code)}var Yp;async function dm(i){try{await(Yp||=new Promise((o,a)=>{let l=me("script");l.src="vendor/qrcode.js?v=1",l.onload=o,l.onerror=a,document.head.append(l)}));let t=window.qrcode(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n=6,s=ut("qr"),r=s.getContext("2d");s.width=s.height=(e+4)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.fillStyle="#000";for(let o=0;o<e;o++)for(let a=0;a<e;a++)t.isDark(o,a)&&r.fillRect((a+2)*n,(o+2)*n,n,n)}catch{Yp=null}}function $s(){let i=navigator.standalone,t=innerWidth,e=i?(t<innerHeight?sn:nn)(screen.width,screen.height)-innerHeight:0,n=innerHeight+(e>0&&e<100?e:0),s=t<n,r=matchMedia("(pointer:coarse)").matches,o=Ce.get("side",!1);Hr=s&&r&&o,ut("turn").hidden=!(s&&r&&!o),document.documentElement.style.height=document.body.style.height=n+"px",Gi=Hr?n:t,ti=Hr?t:n,Jp=t;let a=_s.style;a.width=Gi+"px",a.height=ti+"px",a.transform=Hr?`translateX(${t}px) rotate(90deg)`:"",a.setProperty("--vh",ti/100+"px");let l=getComputedStyle(ut("pad")),c=["paddingTop","paddingRight","paddingBottom","paddingLeft"].map(h=>l[h]);(Hr?[c[1],c[2],c[3],c[0]]:c).forEach((h,u)=>a.setProperty(["--t","--r","--b","--l"][u],h)),_s.classList.toggle("low",ti<420),_s.classList.toggle("tall",Gi<760&&ti>Gi*.9),qe.setPixelRatio(nn(devicePixelRatio||1,2,x1(36e5/(Gi*ti)))*jo),qe.setSize(Gi,ti,!1),Yt.aspect=Gi/ti,Yt.updateProjectionMatrix(),ut("turn").hidden||Bt.reset()}ut("side").onclick=()=>{Ce.set("side",!0),$s()};var pm=!1,qu=0,Zo=0,mm=0,Yu=0,Z1=i=>{(Zt&&kt?.on==="play"&&!($e||bi)||Zt&&Oe)&&Zt.tick(i)};function Zu(i,t=i){Si&&Si.tick(i),Z1(t),P1(i),L1(i),T1(i),A1(i),Ne.tick(i),N1(i),zu.sky.position.set(Yt.position.x,0,Yt.position.z),qe.shadowMap.needsUpdate=mm++%$l===0,qe.render(_i,Yt)}function gm(i){requestAnimationFrame(gm);let t=(i-qu)/1e3,e=nn(.1,t);qu=i,!(t<=0||pm||!ut("turn").hidden&&!Wi()&&!Oe)&&(Yu=performance.now(),Zu(e,nn(.5,t)),Zo=t>.026&&t<.2?Zo+1:sn(0,Zo-2),Zo>150&&(Zo=0,$l===1?$l=2:jo===1&&(jo=.75,Ce.set("scale",jo),$s())))}try{let i=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),33)"],{type:"text/javascript"})));i.onmessage=()=>{let t=performance.now(),e=t-Yu;document.hidden&&Zt&&Oe&&e>30&&(Yu=t,Zt.tick(nn(.5,e/1e3)))}}catch{}async function $1(){let i=ut("load").querySelector("u"),t=l=>{i.style.width=l*100+"%"},e="?v=1",n=async l=>{let c=await fetch("assets/"+l+e);if(!c.ok)throw Error(l);return c.arrayBuffer()};$s(),ri();let[s,r,o,a]=await Promise.all([xp(l=>"assets/"+l+e,l=>t(l*.7),nn(8,qe.capabilities.getMaxAnisotropy())),n("bird.bin"),n("birdlow.bin"),n("roof.bin")]);fp(s,r,o),t(.78),await new Promise(l=>setTimeout(l)),zu=_p(_i,qe,s,a),zu.sun.shadow.mapSize.set(2048,2048),qe.shadowMap.autoUpdate=!1,Ne=Mp(_i,Gn),vi=op(),vi.visible=!1,_i.add(vi),Zl=Array.from({length:6},()=>{let l=Rl("nade");return l.visible=!1,_i.add(l),l}),t(.86),await new Promise(l=>setTimeout(l));for(let l in s)qe.initTexture(s[l]);tm("0123".repeat(12)),xe.forEach((l,c)=>{l.m.mesh.position.set(-6+c%12,0,14+Zp(c/12)),l.m.wear(!0,1+c%4),l.m.far(c%2),l.m.pose({sp:0,vy:0,aim:1},.1),l.m.mesh.frustumCulled=!1}),vi.visible=!0,Zl[0].visible=!0,Ne.warm(!0),Yt.position.set(0,3,24),Yt.lookAt(0,.5,14),Yt.updateMatrixWorld(),qe.shadowMap.needsUpdate=!0,await qe.compileAsync?.(_i,Yt).catch(()=>{}),t(.95),qe.render(_i,Yt),xe.forEach(l=>l.m.far(!0)),qe.render(_i,Yt),Ne.warm(!1),Ne.tick(.001),vi.visible=Zl[0].visible=!1,xe.forEach(l=>{l.m.wear(!1,0),l.m.mesh.frustumCulled=!0}),t(1),Y1(),kt?.on!=="play"&&tf(),ri(),qu=performance.now(),requestAnimationFrame(gm),setTimeout(()=>ut("load").classList.add("gone"),120),setTimeout(()=>Me("load",!1),700),_s.dataset.ready=1}for(let i of["pointerdown","keydown","touchend"])addEventListener(i,ps,{passive:!0});addEventListener("resize",$s);addEventListener("orientationchange",()=>setTimeout($s,250));matchMedia("(pointer:coarse)").addEventListener?.("change",$s);ra.addEventListener("webglcontextlost",i=>{i.preventDefault(),ia("الجهاز وقّف الرسم، نفتحها من جديد…"),setTimeout(()=>location.reload(),900)});for(let i of["gesturestart","dblclick","selectstart","dragstart"])document.addEventListener(i,t=>{t.target.matches?.("input")||t.preventDefault()});$1().catch(i=>{console.error(i);let t=ut("load");t.querySelector("p").textContent="ما اكتمل التحميل. تأكد من النت وافتحها مرة ثانية.";let e=me("button","b main","حاول مرة ثانية");e.onclick=()=>location.reload(),t.append(e)});$p&&(window.T={get S(){return kt},get my(){return pt},get you(){return Ze},get host(){return Zt},get link(){return Ys},get down(){return Fe},get ghost(){return ae},get hp(){return Mi},get paused(){return $e},arm:ct,view:lt,birds:xe,I:Bt,gl:qe,scene:_i,cam:Yt,phys:Gn,fx:()=>Ne,frame:Zu,recv:Qu,snaps:Hn,demo:()=>Si,soundOk:Dp,count:()=>xs,hd:(i,t)=>{jo=i,$s(),pm=t,t&&(mm=0,Zu(1e-4),qe.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4)))},sh:i=>{$l=i}});
