var Xd=0,Dh=1,Yd=2;var Qu=1,Nc=2,jn=3,Ei=0,sn=1,ei=2,Ti=0,ws=1,zn=2,Uh=3,Nh=4,Zd=5,Gi=100,$d=101,Jd=102,Kd=103,Qd=104,jd=200,tp=201,ep=202,np=203,yl=204,xl=205,ip=206,sp=207,rp=208,ap=209,op=210,lp=211,cp=212,hp=213,up=214,_l=0,Ml=1,bl=2,Es=3,wl=4,Sl=5,Tl=6,Al=7,Fc=0,fp=1,dp=2,Ai=0,pp=1,mp=2,gp=3,vp=4,yp=5,Oc=6,xp=7,Fh="attached",_p="detached",ju=300,Cs=301,Rs=302,El=303,Cl=304,eo=306,ai=1e3,qi=1001,Rl=1002,un=1003,Mp=1004;var qr=1005;var je=1006,Oo=1007;var ni=1008;var oi=1009,tf=1010,ef=1011,ur=1012,Bc=1013,Xi=1014,An=1015,wr=1016,zc=1017,kc=1018,Is=1020,nf=35902,sf=1021,rf=1022,gn=1023,af=1024,of=1025,Ss=1026,Ps=1027,Sr=1028,Vc=1029,lf=1030,Hc=1031;var Gc=1033,ba=33776,wa=33777,Sa=33778,Ta=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Ul=36196,Nl=37492,Fl=37496,Ol=37808,Bl=37809,zl=37810,kl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,Zl=37819,$l=37820,Jl=37821,Aa=36492,Kl=36494,Ql=36495,cf=36283,jl=36284,tc=36285,ec=36286;var Ea=2300,nc=2301,Bo=2302,Oh=2400,Bh=2401,zh=2402;var bp=3200,wp=3201;var Wc=0,Sp=1,wi="",Ue="srgb",Os="srgb-linear",no="linear",de="srgb";var is=7680;var kh=519,Tp=512,Ap=513,Ep=514,hf=515,Cp=516,Rp=517,Ip=518,Pp=519,ic=35044;var Vh="300 es",ii=2e3,Ca=2001,Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,Ra=180/Math.PI;function si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function Lp(i,t){return(i%t+t)%t}function ko(i,t,e){return(1-e)*i+e*t}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],w=s[4],b=s[7],P=s[2],A=s[5],R=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*m+o*w+l*A,r[6]=a*p+o*b+l*R,r[1]=c*v+h*_+u*P,r[4]=c*m+h*w+u*A,r[7]=c*p+h*b+u*R,r[2]=d*v+f*_+g*P,r[5]=d*m+f*w+g*A,r[8]=d*p+f*b+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new Zt;function uf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dp(){let i=Ia("canvas");return i.style.display="block",i}var Hh={};function lr(i){i in Hh||(Hh[i]=!0,console.warn(i))}function Up(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Np(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?no:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gh=[.64,.33,.3,.6,.15,.06],Wh=[.2126,.7152,.0722],qh=[.3127,.329],Xh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Os]:{primaries:Gh,whitePoint:qh,transfer:no,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:Wh,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:Gh,whitePoint:qh,transfer:de,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:Wh,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});var ss,sc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=Ia("canvas")),ss.width=t.width,ss.height=t.height;let n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,Pa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,ke=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=je,a=ni,o=gn,l=oi,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=si(),this.name="",this.source=new Pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=ju;ke.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(f+1)/2,P=(p+1)/2,A=(h+d)/4,R=(u+v)/4,T=(g+m)/4;return w>b&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=R/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*v,_=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let P=Math.sqrt(w),A=Math.atan2(P,p*_);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let b=o*_;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+v*b,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new V,Zh=new Bt,kn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),Yr.subVectors(this.max,Qs),rs.subVectors(t.a,Qs),as.subVectors(t.b,Qs),os.subVectors(t.c,Qs),vi.subVectors(as,rs),yi.subVectors(os,as),Fi.subVectors(rs,os);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!Wo(e,rs,as,os,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,rs,as,os,Yr))?!1:(Zr.crossVectors(vi,yi),e=[Zr.x,Zr.y,Zr.z],Wo(e,rs,as,os,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new V,new V,new V,new V,new V,new V,new V,new V],wn=new V,Xr=new kn,rs=new V,as=new V,os=new V,vi=new V,yi=new V,Fi=new V,Qs=new V,Yr=new V,Zr=new V,Oi=new V;function Wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zp=new kn,js=new V,qo=new V,Cn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(qo)),this.expandByPoint(js.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new V,Xo=new V,$r=new V,xi=new V,Yo=new V,Jr=new V,Zo=new V,Yi=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xo.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Xo);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=xi.dot(this.direction),l=-xi.dot($r),c=xi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xo).addScaledVector($r,d),f}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){Yo.subVectors(e,t),Jr.subVectors(n,t),Zo.crossVectors(Yo,Jr);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);let l=o*this.direction.dot(Jr.crossVectors(xi,Jr));if(l<0)return null;let c=o*this.direction.dot(Yo.cross(xi));if(c<0||l+c>a)return null;let h=-o*xi.dot(Zo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Vp)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),_i.crossVectors(n,cn),_i.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),_i.crossVectors(n,cn)),_i.normalize(),Kr.crossVectors(cn,_i),s[0]=_i.x,s[4]=Kr.x,s[8]=cn.x,s[1]=_i.y,s[5]=Kr.y,s[9]=cn.y,s[2]=_i.z,s[6]=Kr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],w=n[7],b=n[11],P=n[15],A=s[0],R=s[4],T=s[8],y=s[12],x=s[1],C=s[5],B=s[9],D=s[13],U=s[2],Z=s[6],G=s[10],tt=s[14],H=s[3],Q=s[7],rt=s[11],gt=s[15];return r[0]=a*A+o*x+l*U+c*H,r[4]=a*R+o*C+l*Z+c*Q,r[8]=a*T+o*B+l*G+c*rt,r[12]=a*y+o*D+l*tt+c*gt,r[1]=h*A+u*x+d*U+f*H,r[5]=h*R+u*C+d*Z+f*Q,r[9]=h*T+u*B+d*G+f*rt,r[13]=h*y+u*D+d*tt+f*gt,r[2]=g*A+v*x+m*U+p*H,r[6]=g*R+v*C+m*Z+p*Q,r[10]=g*T+v*B+m*G+p*rt,r[14]=g*y+v*D+m*tt+p*gt,r[3]=_*A+w*x+b*U+P*H,r[7]=_*R+w*C+b*Z+P*Q,r[11]=_*T+w*B+b*G+P*rt,r[15]=_*y+w*D+b*tt+P*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,w=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,b=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=e*_+n*w+s*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=_*R,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*R,t[4]=w*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*R,t[8]=b*R,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*R,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*R,t[12]=P*R,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,w=l*h,b=l*u,P=n.x,A=n.y,R=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+b)*P,s[2]=(g-w)*P,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(d+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+w)*R,s[9]=(m-_)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),o=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let c=1/r,h=1/a,u=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ii){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===ii)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ca)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ii){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,g,v;if(o===ii)g=(a+r)*u,v=-2*u;else if(o===Ca)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new V,Sn=new Dt,kp=new V(0,0,0),Vp=new V(1,1,1),_i=new V,Kr=new V,cn=new V,$h=new Dt,Jh=new Bt,tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Kh=new V,cs=new Bt,Jn=new Dt,Qr=new V,tr=new V,Gp=new V,Wp=new Bt,Qh=new V(1,0,0),jh=new V(0,1,0),tu=new V(0,0,1),eu={type:"added"},qp={type:"removed"},hs={type:"childadded",child:null},$o={type:"childremoved",child:null},Pe=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new tn,n=new Bt,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Zt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(tr,Qr,this.up):Jn.lookAt(Qr,tr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Jn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new V(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new V,Kn=new V,Jo=new V,Qn=new V,us=new V,fs=new V,nu=new V,Ko=new V,Qo=new V,jo=new V,tl=new Te,el=new Te,nl=new Te,Si=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Kn.subVectors(n,e),Jo.subVectors(t,e);let a=Tn.dot(Tn),o=Tn.dot(Kn),l=Tn.dot(Jo),c=Kn.dot(Kn),h=Kn.dot(Jo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(el,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Kn.subVectors(t,e),Tn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Tn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),fs.subVectors(r,n),Ko.subVectors(t,n);let l=us.dot(Ko),c=fs.dot(Ko);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,s);let h=us.dot(Qo),u=fs.dot(Qo);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(us,a);jo.subVectors(t,r);let f=us.dot(jo),g=fs.dot(jo);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(fs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return nu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(nu,o);let p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(us,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Lp(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ie.fromWorkingColorSpace(Ze.copy(this),t),Math.round(nn(Ze.r*255,0,255))*65536+Math.round(nn(Ze.g*255,0,255))*256+Math.round(nn(Ze.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ue){ie.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(jr);let n=ko(Mi.h,jr.h,e),s=ko(Mi.s,jr.s,e),r=ko(Mi.l,jr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new kt;kt.NAMES=ff;var Xp=0,Rn=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=si(),this.name="",this.blending=ws,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=xl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},We=class extends Rn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new V,ta=new Kt,Qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}};var Da=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ua=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=0,mn=new Dt,sl=new Pe,ds=new V,hn=new kn,er=new kn,Be=new V,me=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?Ua:Da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(hn.min,er.min),hn.expandByPoint(Be),Be.addVectors(hn.max,er.max),hn.expandByPoint(Be)):(hn.expandByPoint(er.min),hn.expandByPoint(er.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(t,c),Be.add(ds)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new V,l[T]=new V;let c=new V,h=new V,u=new V,d=new Kt,f=new Kt,g=new Kt,v=new V,m=new V;function p(T,y,x){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[T].add(v),o[y].add(v),o[x].add(v),l[T].add(m),l[y].add(m),l[x].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,y=_.length;T<y;++T){let x=_[T],C=x.start,B=x.count;for(let D=C,U=C+B;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new V,b=new V,P=new V,A=new V;function R(T){P.fromBufferAttribute(s,T),A.copy(P);let y=o[T];w.copy(y),w.sub(P.multiplyScalar(P.dot(y))).normalize(),b.crossVectors(A,y);let C=b.dot(l[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,C)}for(let T=0,y=_.length;T<y;++T){let x=_[T],C=x.start,B=x.count;for(let D=C,U=C+B;D<U;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=new Dt,Bi=new Yi,ea=new Cn,su=new V,na=new V,ia=new V,sa=new V,rl=new V,ra=new V,ru=new V,aa=new V,re=class extends Pe{constructor(t=new me,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rl.fromBufferAttribute(u,t),a?ra.addScaledVector(rl,h):ra.addScaledVector(rl.sub(e),h))}e.add(ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(ea.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ea,su)===null||Bi.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(iu),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,P=w;b<P;b+=3){let A=o.getX(b),R=o.getX(b+1),T=o.getX(b+2);s=oa(this,p,t,n,c,h,u,A,R,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=oa(this,a,t,n,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,P=w;b<P;b+=3){let A=b,R=b+1,T=b+2;s=oa(this,p,t,n,c,h,u,A,R,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,w=m+1,b=m+2;s=oa(this,a,t,n,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zp(i,t,e,n,s,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ei,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);let h=Zp(i,t,e,n,na,ia,sa,ru);if(h){let u=new V;Si.getBarycoord(ru,na,ia,sa,u),s&&(h.uv=Si.getInterpolatedAttribute(s,o,l,c,u,new Kt)),r&&(h.uv1=Si.getInterpolatedAttribute(r,o,l,c,u,new Kt)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Si.getNormal(na,ia,sa,d.normal),h.face=d,h.barycoord=u}return h}var Zi=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(v,m,p,_,w,b,P,A,R,T,y){let x=b/R,C=P/T,B=b/2,D=P/2,U=A/2,Z=R+1,G=T+1,tt=0,H=0,Q=new V;for(let rt=0;rt<G;rt++){let gt=rt*C-D;for(let Nt=0;Nt<Z;Nt++){let Gt=Nt*x-B;Q[v]=Gt*_,Q[m]=gt*w,Q[p]=U,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Nt/R),u.push(1-rt/T),tt+=1}}for(let rt=0;rt<T;rt++)for(let gt=0;gt<R;gt++){let Nt=d+gt+Z*rt,Gt=d+gt+Z*(rt+1),J=d+(gt+1)+Z*(rt+1),it=d+(gt+1)+Z*rt;l.push(Nt,Gt,it),l.push(Gt,J,it),H+=6}o.addGroup(f,H,y),f+=H,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function df(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Jp={clone:Ls,merge:Qe},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Rn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Na=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new V,au=new Kt,ou=new Kt,ze=class extends Na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,au,ou),e.subVectors(ou,au)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,oc=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(ps,ms,t,e);s.layers=this.layers,this.add(s);let r=new ze(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new ze(ps,ms,t,e);a.layers=this.layers,this.add(a);let o=new ze(ps,ms,t,e);o.layers=this.layers,this.add(o);let l=new ze(ps,ms,t,e);l.layers=this.layers,this.add(l);let c=new ze(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fa=class extends ke{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lc=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ti});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=je),new oc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},al=new V,jp=new V,tm=new Zt,ti=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=al.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Cn,la=new V,dr=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],w=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,m-f,b-p).normalize(),n[1].setComponents(l+r,d+c,m+f,b+p).normalize(),n[2].setComponents(l+a,d+h,m+g,b+_).normalize(),n[3].setComponents(l-a,d-h,m-g,b-_).normalize(),n[4].setComponents(l-o,d-u,m-v,b-w).normalize(),e===ii)n[5].setComponents(l+o,d+u,m+v,b+w).normalize();else if(e===Ca)n[5].setComponents(o,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var _e=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let w=0;w<c;w++){let b=w*u-r;g.push(b,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let w=_+c*p,b=_+c*(p+1),P=_+1+c*(p+1),A=_+1+c*p;f.push(w,b,A),f.push(b,P,A)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:am,alphatest_pars_fragment:om,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:fm,beginnormal_vertex:dm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:xm,clipping_planes_vertex:_m,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:wm,color_vertex:Sm,common:Tm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Em,displacementmap_pars_vertex:Cm,displacementmap_vertex:Rm,emissivemap_fragment:Im,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Um,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Zm,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Vm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Xm,lights_pars_begin:Ym,lights_toon_fragment:$m,lights_toon_pars_fragment:Jm,lights_phong_fragment:Km,lights_phong_pars_fragment:Qm,lights_physical_fragment:jm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:o0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:v0,morphtarget_vertex:y0,normal_fragment_begin:x0,normal_fragment_maps:_0,normal_pars_fragment:M0,normal_pars_vertex:b0,normal_vertex:w0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:C0,opaque_fragment:R0,packing:I0,premultiplied_alpha_fragment:P0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:k0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:q0,specularmap_pars_fragment:X0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:$0,transmission_pars_fragment:J0,uv_pars_fragment:K0,uv_pars_vertex:Q0,uv_vertex:j0,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:hg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:vg,meshlambert_frag:yg,meshmatcap_vert:xg,meshmatcap_frag:_g,meshnormal_vert:Mg,meshnormal_frag:bg,meshphong_vert:wg,meshphong_frag:Sg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Eg,meshtoon_frag:Cg,points_vert:Rg,points_frag:Ig,shadow_vert:Pg,shadow_frag:Lg,sprite_vert:Dg,sprite_frag:Ug},ct={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},On={basic:{uniforms:Qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Qe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Qe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Qe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Qe([ct.points,ct.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Qe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Qe([ct.common,ct.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Qe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Qe([ct.sprite,ct.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Qe([ct.common,ct.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Qe([ct.lights,ct.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};On.physical={uniforms:Qe([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var ca={r:0,b:0,g:0},ki=new tn,Ng=new Dt;function Fg(i,t,e,n,s,r,a){let o=new kt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?e:t).get(w)),w}function v(_){let w=!1,b=g(_);b===null?p(o,l):b&&b.isColor&&(p(b,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,w){let b=g(w);b&&(b.isCubeTexture||b.mapping===eo)?(h===void 0&&(h=new re(new Zi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ls(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(w.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(ki)),h.material.toneMapped=ie.getTransfer(b.colorSpace)!==de,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new re(new _e(2,2),new vn({name:"BackgroundMaterial",uniforms:Ls(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ie.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,w){_.getRGB(ca,df(i)),n.buffers.color.setClear(ca.r,ca.g,ca.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function Og(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(x,C,B,D,U){let Z=!1,G=u(D,B,C);r!==G&&(r=G,c(r.object)),Z=f(x,D,B,U),Z&&g(x,D,B,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(x,C,B,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,C,B){let D=B.wireframe===!0,U=n[x.id];U===void 0&&(U={},n[x.id]=U);let Z=U[C.id];Z===void 0&&(Z={},U[C.id]=Z);let G=Z[D];return G===void 0&&(G=d(l()),Z[D]=G),G}function d(x){let C=[],B=[],D=[];for(let U=0;U<e;U++)C[U]=0,B[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,C,B,D){let U=r.attributes,Z=C.attributes,G=0,tt=B.getAttributes();for(let H in tt)if(tt[H].location>=0){let rt=U[H],gt=Z[H];if(gt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(gt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(gt=x.instanceColor)),rt===void 0||rt.attribute!==gt||gt&&rt.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function g(x,C,B,D){let U={},Z=C.attributes,G=0,tt=B.getAttributes();for(let H in tt)if(tt[H].location>=0){let rt=Z[H];rt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor));let gt={};gt.attribute=rt,rt&&rt.data&&(gt.data=rt.data),U[H]=gt,G++}r.attributes=U,r.attributesNum=G,r.index=D}function v(){let x=r.newAttributes;for(let C=0,B=x.length;C<B;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){let B=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;B[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),U[x]!==C&&(i.vertexAttribDivisor(x,C),U[x]=C)}function _(){let x=r.newAttributes,C=r.enabledAttributes;for(let B=0,D=C.length;B<D;B++)C[B]!==x[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function w(x,C,B,D,U,Z,G){G===!0?i.vertexAttribIPointer(x,C,B,U,Z):i.vertexAttribPointer(x,C,B,D,U,Z)}function b(x,C,B,D){v();let U=D.attributes,Z=B.getAttributes(),G=C.defaultAttributeValues;for(let tt in Z){let H=Z[tt];if(H.location>=0){let Q=U[tt];if(Q===void 0&&(tt==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),tt==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let rt=Q.normalized,gt=Q.itemSize,Nt=t.get(Q);if(Nt===void 0)continue;let Gt=Nt.buffer,J=Nt.type,it=Nt.bytesPerElement,vt=J===i.INT||J===i.UNSIGNED_INT||Q.gpuType===Bc;if(Q.isInterleavedBufferAttribute){let lt=Q.data,wt=lt.stride,Pt=Q.offset;if(lt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<H.locationSize;Wt++)p(H.location+Wt,lt.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Wt=0;Wt<H.locationSize;Wt++)m(H.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let Wt=0;Wt<H.locationSize;Wt++)w(H.location+Wt,gt/H.locationSize,J,rt,wt*it,(Pt+gt/H.locationSize*Wt)*it,vt)}else{if(Q.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,Q.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let lt=0;lt<H.locationSize;lt++)w(H.location+lt,gt/H.locationSize,J,rt,gt*it,gt/H.locationSize*lt*it,vt)}}else if(G!==void 0){let rt=G[tt];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}_()}function P(){T();for(let x in n){let C=n[x];for(let B in C){let D=C[B];for(let U in D)h(D[U].object),delete D[U];delete C[B]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let B in C){let D=C[B];for(let U in D)h(D[U].object),delete D[U];delete C[B]}delete n[x.id]}function R(x){for(let C in n){let B=n[C];if(B[x.id]===void 0)continue;let D=B[x.id];for(let U in D)h(D[U].object),delete D[U];delete B[x.id]}}function T(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Bg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==gn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let T=R===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==oi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==An&&!T)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function kg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,w=_*4,b=p.clippingState||null;l.value=b,b=h(g,d,w,f);for(let P=0;P!==w;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=f;w!==v;++w,b+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Vg(i){let t=new WeakMap;function e(a,o){return o===El?a.mapping=Cs:o===Cl&&(a.mapping=Rs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===El||o===Cl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new lc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Oa=class extends Na{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bs=4,lu=[.125,.215,.35,.446,.526,.582],Wi=20,ol=new Oa,cu=new kt,ll=null,cl=0,hl=0,ul=!1,Hi=(1+Math.sqrt(5))/2,gs=1/Hi,hu=[new V(-Hi,gs,0),new V(Hi,gs,0),new V(-gs,0,Hi),new V(gs,0,Hi),new V(0,Hi,-gs),new V(0,Hi,gs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:wr,format:gn,colorSpace:Os,depthBuffer:!1},s=uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=Gg(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,n,s){let o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(cu),h.toneMapping=Ai,h.autoClear=!1;let f=new We({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new re(new Zi,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(cu),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;ha(s,_*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cs||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ol)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hu[(s-r-1)%hu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Wi;m>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);let p=[],_=0;for(let R=0;R<Wi;++R){let T=R/v,y=Math.exp(-T*T/2);p.push(y),R===0?_+=y:R<m&&(_+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let b=this._sizeLods[s],P=3*b*(s>w-bs?s-w+bs:0),A=4*(this._cubeSize-b);ha(e,P,A,3*b,2*b),l.setRenderTarget(e),l.render(u,ol)}};function Hg(i){let t=[],e=[],n=[],s=i,r=i-bs+1+lu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-bs?l=lu[a-i+bs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),w=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,T=A>2?0:-1,y=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];_.set(y,v*g*A),w.set(d,m*g*A);let x=[A,A,A,A,A,A];b.set(x,p*g*A)}let P=new me;P.setAttribute("position",new Qt(_,v)),P.setAttribute("uv",new Qt(w,m)),P.setAttribute("faceIndex",new Qt(b,p)),t.push(P),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uu(i,t,e){let n=new En(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gg(i,t,e){let n=new Float32Array(Wi),s=new V(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function fu(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function du(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function Wg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===El||l===Cl,h=l===Cs||l===Rs;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ds(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ds(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function qg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let w=0,b=_.length;w<b;w+=3){let P=_[w+0],A=_[w+1],R=_[w+2];d.push(P,A,A,R,R,P)}}else if(g!==void 0){let _=g.array;v=g.version;for(let w=0,b=_.length/3-1;w<b;w+=3){let P=w+0,A=w+1,R=w+2;d.push(P,A,A,R,R,P)}}else return;let m=new(uf(d)?Ua:Da)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Yg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $g(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let y=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let b=o.attributes.position.count*w,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*P*4*u),R=new La(A,b,P,u);R.type=An,R.needsUpdate=!0;let T=w*4;for(let x=0;x<u;x++){let C=m[x],B=p[x],D=_[x],U=b*P*4*x;for(let Z=0;Z<C.count;Z++){let G=Z*T;f===!0&&(s.fromBufferAttribute(C,Z),A[U+G+0]=s.x,A[U+G+1]=s.y,A[U+G+2]=s.z,A[U+G+3]=0),g===!0&&(s.fromBufferAttribute(B,Z),A[U+G+4]=s.x,A[U+G+5]=s.y,A[U+G+6]=s.z,A[U+G+7]=0),v===!0&&(s.fromBufferAttribute(D,Z),A[U+G+8]=s.x,A[U+G+9]=s.y,A[U+G+10]=s.z,A[U+G+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Kt(b,P)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Jg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ba=class extends ke{constructor(t,e,n,s,r,a,o,l,c,h=Ss){if(h!==Ss&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Xi),n===void 0&&h===Ps&&(n=Is),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mf=new ke,pu=new Ba(1,1),gf=new La,vf=new ac,yf=new Fa,mu=[],gu=[],vu=new Float32Array(16),yu=new Float32Array(9),xu=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Fe(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),Fe(e,n)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),Fe(e,n)}}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pu.compareFunction=hf,r=pu):r=mf,e.setTexture2D(t||r,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vf,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yf,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gf,s)}function gv(i){switch(i){case 5126:return Kg;case 35664:return Qg;case 35665:return jg;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function vv(i,t){i.uniform1fv(this.addr,t)}function yv(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function xv(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function _v(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Mv(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bv(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wv(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sv(i,t){i.uniform1iv(this.addr,t)}function Tv(i,t){i.uniform2iv(this.addr,t)}function Av(i,t){i.uniform3iv(this.addr,t)}function Ev(i,t){i.uniform4iv(this.addr,t)}function Cv(i,t){i.uniform1uiv(this.addr,t)}function Rv(i,t){i.uniform2uiv(this.addr,t)}function Iv(i,t){i.uniform3uiv(this.addr,t)}function Pv(i,t){i.uniform4uiv(this.addr,t)}function Lv(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mf,r[a])}function Dv(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vf,r[a])}function Uv(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yf,r[a])}function Nv(i,t,e){let n=this.cache,s=t.length,r=io(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gf,r[a])}function Fv(i){switch(i){case 5126:return vv;case 35664:return yv;case 35665:return xv;case 35666:return _v;case 35674:return Mv;case 35675:return bv;case 35676:return wv;case 5124:case 35670:return Sv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Cv;case 36294:return Rv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function Ov(i,t,e){let n=i.name,s=n.length;for(fl.lastIndex=0;;){let r=fl.exec(n),a=fl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_u(e,c===void 0?new cc(o,i,t):new hc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uc(o),_u(e,u)),e=u}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ov(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bv=37297,zv=0;function kv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new Zt;function Vv(i){ie._getMatrix(bu,ie.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case no:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kv(i.getShaderSource(t),a)}else return s}function Hv(i,t){let e=Vv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gv(i,t){let e;switch(t){case pp:e="Linear";break;case mp:e="Reinhard";break;case gp:e="Cineon";break;case vp:e="ACESFilmic";break;case Oc:e="AgX";break;case xp:e="Neutral";break;case yp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ua=new V;function Wv(){ie.getLuminanceCoefficients(ua);let i=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Xv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cr(i){return i!==""}function Su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(Zv,Jv)}var $v=new Map;function Jv(i,t){let e=Vt[t];if(e===void 0){let n=$v.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fc(e)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(Kv,Qv)}function Qv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function jv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function ty(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ey(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fc:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function iy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jv(e),c=ty(e),h=ey(e),u=ny(e),d=iy(e),f=qv(e),g=Xv(r),v=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(m=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=fc(a),a=Su(a,e),a=Tu(a,e),o=fc(o),o=Su(o,e),o=Tu(o,e),a=Au(a),o=Au(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=_+m+a,b=_+p+o,P=Mu(s,s.VERTEX_SHADER,w),A=Mu(s,s.FRAGMENT_SHADER,b);s.attachShader(v,P),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(P).trim(),U=s.getShaderInfoLog(A).trim(),Z=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,A);else{let tt=wu(s,P,"vertex"),H=wu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+tt+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||U==="")&&(G=!1);G&&(C.diagnostics={runnable:Z,programLog:B,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(P),s.deleteShader(A),T=new As(s,v),y=Yv(s,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Bv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var ry=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pc(t),e.set(t,n)),n}},pc=class{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}};function ay(i,t,e,n,s,r,a){let o=new fr,l=new dc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,C,B,D){let U=B.fog,Z=D.geometry,G=y.isMeshStandardMaterial?B.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),H=tt&&tt.mapping===eo?tt.image.height:null,Q=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let rt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gt=rt!==void 0?rt.length:0,Nt=0;Z.morphAttributes.position!==void 0&&(Nt=1),Z.morphAttributes.normal!==void 0&&(Nt=2),Z.morphAttributes.color!==void 0&&(Nt=3);let Gt,J,it,vt;if(Q){let ue=On[Q];Gt=ue.vertexShader,J=ue.fragmentShader}else Gt=y.vertexShader,J=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),vt=l.getFragmentShaderID(y);let lt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,Wt=D.isBatchedMesh===!0,ee=!!y.map,O=!!y.matcap,Y=!!tt,L=!!y.aoMap,Et=!!y.lightMap,ut=!!y.bumpMap,xt=!!y.normalMap,Lt=!!y.displacementMap,be=!!y.emissiveMap,Ft=!!y.metalnessMap,I=!!y.roughnessMap,M=y.anisotropy>0,W=y.clearcoat>0,et=y.dispersion>0,st=y.iridescence>0,j=y.sheen>0,Ct=y.transmission>0,dt=M&&!!y.anisotropyMap,_t=W&&!!y.clearcoatMap,ne=W&&!!y.clearcoatNormalMap,at=W&&!!y.clearcoatRoughnessMap,Mt=st&&!!y.iridescenceMap,zt=st&&!!y.iridescenceThicknessMap,Ht=j&&!!y.sheenColorMap,bt=j&&!!y.sheenRoughnessMap,te=!!y.specularMap,Jt=!!y.specularColorMap,ve=!!y.specularIntensityMap,N=Ct&&!!y.transmissionMap,ft=Ct&&!!y.thicknessMap,$=!!y.gradientMap,nt=!!y.alphaMap,yt=y.alphaTest>0,pt=!!y.alphaHash,Xt=!!y.extensions,Re=Ai;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Re=i.toneMapping);let Xe={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:J,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Wt,batchingColor:Wt&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Os,alphaToCoverage:!!y.alphaToCoverage,map:ee,matcap:O,envMap:Y,envMapMode:Y&&tt.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Et,bumpMap:ut,normalMap:xt,displacementMap:d&&Lt,emissiveMap:be,normalMapObjectSpace:xt&&y.normalMapType===Sp,normalMapTangentSpace:xt&&y.normalMapType===Wc,metalnessMap:Ft,roughnessMap:I,anisotropy:M,anisotropyMap:dt,clearcoat:W,clearcoatMap:_t,clearcoatNormalMap:ne,clearcoatRoughnessMap:at,dispersion:et,iridescence:st,iridescenceMap:Mt,iridescenceThicknessMap:zt,sheen:j,sheenColorMap:Ht,sheenRoughnessMap:bt,specularMap:te,specularColorMap:Jt,specularIntensityMap:ve,transmission:Ct,transmissionMap:N,thicknessMap:ft,gradientMap:$,opaque:y.transparent===!1&&y.blending===ws&&y.alphaToCoverage===!1,alphaMap:nt,alphaTest:yt,alphaHash:pt,combine:y.combine,mapUv:ee&&v(y.map.channel),aoMapUv:L&&v(y.aoMap.channel),lightMapUv:Et&&v(y.lightMap.channel),bumpMapUv:ut&&v(y.bumpMap.channel),normalMapUv:xt&&v(y.normalMap.channel),displacementMapUv:Lt&&v(y.displacementMap.channel),emissiveMapUv:be&&v(y.emissiveMap.channel),metalnessMapUv:Ft&&v(y.metalnessMap.channel),roughnessMapUv:I&&v(y.roughnessMap.channel),anisotropyMapUv:dt&&v(y.anisotropyMap.channel),clearcoatMapUv:_t&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(y.sheenRoughnessMap.channel),specularMapUv:te&&v(y.specularMap.channel),specularColorMapUv:Jt&&v(y.specularColorMap.channel),specularIntensityMapUv:ve&&v(y.specularIntensityMap.channel),transmissionMapUv:N&&v(y.transmissionMap.channel),thicknessMapUv:ft&&v(y.thicknessMap.channel),alphaMapUv:nt&&v(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xt||M),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Z.attributes.uv&&(ee||nt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Nt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:ee&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:be&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ei,flipSided:y.side===sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)x.push(C),x.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(_(x,y),w(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function _(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function w(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let x=g[y.type],C;if(x){let B=On[x];C=Jp.clone(B.uniforms)}else C=y.uniforms;return C}function P(y,x){let C;for(let B=0,D=h.length;B<D;B++){let U=h[B];if(U.cacheKey===x){C=U,++C.usedTimes;break}}return C===void 0&&(C=new sy(i,x,y,r),h.push(C)),C}function A(y){if(--y.usedTimes===0){let x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function R(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:T}}function oy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ru(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||ly),n.length>1&&n.sort(d||Cu),s.length>1&&s.sort(d||Cu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new kt};break;case"SpotLight":e={position:new V,direction:new V,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fy=0;function dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i){let t=new hy,e=uy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Dt,a=new Dt;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,w=0,b=0,P=0,A=0,R=0;c.sort(dy);for(let y=0,x=c.length;y<x;y++){let C=c[y],B=C.color,D=C.intensity,U=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*D,u+=B.g*D,d+=B.b*D;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],D);R++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,H=e.get(C);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=G,f++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(B).multiplyScalar(D),G.distance=U,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;let tt=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,tt.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=tt.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=Z,b++}v++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(B).multiplyScalar(D),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let tt=C.shadow,H=e.get(C);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,H.shadowCameraNear=tt.camera.near,H.shadowCameraFar=tt.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(D),G.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==w||T.numSpotShadows!==b||T.numSpotMaps!==P||T.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,T.directionalLength=f,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=w,T.numSpotShadows=b,T.numSpotMaps=P,T.numLightProbes=R,n.version=fy++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let w=c[p];if(w.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(w.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new py(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function my(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var mc=class extends Rn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends Rn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`;function yy(i,t,e){let n=new dr,s=new Kt,r=new Kt,a=new Te,o=new mc({depthPacking:wp}),l=new gc,c={},h=e.maxTextureSize,u={[Ei]:sn,[sn]:Ei,[ei]:ei},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:gy,fragmentShader:vy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let p=this.type;this.render=function(A,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ti),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=p!==jn&&this.type===jn,U=p===jn&&this.type!==jn;for(let Z=0,G=A.length;Z<G;Z++){let tt=A[Z],H=tt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();if(s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||D===!0||U===!0){let gt=this.type!==jn?{minFilter:un,magFilter:un}:{};H.map!==null&&H.map.dispose(),H.map=new En(s.x,s.y,gt),H.map.texture.name=tt.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let rt=H.getViewportCount();for(let gt=0;gt<rt;gt++){let Nt=H.getViewport(gt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),B.viewport(a),H.updateMatrices(tt,gt),n=H.getFrustum(),b(R,T,H.camera,tt,this.type)}H.isPointLightShadow!==!0&&this.type===jn&&_(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,x,C)};function _(A,R){let T=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,T,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,T,f,v,null)}function w(A,R,T,y){let x=null,C=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)x=C;else if(x=T.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=x.uuid,D=R.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let Z=U[D];Z===void 0&&(Z=x.clone(),U[D]=Z,R.addEventListener("dispose",P)),x=Z}if(x.visible=R.visible,x.wireframe=R.wireframe,y===jn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=i.properties.get(x);B.light=T}return x}function b(A,R,T,y,x){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let D=t.update(A),U=A.material;if(Array.isArray(U)){let Z=D.groups;for(let G=0,tt=Z.length;G<tt;G++){let H=Z[G],Q=U[H.materialIndex];if(Q&&Q.visible){let rt=w(A,Q,y,x);A.onBeforeShadow(i,A,R,T,D,rt,H),i.renderBufferDirect(T,null,D,rt,A,H),A.onAfterShadow(i,A,R,T,D,rt,H)}}}else if(U.visible){let Z=w(A,U,y,x);A.onBeforeShadow(i,A,R,T,D,Z,null),i.renderBufferDirect(T,null,D,Z,A,null),A.onAfterShadow(i,A,R,T,D,Z,null)}}let B=A.children;for(let D=0,U=B.length;D<U;D++)b(B[D],R,T,y,x)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let y=c[T],x=A.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}var xy={[_l]:Ml,[bl]:Tl,[wl]:Al,[Es]:Sl,[Ml]:_l,[Tl]:bl,[Al]:wl,[Sl]:Es};function _y(i,t){function e(){let N=!1,ft=new Te,$=null,nt=new Te(0,0,0,0);return{setMask:function(yt){$!==yt&&!N&&(i.colorMask(yt,yt,yt,yt),$=yt)},setLocked:function(yt){N=yt},setClear:function(yt,pt,Xt,Re,Xe){Xe===!0&&(yt*=Re,pt*=Re,Xt*=Re),ft.set(yt,pt,Xt,Re),nt.equals(ft)===!1&&(i.clearColor(yt,pt,Xt,Re),nt.copy(ft))},reset:function(){N=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,$=null,nt=null,yt=null;return{setReversed:function(pt){if(ft!==pt){let Xt=t.get("EXT_clip_control");ft?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Re=yt;yt=null,this.setClear(Re)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?lt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(pt){$!==pt&&!N&&(i.depthMask(pt),$=pt)},setFunc:function(pt){if(ft&&(pt=xy[pt]),nt!==pt){switch(pt){case _l:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=pt}},setLocked:function(pt){N=pt},setClear:function(pt){yt!==pt&&(ft&&(pt=1-pt),i.clearDepth(pt),yt=pt)},reset:function(){N=!1,$=null,nt=null,yt=null,ft=!1}}}function s(){let N=!1,ft=null,$=null,nt=null,yt=null,pt=null,Xt=null,Re=null,Xe=null;return{setTest:function(ue){N||(ue?lt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ue){ft!==ue&&!N&&(i.stencilMask(ue),ft=ue)},setFunc:function(ue,Mn,Xn){($!==ue||nt!==Mn||yt!==Xn)&&(i.stencilFunc(ue,Mn,Xn),$=ue,nt=Mn,yt=Xn)},setOp:function(ue,Mn,Xn){(pt!==ue||Xt!==Mn||Re!==Xn)&&(i.stencilOp(ue,Mn,Xn),pt=ue,Xt=Mn,Re=Xn)},setLocked:function(ue){N=ue},setClear:function(ue){Xe!==ue&&(i.clearStencil(ue),Xe=ue)},reset:function(){N=!1,ft=null,$=null,nt=null,yt=null,pt=null,Xt=null,Re=null,Xe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,w=null,b=null,P=null,A=null,R=new kt(0,0,0),T=0,y=!1,x=null,C=null,B=null,D=null,U=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=tt>=2);let Q=null,rt={},gt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Gt=new Te().fromArray(gt),J=new Te().fromArray(Nt);function it(N,ft,$,nt){let yt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<$;Xt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(ft+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return pt}let vt={};vt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Es),ut(!1),xt(Dh),lt(i.CULL_FACE),L(Ti);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function wt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Pt(N,ft){return u[N]!==ft?(i.bindFramebuffer(N,ft),u[N]=ft,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Wt(N,ft){let $=f,nt=!1;if(N){$=d.get(ft),$===void 0&&($=[],d.set(ft,$));let yt=N.textures;if($.length!==yt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Xt=yt.length;pt<Xt;pt++)$[pt]=i.COLOR_ATTACHMENT0+pt;$.length=yt.length,nt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,nt=!0);nt&&i.drawBuffers($)}function ee(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let O={[Gi]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};O[Kd]=i.MIN,O[Qd]=i.MAX;let Y={[jd]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function L(N,ft,$,nt,yt,pt,Xt,Re,Xe,ue){if(N===Ti){v===!0&&(wt(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),N!==Zd){if(N!==m||ue!==y){if((p!==Gi||b!==Gi)&&(i.blendEquation(i.FUNC_ADD),p=Gi,b=Gi),ue)switch(N){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.ONE,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,w=null,P=null,A=null,R.set(0,0,0),T=0,m=N,y=ue}return}yt=yt||ft,pt=pt||$,Xt=Xt||nt,(ft!==p||yt!==b)&&(i.blendEquationSeparate(O[ft],O[yt]),p=ft,b=yt),($!==_||nt!==w||pt!==P||Xt!==A)&&(i.blendFuncSeparate(Y[$],Y[nt],Y[pt],Y[Xt]),_=$,w=nt,P=pt,A=Xt),(Re.equals(R)===!1||Xe!==T)&&(i.blendColor(Re.r,Re.g,Re.b,Xe),R.copy(Re),T=Xe),m=N,y=!1}function Et(N,ft){N.side===ei?wt(i.CULL_FACE):lt(i.CULL_FACE);let $=N.side===sn;ft&&($=!$),ut($),N.blending===ws&&N.transparent===!1?L(Ti):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let nt=N.stencilWrite;o.setTest(nt),nt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),be(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function xt(N){N!==Xd?(lt(i.CULL_FACE),N!==C&&(N===Dh?i.cullFace(i.BACK):N===Yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),C=N}function Lt(N){N!==B&&(G&&i.lineWidth(N),B=N)}function be(N,ft,$){N?(lt(i.POLYGON_OFFSET_FILL),(D!==ft||U!==$)&&(i.polygonOffset(ft,$),D=ft,U=$)):wt(i.POLYGON_OFFSET_FILL)}function Ft(N){N?lt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function I(N){N===void 0&&(N=i.TEXTURE0+Z-1),Q!==N&&(i.activeTexture(N),Q=N)}function M(N,ft,$){$===void 0&&(Q===null?$=i.TEXTURE0+Z-1:$=Q);let nt=rt[$];nt===void 0&&(nt={type:void 0,texture:void 0},rt[$]=nt),(nt.type!==N||nt.texture!==ft)&&(Q!==$&&(i.activeTexture($),Q=$),i.bindTexture(N,ft||vt[N]),nt.type=N,nt.texture=ft)}function W(){let N=rt[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(N){Gt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Gt.copy(N))}function bt(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function te(N,ft){let $=c.get(ft);$===void 0&&($=new WeakMap,c.set(ft,$));let nt=$.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(ft,N.name),$.set(N,nt))}function Jt(N,ft){let nt=c.get(ft).get(N);l.get(ft)!==nt&&(i.uniformBlockBinding(ft,nt,N.__bindingPointIndex),l.set(ft,nt))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,rt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,w=null,b=null,P=null,A=null,R=new kt(0,0,0),T=0,y=!1,x=null,C=null,B=null,D=null,U=null,Gt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:wt,bindFramebuffer:Pt,drawBuffers:Wt,useProgram:ee,setBlending:L,setMaterial:Et,setFlipSided:ut,setCullFace:xt,setLineWidth:Lt,setPolygonOffset:be,setScissorTest:Ft,activeTexture:I,bindTexture:M,unbindTexture:W,compressedTexImage2D:et,compressedTexImage3D:st,texImage2D:Mt,texImage3D:zt,updateUBOMapping:te,uniformBlockBinding:Jt,texStorage2D:ne,texStorage3D:at,texSubImage2D:j,texSubImage3D:Ct,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Ht,viewport:bt,reset:ve}}function Pu(i,t,e,n){let s=My(n);switch(e){case sf:return i*t;case af:return i*t;case of:return i*t*2;case Sr:return i*t/s.components*s.byteLength;case Vc:return i*t/s.components*s.byteLength;case lf:return i*t*2/s.components*s.byteLength;case Hc:return i*t*2/s.components*s.byteLength;case rf:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Gc:return i*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Ul:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Aa:case Kl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cf:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function My(i){switch(i){case oi:case tf:return{byteLength:1,components:1};case ur:case ef:case wr:return{byteLength:2,components:1};case zc:case kc:return{byteLength:2,components:4};case Xi:case Bc:case An:return{byteLength:4,components:1};case nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function by(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return f?new OffscreenCanvas(I,M):Ia("canvas")}function v(I,M,W){let et=1,st=Ft(I);if((st.width>W||st.height>W)&&(et=W/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(et*st.width),Ct=Math.floor(et*st.height);u===void 0&&(u=g(j,Ct));let dt=M?g(j,Ct):u;return dt.width=j,dt.height=Ct,dt.getContext("2d").drawImage(I,0,0,j,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+Ct+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,M,W,et,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=M;if(M===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),M===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),M===i.RGBA){let Ct=st?no:ie.getTransfer(et);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Ct===de?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(I,M){let W;return I?M===null||M===Xi||M===Is?W=i.DEPTH24_STENCIL8:M===An?W=i.DEPTH32F_STENCIL8:M===ur&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xi||M===Is?W=i.DEPTH_COMPONENT24:M===An?W=i.DEPTH_COMPONENT32F:M===ur&&(W=i.DEPTH_COMPONENT16),W}function P(I,M){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==je?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function A(I){let M=I.target;M.removeEventListener("dispose",A),T(M),M.isVideoTexture&&h.delete(M)}function R(I){let M=I.target;M.removeEventListener("dispose",R),x(M)}function T(I){let M=n.get(I);if(M.__webglInit===void 0)return;let W=I.source,et=d.get(W);if(et){let st=et[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(I),Object.keys(et).length===0&&d.delete(W)}n.remove(I)}function y(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let W=I.source,et=d.get(W);delete et[M.__cacheKey],a.memory.textures--}function x(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let st=0;st<M.__webglFramebuffer[et].length;st++)i.deleteFramebuffer(M.__webglFramebuffer[et][st]);else i.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)i.deleteFramebuffer(M.__webglFramebuffer[et]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=I.textures;for(let et=0,st=W.length;et<st;et++){let j=n.get(W[et]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(W[et])}n.remove(I)}let C=0;function B(){C=0}function D(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function U(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Z(I,M){let W=n.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,I,M);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function G(I,M){let W=n.get(I);if(I.version>0&&W.__version!==I.version){J(W,I,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function tt(I,M){let W=n.get(I);if(I.version>0&&W.__version!==I.version){J(W,I,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function H(I,M){let W=n.get(I);if(I.version>0&&W.__version!==I.version){it(W,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let Q={[ai]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},rt={[un]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},gt={[Tp]:i.NEVER,[Pp]:i.ALWAYS,[Ap]:i.LESS,[hf]:i.LEQUAL,[Ep]:i.EQUAL,[Ip]:i.GEQUAL,[Cp]:i.GREATER,[Rp]:i.NOTEQUAL};function Nt(I,M){if(M.type===An&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===je||M.magFilter===Oo||M.magFilter===qr||M.magFilter===ni||M.minFilter===je||M.minFilter===Oo||M.minFilter===qr||M.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,rt[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,rt[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===un||M.minFilter!==qr&&M.minFilter!==ni||M.type===An&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Gt(I,M){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",A));let et=M.source,st=d.get(et);st===void 0&&(st={},d.set(et,st));let j=U(M);if(j!==I.__cacheKey){st[j]===void 0&&(st[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[j].usedTimes++;let Ct=st[I.__cacheKey];Ct!==void 0&&(st[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&y(M)),I.__cacheKey=j,I.__webglTexture=st[j].texture}return W}function J(I,M,W){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let st=Gt(I,M),j=M.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+W);let Ct=n.get(j);if(j.version!==Ct.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let dt=ie.getPrimaries(ie.workingColorSpace),_t=M.colorSpace===wi?null:ie.getPrimaries(M.colorSpace),ne=M.colorSpace===wi||dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let at=v(M.image,!1,s.maxTextureSize);at=be(M,at);let Mt=r.convert(M.format,M.colorSpace),zt=r.convert(M.type),Ht=w(M.internalFormat,Mt,zt,M.colorSpace,M.isVideoTexture);Nt(et,M);let bt,te=M.mipmaps,Jt=M.isVideoTexture!==!0,ve=Ct.__version===void 0||st===!0,N=j.dataReady,ft=P(M,at);if(M.isDepthTexture)Ht=b(M.format===Ps,M.type),ve&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Mt,zt,null));else if(M.isDataTexture)if(te.length>0){Jt&&ve&&e.texStorage2D(i.TEXTURE_2D,ft,Ht,te[0].width,te[0].height);for(let $=0,nt=te.length;$<nt;$++)bt=te[$],Jt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,zt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ht,bt.width,bt.height,0,Mt,zt,bt.data);M.generateMipmaps=!1}else Jt?(ve&&e.texStorage2D(i.TEXTURE_2D,ft,Ht,at.width,at.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Mt,zt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Mt,zt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Jt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ht,te[0].width,te[0].height,at.depth);for(let $=0,nt=te.length;$<nt;$++)if(bt=te[$],M.format!==gn)if(Mt!==null)if(Jt){if(N)if(M.layerUpdates.size>0){let yt=Pu(bt.width,bt.height,M.format,M.type);for(let pt of M.layerUpdates){let Xt=bt.data.subarray(pt*yt/bt.data.BYTES_PER_ELEMENT,(pt+1)*yt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,pt,bt.width,bt.height,1,Mt,Xt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,at.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ht,bt.width,bt.height,at.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,at.depth,Mt,zt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ht,bt.width,bt.height,at.depth,0,Mt,zt,bt.data)}else{Jt&&ve&&e.texStorage2D(i.TEXTURE_2D,ft,Ht,te[0].width,te[0].height);for(let $=0,nt=te.length;$<nt;$++)bt=te[$],M.format!==gn?Mt!==null?Jt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ht,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,zt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ht,bt.width,bt.height,0,Mt,zt,bt.data)}else if(M.isDataArrayTexture)if(Jt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ht,at.width,at.height,at.depth),N)if(M.layerUpdates.size>0){let $=Pu(at.width,at.height,M.format,M.type);for(let nt of M.layerUpdates){let yt=at.data.subarray(nt*$/at.data.BYTES_PER_ELEMENT,(nt+1)*$/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,Mt,zt,yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,zt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,Mt,zt,at.data);else if(M.isData3DTexture)Jt?(ve&&e.texStorage3D(i.TEXTURE_3D,ft,Ht,at.width,at.height,at.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,zt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,Mt,zt,at.data);else if(M.isFramebufferTexture){if(ve)if(Jt)e.texStorage2D(i.TEXTURE_2D,ft,Ht,at.width,at.height);else{let $=at.width,nt=at.height;for(let yt=0;yt<ft;yt++)e.texImage2D(i.TEXTURE_2D,yt,Ht,$,nt,0,Mt,zt,null),$>>=1,nt>>=1}}else if(te.length>0){if(Jt&&ve){let $=Ft(te[0]);e.texStorage2D(i.TEXTURE_2D,ft,Ht,$.width,$.height)}for(let $=0,nt=te.length;$<nt;$++)bt=te[$],Jt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt,zt,bt):e.texImage2D(i.TEXTURE_2D,$,Ht,Mt,zt,bt);M.generateMipmaps=!1}else if(Jt){if(ve){let $=Ft(at);e.texStorage2D(i.TEXTURE_2D,ft,Ht,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,zt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Mt,zt,at);m(M)&&p(et),Ct.__version=j.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function it(I,M,W){if(M.image.length!==6)return;let et=Gt(I,M),st=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let j=n.get(st);if(st.version!==j.__version||et===!0){e.activeTexture(i.TEXTURE0+W);let Ct=ie.getPrimaries(ie.workingColorSpace),dt=M.colorSpace===wi?null:ie.getPrimaries(M.colorSpace),_t=M.colorSpace===wi||Ct===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ne=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let nt=0;nt<6;nt++)!ne&&!at?Mt[nt]=v(M.image[nt],!0,s.maxCubemapSize):Mt[nt]=at?M.image[nt].image:M.image[nt],Mt[nt]=be(M,Mt[nt]);let zt=Mt[0],Ht=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),te=w(M.internalFormat,Ht,bt,M.colorSpace),Jt=M.isVideoTexture!==!0,ve=j.__version===void 0||et===!0,N=st.dataReady,ft=P(M,zt);Nt(i.TEXTURE_CUBE_MAP,M);let $;if(ne){Jt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,zt.width,zt.height);for(let nt=0;nt<6;nt++){$=Mt[nt].mipmaps;for(let yt=0;yt<$.length;yt++){let pt=$[yt];M.format!==gn?Ht!==null?Jt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,pt.width,pt.height,Ht,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,te,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,0,0,pt.width,pt.height,Ht,bt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt,te,pt.width,pt.height,0,Ht,bt,pt.data)}}}else{if($=M.mipmaps,Jt&&ve){$.length>0&&ft++;let nt=Ft(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt[nt].width,Mt[nt].height,Ht,bt,Mt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Mt[nt].width,Mt[nt].height,0,Ht,bt,Mt[nt].data);for(let yt=0;yt<$.length;yt++){let Xt=$[yt].image[nt].image;Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,Xt.width,Xt.height,Ht,bt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,te,Xt.width,Xt.height,0,Ht,bt,Xt.data)}}else{Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ht,bt,Mt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,te,Ht,bt,Mt[nt]);for(let yt=0;yt<$.length;yt++){let pt=$[yt];Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,0,0,Ht,bt,pt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt+1,te,Ht,bt,pt.image[nt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),j.__version=st.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function vt(I,M,W,et,st,j){let Ct=r.convert(W.format,W.colorSpace),dt=r.convert(W.type),_t=w(W.internalFormat,Ct,dt,W.colorSpace),ne=n.get(M),at=n.get(W);if(at.__renderTarget=M,!ne.__hasExternalTextures){let Mt=Math.max(1,M.width>>j),zt=Math.max(1,M.height>>j);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,j,_t,Mt,zt,M.depth,0,Ct,dt,null):e.texImage2D(st,j,_t,Mt,zt,0,Ct,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,st,at.__webglTexture,0,ut(M)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,st,at.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let et=M.depthTexture,st=et&&et.isDepthTexture?et.type:null,j=b(M.stencilBuffer,st),Ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=ut(M);xt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,j,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let et=M.textures;for(let st=0;st<et.length;st++){let j=et[st],Ct=r.convert(j.format,j.colorSpace),dt=r.convert(j.type),_t=w(j.internalFormat,Ct,dt,j.colorSpace),ne=ut(M);W&&xt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,_t,M.width,M.height):xt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,_t,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_t,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(M.depthTexture);et.__renderTarget=M,(!et.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let st=et.__webglTexture,j=ut(M);if(M.depthTexture.format===Ss)xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(M.depthTexture.format===Ps)xt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Pt(I){let M=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=et}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");wt(M.__webglFramebuffer,I)}else if(W){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=i.createRenderbuffer(),lt(M.__webglDepthbuffer[et],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),lt(M.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(I,M,W){let et=n.get(I);M!==void 0&&vt(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Pt(I)}function ee(I){let M=I.texture,W=n.get(I),et=n.get(M);I.addEventListener("dispose",R);let st=I.textures,j=I.isWebGLCubeRenderTarget===!0,Ct=st.length>1;if(Ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,a.memory.textures++),j){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let _t=0;_t<M.mipmaps.length;_t++)W.__webglFramebuffer[dt][_t]=i.createFramebuffer()}else W.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<M.mipmaps.length;dt++)W.__webglFramebuffer[dt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let dt=0,_t=st.length;dt<_t;dt++){let ne=n.get(st[dt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&xt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<st.length;dt++){let _t=st[dt];W.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);let ne=r.convert(_t.format,_t.colorSpace),at=r.convert(_t.type),Mt=w(_t.internalFormat,ne,at,_t.colorSpace,I.isXRRenderTarget===!0),zt=ut(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Mt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,M);for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)vt(W.__webglFramebuffer[dt][_t],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else vt(W.__webglFramebuffer[dt],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let dt=0,_t=st.length;dt<_t;dt++){let ne=st[dt],at=n.get(ne);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Nt(i.TEXTURE_2D,ne),vt(W.__webglFramebuffer,I,ne,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,et.__webglTexture),Nt(dt,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)vt(W.__webglFramebuffer[_t],I,M,i.COLOR_ATTACHMENT0,dt,_t);else vt(W.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,dt,0);m(M)&&p(dt),e.unbindTexture()}I.depthBuffer&&Pt(I)}function O(I){let M=I.textures;for(let W=0,et=M.length;W<et;W++){let st=M[W];if(m(st)){let j=_(I),Ct=n.get(st).__webglTexture;e.bindTexture(j,Ct),p(j),e.unbindTexture()}}}let Y=[],L=[];function Et(I){if(I.samples>0){if(xt(I)===!1){let M=I.textures,W=I.width,et=I.height,st=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),dt=M.length>1;if(dt)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let ne=n.get(M[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,W,et,0,0,W,et,st,i.NEAREST),l===!0&&(Y.length=0,L.length=0,Y.push(i.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Y.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let ne=n.get(M[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ut(I){return Math.min(s.maxSamples,I.samples)}function xt(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Lt(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function be(I,M){let W=I.colorSpace,et=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Os&&W!==wi&&(ie.getTransfer(W)===de?(et!==gn||st!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Ft(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=H,this.rebindTextures=Wt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=xt}function wy(i,t){function e(n,s=wi){let r,a=ie.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return i.BYTE;if(n===ef)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===wr)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===rf)return i.RGB;if(n===gn)return i.RGBA;if(n===af)return i.LUMINANCE;if(n===of)return i.LUMINANCE_ALPHA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Sr)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===lf)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Sa||n===Ta)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Nl)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===$l||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===Kl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cf||n===jl||n===tc||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vc=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ge=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sy={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new _e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=new yc,m=e.getContextAttributes(),p=null,_=null,w=[],b=[],P=new Kt,A=null,R=new ze;R.viewport=new Te;let T=new ze;T.viewport=new Te;let y=[R,T],x=new vc,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let it=w[J];return it===void 0&&(it=new hr,w[J]=it),it.getTargetRaySpace()},this.getControllerGrip=function(J){let it=w[J];return it===void 0&&(it=new hr,w[J]=it),it.getGripSpace()},this.getHand=function(J){let it=w[J];return it===void 0&&(it=new hr,w[J]=it),it.getHandSpace()};function D(J){let it=b.indexOf(J.inputSource);if(it===-1)return;let vt=w[it];vt!==void 0&&(vt.update(J.inputSource,J.frame,c||a),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<w.length;J++){let it=b[J];it!==null&&(b[J]=null,w[J].disconnect(it))}C=null,B=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new En(f.framebufferWidth,f.framebufferHeight,{format:gn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,vt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Ps:Ss,vt=m.stencil?Is:Xi);let wt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new En(d.textureWidth,d.textureHeight,{format:gn,type:oi,depthTexture:new Ba(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(J){for(let it=0;it<J.removed.length;it++){let vt=J.removed[it],lt=b.indexOf(vt);lt>=0&&(b[lt]=null,w[lt].disconnect(vt))}for(let it=0;it<J.added.length;it++){let vt=J.added[it],lt=b.indexOf(vt);if(lt===-1){for(let Pt=0;Pt<w.length;Pt++)if(Pt>=b.length){b.push(vt),lt=Pt;break}else if(b[Pt]===null){b[Pt]=vt,lt=Pt;break}if(lt===-1)break}let wt=w[lt];wt&&wt.connect(vt)}}let G=new V,tt=new V;function H(J,it,vt){G.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);let lt=G.distanceTo(tt),wt=it.projectionMatrix.elements,Pt=vt.projectionMatrix.elements,Wt=wt[14]/(wt[10]-1),ee=wt[14]/(wt[10]+1),O=(wt[9]+1)/wt[5],Y=(wt[9]-1)/wt[5],L=(wt[8]-1)/wt[0],Et=(Pt[8]+1)/Pt[0],ut=Wt*L,xt=Wt*Et,Lt=lt/(-L+Et),be=Lt*-L;if(it.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(be),J.translateZ(Lt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),wt[10]===-1)J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Ft=Wt+Lt,I=ee+Lt,M=ut-be,W=xt+(lt-be),et=O*ee/I*Ft,st=Y*ee/I*Ft;J.projectionMatrix.makePerspective(M,W,et,st,Ft,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Q(J,it){it===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(it.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let it=J.near,vt=J.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),x.near=T.near=R.near=it,x.far=T.far=R.far=vt,(C!==x.near||B!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,B=x.far),R.layers.mask=J.layers.mask|2,T.layers.mask=J.layers.mask|4,x.layers.mask=R.layers.mask|T.layers.mask;let lt=J.parent,wt=x.cameras;Q(x,lt);for(let Pt=0;Pt<wt.length;Pt++)Q(wt[Pt],lt);wt.length===2?H(x,R,T):x.projectionMatrix.copy(R.projectionMatrix),rt(J,x,lt)};function rt(J,it,vt){vt===null?J.matrix.copy(it.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(it.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ra*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let gt=null;function Nt(J,it){if(h=it.getViewerPose(c||a),g=it,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let lt=!1;vt.length!==x.cameras.length&&(x.cameras.length=0,lt=!0);for(let Pt=0;Pt<vt.length;Pt++){let Wt=vt[Pt],ee=null;if(f!==null)ee=f.getViewport(Wt);else{let Y=u.getViewSubImage(d,Wt);ee=Y.viewport,Pt===0&&(t.setRenderTargetTextures(_,Y.colorTexture,d.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(_))}let O=y[Pt];O===void 0&&(O=new ze,O.layers.enable(Pt),O.viewport=new Te,y[Pt]=O),O.matrix.fromArray(Wt.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(Wt.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(ee.x,ee.y,ee.width,ee.height),Pt===0&&(x.matrix.copy(O.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),lt===!0&&x.cameras.push(O)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Pt=u.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let vt=0;vt<w.length;vt++){let lt=b[vt],wt=w[vt];lt!==null&&wt!==void 0&&wt.update(lt,it,c||a)}gt&&gt(J,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let Gt=new pf;Gt.setAnimationLoop(Nt),this.setAnimationLoop=function(J){gt=J},this.dispose=function(){}}},Vi=new tn,Ey=new Dt;function Cy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,df(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,Vi.copy(b),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(Vi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let b=w.program;n.uniformBlockBinding(_,b)}function c(_,w){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));let P=w.program;n.updateUBOMapping(_,P);let A=t.render.frame;r[_.id]!==A&&(d(_),r[_.id]=A)}function h(_){let w=u();_.__bindingPointIndex=w;let b=i.createBuffer(),P=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let w=s[_.id],b=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,R=b.length;A<R;A++){let T=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,x=T.length;y<x;y++){let C=T[y];if(f(C,A,y,P)===!0){let B=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],U=0;for(let Z=0;Z<D.length;Z++){let G=D[Z],tt=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,B+U,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,U),U+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,w,b,P){let A=_.value,R=w+"_"+b;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let T=P[R];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return P[R]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(_){let w=_.uniforms,b=0,P=16;for(let R=0,T=w.length;R<T;R++){let y=Array.isArray(w[R])?w[R]:[w[R]];for(let x=0,C=y.length;x<C;x++){let B=y[x],D=Array.isArray(B.value)?B.value:[B.value];for(let U=0,Z=D.length;U<Z;U++){let G=D[U],tt=v(G),H=b%P,Q=H%tt.boundary,rt=H+Q;b+=Q,rt!==0&&P-rt<tt.storage&&(b+=P-rt),B.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=tt.storage}}}let A=b%P;return A>0&&(b+=P-A),_.__size=b,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var za=class{constructor(t={}){let{canvas:e=Dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=Ai,this.toneMappingExposure=1;let b=this,P=!1,A=0,R=0,T=null,y=-1,x=null,C=new Te,B=new Te,D=null,U=new kt(0),Z=0,G=e.width,tt=e.height,H=1,Q=null,rt=null,gt=new Te(0,0,G,tt),Nt=new Te(0,0,G,tt),Gt=!1,J=new dr,it=!1,vt=!1,lt=new Dt,wt=new Dt,Pt=new V,Wt=new Te,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function Y(){return T===null?H:1}let L=n;function Et(S,z){return e.getContext(S,z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),L===null){let z="webgl2";if(L=Et(z,S),L===null)throw Et(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ut,xt,Lt,be,Ft,I,M,W,et,st,j,Ct,dt,_t,ne,at,Mt,zt,Ht,bt,te,Jt,ve,N;function ft(){ut=new qg(L),ut.init(),Jt=new wy(L,ut),xt=new zg(L,ut,t,Jt),Lt=new _y(L,ut),xt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),be=new Zg(L),Ft=new oy,I=new by(L,ut,Lt,Ft,xt,Jt,be),M=new Vg(b),W=new Wg(b),et=new em(L),ve=new Og(L,et),st=new Xg(L,et,be,ve),j=new Jg(L,st,et,be),Ht=new $g(L,xt,I),at=new kg(Ft),Ct=new ay(b,M,W,ut,xt,ve,at),dt=new Cy(b,Ft),_t=new cy,ne=new my(ut),zt=new Fg(b,M,W,Lt,j,f,l),Mt=new yy(b,j,xt),N=new Ry(L,be,xt,Lt),bt=new Bg(L,ut,be),te=new Yg(L,ut,be),be.programs=Ct.programs,b.capabilities=xt,b.extensions=ut,b.properties=Ft,b.renderLists=_t,b.shadowMap=Mt,b.state=Lt,b.info=be}ft();let $=new xc(b,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=ut.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ut.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(G,tt,!1))},this.getSize=function(S){return S.set(G,tt)},this.setSize=function(S,z,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,tt=z,e.width=Math.floor(S*H),e.height=Math.floor(z*H),q===!0&&(e.style.width=S+"px",e.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(G*H,tt*H).floor()},this.setDrawingBufferSize=function(S,z,q){G=S,tt=z,H=q,e.width=Math.floor(S*q),e.height=Math.floor(z*q),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(gt)},this.setViewport=function(S,z,q,X){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,z,q,X),Lt.viewport(C.copy(gt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Nt)},this.setScissor=function(S,z,q,X){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,z,q,X),Lt.scissor(B.copy(Nt).multiplyScalar(H).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(S){Lt.setScissorTest(Gt=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){rt=S},this.getClearColor=function(S){return S.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(S=!0,z=!0,q=!0){let X=0;if(S){let k=!1;if(T!==null){let ot=T.texture.format;k=ot===Gc||ot===Hc||ot===Vc}if(k){let ot=T.texture.type,mt=ot===oi||ot===Xi||ot===ur||ot===Is||ot===zc||ot===kc,St=zt.getClearColor(),Tt=zt.getClearAlpha(),qt=St.r,Yt=St.g,At=St.b;mt?(g[0]=qt,g[1]=Yt,g[2]=At,g[3]=Tt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=qt,v[1]=Yt,v[2]=At,v[3]=Tt,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),q&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),_t.dispose(),ne.dispose(),Ft.dispose(),M.dispose(),W.dispose(),j.dispose(),ve.dispose(),N.dispose(),Ct.dispose(),$.dispose(),$.removeEventListener("sessionstart",Th),$.removeEventListener("sessionend",Ah),Ni.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=be.autoReset,z=Mt.enabled,q=Mt.autoUpdate,X=Mt.needsUpdate,k=Mt.type;ft(),be.autoReset=S,Mt.enabled=z,Mt.autoUpdate=q,Mt.needsUpdate=X,Mt.type=k}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let z=S.target;z.removeEventListener("dispose",Xt),Re(z)}function Re(S){Xe(S),Ft.remove(S)}function Xe(S){let z=Ft.get(S).programs;z!==void 0&&(z.forEach(function(q){Ct.releaseProgram(q)}),S.isShaderMaterial&&Ct.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,q,X,k,ot){z===null&&(z=ee);let mt=k.isMesh&&k.matrixWorld.determinant()<0,St=Gd(S,z,q,X,k);Lt.setMaterial(X,mt);let Tt=q.index,qt=1;if(X.wireframe===!0){if(Tt=st.getWireframeAttribute(q),Tt===void 0)return;qt=2}let Yt=q.drawRange,At=q.attributes.position,se=Yt.start*qt,ye=(Yt.start+Yt.count)*qt;ot!==null&&(se=Math.max(se,ot.start*qt),ye=Math.min(ye,(ot.start+ot.count)*qt)),Tt!==null?(se=Math.max(se,0),ye=Math.min(ye,Tt.count)):At!=null&&(se=Math.max(se,0),ye=Math.min(ye,At.count));let we=ye-se;if(we<0||we===1/0)return;ve.setup(k,X,St,q,Tt);let en,le=bt;if(Tt!==null&&(en=et.get(Tt),le=te,le.setIndex(en)),k.isMesh)X.wireframe===!0?(Lt.setLineWidth(X.wireframeLinewidth*Y()),le.setMode(L.LINES)):le.setMode(L.TRIANGLES);else if(k.isLine){let Rt=X.linewidth;Rt===void 0&&(Rt=1),Lt.setLineWidth(Rt*Y()),k.isLineSegments?le.setMode(L.LINES):k.isLineLoop?le.setMode(L.LINE_LOOP):le.setMode(L.LINE_STRIP)}else k.isPoints?le.setMode(L.POINTS):k.isSprite&&le.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)le.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))le.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Rt=k._multiDrawStarts,Yn=k._multiDrawCounts,ce=k._multiDrawCount,bn=Tt?et.get(Tt).bytesPerElement:1,ns=Ft.get(X).currentProgram.getUniforms();for(let ln=0;ln<ce;ln++)ns.setValue(L,"_gl_DrawID",ln),le.render(Rt[ln]/bn,Yn[ln])}else if(k.isInstancedMesh)le.renderInstances(se,we,k.count);else if(q.isInstancedBufferGeometry){let Rt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Yn=Math.min(q.instanceCount,Rt);le.renderInstances(se,we,Yn)}else le.render(se,we)};function ue(S,z,q){S.transparent===!0&&S.side===ei&&S.forceSinglePass===!1?(S.side=sn,S.needsUpdate=!0,Wr(S,z,q),S.side=Ei,S.needsUpdate=!0,Wr(S,z,q),S.side=ei):Wr(S,z,q)}this.compile=function(S,z,q=null){q===null&&(q=S),p=ne.get(q),p.init(z),w.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==q&&S.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ot=k.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){let St=ot[mt];ue(St,q,k),X.add(St)}else ue(ot,q,k),X.add(ot)}),w.pop(),p=null,X},this.compileAsync=function(S,z,q=null){let X=this.compile(S,z,q);return new Promise(k=>{function ot(){if(X.forEach(function(mt){Ft.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){k(S);return}setTimeout(ot,10)}ut.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Mn=null;function Xn(S){Mn&&Mn(S)}function Th(){Ni.stop()}function Ah(){Ni.start()}let Ni=new pf;Ni.setAnimationLoop(Xn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(S){Mn=S,$.setAnimationLoop(S),S===null?Ni.stop():Ni.start()},$.addEventListener("sessionstart",Th),$.addEventListener("sessionend",Ah),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,z,T),p=ne.get(S,w.length),p.init(z),w.push(p),wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),J.setFromProjectionMatrix(wt),vt=this.localClippingEnabled,it=at.init(this.clippingPlanes,vt),m=_t.get(S,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){let ot=b.xr.getDepthSensingMesh();ot!==null&&Fo(ot,z,-1/0,b.sortObjects)}Fo(S,z,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Q,rt),O=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,O&&zt.addToRenderList(m,S),this.info.render.frame++,it===!0&&at.beginShadows();let q=p.state.shadowsArray;Mt.render(q,S,z),it===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ot=z.cameras;if(k.length>0)for(let mt=0,St=ot.length;mt<St;mt++){let Tt=ot[mt];Ch(X,k,S,Tt)}O&&zt.render(S);for(let mt=0,St=ot.length;mt<St;mt++){let Tt=ot[mt];Eh(m,S,Tt,Tt.viewport)}}else k.length>0&&Ch(X,k,S,z),O&&zt.render(S),Eh(m,S,z);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(b,S,z),ve.resetDefaultState(),y=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],it===!0&&at.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Fo(S,z,q,X){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){X&&Wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(wt);let mt=j.update(S),St=S.material;St.visible&&m.push(S,mt,St,q,Wt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){let mt=j.update(S),St=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Wt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Wt.copy(mt.boundingSphere.center)),Wt.applyMatrix4(S.matrixWorld).applyMatrix4(wt)),Array.isArray(St)){let Tt=mt.groups;for(let qt=0,Yt=Tt.length;qt<Yt;qt++){let At=Tt[qt],se=St[At.materialIndex];se&&se.visible&&m.push(S,mt,se,q,Wt.z,At)}}else St.visible&&m.push(S,mt,St,q,Wt.z,null)}}let ot=S.children;for(let mt=0,St=ot.length;mt<St;mt++)Fo(ot[mt],z,q,X)}function Eh(S,z,q,X){let k=S.opaque,ot=S.transmissive,mt=S.transparent;p.setupLightsView(q),it===!0&&at.setGlobalState(b.clippingPlanes,q),X&&Lt.viewport(C.copy(X)),k.length>0&&Gr(k,z,q),ot.length>0&&Gr(ot,z,q),mt.length>0&&Gr(mt,z,q),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Ch(S,z,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new En(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?wr:oi,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ot=p.state.transmissionRenderTarget[X.id],mt=X.viewport||C;ot.setSize(mt.z,mt.w);let St=b.getRenderTarget();b.setRenderTarget(ot),b.getClearColor(U),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),O&&zt.render(q);let Tt=b.toneMapping;b.toneMapping=Ai;let qt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),it===!0&&at.setGlobalState(b.clippingPlanes,X),Gr(S,q,X),I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let At=0,se=z.length;At<se;At++){let ye=z[At],we=ye.object,en=ye.geometry,le=ye.material,Rt=ye.group;if(le.side===ei&&we.layers.test(X.layers)){let Yn=le.side;le.side=sn,le.needsUpdate=!0,Rh(we,q,X,en,le,Rt),le.side=Yn,le.needsUpdate=!0,Yt=!0}}Yt===!0&&(I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot))}b.setRenderTarget(St),b.setClearColor(U,Z),qt!==void 0&&(X.viewport=qt),b.toneMapping=Tt}function Gr(S,z,q){let X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ot=S.length;k<ot;k++){let mt=S[k],St=mt.object,Tt=mt.geometry,qt=X===null?mt.material:X,Yt=mt.group;St.layers.test(q.layers)&&Rh(St,z,q,Tt,qt,Yt)}}function Rh(S,z,q,X,k,ot){S.onBeforeRender(b,z,q,X,k,ot),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(b,z,q,X,S,ot),k.transparent===!0&&k.side===ei&&k.forceSinglePass===!1?(k.side=sn,k.needsUpdate=!0,b.renderBufferDirect(q,z,X,k,S,ot),k.side=Ei,k.needsUpdate=!0,b.renderBufferDirect(q,z,X,k,S,ot),k.side=ei):b.renderBufferDirect(q,z,X,k,S,ot),S.onAfterRender(b,z,q,X,k,ot)}function Wr(S,z,q){z.isScene!==!0&&(z=ee);let X=Ft.get(S),k=p.state.lights,ot=p.state.shadowsArray,mt=k.state.version,St=Ct.getParameters(S,k.state,ot,z,q),Tt=Ct.getProgramCacheKey(St),qt=X.programs;X.environment=S.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(S.isMeshStandardMaterial?W:M).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,qt===void 0&&(S.addEventListener("dispose",Xt),qt=new Map,X.programs=qt);let Yt=qt.get(Tt);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===mt)return Ph(S,St),Yt}else St.uniforms=Ct.getUniforms(S),S.onBeforeCompile(St,b),Yt=Ct.acquireProgram(St,Tt),qt.set(Tt,Yt),X.uniforms=St.uniforms;let At=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=at.uniform),Ph(S,St),X.needsLights=qd(S),X.lightsStateVersion=mt,X.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.directionalShadowMap.value=k.state.directionalShadowMap,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotShadowMap.value=k.state.spotShadowMap,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMap.value=k.state.pointShadowMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function Ih(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=As.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Ph(S,z){let q=Ft.get(S);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Gd(S,z,q,X,k){z.isScene!==!0&&(z=ee),I.resetTextureUnits();let ot=z.fog,mt=X.isMeshStandardMaterial?z.environment:null,St=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Os,Tt=(X.isMeshStandardMaterial?W:M).get(X.envMap||mt),qt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,ye=!!q.morphAttributes.color,we=Ai;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(we=b.toneMapping);let en=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,le=en!==void 0?en.length:0,Rt=Ft.get(X),Yn=p.state.lights;if(it===!0&&(vt===!0||S!==x)){let pn=S===x&&X.id===y;at.setState(X,S,pn)}let ce=!1;X.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Yn.state.version||Rt.outputColorSpace!==St||k.isBatchedMesh&&Rt.batching===!1||!k.isBatchedMesh&&Rt.batching===!0||k.isBatchedMesh&&Rt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Rt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Rt.instancing===!1||!k.isInstancedMesh&&Rt.instancing===!0||k.isSkinnedMesh&&Rt.skinning===!1||!k.isSkinnedMesh&&Rt.skinning===!0||k.isInstancedMesh&&Rt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Rt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Rt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Rt.instancingMorph===!1&&k.morphTexture!==null||Rt.envMap!==Tt||X.fog===!0&&Rt.fog!==ot||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==at.numPlanes||Rt.numIntersection!==at.numIntersection)||Rt.vertexAlphas!==qt||Rt.vertexTangents!==Yt||Rt.morphTargets!==At||Rt.morphNormals!==se||Rt.morphColors!==ye||Rt.toneMapping!==we||Rt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Rt.__version=X.version);let bn=Rt.currentProgram;ce===!0&&(bn=Wr(X,z,k));let ns=!1,ln=!1,Js=!1,Se=bn.getUniforms(),Fn=Rt.uniforms;if(Lt.useProgram(bn.program)&&(ns=!0,ln=!0,Js=!0),X.id!==y&&(y=X.id,ln=!0),ns||x!==S){Lt.buffers.depth.getReversed()?(lt.copy(S.projectionMatrix),Np(lt),Fp(lt),Se.setValue(L,"projectionMatrix",lt)):Se.setValue(L,"projectionMatrix",S.projectionMatrix),Se.setValue(L,"viewMatrix",S.matrixWorldInverse);let mi=Se.map.cameraPosition;mi!==void 0&&mi.setValue(L,Pt.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,ln=!0,Js=!0)}if(k.isSkinnedMesh){Se.setOptional(L,k,"bindMatrix"),Se.setOptional(L,k,"bindMatrixInverse");let pn=k.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Se.setValue(L,"boneTexture",pn.boneTexture,I))}k.isBatchedMesh&&(Se.setOptional(L,k,"batchingTexture"),Se.setValue(L,"batchingTexture",k._matricesTexture,I),Se.setOptional(L,k,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",k._indirectTexture,I),Se.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",k._colorsTexture,I));let Ks=q.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&Ht.update(k,q,bn),(ln||Rt.receiveShadow!==k.receiveShadow)&&(Rt.receiveShadow=k.receiveShadow,Se.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Fn.envMap.value=Tt,Fn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Fn.envMapIntensity.value=z.environmentIntensity),ln&&(Se.setValue(L,"toneMappingExposure",b.toneMappingExposure),Rt.needsLights&&Wd(Fn,Js),ot&&X.fog===!0&&dt.refreshFogUniforms(Fn,ot),dt.refreshMaterialUniforms(Fn,X,H,tt,p.state.transmissionRenderTarget[S.id]),As.upload(L,Ih(Rt),Fn,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(As.upload(L,Ih(Rt),Fn,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(L,"center",k.center),Se.setValue(L,"modelViewMatrix",k.modelViewMatrix),Se.setValue(L,"normalMatrix",k.normalMatrix),Se.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let pn=X.uniformsGroups;for(let mi=0,gi=pn.length;mi<gi;mi++){let Lh=pn[mi];N.update(Lh,bn),N.bind(Lh,bn)}}return bn}function Wd(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function qd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,z,q){Ft.get(S.texture).__webglTexture=z,Ft.get(S.depthTexture).__webglTexture=q;let X=Ft.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,z){let q=Ft.get(S);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,q=0){T=S,A=z,R=q;let X=!0,k=null,ot=!1,mt=!1;if(S){let Tt=Ft.get(S);if(Tt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Tt.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(Tt.__hasExternalTextures)I.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let At=S.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Ft.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(mt=!0);let Yt=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?k=Yt[z][q]:k=Yt[z],ot=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?k=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray(Yt)?k=Yt[q]:k=Yt,C.copy(S.viewport),B.copy(S.scissor),D=S.scissorTest}else C.copy(gt).multiplyScalar(H).floor(),B.copy(Nt).multiplyScalar(H).floor(),D=Gt;if(Lt.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&Lt.drawBuffers(S,k),Lt.viewport(C),Lt.scissor(B),Lt.setScissorTest(D),ot){let Tt=Ft.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Tt.__webglTexture,q)}else if(mt){let Tt=Ft.get(S.texture),qt=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,q||0,qt)}y=-1},this.readRenderTargetPixels=function(S,z,q,X,k,ot,mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){Lt.bindFramebuffer(L.FRAMEBUFFER,St);try{let Tt=S.texture,qt=Tt.format,Yt=Tt.type;if(!xt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-X&&q>=0&&q<=S.height-k&&L.readPixels(z,q,X,k,Jt.convert(qt),Jt.convert(Yt),ot)}finally{let Tt=T!==null?Ft.get(T).__webglFramebuffer:null;Lt.bindFramebuffer(L.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(S,z,q,X,k,ot,mt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){let Tt=S.texture,qt=Tt.format,Yt=Tt.type;if(!xt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=S.width-X&&q>=0&&q<=S.height-k){Lt.bindFramebuffer(L.FRAMEBUFFER,St);let At=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(z,q,X,k,Jt.convert(qt),Jt.convert(Yt),0);let se=T!==null?Ft.get(T).__webglFramebuffer:null;Lt.bindFramebuffer(L.FRAMEBUFFER,se);let ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Up(L,ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(At),L.deleteSync(ye),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,z=null,q=0){S.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1]);let X=Math.pow(2,-q),k=Math.floor(S.image.width*X),ot=Math.floor(S.image.height*X),mt=z!==null?z.x:0,St=z!==null?z.y:0;I.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,mt,St,k,ot),Lt.unbindTexture()},this.copyTextureToTexture=function(S,z,q=null,X=null,k=0){S.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],z=arguments[2],k=arguments[3]||0,q=null);let ot,mt,St,Tt,qt,Yt,At,se,ye,we=S.isCompressedTexture?S.mipmaps[k]:S.image;q!==null?(ot=q.max.x-q.min.x,mt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,qt=q.min.y,Yt=q.isBox3?q.min.z:0):(ot=we.width,mt=we.height,St=we.depth||1,Tt=0,qt=0,Yt=0),X!==null?(At=X.x,se=X.y,ye=X.z):(At=0,se=0,ye=0);let en=Jt.convert(z.format),le=Jt.convert(z.type),Rt;z.isData3DTexture?(I.setTexture3D(z,0),Rt=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(I.setTexture2DArray(z,0),Rt=L.TEXTURE_2D_ARRAY):(I.setTexture2D(z,0),Rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let Yn=L.getParameter(L.UNPACK_ROW_LENGTH),ce=L.getParameter(L.UNPACK_IMAGE_HEIGHT),bn=L.getParameter(L.UNPACK_SKIP_PIXELS),ns=L.getParameter(L.UNPACK_SKIP_ROWS),ln=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yt);let Js=S.isDataArrayTexture||S.isData3DTexture,Se=z.isDataArrayTexture||z.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Fn=Ft.get(S),Ks=Ft.get(z),pn=Ft.get(Fn.__renderTarget),mi=Ft.get(Ks.__renderTarget);Lt.bindFramebuffer(L.READ_FRAMEBUFFER,pn.__webglFramebuffer),Lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let gi=0;gi<St;gi++)Js&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ft.get(S).__webglTexture,k,Yt+gi),S.isDepthTexture?(Se&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ft.get(z).__webglTexture,k,ye+gi),L.blitFramebuffer(Tt,qt,ot,mt,At,se,ot,mt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Se?L.copyTexSubImage3D(Rt,k,At,se,ye+gi,Tt,qt,ot,mt):L.copyTexSubImage2D(Rt,k,At,se,ye+gi,Tt,qt,ot,mt);Lt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Se?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Rt,k,At,se,ye,ot,mt,St,en,le,we.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,k,At,se,ye,ot,mt,St,en,we.data):L.texSubImage3D(Rt,k,At,se,ye,ot,mt,St,en,le,we):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,At,se,ot,mt,en,le,we.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,At,se,we.width,we.height,en,we.data):L.texSubImage2D(L.TEXTURE_2D,k,At,se,ot,mt,en,le,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,Yn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ns),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ln),k===0&&z.generateMipmaps&&L.generateMipmap(Rt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(S,z,q=null,X=null,k=0){return S.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,S=arguments[2],z=arguments[3],k=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,z,q,X,k)},this.initRenderTarget=function(S){Ft.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),Lt.unbindTexture()},this.resetState=function(){A=0,R=0,T=null,Lt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var ka=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Us=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new V,pr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mr=class extends Rn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs,nr=new V,ys=new V,xs=new V,_s=new Kt,ir=new Kt,xf=new Dt,fa=new V,sr=new V,da=new V,Lu=new Kt,dl=new Kt,Du=new Kt,Ha=class extends Pe{constructor(t=new mr){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Va(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new pr(n,3,0,!1)),vs.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new Kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;pa(fa.set(-.5,-.5,0),xs,a,ys,s,r),pa(sr.set(.5,-.5,0),xs,a,ys,s,r),pa(da.set(.5,.5,0),xs,a,ys,s,r),Lu.set(0,0),dl.set(1,0),Du.set(1,1);let o=t.ray.intersectTriangle(fa,sr,da,!1,nr);if(o===null&&(pa(sr.set(-.5,.5,0),xs,a,ys,s,r),dl.set(0,1),o=t.ray.intersectTriangle(fa,da,sr,!1,nr),o===null))return;let l=t.ray.origin.distanceTo(nr);l<t.near||l>t.far||e.push({distance:l,point:nr.clone(),uv:Si.getInterpolation(nr,fa,sr,da,Lu,dl,Du,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pa(i,t,e,n,s,r){_s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*_s.x-s*_s.y,ir.y=s*_s.x+r*_s.y):ir.copy(_s),i.copy(t),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(xf)}var Uu=new V,Nu=new Te,Fu=new Te,Iy=new V,Ou=new Dt,ma=new V,pl=new Cn,Bu=new Dt,ml=new Yi,Ga=class extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingSphere.expandByPoint(ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(s),t.ray.intersectsSphere(pl)!==!1&&(Bu.copy(s).invert(),ml.copy(t.ray).applyMatrix4(Bu),!(this.boundingBox!==null&&ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ml)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_p?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Nu.fromBufferAttribute(s.attributes.skinIndex,t),Fu.fromBufferAttribute(s.attributes.skinWeight,t),Uu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Fu.getComponent(r);if(a!==0){let o=Nu.getComponent(r);Ou.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Iy.copy(Uu).applyMatrix4(Ou),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},gr=class extends Pe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ri=class extends ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=un,h=un,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zu=new Dt,Py=new Dt,Wa=class i{constructor(t=[],e=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Dt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Py;zu.multiplyMatrices(o,e[r]),zu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ri(e,t,t,gn,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new gr),this.bones.push(a),this.boneInverses.push(new Dt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},li=class extends Qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new Dt,ku=new Dt,ga=[],Vu=new kn,Ly=new Dt,rr=new re,ar=new Cn,Vn=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Vu.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),ar.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),ku.multiplyMatrices(n,Ms),rr.matrixWorld=ku,rr.raycast(t,ga);for(let a=0,o=ga.length;a<o;a++){let l=ga[a];l.instanceId=r,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(s*this.count),s,this.count,Sr,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var vr=class extends Rn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qa=new V,Xa=new V,Hu=new Dt,or=new Yi,va=new Cn,gl=new V,Gu=new V,_c=class extends Pe{constructor(t=new me,e=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)qa.fromBufferAttribute(e,s-1),Xa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Xa);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;Hu.copy(s).invert(),or.copy(t.ray).applyMatrix4(Hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),w=ya(this,t,or,l,p,_);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=ya(this,t,or,l,v,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=c){let p=ya(this,t,or,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=ya(this,t,or,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ya(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(qa.fromBufferAttribute(a,s),Xa.fromBufferAttribute(a,r),e.distanceSqToSegment(qa,Xa,gl,Gu)>n)return;gl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(gl);if(!(l<t.near||l>t.far))return{distance:l,point:Gu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Wu=new V,qu=new V,Ya=class extends _c{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wu.fromBufferAttribute(e,s),qu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wu.distanceTo(qu);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends Rn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xu=new Dt,Mc=new Yi,xa=new Cn,_a=new V,Za=class extends Pe{constructor(t=new me,e=new yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;Xu.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(Xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);_a.fromBufferAttribute(u,m),Yu(_a,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)_a.fromBufferAttribute(u,g),Yu(_a,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yu(i,t,e,n,s,r,a){let o=Mc.distanceSqToPoint(i);if(o<e){let l=new V;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var $a=class extends ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ja=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new Kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xr=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function _(){let b=new V,P=new V,A=0,R=(e-t)/n;for(let T=0;T<=r;T++){let y=[],x=T/r,C=x*(e-t)+t;for(let B=0;B<=s;B++){let D=B/s,U=D*l+o,Z=Math.sin(U),G=Math.cos(U);P.x=C*Z,P.y=-x*n+m,P.z=C*G,u.push(P.x,P.y,P.z),b.set(Z,R,G).normalize(),d.push(b.x,b.y,b.z),f.push(D,1-x),y.push(g++)}v.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let x=v[y][T],C=v[y+1][T],B=v[y+1][T+1],D=v[y][T+1];(t>0||y!==0)&&(h.push(x,C,D),A+=3),(e>0||y!==r-1)&&(h.push(C,B,D),A+=3)}c.addGroup(p,A,0),p+=A}function w(b){let P=g,A=new Kt,R=new V,T=0,y=b===!0?t:e,x=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;let C=g;for(let B=0;B<=s;B++){let U=B/s*l+o,Z=Math.cos(U),G=Math.sin(U);R.x=y*G,R.y=m*x,R.z=y*Z,u.push(R.x,R.y,R.z),d.push(0,x,0),A.x=Z*.5+.5,A.y=G*.5*x+.5,f.push(A.x,A.y),g++}for(let B=0;B<s;B++){let D=P+B,U=C+B;b===!0?h.push(U,U+1,D):h.push(U+1,U,D),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ns=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,d=new V,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],w=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+b,1-w),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let w=h[p][_+1],b=h[p][_],P=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&f.push(w,b,A),(p!==n-1||l<Math.PI)&&f.push(b,P,A)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fn=class extends Rn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _r=class extends Rn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ma(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bc=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,o=2*e-n;break;case zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:a=t,l=2*n-e;break;case zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+_*a[c+P]+w*a[l+P]+b*a[u+P];return r}},wc=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Sc=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=nc;var $i=class extends In{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ea;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends In{};Tc.prototype.ValueTypeName="color";var Ac=class extends In{};Ac.prototype.ValueTypeName="number";var Ec=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends In{InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ea;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends In{};Cc.prototype.ValueTypeName="vector";var Rc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Uy=new Rc,Ic=class{constructor(t){this.manager=t!==void 0?t:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},br=class extends Mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vl=new Dt,Zu=new V,$u=new V,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pc=class extends Qa{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ra*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ja=class extends Mr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Pc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Lc=class extends Qa{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xc="\\[\\]\\.:\\/",Ny=new RegExp("["+Xc+"]","g"),Yc="[^"+Xc+"]",Fy="[^"+Xc.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Yc),By=/(WCOD+)?/.source.replace("WCOD",Fy),zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),Vy=new RegExp("^"+Oy+By+zy+ky+"$"),Hy=["material","materials","bones","map"],Dc=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(t){let e=Vy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Dc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new Float32Array(1);var Ju=new Dt,to=class{constructor(t,e,n=0,s=1/0){this.ray=new Yi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(t,e=!0,n=[]){return Uc(t,this,n,e),n.sort(Ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Uc(t[s],this,n,e);return n.sort(Ku),n}};function Ku(i,t){return i.distance-t.distance}function Uc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Uc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ar(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new me,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_f(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let g=_f(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function _f(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Qt(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var yn=Uint8Array,zs=Uint16Array,Gy=Int32Array,Mf=new yn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bf=new yn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Wy=new yn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wf=function(i,t){for(var e=new zs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Gy(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Sf=wf(Mf,2),Tf=Sf.b,qy=Sf.r;Tf[28]=258,qy[258]=28;var Af=wf(bf,0),Xy=Af.b,f1=Af.r,Jc=new zs(32768);for(oe=0;oe<32768;++oe)ci=(oe&43690)>>1|(oe&21845)<<1,ci=(ci&52428)>>2|(ci&13107)<<2,ci=(ci&61680)>>4|(ci&3855)<<4,Jc[oe]=((ci&65280)>>8|(ci&255)<<8)>>1;var ci,oe,Er=(function(i,t,e){for(var n=i.length,s=0,r=new zs(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new zs(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new zs(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Jc[u]>>l]=c}else for(o=new zs(n),s=0;s<n;++s)i[s]&&(o[s]=Jc[a[i[s]-1]++]>>15-i[s]);return o}),Cr=new yn(288);for(oe=0;oe<144;++oe)Cr[oe]=8;var oe;for(oe=144;oe<256;++oe)Cr[oe]=9;var oe;for(oe=256;oe<280;++oe)Cr[oe]=7;var oe;for(oe=280;oe<288;++oe)Cr[oe]=8;var oe,Ef=new yn(32);for(oe=0;oe<32;++oe)Ef[oe]=5;var oe;var Yy=Er(Cr,9,1);var Zy=Er(Ef,5,1),Zc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Pn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},$c=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},$y=function(i){return(i+7)/8|0},Jy=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new yn(i.subarray(t,e))};var Ky=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ln=function(i,t,e){var n=new Error(t||Ky[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ln),!e)throw n;return n},Qy=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new yn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new yn(s*3));var c=function(ee){var O=e.length;if(ee>O){var Y=new yn(Math.max(O*2,ee));Y.set(e),e=Y}},h=t.f||0,u=t.p||0,d=t.b||0,f=t.l,g=t.d,v=t.m,m=t.n,p=s*8;do{if(!f){h=Pn(i,u,1);var _=Pn(i,u+1,3);if(u+=3,_)if(_==1)f=Yy,g=Zy,v=9,m=5;else if(_==2){var A=Pn(i,u,31)+257,R=Pn(i,u+10,15)+4,T=A+Pn(i,u+5,31)+1;u+=14;for(var y=new yn(T),x=new yn(19),C=0;C<R;++C)x[Wy[C]]=Pn(i,u+C*3,7);u+=R*3;for(var B=Zc(x),D=(1<<B)-1,U=Er(x,B,1),C=0;C<T;){var Z=U[Pn(i,u,D)];u+=Z&15;var w=Z>>4;if(w<16)y[C++]=w;else{var G=0,tt=0;for(w==16?(tt=3+Pn(i,u,3),u+=2,G=y[C-1]):w==17?(tt=3+Pn(i,u,7),u+=3):w==18&&(tt=11+Pn(i,u,127),u+=7);tt--;)y[C++]=G}}var H=y.subarray(0,A),Q=y.subarray(A);v=Zc(H),m=Zc(Q),f=Er(H,v,1),g=Er(Q,m,1)}else Ln(1);else{var w=$y(u)+4,b=i[w-4]|i[w-3]<<8,P=w+b;if(P>s){l&&Ln(0);break}o&&c(d+b),e.set(i.subarray(w,P),d),t.b=d+=b,t.p=u=P*8,t.f=h;continue}if(u>p){l&&Ln(0);break}}o&&c(d+131072);for(var rt=(1<<v)-1,gt=(1<<m)-1,Nt=u;;Nt=u){var G=f[$c(i,u)&rt],Gt=G>>4;if(u+=G&15,u>p){l&&Ln(0);break}if(G||Ln(2),Gt<256)e[d++]=Gt;else if(Gt==256){Nt=u,f=null;break}else{var J=Gt-254;if(Gt>264){var C=Gt-257,it=Mf[C];J=Pn(i,u,(1<<it)-1)+Tf[C],u+=it}var vt=g[$c(i,u)&gt],lt=vt>>4;vt||Ln(3),u+=vt&15;var Q=Xy[lt];if(lt>3){var it=bf[lt];Q+=$c(i,u)&(1<<it)-1,u+=it}if(u>p){l&&Ln(0);break}o&&c(d+131072);var wt=d+J;if(d<Q){var Pt=r-Q,Wt=Math.min(Q,wt);for(Pt+d<0&&Ln(3);d<Wt;++d)e[d]=n[Pt+d]}for(;d<wt;++d)e[d]=e[d-Q]}}t.l=f,t.p=Nt,t.b=d,t.f=h,f&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h);return d!=e.length&&a?Jy(e,0,d):e.subarray(0,d)};var jy=new yn(0);var tx=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Ln(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&Ln(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function so(i,t){return Qy(i.subarray(tx(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var ex=typeof TextDecoder<"u"&&new TextDecoder,nx=0;try{ex.decode(jy,{stream:!0}),nx=1}catch{}var Cf=async(i,t)=>{let e=await createImageBitmap(new Blob([i],{type:"image/webp"}),{colorSpaceConversion:"none"}),n=new ke(e);return n.flipY=!1,n.anisotropy=8,t?n.colorSpace=Ue:n.format=Sr,n.needsUpdate=!0,n},Dn,ix=()=>{if(Dn)return Dn;let i=256,t=new Float32Array(i*i),e=new Uint8Array(i*i*4),n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let[r,a]of[[20,.45],[40,1],[80,.7]]){let o=Float32Array.from({length:r*r},s),l=c=>c*c*(3-2*c);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*r,d=c/i*r,f=u|0,g=d|0,v=l(u-f),m=l(d-g),p=(_,w)=>o[w%r*r+_%r];t[c*i+h]+=a*((p(f,g)*(1-v)+p(f+1,g)*v)*(1-m)+(p(f,g+1)*(1-v)+p(f+1,g+1)*v)*m)}}for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=(c,h)=>t[(h+i)%i*i+(c+i)%i],l=(r*i+a)*4;e[l]=Kc(128-(o(a+1,r)-o(a-1,r))*210),e[l+1]=Kc(128-(o(a,r+1)-o(a,r-1))*210),e[l+2]=Kc(o(a,r)/2.15*255),e[l+3]=255}return Dn=new Ri(e,i,i),Dn.wrapS=Dn.wrapT=ai,Dn.magFilter=je,Dn.minFilter=ni,Dn.generateMipmaps=!0,Dn.anisotropy=4,Dn.needsUpdate=!0,Dn},Kc=i=>Math.max(0,Math.min(255,i));function ro(i){let t=new fn({metalness:0,...i});return t.onBeforeCompile=e=>{e.uniforms.coat={value:ix()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 made;varying vec3 vMd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMd=made.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D coat;varying vec3 vMd;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 ct=texture2D(coat,vMapUv*22.).rgb-.5;ct*=1.-max(vMd.z*.72,max(vMd.x,vMd.y)*.9);diffuseColor.rgb*=1.+ct.b*.75;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.33,vMd.x);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=vMd.y*.75;`).replace("#include <normal_fragment_maps>",Vt.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;","vec3 mapN;mapN.xy=vec2(texture2D(normalMap,vNormalMapUv*vec2(1.,.5)).r,texture2D(normalMap,vNormalMapUv*vec2(1.,.5)+vec2(0.,.5)).r)*2.-1.;mapN.xy+=ct.xy*.68;mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));"))},t}async function ao(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=e.off,s=4+t,r=e.nv,a=(d,f,g,v)=>{let m=so(new Uint8Array(i,s+n[f*2],n[f*2+1])),p=new Uint8Array(m.length),_=m.length/v;for(let w=0,b=0;w<v;w++)for(let P=w,A=0;A<_;A++,P+=v)p[P]=m[b++];return new d(p.buffer,0,g)},o=new me,l=a(Int16Array,0,r*4,8),c=new Float32Array(r*3);for(let d=0;d<r;d++)for(let f=0;f<3;f++)c[d*3+f]=l[d*4+f]*e.sc+e.mid[f];o.setAttribute("position",new Qt(c,3)),o.setAttribute("normal",new Qt(a(Int8Array,1,r*4,4),4,!0)),o.setAttribute("uv",new Qt(a(Uint16Array,2,r*2,4),2,!0)),o.setAttribute("skinIndex",new Qt(a(Uint8Array,3,r*4,4),4)),o.setAttribute("skinWeight",new Qt(a(Uint8Array,4,r*4,4),4,!0)),o.setAttribute("made",new Qt(a(Uint8Array,8,r*4,4),4,!0)),o.setIndex(new Qt(a(Uint16Array,5,e.nf*3,6),1));let[h,u]=await Promise.all([Cf(new Uint8Array(i,s+n[12],n[13]),1),Cf(new Uint8Array(i,s+n[14],n[15]))]);return o.computeTangents(),sx(o,e.bones),{g:o,map:h,nrm:u,bones:e.bones}}function sx(i,t){let e=l=>t.findIndex(c=>c[0]===l),n=l=>new V(...t[e(l)].slice(2)),s=i.attributes.position,r=i.attributes.skinIndex,a=i.attributes.skinWeight,o=new V;for(let l of["L","R"]){let c=n("hand"+l),h=c.clone().sub(n("fore"+l)).normalize(),u=e("fore"+l),d=e("hand"+l);for(let f=0;f<s.count;f++){let g=0;for(let _=0;_<4;_++)[u,d].includes(r.getComponent(f,_))&&(g+=a.getComponent(f,_));if(g<.95)continue;let v=o.fromBufferAttribute(s,f).sub(c).dot(h);if(v>.028)continue;let m=Math.max(0,(v+.05)/.078),p=m*m*(3-2*m);r.setXYZW(f,u,d,0,0),a.setXYZW(f,1-p,p,0,0)}}}function rx(i,t){if(i.userData.lite)return i;let e=i.attributes.position,n=i.attributes.skinIndex,s=i.attributes.skinWeight,r=i.index.array,a=r.length,o=new Map,l=new Uint16Array(e.count),c=[],h=new Set,u=t.map(f=>/^(hand|f\d|t[abc])/.test(f[0]));for(let f=0;f<e.count;f++){let g=0;for(let _=1;_<4;_++)s.getComponent(f,_)>s.getComponent(f,g)&&(g=_);let v=e.getX(f),m=u[n.getComponent(f,g)]?.011:.026,p=[n.getComponent(f,g),Math.round(v/m),Math.round(e.getY(f)/m),Math.round(e.getZ(f)/m)].join();o.has(p)||o.set(p,f),l[f]=o.get(p)}for(let f=0;f<a;f+=3){let g=l[r[f]],v=l[r[f+1]],m=l[r[f+2]];if(g===v||v===m||g===m)continue;let p=Math.min(g,v,m),_=p===g?g+","+v+","+m:p===v?v+","+m+","+g:m+","+g+","+v;h.has(_)||(h.add(_),c.push(g,v,m))}let d=new Uint16Array(a+c.length);return d.set(r),d.set(c,a),i.setIndex(new Qt(d,1)),i.setDrawRange(0,a),i.userData.lite=[a,c.length],i}function Rf(i,t){rx(i.g,i.bones);let e={},n=i.bones.map(([o,l,c,h,u])=>{let d=new gr;if(d.name=o,d.userData.rest=new V(c,h,u),l>=0){let f=i.bones[l];d.position.set(c-f[2],h-f[3],u-f[4])}else d.position.set(c,h,u);return d.userData.pos=d.position.clone(),e[o]=d});i.bones.forEach(([,o],l)=>{o>=0&&n[o].add(n[l])});let s=new Ga(i.g,t||ro({map:i.map,normalMap:i.nrm,roughness:.78}));s.add(n[0]),s.updateMatrixWorld(!0),s.bind(new Wa(n)),s.frustumCulled=!1;let[r,a]=i.g.userData.lite;return s.onBeforeShadow=()=>i.g.setDrawRange(r,a),s.onAfterShadow=()=>i.g.setDrawRange(0,r),{m:s,B:e,list:n}}var E=(i,t,e)=>new V(i,t,e),Ut=(i,t,e)=>Math.min(e,Math.max(t,i)),Un=(i,t,e)=>i+(t-i)*e,xn={io:i=>i<.5?4*i*i*i:1-(2-2*i)**3/2,out:i=>1-(1-i)**3,in:i=>i*i,fall:i=>i**2.7,lin:i=>i,back:i=>1+2.4*(i-1)**3+1.4*(i-1)**2},Qc=i=>1-i*i*i*(10-i*(15-6*i)),If=i=>i-i*i*i*(6-i*(8-3*i)),Pf=(i,t)=>{let e=Math.hypot(i.x,i.y,i.z),n=e<1e-6?2:2*Math.atan2(e,i.w)/e;return t.set(i.x*n,i.y*n,i.z*n)},ax=(i,t)=>{let e=i.length();return e<1e-6?t.identity():t.setFromAxisAngle(ox.copy(i).divideScalar(e),e)},ox=new V,oo=new Bt,qe=new Bt,lx=new Dt,Lf=new Bt,cx=new Bt,Ir=E(),hx=E(),ux=E(),jc=E(),Rr=E(),Hn=new tn,hi=(i,t,e)=>{let n=Ir.copy(i).normalize(),s=hx.crossVectors(n,t).normalize(),r=ux.crossVectors(s,n);return e.setFromRotationMatrix(lx.makeBasis(n,r,s))},fx={flat:[.12,.1,.16,.1],rest:[.42,.5,.6,.3],fan:[.01,.03,.06,.2,0,1],mine:[.01,.03,.06,.2,0,1],grip:[.62,1.38,1.42,.5,.55],cup:[.75,.8,.9,.7,.2],tilt:[.6,.65,.75,.9],lid:[.4,.44,.55,.3],claw:[.62,.62,.66,.55],point:[0,1.5,1.55,.3,.9],fist:[1.52,1.55,1.58,.2,1],pinch:[.75,.85,1.1,.8],open:[0,0,.05,0],reach:[.3,.42,.46,.15,.1],hook:[.52,.98,1.05,.42,.45]},dx=i=>i.length>5?i:[...i,0,0].slice(0,6),Ii=(i,t,e,n="rest")=>({p:i,f:t.clone().normalize(),u:e.clone().normalize(),c:dx(fx[n]||n)});function px(i){if(i.fpg)return{...i,g:i.fpg};let t=i.g.attributes,e=t.skinIndex,n=t.skinWeight,s=i.g.index.array.subarray(0,i.g.userData.lite?.[0]),r=t.position.count,a=E(),o=T=>i.bones.findIndex(y=>y[0]===T),l=T=>E(...i.bones[o(T)].slice(2)),c=i.bones.map(([T])=>/^(arm|fore|hand|f\d|t[abc])/.test(T)?T.at(-1):""),h={};for(let T of["L","R"]){let y=l("arm"+T),x=l("fore"+T).sub(y),C=x.length();h[T]={o:y,x:x.divideScalar(C),l:C,k:o("arm"+T)}}let u=new Array(r).fill(""),d={},f=T=>{let y=h[u[T]];return a.fromBufferAttribute(t.position,T).sub(y.o).dot(y.x)/y.l};for(let T=0;T<r;T++){let y={L:0,R:0};for(let C=0;C<4;C++){let B=c[e.getComponent(T,C)];B&&(y[B]+=n.getComponent(T,C))}let x=y.L>y.R?"L":"R";y[x]>.6&&(u[T]=x,d[T]=y[x],f(T)<.22&&(u[T]=""))}let g=[],v=T=>[0,1,2].map(y=>Math.round(t.position.getComponent(T,y)*2e4)).join(),m=new Map;for(let T=0;T<s.length;T+=3){let y=[s[T],s[T+1],s[T+2]];if(y.every(x=>u[x])){g.push(...y);for(let x=0;x<3;x++){let C=y[x],B=y[(x+1)%3],D=v(C),U=v(B),Z=D<U?D+"|"+U:U+"|"+D;m.set(Z,m.has(Z)?null:[C,B])}}}let p=[...m.values()].filter(T=>T&&f(T[0])<.5&&f(T[1])<.5),_=new Map;for(let[T,y]of p)for(let x of[T,y])_.has(x)||_.set(x,r+_.size);for(let[T,y]of p)g.push(y,T,_.get(T),y,_.get(T),_.get(y));let w=new me,b=r+_.size;for(let T in t){let y=t[T],x=y.itemSize,C=new y.array.constructor(b*x);C.set(y.array.subarray(0,r*x));for(let[B,D]of _)for(let U=0;U<x;U++)C[D*x+U]=C[B*x+U];w.setAttribute(T,new Qt(C,x,y.normalized))}let P=w.attributes.skinIndex,A=w.attributes.skinWeight,R=w.attributes.position;for(let T=0;T<r;T++)if(u[T])for(let y=0;y<4;y++)A.setComponent(T,y,c[P.getComponent(T,y)]===u[T]?A.getComponent(T,y)/d[T]:0);for(let[T,y]of _)for(let x of[T,y]){let C=h[u[T]];P.setXYZW(x,C.k,0,0,0),A.setXYZW(x,1,0,0,0),x===y&&(a.fromBufferAttribute(R,T).addScaledVector(C.x,-.5),R.setXYZ(y,a.x,a.y,a.z))}return w.setIndex(g),i.fpg=w,{...i,g:w}}function Df(i,t,e,n,s,r=[[.6,.08,.8],[.6,-.58,.55],[.18,-.98,-.02]]){let a=(u,d,f)=>E(0,0,0).addScaledVector(e,u).addScaledVector(n,d).addScaledVector(s,f).normalize(),o=["ta","tb","tc"].map(u=>i(u+t)),l=[E().subVectors(o[1],o[0]).normalize(),E().subVectors(o[2],o[1]).normalize(),a(.023,.008,.005)],c=r.map(u=>a(...u)),h=new Bt;return l.map((u,d)=>{let f=new Bt().setFromUnitVectors(u.clone().applyQuaternion(h),c[d]).multiply(h),g=h.clone().invert().multiply(f);return h.copy(f),g})}var mx=[.75,-1,-.25],Gn=class{constructor(t,{arms:e=!1,mat:n}={}){let s=e?px(t):t,{m:r,B:a}=Rf(s,n);this.root=new Ge,this.root.add(r),this.mesh=r,this.B=a,this.arms=e,r.castShadow=r.receiveShadow=!0;let o=l=>a[l].userData.rest;this.rest=o,this.S={};for(let l of["L","R"]){let c=E().subVectors(o("hand"+l),o("fore"+l)).normalize(),h=E().subVectors(o("fore"+l),o("arm"+l)).normalize(),u=E(0,0,1),d=u.clone().addScaledVector(c,-c.z).normalize(),f=E().crossVectors(c,d);l==="R"&&f.negate();let g=c.clone().multiplyScalar(.78).addScaledVector(d,.62);this.S[l]={l1:o("arm"+l).distanceTo(o("fore"+l)),l2:o("fore"+l).distanceTo(o("hand"+l)),Q1:hi(h,u,new Bt).invert(),Q2:hi(c,d,new Bt).invert(),curl:E().crossVectors(c,f).normalize(),th:E().crossVectors(g,f.clone().addScaledVector(d,-.55)).normalize(),hd:c,hs:d,hn:f,opp:Df(o,l,c,d,f),pin:Df(o,l,c,d,f,[[.55,.22,.62],[.86,-.44,.12],[.88,-.44,-.16]]),sock:hi(c,d,new Bt),sh:null}}this.vv={},this.fol={t:0,l:0},this.v={y:-.33,z:0,lean:.04,twist:0,side:0,yaw:0,pitch:.12,roll:0,jaw:0,lid:0,ear:0,legs:1},this.tw=[],this.h={L:Ii(E(.2,.835,.36),E(-.35,-.05,1),E(-1,0,-.3),"flat"),R:Ii(E(-.2,.835,.36),E(.35,-.05,1),E(1,0,-.3),"flat")},this.ht={},this.t=Math.random()*9,this.blink=1+Math.random()*3,this.look=null,this.life=1,this.shake=0,this.update(0)}to(t,e=.4,n="io"){for(let s in t)this.tw=this.tw.filter(r=>r.k!==s),e<=0?(this.v[s]=t[s],this.vv[s]=0):this.tw.push({k:s,a:this.v[s],b:t[s],v:n==="io"?Ut(this.vv[s]||0,-5,5):0,t:0,dur:e,f:n==="io"?null:xn[n]});return this}move(t,e,n=.4,{arc:s=0,ease:r="io"}={}){let a=this.h[t],o=typeof e=="function"?e():e;a.q||=hi(a.f,a.u,new Bt),hi(o.f,o.u,oo),qe.copy(oo).invert().premultiply(a.q),qe.w<0&&qe.set(-qe.x,-qe.y,-qe.z,-qe.w);let l=r==="io",c=l&&a.vp;return this.ht[t]={to:e,t:0,dur:n,arc:s,f:l?null:xn[r],dp:a.p.clone().sub(o.p),dr:Pf(qe,E()),dc:a.c.map((h,u)=>h-o.c[u]),vp:c?a.vp.clone().clampLength(0,2.6):E(),vr:c?a.vr.clone().clampLength(0,11):E()},this}bone(t,e){return e.setFromMatrixPosition(this.B[t].matrixWorld)}spot(t,e,n,s,r=E()){let a=this.S[t];return r.copy(this.rest("hand"+t)).addScaledVector(a.hd,e).addScaledVector(a.hs,n).addScaledVector(a.hn,s).sub(this.rest("hand"+t))}hold(t,e,n,s){let r=this.S[t];this.B["hand"+t].add(e),e.position.copy(this.spot(t,...n)),e.quaternion.copy(r.sock).multiply(s)}update(t){this.t+=t;{let h=this.elbow||mx,u=t>0&&this.el?1-Math.exp(-t*9):1;this.el=(this.el||h).map((d,f)=>d+(h[f]-d)*u)}let e=this.v,n=this.B,s=this.t,r=this.life;for(let h of this.tw){h.t+=t;let u=Ut(h.t/h.dur,0,1),d=e[h.k];e[h.k]=h.f?Un(h.a,h.b,h.f(u)):h.b+(h.a-h.b)*Qc(u)+h.v*h.dur*If(u),t>0&&(this.vv[h.k]=u<1?(e[h.k]-d)/t:0)}if(this.tw=this.tw.filter(h=>h.t<h.dur),this.look&&r){let h=1-Math.exp(-t*5);e.yaw+=(Ut(this.look[0],-1.15,1.15)-e.yaw)*h,e.pitch+=(Ut(this.look[1],-.5,.6)-e.pitch)*h}this.blink-=t,this.blink<0&&(this.blink=2+Math.random()*4);let a=Math.max(this.blink<.16?Math.sin(this.blink/.16*Math.PI):0,e.lid)*1.05,o=Math.sin(s*1.7)*r,l=Math.sin(s*.63)*r,c=this.shake*Math.sin(s*47);if(this.arms)n.hips.position.y=.95+e.y,this.chestQ=new Bt,this.chestP=n.chest.userData.rest.clone().add(E(0,e.y,0));else{let h=this.h.L.p,u=this.h.R.p,d=this.fol,f=1-Math.exp(-t*9),g=e.legs*r;d.t+=(Ut((u.z-h.z)*.75,-.34,.34)*g-d.t)*f,d.l+=(Ut((Math.max(u.z,h.z)-.4)*.85,0,.22)*g-d.l)*f;let v=e.lean+d.l,m=e.twist+d.t;n.hips.position.y=.95+e.y+o*.002,n.hips.position.z=e.z,n.hips.quaternion.setFromEuler(Hn.set(v*.3,0,e.side*.4));let p=n.spine.quaternion.setFromEuler(Hn.set(v*.4+o*.012,m*.4+l*.012,e.side*.3)),_=n.chest.quaternion.setFromEuler(Hn.set(v*.3+o*.016,m*.6+e.yaw*.14,e.side*.3+l*.01)),w=Lf.copy(n.hips.quaternion).multiply(p).multiply(_),b=cx.setFromEuler(Hn.set(e.pitch+o*.012+c*.01,e.yaw+l*.03,e.roll+c*.012,"YXZ")),P=new Bt().copy(w).slerp(b,.45);n.neck.quaternion.copy(w).invert().multiply(P),n.head.quaternion.copy(P.invert()).multiply(b),n.jaw.quaternion.setFromEuler(Hn.set(e.jaw*.5,0,0));let A=Math.max(0,Math.sin(s*.9+2)-.93)*4*r;for(let y of["L","R"]){let x=y==="L"?1:-1;n["lid"+y].quaternion.setFromEuler(Hn.set(a,0,0)),n["ear"+y].quaternion.setFromEuler(Hn.set(e.ear*.4+A*.12,0,x*(e.ear*.35+A*(y==="L"?.22:-.1)))),e.legs?(n["thigh"+y].quaternion.setFromEuler(Hn.set(-1.5*e.legs,x*.16,0)),n["shin"+y].quaternion.setFromEuler(Hn.set(1.42*e.legs,0,0))):(n["thigh"+y].quaternion.setFromEuler(Hn.set(0,0,x*.045)),n["shin"+y].quaternion.identity())}this.chestQ=w.clone();let R=jc.copy(n.hips.position);R.add(Ir.copy(n.spine.userData.pos).applyQuaternion(n.hips.quaternion));let T=new Bt().copy(n.hips.quaternion).multiply(p);R.add(Ir.copy(n.chest.userData.pos).applyQuaternion(T)),this.chestP=R.clone()}for(let h of["L","R"])this.arm(h,t,o)}arm(t,e,n){let s=this.h[t],r=this.ht[t],a=this.B,o=this.S[t],l=t==="L"?1:-1;if(s.q||=hi(s.f,s.u,new Bt),r){r.t+=e;let H=r.dur?Ut(r.t/r.dur,0,1):1,Q=typeof r.to=="function"?r.to():r.to,rt=r.f?1-r.f(H):Qc(H),gt=r.f?0:If(H)*r.dur,Nt=Math.sin(Math.PI*H),Gt=Ir.copy(s.p),J=Lf.copy(s.q),it=Gt.clone(),vt=J.clone();s.p.copy(Q.p).addScaledVector(r.dp,rt).addScaledVector(r.vp,gt),s.p.y+=Nt*Nt*r.arc,hi(Q.f,Q.u,oo),s.q.copy(ax(jc.copy(r.dr).multiplyScalar(rt).addScaledVector(r.vr,gt),qe)).multiply(oo),s.f=E(1,0,0).applyQuaternion(s.q),s.u=E(0,1,0).applyQuaternion(s.q),s.c=Q.c.map((lt,wt)=>{let Pt=Ut(H*1.24-[0,.06,.12,.03,.05,.05][wt],0,1);return lt+r.dc[wt]*(r.f?rt:Qc(Pt))}),e>0&&(s.vp=(s.vp||E()).lerp(it.subVectors(s.p,it).divideScalar(e),.7),qe.copy(vt).invert().premultiply(s.q),qe.w<0&&qe.set(-qe.x,-qe.y,-qe.z,-qe.w),s.vr=(s.vr||E()).lerp(Pf(qe,jc).divideScalar(e),.7)),H>=1&&typeof r.to!="function"&&(delete this.ht[t],s.vp=s.vr=null)}let c=E().copy(s.p);this.shake&&c.add(Ir.set(Math.sin(this.t*41+l),Math.sin(this.t*53),0).multiplyScalar(this.shake*.004)),c.y+=n*.0015;let h=this.t*1.1+l;this.life&&(c.x+=Math.sin(h)*.0012,c.z+=Math.sin(h*.73)*.0014);let u=this.tap?.[t]||0,d=o.sh?o.sh.clone():E().copy(a["arm"+t].userData.pos).applyQuaternion(this.chestQ).add(this.chestP),f=E().subVectors(c,d),g=f.length(),v=(o.l1+o.l2)*.985,m=Ut((g/v-.74)/.26,0,1);!o.sh&&m&&(d.addScaledVector(f,.13*m*m),d.y+=.012*m,f.subVectors(c,d),g=f.length()),g>v&&(d.addScaledVector(f.normalize(),g-v),f.subVectors(c,d),g=v),f.normalize();let p=Ut((o.l1*o.l1-o.l2*o.l2+g*g)/(2*g),-o.l1,o.l1),_=Math.sqrt(Math.max(1e-6,o.l1*o.l1-p*p)),w=E(l*this.el[0],this.el[1],this.el[2]);w.addScaledVector(f,-w.dot(f)).normalize();let b=E().copy(d).addScaledVector(f,p).addScaledVector(w,_),P=E().subVectors(b,d).normalize(),A=E().subVectors(c,b).normalize();Rr.crossVectors(P,A),Rr.lengthSq()<1e-6&&Rr.set(-1,0,0),Rr.normalize();let R=a["arm"+t],T=a["fore"+t],y=a["hand"+t],x=this.chestQ.clone().invert(),C=Rr.clone(),B=hi(P,E().crossVectors(C,P),new Bt).multiply(o.Q1),D=E().crossVectors(C,A),U=E().copy(s.u).addScaledVector(A,-s.u.dot(A)),Z=U.lengthSq()>.02?Math.atan2(E().crossVectors(D,U).dot(A),D.dot(U)):0;l*Z>2.6&&(Z-=l*Math.PI*2),D.applyAxisAngle(A,Z*(this.arms?.86:.62));let G=hi(A,D,new Bt).multiply(o.Q2),tt=s.q.clone().multiply(o.Q2);R.position.copy(d).sub(this.chestP).applyQuaternion(x),R.quaternion.copy(x).multiply(B),T.quaternion.copy(B).invert().multiply(G),y.quaternion.copy(G).invert().multiply(tt);for(let H=0;H<4;H++){let Q=(H===2?s.c[1]*.45+s.c[2]*.55:s.c[H&&H-(H>2)])+(this.life?Math.sin(this.t*1.3+H*1.3+l)*.022:0)-(u?Math.max(0,Math.sin(this.t*11-H*.9))*.34*u:0);a[`f${H}a${t}`].quaternion.setFromAxisAngle(o.curl,Q*.94+Math.max(0,Q-1)*.2),a[`f${H}b${t}`].quaternion.setFromAxisAngle(o.curl,Q*1.02+Math.max(0,Q-1)),a[`f${H}c${t}`].quaternion.setFromAxisAngle(o.curl,Math.max(-.1,Q*.62+Math.max(0,Q-1)*.2))}[.72,.5,.42].forEach((H,Q)=>{let rt=a["t"+"abc"[Q]+t].quaternion.setFromAxisAngle(o.th,s.c[3]*H);s.c[4]&&rt.slerp(o.opp[Q],Ut(s.c[4],0,1)),s.c[5]&&rt.slerp(o.pin[Q],Ut(s.c[5],0,1))})}};var th="11",eh=async(i,t)=>{let e=await fetch(i+"?v="+th);if(!e.ok)throw Error(i+" "+e.status);let n=await e.arrayBuffer();return t?.(n.byteLength),n},lo=eh;async function Pr(i,t){let e=await eh(i,t),n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n,a={},o=(l,c,h,u)=>{let d=so(new Uint8Array(e,r+c[h*2],c[h*2+1])),f=new Uint8Array(d.length),g=d.length/u;for(let v=0,m=0;v<u;v++)for(let p=v,_=0;_<g;_++,p+=u)f[p]=d[m++];return new l(f.buffer)};for(let l of s){let c=new me,h=o(Int16Array,l.off,0,8),u=l.nv,d=new Float32Array(u*3),f=o(Uint16Array,l.off,2,4),g=new Float32Array(u*2);for(let p=0;p<u;p++){for(let _=0;_<3;_++)d[p*3+_]=h[p*4+_]*l.sc+l.mid[_];for(let _=0;_<2;_++)g[p*2+_]=f[p*2+_]/65535*l.uv[2]+l.uv[_]}c.setAttribute("position",new Qt(d,3)),c.setAttribute("normal",new Qt(o(Int8Array,l.off,1,4),4,!0)),c.setAttribute("uv",new Qt(g,2));let v=o(Uint8Array,l.off,3,4),m=new Float32Array(u*3);for(let p=0;p<u;p++)for(let _=0;_<3;_++)m[p*3+_]=(v[p*4+_]/255)**2.2;c.setAttribute("color",new Qt(m,3)),c.setIndex(new Qt(o(Uint16Array,l.off,4,2),1)),l.off.length>10&&c.setAttribute("uv1",new Qt(o(Uint16Array,l.off,5,4),2,!0)),a[l.n]=c}return a}var Uf=async(i,{srgb:t=!0,repeat:e=!1,flip:n=!0,aniso:s=4}={},r)=>{let a=await eh(i,r),o=await createImageBitmap(new Blob([a],{type:"image/webp"}),{imageOrientation:n?"flipY":"none",colorSpaceConversion:"none"}),l=new ke(o);return l.flipY=!1,t&&(l.colorSpace=Ue),e&&(l.wrapS=l.wrapT=ai),l.anisotropy=s,l.needsUpdate=!0,l},dn=(i,t={})=>{let e=new $a(i);return e.colorSpace=Ue,e.anisotropy=t.aniso??4,e},Wn=(i,t=128,e=128)=>{let n=Object.assign(document.createElement("canvas"),{width:t,height:e}),s=n.getContext("2d"),r=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);return i.forEach(([a,o])=>r.addColorStop(a,o)),s.fillStyle=r,s.fillRect(0,0,t,e),dn(n)};var Me=(i=0,t=0,e=0)=>new V(i,t,e),It=(i,t)=>i+Math.random()*(t-i),co=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),gx=Me(0,.044,-.162),vx=Me(0,.044,-.03),uo=(i,t,e)=>{let n=Object.assign(document.createElement("canvas"),{width:i,height:t});return e(n.getContext("2d"),i,t),dn(n)},yx=()=>uo(256,128,(i,t,e)=>{i.globalCompositeOperation="lighter";let n=(s,r,a,o,l)=>{let h=[],u=[];for(let d=0;d<=26;d++){let f=d/26,g=Math.sin(Math.PI*f**.62)*r*(.72+.5*Math.random()*f);h.push([4+f*s,e/2+a*f-g]),u.push([4+f*s,e/2+a*f+g*(.8+.3*Math.random())])}i.fillStyle=o,i.globalAlpha=l,i.beginPath(),[...h,...u.reverse()].forEach(([d,f],g)=>g?i.lineTo(d,f):i.moveTo(d,f)),i.fill()};i.filter="blur(5px)";for(let s=0;s<7;s++)n(It(130,235),It(13,30),It(-26,26),"#ff5a10",.42);i.filter="blur(3px)";for(let s=0;s<5;s++)n(It(90,165),It(10,20),It(-14,14),"#ffb040",.6);i.filter="blur(2px)";for(let s=0;s<3;s++)n(It(50,95),It(9,13),It(-5,5),"#fff6dc",1)}),xx=()=>uo(128,128,(i,t)=>{i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.filter="blur(2px)";for(let n=0;n<11;n++){let s=n/11*6.283+It(-.25,.25),r=It(28,58),a=It(.1,.2);i.fillStyle=n%3?"#ff8a28":"#ffd890",i.globalAlpha=.75,i.beginPath(),i.moveTo(Math.cos(s-a)*9,Math.sin(s-a)*9),i.lineTo(Math.cos(s)*r,Math.sin(s)*r),i.lineTo(Math.cos(s+a)*9,Math.sin(s+a)*9),i.fill()}i.globalAlpha=1;let e=i.createRadialGradient(0,0,0,0,0,24);e.addColorStop(0,"#fff"),e.addColorStop(.5,"#ffe0a0c0"),e.addColorStop(1,"#ff800000"),i.fillStyle=e,i.fillRect(-64,-64,128,128)}),_x=()=>uo(128,128,(i,t)=>{i.filter="blur(6px)";for(let e=0;e<26;e++){let n=Math.random()*6.3,s=Math.sqrt(Math.random())*30,r=It(8,19),a=i.createRadialGradient(64+Math.cos(n)*s,64+Math.sin(n)*s,0,64+Math.cos(n)*s,64+Math.sin(n)*s,r),o=It(190,255)|0;a.addColorStop(0,`rgba(${o},${o},${o},.34)`),a.addColorStop(1,`rgba(${o},${o},${o},0)`),i.fillStyle=a,i.fillRect(0,0,t,t)}}),Mx=()=>uo(128,128,(i,t)=>{i.translate(64,64),i.filter="blur(1.2px)";let e=(n,s,r)=>{i.fillStyle=r,i.beginPath();for(let a=0;a<18;a++){let o=a/18*6.283,l=n*It(1-s,1+s);i.lineTo(Math.cos(o)*l,Math.sin(o)*l)}i.fill()};e(40,.34,"#b98d72a0"),e(29,.28,"#8c5d48d0"),i.strokeStyle="#1a0d08b0",i.lineWidth=1.6;for(let n=0;n<7;n++){let s=It(0,6.283),r=It(30,56);i.beginPath(),i.moveTo(Math.cos(s)*12,Math.sin(s)*12),i.lineTo(Math.cos(s+It(-.2,.2))*r*.6,Math.sin(s)*r*.6),i.lineTo(Math.cos(s)*r,Math.sin(s)*r),i.stroke()}e(14,.16,"#070302")}),ho=class{constructor(t){this.sc=t,this.all=new Ge,t.add(this.all);let e=(u,d,f={})=>{let g=new re(u,new We({transparent:!0,depthWrite:!1,fog:!1,...d}));return Object.assign(g,f),g.visible=!1,g.frustumCulled=!1,this.all.add(g),g},n={blending:zn,toneMapped:!1,side:2},s=new _e(1,1).translate(.5,0,0),r=u=>s.clone().rotateX(u),a=yx();this.fire=[0,1,2].map(u=>e(r(u*Math.PI/3),{map:a,...n})),this.star=e(new _e(1,1),{map:xx(),...n}),this.gap=[0,1].map(()=>e(r(0),{map:a,...n})),this.glow=e(new _e(1,1),{map:Wn([[0,"#ffb060"],[.25,"#ff802870"],[.6,"#ff50101c"],[1,"#ff300000"]]),...n});let o=_x();this.puffs=Array.from({length:16},()=>({m:e(new _e(1,1),{map:o,color:12101014}),p:Me(),v:Me(),t:9,life:1})),this.red=Array.from({length:3},()=>({m:e(new _e(1,1),{map:o,color:5899528}),p:Me(),v:Me(),t:9,life:.3,red:1})),this.tracer=e(new _e(1,1).translate(.5,0,0),{map:Wn([[0,"#fff"],[.4,"#ffd9a0"],[1,"#ff900000"]]),...n}),this.holes=Array.from({length:3},()=>e(new _e(.11,.11),{map:Mx(),polygonOffset:!0,polygonOffsetFactor:-2,fog:!0})),this.hn=0;let l=26,c=new me;this.sp=Array.from({length:l},()=>({p:Me(),v:Me(),t:9,life:.2})),c.setAttribute("position",new Qt(new Float32Array(l*6),3)),this.sparks=new Ya(c,new vr({color:16756816,transparent:!0,blending:zn,toneMapped:!1,fog:!1,depthWrite:!1})),this.sparks.visible=!1,this.sparks.frustumCulled=!1,this.all.add(this.sparks);let h=16;this.dr=Array.from({length:h},()=>({p:Me(),v:Me(),t:9})),this.drops=new Vn(new Ns(.0042,6,5),new We({color:4850695}),h),this.drops.visible=!1,this.drops.frustumCulled=!1,this.all.add(this.drops),this.t=9,this.ray=new to,this.M=new Dt,this.a=Me(),this.b=Me()}smoke(t,e,n,s,r=1,a=12101014){let o=this.puffs.reduce((l,c)=>l.t/l.life>c.t/c.life?l:c);o.p.copy(t),o.v.copy(e),o.t=0,o.size=n,o.life=s,o.k=r,o.r=Math.random()*6.3,o.spin=It(-.6,.6),o.m.material.color.setHex(a)}fireOff(t,e,n,s){t.updateWorldMatrix(!0,!1);let r=this.from=t.localToWorld(gx.clone()),a=t.localToWorld(vx.clone()),o=this.dir=Me(0,0,-1).transformDirection(t.matrixWorld),l=Me(0,1,0).transformDirection(t.matrixWorld),c=new Bt().setFromUnitVectors(Me(1,0,0),o);this.t=0,this.lamp=s&&{l:s,i:s.intensity,c:s.color.clone(),p:s.position.clone()};let h=It(.26,.34),u=It(.13,.17),d=new Bt().setFromAxisAngle(o,It(0,1));for(let v of this.fire)v.position.copy(r),v.quaternion.copy(d).multiply(c),v.scale.set(h,u,u),v.visible=!0;this.star.position.copy(r).addScaledVector(o,.02),this.star.scale.setScalar(It(.2,.26)),this.star.rot=It(0,6),this.glow.position.copy(r),this.glow.scale.setScalar(1.5),this.gap.forEach((v,m)=>{v.position.copy(a),v.quaternion.setFromUnitVectors(Me(1,0,0),l.clone().addScaledVector(Me().crossVectors(o,l),m?.9:-.9).normalize()),v.scale.set(.085,.05,.05),v.visible=!0}),this.star.visible=this.glow.visible=!0,this.ray.set(e.clone().addScaledVector(o,.2),o);let f=this.ray.intersectObject(n,!0)[0];if(f&&f.face){let v=f.face.normal.clone().transformDirection(f.object.matrixWorld);v.dot(o)>0&&v.negate(),this.end=f.point;let m=this.holes[this.hn++%3];m.position.copy(f.point).addScaledVector(v,.004),m.quaternion.setFromUnitVectors(Me(0,0,1),v),m.rotateZ(It(0,6)),m.visible=!0;for(let p=0;p<4;p++)this.smoke(f.point.clone().addScaledVector(v,.04),v.clone().multiplyScalar(It(.25,.7)).add(Me(It(-.18,.18),It(-.05,.25),It(-.18,.18))),It(.12,.22),It(.6,1.1),.8,11106914)}else this.end=r.clone().addScaledVector(o,5);for(let v=0;v<7;v++)this.smoke(r.clone().addScaledVector(o,v*.02),o.clone().multiplyScalar(It(.15,.9)*(1-v*.08)).add(Me(It(-.08,.08),It(.05,.22),It(-.08,.08))),It(.07,.13),It(.9,1.9),.75);this.smoke(a,l.clone().multiplyScalar(.3),.06,.8,.5);for(let v of this.sp)v.p.copy(r),v.v.copy(o).multiplyScalar(It(1.2,5)).add(Me(It(-1,1),It(-.7,1.2),It(-1,1))),v.t=0,v.life=It(.07,.24);this.sparks.visible=!0;let g=e.clone().addScaledVector(o,.1);for(let v of this.red)v.p.copy(g),v.v.copy(o).multiplyScalar(It(.5,1.3)).add(Me(It(-.1,.1),It(-.05,.15),It(-.1,.1))),v.t=0,v.life=It(.22,.36),v.size=It(.06,.1),v.k=.8,v.r=It(0,6),v.spin=0;for(let v of this.dr)v.p.copy(g),v.v.copy(o).multiplyScalar(It(.4,2.2)).add(Me(It(-.45,.45),It(-.1,.9),It(-.45,.45))),v.t=0,v.k=It(.5,1.25);this.drops.visible=!0}clear(){this.t=9,this.lamp&&this.dark();for(let t of this.all.children)t.visible=!1;for(let t of[...this.puffs,...this.red,...this.sp,...this.dr])t.t=9}dark(){let{l:t,i:e,c:n,p:s}=this.lamp;t.intensity=e,t.color.copy(n),t.position.copy(s),this.lamp=null}update(t,e){if(this.t>6)return;let n=this.t;this.t+=t;let s=co(1-n/.075),r=s>0;for(let u of this.fire)u.visible=r,u.material.opacity=Math.min(1,s*1.6);for(let u of this.gap)u.visible=r,u.material.opacity=s;this.star.visible=r,this.star.material.opacity=s,this.star.quaternion.copy(e.quaternion),this.star.rotateZ(this.star.rot);let a=co(1-n/.14);if(this.glow.visible=a>0,this.glow.material.opacity=a*a*.75,this.glow.quaternion.copy(e.quaternion),this.lamp)if(a<=0)this.dark();else{let u=this.lamp;u.l.color.set(16752720),u.l.intensity=u.i+5.5*a*a,u.l.position.copy(this.from).sub(Me(0,.9,0)).setY(Math.max(.35,this.from.y-.7))}let o=this.tracer;if(o.visible=n<.05,o.visible){let u=this.from.distanceTo(this.end),d=co(n/.05)*.55,f=this.a.copy(this.from).addScaledVector(this.dir,d*u),g=this.b.crossVectors(this.dir,Me().subVectors(e.position,f)).normalize(),v=Me().crossVectors(this.dir,g);o.position.copy(f),o.quaternion.setFromRotationMatrix(this.M.makeBasis(this.dir,g,v)),o.scale.set(u*.45,.011,1),o.material.opacity=.8}for(let u of[...this.puffs,...this.red]){u.t+=t;let d=u.t/u.life;if(d>=1){u.m.visible=!1;continue}u.v.multiplyScalar(Math.exp(-t*3.4)),u.red||(u.v.y+=t*.1),u.p.addScaledVector(u.v,t),u.m.visible=!0,u.m.position.copy(u.p),u.m.quaternion.copy(e.quaternion),u.m.rotateZ(u.r+u.spin*u.t),u.m.scale.setScalar(u.size*(1+2.6*Math.sqrt(d))),u.m.material.opacity=u.k*(1-d)**1.6*co(d*14+.3)}let l=this.sparks.geometry.attributes.position,c=0;this.sp.forEach((u,d)=>{u.t+=t,u.t<u.life?(c++,u.v.y-=6*t,u.p.addScaledVector(u.v,t),l.setXYZ(d*2,u.p.x,u.p.y,u.p.z),l.setXYZ(d*2+1,u.p.x-u.v.x*.012,u.p.y-u.v.y*.012,u.p.z-u.v.z*.012)):(l.setXYZ(d*2,0,-9,0),l.setXYZ(d*2+1,0,-9,0))}),l.needsUpdate=c>0||this.sparks.visible,this.sparks.visible=c>0;let h=0;this.dr.forEach((u,d)=>{u.t+=t;let f=u.t<.9&&u.p.y>.802;f&&(h++,u.v.y-=9.8*t,u.p.addScaledVector(u.v,t)),this.M.makeScale(f?u.k:0,f?u.k:0,f?u.k:0).setPosition(u.p),this.drops.setMatrixAt(d,this.M)}),this.drops.instanceMatrix.needsUpdate=!0,this.drops.visible=h>0}};var bx=["K","Q","A","J","back"],wx={K:"#a3261c",Q:"#97206f",A:"#b0780c",J:"#1d1a1a"},Pi={K:"KING",Q:"QUEEN",A:"ACE",J:"JOKER"},Dr=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),Lr=(i,t=700)=>`${t} ${i}px Oswald, sans-serif`,Ur=(i,t,e)=>{i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=e,i.fill()},ae=(i,t,e,n)=>{let s=new Path2D(t);e&&(i.fillStyle=e,i.fill(s)),n&&(i.strokeStyle=n,i.stroke(s))},Ie=(i,t,e,n,s)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fillStyle=s,i.fill()},Nf=(i,t,e,n=5)=>{let s=[[-46,t]];for(let r=0;r<n;r++){let a=-46+92*r/(n-1);s.push([a,t-(r%2?26:40)]),r<n-1&&s.push([a+46/(n-1),t-12])}s.push([46,t]),Ur(i,s,e);for(let r=0;r<n;r++)Ie(i,-46+92*r/(n-1),t-(r%2?29:43),5,e)},Sx={K(i,t){ae(i,"M-92 0 C-88 -46 -52 -62 0 -62 C52 -62 88 -46 92 0Z",t),ae(i,"M-26 -60 L0 -4 L26 -60Z","#efe0bd");for(let e of[-1,1])for(let n=0;n<4;n++)Ie(i,e*(44+n*13),-44+n*13,4,"#efe0bd");ae(i,"M-24 -50 C-28 -84 -30 -100 -32 -118 L32 -118 C30 -100 28 -84 24 -50Z","#c99a5b","#2a1a12"),ae(i,"M-34 -112 C-40 -140 -26 -152 0 -152 C26 -152 40 -140 34 -112 C40 -92 28 -74 0 -74 C-28 -74 -40 -92 -34 -112Z","#d8ae72","#2a1a12");for(let e of[-1,1])ae(i,`M${e*34} -138 L${e*62} -150 L${e*40} -124Z`,"#c99a5b","#2a1a12"),ae(i,`M${e*10} -124 L${e*30} -124 L${e*26} -116 L${e*13} -116Z`,"#2a1a12"),ae(i,`M${e*7} -131 L${e*33} -127 L${e*32} -121 L${e*9} -123Z`,"#8a5a34"),Ie(i,e*9,-92,3,"#2a1a12");ae(i,"M0 -94 L0 -84 M-16 -83 C-8 -78 8 -78 16 -83",null,"#2a1a12"),Nf(i,-146,t)},Q(i,t){ae(i,"M-84 0 C-80 -44 -50 -58 0 -58 C50 -58 80 -44 84 0Z",t),ae(i,"M-40 -56 C-20 -30 20 -30 40 -56 L30 -66 L-30 -66Z","#efe0bd"),Ie(i,0,-36,7,"#e2b23c"),ae(i,"M-16 -56 L-16 -80 L16 -80 L16 -56Z","#d99c5c");for(let e of[-1,1])ae(i,`M${e*14} -128 C${e*30} -176 ${e*60} -196 ${e*78} -200 C${e*78} -164 ${e*60} -128 ${e*38} -110Z`,"#e0a868","#2a1a12"),ae(i,`M${e*26} -130 C${e*38} -162 ${e*58} -180 ${e*70} -186 C${e*68} -158 ${e*54} -134 ${e*40} -120Z`,"#c98476");ae(i,"M-44 -116 C-38 -146 38 -146 44 -116 C40 -96 20 -78 0 -70 C-20 -78 -40 -96 -44 -116Z","#e0a868","#2a1a12"),ae(i,"M-40 -104 C-20 -110 -8 -100 0 -92 C8 -100 20 -110 40 -104 C30 -88 14 -76 0 -70 C-14 -76 -30 -88 -40 -104Z","#f6e8cc"),Ie(i,0,-80,5,"#2a1a12");for(let e of[-1,1])ae(i,`M${e*10} -112 C${e*16} -122 ${e*28} -122 ${e*36} -114 C${e*28} -106 ${e*16} -106 ${e*10} -112Z`,"#2a1a12"),Ie(i,e*22,-114,2.6,"#f6e8cc"),ae(i,`M${e*34} -114 L${e*44} -122`,null,"#2a1a12");i.save(),i.scale(.78,.8),Nf(i,-172,t,5),i.restore()},J(i){ae(i,"M-86 0 C-82 -44 -52 -58 0 -58 L0 0Z","#1d1a1a"),ae(i,"M86 0 C82 -44 52 -58 0 -58 L0 0Z","#2f8f63");for(let t=-3;t<=3;t++)Ur(i,[[t*24-13,-50+Math.abs(t)*5],[t*24+13,-50+Math.abs(t)*5],[t*24,-24+Math.abs(t)*5]],t%2?"#e8c14a":"#efe0bd");ae(i,"M-40 -112 C-40 -140 40 -140 40 -112 C44 -88 26 -62 0 -62 C-26 -62 -44 -88 -40 -112Z","#b1946a","#1d1a1a"),ae(i,"M-30 -90 C-20 -100 20 -100 30 -90 C30 -72 16 -64 0 -64 C-16 -64 -30 -72 -30 -90Z","#4a3a30"),ae(i,"M-24 -84 C-10 -76 10 -76 24 -84 C18 -68 -18 -68 -24 -84Z","#f3e6c4");for(let t=-3;t<=3;t++)ae(i,`M${t*6} -80 L${t*6} -72`,null,"#1d1a1a");ae(i,"M-9 -99 L9 -99 L0 -90Z","#1d1a1a");for(let t of[-1,1])Ie(i,t*18,-112,8,"#f3e6c4"),Ie(i,t*17,-111,4,"#1d1a1a"),ae(i,`M${t*6} -120 L${t*30} -128 L${t*30} -120Z`,"#1d1a1a");Ie(i,30,-96,5,"#6a4a30"),Ie(i,-33,-100,4,"#6a4a30"),ae(i,"M-42 -120 C-60 -190 -96 -170 -92 -128 C-84 -146 -66 -146 -42 -120Z","#1d1a1a"),ae(i,"M42 -120 C60 -190 96 -170 92 -128 C84 -146 66 -146 42 -120Z","#2f8f63"),ae(i,"M-42 -120 C-30 -176 -10 -196 0 -200 C10 -196 30 -176 42 -120 C20 -134 -20 -134 -42 -120Z","#e8c14a","#1d1a1a");for(let[t,e]of[[-92,-122],[92,-122],[0,-204]])Ie(i,t,e,9,"#c8382a"),Ie(i,t-2,e-2,3,"#f3e6c4")}};function fo(i,t){i.save(),i.lineJoin="round",i.lineCap="round";let e=wx[t];if(t==="back"){i.fillStyle="#cdb98c",i.fillRect(0,0,256,364),i.fillStyle="#4c5636",i.fillRect(16,16,224,332),i.strokeStyle="#cdb98c",i.lineWidth=3,i.strokeRect(26,26,204,312),i.save(),i.beginPath(),i.rect(28,28,200,308),i.clip(),i.strokeStyle="#7d8655",i.lineWidth=3;for(let n=-364;n<620;n+=26)i.beginPath(),i.moveTo(n,0),i.lineTo(n+364,364),i.moveTo(n+364,0),i.lineTo(n,364),i.stroke();i.restore(),Ie(i,256/2,364/2,62,"#cdb98c"),Ie(i,256/2,364/2,55,"#4c5636"),i.translate(256/2,364/2),Ur(i,[[0,-46],[14,-14],[46,0],[14,14],[0,46],[-14,14],[-46,0],[-14,-14]],"#cdb98c"),ae(i,"M-24 0 C-12 -14 12 -14 24 0 C12 14 -12 14 -24 0Z","#4c5636"),Ie(i,0,0,7,"#cdb98c")}else{i.fillStyle="#eadcb8",i.fillRect(0,0,256,364);let n=i.createRadialGradient(256/2,364/2,90,256/2,364/2,230);n.addColorStop(0,"#fff3d020"),n.addColorStop(1,"#8a6a3a60"),i.fillStyle=n,i.fillRect(0,0,256,364),i.strokeStyle=e,i.lineWidth=4,i.strokeRect(56,34,144,296);for(let s of[0,1])i.save(),s&&(i.translate(256,364),i.rotate(Math.PI)),i.fillStyle=e,i.textAlign="center",i.textBaseline="middle",t==="J"?(i.font=Lr(30),[..."JOKER"].forEach((r,a)=>i.fillText(r,29,36+a*32))):(i.font=Lr(74),i.fillText(t,29,52),i.save(),i.translate(29,116),Ff(i,t,e,1),i.restore()),i.restore();if(t==="A")i.save(),i.translate(256/2,364/2),Ff(i,t,e,4.6),Ie(i,0,-4,25,"#eadcb8"),ae(i,"M-20 -4 C-10 -17 10 -17 20 -4 C10 9 -10 9 -20 -4Z","#1d1a1a"),Ie(i,0,-4,8.5,"#f0b429"),Ie(i,0,-4,3.6,"#1d1a1a"),i.restore();else for(let s of[0,1])i.save(),i.translate(256/2,364/2),s&&i.rotate(Math.PI),i.beginPath(),i.rect(-70,-146,140,146),i.clip(),i.lineWidth=2.6,i.scale(.76,.72),Sx[t](i,e),i.restore();t!=="A"&&(i.fillStyle=e,i.fillRect(58,364/2-2,140,4))}i.restore()}function Ff(i,t,e,n){i.save(),i.scale(n,n),t==="K"?Ur(i,[[0,-17],[13,0],[0,17],[-13,0]],e):t==="Q"?ae(i,"M0 15 C-20 0 -15 -15 -6 -14 C-2 -14 0 -9 0 -7 C0 -9 2 -14 6 -14 C15 -15 20 0 0 15Z",e):ae(i,"M0 -17 C5 -8 16 -2 15 6 C14 13 5 12 2 7 C2 12 4 15 6 17 L-6 17 C-4 15 -2 12 -2 7 C-5 12 -14 13 -15 6 C-16 -2 -5 -8 0 -17Z",e),i.restore()}function Of(){let i=Dr(1280,364),t=i.getContext("2d");return bx.forEach((e,n)=>{t.save(),t.translate(n*256,0),t.beginPath(),t.rect(0,0,256,364),t.clip(),fo(t,e),t.restore()}),i}var Bf={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[1,-1],[-1,1]],5:[[-1,-1],[1,1],[1,-1],[-1,1],[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]},Nr=(i,t="#f4ead2",e="#1b1412")=>`<svg viewBox="-50 -50 100 100"><rect x="-46" y="-46" width="92" height="92" rx="16" fill="${t}"/>${Bf[i].map(([n,s])=>`<circle cx="${n*24}" cy="${s*24}" r="10.5" fill="${e}"/>`).join("")}</svg>`;function zf(i,t,e,n,s,r,a){i.save(),i.translate(e,n),i.scale(s/100,s/100),r&&(i.beginPath(),i.roundRect(-47,-47,94,94,15),i.fillStyle=r,i.fill());for(let[o,l]of Bf[t])Ie(i,o*25,l*25,11,a);i.restore()}function kf(){let i=Dr(384,64),t=i.getContext("2d");t.fillStyle="#e2c692",t.fillRect(0,0,384,64);for(let e=1;e<7;e++){let n=e*64-32,s=t.createRadialGradient(n,32,14,n,32,46);s.addColorStop(0,"#0000"),s.addColorStop(1,"#6a431888"),t.fillStyle=s,t.fillRect(n-32,0,64,64),zf(t,e,n,32,60,0,"#24140d")}return i}function Vf(){let i=Dr(512,128),t=i.getContext("2d");t.fillStyle="#d9b64a",t.fillRect(0,0,512,128);for(let e of[0,256])t.strokeStyle="#3a2412",t.lineWidth=5,t.strokeRect(e+12,8,232,112),t.fillStyle="#3a2412",t.font=Lr(38),t.textAlign="center",t.textBaseline="middle",t.fillText("POISON",e+128,98),Ie(t,e+128,42,25,"#3a2412"),t.fillRect(e+114,58,28,18),Ie(t,e+118,42,7,"#d9b64a"),Ie(t,e+138,42,7,"#d9b64a"),Ur(t,[[e+128,50],[e+124,58],[e+132,58]],"#d9b64a");return i}function po(i=512,t=256){let e=Dr(i,t),n=e.getContext("2d"),s=(r,a,o)=>{n.font=Lr(a);let l=n.measureText(r).width;l>o&&(n.font=Lr(Math.floor(a*o/l)))};return{c:e,set(r){n.clearRect(0,0,i,t),n.textAlign="center",n.textBaseline="middle";for(let a of r){if(a.dice){a.dice.forEach((o,l)=>zf(n,o,a.x+l*a.gap,a.y,a.s,a.hot?.[l]?"#7dff9a":"#fff6e0","#1b1412"));continue}n.save(),n.translate(a.x??i/2,a.y),a.slant&&n.transform(1,0,-.18,1,0,0),s(a.t,a.s,a.max||i*.92),a.r&&(n.textAlign="right"),a.glow&&(n.shadowColor=a.glow,n.shadowBlur=18),n.fillStyle=a.c||"#fff3dc",n.fillText(a.t,0,0),a.glow&&n.fillText(a.t,0,0),n.restore()}}}}var Hf=i=>{let t=Dr(256,364),e=t.getContext("2d");return fo(e,i),t.toDataURL("image/png")};var fe={card:3.4,deal:2.1,shake:2.7,play:1.7,bid:1.7,call:1.4,flip:.45,hold:3.4,cup:1.05,sum:2.6,take:1.5,wait:2.6,click:1.7,bang:3.6,grab:1,gulp:1.5,sip:1.4,poison:3.4};function Fr(i,t){switch(i.e){case"deal":return t==="deck"?(i.round===1?6.4:0)+fe.card+fe.deal:fe.shake;case"play":return fe.play;case"bid":return fe.bid;case"call":return fe.call;case"reveal":return i.cards?i.cards.length*fe.flip+.5+fe.hold:Object.keys(i.hands).length*fe.cup+fe.sum;case"shot":return fe.take+fe.wait+(i.dead?fe.bang:fe.click);case"drink":return fe.grab+fe.gulp+(i.dead?fe.poison:fe.sip);case"end":return 10;default:return 0}}var Ve=(i,t,e,n,s,r,a)=>[(i-2)/30,(t-.5)*2.053*n,(.5-e)*1.155*n,-n,...s,...r,...a],Or={close:.35,turned:.6,open:.955,down:1.43,lay:.28,drop:1.5,hand:[Ve(2,.775,.99,.4,[-.45,.55,-.7],[-.35,-.75,-.55],[.55,.6,.7,.35]),Ve(5,.75,.92,.41,[-.46,.6,-.65],[-.5,-.55,-.67],[.52,.56,.62,.15]),Ve(8,.72,.84,.42,[-.48,.62,-.62],[-.55,-.42,-.72],[.45,.5,.56,.1]),Ve(11,.68,.76,.435,[-.56,.55,-.62],[-.42,-.48,-.77],[.48,.52,.58,.22]),Ve(14,.64,.62,.465,[-.68,.38,-.63],[-.28,-.62,-.73],[.72,.78,.86,.62]),Ve(18,.6,.43,.5,[-.85,.15,-.5],[-.08,-.9,-.42],[.85,.95,1.05,.72]),Ve(20,.625,.425,.505,[-.77,.33,-.55],[-.3,-.84,-.36],[.88,1.05,1.15,.7]),Ve(21,.665,.475,.5,[-.7,.45,-.55],[-.62,-.62,.25],[.88,1.15,1.25,.66]),Ve(22.5,.73,.61,.475,[-.8,.35,-.45],[-.46,-.44,.72],[.88,1.25,1.35,.62]),Ve(24,.775,.73,.455,[-.9,.18,-.36],[-.32,-.28,.88],[.86,1.32,1.4,.6]),Ve(27,.785,.81,.45,[-.97,.1,-.16],[-.12,-.04,.99],[.84,1.36,1.42,.58]),Ve(29,.755,.775,.465,[-.86,.2,-.45],[-.42,-.04,.88],[.8,1.36,1.42,.5]),Ve(30.5,.71,.7,.495,[-.66,.28,-.7],[-.68,.1,.72],[.64,1.22,1.32,.3]),Ve(32,.668,.62,.53,[-.44,.26,-.86],[-.86,.14,.48],[.52,.95,1.05,.1]),Ve(34,.645,.575,.575,[-.34,.22,-.92],[-.9,.18,.38],[.36,.44,.52,-.04]),Ve(39,.64,.555,.585,[-.32,.2,-.93],[-.92,.16,.36],[.3,.34,.42,-.06]),Ve(44,.645,.575,.57,[-.28,.24,-.93],[-.94,.06,.3],[.36,.42,.5,.04]),Ve(50,.72,.8,.46,[-.25,.28,-.93],[-.55,-.8,-.1],[.5,.6,.7,.25])],tilt:[[.6,0],[.7,.1],[.77,.45],[.85,.58],[.9,.5],[.955,.15]],head:[[0,0],[.2,-.012],[.3,-.05],[.43,-.1],[.55,-.112],[.66,-.108],[.74,-.045],[.8,0],[.9,0],[1.05,-.035],[1.2,-.04],[1.4,-.03],[1.6,0]]},$e={close:.44,side:.82,open:1,lay:1.36,drop:1.5,hand:[[0,-.17,.842,.34,.3,-.06,1,0,-1,0,.42,.5,.6,.3],[.14,-.165,.93,.36,.48,.25,.84,.08,-.95,.2,.34,.4,.5,.2],[.3,-.1,1.09,.345,.84,.2,.42,-.02,-.9,-.42,.3,.34,.42,.12],[.44,-.03,1.155,.33,.93,-.1,.26,-.1,-.86,-.5,.62,.66,.74,.62],[.58,-.07,1.2,.33,.86,.22,.22,-.06,-.7,-.7,.8,.95,1.05,.72],[.7,-.21,1.165,.29,.55,.68,.22,.4,-.2,-.88,.86,1.05,1.15,.7],[.82,-.32,1.075,.24,.12,.92,.34,.55,.22,-.8,.88,1.12,1.22,.66],[.92,-.31,.985,.32,.1,.42,.9,.7,.66,-.3,.74,1,1.1,.45],[1,-.25,.935,.47,.2,.18,.96,.5,.85,-.2,.42,.55,.66,.1],[1.1,-.19,.925,.58,.26,.12,.95,.3,.95,-.12,.12,.16,.26,-.08],[1.24,-.18,.93,.6,.22,.1,.97,.24,.97,-.1,.16,.22,.34,-.08],[1.4,-.18,.935,.575,.22,.1,.97,.3,.95,-.1,.24,.32,.44,0],[1.54,-.2,.93,.46,.28,.06,.95,.86,.2,-.2,.36,.44,.54,.18],[1.7,-.17,.85,.35,.3,-.06,1,0,-1,0,.42,.5,.6,.3]],body:[[0,.05,0,0],[.44,.08,.05,0],[.82,-.05,-.26,-.03],[1,.2,-.02,0],[1.14,.4,.16,.03],[1.4,.34,.13,.03],[1.7,.06,0,0]]};function ks(i,t){let e=i.length;if(t<=i[0][0])return i[0].slice(1);if(t>=i[e-1][0])return i[e-1].slice(1);let n=0;for(;i[n+1][0]<t;)n++;let s=i[n],r=i[n+1],a=r[0]-s[0],o=(t-s[0])/a,l=i[n-1],c=i[n+2],h=o*o,u=(d,f,g,v)=>{if(!d||!g)return 0;let m=(f[v]-d[v])/(f[0]-d[0]),p=(g[v]-f[v])/(g[0]-f[0]);return m*p<=0?0:(m*(g[0]-f[0])+p*(f[0]-d[0]))/(g[0]-d[0])};return s.slice(1).map((d,f)=>{let g=f+1,v=u(l,s,r,g)*a,m=u(s,r,c,g)*a;return s[g]*(1+2*o)*(1-o)**2+v*o*(1-o)**2+r[g]*h*(3-2*o)+m*h*(o-1)})}Vt.tonemapping_pars_fragment=Vt.tonemapping_pars_fragment.replace("color = AgXOutsetMatrix * color;",`color = pow(max(color, vec3(0.)), vec3(1.22)); float agl = dot(color, vec3(.2126, .7152, .0722)); color = agl + 1.06 * (color - agl);
	color = AgXOutsetMatrix * color;`);var Tx=[[0,[1,.9,.7]],[.1,[.95,.84,.64]],[.19,[.66,.56,.42]],[.27,[.36,.295,.215]],[.335,[.12,.094,.066]],[.42,[.13,.1,.074]],[.6,[.27,.205,.15]],[.85,[.24,.18,.13]],[1,[0,0,0]]],Ax=.1,Ex=.75,Gf=Symbol("snap"),$t=.8,Ot=(i=0,t=0,e=0,n="YXZ")=>new Bt().setFromEuler(new tn(i,t,e,n)),Wf=E(0,1,0),De=Math.PI/2,Cx={falcon:1.305,camel:1.39,hyena:1.325,fennec:1.285},Br=[.145,.05,.028],nh=new Bt().setFromRotationMatrix(new Dt().makeBasis(E(0,0,1),E(0,1,0),E(-1,0,0))),Rx={at:[.074,-.004,.0235],turn:.42,tilt:.08},ui=.088,He=ui*364/256,rn=(i=0,t=!1)=>Ot(0,i).multiply(Ot(t?-De:De)),Ix=i=>i.players.map(t=>t.id),Ce=(i,t)=>i+Math.random()*(t-i),Px=(i,t,e,n=0)=>(i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float gl=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=mix(gl*vec3(1.42,.90,.44),outgoingLight,${t.toFixed(2)})*${e.toFixed(2)};outgoingLight/=1.+${n.toFixed(2)}*gl;
#include <opaque_fragment>`)},i),qf=i=>{let t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{t?.call(i,e,n),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",Vt.lights_fragment_begin.replace(/NUM_(DIR|HEMI)_LIGHTS/g,"0"))},i},ih={falcon:{b:[.13,.015,.05,0],R:[[-.19,.842,.37],[.22,-.05,1],[0,-1,0],"flat"]},camel:{b:[-.13,.05,-.06,.05],R:[[-.25,.842,.27],[.12,-.05,1],[0,-1,0],"flat"]},hyena:{b:[.3,-.07,.06,-.07],R:[[-.155,1.065,.365],[.1,.92,-.36],[.62,-.2,-.76],[.95,1.05,1.15,.35,.35]],e:[.28,-1,.12]},fennec:{b:[.1,.03,-.07,.03],R:[[-.055,.858,.385],[.96,-.05,.2],[0,-1,.05],"flat"]}},Vs={K:0,Q:1,A:2,J:3,back:4},ah={K:"KINGS",Q:"QUEENS",A:"ACES"},mo=class{constructor(){this.p=E(0,0,0),this.q=new Bt,this.s=1,this.face=4,this.tint=[0,0,0,0],this.b=0,this.vis=!1,this.w=null,this.goal=null}set(t,e,n=1){return this.p.copy(t),this.q.copy(e),this.s=n,this.w=null,this.goal=null,this.vis=!0,this}to(t,e=.3,{arc:n=0,delay:s=0,ease:r="io",spin:a=0}={}){return this.w={p:null,q:null,s:this.s,t:-s,dur:e,arc:n,f:xn[r],spin:a},this.goal=t,this.vis=!0,this}step(t){if(!this.goal)return;let e=typeof this.goal=="function"?this.goal():this.goal,n=this.w;if(!e)return;if(!n){this.p.copy(e.p),this.q.copy(e.q),this.s=e.s??1;return}if(n.t+=t,n.t<0)return;n.p||(n.p=this.p.clone(),n.q=this.q.clone(),n.s=this.s);let s=Ut(n.t/n.dur,0,1),r=n.f(s);this.p.lerpVectors(n.p,e.p,r),this.p.y+=Math.sin(Math.PI*s)*n.arc,this.q.slerpQuaternions(n.q,e.q,r),n.spin&&this.q.multiply(Ot(0,0,n.spin*(1-r))),this.s=Un(n.s,e.s??1,r),s>=1&&(this.w=null,typeof this.goal!="function"&&(this.goal=null))}},Xf={falcon:{lean:1.65,y:-.269,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3},camel:{lean:1.65,y:-.279,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3},hyena:{lean:1.65,y:-.227,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3},fennec:{lean:1.65,y:-.232,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3}};function Lx(){let t=new Uint8Array(262144),e=[],n=[[2,.1,1.1],[3,.11,4],[5,.06,2.2],[7,.035,.4],[11,.018,3.1]],s=11,r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<26;o++){let l=-.5+(r()+r()-1)*1.3,c=.5+r()*.44;e.push([Math.cos(l)*c,Math.sin(l)*c,.008+r()**3*.03,l])}for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l+.5)/256*2-1,h=(o+.5)/256*2-1,u=Math.atan2(h,c),d=.66*(1+n.reduce((m,[p,_,w])=>m+_*Math.sin(u*p+w),0)),f=Ut(1-Math.hypot(c,h)/d,0,1),g=0;for(let[m,p,_,w]of e){let b=Math.cos(w),P=Math.sin(w),A=(c-m)*b+(h-p)*P,R=(h-p)*b-(c-m)*P;g=Math.max(g,1-Math.hypot(A/1.7,R)/(_*1.6))}let v=(o*256+l)*4;t[v]=f*255,t[v+1]=Ut(g,0,1)*255,t[v+3]=255}let a=new Ri(t,256,256);return a.magFilter=je,a.minFilter=je,a.needsUpdate=!0,a}function Yf(i){let t=new fn({color:3539460,transparent:!0,depthWrite:!1,envMapIntensity:.6,roughness:.26,metalness:0});return t.k={value:1},t.defines={USE_UV:""},t.onBeforeCompile=e=>{e.uniforms.pool={value:i},e.uniforms.pk=t.k,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D pool;uniform float pk;float ph(vec2 u){vec2 t=texture2D(pool,u).rg;return max(clamp((t.r-(1.-pk))*7.,0.,1.),t.g*step(.13,pk));}`).replace("#include <map_fragment>","float b0=ph(vUv);diffuseColor.a*=smoothstep(.10,.34,b0)*.97;diffuseColor.rgb*=mix(1.1,.6,1.-smoothstep(.2,1.,b0));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.010,gx=ph(vUv+vec2(e,0.))-ph(vUv-vec2(e,0.)),gy=ph(vUv+vec2(0.,e))-ph(vUv-vec2(0.,e));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 ux=dFdx(vUv),uy=dFdy(vUv);float dt=ux.x*uy.y-ux.y*uy.x;vec3 tu=normalize((px*uy.y-py*ux.y)*sign(dt)),tv=normalize((py*ux.x-px*uy.x)*sign(dt));normal=normalize(normal-(tu*gx+tv*gy)*.38);}`).replace("#include <opaque_fragment>",`outgoingLight=totalDiffuse+min(totalSpecular*.09,vec3(.35,.30,.28));
#include <opaque_fragment>`)},t}var go=class{constructor(t,e,n){this.ui=e,this.snd=n;let s=this.r=new za({canvas:t,antialias:!0,powerPreference:"high-performance"});s.toneMapping=Oc,s.toneMappingExposure=1.7,s.shadowMap.enabled=!0,s.shadowMap.type=Nc,s.info.autoReset=!0,this.sc=new Us,this.sc.background=new kt(722694),this.sc.fog=new ka(853254,4.2,11),this.cam=new ze(56,1,.04,30),this.dpr=this.full=Math.min(devicePixelRatio||1,2),this.cq={p:E(1.7,2,2.2),l:E(0,.7,0),f:50,r:0},this.base={p:E(1.7,2,2.2),q:new Bt},this.halfH=this.halfW=.47,this.ct=null,this.view="menu",this.drag={x:0,y:0,on:!1,man:0,keep:!1},this.hd={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0},this.hV={},this.head(),this.kick=0,this.time=0,this.rate=1,this.waits=[],this.epoch=0,this.seats={},this.cards=Array.from({length:48},()=>new mo),this.held={},this.pile=[],this.sel=new Set,this.lookOn=!1,this.queue=[],this.busy=null,this.fps=60,this.slow=0,this.data={},this.lobbyR={},this.v=null,this.me=null,this.peek=0}async load(t){let e=0,n=A=>t?.(e+=A),s=(A,R)=>Uf("assets/"+A+".webp",R,n),r={repeat:!0},[a,o,l,c,h,u,d,f,g,v,m,p,_,w,b]=await Promise.all([Pr("assets/room.bin",n),Pr("assets/props.bin",n),Pr("assets/gun.bin",n),s("gun",{flip:!0,aniso:8}),s("gunr",{srgb:!1}),s("brick",r),s("plank",r),s("plaster",r),s("paint",r),s("posters"),s("light",{aniso:1}),s("table",{aniso:8}),s("tablelight",{aniso:1}),s("setlight",{aniso:1}),Pr("assets/set.bin",n),document.fonts?.load("700 40px Oswald").catch(()=>0)]);m.channel=1;let P={brick:u,plank:d,wood:d,plaster:f,paint:g,poster:v};this.room=new Ge;for(let A in a){let R=A==="glow"?new We({vertexColors:!0}):new We({map:P[A],vertexColors:!0,lightMap:m,lightMapIntensity:6*Math.PI});A==="glow"?R.color.setScalar(2.6):Px(R,A==="plaster"?.5:.58,.95,1.2);let T=new re(a[A],R);T.matrixAutoUpdate=!1,this.room.add(T)}return this.sc.add(this.room),this.maps=P,this.P=o,this.gunK={...l,map:c,rough:h},this.lights(),w.channel=1,Object.assign(this.P,b),this.things(p,_,w),this.build(),this.data.oryx=await ao(await lo("assets/oryx.bin",n)),this.band(),this.resize(),this}async people(t){let e=0,n=s=>t?.(e+=s);await Promise.all(["falcon","camel","hyena","fennec"].map(async s=>{this.data[s]||=await ao(await lo("assets/"+s+".bin",n))})),this.warm(),this.frame(.001),this.ready=!0}lights(){let t=this.sc,e=this.spot=new ja(16760444,1,9,1.06,.35,2),n=document.createElement("canvas").getContext("2d");n.canvas.width=n.canvas.height=256;let s=n.createRadialGradient(128,128,0,128,128,128);for(let[u,d]of Tx)s.addColorStop(u,`rgb(${d.map(f=>Math.round(255*Math.pow(f,1/2.2))).join()})`);n.fillStyle=s,n.fillRect(0,0,256,256),this.pool=e.map=dn(n.canvas);let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=4,r.fillStyle="#9c8877",r.fillRect(0,0,4,4),this.even=dn(r.canvas),e.target.position.set(0,.7,0),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.camera.near=1,e.shadow.camera.far=4.6,e.shadow.bias=-6e-4,e.shadow.normalBias=.003,e.shadow.radius=2.4,t.add(e,e.target),this.lamp(!1);let a=this.teal=new Ki(7329476,.42);a.position.set(-3,1.8,-3.2);let o=this.red=new Ki(16734772,.46);o.position.set(3,1.9,-2.6),t.add(a,o,new br(6967880,13658170,.46));let l=new Us,c=(u,d,f,g,v,m,p)=>{let _=new re(new _e(m,p),new We({color:new kt(u).multiplyScalar(d),side:2}));_.position.set(f,g,v),_.lookAt(0,0,0),l.add(_)};l.background=new kt(1837832),c("#ffb070",9,0,4,0,3,3),c("#48c8c0",3,-4,1.5,-3,2,3),c("#ff3a28",3,4,1.2,-3,2,2),c("#ffa060",1.2,0,1,5,5,2);let h=new Ds(this.r);this.sc.environment=h.fromScene(l,.03).texture,this.sc.environmentIntensity=.4,h.dispose()}std(t={}){return new fn({vertexColors:!0,map:this.maps.paint,roughness:.72,...t})}things(t,e,n){let s=this.P,r=this.sc,a=(O,Y,L={})=>{let Et=new re(O,Y);return Et.castShadow=L.cast??!0,Et.receiveShadow=L.recv??!0,r.add(Et),Et};this.play=new Ge,r.add(this.play);let o=qf(new _r({vertexColors:!0,map:this.maps.wood,lightMap:n,lightMapIntensity:Ex}));o.color.setRGB(.62,2.3,2.9),this.tbl=a(s["table.wood"],o);let l=new Ja(.986,72);this.top=a(l,qf(new _r({map:t,color:new kt(.5,.74,.72),lightMap:e,lightMapIntensity:Ax})),{cast:!1}),this.top.rotation.x=-De,this.top.position.y=$t,this.chairs=new Vn(s["chair.wood"],o,4),this.chairs.castShadow=this.chairs.receiveShadow=!0,this.chairs.frustumCulled=!1,r.add(this.chairs);let c=this.blob=new Vn(new _e(.95,.95).rotateX(-De),new We({map:Wn([[0,"#000c"],[.45,"#0008"],[1,"#0000"]]),transparent:!0,depthWrite:!1,fog:!1}),4);c.frustumCulled=!1,r.add(c);let h=new We({map:Wn([[0,"#fff"],[.35,"#fffc"],[.68,"#fff4"],[1,"#fff0"]]),transparent:!0,depthWrite:!1,fog:!1});h.onBeforeCompile=O=>{O.fragmentShader=O.fragmentShader.replace("#include <opaque_fragment>","gl_FragColor=vec4(vec3(.012,.004,.002),texture2D(map,vMapUv).a*vColor.r);")},this.dk=new kt;let u=this.shade=new Vn(new _e(1,1).rotateX(-De),h,40);u.setColorAt(0,this.dk),u.count=0,u.frustumCulled=!1,u.renderOrder=-1,r.add(u),this.G={gun:this.gunK["gun.metal"],grip:this.gunK["gun.wood"],bottle:Ar([s["bottle.metal"],s["bottle.paint"]]),cup:s["cup.paint"],label:s["label.paint"],guitar:Ar([s["guitar.wood"],s["guitar.paint"]])},this.M={gun:new fn({map:this.gunK.map,roughnessMap:this.gunK.rough,metalness:.82,envMapIntensity:1.7}),grip:new fn({map:this.gunK.map,roughnessMap:this.gunK.rough,envMapIntensity:.6}),bottle:this.std({map:null,roughness:.16,metalness:.1,envMapIntensity:1.6}),cup:this.std({roughness:.55}),label:null};let d=dn(Vf());d.wrapS=ai;let f=this.G.label,g=f.attributes.position,v=f.attributes.uv;for(let O=0;O<g.count;O++)v.setXY(O,0,0);this.G.label=new xr(.0327,.0327,.046,22,1,!0),this.G.label.translate(0,.037,0),this.M.label=new fn({map:d,roughness:.8});let m=ui/2,p=He/2,_=.006,w=[0,4e-4,.0014,.0032,_];for(let O=1;O<8;O++)w.push(_+(He-2*_)*O/8);w.push(He-_,He-.0032,He-.0014,He-4e-4,He);let b=[],P=[],A=[-1,-.6,0,.6,1];w.forEach((O,Y)=>{let L=Math.max(0,_-Math.min(O,He-O)),Et=m-_+Math.sqrt(_*_-L*L);for(let ut of A)b.push(ut*Et,O-p,0);if(Y)for(let ut=0;ut<4;ut++){let xt=(Y-1)*5+ut,Lt=Y*5+ut;P.push(xt,xt+1,Lt+1,xt,Lt+1,Lt)}});let R=new me;R.setAttribute("position",new xe(b,3)),R.setAttribute("uv",new xe(new Array(b.length/3*2).fill(0),2)),R.setIndex(P),R.computeVertexNormals();let T=R.clone().rotateY(Math.PI),y=(O,Y)=>{let L=O.attributes.position,Et=O.attributes.uv,ut=new Float32Array(L.count).fill(Y);for(let xt=0;xt<L.count;xt++)Et.setXY(xt,(Y?-L.getX(xt):L.getX(xt))/ui+.5,L.getY(xt)/He+.5),L.setZ(xt,Y?-5e-4:5e-4);return O.setAttribute("side",new Qt(ut,1)),O},x=Ar([y(R,0),y(T,1)]),C=this.cards.length;this.aF=new li(new Float32Array(C),1),this.aT=new li(new Float32Array(C*4),4),x.setAttribute("aFace",this.aF),x.setAttribute("aTint",this.aT),this.aB=new li(new Float32Array(C),1),x.setAttribute("aBend",this.aB);let B=new fn({map:dn(Of(),{aniso:8}),color:13616828,roughness:.8,envMapIntensity:.3});B.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
attribute float side,aFace,aBend;attribute vec4 aTint;varying vec4 vT;`).replace("#include <beginnormal_vertex>",`vec3 objectNormal=normalize(vec3(0.,aBend*position.y*${(8/He/He).toFixed(1)},1.))*sign(normal.z);`).replace("#include <begin_vertex>",`vec3 transformed=position;transformed.z+=aBend*(1.-position.y*position.y*${(4/He/He).toFixed(1)});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.994+.003+(side<.5?aFace:4.))/5.,uv.y);vT=aTint;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
float lu=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,vT.rgb*(lu*.9+.1),vT.a);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(vT.a*.42+.10*(1.-smoothstep(.95,1.5,length(vViewPosition))));`).replace("#include <opaque_fragment>",`float cl=dot(outgoingLight,vec3(.3,.55,.15))/max(.02,dot(diffuseColor.rgb,vec3(.3,.55,.15)));outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(1.16,1.07,.90)*cl,.86);
#include <opaque_fragment>`)},this.cardM=new Vn(x,B,C),this.cardM.castShadow=this.cardM.receiveShadow=!0,this.cardM.frustumCulled=!1,r.add(this.cardM);let D=new Zi(.021,.021,.021),U=D.attributes.uv,Z=[3,4,1,6,2,5];for(let O=0;O<6;O++)for(let Y=0;Y<4;Y++)U.setX(O*4+Y,(Z[O]-1+U.getX(O*4+Y))/6);this.dice=new Vn(D,new fn({map:dn(kf()),roughness:.5}),20),this.dice.castShadow=!0,this.dice.frustumCulled=!1,r.add(this.dice);let G=(O,Y)=>{let L=new re(O,new We({transparent:!0,depthWrite:!1,fog:!1,...Y}));return L.visible=!1,r.add(L),L},tt=Object.assign(document.createElement("canvas"),{width:512,height:512}),H=tt.getContext("2d");H.strokeStyle="#fff",H.lineWidth=7,H.shadowColor="#fff",H.shadowBlur=9,H.beginPath(),H.arc(256,256,232,0,7),H.stroke(),this.ring=G(new _e(.92,.92).rotateX(-De),{map:dn(tt)}),this.ring.position.y=$t+.0022;let Q=new me;Q.setAttribute("position",new xe([-.045,0,.425,.045,0,.425,0,0,.475],3)),Q.setAttribute("uv",new xe([0,0,0,0,0,0],2)),this.arrow=G(Q,{side:2}),this.arrow.position.y=$t+.0024,this.ringC=new kt(16773336),this.txt=po(512,256),this.txtM=G(new _e(.76,.38).rotateX(-De),{map:dn(this.txt.c),toneMapped:!1}),this.txtM.position.y=$t+.0026,this.big=po(768,128),this.bigM=G(new _e(.66,.11),{map:dn(this.big.c),side:2,toneMapped:!1}),this.stainT=Lx(),this.under=[0,1,2].map(()=>G(new _e(ui*1.5,He*1.4).rotateX(-De),{map:Wn([[0,"#000d"],[.45,"#0009"],[1,"#0000"]])})),this.shotFx=new ho(r);let rt=Wn([[0,"#ff6a4ac0"],[.25,"#ff3a2460"],[.6,"#ff20101c"],[1,"#ff000000"]]),gt=new We({map:rt,transparent:!0,depthWrite:!1,blending:zn,fog:!1}),Gt=[[-1.75,2,-4.1,0,1.5],[1.62,2,-4.1,0,1.5],[3.55,2,-4.1,0,1.3],[-3.92,2,-1.2,1,1.4],[3.92,2,-1,-1,1.4],[3.92,2,1.4,-1,1.4],[-.95,2,3.72,2,1.5],[1.9,2,3.72,2,1.5]].map(([O,Y,L,Et,ut])=>new _e(ut,ut).rotateY(Et===2?Math.PI:Et*De).translate(O,Y,L));Gt.push(new _e(2.6,.55).translate(.15,2.33,-4.2)),this.halo=new re(Ar(Gt),gt),r.add(this.halo);let J=new re(new xr(.24,1.25,1.35,28,1,!0).translate(0,1.4,0),new vn({transparent:!0,depthWrite:!1,side:2,blending:zn,vertexShader:"varying float h;varying vec3 n,e;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float h;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6);gl_FragColor=vec4(vec3(1.,.62,.34)*f*pow(h,1.7)*.115,1.);}"}));r.add(J),this.cone=J;let it=new re(new Ns(.064,20,14).scale(1,1.12,1),new We({color:16768164,toneMapped:!1,fog:!1}));it.position.set(0,2.118,0);let vt=new Ha(new mr({map:Wn([[0,"#ffd9a0c0"],[.18,"#ffb06060"],[.55,"#ff804018"],[1,"#ff600000"]]),transparent:!0,depthWrite:!1,blending:zn,fog:!1}));vt.scale.setScalar(.72),vt.position.set(0,2.09,0),this.bulb=new Ge,this.bulb.add(it,vt),r.add(this.bulb);let lt=70,wt=new Float32Array(lt*3);for(let O=0;O<lt;O++){let Y=Math.random()*6.3,L=Math.sqrt(Math.random())*1.1;wt.set([Math.cos(Y)*L,Ce(.9,2),Math.sin(Y)*L],O*3)}let Pt=new me;Pt.setAttribute("position",new Qt(wt,3)),this.dust=new Za(Pt,new yr({map:Wn([[0,"#fff"],[1,"#fff0"]],32,32),color:16763024,size:.011,transparent:!0,opacity:.32,depthWrite:!1,blending:zn})),r.add(this.dust);let Wt=new _e(14,14).rotateX(-De),ee=Wt.attributes.uv;for(let O=0;O<ee.count;O++)ee.setXY(O,ee.getX(O)*9,ee.getY(O)*9);this.floor=new re(Wt,new fn({map:this.maps.plank,color:12608586,roughness:.7,envMapIntensity:.2})),this.floor.position.y=-20,this.floor.receiveShadow=!0,r.add(this.floor)}build(){this.menuCards()}band(){let t=ro({map:this.data.oryx.map,normalMap:this.data.oryx.nrm,roughness:.85,color:10128e3,envMapIntensity:.3}),e=this.oryx=new Gn(this.data.oryx,{mat:t});e.mesh.castShadow=!1,e.root.position.set(-1.42,0,-2.95),e.root.rotation.y=.42,this.sc.add(e.root),e.v.y=-.27,e.v.lean=.16,e.v.pitch=.42,e.v.yaw=.3;let n=new re(this.G.guitar,this.std({map:this.maps.wood,roughness:.45,color:11575440}));e.root.add(n),n.position.set(-.06,.93,.235),n.rotation.set(-.12,-.12,.32),this.gtr=n,e.move("L",()=>Ii(E(.42+Math.sin(this.time*.7)*.03,1.045,.25),E(-.35,.75,.45),E(-.55,.3,-.6),[1,1.05,1.1,.4]),0),e.move("R",()=>{let s=Math.sin(this.time*6.2)*(.5+.5*Math.sin(this.time*.8));return Ii(E(-.235,.965+s*.028,.315),E(.85,-.45+s*.16,.1),E(.3,.8,.3),[.8,.9,1,.6])},0)}mesh(t,e=!0){let n=new re(this.G[t],this.M[t]);if(n.castShadow=e,n.receiveShadow=!0,t==="bottle"&&n.add(new re(this.G.label,this.M.label)),t==="gun"){let s=new re(this.G.grip,this.M.grip);s.castShadow=e,s.receiveShadow=!0,n.add(s)}return n}menuCards(){if(this.free(),[[-.16,.22,.3,"Q"],[-.09,.235,.1,"K"],[-.02,.24,-.08,"A"],[.05,.235,-.26,"J"],[.12,.22,-.42,"K"],[.34,-.28,1.1,"back"],[.37,-.25,1.25,"back"],[-.4,-.3,2.2,"back"],[-.38,-.27,2.5,"A"]].forEach(([e,n,s,r],a)=>{let o=this.cards[a];o.face=Vs[r],o.set(E(e,$t+.002+a*.0012,n),rn(s,r!=="back"))}),!this.menuG){let e=this.menuG=new Ge,n=(s,r,a,o)=>{let l=this.mesh(s);l.position.set(r,$t+(s==="gun"?.025:0),a),s==="gun"&&l.quaternion.copy(Ot(0,o).multiply(Ot(0,0,De))),e.add(l)};n("gun",.28,.12,.8),n("cup",-.52,.1,0),n("cup",.1,-.55,0),n("bottle",-.44,-.02,.4),n("bottle",.5,-.18,0),this.sc.add(e)}}free(){for(let t of this.cards)t.vis=!1,t.goal=t.w=null,t.tint=[0,0,0,0],t.b=0,t.face=4,t.s=1;this.held={},this.pile=[],this.sel.clear(),this.used=0}take(){let t=this.cards.find(e=>!e.vis);return t&&(t.vis=!0,t.face=4,t.tint=[0,0,0,0],t.s=1),t||new mo}w(t){return new Promise((e,n)=>this.waits.push({t:this.time+t,ok:e,no:n}))}cut(){this.epoch++,this.cur=null,this.rate=1,this.ff=-1;let t=this.waits;this.waits=[];for(let e of t)e.no(Gf)}get SEAT(){return this.port?1.27:1.44}kind(t){let e=t?.ch||"falcon",n=e+"-suit";return t?.fit&&this.data[n]?n:e}wear(t){let e=[...new Set([...t.seats,...t.wait].filter(n=>n.fit&&n.ch).map(n=>n.ch+"-suit"))].filter(n=>!this.data[n]&&!(this.torn?.[n]>Date.now()-15e3));return e.length?(this.sew||={},Promise.all(e.map(n=>this.sew[n]||=lo("assets/"+n+".bin").then(ao).then(s=>{this.data[n]=s,this.warm([n])}).catch(s=>{console.warn(s),(this.torn||={})[n]=Date.now()}).finally(()=>{delete this.sew[n]})))):null}names(t){this.info={};for(let e of[...t.seats,...t.wait])this.info[e.id]=e}layout(){let t=this.ids||[],e=t.length,n=this.port,s=t.indexOf(this.me),r=s<0?e+(e<4?1:0):e,a=n?103:98,o={2:[180],3:[-a,a],4:[-a,180,a]},l=this.SEAT,c=this.view==="menu"?1:n?1.06:1.2;this.ring.scale.setScalar(n?1.12:1.2),this.arrow.scale.setScalar(n?1.12:1.2),this.tbl.scale.set(c,1,c),this.top.scale.set(c,c,1);let h={};t.forEach((g,v)=>{let m=s<0?e<4?v+1:v:(v-s+e)%e;h[g]=m===0?0:o[Math.max(2,r)][m-1]*Math.PI/180});let u=new Dt,d=new Dt().makeScale(0,0,0),f=0;for(let g of t){let v=this.seats[g];if(!v)continue;v.a=h[g],v.g.position.set(Math.sin(v.a)*l,0,Math.cos(v.a)*l),v.g.rotation.y=v.a+Math.PI,v.g.updateMatrixWorld(!0);let m=g===this.me&&this.view!=="win"&&this.view!=="spec";u.compose(v.g.localToWorld(E(0,0,-0)),Ot(0,v.a),E(1,1,1)),this.chairs.setMatrixAt(f,m?d:u),this.blob.setMatrixAt(f,m?d:u.clone().setPosition(v.g.position.x,.012,v.g.position.z)),f++}if(this.view==="menu")for(let[g,v]of[[.5,1.32],[2.3,1.25],[3.9,1.3],[5.35,1.5]])u.compose(E(Math.sin(g)*v,0,Math.cos(g)*v),Ot(0,g+(g>5?.5:0)),E(1,1,1)),this.chairs.setMatrixAt(f,u),this.blob.setMatrixAt(f,u.clone().setPosition(Math.sin(g)*v,.012,Math.cos(g)*v)),f++;else if(e<4)for(let g of e===2?[-1,1]:[2]){let v=g*De,m=l+.06;u.compose(E(Math.sin(v)*m,0,Math.cos(v)*m),Ot(0,v+(g===2?0:g*.12)),E(1,1,1)),this.chairs.setMatrixAt(f,u),this.blob.setMatrixAt(f,u.clone().setPosition(Math.sin(v)*m,.012,Math.cos(v)*m)),f++}for(;f<4;f++)this.chairs.setMatrixAt(f,d),this.blob.setMatrixAt(f,d);this.chairs.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0}at(t,e,n,s,r=E()){return this.seats[t].g.localToWorld(r.set(e,n,s))}clearSeats(){for(let t of Object.values(this.seats)){t.rig.mesh.skeleton.dispose(),t.fp?.mesh.skeleton.dispose(),t.strip?.m.material.map.dispose(),this.sc.remove(t.g,t.stain),t.strip&&this.sc.remove(t.strip.m);for(let e of t.own)this.sc.remove(e)}this.seats={},this.ids=[],this.shotFx?.clear()}mat(t){let e=this.data[t];if(e.mat)return e.mat;let n=e.mat=ro({map:e.map,normalMap:e.nrm,roughness:.8,envMapIntensity:.45}),s=n.onBeforeCompile;return n.onBeforeCompile=r=>{s(r),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float rm=1.-saturate(dot(normal,normalize(vViewPosition)));rm*=rm*rm;outgoingLight+=rm*(diffuseColor.rgb+.03)*mix(vec3(.30,.95,.90),vec3(1.5,.55,.32),smoothstep(-.5,.4,normal.x))*(.5+.5*normal.y)*.9;
#include <opaque_fragment>`)},n}game(t,e,n){this.names(e),this.me=t.players.some(s=>s.id===n)?n:null,this.clearSeats(),this.free(),this.menuG&&(this.menuG.visible=!1),this.mode=t.mode,this.ids=Ix(t),this.v=t,this.won=null;for(let s of t.players){let r=new Ge,a=this.kind(this.info[s.id]),o=this.seats[s.id]={id:s.id,g:r,own:[],alive:s.alive,bottles:[]};this.sc.add(r),o.rig=new Gn(this.data[a],{mat:this.mat(a)}),r.add(o.rig.root),s.id===this.me&&(o.fp=new Gn(this.data[a],{arms:!0,mat:this.mat(a)}),r.add(o.fp.root),o.rig.root.visible=!1);let l=c=>(o.own.push(c),this.sc.add(c),c);if(t.mode==="deck")o.gun=l(this.mesh("gun"));else{o.cup=l(this.mesh("cup")),o.cup.userData.k={x:0,y:0,z:0,r:0};for(let u=0;u<s.bottles;u++)o.bottles.push(l(this.mesh("bottle")));let c=po(640,136),h=new re(new _e(.47,.1),new We({map:dn(c.c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));h.visible=!1,this.sc.add(h),o.strip={b:c,m:h}}}this.setView("play",0),this.head({}),Object.assign(this.hd,{yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0}),this.hV={},this.layout();for(let s of Object.values(this.seats))this.idle(s,0),this.rest(s),s.alive||(this.slump(s,0),s.gun&&this.stain(s))}near(t){return t.fp&&!this.port&&!this.third(t)?.1:0}R(t){return t.fp&&!this.third(t)?t.fp:t.rig}third(t){return!t.fp||this.view==="spec"||this.view==="win"}both(t,e){e(t.rig),t.fp&&e(t.fp)}gunAt(t,e=0){let n=Ot(0,Math.PI-(t.fp?.5:.45)).multiply(Ot(-.34*e)).multiply(Ot(0,0,De-.85*e));return{p:E(t.fp?-.33:-.34,this.gunFloor(n),t.fp?.56:.43),q:n}}gunFloor(t){let e=E();if(!this.gunPts){this.gunPts=[];for(let s of["gun","grip"]){let r=this.G[s].attributes.position;for(let a=0;a<r.count;a+=5)this.gunPts.push(E().fromBufferAttribute(r,a))}}let n=9;for(let s of this.gunPts)n=Math.min(n,e.copy(s).applyQuaternion(t).y);return $t+.001-n}grip(t,e,n=0,s=0){let r=t.q.clone().multiply(nh.clone().invert()),a=E(1,0,0).applyQuaternion(r),o=t.p.clone().sub(E(Br[0],Br[1],-Br[2]).applyQuaternion(r));return o.y+=n,Ii(o.addScaledVector(a,-s),a,E(0,1,0).applyQuaternion(r),e)}gunSet(t,e,n){t.gun.position.copy(e),t.g.localToWorld(t.gun.position),t.gun.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(n)}gunRest(t){let e=this.gunAt(t);this.gunSet(t,e.p,e.q)}gunNow(t){this.sc.attach(t.gun);let e=new Bt().setFromRotationMatrix(t.g.matrixWorld).invert();return{p:t.g.worldToLocal(t.gun.position.clone()),q:e.multiply(t.gun.quaternion)}}gunTake(t,e,n){t.gunHeld=!0,e.B.handR.attach(t.gun);let s=t.gun,r=s.position.clone(),a=s.quaternion.clone(),o=e.spot("R",...Br),l=e.S.R.sock.clone().multiply(nh),c=this.time,h=e.B.handR;this.eases.push(()=>{if(s.parent!==h)return!1;let u=xn.io(Ut((this.time-c)/n,0,1));return s.position.lerpVectors(r,o,u),s.quaternion.slerpQuaternions(a,l,u),u<1})}tipped(t,e,n){return()=>this.grip(this.gunAt(t,e.k),n)}gunPut(t,e){let n=this.gunNow(t),s=this.gunAt(t),r=this.time;this.eases.push(()=>{let a=Ut((this.time-r)/e,0,1),o=xn.in(a),l=n.q.clone().slerp(s.q,o),c=n.p.clone().lerp(s.p,o);return c.y=Math.max(c.y,this.gunFloor(l)),this.gunSet(t,c,l),a<1?!0:(t.gunHeld=!1,this.gunRest(t),!1)})}gunFall(t){let e=this.gunNow(t),n=this.gunAt(t),s=this.time,r=Math.sqrt(2*Math.max(.02,e.p.y-n.p.y)/9.8),a=r+.3,o=0;this.eases.push(()=>{let l=this.time-s,c=Ut(l/a,0,1),h=Ut(l/r,0,1),u=e.q.clone().slerp(n.q,h*.86+.14*xn.out(Ut((l-r)/.3,0,1))),d=e.p.clone().lerp(n.p,1-(1-c)**1.6),f=l-r;return d.y=Math.max(this.gunFloor(u),f<0?e.p.y-4.9*l*l:this.gunFloor(u)+Math.max(0,f<.18?.75*f-4.9*f*f*.85:0)),f>=0&&!o&&(o=1,this.snd.play("cup")),this.gunSet(t,d,u),c<1?!0:(t.gunHeld=!1,this.gunRest(t),!1)})}rest(t){t.gun&&!t.gunHeld&&(this.sc.add(t.gun),this.gunRest(t)),t.cup&&this.cup(t),t.bottles.forEach((e,n)=>{e!==t.sip&&(e.position.copy(this.at(t.id,-.37-(n?.085:0),$t,(t.fp?.5:.4)+(n?.055:0))),e.quaternion.copy(Ot(0,t.a+2.9+n)))})}cup(t){let e=t.cup.userData.k;t.cup.position.copy(this.at(t.id,e.x,$t+e.y,.43+this.near(t)+e.z)),t.cup.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(Ot(e.t||0)).multiply(Ot(0,0,e.r))}pose(t,e,n,s,r,a){let o=e==="L"?E().crossVectors(r,s):E().crossVectors(s,r);return Ii(n,s,o,a)}idle(t,e=.45,n=!1){let s=(f,...g)=>this.pose(t,f,...g),r=E(0,-1,0);if(!t.alive)return;let a=this.mode==="deck",o=a&&this.held[t.id]?.length,l=ih[this.info[t.id]?.ch]||ih.falcon,[c,h,u,d]=l.b;if(t.rig.elbow=l.e||null,t.rig.to({lean:c,side:h,twist:u,roll:d,jaw:0,lid:0,ear:0},e),t.rig.move("R",s("R",E(...l.R[0]),E(...l.R[1]),E(...l.R[2]),l.R[3]),e,{arc:.02}),a?this.leftHand(t,e):t.rig.on!=="cup"&&t.rig.move("L",this.cupHand(t),e,{arc:.02}),t.rig.on=a?null:"cup",t.fp){let f=t.fp;f.elbow=null;let g=this.near(t);f.move("R",s("R",E(-.17,.848,.33+g*1.35),E(.38,-.08,1),r,"rest"),e,{arc:.02}),!n&&(a||f.on!=="cup")&&f.move("L",a?o?()=>this.fanHand(t):s("L",E(.2,.845,.32+g),E(-.35,-.08,1),r,"flat"):this.cupHand(t),e,{arc:a&&o&&this.raise?0:.02}),f.on=a?null:"cup"}}cupHand(t){let e=t.fp?.012:0,n=E(.055,.118+e,-.095),s=E(-.42,-.42,.8),r=E(-.2,-1,-.45);return()=>{let a=t.cup.userData.k,o=Ot(a.t||0).multiply(Ot(0,0,a.r)),l=Math.abs(a.r)>1.6,c=n.clone().applyQuaternion(o).add(E(a.x,$t+a.y,.43+this.near(t)+a.z));return this.pose(t,"L",c,s.clone().applyQuaternion(o),r.clone().applyQuaternion(o),l?"claw":Math.abs(a.r)>.3?"tilt":"cup")}}lidHand(t){return()=>{let e=t.cup.userData.k,n=Ot(e.t||0).multiply(Ot(0,0,e.r)),s=E(0,1,0).applyQuaternion(n),r=E(.55,.3,.62);r.addScaledVector(s,-r.dot(s)).normalize();let a=E(0,-.012,0).applyQuaternion(n).add(E(e.x,$t+e.y,.43+this.near(t)+e.z)).addScaledVector(r,-.085).addScaledVector(s,-.02);return this.pose(t,"R",a,r,s,"lid")}}fan(t,e,n){let s=this.base,r=this.port;if(n){let l=r?.46:.45,c=Ut(this.halfW*2*l*.86/(ui*3.1),.8,r?1.06:1.18),h=(t-(e-1)/2)*-.285-.1,u=.112*c,d=this.sel.has(t)?.028:0,f=(u+d)*Math.cos(h)-u,g=E((u+d)*-Math.sin(h)+(r?-.004:-.05)+(this.fanX||0),f*Math.cos(.16)-this.halfH*l*.3,-l-f*Math.sin(.16)+t*.0016),v=s.q.clone().multiply(Ot(-.16)).multiply(Ot(0,0,h));return{p:g.applyQuaternion(s.q).add(s.p),q:v,s:c}}let a=this.seats[this.me],o=(t-(e-1)/2)*.2;return{p:this.at(this.me,.13-o*.13,$t+.004+t*.0011,.4+this.near(a)+.02*Math.cos(o*3)),q:Ot(0,a.a).multiply(rn(-.12+o)),s:1}}palm(){if(this.pm)return this.pm;let t=Rx,e=Math.cos(t.tilt),n=Math.sin(t.tilt),s=Math.cos(t.turn),r=Math.sin(t.turn),a=[s*e,r,s*n],o=[-n,0,e];return this.pm={x:[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],y:a,z:o,o:t.at}}fanHand(t){let e=this.base,n=this.raise>.5,s=E(0,-1,0);if(!n)return this.pose(t,"L",E(.185,.85,.28+this.near(t)),E(-.33,-.05,1),s,"flat");let r=this.port,a=r?.46:.45,o=Ut(this.halfW*2*a*.86/(ui*3.1),.8,r?1.06:1.18),l=this.palm(),c=-He/2*o,h=-.1,u=e.q.clone().multiply(Ot(-.16)).multiply(Ot(0,0,h)),d=E(1,0,0).applyQuaternion(u),f=E(0,1,0).applyQuaternion(u),g=E(0,0,1).applyQuaternion(u),v=.112*o,m=v*Math.cos(h)-v,p=E(v*-Math.sin(h)+(r?-.004:-.05)+(this.fanX||0),m*Math.cos(.16)-this.halfH*a*.3,-a-m*Math.sin(.16)).applyQuaternion(e.q).add(e.p).addScaledVector(f,c),_=T=>E(0,0,0).addScaledVector(d,l.x[T]).addScaledVector(f,l.y[T]).addScaledVector(g,l.z[T]),w=_(0),b=_(1),P=_(2),A=p.addScaledVector(w,-l.o[0]).addScaledVector(b,-l.o[1]).addScaledVector(P,-l.o[2]),R=t.g.quaternion.clone().invert();return this.pose(t,"L",t.g.worldToLocal(A),w.applyQuaternion(R),P.applyQuaternion(R),"mine")}cardsUp(t,e=.45){if(this.mode==="deck")for(let n of Object.values(this.seats)){let s=n.id===t;!n.alive||!this.third(n)||!!n.up===s||(n.up=s,this.held[n.id]?.length&&(s?this.own(n.id,e,.02):this.layOther(n,e),this.leftHand(n,e),this.snd.card(s?"fan":"lay",{at:e*(s?.7:.92),pan:this.pan(n),gain:s?.4:.5})))}}pan(t){return!t||t.id===this.me?0:Math.sin(t.a)*.7}layOther(t,e){let n=this.held[t.id],s=n.length,r=this.time,a=t.rig.B.handL,o=new Bt,l=a.matrixWorld.clone().invert(),c=o.setFromRotationMatrix(a.matrixWorld).clone().invert();n.forEach((h,u)=>{let d=h.p.clone().applyMatrix4(l),f=c.clone().multiply(h.q),g=h.s;h.to(()=>{let v=Ut((this.time-r)/Math.max(e,.01),0,1),m=Ut((v-.35)/.65,0,1),p=m*m*(3-2*m),_=this.hold(t,Math.max(0,this.held[t.id]?.indexOf(h)??u),this.held[t.id]?.length||s);if(p>=1)return _;let w=d.clone().applyMatrix4(a.matrixWorld).lerp(_.p,p);return w.y=Math.max(w.y,$t+.004+u*.0011),{p:w,q:o.setFromRotationMatrix(a.matrixWorld).clone().multiply(f).slerp(_.q,p),s:Un(g,1,p)}},.01)})}leftHand(t,e){let n=t.up&&this.held[t.id]?.length,s=(...r)=>this.pose(t,"L",...r);t.rig.move("L",n?s(E(.15,.945,.27),E(.12,.92,.2),E(-.09,.22,-1),"fan"):s(E(.19,.848,.31),E(-.3,-.06,1),E(0,-1,0),"flat"),e,{arc:.02})}hold(t,e,n){if(!t.up){let v=(e-(n-1)/2)*.2;return{p:this.at(t.id,.13-v*.13,$t+.004+e*.0011,.42+.02*Math.cos(v*3)),q:Ot(0,t.a).multiply(rn(-.12+v)),s:1}}let s=t.rig.B.handL,r=t.rig.S.L,a=(e-(n-1)/2)*-.26,o=this.palm(),l=new Bt().setFromRotationMatrix(s.matrixWorld),c=v=>E(0,0,0).addScaledVector(r.hd,v[0]).addScaledVector(r.hs,v[1]).addScaledVector(r.hn,v[2]).applyQuaternion(l),h=new Bt().setFromRotationMatrix(new Dt().makeBasis(c(o.x),c(o.y),c(o.z))),u=t.rig.spot("L",...o.o).applyMatrix4(s.matrixWorld),d=1.04,f=.105*d,g=f-He/2*d;return{p:u.add(E(-Math.sin(a)*f,Math.cos(a)*f-g,e*.0012).applyQuaternion(h)),q:h.multiply(Ot(0,0,a)),s:d}}own(t,e=.35,n=.04){let s=this.held[t]||[],r=this.seats[t];s.forEach((a,o)=>{t===this.me&&!this.third(r)?a.to(()=>this.fan(this.held[t].indexOf(a),this.held[t].length,this.raise>.5),e,{arc:.02,delay:o*n}):a.to(()=>this.hold(r,this.held[t].indexOf(a),this.held[t].length),e,{arc:.03,delay:o*n})})}lift(t){if(t=t?1:0,this.raise===t||!this.me)return;t&&this.letGo(),this.raise=t;let e=this.seats[this.me];this.mode==="deck"?this.held[this.me]?.length&&(this.own(this.me,.32,.025),this.busyHand||e.fp.move("L",()=>this.fanHand(e),.3),this.snd.card(t?"fan":"lay",{at:t?.2:.28,gain:t?.75:.8})):this.peekDice(t)}async peekDice(t){let e=this.seats[this.me],n=e?.cup?.userData.k;!n||!e.alive||(this.ease(n,t?{x:.12,y:.036,z:-0,r:-1.05}:{x:0,y:0,z:0,r:0},t?.34:.24),this.snd.play(t?"slide":"cup"),this.showDice(e,this.v.hand,t))}ease(t,e,n,s="io"){let r={};for(let o in e)r[o]=t[o];let a=this.time;(this.eases||=[]).push(()=>{let o=Ut((this.time-a)/n,0,1),l=xn[s](o);for(let c in e)t[c]=Un(r[c],e[c],l);return o<1})}showDice(t,e,n,s){let r=t.strip;r.m.visible=!!n,n&&(r.b.set([{dice:e,x:68,y:68,gap:126,s:112,hot:s}]),r.m.material.map.needsUpdate=!0,r.t0=this.time)}setDice(t,e){this.dv||={},this.dv[t]=e}lamp(t){let e=this.spot;e.map=t?this.even:this.pool,e.position.set(t?.4:-.64,t?-16.6:2.76,t?1.5:-.5),e.target.position.set(t?0:.06,t?-19.6:.7,t?0:.2),e.shadow.camera.far=t?6:4.6,e.intensity=t?130:122}shot(t){let e=this.port,n=this.asp,s=this.SEAT,r=Ut(Math.atan(.6/n)*360/Math.PI,78,99);if(t==="menu")return e?{p:E(1.25,2.35,2.95),l:E(0,.98,0),f:50,r:0}:{p:E(1,2,2.5),l:E(-.42,.78,0),f:46,r:0};if(t==="lobby"&&e&&this.foot){let a=innerHeight,o=78,l=this.foot-40,c=Math.tan(20*Math.PI/180),h=Ut(2.2*a/(Math.max(90,l-o)*2*c),6.4,8.2),u=-18.6+h*Math.tan(Math.atan(-1.43/h)-Math.atan((1-2*l/a)*c));return this.sc.fog.near=h-2.4,this.sc.fog.far=h+4.1,{p:E(0,-18.6,h),l:E(0,u,0),f:40,r:0}}if(t==="lobby")return e?{p:E(0,-18.6,6.4),l:E(0,-19.86,0),f:40,r:0}:((a,o)=>({p:E(a,-18.75,o),l:E(a,-19.1,0),f:34,r:0}))(...(this.lob?.seats.length||1)>2?[1.28,5.5]:[.95,4.9]);if(t==="win"){let a=this.seats[this.won];if(a)return e?{p:this.at(a.id,-.05,1.38,1.65),l:this.at(a.id,-.03,.92,0),f:50,r:0}:{p:this.at(a.id,.05,1.36,1.35),l:this.at(a.id,-.38,1.12,0),f:44,r:0}}return t==="spec"?e?{p:E(0,2.2,2.75),l:E(0,.82,-.25),f:68,r:0}:{p:E(0,2,2.45),l:E(0,.78,-.2),f:54,r:0}:t==="up"?e?{p:E(0,1.55,s+.3),l:E(0,.88,s-1.33),f:r,r:0}:{p:E(0,1.46,s+.08),l:E(0,.93,s-1.38),f:63,r:0}:e?{p:E(0,1.53,s+.38),l:E(0,.93,s-1.33),f:r,r:0}:{p:E(0,1.42,s+.18),l:E(0,1,s-1.38),f:63,r:0}}head(t={},e=7){this.hT={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,...t},this.hW=e}yawTo(t,e=1){let n=this.seats[t];if(!n||t===this.me)return 0;let s=Math.sin(n.a)*this.SEAT,r=Math.cos(n.a)*this.SEAT;return-Math.atan2(s,this.cq.p.z-r)*e*(this.port?.62:.24)}face(t,e={},n){this.head({yaw:this.yawTo(t),...e},n)}spring(t,e,n,s){let r=this.hV;for(let a in e){let o=-n*n*(t[a]-e[a])-2*n*.86*(r[a]||0);r[a]=(r[a]||0)+o*s,t[a]+=r[a]*s}}cv(t,e,n){let s=this.base,r=Math.min(this.halfW,.62),a=E(t*r*n,e*this.halfH*n,-n).applyQuaternion(s.q).add(s.p);return this.seats[this.me].g.worldToLocal(a)}cl(t,e,n){return this.seats[this.me].g.worldToLocal(E(t,e,n).applyQuaternion(this.base.q).add(this.base.p))}cd(t,e,n){let s=this.seats[this.me].g.quaternion.clone().invert();return E(t,e,n).normalize().applyQuaternion(this.base.q).applyQuaternion(s)}setView(t,e=1.1){this.view=t,this.letGo(),this.calm=5;let n=this.shot(t),s=this.cq;this.ct=e?{a:{p:s.p.clone(),l:s.l.clone(),f:s.f,r:s.r},b:n,t:0,dur:e}:null,e||(s.p.copy(n.p),s.l.copy(n.l),s.f=n.f,s.r=n.r);let r=t==="lobby";this.room.visible=this.halo.visible=this.bulb.visible=this.cone.visible=this.dust.visible=this.tbl.visible=this.top.visible=this.chairs.visible=this.blob.visible=!r,this.oryx&&(this.oryx.root.visible=!r),this.floor.visible=r,this.menuG&&(this.menuG.visible=t==="menu"),this.sc.fog.near=r?4:4.2,this.sc.fog.far=r?10.5:11,this.sc.fog.color.set(r?328195:853254),this.sc.background.set(r?328195:722694),this.lamp(r);for(let a of Object.values(this.seats))if(a.fp){let o=this.third(a);a.fp.root.visible=!o,a.rig.root.visible=o}this.ids&&this.layout()}resize(t=innerWidth,e=innerHeight){this.asp=t/e;let n=this.port;if(this.port=this.asp<.95,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=this.asp,this.view){let s=this.shot(this.view);this.cq.p.copy(s.p),this.cq.l.copy(s.l),this.cq.f=s.f,this.ct=null}if(n!==this.port&&this.ids?.length){this.layout();for(let s of Object.values(this.seats))this.rest(s)}this.view==="lobby"&&this.stand()}lobby(t){if(this.names(t),this.view!=="lobby"&&(this.cut(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("lobby",0)),this.lob=t,!this.ct){let n=this.shot("lobby");this.cq.p.copy(n.p),this.cq.l.copy(n.l)}let e={};t.seats.forEach((n,s)=>{e[n.id+this.kind(n)]=[n,s]});for(let n in this.lobbyR)e[n]||(this.sc.remove(this.lobbyR[n].root),delete this.lobbyR[n]);for(let n in e)if(!this.lobbyR[n]){let[s]=e[n],r=this.lobbyR[n]=new Gn(this.data[this.kind(s)],{mat:this.mat(this.kind(s))});Object.assign(r.v,{y:0,legs:0,lean:0,pitch:.02}),r.id=s.id,this.sc.add(r.root);let a={falcon:1,fennec:1}[s.ch];r.elbow=[1.2,-.35,-.5],r.move("L",a?this.pose(null,"L",E(.215,1,.035),E(-.8,-.45,.5),E(-.45,-.1,-.6),"rest"):this.pose(null,"L",E(.29,.905,.05),E(.05,-1,.16),E(-1,0,.1),"rest"),0),r.move("R",s.ch==="camel"?this.pose(null,"R",E(-.21,1.02,.04),E(.8,-.4,.5),E(.45,-.1,-.6),"rest"):this.pose(null,"R",E(-.29,.9,.05),E(-.05,-1,.16),E(1,0,.1),s.ch==="hyena"?"fist":"rest"),0),r.pop=this.time}this.stand()}room4(t){if(Math.abs((this.foot||0)-t)<2||(this.foot=t,this.view!=="lobby"))return;let e=this.shot("lobby");this.cq.p.copy(e.p),this.cq.l.copy(e.l),this.cq.f=e.f,this.ct=null}stand(){let t=this.lob;if(!t)return;let e=t.seats.length,n=this.port?e>3?.53:.66:.8;t.seats.forEach((s,r)=>{let a=this.lobbyR[s.id+this.kind(s)];if(!a)return;let o=r-(e-1)/2;a.root.position.set(o*n,-20,this.port&&e>2?r%2?-.55:0:-Math.abs(o)*.25),a.root.rotation.y=-o*.16})}leaveLobby(){for(let t in this.lobbyR)this.sc.remove(this.lobbyR[t].root);this.lobbyR={},this.lob=null}menu(){this.cut(),this.leaveLobby(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("menu",0),this.menuCards(),this.menuG.visible=!0,this.layout()}portrait(t,e=132){let n=new Gn(this.data[t],{mat:this.mat(t)}),s=new En(e,e,{colorSpace:Ue,samples:4}),r=new ze(t==="fennec"?26:21,1,.1,5),a=new Us;a.add(n.root,new br(16767416,8007712,2.2));let o=new Ki(16763024,3.4),l=new Ki(6280908,2);o.position.set(1,1.5,2),l.position.set(-2,.6,-1),a.add(o,l),Object.assign(n.v,{y:0,legs:0,yaw:.38,pitch:0}),n.update(.01);let c={falcon:1.7,camel:1.77,hyena:1.73,fennec:1.79}[t];r.position.set(0,c,1.35),r.lookAt(0,c,0);let h=this.r,u=h.getClearAlpha();h.setRenderTarget(s),h.setClearColor(0,0),h.clear(),h.render(a,r);let d=new Uint8Array(e*e*4);h.readRenderTargetPixels(s,0,0,e,e,d),h.setRenderTarget(null),h.setClearColor(0,u),s.dispose();let f=Object.assign(document.createElement("canvas"),{width:e,height:e}),g=f.getContext("2d"),v=g.createImageData(e,e);for(let m=0;m<e;m++)v.data.set(d.subarray((e-1-m)*e*4,(e-m)*e*4),m*e*4);for(let m=0;m<v.data.length;m+=4)for(let p=0;p<3;p++)v.data[m+p]=255*Math.min(1,(v.data[m+p]/255)**(1/2.2)*1.05);return g.putImageData(v,0,0),f.toDataURL("image/png")}setRing(t){this.ring.visible=this.arrow.visible=t}turn(t){let e=t&&t===this.me;if(e&&this.letGo(),this.cardsUp(t),this.ringT=e?3538773:16771528,t){this.setRing(!0);let n=this.seats[t].a,s=this.arrow.rotation.y;n=s+Math.atan2(Math.sin(n-s),Math.cos(n-s)),this.ease(this.arrow.rotation,{y:n},.45)}this.now=t;for(let n of Object.values(this.seats))n.alive&&t&&this.gaze(n,t);this.mode==="dice"&&this.say(t?[{t:e?"YOUR":(this.nm(t)+"'S").toUpperCase(),y:88,s:62,slant:1},{t:"TURN",y:164,s:88,slant:1}]:null)}nm(t){return this.info[t]?.name||""}say(t){this.txtM.visible=!!t,t&&(this.txt.set(t),this.txtM.material.map.needsUpdate=!0)}gaze(t,e,n=1.3){let s=this.seats[e];if(!s||s===t){t.rig.look=this.mode==="deck"?[.12,.42]:[0,.4];return}let r=this.at(e,0,n,0);t.g.worldToLocal(r),t.rig.look=[Math.atan2(r.x,r.z),-Math.atan2(r.y-1.33,Math.hypot(r.x,r.z))+.04]}async run(t,e,n){let s=this.epoch;this.names(n);for(let r=0;r<t.length;r++){let a=t[r],o=this.time;this.cur={i:r,e:a,t0:o,end:o+Fr(a,e.mode)};try{await this["on_"+a.e]?.(a,e,t)}catch(c){if(c===Gf)return!1;console.error(c)}if(s!==this.epoch)return!1;let l=Fr(a,e.mode)-(this.time-o);if(l>.01)try{await this.w(l)}catch{return!1}this.ff===r&&(this.rate=1,this.ff=-1)}return this.cur=null,this.rate=1,s!==this.epoch?!1:(this.settle(e),!0)}skip(t){this.cur?.i===t&&(this.ff=t,this.rate=9)}settle(t){this.v=t;for(let e of t.players){let n=this.seats[e.id];if(n){if(t.mode==="deck"){let s=this.held[e.id]||=[];for(;s.length>e.count;)s.pop().vis=!1;for(;s.length<e.count;){let r=this.take();s.push(r)}e.id===this.me&&s.forEach((r,a)=>r.face=Vs[t.hand[a]]),s.some(r=>!r.goal)&&this.own(e.id,.01,0)}else for(;n.bottles.length>e.bottles;)this.sc.remove(n.bottles.pop());!e.alive&&n.alive&&(this.slump(n,0),n.gun&&this.stain(n))}}t.phase==="turn"&&(this.turn(t.turn),this.lift(this.lookOn||t.turn===this.me))}snap(t,e,n){if(this.cut(),this.leaveLobby(),this.eases=[],this.rate=1,this.cur=null,this.raise=0,this.fanX=0,this.clipOn=!1,this.game(t,e,n),this.busyHand=!1,this.me&&!t.players.find(s=>s.id===this.me).alive&&this.setView("spec",0),this.me||this.setView("spec",0),t.mode==="deck"){if(t.last)for(let s=0;s<t.last.n;s++)this.toPile(this.take(),s,0)}else this.dv=this.me?{[this.me]:t.hand}:{};this.settle(t);for(let s of Object.values(this.seats))this.idle(s,0);t.phase==="turn"&&this.turn(t.turn)}toPile(t,e,n=.4,s=0){this.pile.push(t);let r=Ce(-.5,.5);t.to({p:E(Ce(-.02,.02)+e*.012,$t+.002+this.pile.length*.0011,Ce(-.02,.02)),q:rn(r),s:1},n,{arc:.06,delay:s,spin:1.5,ease:"out"})}async on_deal(t,e){this.v=e,this.sel.clear(),this.say(null),this.turn(null),this.setRing(!1),this.ui.table(null),this.raise=0,this.lookOn=!1;for(let h of Object.values(this.seats))h.strip&&(h.strip.m.visible=!1),h.alive&&(h.rig.look=[0,.35]);if(e.mode==="dice")return this.shake(t,e);for(let h of e.players)this.held[h.id]=[];for(let h of Object.values(this.seats))this.idle(h);let n=this.cards.slice(0,20);for(let h of this.cards)h.tint=[0,0,0,0];let s=h=>({p:E(0,$t+.002+h*.0011,0),q:rn(0),s:1});this.pile=[],this.cards.forEach((h,u)=>{u>19&&(h.vis=!1,h.goal=h.w=null)}),t.round!==1&&this.snd.card("shuffle",{gain:.8}),n.forEach((h,u)=>{h.vis||h.set(E(0,$t+.002+u*.0011,0),rn(0)),h.to(s(u),.35,{arc:.03}),h.fd=1}),t.round===1&&await this.intro(n,s),await this.w(.35);for(let h of n)h.face=4;let r=n[19];r.face=Vs[t.table];let a=this.port?.28:.24,o=this.time;r.to(()=>{let h=this.time-o,u=xn.io(Ut(h/.6,0,1))*(1-xn.io(Ut((h-2.45)/.4,0,1))),d=Math.max(0,2.35-h);return{p:E(0,$t+.03+a*u,0),q:Ot(0,d*d*2.4).multiply(Ot(De*(1-u))),s:1+.65*u}},.25),this.big.set([{t:Pi[t.table]+"'S TABLE",y:66,s:96,glow:{K:"#ff5a40",Q:"#ff50c0",A:"#ffc040"}[t.table]}]),this.bigM.material.map.needsUpdate=!0,this.bigM.visible=!0,this.bigT=()=>{let h=this.time-o,u=Ut((h-.35)/.4,0,1)*(1-Ut((h-2.3)/.3,0,1)),d=Math.max(0,2.35-h);this.bigM.position.set(0,$t+a+.235,0),this.bigM.rotation.y=d*d*2.4,this.bigM.material.opacity=u},this.snd.card("draw",{at:.1}),await this.w(2.35),this.snd.card("land",{at:.46,gain:.9}),await this.w(.6),this.bigM.visible=!1,this.bigT=null,r.to(s(19),.2),await this.w(.1),r.face=4,this.ui.table(t.table);let l=e.players.filter(h=>h.alive).map(h=>h.id),c=19;for(let h=0;h<5;h++)for(let u of l){let d=n[c--];if(!d)break;let f=this.seats[u];this.held[u].push(d),d.to({p:this.at(u,.05-h*.045,$t+.003+h*.001,.47),q:Ot(0,f.a).multiply(rn(0)),s:1},.34,{arc:.03,delay:h*.16+l.indexOf(u)*.05,ease:"out"}),this.snd.card("land",{at:h*.16+l.indexOf(u)*.05+.24,pan:this.pan(f),gain:u===this.me?.6:.42}),u===this.me&&(d.face=Vs[e.hand[h]])}for(await this.w(1.25);c>=0;)n[c--].vis=!1;for(let h of l)this.own(h,.35,.03),this.idle(this.seats[h],.4);await this.w(.5),this.setRing(!0)}async intro(t,e){let n=[..."KKKKKKQQQQQQAAAAAAJJ"],s=this.port?5:7,r=Math.ceil(20/s),a=this.port?.108:.118,o=.152;await this.w(.2),t.forEach((l,c)=>{c%2&&this.snd.card("land",{at:c*.025+.28,pan:(c%s/(s-1)-.5)*.5,gain:.42}),l.face=Vs[n[c]],l.to({p:E((c%s-(s-1)/2)*a,$t+.003,(Math.floor(c/s)-(r-1)/2)*o+.02),q:rn(0),s:1.1},.4,{arc:.05,delay:c*.025,ease:"out"})}),await this.w(1.15),t.forEach((l,c)=>{c%3===0&&this.snd.card("flip",{at:c*.02+.24,pan:(c%s/(s-1)-.5)*.5,gain:.5}),l.to({p:E((c%s-(s-1)/2)*a,$t+.004,(Math.floor(c/s)-(r-1)/2)*o+.02),q:rn(0,!0),s:1.1},.34,{arc:.08,delay:c*.02})}),this.ui.deck(!0),await this.w(3.9),this.ui.deck(!1),t.forEach((l,c)=>l.to(e(c),.4,{arc:.05,delay:c*.012})),this.snd.card("shuffle",{gain:.8}),await this.w(.65)}holdR(t,e,n){let s=this.R(t),r=s.B.handR,a=s.S.R,o=s.spot("R",.118+e*.006,-.004+e*.01,.02+e*.0016),l=new Bt().setFromRotationMatrix(r.matrixWorld),c=a.hd.clone().multiplyScalar(.8).addScaledVector(a.hs,.6).applyQuaternion(l),h=a.hn.clone().applyQuaternion(l).negate();h.addScaledVector(c,-h.dot(c)).normalize(),c.normalize();let u=E().crossVectors(c,h);return{p:o.applyMatrix4(r.matrixWorld),q:new Bt().setFromRotationMatrix(new Dt().makeBasis(u,c,h)).multiply(Ot(0,0,(e-(n-1)/2)*-.16)),s:1}}async on_play(t,e){let n=this.held[t.by],s=this.seats[t.by],r=t.by===this.me,a;r&&this.sent?.length===t.n&&(a=this.sent.map(h=>n[h]).filter(Boolean)),(!a||a.length!==t.n)&&(a=n.slice(-t.n)),this.sent=null;let o=(h,...u)=>this.pose(s,h,...u),l=this.R(s),c=r&&!this.third(s);return this.ui.claim(t.by,t.n,t.table),this.sel.clear(),this.speak(s,t.n,t.table),c?this.throwMine(s,l,n,a,t):this.throwOther(s,l,n,a,t)}async throwOther(t,e,n,s,r){e.elbow=null,t.up||(this.cardsUp(r.by,.16),await this.w(.16));let a=this.time,o=()=>this.time-a,l=e.S.R,c=s.length,h=E(),u=E(),d=E(),f=(T,y,x)=>{let C=Ut((T-y)/(x-y),0,1);return C*C*(3-2*C)},g=!0,v=!1,m=T=>{let y=ks($e.hand,T);return{p:E(y[0],y[1],y[2]),f:E(y[3],y[4],y[5]).normalize(),m:E(y[6],y[7],y[8]).normalize(),c:y.slice(9)}},p=T=>T.p.clone().addScaledVector(T.f,.118).addScaledVector(T.m,.04).addScaledVector(E().crossVectors(T.f,T.m).normalize(),.012),_=()=>{h.set(0,0,0);for(let T of s)h.add(u.set(0,.036,0).applyQuaternion(T.q).add(T.p));return t.g.worldToLocal(h.divideScalar(c)).clone()};e.move("R",()=>{let T=o(),y=m(T);return v||d.copy(_()).sub(p(m($e.close))).clampLength(0,.16),y.p.addScaledVector(d,f(T,.08,$e.close-.02)*(1-f(T,$e.close+.06,.74))),this.pose(t,"R",y.p,y.f,y.m,y.c)},.16),e.tw=e.tw.filter(T=>!["lean","twist","side"].includes(T.k));let w=[e.v.lean,e.v.twist,e.v.side];(this.eases||=[]).push(()=>{if(g){let T=o(),y=f(T,0,.3),x=ks($e.body,T);[e.v.lean,e.v.twist,e.v.side]=x.map((C,B)=>Un(w[B],C,y))}return g}),this.face(r.by,{z:-.04}),t.rig.look=[.16,.55];let b=this.w.bind(this);await b($e.close),v=!0,this.held[r.by]=n.filter(T=>!s.includes(T));for(let T=0;T<c;T++)this.snd.card("draw",{at:.02+T*.07,pan:this.pan(t),gain:(t.id===this.me?1:.7)*(T?.6:1)});let P=T=>{let y=e.B.handR,x=o(),C=T-(c-1)/2,B=new Bt().setFromRotationMatrix(y.matrixWorld),D=l.hd.clone().applyQuaternion(B),U=l.hs.clone().applyQuaternion(B).negate(),Z=E().crossVectors(D,U),G=new Bt().setFromRotationMatrix(new Dt().makeBasis(Z,D,U));return{p:e.spot("R",.118,.048-C*.0012,.046).applyMatrix4(y.matrixWorld),q:G.multiply(Ot(0,0,C*.16)),s:1.1}};s.forEach((T,y)=>T.to(()=>P(y),.16,{delay:y*.012})),this.held[r.by].length&&this.own(r.by,.34,.02);let A=null,R=E();this.eases.push(()=>{let T=P((c-1)/2).p,y=this.time-(A?.t??this.time);return A&&y>1e-4&&R.lerp(T.clone().sub(A.p).divideScalar(y),.6),A={p:T,t:this.time},g&&o()<$e.open}),await b($e.side-$e.close),t.rig.look=null,this.gaze(t,this.me&&this.seats[this.me].alive?this.me:t.id),await b($e.open-$e.side),s.forEach((T,y)=>{T.face=4,this.sail(T,y,c,R)}),await b(.2);for(let T=0;T<c;T++)this.snd.card("land",{at:.02+T*.055,pan:this.pan(t)*.4,gain:T?.85:1.25});this.kick=Math.max(this.kick,.1),await b($e.lay-$e.open-.2),this.cardsUp(null,.34),await b($e.drop-$e.lay),g=!1,this.idle(t,.32)}async throwMine(t,e,n,s,r){this.lookOn=!1,this.letGo();let a=this.time,o=e.S.R,l=s.length,c=this.port,h=Or,u=E(),d=E(),f=E(),g=E(c?-.004:-.05,-this.halfH*(c?.46:.45)*.3,0).sub(E(-.03,-.083,0)),v=c?.7:1;this.clipOn=!0;let m=()=>this.time-a,p=(D,U,Z)=>{let G=Ut((D-U)/(Z-U),0,1);return G*G*(3-2*G)},_=D=>{let U=ks(h.hand,D),Z=this.base.q,G=t.g.quaternion.clone().invert(),tt=(gt,Nt,Gt)=>E(gt,Nt,Gt).normalize().applyQuaternion(Z).applyQuaternion(G),H=E(U[0]*v,U[1],U[2]).add(g).applyQuaternion(Z).add(this.base.p),Q=E(U[3],U[4],U[5]),rt=E(U[6],U[7],U[8]);return{p:t.g.worldToLocal(H),f:tt(...Q),m:tt(...rt),c:U.slice(9)}},w=()=>{u.set(0,0,0);for(let D of s)u.add(d.set(.012,.034,0).applyQuaternion(D.q).add(D.p));return t.g.worldToLocal(u.divideScalar(l)).clone()},b=w(),P=!1,A=D=>{let U=E().crossVectors(D.f,D.m).normalize();return D.p.clone().addScaledVector(D.f,.118).addScaledVector(D.m,.04).addScaledVector(U,.012)};f.copy(b).sub(A(_(h.close))).clampLength(0,.2),e.move("R",()=>{let D=m(),U=_(D);return!P&&D<h.close&&(b=w(),f.copy(b).sub(A(_(h.close))).clampLength(0,.2)),U.p.addScaledVector(f,p(D,.06,h.close-.02)*(1-p(D,h.close+.06,h.turned))),this.pose(t,"R",U.p,U.f,U.m,U.c)},.2);let R=this.w.bind(this);this.eases||=[];let T=!0;this.eases.push(()=>(T&&(this.hT.pitch=ks(h.head,m())[0],this.hW=16),T)),await R(h.close),P=!0,this.held[r.by]=n.filter(D=>!s.includes(D));for(let D=0;D<l;D++)this.snd.card("draw",{at:.02+D*.07,pan:this.pan(t),gain:(t.id===this.me?1:.7)*(D?.6:1)});let y=D=>{let U=e.B.handR,Z=m(),G=D-(l-1)/2,tt=1-p(Z,h.close+.03,h.turned),H=new Bt().setFromRotationMatrix(U.matrixWorld),Q=o.hd.clone().applyQuaternion(H),rt=o.hs.clone().applyQuaternion(H).negate(),gt=E().crossVectors(Q,rt),Nt=new Bt().setFromRotationMatrix(new Dt().makeBasis(gt,Q,rt)).multiply(Ot(0,Math.PI*tt+ks(h.tilt,Z)[0])).multiply(Ot(0,0,G*.16));return{p:e.spot("R",.118,.048-G*.0012,.046).applyMatrix4(U.matrixWorld),q:Nt,s:1}};s.forEach((D,U)=>{D.to(()=>y(U),.16,{delay:U*.012});let Z=this.time;this.eases.push(()=>{if(D.fly)return!1;let G=this.time-Z;return D.b=.004+.009*Math.sin(Ut(G/.3,0,1)*Math.PI),D.vis})}),this.held[r.by].length&&this.own(r.by,.34,.02);let x=null,C=E();this.eases.push(()=>{let D=y((l-1)/2).p,U=this.time-(x?.t??this.time);return x&&U>1e-4&&C.lerp(D.clone().sub(x.p).divideScalar(U),.6),x={p:D,t:this.time},T&&m()<h.open}),await R(h.open-h.close),s.forEach((D,U)=>{D.face=4,this.sail(D,U,l,C)}),await R(.2);for(let D=0;D<l;D++)this.snd.card("land",{at:.02+D*.055,pan:this.pan(t)*.4,gain:D?.85:1.25});this.kick=Math.max(this.kick,.1),await R(h.down-h.open-.2);let B=!this.lookOn&&this.held[r.by].length>0;B&&this.layFan(t,e),T=!1,this.clipOn=!1,this.head({},8),await R(h.drop-h.down),t.rig.look=null,this.gaze(t,t.id),this.idle(t,.32,B),B||this.lift(this.lookOn)}layFan(t,e){let n=this.held[this.me],s=n.length,r=this.time,a=e.B.handL,o=a.matrixWorld.clone().invert(),l=new Bt().setFromRotationMatrix(a.matrixWorld).invert(),c=E(),h=E(),u=new Bt;this.raise=0,n.forEach((d,f)=>{let g=d.p.clone().applyMatrix4(o),v=l.clone().multiply(d.q),m=d.s;d.to(()=>{let p=Ut((this.time-r-.06)/(Or.lay-.06),0,1),_=p*p*(3-2*p),w=this.fan(f,s,!1),b=u.setFromRotationMatrix(a.matrixWorld).clone().multiply(v).slerp(w.q,_),P=g.clone().applyMatrix4(a.matrixWorld).lerp(w.p,_);return c.set(1,0,0).applyQuaternion(b),h.set(0,1,0).applyQuaternion(b),P.y=Math.max(P.y,$t+.003+f*.0011+Math.abs(c.y)*ui/2+Math.abs(h.y)*He/2),{p:P,q:b,s:Un(m,1,_)}},.01)}),e.move("L",()=>this.fanHand(t),Or.lay),this.snd.card("lay",{at:Or.lay-.03,gain:.8})}sail(t,e,n,s){let r=t.p.clone(),a=t.q.clone(),o=this.time+e*.014,l=.2+e*.012,c=.24,h=t.b,u=E(0,1,0).applyQuaternion(a),d=Math.atan2(u.x,u.z),f=-(.75+Ce(-.12,.12)+e*.1),g=E(Ce(-.015,.015)+(e-(n-1)/2)*.022,0,Ce(-.02,.015)),v=E(g.x-r.x,0,g.z-r.z).normalize(),m=$t+.002+this.pile.push(t)*.0011,p=g.clone().addScaledVector(v,-.034),_=s.clone();_.y=0;let w=_.lerp(v.clone().multiplyScalar(_.length()),.55).clampLength(.6,2.2),b=this.under[e];t.goal=t.w=null,t.fly=!0,(this.eases||=[]).push(()=>{let P=this.time-o;if(!t.vis||!this.pile.includes(t))return t.fly=!1,b.visible=!1,!1;if(P<0)return!0;let A=Ut(P/l,0,1),R=Ut((P-l)/c,0,1),T=A*A*(3-2*A),y=A*(1-A)*(1-A),x=A*A*(A-1),C=.28;if(A<1)t.p.set(Un(r.x,p.x,T)+(w.x*y+v.x*C*x)*l,0,Un(r.z,p.z,T)+(w.z*y+v.z*C*x)*l),t.p.y=Un(r.y,m,A*A*(1.6-.6*A))+.012*Math.sin(Math.PI*A);else{let G=1-(1-R)**2;t.p.copy(p).addScaledVector(v,.034*G),t.p.y=m}let B=Ut(P/(l+c),0,1),D=f*(1-(1-B)**2.2);t.q.copy(a).slerp(rn(d),1-(1-A)**2).premultiply(Ot(0,D)),t.b=h*(1-A)+.003*Math.sin(Math.PI*Math.min(1,R*1.6)),t.s=1;let U=t.p.y-$t,Z=b.material;return b.visible=!0,b.position.set(t.p.x,$t+.0016,t.p.z),b.rotation.y=d+D,b.scale.setScalar(1+U*2.4),Z.opacity=.62*Math.exp(-U*9)*(1-.55*R),R>=1&&(t.fly=!1,t.b=0),R<1})}async on_turn(t,e){this.turn(t.who)}async on_bid(t){let e=this.seats[t.by],n=this.R(e);this.ui.bid(t.by,t.n,t.face),t.by===this.me&&this.lift(!1),this.face(t.by);let s=(...r)=>this.pose(e,"R",...r);n.move("R",s(E(-.17,1.02,.4),E(.18,.45,.85),E(.35,-.9,.3),"point"),.24),n.arms||n.to({lean:.12,jaw:.55},.22),await this.w(.23),n.move("R",s(E(-.13,.885,.47),E(.15,-.3,1),E(.2,-1,-.2),"point"),.13,{ease:"in"}),await this.w(.13),this.snd.play("tap"),this.kick=Math.max(this.kick,.15),n.move("R",s(E(-.13,.92,.47),E(.15,-.12,1),E(.2,-1,-.1),"point"),.12),n.arms||n.to({jaw:.15},.16),await this.w(.12),n.move("R",s(E(-.13,.885,.48),E(.15,-.3,1),E(.2,-1,-.2),"point"),.1,{ease:"in"}),await this.w(.16),n.arms||n.to({jaw:0},.2),this.idle(e,.5)}speak(t,e,n){let s="KQA".indexOf(n)*3+e-1;if(s<0||e>3)return;let r=this.pan(t),a=this.time+.12,o=t.rig,l=e===1||n==="Q"?[.24,.38]:[.26,.42],c=!1;(this.eases||=[]).push(()=>{let h=this.time-a;if(h<0)return!0;c||(c=!0,this.snd.say("claim-"+(this.info[t.id]?.ch||"falcon"),r,1,s*1.4,1.38));let u=h<.9&&t.alive,d=(f,g)=>h>f&&h<f+g?Math.sin(Math.PI*(h-f)/g):0;return o.v.jaw=u?.62*d(0,l[0]+.04)+.75*d(l[0]+.06,l[1]):0,u})}shout(t){this.snd.say("liar-"+(this.info[t.id]?.ch||"falcon"),t.id===this.me?0:Math.sin(t.a)*.7)}async on_call(t){let e=this.seats[t.by],n=this.seats[t.on];if(t.auto||!e)return this.ui.liar(t.by,t.on,t.auto),this.snd.play("liar"),e&&this.shout(e),this.lift(!1),this.head({pitch:-.04,z:-.05}),this.cardsUp(null),this.w(fe.call);this.cardsUp(null,.3);let s=this.R(e),r=s.arms,a=(h,...u)=>this.pose(e,h,...u),o=Object.values(this.seats).filter(h=>h.alive&&h!==e);if(r)return this.callMine(e,s,t,o);s.elbow=null,this.face(t.by,{z:-.05},9),s.move("R",a("R",E(-.27,1.3,.22),E(.1,.92,.3),E(.92,-.1,.25),"fist"),.24),s.to({lean:-.1,ear:1,twist:-.16,side:-.03,jaw:.35},.22),e.rig.look=null,this.gaze(e,t.on),await this.w(.2),this.ui.liar(t.by,t.on,t.auto),this.shout(e),s.move("R",a("R",E(-.13,.858,.46),E(.3,-.05,.95),E(1,-.06,-.3),"fist"),.11,{ease:"in"}),s.to({lean:.4,jaw:1,twist:.14,side:.02},.13),await this.w(.11),this.snd.play("cup"),this.kick=.75,s.move("R",a("R",E(-.13,.872,.455),E(.3,0,.95),E(1,-.06,-.3),"fist"),.09,{ease:"out"});for(let h of o)h.rig.to({lean:-.07,ear:.7},.14),this.gaze(h,t.by);await this.w(.1),s.move("R",a("R",E(-.13,.858,.46),E(.3,-.05,.95),E(1,-.06,-.3),"fist"),.1),await this.w(.24);for(let h of o)h.rig.to({lean:.05,ear:0},.5);let l=this.at(t.on,0,1.2,0);e.g.worldToLocal(l);let c=l.sub(E(-.2,1.15,.1)).normalize();s.move("R",a("R",E(-.19,1.1,.02).addScaledVector(c,.44),c,E(.35,-.94,0),"point"),.24,{arc:.03}),s.to({jaw:.3,lean:.3,twist:.18},.22),this.gaze(e,t.on),n?.rig&&n.rig.to({lean:-.08,ear:-1},.3);for(let h of o)h!==n&&this.gaze(h,t.on);t.on!==this.me?this.face(t.on,{},5):this.head({yaw:this.yawTo(t.by,.5)},5),await this.w(.46),s.to({jaw:0},.2),this.idle(e,.5)}async callMine(t,e,n,s){let r=(...f)=>this.pose(t,"R",...f),a=this.mode==="deck"&&this.raise>.5,o=this.port;this.lookOn=!1,this.letGo(),this.mode!=="deck"&&this.lift(!1),this.busyHand=!0;let l=o?E(-.165,.858,.44):E(-.225,.858,.43),c=E(.62,-.02,.78),h=E(.78,-.1,-.62);this.clipOn=a&&2,this.fanX=0,a&&this.ease(this,{fanX:o?-.03:-.115},.3),this.head({roll:-.06,pitch:.035,z:.02},9),e.move("R",r(this.cv(o?.62:.5,o?.02:.1,.42),this.cd(-.3,.86,-.42),this.cd(-.9,-.25,-.35),"fist"),.2),await this.w(.18),this.ui.liar(n.by,n.on,n.auto),this.shout(t),e.move("R",r(l,c,h,"fist"),.12,{ease:"in"}),this.head({roll:o?-.12:-.19,pitch:o?-.2:-.33,x:.04,y:-.1,z:o?-.24:-.17},14),await this.w(.12),this.snd.play("cup"),this.kick=1;let u=l.clone();u.y+=.016,e.move("R",r(u,c,h,"fist"),.07,{ease:"out"});for(let f of s)f.rig.to({lean:-.07,ear:.7},.14),this.gaze(f,n.by);await this.w(.07),e.move("R",r(l,c,h,"fist"),.1),await this.w(.37);for(let f of s)f.rig.to({lean:.05,ear:0},.5);this.clipOn=!1;let d=a&&this.held[this.me]?.length;d&&this.layFan(t,e),this.head({yaw:this.yawTo(n.on,.8),pitch:-.03,z:-.04},5),e.move("R",r(l.clone().add(E(-.02,.05,-.05)),E(.42,.02,1),E(.35,-.92,0),"rest"),.22),await this.w(.2),this.busyHand=!1,this.fanX=0,this.idle(t,.4,d),d||this.lift(!1)}async on_reveal(t,e){if(t.hands)return this.cups(t,e);let n=t.cards.length,s=this.pile.slice(-n),r=this.pile.slice(0,-n),a=this.port?2.15:1.75,o=ui*a*1.14;r.forEach((c,h)=>c.to({p:E(this.port?.27:.31,$t+.002+h*.0011,-.13),q:c.q.clone(),s:1},.35));let l=Ot(0,0);s.forEach((c,h)=>c.to({p:E((h-(n-1)/2)*o,$t+.012,.02),q:l.clone().multiply(rn(0)),s:a},.32,{arc:.05}));for(let c of Object.values(this.seats))c.alive&&(c.rig.look=[0,.5]);this.head({pitch:this.port?-.05:-.09,z:-.1,y:.02},4.5),this.snd.card("draw",{at:.12,gain:.7}),await this.w(.42);for(let c=0;c<n;c++){let h=s[c],u=t.cards[c]===e.table||t.cards[c]==="J";h.face=Vs[t.cards[c]],h.to({p:E((c-(n-1)/2)*o,$t+.006,.02),q:l.clone().multiply(rn(0,!0)),s:a},.34,{arc:.12}),this.snd.card("flip",{at:.27,gain:1.15}),await this.w(fe.flip*.7),h.tint=u?[.05,.62,.16,.86]:[.86,.045,.03,.86],await this.w(fe.flip*.3)}this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(fe.hold-.4),[...s,...r].forEach((c,h)=>{c.tint=[0,0,0,0],c.to({p:E(Ce(-.02,.02),$t+.002+h*.0011,Ce(-.02,.02)),q:rn(Ce(-.4,.4)),s:1},.35,{arc:.04})}),this.ui.verdict(null),this.head({},4),this.snd.card("lay",{at:.3,gain:.55}),await this.w(.3);for(let c of s)c.face=4}aim(t){return t.fp&&!this.third(t)?this.pose(t,"R",this.cv(this.port?.72:1.06,this.port?-.64:-.86,.4),this.cd(-.46,.66,.6),this.cd(-.82,-.56,-.05),"grip"):this.pose(t,"R",E(-.475,Cx[this.info[t.id]?.ch]||1.32,.045),E(1,.03,-.06),E(-.06,0,-1),"grip")}async on_shot(t,e){let n=this.seats[t.who],s=this.R(n),r=t.who===this.me,a=s.arms,o=(...h)=>this.pose(n,"R",...h);this.ui.trigger(t.who),this.snd.duck(!0);for(let h of Object.values(this.seats))h.alive&&h!==n&&this.gaze(h,t.who);n.rig.look=[-.45,.5],r&&(this.lift(!1),this.letGo()),this.cardsUp(null);let l=this.gunAt(n,0),c={k:0};if(s.elbow=[.9,-.7,-.2],a?this.head(this.port?{yaw:-.3,pitch:-.2,roll:-.13,x:.05,z:-.14,y:-.05}:{yaw:-.27,pitch:-.36,roll:-.17,x:.11,z:-.22,y:-.12},5.5):(this.face(t.who,{z:-.08},5),s.to({lean:.13,twist:-.1},.5)),s.move("R",this.grip(l,"claw",.06,.03),.32,{arc:.03}),await this.w(.31),s.move("R",this.grip(l,"reach",.004),.15),await this.w(.14),s.move("R",this.tipped(n,c,"hook"),.12),await this.w(.12),this.gunTake(n,s,.16),this.ease(c,{k:.5},.2,"in"),s.move("R",this.tipped(n,c,"grip"),.14),await this.w(.12),this.snd.play("spin"),s.move("R",a?o(this.cv(this.port?.72:.92,this.port?-.62:-.86,.43),this.cd(-.34,.34,-.88),this.cd(-.9,-.22,.32),"grip"):o(E(-.26,1.08,.38),E(.15,.45,.85),E(.95,-.1,.1),"grip"),.42),a?this.head({yaw:-.17,pitch:-.15,roll:-.03,z:-.06,x:.03},5):(s.to({lean:.02,twist:0},.5),n.rig.look=[-.32,.22]),await this.w(.5),s.move("R",this.aim(n),.55),this.snd.play("cock"),a&&this.head({yaw:.05,pitch:.03,roll:.17,x:-.03},3.6),n.rig.look=[0,.02],n.rig.to({lean:-.03,ear:-.8,side:.03},.5),await this.w(.5),this.snd.play("heart"),n.rig.shake=1,n.fp&&(n.fp.shake=.8),n.rig.to({lid:.55,jaw:.12},.9),a&&this.head({yaw:-.1,pitch:.01,roll:.13},1.3),await this.w(1.1),this.snd.play("heart"),n.rig.to({lid:1,side:.06,jaw:0,pitch:-.03},.3),a&&this.head({yaw:-.05,pitch:.035,roll:.19,y:-.02},3),await this.w(fe.take+fe.wait-2.74-.69),n.rig.shake=0,n.fp&&(n.fp.shake=0),!t.dead){this.snd.play("click"),this.kick=.25,this.ui.shots(t.who,t.shots),n.rig.to({lid:0,ear:.2,jaw:.5,lean:-.06,side:0},.12),a&&this.head({yaw:-.02,pitch:.02,roll:.05,y:.02},9),await this.w(.18),n.rig.to({lean:.2,jaw:.15,pitch:.3,lid:.45},.5),n.rig.look=null,a&&this.head({yaw:-.06,pitch:-.1,roll:.02,y:-.06,z:-.03},5),await this.w(.32),a&&this.head({yaw:-.2,pitch:-.24,roll:-.09,z:-.09},5),c.k=.6,s.move("R",this.tipped(n,c,"grip"),.46,{arc:.02}),await this.w(.4),this.ease(c,{k:0},.17),await this.w(.17),this.snd.play("cup"),this.gunPut(n,.07),s.move("R",this.grip(l,"reach",.004),.13),await this.w(.12),s.move("R",this.grip(l,"claw",.06,.04),.2),await this.w(.12),this.head({},4),this.gaze(n,n.id),this.idle(n,.45),this.snd.duck(!1);return}this.ui.shots(t.who,t.shots),n.g.updateWorldMatrix(!0,!0),this.snd.play("bang"),this.ui.bang(r),this.kick=1.9,this.shotFx.fireOff(n.gun,n.rig.bone("head",E()).add(E(0,.06,0)),this.room,this.red);for(let h of Object.values(this.seats))h.alive&&h!==n&&(h.rig.to({lean:-.08,ear:-.9,lid:.6},.09,"out"),this.w(.3+Math.random()*.2).then(()=>h.alive&&h.rig.to({lean:.05,ear:0,lid:0},.7),()=>0));{let h=s.h.R,u=E(0,0,1),d=h.f.clone().applyAxisAngle(u,.55),f=h.u.clone().applyAxisAngle(u,.55);s.move("R",{p:h.p.clone().add(E(-.075,.035,0)),f:d,u:f,c:h.c},.055,{ease:"out"})}await this.w(.06),this.gunFall(n),n.alive=!1,r&&(this.tilt(0,0),this.raise=0,this.free1(n),this.setView("spec",0)),this.free1(n),n.rig.look=null,n.rig.to({side:-.09,twist:.1,lean:.03,roll:-.42,yaw:-.22,pitch:.06,jaw:.55,lid:1,ear:-.5},.1,"out"),await this.w(.05),this.slump(n,.56),await this.w(.55),this.snd.play("fall"),this.kick=.45,this.stain(n,2.8),await this.w(.46),this.ui.dead(t.who),this.snd.duck(!1)}free1(t){for(let e of this.held[t.id]||[]){let n=E(Ce(-.12,.12),0,.42+Ce(-.03,.05));e.face=4,e.to({p:this.at(t.id,n.x,$t+.003+Math.random()*.004,n.z),q:Ot(0,Ce(0,6)).multiply(rn(0)),s:1},.4,{arc:.1})}this.held[t.id]=[]}stain(t,e=0){if(t.stain)return;let n=Yf(this.stainT),s=t.stain=new re(new _e(.54,.54).rotateX(-De),n);s.position.copy(this.at(t.id,-.12,$t+.0018,.59)),s.rotation.y=t.a+Math.random()*6,s.receiveShadow=!0,this.sc.add(s),e&&(n.k.value=.12,this.ease(n.k,{value:1},e,"out"))}slump(t,e){t.alive=!1;let n=t.rig,s=Xf[this.info[t.id]?.ch]||Xf.falcon,r=this.epoch,a=()=>this.epoch===r&&!t.alive;n.on=null,t.fp&&(t.fp.on=null),n.look=null,n.elbow=e?[.5,-1,-.35]:[1,-.2,-.3],n.life=0,n.shake=0;let o=c=>this.pose(t,"L",E(.33,.838,c),E(-.28,-.05,1),E(0,-1,0),"flat"),l=(c,h=.44)=>this.pose(t,"R",E(-.33,h,c),E(-.05,-1,.12+(c-.08)*2),E(.9,0,-.3),"rest");if(!e){n.to({lean:s.lean,y:s.y,z:s.z,side:0,twist:.06,yaw:s.yaw,pitch:s.pitch,roll:s.roll,lid:1,jaw:s.jaw,ear:-1.2},0),n.move("L",o(.56),0),n.move("R",l(.08),0);return}n.to({lean:s.lean,y:s.y,z:s.z},e,"fall"),n.to({side:0,twist:.06},e,"in"),n.to({lid:1,ear:-1.2},.3,"out"),n.to({jaw:.7},e,"in"),n.to({pitch:.34,roll:-.55,yaw:-.35},e*.52),this.w(e*.52).then(()=>{a()&&n.to({yaw:s.yaw,pitch:s.pitch,roll:s.roll},e*.48,"in")},()=>0),n.move("R",l(.16),e*.72,{ease:"in"}),n.move("L",this.pose(t,"L",E(.3,.9,.44),E(-.25,.1,1),E(0,-1,0),"rest"),e*.7),this.w(e*.72).then(()=>{a()&&(n.elbow=[1,-.2,-.3]),a()&&n.move("L",o(.535),e*.36,{ease:"in"})},()=>0),this.w(e*.82).then(()=>{if(!a())return;let c=this.time;return n.move("R",()=>{let h=this.time-c;return l(.08+.1*Math.cos(h*5.2)*Math.exp(-h*1.9))},.12),this.w(3).then(()=>a()&&n.move("R",l(.08),.3))}).catch(()=>0),this.w(e+.01).then(()=>{if(a())return n.to({lean:s.lean-.05,y:s.y+.03,jaw:s.jaw+.15},.08,"out"),n.to({roll:s.roll+.13},.08,"out"),n.move("L",o(.56),.22,{ease:"out"}),this.w(.09).then(()=>(n.to({lean:s.lean,y:s.y,roll:s.roll},.1,"in"),this.w(.11))).then(()=>(n.to({y:s.y+.007},.05,"out"),this.w(.06))).then(()=>{n.to({y:s.y},.06,"in"),n.to({jaw:s.jaw},.8)})}).catch(()=>0)}tilt(){}async shake(t,e){this.dv=this.me?{[this.me]:e.hand}:{};let n=Object.values(this.seats).filter(o=>o.alive),s=o=>n.forEach((l,c)=>o(l,l.cup.userData.k,c));this.setRing(!0),s((o,l)=>{o.cup.visible=!0,Object.assign(l,{x:0,y:0,z:0,r:0,t:0}),this.both(o,c=>{c.on="cup",c.move("L",this.cupHand(o),.3)})}),this.head({pitch:.03},5),await this.w(.3),this.diceHide=!0,s((o,l)=>{this.ease(l,{x:-.01,y:o.fp?.35:.3,z:o.fp?0:-.06,r:-2.45,t:.25},.34),this.both(o,c=>c.move("R",this.lidHand(o),.36,{arc:.05})),this.third(o)?o.rig.to({lean:-.04},.3):this.head({pitch:.07,y:.01},5),o.rig.look=[0,.3]}),await this.w(.34),this.snd.play("dice");let r=this.time,a=this.epoch;(this.eases||=[]).push(()=>{if(a!==this.epoch)return!1;let o=this.time-r,l=Math.min(1,o*7)*Ut((1.02-o)*7,0,1);return s((c,h,u)=>{let d=o*23+u*1.7;h.y=(c.fp?.35:.3)+Math.sin(d)*.042*l,h.x=-.01+Math.sin(d*.5+u)*.022*l,h.z=(c.fp?0:-.06)+Math.cos(d)*.012*l,h.r=-2.45+Math.sin(d+.8)*.16*l}),o<1.02}),await this.w(.52),this.snd.play("dice"),await this.w(.52),s((o,l)=>{this.ease(l,{x:.07,y:.33,z:.02,r:-1.35,t:0},.17),this.both(o,c=>c.move("R",this.pose(o,"R",E(-.26,1.06,.42),E(-.12,.55,.8),E(.75,-.2,.5),"open"),.2))}),await this.w(.15),s((o,l)=>this.ease(l,{x:0,y:0,z:0,r:0},.17,"in")),this.head({pitch:-.05,z:-.03},10),await this.w(.17),this.snd.play("cup"),this.kick=.7,this.diceHide=!1,s(o=>{o.rig.to({lean:.08},.12),this.idle(o,.5)}),await this.w(.3),this.head({},4),s(o=>o.rig.to({lean:.05},.4))}async cups(t,e){let n=Object.keys(t.hands).sort((l,c)=>this.ids.indexOf(l)-this.ids.indexOf(c));this.lift(!1);let s=0,r=l=>l===t.face||e.onesWild&&l===1,a=l=>({dice:[l],x:372,y:0,gap:0,s:62});for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);let o=(l,c)=>this.say([...l?[{t:`${l===this.me?"YOU SHOW":this.nm(l).toUpperCase()+" SHOWS"}:  ${c}x`,x:332,y:84,s:46,max:310,r:1},{...a(t.face),y:84}]:[{t:`BID:  ${t.n}x`,x:332,y:84,s:46,max:300,r:1},{...a(t.face),y:84}],{t:`TOTALING:  ${s}x`,x:332,y:164,s:58,max:310,r:1,c:s>=t.n?"#7dff9a":"#ffd0a0"},{...a(t.face),y:164}]);for(let l of n){let c=this.seats[l],h=t.hands[l],u=h.filter(r).length;this.dv[l]=h,this.face(l,{pitch:-.02},5);{let d=c.cup.userData.k;this.ease(d,{x:.09,y:.06,z:-.01,r:-.42},.16),this.w(.15).then(()=>this.ease(d,{x:.165,y:0,z:-.02,r:0},.16,"in"),()=>0)}this.snd.play("slide"),await this.w(.28),this.showDice(c,h,!0,h.map(r));for(let d of Object.values(this.seats))d.alive&&this.gaze(d,l,.9);for(let d=0;d<u;d++)s++,o(l,d+1),this.snd.play("tick"),await this.w(.1);u||o(l,0),await this.w(Math.max(.1,fe.cup-.28-u*.1))}o(null,0),this.head({pitch:-.03,z:-.04},4),this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(fe.sum-.35),this.ui.verdict(null);for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);for(let l of n)this.ease(this.seats[l].cup.userData.k,{x:0,y:0,z:0,r:0},.25)}async on_drink(t){let e=this.seats[t.who],n=this.R(e),s=t.who===this.me,r=e.bottles[e.bottles.length-1];if(!r)return;n.elbow=null,this.ui.trigger(t.who,!0),this.say(null),this.snd.duck(!0);for(let f of Object.values(this.seats))f.alive&&f!==e&&this.gaze(f,t.who);let a=r.position.clone();e.g.worldToLocal(a),e.rig.look=[-.4,.45],n.arms?this.head({yaw:-.22,pitch:-.18,roll:-.12,x:.04,z:-.08},5.5):(this.face(t.who,{},5),n.to({lean:.1,twist:-.1},.4)),n.move("R",this.pose(e,"R",E(a.x+.02,.872,a.z-.1),E(-.05,-.05,1),E(1,0,0),"open"),.45,{arc:.05}),await this.w(.45),n.move("R",this.pose(e,"R",E(a.x+.02,.872,a.z-.1),E(-.05,-.05,1),E(1,0,0),"cup"),.1),this.snd.play("glass"),e.sip=r,n.hold("R",r,[.078,-.045,.04],new Bt),await this.w(.1);let o=n.arms,l=1.29;o?this.head({yaw:-.06,pitch:-.04},5):(this.face(t.who,{z:-.08},5),n.to({lean:.02,twist:0},.4)),n.move("R",o?this.pose(e,"R",this.cv(.56,this.port?-.4:-.62,.4),this.cd(-.8,.18,-.56),this.cd(-.5,.05,.86),"cup"):this.pose(e,"R",E(-.2,l-.06,.27),E(.72,.15,-.1),E(.1,-.2,-1),"cup"),.42),e.rig.look=null,n.arms||n.to({yaw:0,pitch:.05,jaw:.3},.3),await this.w(fe.grab-.55+.05),e.rig.to({pitch:-.42,jaw:.5,lid:.8,lean:-.08},.35),o&&this.head({pitch:.3,z:.05,roll:.04},5.5);let c=o?this.cd(.04,-.52,.85):E(.12,-.38,-.9).normalize(),h=o?this.cd(-.93,.3,.18):E(.85,.2,.03),u=o?this.cl(.115,-.085,-.235):E(-.155,l+.055,.255),d=this.time;if(n.move("R",()=>{let f=c.clone().addScaledVector(h,-c.dot(h)/h.lengthSq()),g=this.time-d,v=u.clone();return v.y+=Math.max(0,Math.sin((g-.4)*9))*.01*Ut(g*3-1.2,0,1),Ii(v,h,f,"cup")},.4),this.snd.play("drink"),await this.w(fe.gulp-.12),o&&this.head({pitch:.02,yaw:-.05},6),t.bottles>=e.bottles.length){let f=this.pose(e,"R",E(a.x+.02,.872,a.z-.1),E(-.05,-.05,1),E(1,0,0),"cup");n.elbow=null,e.rig.to({pitch:0,jaw:.2,lid:.3,lean:.08},.4),n.move("R",f,.5,{arc:.03}),await this.w(.5),this.sc.attach(r);let g=r.position.clone(),v=r.quaternion.clone(),m=e.g.localToWorld(a.clone()),p=Ot(0,e.a+2.9),_=this.time;(this.eases||=[]).push(()=>{let w=Ut((this.time-_)/.12,0,1);return r.position.lerpVectors(g,m,w),r.quaternion.slerpQuaternions(v,p,w),w<1}),await this.w(.12),this.snd.play("glass"),e.sip=null,e.rig.to({twist:0,pitch:.1},.4),this.head({},4),this.gaze(e,e.id),this.idle(e,.4),this.snd.duck(!1);return}n.move("R",this.pose(e,"R",o?E(-.42,1.12,.2):E(-.4,1.26,.06),E(-.35,.55,-.55),E(-.3,.5,-.8),"open"),.26),e.rig.to({twist:-.2},.25),await this.w(.12),this.sc.attach(r);{let f=r.position.clone(),g=this.at(e.id,-.62,0,-1.5).sub(this.at(e.id,0,0,0)),v=this.time;(this.eases||=[]).push(()=>{let m=this.time-v;return r.parent?(r.position.set(f.x+g.x*m,Math.max(.05,f.y+1.5*m-4.9*m*m),f.z+g.z*m),r.rotation.x+=.32,r.rotation.z+=.19,m<.62?!0:(this.sc.remove(r),this.snd.play("glass"),!1)):!1})}if(e.rig.to({twist:0},.5),e.bottles=e.bottles.filter(f=>f!==r),e.sip=null,this.ui.bottles(t.who,t.bottles),this.head({},4),!t.dead){n.arms||n.to({pitch:.3,lid:.4,jaw:.8,lean:.12},.25),e.rig.shake=1,this.idle(e,.4),await this.w(.6),e.rig.shake=0,this.gaze(e,e.id),this.idle(e,.3),this.snd.duck(!1);return}this.say([{t:s?"YOU ARE":this.nm(t.who).toUpperCase()+" IS",y:80,s:52,slant:1},{t:"POISONED!",y:158,s:92,slant:1,c:"#6bff8a"}]),this.ui.poison(t.who),e.rig.shake=2.2,e.fp&&(e.fp.shake=2),e.rig.to({pitch:.2,jaw:1,lid:.2,lean:.15},.3),this.kick=.4,await this.w(1.1),e.rig.shake=0,s&&(this.idle(e,.1),this.raise=0,this.setView("spec",1.4)),this.slump(e,.55),e.cup.visible=!1,await this.w(.42),this.snd.play("fall"),this.kick=.5,await this.w(.5),this.ui.dead(t.who),this.snd.duck(!1)}async on_left(t){let e=this.seats[t.who];e&&this.slump(e,.4)}async on_end(t,e){this.won=t.winner;let n=this.seats[t.winner];this.setRing(!1),this.say(null),await this.w(.35),this.setView("win",.01);for(let s of Object.values(this.seats))s!==n&&(s.g.visible=!1,s.stain&&(s.stain.visible=!1));if(n){n.rig.look=null;for(let r of this.held[n.id]||[])r.vis=!1;this.held[n.id]=[],this.idle(n,.01),n.rig.to({yaw:-.12,pitch:-.05,lean:-.08,jaw:.15},.8),n.rig.elbow=[1.1,-.6,-.2];let s=this.mode==="deck";if(n.rig.move("L",this.pose(n,"L",E(.17,.85,.37),E(-.5,-.05,1),E(0,-1,0),"rest"),.4),s)n.gunHeld=!0,n.rig.hold("R",n.gun,Br,nh),n.rig.move("R",this.pose(n,"R",E(-.3,1.12,.2),E(.2,.95,.15),E(.8,-.1,-.3),"grip"),.6);else{n.cup.visible=!1;let r=n.bottles[0];r&&(n.sip=r,n.rig.hold("R",r,[.078,-.045,.04],new Bt)),n.rig.move("R",this.pose(n,"R",E(-.33,1.16,.26),E(.55,.1,.8),E(.8,0,-.55),"cup"),.6)}}this.snd.play("win"),this.ui.win(t.winner),await this.w(6)}hit(t,e){let n=this.held[this.me];if(!n||this.raise<.5||this.third(this.seats[this.me]))return-1;let s=E(),r=-1,a=1e9,o=this.r.domElement.clientWidth,l=this.r.domElement.clientHeight;for(let c=n.length-1;c>=0;c--){let h=n[c],u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,p])=>(s.set(m*ui/2*h.s,p*He/2*h.s,0).applyQuaternion(h.q).add(h.p).project(this.cam),[(s.x+1)/2*o,(1-s.y)/2*l])),d=!0;for(let m=0;m<4;m++){let[p,_]=u[m],[w,b]=u[(m+1)%4];(w-p)*(e-_)-(b-_)*(t-p)>6*Math.hypot(w-p,b-_)&&(d=!1)}if(d)return c;let f=(u[0][0]+u[2][0])/2,g=(u[0][1]+u[2][1])/2,v=Math.hypot(f-t,g-e);v<a&&(a=v,r=c)}return a<34?r:-1}pick(t){let e=this.held[this.me];e?.[t]&&(this.sel.has(t)?this.sel.delete(t):(this.sel.size>=3&&this.sel.delete([...this.sel][0]),this.sel.add(t)),e.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:[0,0,0,0]}),this.snd.card("draw",{at:.03,gain:.45}),this.own(this.me,.12,0))}hover(t){this.held[this.me]?.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:s===t?[1,.95,.8,.35]:[0,0,0,0]})}clearSel(){this.sel.clear(),(this.held[this.me]||[]).forEach(t=>t.tint=[0,0,0,0])}live(t){for(let e of Object.values(this.seats)){if(!e.alive)continue;let n=this.R(e),s=this.now===e.id;n.tap||={},e.fid=(e.fid??Ce(1.5,5))-t;let r=e.tapT>this.time?1:0;if(n.tap.R=(n.tap.R||0)+(r-(n.tap.R||0))*Math.min(1,t*6),e.fid>0)continue;e.fid=s?Ce(1.6,3.2):Ce(3,7);let a=Math.random();if(n.arms){a<.4&&(e.tapT=this.time+Ce(.9,1.8));continue}if(a<.45){this.habit(e,n),e.fid+=2;continue}let o=this.mode==="deck"&&this.held[e.id]?.length,l=c=>this.w(c).then(()=>{e.alive&&!this.cur&&(this.idle(e,.7),this.gaze(e,this.now||e.id))},()=>0);if(o&&e.up)n.look=[.16,.55],n.move("L",this.pose(e,"L",E(.1,.985,.27),E(-.24,.88,.28),E(-.08,.3,-1),"fan"),.6),n.to({lean:.11},.6),l(Ce(1.2,2));else if(a<.88){let c=this.ids.filter(h=>h!==e.id&&this.seats[h].alive);c.length&&this.gaze(e,c[Math.floor(Math.random()*c.length)]),l(Ce(1,1.8))}else n.to({side:Ce(-.07,.07),lean:Ce(-.05,.1),twist:Ce(-.08,.08)},.8),l(Ce(1.4,2.4))}}habit(t,e){let n=this.info[t.id]?.ch,s=this.time,r={falcon:1.5,camel:2.6,hyena:1.3,fennec:1.1}[n]||1.4;if(n==="falcon"){t.tapT=this.time+r;return}(this.eases||=[]).push(()=>{let a=this.time-s,o=a/r,l=o<1&&t.alive&&!this.cur,c=l?Math.sin(Math.PI*o)**.5:0;return n==="camel"?(e.v.jaw=.16*c*(.5-.5*Math.cos(a*7.5)),e.v.roll=ih.camel.b[3]+.03*c*Math.sin(a*3.75)):n==="hyena"?(e.v.jaw=c*(.34+.16*Math.sin(a*27)),e.v.y=-.33+.007*c*Math.sin(a*27)):e.v.ear=c*.75*Math.sin(a*17),l})}frame(t){let e=t;if(t=Math.min(t,.3)*this.rate*(this.lite||1),document.hidden)return;for(let o=t;o>1e-6;o-=.034)this.step(Math.min(o,.034));let n=this.cam,s=this.cq,r=this.drag;if(!r.on&&!r.keep){let o=Math.exp(-e*4.5);r.x*=o,r.y*=o,r.man*=o}if(this.kick*=Math.exp(-e*7),this.camOnly(e),this.draw(),this.labels(),this.lite)return;let a=this.r.shadowMap;a.autoUpdate=!1,a.needsUpdate=!0,this.r.render(this.sc,n),this.pace(e)}grab(){let t=this.drag,e=1-t.man;t.x+=this.hd.yaw*e,t.y+=this.hd.pitch*e,t.man=1,t.on=t.keep=!0}letGo(){this.drag.keep=!1}camOnly(){let t=this.cam,e=this.cq;if(t.position.copy(e.p),this.view==="menu"){let a=Math.sin(this.time*.11)*.12;t.position.applyAxisAngle(Wf,a)}t.up.set(0,1,0),t.lookAt(e.l),this.halfH=Math.tan(e.f*Math.PI/360),this.halfW=this.halfH*this.asp;let n=this.kick*.012,s=this.time,r=this.hd;if(this.view==="play"){let a=this.shot("up"),o=this.base,l=new Bt().setFromRotationMatrix(new Dt().lookAt(a.p,a.l,Wf));o?(o.p.copy(a.p),o.q.copy(l)):this.base={p:a.p,q:l},this.clipOn&&this.base.q.multiply(Ot(r.pitch)),this.clipOn===2&&this.base.p.add(E(r.x,r.y,r.z));let c=Ut(r.up,-.1,1.1);t.position.lerp(a.p,c),t.quaternion.slerp(l,Ut(c,0,1)),t.position.add(E(r.x,r.y,r.z)),t.quaternion.premultiply(Ot(0,r.yaw*(1-this.drag.man))).multiply(Ot(r.pitch*(1-this.drag.man))).multiply(Ot(0,0,r.roll))}else this.base={p:t.position.clone(),q:t.quaternion.clone()};t.quaternion.premultiply(Ot(0,this.drag.x+Math.sin(s*61)*n)).multiply(Ot(this.drag.y+Math.sin(s*73)*n+Math.sin(s*.8)*.0022,Math.sin(s*.53)*.002)),t.fov!==e.f&&(t.fov=e.f),t.updateProjectionMatrix(),t.updateMatrixWorld()}step(t){this.time+=t;let e=this.waits.filter(s=>s.t<=this.time);if(e.length){this.waits=this.waits.filter(s=>s.t>this.time);for(let s of e)s.ok()}if(this.eases&&(this.eases=this.eases.filter(s=>s())),this.ct){let s=this.ct;s.t+=t;let r=xn.io(Ut(s.t/s.dur,0,1)),a=this.cq;a.p.lerpVectors(s.a.p,s.b.p,r),a.l.lerpVectors(s.a.l,s.b.l,r),a.f=Un(s.a.f,s.b.f,r),r>=1&&(this.ct=null)}if(this.view==="play"&&(this.cur||this.head(this.now&&this.now!==this.me?{yaw:this.yawTo(this.now)}:this.raise&&this.mode==="dice"?{roll:this.port?-.1:-.13,pitch:this.port?-.08:-.03,z:-.04}:{},4.5),this.live(t),this.spring(this.hd,{...this.hT,up:this.raise||this.lean||0},this.hW,t)),this.bigT?.(),this.oryx?.root.visible){let s=this.oryx;s.v.pitch=.36+Math.sin(this.time*3.1)*.07,s.v.side=Math.sin(this.time*1.55)*.05,s.update(t)}for(let s in this.lobbyR){let r=this.lobbyR[s];r.v.yaw=Math.sin(this.time*.5+r.root.position.x*3)*.18,r.update(t)}for(let s of Object.values(this.seats)){if(s.cup&&this.cup(s),s.fp&&s.fp.root.visible){let r=this.port?E(.2,1.02,-.4):E(.2,1.1,-.1);r.y-=.5*Ut((Math.abs(this.drag.x)-.12)/.5,0,1),s.fp.S.L.sh=r,s.fp.S.R.sh=E(-r.x,r.y,r.z),s.fp.update(t)}s.rig.root.visible&&s.rig.update(t),s.g.updateMatrixWorld(!0)}this.ringC.lerp(new kt(this.ringT||16773336),1-Math.exp(-t*8)),this.ring.material.color.copy(this.ringC),this.arrow.material.color.copy(this.ringC);for(let s of this.cards)s.vis&&s.step(t);this.shotFx.update(t,this.cam);let n=this.dust.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-t*.012*(1+s%3);r<.85&&(r=2),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(this.time*.3+s)*t*.008)}n.needsUpdate=!0}contact(){let t=this.shade,e=new Dt,n=E(),s=new Bt,r=E(),a=0,o=(l,c,h,u,d,f,g)=>{a<40&&g>.02&&(t.setMatrixAt(a,e.compose(n.set(l,$t+.0012,h),Ot(0,f),E(u,1,d))),t.setColorAt(a++,this.dk.setScalar(g)))};if(this.view==="play"||this.view==="win"||this.view==="spec")for(let l of Object.values(this.seats)){let c=this.R(l);if(c.root.visible)for(let h of["handL","handR","foreL","foreR"]){let u=c.B[h],d=h[0]==="f";u.matrixWorld.decompose(n,s,r);let f=c.B[h.replace("fore","hand")];if(d){let v=E().setFromMatrixPosition(f.matrixWorld);n.lerp(v,.7),r.copy(v).sub(E().setFromMatrixPosition(u.matrixWorld))}else{let v=c.S[h[4]].hd;r.copy(v).applyQuaternion(s),n.addScaledVector(r,.07)}let g=n.y-$t;Math.hypot(n.x,n.z)<1.16&&o(n.x,g,n.z,d?.16:.2,d?.3:.31,Math.atan2(r.x,r.z),Ut(1-(g-.03)/.16,0,1)*.97)}if(!l.alive&&l.g.visible&&l.rig.root.visible&&(n.setFromMatrixPosition(l.rig.B.head.matrixWorld),o(n.x,0,n.z,.3,.34,l.a,Ut(1-(n.y-$t-.12)/.2,0,1)*.95)),l.gun&&!l.gunHeld){let h=l.gun.position;r.set(0,0,1).applyQuaternion(l.gun.quaternion),o(h.x,0,h.z,.15,.34,Math.atan2(r.x,r.z),.8)}l.cup&&o(l.cup.position.x,0,l.cup.position.z,.17,.17,0,Ut(1-(l.cup.position.y-$t)/.12,0,1)*.85);for(let h of l.bottles)o(h.position.x,0,h.position.z,.13,.13,0,Ut(1-(h.position.y-$t)/.1,0,1)*.8)}for(let l of[this.pile,...Object.values(this.held)])if(l?.length){let c=l[l.length>>1];c.vis&&c.p.y<$t+.05&&(r.set(0,1,0).applyQuaternion(c.q),o(c.p.x,0,c.p.z,.16,.19,Math.atan2(r.x,r.z),Ut(1-(c.p.y-$t-.01)/.04,0,1)*.8))}t.count=a,t.visible=a>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}draw(){this.contact();let t=new Dt,e=E(),n=new Dt().makeScale(0,0,0),s=0;for(let a of this.cards)a.vis&&(this.cardM.setMatrixAt(s,t.compose(a.p,a.q,e.setScalar(a.s))),this.aF.setX(s,a.face),this.aT.setXYZW(s,...a.tint),this.aB.setX(s,a.b),s++);this.cardM.count=s,this.cardM.visible=s>0,this.cardM.instanceMatrix.needsUpdate=this.aF.needsUpdate=this.aT.needsUpdate=this.aB.needsUpdate=!0;let r=0;if(this.mode==="dice"&&!this.diceHide&&this.view!=="menu"&&this.view!=="lobby"){let a=[[0,0],[.025,.012],[-.022,.017],[.012,-.024],[-.017,-.018]],o={1:Ot(),6:Ot(Math.PI),2:Ot(-De),5:Ot(De),3:Ot(0,0,De),4:Ot(0,0,-De)};for(let l of Object.values(this.seats)){let c=this.dv?.[l.id],h=l.cup.userData.k;!c||!l.alive||Math.abs(h.r)+h.y+Math.abs(h.x)<.02||c.forEach((u,d)=>{this.dice.setMatrixAt(r++,t.compose(this.at(l.id,a[d][0],$t+.0108,.43+this.near(l)+a[d][1]),Ot(0,l.a+d*1.3).multiply(o[u]),E(1,1,1)))})}}this.dice.count=r,this.dice.visible=r>0,this.dice.instanceMatrix.needsUpdate=!0;for(let a of Object.values(this.seats))if(a.strip?.m.visible){let o=a.strip.m,l=xn.out(Ut((this.time-a.strip.t0)/.2,0,1));a.fp&&!this.third(a)?(o.position.copy(this.at(a.id,this.port?-.03:Ut(.27+(354+(innerWidth>2*innerHeight?50:0)-innerWidth/2)/innerHeight,.08,.36),$t+.004,this.port?.6:.76)),o.rotation.set(-De,0,0)):(o.position.copy(this.at(a.id,0,this.port&&Math.abs(Math.sin(a.a))<.1?1.09:.985,.46)),o.quaternion.copy(this.cam.quaternion));{let c=l*(this.port?this.third(a)?.9:.95:1.05);o.scale.set(c,c,1)}}}labels(){let t=[],e=this.r.domElement.clientWidth,n=this.r.domElement.clientHeight,s=E(),r=(a,o)=>{s.copy(o).project(this.cam),t.push({id:a,x:(s.x+1)/2*e,y:(1-s.y)/2*n,ok:s.z<1&&Math.abs(s.x)<(this.drag.man>.3?1.08:1.9)})};if(this.view==="lobby")for(let a in this.lobbyR){let o=this.lobbyR[a];r(o.id,E(o.root.position.x,-20.03,o.root.position.z+.15))}else if(this.view==="play"||this.view==="spec")for(let a of Object.values(this.seats))this.third(a)&&(r(a.id,this.at(a.id,0,a.alive?{fennec:1.8,camel:1.72}[this.info[a.id]?.ch]||1.68:1.12,a.alive?0:.5)),Math.abs(Math.sin(a.a))<.1&&(t.at(-1).mid=1));this.ui.labels(t)}pace(t){if(this.fixed||this.step2>1)return;if(this.calm>0){this.calm-=Math.min(t,.1),this.pn=this.pt=this.bad=0;return}if(t>.2||(this.pn=(this.pn||0)+1,this.pt=(this.pt||0)+t,this.pt<2))return;let e=this.fps=this.pn/this.pt;if(this.pn=this.pt=0,this.bad=e<48?(this.bad||0)+1:0,!(this.bad<3))if(this.bad=0,this.calm=4,this.step2=(this.step2||0)+1,this.step2===1){let n=this.spot.shadow;n.mapSize.set(1024,1024),n.map?.dispose(),n.map=null}else this.dpr>1.7&&(this.dpr=1.7,this.r.setPixelRatio(1.7),this.r.setSize(innerWidth,innerHeight,!1))}warm(t){let e=new Ge,n=this.sc,s=c=>(e.add(c),c),r=[],a=c=>{r.push([c,c.visible,c.frustumCulled]),c.visible=!0,c.frustumCulled=!1};for(let c of t||["falcon","camel","hyena","fennec"])s(new Gn(this.data[c],{mat:this.mat(c)}).root),s(new Gn(this.data[c],{arms:!0,mat:this.mat(c)}).root);for(let c of["gun","cup","bottle"])s(this.mesh(c));s(new re(new _e(.1,.1),Yf(this.stainT))),n.add(e),n.traverse(a);let o=[this.dice.count,this.cardM.count];this.dice.count=this.cardM.count=1;let l=new ze(60,1,.1,60);l.position.set(0,1.6,3.4),l.lookAt(0,.9,0),this.r.shadowMap.autoUpdate=!0,this.r.render(n,l),[this.dice.count,this.cardM.count]=o;for(let[c,h,u]of r)c.visible=h,c.frustumCulled=u;n.remove(e),e.traverse(c=>c.skeleton?.dispose())}};var yo={tap:i=>i.noise(0,.025,2600,"bandpass",.25),select:i=>{i.noise(0,.05,3400,"bandpass",.3),i.tone(0,.05,620,760,.06,"triangle")},slide:i=>i.noise(0,.16,2400,"bandpass",.3,5200,.05),shuffle:i=>{for(let t=0;t<16;t++)i.noise(t*.045+i.r(.012),.035,3e3+i.r(1200),"bandpass",.22);i.thud(.8,.25)},deal:i=>{for(let t=0;t<5;t++)i.noise(t*.11,.08,2600,"bandpass",.3,4400),i.thud(t*.11+.07,.12)},slap:i=>{i.noise(0,.07,1800,"lowpass",.55),i.thud(0,.5)},flip:i=>{i.noise(0,.1,2800,"bandpass",.35,5200),i.thud(.1,.18)},dice:i=>{for(let t=0;t<13;t++)i.noise(t*.055+i.r(.025),.03,1500+i.r(1600),"bandpass",.5)},cup:i=>{i.thud(0,.7),i.noise(0,.06,900,"lowpass",.5)},turn:i=>{i.tone(0,.5,523,523,.12,"sine"),i.tone(.11,.6,784,784,.12,"sine")},tick:i=>i.noise(0,.02,4200,"bandpass",.45),liar:i=>{i.thud(0,.8),i.noise(0,.12,700,"lowpass",.3)},truth:i=>[523,659,784].forEach((t,e)=>i.tone(e*.09,.4,t,t,.13,"triangle")),lie:i=>[311,277,208].forEach((t,e)=>i.tone(e*.13,.42,t,t*.97,.16,"triangle")),spin:i=>{let t=0;for(let e=0;e<18;e++)i.noise(t,.018,3800,"bandpass",.4),t+=.028+e*.0035},cock:i=>{i.noise(0,.02,2600,"bandpass",.7),i.noise(.09,.03,1500,"bandpass",.8)},heart:i=>[0,.16,.9,1.06].forEach((t,e)=>i.tone(t,.16,62,44,e%2?.4:.6,"sine")),click:i=>{i.noise(0,.018,3200,"bandpass",.9),i.tone(0,.05,900,500,.1,"square",2200)},bang:i=>{i.noise(0,.5,5200,"lowpass",.7,220),i.noise(0,.05,7e3,"highpass",.3),i.tone(0,.4,130,34,.5,"sine"),i.noise(.08,1.3,900,"lowpass",.2,160)},drink:i=>{[0,.3,.62].forEach(t=>i.tone(t,.13,170,330,.3,"sine")),i.noise(0,.8,700,"lowpass",.08)},glass:i=>[2093,3136,4410].forEach((t,e)=>i.tone(e*.012,.45,t,t*.995,.09,"sine")),fall:i=>{i.thud(0,1),i.noise(0,.18,500,"lowpass",.6),i.thud(.14,.4)},win:i=>[392,494,587,784].forEach((t,e)=>{i.tone(e*.13,.7,t,t,.13,"triangle"),i.tone(e*.13,.7,t/2,t/2,.08,"sine")})},Dx={draw:[[.1,.17,.07],[.35,.21,.11],[.64,.18,.06],[.9,.19,.03]],land:[[1.17,.21,.05],[1.46,.2,.04],[1.74,.23,.05],[2.05,.2,.04],[2.33,.19,.03]],flip:[[2.6,.21,.07],[2.89,.18,.02],[3.15,.22,.06],[3.45,.19,.05]],fan:[[3.72,.46,.3],[4.26,.48,.32]],lay:[[4.82,.34,.04],[5.24,.33,.03],[5.65,.35,.05]],shuffle:[[6.08,.72,.166],[6.88,.824,.697]]},Ux={draw:"slide",land:"slap",flip:"flip",fan:"slide",lay:"slide",shuffle:"shuffle"},N1=Object.keys(yo);function Hs(i,t,e){let n=i.sampleRate*2,s=Hs.b?.sampleRate===i.sampleRate?Hs.b:i.createBuffer(1,n,i.sampleRate);if(s!==Hs.b){let c=s.getChannelData(0);for(let h=0;h<n;h++)c[h]=Math.random()*2-1;Hs.b=s}let r=1+(Math.random()-.5)*.06,a=Math.max(e,i.currentTime),o=(c,h,u,d=.004)=>{let f=i.createGain();return f.gain.setValueAtTime(0,a+c),f.gain.linearRampToValueAtTime(u,a+c+d),f.gain.exponentialRampToValueAtTime(4e-4,a+c+Math.max(h,d+.01)),f.gain.linearRampToValueAtTime(0,a+c+Math.max(h,d+.01)+.01),f.connect(t),f},l={r:c=>Math.random()*c,noise(c,h,u,d,f,g,v){let m=i.createBufferSource(),p=i.createBiquadFilter();m.buffer=s,m.loop=!0,p.type=d,p.Q.value=d==="bandpass"?1.1:.7,p.frequency.setValueAtTime(u*r,a+c),g&&p.frequency.exponentialRampToValueAtTime(g,a+c+h),m.connect(p).connect(o(c,h,f,v)),m.start(a+c,Math.random()),m.stop(a+c+h+.1)},tone(c,h,u,d,f,g,v){let m=i.createOscillator();m.type=g,m.frequency.setValueAtTime(u*r,a+c),m.frequency.exponentialRampToValueAtTime(d*r,a+c+h);let p=m;if(v){let _=i.createBiquadFilter();_.type="lowpass",_.frequency.value=v,p=m.connect(_)}p.connect(o(c,h,f)),m.start(a+c),m.stop(a+c+h+.1)},thud:(c,h)=>l.tone(c,.13,150,55,h*.55,"sine")};return l}var Nx=.1025,Zf=168.75556,oh=.26,vo=.08;function $f({dir:i="assets/",ver:t="1",voices:e=[]}={}){let n,s,r,a,o=!1,l=!1,c=null,h=0,u=0,d=!1,f=null,g=0,v={},m=()=>{if(!n){n=new(globalThis.AudioContext||globalThis.webkitAudioContext),a=n.createGain(),a.gain.value=o?0:1;let P=n.createDynamicsCompressor();P.threshold.value=-8,P.ratio.value=12,a.connect(P).connect(n.destination),s=n.createGain(),s.connect(a),r=n.createGain(),r.gain.value=0,r.connect(a),l&&b();for(let A of e)w(A,44100);w("cards",44100).then(A=>{if(!A)return;let R=A.getChannelData(0),T=0;for(;T<R.length&&Math.abs(R[T])<.012;)T++;g=Math.min(.06,Math.max(0,T/A.sampleRate-Nx)),f=A})}n.state!=="running"&&n.resume().catch(()=>{})},p=22050,_={},w=(P,A)=>_[P]||=fetch(`${i}${P}.mp3?v=${t}`).then(R=>{if(!R.ok)throw R.status;return R.arrayBuffer()}).then(R=>new Promise((T,y)=>new(globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext)(1,1,A).decodeAudioData(R,T,y))).catch(()=>(delete _[P],null)),b=async()=>{let P=await w("bar",p);if(!P||!l||c||!n)return;c=n.createBufferSource(),c.buffer=P,c.loop=!0,c.loopStart=.3,c.loopEnd=.3+Zf,c.connect(r);let A=r.gain;A.cancelScheduledValues(n.currentTime),A.setValueAtTime(0,n.currentTime),A.linearRampToValueAtTime(d?vo:oh,n.currentTime+2.5),c.start(0,.3+u),h=n.currentTime-u};return{wake:m,play(P,A=0){n?.state==="running"&&yo[P]&&yo[P](Hs(n,s,n.currentTime+A))},card(P,{at:A=0,pan:R=0,gain:T=1}={}){if(n?.state!=="running")return;let y=f,x=Dx[P];if(!y){A<.3&&yo[Ux[P]](Hs(n,s,n.currentTime+A));return}let C=Math.floor(Math.random()*x.length);x.length>1&&C===v[P]&&(C=(C+1)%x.length),v[P]=C;let[B,D,U]=x[C],Z=.95+Math.random()*.1,G=U/Z,tt=Math.max(0,G-A)*Z,H=n.currentTime+Math.max(0,A-G),Q=n.createBufferSource(),rt=n.createGain();if(Q.buffer=y,Q.playbackRate.value=Z,rt.gain.setValueAtTime(0,H),rt.gain.linearRampToValueAtTime(T*(.88+Math.random()*.24),H+.004),Q.connect(rt),R&&n.createStereoPanner){let gt=n.createStereoPanner();gt.pan.value=R,rt.connect(gt).connect(s)}else rt.connect(s);Q.start(H,g+B+tt,D-tt)},async say(P,A=0,R=1,T=0,y=0){if(n?.state!=="running")return;let x=await w(P,44100);if(!x)return;let C=n.createBufferSource(),B=n.createGain();if(C.buffer=x,B.gain.value=R,C.connect(B),n.createStereoPanner){let D=n.createStereoPanner();D.pan.value=A,B.connect(D).connect(s)}else B.connect(s);if(c){let D=r.gain,U=n.currentTime;D.setTargetAtTime(vo,U,.05),D.setTargetAtTime(d?vo:oh,U+(y||x.duration),.4)}return y?C.start(0,T,y):C.start(),y||x.duration},music(P){l=P,P?n&&b():c&&(u=(n.currentTime-h)%Zf,c.stop(),c=null)},duck(P){d=P,n&&c&&(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(P?vo:oh,n.currentTime,.25))},mute(P){o=P,n&&a.gain.setTargetAtTime(P?0:1,n.currentTime,.02)}}}var Fx=["K","Q","A"],Ox=(i,t)=>{for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i},xo=(i,t,e)=>{let n=i.order.length,s=i.order.indexOf(t);for(let r=1;r<=n;r++){let a=i.order[(s+r)%n];if(a!==t&&i.p[a].alive&&(!e||e(a)))return a}return null},Qi=i=>i.order.filter(t=>i.p[t].alive),Bx=i=>t=>i.p[t].hand.length>0;function Kf({mode:i="deck",players:t,rng:e=Math.random,onesWild:n=!1}){if(t.length<2||t.length>4||new Set(t).size!==t.length)throw Error("2 to 4 different players");let s={mode:i,onesWild:n,order:[...t],p:{},round:0,turn:null,last:null,table:null,phase:"show",winner:null,starter:t[Math.floor(e()*t.length)]};for(let r of t)s.p[r]={alive:!0,hand:[],shots:0,bullet:Math.floor(e()*6),bottles:2};return s}function _o(i,t=Math.random){if(i.phase!=="show")return null;if(i.round++,i.last=null,i.turn=i.starter,i.phase="turn",i.mode==="deck"){i.table=Fx[Math.floor(t()*3)];let e=Ox([..."KKKKKKQQQQQQAAAAAAJJ"],t);for(let n of i.order)i.p[n].hand=i.p[n].alive?e.splice(0,5):[]}else for(let e of i.order)i.p[e].hand=i.p[e].alive?Array.from({length:5},()=>1+Math.floor(t()*6)):[];return[{e:"deal",round:i.round,table:i.table,turn:i.turn}]}var lh=i=>i.phase==="turn"&&!!i.last&&(i.mode==="deck"?!Qi(i).some(t=>t!==i.turn&&i.p[t].hand.length):i.last.n>=Qi(i).length*5&&i.last.face===6),zx=(i,t,e)=>Number.isInteger(t)&&Number.isInteger(e)&&e>=1&&e<=6&&t>=1&&t<=Qi(i).length*5&&(!i.last||t>i.last.n||t===i.last.n&&e>i.last.face);function Jf(i,t,e){let n=i.last,s=[{e:"call",by:t,on:n.by,auto:!!e}],r;if(i.ace?.[n.by]&&kx(i),i.mode==="deck")r=n.cards.every(l=>l===i.table||l==="J"),s.push({e:"reveal",cards:[...n.cards],truth:r});else{let l={},c=0;for(let h of Qi(i))l[h]=[...i.p[h].hand],c+=l[h].filter(u=>u===n.face||i.onesWild&&u===1).length;r=c>=n.n,s.push({e:"reveal",hands:l,total:c,n:n.n,face:n.face,truth:r})}let a=r?t:n.by,o=i.p[a];if(i.mode==="deck"){let l=i.fate?.[a],c=l===2||l!==1&&o.shots>=o.bullet;o.shots=l===1?Math.min(5,o.shots+1):o.shots+1,o.alive=!c,s.push({e:"shot",who:a,shots:o.shots,dead:c})}else{let l=i.fate?.[a];o.bottles=l===2?0:l===1?Math.max(1,o.bottles-1):o.bottles-1,o.alive=o.bottles>0,s.push({e:"drink",who:a,bottles:o.bottles,dead:!o.alive})}return i.starter=o.alive?a:xo(i,a),Vx(i,s),s}var ch=(i,t)=>t===i.last.face||i.onesWild&&t===1,Qf=i=>Qi(i).reduce((t,e)=>t+i.p[e].hand.filter(n=>ch(i,n)).length,0);function kx(i){let t=i.last;if(i.mode==="deck"){t.cards=t.cards.map(s=>s===i.table||s==="J"?s:i.table);return}let e=i.p[t.by].hand,n=t.n-Qf(i);for(let s=0;s<e.length&&n>0;s++)ch(i,e[s])||(e[s]=t.face,n--)}function jf(i,t){let e=i.last,n=i.mode==="deck",s=e&&!n?Qf(i):0;return{mode:i.mode,table:i.table,ones:i.onesWild,ace:!!i.ace?.[t],last:e&&i.phase==="turn"?n?{by:e.by,cards:e.cards,truth:e.cards.every(r=>r===i.table||r==="J")}:{by:e.by,n:e.n,face:e.face,total:s,truth:s>=e.n}:null,p:i.order.map(r=>{let a=i.p[r];return{id:r,alive:a.alive,hand:a.hand,fate:i.fate?.[r]||0,left:n?Math.max(1,a.bullet-a.shots+1):a.bottles}})}}function td(i,t,e){if(!e||typeof e!="object")return!1;let n=i.p[t]?.hand,s=i.mode==="deck"?["K","Q","A","J"]:[1,2,3,4,5,6];if(e.k==="fate"&&Object.hasOwn(i.p,e.id)&&[0,1,2].includes(e.f)){(i.fate||={})[e.id]=e.f;let r=i.p[e.id];!e.f&&r.bullet<r.shots&&(r.bullet=5)}return e.k==="ace"&&((i.ace||={})[t]=!!e.on),i.phase!=="turn"||!n?.length?!1:e.k==="hand"&&Number.isInteger(e.i)&&e.i>=0&&e.i<n.length&&s.includes(e.c)?(n[e.i]=e.c,!0):e.k==="fix"&&(i.mode==="deck"||i.last)?(i.p[t].hand=n.map(r=>i.mode==="deck"?i.table:ch(i,r)?r:i.last.face),!0):!1}function Vx(i,t){i.turn=null;let e=Qi(i);e.length<2?(i.phase="end",i.winner=e[0]??null,t.push({e:"end",winner:i.winner})):i.phase="show"}function Gs(i,t,e){if(i.phase!=="turn"||i.turn!==t||!e||typeof e!="object")return null;if(e.t==="call")return i.last?Jf(i,t):null;if(lh(i))return null;let n=i.p[t];if(i.mode==="deck"&&e.t==="play"){let s=e.cards;if(!Array.isArray(s)||s.length<1||s.length>3||new Set(s).size!==s.length||!s.every(c=>Number.isInteger(c)&&c>=0&&c<n.hand.length))return null;let r=s.map(c=>n.hand[c]);n.hand=n.hand.filter((c,h)=>!s.includes(h)),i.last={by:t,cards:r,n:r.length};let a=[{e:"play",by:t,n:r.length,table:i.table,left:n.hand.length}],o=Qi(i).length===2,l=xo(i,t,Bx(i));return!l||o&&!n.hand.length?a.concat(Jf(i,xo(i,t),!0)):(i.turn=l,a.push({e:"turn",who:l}),a)}return i.mode==="dice"&&e.t==="bid"&&zx(i,e.n,e.face)?(i.last={by:t,n:e.n,face:e.face},i.turn=xo(i,t),[{e:"bid",by:t,n:e.n,face:e.face},{e:"turn",who:i.turn}]):null}function hh(i){if(i.phase!=="turn")return null;if(lh(i))return Gs(i,i.turn,{t:"call"});if(i.mode==="deck")return Gs(i,i.turn,{t:"play",cards:[0]});let t=i.last;return Gs(i,i.turn,t?t.face<6?{t:"bid",n:t.n,face:t.face+1}:{t:"bid",n:t.n+1,face:1}:{t:"bid",n:1,face:1})}function Mo(i,t){return{mode:i.mode,onesWild:i.onesWild,round:i.round,phase:i.phase,turn:i.turn,table:i.table,winner:i.winner,last:i.last&&{by:i.last.by,n:i.last.n,...i.mode==="dice"&&{face:i.last.face}},hand:i.p[t]?[...i.p[t].hand]:[],mustCall:i.turn===t&&lh(i),players:i.order.map(e=>({id:e,alive:i.p[e].alive,count:i.p[e].hand.length,shots:i.p[e].shots,bottles:i.p[e].bottles}))}}function ed(i,t=Math.random){if(i.mustCall)return{t:"call"};if(i.mode==="deck"){let o=i.hand.flatMap((c,h)=>c===i.table||c==="J"?[h]:[]),l=i.hand.flatMap((c,h)=>c===i.table||c==="J"?[]:[h]);return i.last&&t()<[0,.12,.3,.55][i.last.n]+o.length*.07?{t:"call"}:o.length&&t()<.7?{t:"play",cards:o.slice(0,1+Math.floor(t()*Math.min(3,o.length)))}:{t:"play",cards:(l.length?l:o).slice(0,t()<.75?1:2)}}let e=i.players.filter(o=>o.alive).length*5,n=o=>i.hand.filter(l=>l===o||i.onesWild&&l===1).length,s=o=>n(o)+(e-5)*(i.onesWild&&o!==1?1/3:1/6),r=i.last;if(r&&r.n>s(r.face)+.6+t()*1.4)return{t:"call"};let a=[];for(let o=1;o<=6;o++){let l=r?o>r.face?r.n:r.n+1:Math.max(1,Math.round(s(o))-1);l<=e&&a.push([s(o)-l+t()*.8,l,o])}return a.length?(a.sort((o,l)=>l[0]-o[0]),{t:"bid",n:a[0][1],face:a[0][2]}):{t:"call"}}var Ws=["falcon","camel","hyena","fennec"],dh=1,fh=["Rattle","Duke","Mirage","Sly","Copper","Velvet"],zr=i=>(Array.from(String(i??"").normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu,"").replace(/\s+/g," ").trim()).slice(0,12).join("")||"Player").trim();function id({code:i,me:t,name:e,ch:n,fit:s=0,solo:r=!1,send:a,save:o=()=>{},now:l=()=>Date.now(),rng:c=Math.random,speed:h=1,saved:u=null,check:d=async()=>!1}){let f=u||{code:i,me:t,solo:r,mode:"deck",ones:!1,seats:[],wait:[],s:null,seq:0,turnNo:0},g=null,v=null,m=null,p=0,_=new Set,w=!1,b=O=>f.seats.find(Y=>Y.id===O),P=()=>[...f.seats,...f.wait],A=()=>P().filter(O=>!O.bot&&O.on),R=O=>{let Y=f.seats.map(L=>L.ch);return Ws.includes(O)?O:Ws.find(L=>!Y.includes(L))||Ws[0]},T=()=>({code:f.code,host:f.me,mode:f.mode,ones:f.ones,solo:f.solo,playing:!!f.s,seats:f.seats.map(({id:O,name:Y,ch:L,fit:Et,bot:ut,on:xt})=>({id:O,name:Y,ch:L,fit:Et?1:0,bot:!!ut,on:xt})),wait:f.wait.map(({id:O,name:Y})=>({id:O,name:Y}))}),y=()=>o({...f,at:l()}),x=()=>Math.max(0,p-l())/h,C=O=>{for(let Y of A())a(Y.id,O(Y.id))},B=()=>{y(),C(O=>({t:"lobby",you:O,L:T()}))},D=O=>a(O,{t:"sync",you:O,L:T(),seq:f.seq,no:f.turnNo,v:f.s&&Mo(f.s,O),left:g?30*1e3:x(),busy:!!g}),U=(O,Y)=>{clearTimeout(v),v=setTimeout(O,Math.max(0,Y))},Z=new Set,G=new Map,tt=()=>{for(let O of Z)a(O,{t:"x",d:f.s&&f.s.phase!=="end"?{...jf(f.s,O),edit:!g&&f.s.phase==="turn"}:null})};function H(O,Y){if(Y.q){if(Z.has(O))return tt();let Et=Array.from({length:4},()=>Math.random().toString(36).slice(2)).join("");return G.set(O,Et),a(O,{t:"x",n:Et})}if(Y.s&&G.has(O)){let Et=G.get(O);G.delete(O),d(`${f.code}|${O}|${Et}`,Y.s).then(ut=>{ut&&!w&&(Z.add(O),tt())});return}if(!Z.has(O)||!Y.c||!f.s||g&&!["fate","ace"].includes(Y.c.k))return;let L=td(f.s,O,Y.c);y(),L&&D(O),tt()}function Q(O){clearTimeout(m);let L=l();g=O.map(Et=>({e:Et,end:L+=Fr(Et,f.s.mode)*1e3*h})),_.clear(),f.seq++,f.s.phase==="turn"&&f.turnNo++,y(),C(Et=>({t:"ev",seq:f.seq,no:f.turnNo,ev:O,v:Mo(f.s,Et),names:void 0})),rt(),tt()}let rt=()=>U(gt,g[g.length-1].end-l());function gt(){if(w)return;g=null,_.clear();let O=f.s;if(O){if(O.phase==="show")return Q(_o(O,c));if(O.phase==="end")return J();Nt(30)}}function Nt(O){p=l()+O*1e3*h,C(()=>({t:"clock",no:f.turnNo,left:O*1e3})),tt(),U(()=>{let Y=hh(f.s);Y&&Q(Y)},O*1e3*h+400),Gt()}function Gt(){clearTimeout(m);let O=f.s;if(g||O?.phase!=="turn")return;let Y=b(O.turn),L=f.turnNo;if(!Y.bot&&Y.on)return;let Et=Y.bot?1500+c()*2300:Y.gone?2500:Math.max(1500,20*1e3-(l()-Y.off));m=setTimeout(()=>{if(w||f.turnNo!==L||g||!Y.bot&&Y.on)return;let ut=Gs(O,Y.id,ed(Mo(O,Y.id),c))||hh(O);ut&&Q(ut)},Et*h)}function J(){f.s=null,tt(),p=0;for(let O of f.wait){if(f.seats.length>=4){let Y=f.seats.findLastIndex(L=>L.bot);if(Y<0)break;f.seats.splice(Y,1)}f.seats.push({...O,ch:R(O.ch)}),O.in=1}f.wait=f.wait.filter(O=>!O.in),f.seats=f.seats.filter(O=>O.bot||O.on||O.id===f.me),B()}function it(){f.s||f.seats.length<2||(f.s=Kf({mode:f.mode,players:f.seats.map(O=>O.id),rng:c,onesWild:f.ones}),B(),Q(_o(f.s,c)))}function vt(O,Y){if(Y.v!==dh)return"Refresh to update";let L=P().find(Et=>Et.id===O);if(L)L.on=!0,L.gone=0,Y.name&&!f.s&&(L.name=zr(Y.name)),clearTimeout(L.id&&lt.get(O));else if(L={id:O,name:zr(Y.name),ch:Y.ch,fit:Y.fit?1:0,on:!0},f.s){if(f.seats.filter(Et=>!Et.bot).length+f.wait.length>=4)return"This table is full";f.wait.push(L)}else{if(f.seats.length>=4){let Et=f.seats.findLastIndex(ut=>ut.bot);if(Et<0)return"This table is full";f.seats.splice(Et,1)}L.ch=R(L.ch),f.seats.push(L)}}let lt=new Map;function wt(O,Y){let L=P().find(Et=>Et.id===O);if(!(!L||!L.on&&!Y)){if(L.on=!1,L.off=l(),L.gone=Y?1:0,f.wait=f.wait.filter(Et=>Et.id!==O),f.s)Gt();else{let Et=()=>{!L.on&&!f.s&&(f.seats=f.seats.filter(ut=>ut!==L),B())};Y?Et():lt.set(O,setTimeout(Et,20*1e3*h))}B(),Pt()}}function Pt(){if(!g)return;let O=l(),Y=g.findIndex(xt=>xt.end>O+150);if(Y<0)return;let L=A().filter(xt=>_.has(xt.id+":"+Y)).length,Et=A().length;if(!L||L<Et){L&&C(()=>({t:"votes",seq:f.seq,k:Y,h:L,n:Et}));return}let ut=g[Y].end-O-250;if(ut>0)for(let xt=Y;xt<g.length;xt++)g[xt].end-=ut;C(()=>({t:"ff",seq:f.seq,k:Y})),rt()}function Wt(O,Y){if(w||!Y||typeof Y!="object")return;let L=P().find(ut=>ut.id===O),Et=O===f.me;if(L){if(Y.t==="hi"){D(O),B();return}if(Y.t==="sync")return D(O);if(Y.t==="x")return H(O,Y);if(Y.t==="act"){if(g||!f.s||Y.no!==f.turnNo)return;let ut=Gs(f.s,O,Y.a);ut?Q(ut):D(O);return}if(Y.t==="skip"){g&&Y.seq===f.seq&&Number.isInteger(Y.k)&&(_.add(O+":"+Y.k),Pt());return}if(!f.s&&(Y.t==="ch"&&b(O)&&Ws.includes(Y.ch)&&(L.ch=Y.ch,B()),Y.t==="fit"&&b(O)&&(L.fit=Y.fit?1:0,B()),!!Et)){if(Y.t==="mode"&&["deck","dice"].includes(Y.mode)&&(f.mode=Y.mode,B()),Y.t==="ones"&&(f.ones=!!Y.on,B()),Y.t==="bot"&&f.seats.length<4){let ut=f.seats.map(xt=>xt.name);f.seats.push({id:"b-"+Math.floor(c()*1e9).toString(36),name:fh.filter(xt=>!ut.includes(xt))[Math.floor(c()*(fh.length-ut.filter(xt=>fh.includes(xt)).length))],ch:R(),bot:!0,on:!0}),B()}if(Y.t==="kick"&&Y.id!==f.me){let ut=b(Y.id);ut&&(f.seats=f.seats.filter(xt=>xt!==ut),ut.bot||a(ut.id,{t:"no",m:"The host removed you"}),B())}Y.t==="start"&&it()}}}function ee(){for(let L of P())!L.bot&&L.id!==f.me&&(L.on=!1,L.off=l());let O=b(f.me);O&&(O.on=!0);let Y=f.s;if(!Y)return f.seats=f.seats.filter(L=>L.bot||L.on),B();if(f.seq++,Y.phase==="end")return J();if(D(f.me),Y.phase==="show")return Q(_o(Y,c));f.turnNo++,D(f.me),Nt(30)}return u||f.seats.push({id:t,name:zr(e),ch:R(n),fit:s?1:0,on:!0}),{hi:vt,drop:wt,msg:Wt,sync:D,resume:ee,pushLobby:B,back:J,start:it,get R(){return f},away:O=>C(()=>({t:"away",on:O})),stop(){w=!0,clearTimeout(v),clearTimeout(m);for(let O of lt.values())clearTimeout(O)}}}var rd=new URLSearchParams(location.search),bo=["localhost","127.0.0.1"].includes(location.hostname)?rd.get("ps"):null,ad="bluff-ksa-",od=()=>{if(!bo)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[i,t]=bo.split(":");return{host:i,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},sd=null,ld=()=>sd||=new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src="vendor/peerjs.min.js?v=1",e.onload=i,e.onerror=()=>{sd=null,t()},document.head.append(e)}),ph=i=>location.origin+location.pathname+"?r="+i+(bo?"&ps="+bo:""),fi=(rd.get("r")||"").replace(/\D/g,"").slice(0,5),mh=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function cd({room:i,onHi:t,onMsg:e,onDrop:n,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||ld().then(()=>{o||(a=new window.Peer(ad+i,od()),a.on("open",()=>s("")),a.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let d=()=>{let f=r.get(u);r.delete(u),f?.id&&![...r.values()].some(g=>g.id===f.id)&&n(f.id)};u.on("data",f=>{let g=r.get(u);if(!(!g||!f||typeof f!="object")&&(g.at=Date.now(),f.t!=="p"))if(f.t==="hi"){let v=String(f.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(v))return;let m=mh(v);f.id=m;let p=t(m,f);if(p){u.send({t:"no",m:p});return}for(let[_,w]of[...r])_!==u&&w.id===m&&r.delete(_);g.id=m,e(m,f)}else if(f.t==="bye"){let v=g.id;g.id=null,v&&n(v,1)}else g.id&&e(g.id,f)}),u.on("close",d),u.on("error",d)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",u=>{if(u.type==="unavailable-id"){s("Setting up the table…");try{a.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("Weak connection, trying again…")}))}).catch(()=>{s("Weak connection, trying again…"),setTimeout(l,3e3)})};l();let c=(u,d)=>{try{u.open&&u.send(d)}catch{}},h=setInterval(()=>{for(let[u,d]of[...r])if(Date.now()-d.at>15e3){r.delete(u);try{u.close()}catch{}d.id&&![...r.values()].some(f=>f.id===d.id)&&n(d.id)}else c(u,{t:"p"})},4e3);return{to:(u,d)=>{for(let[f,g]of r)g.id===u&&c(f,d)},all:(u,d)=>{for(let[f,g]of r)g.id&&g.id!==d&&c(f,u)},close(){for(let u of r.keys())c(u,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function hd({room:i,hello:t,onMsg:e,onNet:n,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,u=(p=2500)=>{if(!c){if(l){if(p)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let _=a;a=null;try{_&&_.close()}catch{}if(h||!p)try{r&&r.destroy()}catch{}g()},p)}},d=()=>{h++,o=Date.now(),n(h>1?"Found the table but could not reach it. Try the same Wi-Fi as the host. Still trying…":"Slow connection, trying again…"),u()},f=p=>{if(!c){c=!0,clearInterval(v);try{r.destroy()}catch{}s(p)}},g=()=>{c||ld().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(od()),r.on("error",_=>{n(_.type==="peer-unavailable"?"Table not found yet. Check the code. Still trying…":"Weak connection, trying again…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let p=()=>{let _=r.connect(ad+i,{reliable:!0,serialization:"json"});if(!_)return u();a=_,o=Date.now(),_.on("open",()=>{_.was=1,h=0,o=Date.now(),n(""),_.send({t:"hi",...t()})}),_.on("data",w=>{if(o=Date.now(),!(!w||w.t==="p")){if(w.t==="no")return f(w.m);if(w.t==="end")return f("The host closed this table.");e(w)}}),_.on("close",()=>{a===_&&!c&&!l&&(_.was&&n("Host is away…"),u())}),_.on("error",()=>{a===_&&!c&&!l&&!_.was&&d()})};r.open?p():r.once("open",p)}).catch(()=>{n("Weak connection, trying again…"),u()})},v=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return d();o&&Date.now()-o>14e3&&(o=Date.now(),n("Host is away…"),u())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&u(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),n("Joining the table…"),g(),{send:p=>{try{if(a?.open)return a.send(p),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>f(""),200)}}}var ud="BK7PjLM7wA5VCB7kD3G9yUbMVOjPmBdQTlCFz4qgQi8s7b0rbOJG9h6LcDlT2ttdE8HKiVvAEvRPmEuaiVJk4cE=",fd="mmgm0LQvYz3Cdt4SeydOnw==",dd="3i6FFVCvjfNhiOMz",pd="hfrvjvCPaJ9fEg3eny0/GEgWlDgeULIdcns1YhIrROw2V8cdLuqQ23XdUtq5mar3cmbEvYDtUCNqp44o6a0bBqcrymn6QbRe/JGWzC5QN+scqIoE4qPyl4/8LqhxXXNspjjiq1nmP5yGSfUnBoTzYUq2A79SV2tOBYEHD0Nbk5YCSNKTELeAAB1ie+UkeLvzSU1dR/MYEMVh0g==";var ji=()=>crypto.subtle,qs=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),gh=i=>new TextEncoder().encode(i),md={name:"ECDSA",namedCurve:"P-256"},gd={name:"ECDSA",hash:"SHA-256"},vd=async(i,t)=>{try{return typeof t=="string"&&t.length<120&&await ji().verify(gd,await ji().importKey("raw",qs(ud),md,!1,["verify"]),qs(t),gh(i))}catch{return!1}};async function Gx(i){try{let t=await ji().importKey("raw",gh(i.toUpperCase().replace(/[^A-Z0-9]/g,"")),"PBKDF2",!1,["deriveKey"]),e=await ji().deriveKey({name:"PBKDF2",hash:"SHA-256",salt:qs(fd),iterations:4e6},t,{name:"AES-GCM",length:256},!1,["decrypt"]);return btoa(String.fromCharCode(...new Uint8Array(await ji().decrypt({name:"AES-GCM",iv:qs(dd)},e,qs(pd)))))}catch{return null}}var Wx=async(i,t)=>btoa(String.fromCharCode(...new Uint8Array(await ji().sign(gd,await ji().importKey("pkcs8",qs(i),md,!1,["sign"]),gh(t))))),qx=`#ow{position:fixed;z-index:6;display:grid;grid-template-columns:minmax(0,1fr);gap:5px;box-sizing:border-box;width:330px;max-height:calc(100dvh - 76px);overflow:auto;padding:8px;border-radius:8px;background:#0d0706e6;color:#f3e6cd;font-size:15px;right:calc(8px + var(--sr));top:calc(60px + var(--st));touch-action:pan-y}#ow[hidden],#owB[hidden]{display:none}
#ow .r{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:center;padding:5px 0;border-top:1px solid #ffffff1c}#ow .r:first-child{border:0}#ow .out{opacity:.4}#ow b{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#ow .h{display:flex;gap:4px}
#ow .c{display:grid;place-items:center;min-width:27px;height:32px;border-radius:4px;background:#efe2c8;color:#6b2018;font-weight:700;font-size:17px;padding:0}#ow .c.ok{background:#8fdc9a;color:#0d3216}#ow button.c{min-width:40px;height:44px;box-shadow:0 2px 0 #f0b23c}#ow .f{grid-row:1/3;grid-column:2;min-width:84px;min-height:46px;border-radius:6px;background:#3a221b;font-weight:700;font-size:15px;line-height:1.1}#ow .f small{display:block;font-size:12px;font-weight:400;opacity:.8}#ow .f[data-f="1"]{background:#245c35}#ow .f[data-f="2"]{background:#8e2119}
#ow .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}#ow .g button{min-height:44px;border-radius:6px;background:#3a221b;font-weight:700;font-size:14px}#ow .g button[aria-pressed=true]{background:#245c35}#ow .l{margin:0;padding:6px 8px;border-radius:6px;background:#ffffff14;font-weight:700}#ow .l.t{background:#245c35}#ow .l.n{background:#8e2119}
#owB{position:absolute;right:calc(104px + var(--sr));top:calc(6px + var(--st));opacity:.75;filter:drop-shadow(0 1px 2px #000)}#owB svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
@media (min-aspect-ratio:95/100){.my.dice #owB{right:calc(4px + var(--sr))}#ow{right:auto;left:calc(6px + var(--sl));top:calc(6px + var(--st));width:336px;max-height:calc(100dvh - 88px);gap:3px;padding:6px}#ow button.c{min-width:33px}#ow .h{gap:3px}#ow .r{gap:2px 5px;grid-template-columns:54px minmax(0,1fr) auto;padding:1px 0}#ow .f{grid-row:1;grid-column:3;min-height:44px;min-width:76px}#ow .l{padding:3px 8px}#ow b{font-size:14px}}
#owI{display:grid;gap:8px;margin:10px 0}#owI input{text-transform:uppercase;font:700 20px inherit;font-size:20px;min-height:48px;padding:0 12px;border-radius:6px;box-sizing:border-box;width:100%}`;function yd({el:i,G:t,me:e,nm:n,key:s,send:r,busy:a}){document.head.append(i("style","",qx));let o=i("button","ic"),l=i("div");o.id="owB",l.id="ow",o.type="button",o.hidden=l.hidden=!0,o.setAttribute("aria-label","Panel"),o.innerHTML='<svg viewBox="0 0 24 24"><path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/></svg>',document.querySelector("#game").append(o,l);let c=null,h=!1,u=(g,v,m)=>{let p=i("button",g,v);return p.type="button",p.onclick=m,p},d=g=>r({t:"x",c:g});o.onclick=()=>{h=!h,f()};function f(){if(o.hidden=!c,l.hidden=!c||!h,l.hidden)return;let g=c.mode==="deck",v=P=>g?P===c.table||P==="J":c.last&&(P===c.last.face||c.ones&&P===1),m=(P,A)=>{let R=A?u("c",P,A):i("span","c",P);return v(P)&&R.classList.add("ok"),R},p=l.scrollTop,_=[];if(c.last){let P=i("p","l "+(c.last.truth?"t":"n"),`${c.last.by===e?"You":n(c.last.by)}: ${g?c.last.cards.join(" "):c.last.n+" x "+c.last.face+" (real "+c.last.total+")"} ${c.last.truth?"TRUTH":"LIE"}`);_.push(P)}for(let P of[...c.p].sort((A,R)=>(R.id===e)-(A.id===e))){let A=i("div","r"+(P.alive?"":" out")),R=i("div","h"),T=P.id===e&&c.edit&&!a(),y=g?["K","Q","A","J"]:[1,2,3,4,5,6];if(P.hand.forEach((x,C)=>R.append(m(x,T?()=>d({k:"hand",i:C,c:y[(y.indexOf(x)+1)%y.length]}):null))),A.append(i("b","",P.id===e?"You":n(P.id)),R),P.alive){let x=u("f",["NORMAL","SAFE","DIES"][P.fate],()=>d({k:"fate",id:P.id,f:(P.fate+1)%3}));x.dataset.f=P.fate,x.append(i("small","",P.fate===1?"cannot die":P.fate===2||P.left===1?"next one kills":(g?"bullet in ":"bottles ")+P.left)),A.append(x)}_.push(A)}let w=i("div","g"),b=u("","NEVER CAUGHT",()=>d({k:"ace",on:!c.ace}));b.setAttribute("aria-pressed",!!c.ace),w.append(b),c.edit&&!a()&&(g||c.last)&&w.append(u("","FIX MY "+(g?"CARDS":"DICE"),()=>d({k:"fix"}))),_.push(w),l.replaceChildren(..._),l.scrollTop=p}return{draw:f,reset(){c=null,f()},async take(g){if(g.n){let v=s();v&&t.L&&r({t:"x",s:await Wx(v,`${t.L.code}|${e}|${g.n}`).catch(()=>"")})}else g.d!==void 0&&s()&&(c=g.d,f())}}}function xd({el:i,key:t,set:e,done:n,toast:s}){let r=document.querySelector("#set"),a=document.querySelector("#setT"),o=0,l=0,c=0;a.style.touchAction="manipulation";let h=()=>{if(document.querySelector("#owI"))return;r.open||r.showModal();let u=i("form"),d=i("input"),f=i("button","btn sm",t()?"TURN OFF ON THIS PHONE":"OK"),g=!1;u.id="owI",d.autocomplete="off",d.placeholder="CODE",d.setAttribute("aria-label","Code"),d.autocapitalize="characters",d.spellcheck=!1,d.maxLength=20,t()||u.append(d),u.append(f),a.after(u),t()||d.focus();let v=async()=>{if(g)return;if(t()){e(null),n(),f.textContent="IT IS OFF",g=!0;return}if(!d.value.trim())return;g=!0,f.textContent="CHECKING…",await new Promise(p=>setTimeout(p,60));let m=await Gx(d.value);m?(e(m),n(),f.textContent="IT IS ON",setTimeout(()=>{r.close(),s("On")},900)):(g=!1,f.textContent="WRONG CODE, TRY AGAIN")};u.onsubmit=m=>{m.preventDefault(),v()},d.oninput=()=>{g||(f.textContent="OK")},d.onblur=()=>setTimeout(()=>{u.isConnected&&r.open&&f.textContent==="OK"&&v()},450)};document.addEventListener("pointerdown",u=>{let d=u.target;if(!(d===a||d===r||d.closest?.("[data-do=set]"))){o=0,clearTimeout(c);return}let f=performance.now();o=f-l<1600?o+1:1,l=f,clearTimeout(c),o>=5&&(c=setTimeout(()=>{o=0,h()},550))},!0),r.addEventListener("close",()=>document.querySelector("#owI")?.remove())}var K=i=>document.querySelector(i),Hr=["localhost","127.0.0.1"].includes(location.hostname),di=new URLSearchParams(location.search),Ae={get:(i,t)=>{try{return JSON.parse(localStorage.getItem("bluff-"+i))??t}catch{return t}},set:(i,t)=>{try{t===null?localStorage.removeItem("bluff-"+i):localStorage.setItem("bluff-"+i,JSON.stringify(t))}catch{}}},Zx=()=>"p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),i=>(i%36).toString(36)).join(""),Ro=Ae.get("id");/^p-[a-z0-9]{10,24}$/.test(Ro||"")||Ae.set("id",Ro=Zx());var jt=mh(Ro),Di={sound:!0,music:!0,buzz:!0,...Ae.get("opt",{})},an=$f({ver:th,voices:["falcon","camel","hyena","fennec"].flatMap(i=>["liar-"+i,"claim-"+i])}),So=i=>{if(Di.buzz)try{navigator.vibrate?.(i)}catch{}},ge=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},F={L:null,v:null,seq:-1,no:-1,clock:null,q:[],run:!1,tableOf:null,ch:Ae.get("ch",Ws[Math.floor(Math.random()*4)]),fit:Ae.get("fit",0)?1:0,bid:{n:1,f:2},hov:-1},Mh=()=>Ae.get("k2",null),Do=yd({el:ge,G:F,me:jt,nm:i=>Ys(i),key:Mh,send:i=>{he?he.msg(jt,i):Je?.send?.(i)},busy:()=>F.run}),Pd=()=>{Mh()&&(he||Je)&&(he?he.msg(jt,{t:"x",q:1}):Je.send?.({t:"x",q:1}))},he=null,Je=null,ht=null,Oe="load",kr=null,Ys=i=>{let t=[...F.L?.seats||[],...F.L?.wait||[]].find(e=>e.id===i);return t?t.name:""},Vr=i=>i===jt?"You":Ys(i);function pi(i){Oe=i,$s(F.net||""),document.body.dataset.s=i;for(let t of document.querySelectorAll(".scr")){let e=t.id===i;t.hidden=!e}}var Ld=null;function Io(i){let t=K("#"+i);Ld=document.activeElement,t.showModal?t.showModal():t.setAttribute("open","")}var To=()=>{for(let i of document.querySelectorAll("dialog[open]"))i.close();Ld?.focus?.({preventScroll:!0})},_d;function es(i,t=2600){let e=K("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(_d),_d=setTimeout(()=>e.classList.remove("on"),t)}var $s=i=>{F.net=i,he&&Oe==="game"&&!(F.L?.seats||[]).some(e=>!e.bot&&e.id!==jt)&&(i=""),Oe==="waitS"&&(i="");let t=K("#net");t.textContent=i,t.hidden=!i};async function bh(){try{!kr&&navigator.wakeLock&&(kr=await navigator.wakeLock.request("screen"),kr.addEventListener("release",()=>kr=null))}catch{}}function vh({solo:i=!1,saved:t=null,name:e}){Zs(!0);let n=t?.code||String(1e4+crypto.getRandomValues(new Uint32Array(1))[0]%9e4),s=(r,a)=>{a=JSON.parse(JSON.stringify(a)),r===jt?queueMicrotask(()=>wh(a)):Je?.to(r,a)};if(he=id({code:n,me:jt,name:e,ch:F.ch,fit:F.fit,solo:i,saved:t,save:r=>Ae.set("host",r),send:s,speed:Hr&&+di.get("speed")||1,check:vd}),i||(Je=cd({room:n,onHi:(r,a)=>he?.hi(r,a),onMsg:(r,a)=>{he?.msg(r,a)},onDrop:(r,a)=>he?.drop(r,a),onNet:$s})),t)he.resume();else{if(i)for(let r=0;r<3;r++)he.msg(jt,{t:"bot"});he.pushLobby()}bh()}function Dd(i,t){Zs(!0),F.code=i,Ae.set("join",{code:i,at:F.jAt=Date.now()});let e=!0;K("#wait").hidden=!1,K("#waitT").textContent="JOINING TABLE "+i,pi("waitS"),Je=hd({room:i,hello:()=>({id:Ro,name:t,ch:F.ch,fit:F.fit,v:dh}),onMsg:n=>{e=!1,wh(n)},onNet:n=>{$s(n),e&&(K("#waitM").textContent=n||"Waiting for the host…")},onEnd:n=>{Je=null,Ae.set("join",null),$s(""),Ud(),n&&(/update/i.test(n)&&(K("#upd").hidden=!1),es(n,5e3))}}),bh()}var qn=i=>{he?he.msg(jt,i):Je&&!Je.send?.(i)&&es("Not connected, one moment…")};function Zs(i){he&&(he.stop(),Ae.set("host",null)),he=null;let t=Je;Je=null;try{t?.close()}catch{}Xs=null,F.L=F.v=F.clock=null,F.seq=F.no=-1,F.q=[],F.run=!1,F.tableOf=null,Do.reset(),F.knock=0,$s("");try{kr?.release()}catch{}i||(Ae.set("join",null),Ud())}function Ud(){pi("menu"),ht.menu(),on(),di.get("r")&&history.replaceState(null,"",location.pathname+(di.get("ps")?"?ps="+di.get("ps"):"")),di.delete("r")}var Xs=null,wh=i=>{if(Xs){Xs.push(i);return}let t=i.t!=="lobby"&&(i.L||F.L)&&ht.ready?ht.wear(i.L||F.L):null;if(!t)return Md(i);Xs=[i];let e=()=>{let s=Xs;s&&(Xs=null,clearTimeout(n),s.forEach(Md))},n=setTimeout(e,5e3);t.then(e)};function Md(i){switch(i.L&&(F.L=i.L),Je&&F.code&&Date.now()-(F.jAt||0)>2e4&&Ae.set("join",{code:F.code,at:F.jAt=Date.now()}),Hr&&(window.netlog||=[]).push(i),(i.t==="sync"||i.t==="lobby"&&!F.knock)&&(F.knock=1,setTimeout(Pd,60)),i.t){case"x":Do.take(i);break;case"lobby":F.L.playing?Oe!=="game"?(pi("game"),F.v&&Ao()):(ht.names(F.L),Ui()):(F.run=!1,F.v&&(F.v=null,F.q=[],F.clock=null,F.seq=-1),xh());break;case"sync":if(F.seq=i.seq,F.no=i.no,!i.v){F.v=null,F.run=!1,F.q=[],xh();break}F.v=i.v,F.q=[],F.clock=i.busy||i.v.phase!=="turn"?null:{no:i.no,end:performance.now()+i.left},pi("game"),Ao();break;case"ev":if(F.seq>=0&&i.seq!==F.seq+1&&F.v){F.seq=i.seq,F.no=i.no,F.v=i.v,F.q=[],Ao();break}F.seq=i.seq,F.clock=null,F.q.push(i),$x();break;case"clock":F.clock={no:i.no,end:performance.now()+i.left},on();break;case"ff":i.seq===F.seq&&ht.skip(i.k);break;case"votes":K("#skip span").textContent=`SKIP ${i.h}/${i.n}`;break;case"away":$s(i.on?"Host is away…":"");break;case"no":{let t=Je;Je=null;try{t?.close()}catch{}Zs(),es(i.m,5e3)}}}function Ao(){F.run=!1,ht.snap(F.v,F.L,jt),Po(F.v.last?{by:F.v.last.by,n:F.v.last.n,face:F.v.last.face}:null),Nd.table(F.v.table),K("#win").hidden=F.v.phase!=="end",Ui(),Fd(),on()}async function $x(){if(F.run){F.q.length&&(ht.rate=Math.max(ht.rate,5));return}for(F.run=!0;F.q.length;){if(F.q.length>2||document.hidden){let r=F.q[F.q.length-1];F.q=[],F.v=r.v,F.no=r.no,Ao(),F.run=!1;return}let i=F.q.shift(),t=ht.epoch;F.no=i.no,(i.ev[0].e==="deal"&&i.ev[0].round===1||!F.v||Oe!=="game")&&(ht.cut(),ht.leaveLobby(),ht.eases=[],pi("game"),K("#win").hidden=!0,ht.game(i.v,F.L,jt),F.shown=null,Ui(i.v));let n=ht.epoch;i.ev[0].e==="deal"&&Po(null),F.v0=F.v,F.v=i.v,on();let s=await ht.run(i.ev,i.v,F.L);if(ht.epoch!==n)return;Ui(),Fd()}F.run=!1,on(),Do.draw()}var bd=0,wd=[40,40],Sd=()=>{let i=performance.now();if(i-bd>500){bd=i;let t=K("#tab").getBoundingClientRect(),e=K("#gear").getBoundingClientRect(),n=K("#owB").getBoundingClientRect(),s=Math.min(e.width?e.left:innerWidth,n.width?n.left:innerWidth);wd=[(t.width?t.right:20)+52,s<innerWidth?innerWidth-s+48:60]}return wd},Nd={labels(i){let t=K("#labels");for(let s of t.children)s.dataset.ok=0;let e=innerWidth,n=Oe==="lobby";for(let s of i){let r=ts[s.id];if(!r)continue;let a="-50%";if(!n){let o=e>innerHeight;if(o&&s.mid)s.x+=46,s.y=Math.max(74,s.y+44),a="0";else{let l=o?Sd()[0]:40,c=o?Sd()[1]:40;s.x=Math.max(l,Math.min(e-c,s.x)),s.y=Math.max(o?52:s.mid?K("#tab").hidden?142:176:s.x<e/2?150:172,s.y)}}r.dataset.ok=s.ok?1:0,r.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(${a},${Oe==="lobby"?"0":"-100%"})`}},table(i){F.tableOf=i,on()},deck(i){K("#deckis").hidden=!i,document.body.classList.toggle("dk",i)},claim(i,t,e){let n=K("#say");n.replaceChildren(ge("b","",Vr(i)),ge("i","",i===jt?"CLAIM":"CLAIMS"),ge("strong","",`${t} x ${t>1?ah[e]:Pi[e]}`)),wo(n,"fly"),setTimeout(()=>Po({by:i,n:t}),900)},bid(i,t,e){let n=K("#say"),s=ge("strong","dice",t+" x ");s.insertAdjacentHTML("beforeend",Nr(e)),n.replaceChildren(ge("b","",i===jt?"Your bid":Ys(i)+"’s bid"),s),wo(n,"fly"),setTimeout(()=>Po({by:i,n:t,face:e}),900)},liar(i,t,e){let n=K("#say");n.replaceChildren(ge("b","",e?"Last cards, automatic call":`${Vr(i)} ${i===jt?"call":"calls"} ${t===jt?"you":Ys(t)}`),ge("strong","liar","LIAR!")),n.style.setProperty("--sx",Math.sin(ht.seats[i]?.a||0)<-.5?"10%":"0%"),wo(n,"slam"),So([40,40,90])},verdict(i){let t=K("#verdict");if(i===null){t.hidden=!0;return}t.hidden=!1,t.textContent=i?"TRUTH":"LIE!",t.className=i?"ok":"no"},trigger(i,t){let e=K("#say");e.replaceChildren(ge("b","",t?`${Vr(i)} ${i===jt?"drink":"drinks"}`:`${Vr(i)} ${i===jt?"pull":"pulls"} the trigger`)),wo(e,"low"),document.body.classList.toggle("danger",!0),setTimeout(()=>document.body.classList.remove("danger"),3600)},shots(i,t){(F.shown||={})[i]=t,Ui(),on()},bottles(i,t){(F.shownB||={})[i]=t,Ui()},poison(){So([80,60,160])},bang(i){if(So([160]),!i)return;let t=K("#flash");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},dead(i){Ui(),i===jt&&es("You are out. Watch the rest from here.",3200)},win(i){K("#winN").textContent=Ys(i),K("#winW").textContent=i===jt?"You are the last one standing":"Last one standing",K("#win").hidden=!1,K("#winI").textContent="",F.winAt=performance.now()+(10-.4)*1e3,on()}},wo=(i,t)=>{i.className="",i.offsetWidth,i.className=t},ts={};function Ui(i=F.v){let t=K("#labels"),e=Oe==="lobby",n=F.L;if(!n){t.replaceChildren(),ts={};return}let s=n.seats.map(r=>r.id);for(let r in ts)s.includes(r)||(ts[r].remove(),delete ts[r]);for(let r of n.seats){let a=ts[r.id];a||(a=ts[r.id]=ge("div","lab"),t.append(a));let o=i?.players.find(c=>c.id===r.id),l=ge("span","nm",r.name);if(a.replaceChildren(l),a.classList.toggle("off",!r.on&&!r.bot),a.classList.toggle("turn",!e&&i?.turn===r.id&&i.phase==="turn"),!r.on&&!r.bot&&l.append(ge("small",""," away")),e){if(a.classList.remove("dead"),r.id===n.host?l.prepend(ge("small","crown","HOST ")):r.bot&&l.append(ge("small",""," bot")),he&&r.id!==jt){let c=ge("button","kick","×");c.setAttribute("aria-label","Remove "+r.name),c.onclick=()=>qn({t:"kick",id:r.id}),a.prepend(c)}}else if(o){a.classList.toggle("dead",!o.alive&&!F.run||ht.seats[r.id]?.alive===!1);let c=ge("span","rv");if(i.mode==="deck"){let h=F.shown?.[r.id]??(F.run&&F.v0?F.v0.players.find(u=>u.id===r.id)?.shots??o.shots:o.shots);c.innerHTML=Sh(h,20),c.append(`(${h}|6)`)}else{let h=F.shownB?.[r.id]??(F.run&&F.v0?F.v0.players.find(u=>u.id===r.id)?.bottles??o.bottles:o.bottles);c.innerHTML=Jx.repeat(h)}a.append(c)}}F.run||(F.shown=F.shownB=null)}var Sh=(i,t)=>`<svg viewBox="-50 -50 100 100" width="${t}" height="${t}" aria-hidden="true"><circle r="46" fill="#e9dcc0"/><circle r="6" fill="#2a1a14"/>${[0,1,2,3,4,5].map(e=>{let n=e*Math.PI/3-Math.PI/2;return`<circle cx="${(Math.cos(n)*28).toFixed(1)}" cy="${(Math.sin(n)*28).toFixed(1)}" r="11.5" fill="${e<i?"#c8382a":"#2a1a14"}"/>`}).join("")}</svg>`,Jx='<svg viewBox="0 0 20 34" width="12" height="20" aria-hidden="true"><path d="M7 1h6v8c5 3 6 5 6 9v13c0 2-1 3-3 3H4c-2 0-3-1-3-3V18c0-4 1-6 6-9z" fill="#c9a62e"/><path d="M1 19h18v9H1z" fill="#2a1a14"/></svg>';function Po(i){F.claim=i,on()}var Nn=()=>F.v?.phase==="turn"&&F.v.turn===jt&&!F.run&&F.clock?.no===F.no&&Oe==="game",Kx={},Qx=i=>Kx[i]||=Hf(i);function on(){if(Oe!=="game"||!F.v){document.body.classList.remove("my");return}let i=F.v,t=Nn(),e=i.mode==="deck",n=F.tableOf,s=i.players.find(l=>l.id===jt)?.alive;document.body.classList.toggle("my",t),document.body.classList.toggle("dice",!e);let r=K("#tab");r.hidden=K("#win").hidden===!1||(e?!n:!F.claim),e&&n?(K("#tabN").textContent=Pi[n]+"’S",K("#tabN").style.color={K:"#ff5b45",Q:"#ff5fd0",A:"#ffc23d"}[n],K("#tabT").hidden=!1,K("#tabI").src=Qx(n),K("#tabI").hidden=!1,K("#tabI").alt=Pi[n]):(K("#tabT").hidden=!0,K("#tabI").hidden=!0);let a=K("#tabC");if(!F.claim)a.replaceChildren(ge("span","","Waiting For"),ge("span","","First Claim"));else if(e)a.replaceChildren(ge("span","",Vr(F.claim.by)),ge("i","",F.claim.by===jt?"CLAIM":"CLAIMS"),ge("b","",`${F.claim.n} x ${F.claim.n>1?ah[n]:Pi[n]}`));else{let l=ge("b","dice",F.claim.n+" x ");l.insertAdjacentHTML("beforeend",Nr(F.claim.face)),a.replaceChildren(ge("span","",F.claim.by===jt?"Your bid":Ys(F.claim.by)+"’s bid"),l)}if(K("#act").hidden=!t||!e,K("#bid").hidden=!t||e,K("#mineR").hidden=!(e&&s)||!K("#win").hidden,e&&s){let l=i.players.find(c=>c.id===jt).shots;K("#mineR").innerHTML=Sh(F.shown?.[jt]??(F.run&&F.v0?F.v0.players.find(c=>c.id===jt)?.shots??l:l),54)+"<span>YOU</span>"}let o=ht.sel.size;K("#throw").textContent=o?`THROW (${o})`:"PICK CARDS",K("#throw").disabled=!o||i.mustCall;for(let l of document.querySelectorAll(".liarB"))l.disabled=!i.last;K("#must").hidden=!(t&&i.mustCall),t&&!e&&Od(),K("#look").hidden=!(i.phase==="turn"&&s&&!F.run&&!t&&i.hand.length),K("#look").textContent=ht.lookOn||ht.raise&&!e?"HIDE":e?"LOOK AT CARDS":"LOOK AT DICE",K("#watch").hidden=!!s||i.phase==="end"||!!(F.run&&ht.seats[jt]?.alive),K("#watch").textContent=i.players.some(l=>l.id===jt)?"You are out, watching":"Watching. You join the next game"}var Uo=()=>F.v.players.filter(i=>i.alive).length*5,yh=(i,t)=>i>=1&&i<=Uo()&&t>=1&&t<=6&&(!F.v.last||i>F.v.last.n||i===F.v.last.n&&t>F.v.last.face);function Fd(){let i=F.v;if(i?.mode!=="dice"||i.turn!==jt)return;let t=i.last;F.bid=t?t.face<6?{n:t.n,f:t.face+1}:{n:Math.min(Uo(),t.n+1),f:6}:{n:1,f:i.hand[0]||2}}function Od(){let{n:i,f:t}=F.bid;K("#bn").textContent=i,K("#bf").innerHTML=Nr(t),K("#bf").setAttribute("aria-label","Face "+t),K("#place").disabled=!yh(i,t)||F.v.mustCall;let e=F.v.last?.n||1;K("#nUp").disabled=i>=Uo(),K("#nDn").disabled=i<=e,K("#place").textContent=yh(i,t)?"PLACE BID":"BID HIGHER"}function Li(i,t){if(!Nn())return;let e=F.bid;e.n=Math.max(F.v.last?.n||1,Math.min(Uo(),e.n+i)),e.f=(e.f-1+t+6)%6+1,an.play("tap"),Od()}var No=i=>{Nn()&&(i.t==="play"&&(ht.sent=i.cards),F.clock=null,qn({t:"act",no:F.no,a:i}),on())},Td=()=>{let i=[...ht.sel].sort((t,e)=>t-e);i.length&&Nn()&&No({t:"play",cards:i})},Ad=()=>{F.v?.last&&No({t:"call"})},Ed=()=>{yh(F.bid.n,F.bid.f)&&No({t:"bid",n:F.bid.n,face:F.bid.f})},Cd=-1;function _n(){requestAnimationFrame(_n);let i=performance.now(),t=Math.min(.3,(i-_n.t)/1e3);if(_n.t=i,document.hidden)return;ht.frame(t);let e=K("#time"),n=F.clock;if(n&&Oe==="game"&&F.v?.phase==="turn"){let s=Math.max(0,Math.ceil((n.end-i)/1e3));e.hidden=!1,e.textContent!==String(s)&&(e.textContent=s,e.classList.toggle("low",s<=5),s<=5&&s!==Cd&&F.v.turn===jt&&an.play("tick"),Cd=s)}else e.hidden=!0;if(K("#skip").hidden=!(ht.cur&&ht.cur.e.e!=="end"&&Oe==="game"&&ht.cur.end-ht.time>1&&ht.rate===1),ht.cur&&ht.cur.i+"/"+F.seq!==_n.k&&(_n.k=ht.cur.i+"/"+F.seq,K("#skip span").textContent="SKIP"),!K("#win").hidden){let s=Math.max(0,Math.ceil((F.winAt-i)/1e3))||0;K("#winI").textContent=s}Nn()!==_n.m&&(_n.m=Nn(),_n.m&&(an.play("turn"),So(30)),on())}_n.t=0;function xh(){let i=F.L;pi("lobby"),K("#win").hidden=!0,ht.lobby(i),Ui();let t=i.host===jt;for(let o of document.querySelectorAll("#modes button"))o.setAttribute("aria-pressed",o.dataset.m===i.mode),o.disabled=!t;K("#ones").hidden=i.mode!=="dice",K("#onesI").checked=i.ones,K("#onesI").disabled=!t,K("#start").hidden=!t,K("#start").disabled=i.seats.length<2,K("#start").textContent=i.seats.length<2?"NEED 1 MORE":"START",K("#hostw").hidden=t,K("#addbot").hidden=!t||i.seats.length>3,K("#inv").hidden=i.solo;let e=ph(i.code);K("#code").textContent=i.code,!i.solo&&K("#qr").dataset.u!==e&&(K("#qr").dataset.u=e,t1(e));let n=i.seats.find(o=>o.id===jt)?.ch;for(let o of document.querySelectorAll("#cast button"))o.setAttribute("aria-pressed",o.dataset.c===n);n&&Ae.set("ch",F.ch=n);let s=()=>{Oe==="lobby"&&ht.room4(document.querySelector(".panel").getBoundingClientRect().top)};s(),requestAnimationFrame(s);let r=i.seats.find(o=>o.id===jt);r&&Ae.set("fit",F.fit=r.fit?1:0);let a=ht.wear(i);for(let o of document.querySelectorAll("#fit button")){let l=!!r&&+o.dataset.f==(r.fit?1:0);o.setAttribute("aria-pressed",l),o.toggleAttribute("aria-busy",!!(l&&r.fit&&a))}a?.then(()=>{Oe==="lobby"&&F.L&&xh()})}var jx=i=>new Promise((t,e)=>{let n=ge("script");n.src=i,n.onload=t,n.onerror=e,document.head.append(n)});async function t1(i){try{window.qrcode||await jx("vendor/qrcode.js?v=1");let t=window.qrcode(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n=8,s=K("#qr"),r=s.getContext("2d");s.width=s.height=(e+6)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.fillStyle="#1a0f0c";for(let a=0;a<e;a++)for(let o=0;o<e;o++)t.isDark(a,o)&&r.fillRect((o+3)*n,(a+3)*n,n,n)}catch{K("#qr").hidden=!0}}async function e1(){let i=ph(F.L.code);try{navigator.share&&/iPhone|iPad|Android/i.test(navigator.userAgent)?await navigator.share({title:"Bluff Room",url:i}):(await navigator.clipboard.writeText(i),es("Link copied"))}catch(t){t?.name!=="AbortError"&&es(i,6e3)}}var _h=null;function Eo(i){_h=i,K("#askT").textContent={host:"Create a table",join:"Join a table",bots:"Play vs bots"}[i],K("#askC").hidden=i!=="join",K("#nameI").value=Ae.get("name",""),K("#codeI").value=fi||"",K("#askE").textContent="",K("#askGo").textContent={host:"CREATE",join:"TAKE A SEAT",bots:"DEAL ME IN"}[i];let t=matchMedia("(pointer:coarse)").matches;K("#askGo").autofocus=t,Io("ask"),t||K("#nameI").focus()}function n1(i){i?.preventDefault();let t=K("#nameI").value.trim();if(!t){K("#askE").textContent="Type your name first.",K("#nameI").focus();return}let e=zr(t),n=K("#codeI").value.replace(/[٠-٩]/g,r=>"٠١٢٣٤٥٦٧٨٩".indexOf(r)).replace(/\D/g,"");if(_h==="join"&&n.length!==5){K("#askE").textContent="The code has 5 numbers.",K("#codeI").focus();return}Ae.set("name",e),document.activeElement?.blur?.(),To();let s=_h;Lo(()=>{s==="host"&&vh({name:e}),s==="bots"&&vh({name:e,solo:!0}),s==="join"&&Dd(n,e)})}function i1(){addEventListener("pointerdown",()=>an.wake(),{capture:!0}),addEventListener("touchend",()=>an.wake(),{capture:!0,passive:!0}),document.addEventListener("visibilitychange",()=>{he&&!he.R.solo&&he.away(document.hidden),document.hidden||(an.wake(),_n.t=performance.now(),(he||Je)&&(bh(),he?he.sync(jt):qn({t:"sync"})))}),addEventListener("pagehide",()=>{he&&!he.R.solo&&he.away(!0)});for(let s of["contextmenu","gesturestart","dblclick","selectstart","dragstart"])document.addEventListener(s,r=>{/^INPUT$/.test(r.target.tagName)||r.preventDefault()});document.addEventListener("click",s=>{let r=s.target.closest?.("[data-do]");if(!r||r.disabled)return;let a=r.dataset.do;["liar","throw","place"].includes(a)||an.play("tap"),{host:()=>Eo("host"),join:()=>Eo("join"),bots:()=>Eo("bots"),how:()=>zd(F.L?.mode||"deck"),set:()=>{let o=!he?.R.solo&&F.L?.code;K("#setC").hidden=!o,K("#setN").textContent=o||"",Io("set")},shut:To,leave:()=>{Oe==="game"||F.L?.seats.length>1?Io("bye"):Zs()},really:()=>{To(),Zs()},copy:e1,bot:()=>qn({t:"bot"}),start:()=>qn({t:"start"}),throw:Td,liar:Ad,place:Ed,look:()=>{ht.lookOn=!(ht.mode==="dice"?ht.raise:ht.lookOn),ht.lift(ht.lookOn),on()},skip:()=>{ht.cur&&qn({t:"skip",seq:F.seq,k:ht.cur.i}),r.blur()},reload:()=>location.replace(location.pathname+"?u="+Date.now()+(fi?"&r="+fi:"")),cancel:()=>Zs(),nUp:()=>Li(1,0),nDn:()=>Li(-1,0),fUp:()=>Li(0,1),fDn:()=>Li(0,-1)}[a]?.()});for(let s of document.querySelectorAll("#modes button"))s.onclick=()=>{an.play("select"),qn({t:"mode",mode:s.dataset.m})};K("#onesI").onchange=s=>qn({t:"ones",on:s.target.checked}),K("#askF").onsubmit=n1;for(let s of document.querySelectorAll("#cast button"))s.onclick=()=>{an.play("select"),qn({t:"ch",ch:s.dataset.c})};for(let s of document.querySelectorAll("#fit button"))s.onclick=()=>{an.play("select"),qn({t:"fit",fit:+s.dataset.f})};for(let s of["sound","music","buzz"]){let r=K("#o-"+s);r.checked=Di[s],r.onchange=()=>{Di[s]=r.checked,Ae.set("opt",Di),Bd()}}navigator.vibrate||(K("#o-buzz").closest("label").hidden=!0);let i=K("#cv"),t=null;i.addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,dx:ht.drag.x,dy:ht.drag.y,m:0,id:s.pointerId};try{i.setPointerCapture(s.pointerId)}catch{}}),i.addEventListener("pointermove",s=>{if(!t){if(s.pointerType==="mouse"&&Nn()&&ht.mode==="deck"){let o=ht.hit(s.clientX,s.clientY);o!==F.hov&&(F.hov=o,ht.hover(o)),i.style.cursor=o>=0?"pointer":""}return}if(s.pointerId!==t.id)return;let r=s.clientX-t.x,a=s.clientY-t.y;if(t.m=Math.max(t.m,Math.hypot(r,a)),t.m>9&&Oe==="game"){let o=ht.drag;o.on||(ht.grab(),t.dx=o.x,t.dy=o.y);let l=(c,h)=>Math.max(-h,Math.min(h,c));o.x=l(t.dx-r*.0042,1.4),o.y=l(t.dy-a*.003,.42)}});let e=s=>{if(!t||s.pointerId!==t.id)return;let r=t;if(t=null,ht.drag.on=!1,r.m<=9&&s.type==="pointerup"&&Nn()&&ht.mode==="deck"&&!F.v.mustCall){let a=ht.hit(s.clientX,s.clientY);a>=0&&(ht.pick(a),on())}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),document.addEventListener("touchmove",s=>{s.target.closest?.(".scroll")||s.preventDefault()},{passive:!1}),addEventListener("keydown",s=>{if(document.querySelector("dialog[open]")||Oe!=="game"||s.repeat&&!/^(Arrow|Key[AD])/.test(s.code))return;let r=s.code,a=ht.mode==="deck",o=F.v?.hand.length||0;if(r==="Space"&&!(Nn()&&a)){s.preventDefault(),K("#look").hidden||K("#look").click();return}Nn()&&(a?r==="KeyA"||r==="ArrowLeft"?(F.hov=(Math.max(F.hov,0)-1+o)%o,ht.hover(F.hov)):r==="KeyD"||r==="ArrowRight"?(F.hov=(F.hov+1)%o,ht.hover(F.hov)):r==="Space"?(s.preventDefault(),F.hov>=0&&!F.v.mustCall&&(ht.pick(F.hov),on())):r==="KeyE"&&Td():((r==="KeyW"||r==="ArrowUp")&&Li(1,0),(r==="KeyS"||r==="ArrowDown")&&Li(-1,0),(r==="KeyA"||r==="ArrowLeft")&&Li(0,-1),(r==="KeyD"||r==="ArrowRight")&&Li(0,1),r==="KeyE"&&Ed()),r==="KeyQ"&&Ad())});let n=()=>{ht.foot=0,ht.resize(innerWidth,innerHeight),Oe==="lobby"&&ht.room4(document.querySelector(".panel").getBoundingClientRect().top)};addEventListener("resize",n),addEventListener("orientationchange",()=>setTimeout(n,250));for(let s of document.querySelectorAll("dialog"))s.addEventListener("click",r=>{r.target===s&&To()})}xd({el:ge,key:Mh,set:i=>(Ae.set("k",null),Ae.set("k2",i)),done:()=>{Do.reset(),Pd()},toast:es});function Bd(){an.mute(!Di.sound),an.music(Di.music&&Di.sound)}var Rd=i=>i.classList.toggle("more",i.scrollHeight-i.scrollTop-i.clientHeight>6);function zd(i){for(let e of document.querySelectorAll(".howp"))e.hidden=e.dataset.m!==i;for(let e of document.querySelectorAll("#howT button"))e.setAttribute("aria-pressed",e.dataset.h===i),e.onclick=()=>zd(e.dataset.h);K("#how").open||Io("how");let t=K("#how .scroll");t.scrollTop=0,t.onscroll=()=>Rd(t),Rd(t)}function s1(){for(let i of document.querySelectorAll("canvas[data-card]"))i.width=256,i.height=364,fo(i.getContext("2d"),i.dataset.card);for(let i of document.querySelectorAll("[data-die]"))i.innerHTML=Nr(+i.dataset.die);for(let i of document.querySelectorAll("[data-cyl]"))i.innerHTML=Sh(+i.dataset.cyl,84);K("#deckis").replaceChildren(ge("b","","Deck Contains"),...["K","Q","A","J"].map((i,t)=>{let e=ge("span","",`${t<3?6:2} x ${Pi[i]}`);return e.style.color=i==="J"?"#8fe0b8":{K:"#ff7a62",Q:"#ff86da",A:"#ffcf5e"}[i],e.style.animationDelay=.25+t*.55+"s",e}))}var Id=null,kd=0,Co=null,Vd=3701623,Hd=()=>Id||=ht.people(i=>{kd=i,Co&&(K("#bar").style.transform=`scaleX(${Math.min(1,i/Vd)})`)}).then(()=>{for(let i of document.querySelectorAll("#cast button"))i.querySelector("img").src=ht.portrait(i.dataset.c);ht.setView("menu",0),Bd()}).catch(i=>{throw Id=null,i});async function Lo(i){if(ht.ready)return i();Co=i,K("#loadM").textContent="Waking the players…",K("#retry").hidden=!0,K("#bar").parentElement.hidden=!1,K("#bar").style.transform=`scaleX(${Math.min(1,kd/Vd)})`,pi("load");try{await Hd(),Co===i&&(Co=null,i())}catch(t){console.error(t),K("#loadM").textContent="Some files did not arrive. Check the connection and try again.",K("#bar").parentElement.hidden=!0,K("#retry").hidden=!1,K("#retry").onclick=()=>Lo(i)}}async function r1(){let i=K("#bar"),t=(r,a)=>{console.error(r),K("#loadM").textContent=a,K("#retry").hidden=!1,i.parentElement.hidden=!0};K("#retry").onclick=()=>location.reload(),s1();try{ht=new go(K("#cv"),Nd,an)}catch(r){return t(r,"This browser could not start 3D graphics. Update it or try another one.")}Hr&&di.get("dpr")&&(ht.dpr=+di.get("dpr"),ht.fixed=1),Hr&&di.get("lite")&&(ht.lite=+di.get("lite")),K("#cv").addEventListener("webglcontextlost",r=>{r.preventDefault(),pi("load"),t(r,"The graphics stopped. Tap to come back to your seat.")});try{await ht.load(r=>{i.style.transform=`scaleX(${Math.min(1,r/152e4)})`})}catch(r){return t(r,"Some files did not arrive. Check the connection and try again.")}i1(),an.mute(!Di.sound),ht.menu(),ht.setView("menu",0),Hd().catch(()=>{}),requestAnimationFrame(r=>{_n.t=r,_n()});let e=Ae.get("host"),n=Ae.get("join"),s=r=>r&&Date.now()-r.at<15*6e4;if(s(e)&&(!fi||fi===e.code)){Lo(()=>vh({solo:e.solo,saved:e,name:Ae.get("name")}));return}Ae.set("host",null),pi("menu"),s(n)&&(!fi||n.code===fi)&&Ae.get("name")?Lo(()=>Dd(n.code,Ae.get("name"))):fi&&Eo("join")}Hr&&(window.B={G:F,me:jt,act:No,got:wh,get H(){return he},get N(){return Je},get stage(){return ht},get screen(){return Oe},mine:Nn});r1();
