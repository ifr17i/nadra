var bm=0,xf=1,wm=2;var Dd=1,lu=2,Ui=3,cs=0,je=1,un=2,os=0,as=1,yo=2,_f=3,yf=4,Tm=5,Is=100,Em=101,Am=102,Cm=103,Rm=104,Im=200,Pm=201,Lm=202,Dm=203,kc=204,Vc=205,Um=206,Nm=207,Fm=208,zm=209,Om=210,Bm=211,km=212,Vm=213,Hm=214,Hc=0,Gc=1,Wc=2,Tr=3,Xc=4,qc=5,Yc=6,Zc=7,Ud=0,Gm=1,Wm=2,ls=0,Xm=1,qm=2,Ym=3,cu=4,Zm=5,$m=6,Jm=7,vf="attached",Km="detached",Nd=300,Er=301,Ar=302,$c=303,Jc=304,Al=306,vo=1e3,Ls=1001,Kc=1002,Ln=1003,jm=1004;var ha=1005;var fi=1006,nc=1007;var Ds=1008;var Oi=1009,Fd=1010,zd=1011,Mo=1012,hu=1013,Us=1014,Qn=1015,No=1016,uu=1017,fu=1018,Cr=1020,Od=35902,Bd=1021,kd=1022,Bn=1023,Vd=1024,Hd=1025,Sr=1026,Rr=1027,du=1028,pu=1029,Gd=1030,mu=1031;var gu=1033,ka=33776,Va=33777,Ha=33778,Ga=33779,jc=35840,Qc=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,rh=37808,oh=37809,ah=37810,lh=37811,ch=37812,hh=37813,uh=37814,fh=37815,dh=37816,ph=37817,mh=37818,gh=37819,xh=37820,_h=37821,Wa=36492,yh=36494,vh=36495,Wd=36283,Mh=36284,Sh=36285,bh=36286;var Xa=2300,wh=2301,ic=2302,Mf=2400,Sf=2401,bf=2402;var Qm=3200,t0=3201;var Xd=0,e0=1,ss="",vn="srgb",zr="srgb-linear",Cl="linear",pe="srgb";var er=7680;var wf=519,n0=512,i0=513,s0=514,qd=515,r0=516,o0=517,a0=518,l0=519,Th=35044;var Tf="300 es",Fi=2e3,qa=2001,hs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,Eh=180/Math.PI;function di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function c0(i,t){return(i%t+t)%t}function rc(i,t,e){return(1-e)*i+e*t}function ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u)}set(t,e,n,s,r,o,a,l,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],h=n[4],c=n[7],f=n[2],p=n[5],_=n[8],M=s[0],m=s[3],d=s[6],b=s[1],v=s[4],S=s[7],D=s[2],C=s[5],x=s[8];return r[0]=o*M+a*b+l*D,r[3]=o*m+a*v+l*C,r[6]=o*d+a*S+l*x,r[1]=u*M+h*b+c*D,r[4]=u*m+h*v+c*C,r[7]=u*d+h*S+c*x,r[2]=f*M+p*b+_*D,r[5]=f*m+p*v+_*C,r[8]=f*d+p*S+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8];return e*o*h-e*a*u-n*r*h+n*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],c=h*o-a*u,f=a*l-h*r,p=u*r-o*l,_=e*c+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=c*M,t[1]=(s*u-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*l-u*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Jt;function Yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){let i=Ya("canvas");return i.style.display="block",i}var Ef={};function fo(i){i in Ef||(Ef[i]=!0,console.warn(i))}function u0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function f0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function d0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ss?Cl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Af=[.64,.33,.3,.6,.15,.06],Cf=[.2126,.7152,.0722],Rf=[.3127,.329],If=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[zr]:{primaries:Af,whitePoint:Rf,transfer:Cl,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:Cf,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Af,whitePoint:Rf,transfer:pe,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:Cf,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var nr,Ah=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{nr===void 0&&(nr=Ya("canvas")),nr.width=t.width,nr.height=t.height;let n=nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},p0=0,Za=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ac(s[o].image)):r.push(ac(s[o]))}else r=ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m0=0,fn=class i extends hs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=fi,o=Ds,a=Bn,l=Oi,u=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=di(),this.name="",this.source=new Za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vo:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vo:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Nd;fn.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,u=l[0],h=l[4],c=l[8],f=l[1],p=l[5],_=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(c-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(c+M)<.1&&Math.abs(_+m)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(u+1)/2,S=(p+1)/2,D=(d+1)/2,C=(h+f)/4,x=(c+M)/4,w=(_+m)/4;return v>S&&v>D?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=x/n):S>D?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=C/s,r=w/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=x/r,s=w/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(c-M)*(c-M)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(c-M)/b,this.z=(f-h)/b,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ch=class extends hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Za(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends Ch{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rh=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],u=n[s+1],h=n[s+2],c=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=h,t[e+3]=c;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=M;return}if(c!==M||l!==f||u!==p||h!==_){let m=1-a,d=l*f+u*p+h*_+c*M,b=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let D=Math.sqrt(v),C=Math.atan2(D,d*b);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}let S=a*b;if(l=l*m+f*S,u=u*m+p*S,h=h*m+_*S,c=c*m+M*S,m===1-a){let D=1/Math.sqrt(l*l+u*u+h*h+c*c);l*=D,u*=D,h*=D,c*=D}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],u=n[s+2],h=n[s+3],c=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*c+l*p-u*f,t[e+1]=l*_+h*f+u*c-a*p,t[e+2]=u*_+h*p+a*f-l*c,t[e+3]=h*_-a*c-l*f-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),h=a(s/2),c=a(r/2),f=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*c+u*p*_,this._y=u*p*c-f*h*_,this._z=u*h*_+f*p*c,this._w=u*h*c-f*p*_;break;case"YXZ":this._x=f*h*c+u*p*_,this._y=u*p*c-f*h*_,this._z=u*h*_-f*p*c,this._w=u*h*c+f*p*_;break;case"ZXY":this._x=f*h*c-u*p*_,this._y=u*p*c+f*h*_,this._z=u*h*_+f*p*c,this._w=u*h*c-f*p*_;break;case"ZYX":this._x=f*h*c-u*p*_,this._y=u*p*c+f*h*_,this._z=u*h*_-f*p*c,this._w=u*h*c+f*p*_;break;case"YZX":this._x=f*h*c+u*p*_,this._y=u*p*c+f*h*_,this._z=u*h*_-f*p*c,this._w=u*h*c-f*p*_;break;case"XZY":this._x=f*h*c-u*p*_,this._y=u*p*c-f*h*_,this._z=u*h*_+f*p*c,this._w=u*h*c+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],h=e[6],c=e[10],f=n+a+c;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(n>a&&n>c){let p=2*Math.sqrt(1+n-a-c);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(a>c){let p=2*Math.sqrt(1+a-n-c);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+c-n-a);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,h=e._w;return this._x=n*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-n*u,this._z=r*h+o*u+n*l-s*a,this._w=o*h-n*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),c=Math.sin((1-e)*h)/u,f=Math.sin(e*h)/u;return this._w=o*c+this._w*f,this._x=n*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*n),h=2*(a*e-r*s),c=2*(r*n-o*e);return this.x=e+l*u+o*c-a*h,this.y=n+l*h+a*u-r*c,this.z=s+l*c+r*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new N,Lf=new pi,kn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),fa.subVectors(this.max,no),ir.subVectors(t.a,no),sr.subVectors(t.b,no),rr.subVectors(t.c,no),ji.subVectors(sr,ir),Qi.subVectors(rr,sr),bs.subVectors(ir,rr);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-bs.z,bs.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,bs.z,0,-bs.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-bs.y,bs.x,0];return!cc(e,ir,sr,rr,fa)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,ir,sr,rr,fa))?!1:(da.crossVectors(ji,Qi),e=[da.x,da.y,da.z],cc(e,ir,sr,rr,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ri=[new N,new N,new N,new N,new N,new N,new N,new N],Jn=new N,ua=new kn,ir=new N,sr=new N,rr=new N,ji=new N,Qi=new N,bs=new N,no=new N,fa=new N,da=new N,ws=new N;function cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),u=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var g0=new kn,io=new N,hc=new N,ti=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):g0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(hc)),this.expandByPoint(io.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new N,uc=new N,pa=new N,ts=new N,fc=new N,ma=new N,dc=new N,Ja=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pa),a=ts.dot(this.direction),l=-ts.dot(pa),u=ts.lengthSq(),h=Math.abs(1-o*o),c,f,p,_;if(h>0)if(c=o*l-a,f=o*a-l,_=r*h,c>=0)if(f>=-_)if(f<=_){let M=1/h;c*=M,f*=M,p=c*(c+o*f+2*a)+f*(o*c+f+2*l)+u}else f=r,c=Math.max(0,-(o*f+a)),p=-c*c+f*(f+2*l)+u;else f=-r,c=Math.max(0,-(o*f+a)),p=-c*c+f*(f+2*l)+u;else f<=-_?(c=Math.max(0,-(-o*r+a)),f=c>0?-r:Math.min(Math.max(-r,-l),r),p=-c*c+f*(f+2*l)+u):f<=_?(c=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+u):(c=Math.max(0,-(o*r+a)),f=c>0?r:Math.min(Math.max(-r,-l),r),p=-c*c+f*(f+2*l)+u);else f=o>0?-r:r,c=Math.max(0,-(o*f+a)),p=-c*c+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(uc).addScaledVector(pa,f),p}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(t.min.z-f.z)*c,l=(t.max.z-f.z)*c):(a=(t.max.z-f.z)*c,l=(t.min.z-f.z)*c),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){fc.subVectors(e,t),ma.subVectors(n,t),dc.crossVectors(fc,ma);let o=this.direction.dot(dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);let l=a*this.direction.dot(ma.crossVectors(ts,ma));if(l<0)return null;let u=a*this.direction.dot(fc.cross(ts));if(u<0||l+u>o)return null;let h=-a*ts.dot(dc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class i{constructor(t,e,n,s,r,o,a,l,u,h,c,f,p,_,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u,h,c,f,p,_,M,m)}set(t,e,n,s,r,o,a,l,u,h,c,f,p,_,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=h,d[10]=c,d[14]=f,d[3]=p,d[7]=_,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*c,_=a*h,M=a*c;e[0]=l*h,e[4]=-l*c,e[8]=u,e[1]=p+_*u,e[5]=f-M*u,e[9]=-a*l,e[2]=M-f*u,e[6]=_+p*u,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*c,_=u*h,M=u*c;e[0]=f+M*a,e[4]=_*a-p,e[8]=o*u,e[1]=o*c,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*c,_=u*h,M=u*c;e[0]=f-M*a,e[4]=-o*c,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*c,_=a*h,M=a*c;e[0]=l*h,e[4]=_*u-p,e[8]=f*u+M,e[1]=l*c,e[5]=M*u+f,e[9]=p*u-_,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*u,_=a*l,M=a*u;e[0]=l*h,e[4]=M-f*c,e[8]=_*c+p,e[1]=c,e[5]=o*h,e[9]=-a*h,e[2]=-u*h,e[6]=p*c+_,e[10]=f-M*c}else if(t.order==="XZY"){let f=o*l,p=o*u,_=a*l,M=a*u;e[0]=l*h,e[4]=-c,e[8]=u*h,e[1]=f*c+M,e[5]=o*h,e[9]=p*c-_,e[2]=_*c-p,e[6]=a*h,e[10]=M*c+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x0,t,_0)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),es.crossVectors(n,In),es.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),es.crossVectors(n,In)),es.normalize(),ga.crossVectors(In,es),s[0]=es.x,s[4]=ga.x,s[8]=In.x,s[1]=es.y,s[5]=ga.y,s[9]=In.y,s[2]=es.z,s[6]=ga.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],h=n[1],c=n[5],f=n[9],p=n[13],_=n[2],M=n[6],m=n[10],d=n[14],b=n[3],v=n[7],S=n[11],D=n[15],C=s[0],x=s[4],w=s[8],y=s[12],g=s[1],E=s[5],L=s[9],I=s[13],U=s[2],H=s[6],V=s[10],O=s[14],F=s[3],q=s[7],z=s[11],B=s[15];return r[0]=o*C+a*g+l*U+u*F,r[4]=o*x+a*E+l*H+u*q,r[8]=o*w+a*L+l*V+u*z,r[12]=o*y+a*I+l*O+u*B,r[1]=h*C+c*g+f*U+p*F,r[5]=h*x+c*E+f*H+p*q,r[9]=h*w+c*L+f*V+p*z,r[13]=h*y+c*I+f*O+p*B,r[2]=_*C+M*g+m*U+d*F,r[6]=_*x+M*E+m*H+d*q,r[10]=_*w+M*L+m*V+d*z,r[14]=_*y+M*I+m*O+d*B,r[3]=b*C+v*g+S*U+D*F,r[7]=b*x+v*E+S*H+D*q,r[11]=b*w+v*L+S*V+D*z,r[15]=b*y+v*I+S*O+D*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],h=t[2],c=t[6],f=t[10],p=t[14],_=t[3],M=t[7],m=t[11],d=t[15];return _*(+r*l*c-s*u*c-r*a*f+n*u*f+s*a*p-n*l*p)+M*(+e*l*p-e*u*f+r*o*f-s*o*p+s*u*h-r*l*h)+m*(+e*u*c-e*a*p-r*o*c+n*o*p+r*a*h-n*u*h)+d*(-s*a*h-e*l*c+e*a*f+s*o*c-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],c=t[9],f=t[10],p=t[11],_=t[12],M=t[13],m=t[14],d=t[15],b=c*m*u-M*f*u+M*l*p-a*m*p-c*l*d+a*f*d,v=_*f*u-h*m*u-_*l*p+o*m*p+h*l*d-o*f*d,S=h*M*u-_*c*u+_*a*p-o*M*p-h*a*d+o*c*d,D=_*c*l-h*M*l-_*a*f+o*M*f+h*a*m-o*c*m,C=e*b+n*v+s*S+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/C;return t[0]=b*x,t[1]=(M*f*r-c*m*r-M*s*p+n*m*p+c*s*d-n*f*d)*x,t[2]=(a*m*r-M*l*r+M*s*u-n*m*u-a*s*d+n*l*d)*x,t[3]=(c*l*r-a*f*r-c*s*u+n*f*u+a*s*p-n*l*p)*x,t[4]=v*x,t[5]=(h*m*r-_*f*r+_*s*p-e*m*p-h*s*d+e*f*d)*x,t[6]=(_*l*r-o*m*r-_*s*u+e*m*u+o*s*d-e*l*d)*x,t[7]=(o*f*r-h*l*r+h*s*u-e*f*u-o*s*p+e*l*p)*x,t[8]=S*x,t[9]=(_*c*r-h*M*r-_*n*p+e*M*p+h*n*d-e*c*d)*x,t[10]=(o*M*r-_*a*r+_*n*u-e*M*u-o*n*d+e*a*d)*x,t[11]=(h*a*r-o*c*r-h*n*u+e*c*u+o*n*p-e*a*p)*x,t[12]=D*x,t[13]=(h*M*s-_*c*s+_*n*f-e*M*f-h*n*m+e*c*m)*x,t[14]=(_*a*s-o*M*s-_*n*l+e*M*l+o*n*m-e*a*m)*x,t[15]=(o*c*s-h*a*s+h*n*l-e*c*l-o*n*f+e*a*f)*x,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,h=r*a;return this.set(u*o+n,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+n,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,h=o+o,c=a+a,f=r*u,p=r*h,_=r*c,M=o*h,m=o*c,d=a*c,b=l*u,v=l*h,S=l*c,D=n.x,C=n.y,x=n.z;return s[0]=(1-(M+d))*D,s[1]=(p+S)*D,s[2]=(_-v)*D,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(f+d))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(_+v)*x,s[9]=(m-b)*x,s[10]=(1-(f+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let u=1/r,h=1/o,c=1/a;return Kn.elements[0]*=u,Kn.elements[1]*=u,Kn.elements[2]*=u,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=c,Kn.elements[9]*=c,Kn.elements[10]*=c,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Fi){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),c=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(a===Fi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===qa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fi){let l=this.elements,u=1/(e-t),h=1/(n-s),c=1/(o-r),f=(e+t)*u,p=(n+s)*h,_,M;if(a===Fi)_=(o+r)*c,M=-2*c;else if(a===qa)_=r*c,M=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new N,Kn=new Wt,x0=new N(0,0,0),_0=new N(1,1,1),es=new N,ga=new N,In=new N,Df=new Wt,Uf=new pi,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],c=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Nf=new N,ar=new pi,Pi=new Wt,xa=new N,so=new N,v0=new N,M0=new pi,Ff=new N(1,0,0),zf=new N(0,1,0),Of=new N(0,0,1),Bf={type:"added"},S0={type:"removed"},lr={type:"childadded",child:null},pc={type:"childremoved",child:null},dn=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Vn,n=new pi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Jt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Ff,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(Of,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ff,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(Of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(so,xa,this.up):Pi.lookAt(xa,so,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Pi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bf),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bf),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,v0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,M0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let c=l[u];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),h=o(t.images),c=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new N(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new N,Li=new N,mc=new N,Di=new N,cr=new N,hr=new N,kf=new N,gc=new N,xc=new N,_c=new N,yc=new ae,vc=new ae,Mc=new ae,rs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Li.subVectors(n,e),mc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Li),l=jn.dot(mc),u=Li.dot(Li),h=Li.dot(mc),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;let f=1/c,p=(u*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Li.subVectors(t,e),jn.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),jn.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),gc.subVectors(t,n);let l=cr.dot(gc),u=hr.dot(gc);if(l<=0&&u<=0)return e.copy(n);xc.subVectors(t,s);let h=cr.dot(xc),c=hr.dot(xc);if(h>=0&&c<=h)return e.copy(s);let f=l*c-h*u;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(cr,o);_c.subVectors(t,r);let p=cr.dot(_c),_=hr.dot(_c);if(_>=0&&p<=_)return e.copy(r);let M=p*u-l*_;if(M<=0&&u>=0&&_<=0)return a=u/(u-_),e.copy(n).addScaledVector(hr,a);let m=h*_-p*c;if(m<=0&&c-h>=0&&p-_>=0)return kf.subVectors(r,s),a=(c-h)/(c-h+(p-_)),e.copy(s).addScaledVector(kf,a);let d=1/(m+M+f);return o=M*d,a=f*d,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=c0(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sc(o,r,t+1/3),this.g=Sc(o,r,t),this.b=Sc(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return se.fromWorkingColorSpace(cn.copy(this),t),Math.round(Ke(cn.r*255,0,255))*65536+Math.round(Ke(cn.g*255,0,255))*256+Math.round(Ke(cn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let c=o-a;switch(u=h<=.5?c/(o+a):c/(2-o-a),o){case n:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-n)/c+2;break;case r:l=(n-s)/c+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=vn){se.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(_a);let n=rc(ns.h,_a.h,e),s=rc(ns.s,_a.s,e),r=rc(ns.l,_a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Gt;Gt.NAMES=Zd;var b0=0,us=class extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=di(),this.name="",this.blending=as,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Vc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kc&&(n.blendSrc=this.blendSrc),this.blendDst!==Vc&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new N,ya=new ut,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Th&&(t.usage=this.usage),t}};var ja=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},w0=0,On=new Wt,bc=new dn,ur=new N,Pn=new kn,ro=new kn,Ge=new N,Te=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yd(t)?Qa:ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Pn.min,ro.min),Pn.expandByPoint(Ge),Ge.addVectors(Pn.max,ro.max),Pn.expandByPoint(Ge)):(Pn.expandByPoint(ro.min),Pn.expandByPoint(ro.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)Ge.fromBufferAttribute(a,u),l&&(ur.fromBufferAttribute(t,u),Ge.add(ur)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new N,l[w]=new N;let u=new N,h=new N,c=new N,f=new ut,p=new ut,_=new ut,M=new N,m=new N;function d(w,y,g){u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,g),h.sub(u),c.sub(u),p.sub(f),_.sub(f);let E=1/(p.x*_.y-_.x*p.y);isFinite(E)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(c,-p.y).multiplyScalar(E),m.copy(c).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(E),a[w].add(M),a[y].add(M),a[g].add(M),l[w].add(m),l[y].add(m),l[g].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,y=b.length;w<y;++w){let g=b[w],E=g.start,L=g.count;for(let I=E,U=E+L;I<U;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new N,S=new N,D=new N,C=new N;function x(w){D.fromBufferAttribute(s,w),C.copy(D);let y=a[w];v.copy(y),v.sub(D.multiplyScalar(D.dot(y))).normalize(),S.crossVectors(C,y);let E=S.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,E)}for(let w=0,y=b.length;w<y;++w){let g=b[w],E=g.start,L=g.count;for(let I=E,U=E+L;I<U;I+=3)x(t.getX(I+0)),x(t.getX(I+1)),x(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,u=new N,h=new N,c=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,m),a.add(h),l.add(h),u.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let u=a.array,h=a.itemSize,c=a.normalized,f=new u.constructor(l.length*h),p=0,_=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*h;for(let d=0;d<h;d++)f[_++]=u[p++]}return new re(f,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,c=u.length;h<c;h++){let f=u[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let c=0,f=u.length;c<f;c++){let p=u[c];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],c=r[u];for(let f=0,p=c.length;f<p;f++)h.push(c[f].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new Wt,Ts=new Ja,va=new ti,Hf=new N,Ma=new N,Sa=new N,ba=new N,wc=new N,wa=new N,Gf=new N,Ta=new N,ve=class extends dn{constructor(t=new Te,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],c=r[l];h!==0&&(wc.fromBufferAttribute(c,t),o?wa.addScaledVector(wc,h):wa.addScaledVector(wc.sub(e),h))}e.add(wa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(va.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(va,Hf)===null||Ts.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,c=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let m=f[_],d=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,D=v;S<D;S+=3){let C=a.getX(S),x=a.getX(S+1),w=a.getX(S+2);s=Ea(this,d,t,n,u,h,c,C,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){let b=a.getX(m),v=a.getX(m+1),S=a.getX(m+2);s=Ea(this,o,t,n,u,h,c,b,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){let m=f[_],d=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,D=v;S<D;S+=3){let C=S,x=S+1,w=S+2;s=Ea(this,d,t,n,u,h,c,C,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){let b=m,v=m+1,S=m+2;s=Ea(this,o,t,n,u,h,c,b,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function T0(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===cs,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Ta);return u<e.near||u>e.far?null:{distance:u,point:Ta.clone(),object:i}}function Ea(i,t,e,n,s,r,o,a,l,u){i.getVertexPosition(a,Ma),i.getVertexPosition(l,Sa),i.getVertexPosition(u,ba);let h=T0(i,t,e,n,Ma,Sa,ba,Gf);if(h){let c=new N;rs.getBarycoord(Gf,Ma,Sa,ba,c),s&&(h.uv=rs.getInterpolatedAttribute(s,a,l,u,c,new ut)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,l,u,c,new ut)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,l,u,c,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new N,materialIndex:0};rs.getNormal(Ma,Sa,ba,f.normal),h.face=f,h.barycoord=c}return h}var Ns=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],h=[],c=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(c,2));function _(M,m,d,b,v,S,D,C,x,w,y){let g=S/x,E=D/w,L=S/2,I=D/2,U=C/2,H=x+1,V=w+1,O=0,F=0,q=new N;for(let z=0;z<V;z++){let B=z*E-I;for(let Y=0;Y<H;Y++){let $=Y*g-L;q[M]=$*b,q[m]=B*v,q[d]=U,u.push(q.x,q.y,q.z),q[M]=0,q[m]=0,q[d]=C>0?1:-1,h.push(q.x,q.y,q.z),c.push(Y/x),c.push(1-z/w),O+=1}}for(let z=0;z<w;z++)for(let B=0;B<x;B++){let Y=f+B+H*z,$=f+B+H*(z+1),X=f+(B+1)+H*(z+1),nt=f+(B+1)+H*z;l.push(Y,$,nt),l.push($,X,nt),F+=6}a.addGroup(p,F,y),p+=F,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Ir(i[e]);for(let s in n)t[s]=n[s]}return t}function E0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var A0={clone:Ir,merge:yn},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=E0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},tl=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new N,Wf=new ut,Xf=new ut,hn=class extends tl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eh*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,Xf),e.subVectors(Xf,Wf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/u,s*=o.width/l,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,dr=1,Ih=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new hn(fr,dr,t,e);r.layers=this.layers,this.add(r);let o=new hn(fr,dr,t,e);o.layers=this.layers,this.add(o);let a=new hn(fr,dr,t,e);a.layers=this.layers,this.add(a);let l=new hn(fr,dr,t,e);l.layers=this.layers,this.add(l);let u=new hn(fr,dr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,h]=this.children,c=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(c,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},el=class extends fn{constructor(t,e,n,s,r,o,a,l,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Er,super(t,e,n,s,r,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ph=class extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new el(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:os});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=fi),new Ih(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tc=new N,I0=new N,P0=new Jt,Ni=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tc.subVectors(n,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||P0.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new ti,Aa=new N,So=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],c=s[6],f=s[7],p=s[8],_=s[9],M=s[10],m=s[11],d=s[12],b=s[13],v=s[14],S=s[15];if(n[0].setComponents(l-r,f-u,m-p,S-d).normalize(),n[1].setComponents(l+r,f+u,m+p,S+d).normalize(),n[2].setComponents(l+o,f+h,m+_,S+b).normalize(),n[3].setComponents(l-o,f-h,m-_,S-b).normalize(),n[4].setComponents(l-a,f-c,m-M,S-v).normalize(),e===Fi)n[5].setComponents(l+a,f+c,m+M,S+v).normalize();else if(e===qa)n[5].setComponents(a,c,M,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function L0(i){let t=new WeakMap;function e(a,l){let u=a.array,h=a.usage,c=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),a.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:c}}function n(a,l,u){let h=l.array,c=l.updateRanges;if(i.bindBuffer(u,a),c.length===0)i.bufferSubData(u,0,h);else{c.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<c.length;p++){let _=c[f],M=c[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,c[f]=M)}c.length=f+1;for(let p=0,_=c.length;p<_;p++){let M=c[p];i.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Pr=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),u=a+1,h=l+1,c=t/a,f=e/l,p=[],_=[],M=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let v=0;v<u;v++){let S=v*c-r;_.push(S,-b,0),M.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let v=b+u*d,S=b+u*(d+1),D=b+1+u*(d+1),C=b+1+u*d;p.push(v,S,C),p.push(S,D,C)}this.setIndex(p),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(M,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},D0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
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
}`,$x=`#define LAMBERT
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
}`,t_=`#define PHONG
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
}`,e_=`#define PHONG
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
}`,n_=`#define STANDARD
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
}`,i_=`#define STANDARD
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
}`,s_=`#define TOON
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
}`,r_=`#define TOON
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
}`,o_=`uniform float size;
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,h_=`uniform float rotation;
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
}`,u_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:F0,alphatest_fragment:z0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:k0,batching_pars_vertex:V0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:tg,color_vertex:eg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:ug,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:Mg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:bg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Cg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Pg,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:Vg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:$g,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:tx,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:vx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:bx,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ex,transmission_pars_fragment:Ax,uv_pars_fragment:Cx,uv_pars_vertex:Rx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:Fx,cube_frag:zx,depth_vert:Ox,depth_frag:Bx,distanceRGBA_vert:kx,distanceRGBA_frag:Vx,equirect_vert:Hx,equirect_frag:Gx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:$x,meshmatcap_vert:Jx,meshmatcap_frag:Kx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:t_,meshphong_frag:e_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:r_,points_vert:o_,points_frag:a_,shadow_vert:l_,shadow_frag:c_,sprite_vert:h_,sprite_frag:u_},St={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},hi={basic:{uniforms:yn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:yn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:yn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:yn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:yn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:yn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:yn([St.points,St.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:yn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:yn([St.common,St.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:yn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:yn([St.sprite,St.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:yn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:yn([St.lights,St.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};hi.physical={uniforms:yn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ca={r:0,b:0,g:0},As=new Vn,f_=new Wt;function d_(i,t,e,n,s,r,o){let a=new Gt(0),l=r===!0?0:1,u,h,c=null,f=0,p=null;function _(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function M(b){let v=!1,S=_(b);S===null?d(a,l):S&&S.isColor&&(d(S,1),v=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){let S=_(v);S&&(S.isCubeTexture||S.mapping===Al)?(h===void 0&&(h=new ve(new Ns(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Ir(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,C,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(v.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(As)),h.material.toneMapped=se.getTransfer(S.colorSpace)!==pe,(c!==S||f!==S.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,c=S,f=S.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new ve(new Pr(2,2),new gi({name:"BackgroundMaterial",uniforms:Ir(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=se.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||f!==S.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,c=S,f=S.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function d(b,v){b.getRGB(Ca,$d(i)),n.buffers.color.setClear(Ca.r,Ca.g,Ca.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:M,addToRenderList:m}}function p_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(g,E,L,I,U){let H=!1,V=c(I,L,E);r!==V&&(r=V,u(r.object)),H=p(g,I,L,U),H&&_(g,I,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(g,E,L,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function u(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function c(g,E,L){let I=L.wireframe===!0,U=n[g.id];U===void 0&&(U={},n[g.id]=U);let H=U[E.id];H===void 0&&(H={},U[E.id]=H);let V=H[I];return V===void 0&&(V=f(l()),H[I]=V),V}function f(g){let E=[],L=[],I=[];for(let U=0;U<e;U++)E[U]=0,L[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:I,object:g,attributes:{},index:null}}function p(g,E,L,I){let U=r.attributes,H=E.attributes,V=0,O=L.getAttributes();for(let F in O)if(O[F].location>=0){let z=U[F],B=H[F];if(B===void 0&&(F==="instanceMatrix"&&g.instanceMatrix&&(B=g.instanceMatrix),F==="instanceColor"&&g.instanceColor&&(B=g.instanceColor)),z===void 0||z.attribute!==B||B&&z.data!==B.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function _(g,E,L,I){let U={},H=E.attributes,V=0,O=L.getAttributes();for(let F in O)if(O[F].location>=0){let z=H[F];z===void 0&&(F==="instanceMatrix"&&g.instanceMatrix&&(z=g.instanceMatrix),F==="instanceColor"&&g.instanceColor&&(z=g.instanceColor));let B={};B.attribute=z,z&&z.data&&(B.data=z.data),U[F]=B,V++}r.attributes=U,r.attributesNum=V,r.index=I}function M(){let g=r.newAttributes;for(let E=0,L=g.length;E<L;E++)g[E]=0}function m(g){d(g,0)}function d(g,E){let L=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;L[g]=1,I[g]===0&&(i.enableVertexAttribArray(g),I[g]=1),U[g]!==E&&(i.vertexAttribDivisor(g,E),U[g]=E)}function b(){let g=r.newAttributes,E=r.enabledAttributes;for(let L=0,I=E.length;L<I;L++)E[L]!==g[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function v(g,E,L,I,U,H,V){V===!0?i.vertexAttribIPointer(g,E,L,U,H):i.vertexAttribPointer(g,E,L,I,U,H)}function S(g,E,L,I){M();let U=I.attributes,H=L.getAttributes(),V=E.defaultAttributeValues;for(let O in H){let F=H[O];if(F.location>=0){let q=U[O];if(q===void 0&&(O==="instanceMatrix"&&g.instanceMatrix&&(q=g.instanceMatrix),O==="instanceColor"&&g.instanceColor&&(q=g.instanceColor)),q!==void 0){let z=q.normalized,B=q.itemSize,Y=t.get(q);if(Y===void 0)continue;let $=Y.buffer,X=Y.type,nt=Y.bytesPerElement,dt=X===i.INT||X===i.UNSIGNED_INT||q.gpuType===hu;if(q.isInterleavedBufferAttribute){let J=q.data,xt=J.stride,Rt=q.offset;if(J.isInstancedInterleavedBuffer){for(let It=0;It<F.locationSize;It++)d(F.location+It,J.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let It=0;It<F.locationSize;It++)m(F.location+It);i.bindBuffer(i.ARRAY_BUFFER,$);for(let It=0;It<F.locationSize;It++)v(F.location+It,B/F.locationSize,X,z,xt*nt,(Rt+B/F.locationSize*It)*nt,dt)}else{if(q.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)d(F.location+J,q.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<F.locationSize;J++)m(F.location+J);i.bindBuffer(i.ARRAY_BUFFER,$);for(let J=0;J<F.locationSize;J++)v(F.location+J,B/F.locationSize,X,z,B*nt,B/F.locationSize*J*nt,dt)}}else if(V!==void 0){let z=V[O];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(F.location,z);break;case 3:i.vertexAttrib3fv(F.location,z);break;case 4:i.vertexAttrib4fv(F.location,z);break;default:i.vertexAttrib1fv(F.location,z)}}}}b()}function D(){w();for(let g in n){let E=n[g];for(let L in E){let I=E[L];for(let U in I)h(I[U].object),delete I[U];delete E[L]}delete n[g]}}function C(g){if(n[g.id]===void 0)return;let E=n[g.id];for(let L in E){let I=E[L];for(let U in I)h(I[U].object),delete I[U];delete E[L]}delete n[g.id]}function x(g){for(let E in n){let L=n[E];if(L[g.id]===void 0)continue;let I=L[g.id];for(let U in I)h(I[U].object),delete I[U];delete L[g.id]}}function w(){y(),o=!0,r!==s&&(r=s,u(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function m_(i,t,e){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function o(u,h,c){c!==0&&(i.drawArraysInstanced(n,u,h,c),e.update(h,n,c))}function a(u,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,c);let p=0;for(let _=0;_<c;_++)p+=h[_];e.update(p,n,1)}function l(u,h,c,f){if(c===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<u.length;_++)o(u[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,h,0,f,0,c);let _=0;for(let M=0;M<c;M++)_+=h[M]*f[M];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function g_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===No&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Oi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==Qn&&!w)}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let c=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:D,maxSamples:C}}function x_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ni,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let p=c.length!==0||f||n!==0||s;return s=f,n=c.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){e=h(c,f,0)},this.setState=function(c,f,p){let _=c.clippingPlanes,M=c.clipIntersection,m=c.clipShadows,d=i.get(c);if(!s||_===null||_.length===0||r&&!m)r?h(null):u();else{let b=r?0:n,v=b*4,S=d.clippingState||null;l.value=S,S=h(_,f,v,p);for(let D=0;D!==v;++D)S[D]=e[D];d.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(c,f,p,_){let M=c!==null?c.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let d=p+M*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,S=p;v!==M;++v,S+=4)o.copy(c[v]).applyMatrix4(b,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function __(i){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Er:a===Jc&&(o.mapping=Ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Jc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new Ph(l.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nl=class extends tl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vr=4,qf=[.125,.215,.35,.446,.526,.582],Ps=20,Ec=new nl,Yf=new Gt,Ac=null,Cc=0,Rc=0,Ic=!1,Rs=(1+Math.sqrt(5))/2,pr=1/Rs,Zf=[new N(-Rs,pr,0),new N(Rs,pr,0),new N(-pr,0,Rs),new N(pr,0,Rs),new N(0,Rs,-pr),new N(0,Rs,pr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Cc,Rc),this._renderer.xr.enabled=Ic,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:No,format:Bn,colorSpace:zr,depthBuffer:!1},s=$f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y_(r)),this._blurMaterial=v_(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Ec)}_sceneToCubeUV(t,e,n,s){let a=new hn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,f=h.toneMapping;h.getClearColor(Yf),h.toneMapping=ls,h.autoClear=!1;let p=new mi({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),_=new ve(new Ns,p),M=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,M=!0):(p.color.copy(Yf),M=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(a.up.set(0,l[d],0),a.lookAt(u[d],0,0)):b===1?(a.up.set(0,0,l[d]),a.lookAt(0,u[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,u[d]));let v=this._cubeSize;Ra(s,b*v,d>2?v:0,v,v),h.setRenderTarget(s),M&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=c,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Er||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zf[(s-r-1)%Zf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new ve(this._lodPlanes[s],u),f=u.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ps-1),M=r/_,m=isFinite(r)?1+Math.floor(h*M):Ps;m>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ps}`);let d=[],b=0;for(let x=0;x<Ps;++x){let w=x/M,y=Math.exp(-w*w/2);d.push(y),x===0?b+=y:x<m&&(b+=2*y)}for(let x=0;x<d.length;x++)d[x]=d[x]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-n;let S=this._sizeLods[s],D=3*S*(s>v-vr?s-v+vr:0),C=4*(this._cubeSize-S);Ra(e,D,C,3*S,2*S),l.setRenderTarget(e),l.render(c,Ec)}};function y_(i){let t=[],e=[],n=[],s=i,r=i-vr+1+qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vr?l=qf[o-i+vr-1]:o===0&&(l=0),n.push(l);let u=1/(a-2),h=-u,c=1+u,f=[h,h,c,h,c,c,h,h,c,c,h,c],p=6,_=6,M=3,m=2,d=1,b=new Float32Array(M*_*p),v=new Float32Array(m*_*p),S=new Float32Array(d*_*p);for(let C=0;C<p;C++){let x=C%3*2/3-1,w=C>2?0:-1,y=[x,w,0,x+2/3,w,0,x+2/3,w+1,0,x,w,0,x+2/3,w+1,0,x,w+1,0];b.set(y,M*_*C),v.set(f,m*_*C);let g=[C,C,C,C,C,C];S.set(g,d*_*C)}let D=new Te;D.setAttribute("position",new re(b,M)),D.setAttribute("uv",new re(v,m)),D.setAttribute("faceIndex",new re(S,d)),t.push(D),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $f(i,t,e){let n=new Bi(i,t,e);return n.texture.mapping=Al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function v_(i,t,e){let n=new Float32Array(Ps),s=new N(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xu(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Jf(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Kf(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function xu(){return`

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
	`}function M_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,u=l===$c||l===Jc,h=l===Er||l===Ar;if(u||h){let c=t.get(a),f=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Lr(i)),c=u?e.fromEquirectangular(a,c):e.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,t.set(a,c),c.texture;if(c!==void 0)return c.texture;{let p=a.image;return u&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Lr(i)),c=u?e.fromEquirectangular(a):e.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,t.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let l=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function S_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function b_(i,t,e,n){let s={},r=new WeakMap;function o(c){let f=c.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let M=f.morphAttributes[_];for(let m=0,d=M.length;m<d;m++)t.remove(M[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(c,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(c){let f=c.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let p=c.morphAttributes;for(let _ in p){let M=p[_];for(let m=0,d=M.length;m<d;m++)t.update(M[m],i.ARRAY_BUFFER)}}function u(c){let f=[],p=c.index,_=c.attributes.position,M=0;if(p!==null){let b=p.array;M=p.version;for(let v=0,S=b.length;v<S;v+=3){let D=b[v+0],C=b[v+1],x=b[v+2];f.push(D,C,C,x,x,D)}}else if(_!==void 0){let b=_.array;M=_.version;for(let v=0,S=b.length/3-1;v<S;v+=3){let D=v+0,C=v+1,x=v+2;f.push(D,C,C,x,x,D)}}else return;let m=new(Yd(f)?Qa:ja)(f,1);m.version=M;let d=r.get(c);d&&t.remove(d),r.set(c,m)}function h(c){let f=r.get(c);if(f){let p=c.index;p!==null&&f.version<p.version&&u(c)}else u(c);return r.get(c)}return{get:a,update:l,getWireframeAttribute:h}}function w_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function u(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),e.update(p,n,_))}function h(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];e.update(m,n,1)}function c(f,p,_,M){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)u(f[d]/o,p[d],M[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,M,0,_);let d=0;for(let b=0;b<_;b++)d+=p[b]*M[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=c}function T_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,l){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==c){let y=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;p===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let S=a.attributes.position.count*v,D=1;S>t.maxTextureSize&&(D=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let C=new Float32Array(S*D*4*c),x=new $a(C,S,D,c);x.type=Qn,x.needsUpdate=!0;let w=v*4;for(let g=0;g<c;g++){let E=m[g],L=d[g],I=b[g],U=S*D*4*g;for(let H=0;H<E.count;H++){let V=H*w;p===!0&&(s.fromBufferAttribute(E,H),C[U+V+0]=s.x,C[U+V+1]=s.y,C[U+V+2]=s.z,C[U+V+3]=0),_===!0&&(s.fromBufferAttribute(L,H),C[U+V+4]=s.x,C[U+V+5]=s.y,C[U+V+6]=s.z,C[U+V+7]=0),M===!0&&(s.fromBufferAttribute(I,H),C[U+V+8]=s.x,C[U+V+9]=s.y,C[U+V+10]=s.z,C[U+V+11]=I.itemSize===4?s.w:1)}}f={count:c,texture:x,size:new ut(S,D)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<u.length;M++)p+=u[M];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function A_(i,t,e,n){let s=new WeakMap;function r(l){let u=n.render.frame,h=l.geometry,c=t.get(l,h);if(s.get(c)!==u&&(t.update(c),s.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return c}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var il=class extends fn{constructor(t,e,n,s,r,o,a,l,u,h=Sr){if(h!==Sr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Sr&&(n=Us),n===void 0&&h===Rr&&(n=Cr),super(null,s,r,o,a,l,h,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kd=new fn,jf=new il(1,1),jd=new $a,Qd=new Rh,tp=new el,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function C_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),He(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),He(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),He(e,n)}}function N_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jf.compareFunction=qd,r=jf):r=Kd,e.setTexture2D(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tp,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jd,s)}function Y_(i){switch(i){case 5126:return C_;case 35664:return R_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return z_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return k_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function Z_(i,t){i.uniform1fv(this.addr,t)}function $_(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function J_(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function K_(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function j_(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q_(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ty(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ey(i,t){i.uniform1iv(this.addr,t)}function ny(i,t){i.uniform2iv(this.addr,t)}function iy(i,t){i.uniform3iv(this.addr,t)}function sy(i,t){i.uniform4iv(this.addr,t)}function ry(i,t){i.uniform1uiv(this.addr,t)}function oy(i,t){i.uniform2uiv(this.addr,t)}function ay(i,t){i.uniform3uiv(this.addr,t)}function ly(i,t){i.uniform4uiv(this.addr,t)}function cy(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kd,r[o])}function hy(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qd,r[o])}function uy(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tp,r[o])}function fy(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jd,r[o])}function dy(i){switch(i){case 5126:return Z_;case 35664:return $_;case 35665:return J_;case 35666:return K_;case 35674:return j_;case 35675:return Q_;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y_(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dy(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function py(i,t,e){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),o=Pc.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){sd(e,u===void 0?new Lh(a,i,t):new Dh(a,i,t));break}else{let c=e.map[a];c===void 0&&(c=new Uh(a),sd(e,c)),e=c}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);py(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var my=37297,gy=0;function xy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var od=new Jt;function _y(i){se._getMatrix(od,se.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Cl:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xy(i.getShaderSource(t),o)}else return s}function yy(i,t){let e=_y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vy(i,t){let e;switch(t){case Xm:e="Linear";break;case qm:e="Reinhard";break;case Ym:e="Cineon";break;case cu:e="ACESFilmic";break;case $m:e="AgX";break;case Jm:e="Neutral";break;case Zm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ia=new N;function My(){se.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function by(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function po(i){return i!==""}function ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(i){return i.replace(Ty,Ay)}var Ey=new Map;function Ay(i,t){let e=jt[t];if(e===void 0){let n=Ey.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nh(e)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Cy,Ry)}function Ry(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Iy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Py(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Ar:t="ENVMAP_TYPE_CUBE";break;case Al:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ly(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ar&&(t="ENVMAP_MODE_REFRACTION"),t}function Dy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ud:t="ENVMAP_BLENDING_MULTIPLY";break;case Gm:t="ENVMAP_BLENDING_MIX";break;case Wm:t="ENVMAP_BLENDING_ADD";break}return t}function Uy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ny(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Iy(e),u=Py(e),h=Ly(e),c=Dy(e),f=Uy(e),p=Sy(e),_=by(r),M=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(po).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(po).join(`
`),d.length>0&&(d+=`
`)):(m=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),d=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?jt.tonemapping_pars_fragment:"",e.toneMapping!==ls?vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),My(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=Nh(o),o=ld(o,e),o=cd(o,e),a=Nh(a),a=ld(a,e),a=cd(a,e),o=hd(o),a=hd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=b+m+o,S=b+d+a,D=rd(s,s.VERTEX_SHADER,v),C=rd(s,s.FRAGMENT_SHADER,S);s.attachShader(M,D),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function x(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(M).trim(),I=s.getShaderInfoLog(D).trim(),U=s.getShaderInfoLog(C).trim(),H=!0,V=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,D,C);else{let O=ad(s,D,"vertex"),F=ad(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+O+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||U==="")&&(V=!1);V&&(E.diagnostics={runnable:H,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:d}})}s.deleteShader(D),s.deleteShader(C),w=new wr(s,M),y=wy(s,M)}let w;this.getUniforms=function(){return w===void 0&&x(this),w};let y;this.getAttributes=function(){return y===void 0&&x(this),y};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,my)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=C,this}var Fy=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zh(t),e.set(t,n)),n}},zh=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function zy(i,t,e,n,s,r,o){let a=new Ka,l=new Fh,u=new Set,h=[],c=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return u.add(y),y===0?"uv":`uv${y}`}function m(y,g,E,L,I){let U=L.fog,H=I.geometry,V=y.isMeshStandardMaterial?L.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||V),F=O&&O.mapping===Al?O.image.height:null,q=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,B=z!==void 0?z.length:0,Y=0;H.morphAttributes.position!==void 0&&(Y=1),H.morphAttributes.normal!==void 0&&(Y=2),H.morphAttributes.color!==void 0&&(Y=3);let $,X,nt,dt;if(q){let ie=hi[q];$=ie.vertexShader,X=ie.fragmentShader}else $=y.vertexShader,X=y.fragmentShader,l.update(y),nt=l.getVertexShaderID(y),dt=l.getFragmentShaderID(y);let J=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Rt=I.isInstancedMesh===!0,It=I.isBatchedMesh===!0,ne=!!y.map,st=!!y.matcap,pt=!!O,P=!!y.aoMap,yt=!!y.lightMap,ot=!!y.bumpMap,vt=!!y.normalMap,mt=!!y.displacementMap,zt=!!y.emissiveMap,_t=!!y.metalnessMap,R=!!y.roughnessMap,T=y.anisotropy>0,Z=y.clearcoat>0,tt=y.dispersion>0,rt=y.iridescence>0,et=y.sheen>0,Lt=y.transmission>0,Mt=T&&!!y.anisotropyMap,At=Z&&!!y.clearcoatMap,te=Z&&!!y.clearcoatNormalMap,ht=Z&&!!y.clearcoatRoughnessMap,Pt=rt&&!!y.iridescenceMap,Ot=rt&&!!y.iridescenceThicknessMap,Bt=et&&!!y.sheenColorMap,Ct=et&&!!y.sheenRoughnessMap,Kt=!!y.specularMap,qt=!!y.specularColorMap,de=!!y.specularIntensityMap,k=Lt&&!!y.transmissionMap,bt=Lt&&!!y.thicknessMap,Q=!!y.gradientMap,it=!!y.alphaMap,Tt=y.alphaTest>0,wt=!!y.alphaHash,Xt=!!y.extensions,xe=ls;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ne={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:X,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:It,batchingColor:It&&I._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&I.instanceColor!==null,instancingMorph:Rt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:zr,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:st,envMap:pt,envMapMode:pt&&O.mapping,envMapCubeUVHeight:F,aoMap:P,lightMap:yt,bumpMap:ot,normalMap:vt,displacementMap:f&&mt,emissiveMap:zt,normalMapObjectSpace:vt&&y.normalMapType===e0,normalMapTangentSpace:vt&&y.normalMapType===Xd,metalnessMap:_t,roughnessMap:R,anisotropy:T,anisotropyMap:Mt,clearcoat:Z,clearcoatMap:At,clearcoatNormalMap:te,clearcoatRoughnessMap:ht,dispersion:tt,iridescence:rt,iridescenceMap:Pt,iridescenceThicknessMap:Ot,sheen:et,sheenColorMap:Bt,sheenRoughnessMap:Ct,specularMap:Kt,specularColorMap:qt,specularIntensityMap:de,transmission:Lt,transmissionMap:k,thicknessMap:bt,gradientMap:Q,opaque:y.transparent===!1&&y.blending===as&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:Tt,alphaHash:wt,combine:y.combine,mapUv:ne&&M(y.map.channel),aoMapUv:P&&M(y.aoMap.channel),lightMapUv:yt&&M(y.lightMap.channel),bumpMapUv:ot&&M(y.bumpMap.channel),normalMapUv:vt&&M(y.normalMap.channel),displacementMapUv:mt&&M(y.displacementMap.channel),emissiveMapUv:zt&&M(y.emissiveMap.channel),metalnessMapUv:_t&&M(y.metalnessMap.channel),roughnessMapUv:R&&M(y.roughnessMap.channel),anisotropyMapUv:Mt&&M(y.anisotropyMap.channel),clearcoatMapUv:At&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:te&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&M(y.sheenRoughnessMap.channel),specularMapUv:Kt&&M(y.specularMap.channel),specularColorMapUv:qt&&M(y.specularColorMap.channel),specularIntensityMapUv:de&&M(y.specularIntensityMap.channel),transmissionMapUv:k&&M(y.transmissionMap.channel),thicknessMapUv:bt&&M(y.thicknessMap.channel),alphaMapUv:it&&M(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(vt||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(ne||it),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Y,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=u.has(1),Ne.vertexUv2s=u.has(2),Ne.vertexUv3s=u.has(3),u.clear(),Ne}function d(y){let g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)g.push(E),g.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(b(g,y),v(g,y),g.push(i.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function b(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function v(y,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){let g=_[y.type],E;if(g){let L=hi[g];E=A0.clone(L.uniforms)}else E=y.uniforms;return E}function D(y,g){let E;for(let L=0,I=h.length;L<I;L++){let U=h[L];if(U.cacheKey===g){E=U,++E.usedTimes;break}}return E===void 0&&(E=new Ny(i,g,y,r),h.push(E)),E}function C(y){if(--y.usedTimes===0){let g=h.indexOf(y);h[g]=h[h.length-1],h.pop(),y.destroy()}}function x(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:C,releaseShaderCache:x,programs:h,dispose:w}}function Oy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function By(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(c,f,p,_,M,m){let d=i[t];return d===void 0?(d={id:c.id,object:c,geometry:f,material:p,groupOrder:_,renderOrder:c.renderOrder,z:M,group:m},i[t]=d):(d.id=c.id,d.object=c,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=c.renderOrder,d.z=M,d.group=m),t++,d}function a(c,f,p,_,M,m){let d=o(c,f,p,_,M,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(c,f,p,_,M,m){let d=o(c,f,p,_,M,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function u(c,f){e.length>1&&e.sort(c||By),n.length>1&&n.sort(f||fd),s.length>1&&s.sort(f||fd)}function h(){for(let c=t,f=i.length;c<f;c++){let p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function ky(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Gt};break;case"SpotLight":e={position:new N,direction:new N,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gy=0;function Wy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xy(i){let t=new Vy,e=Hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new N);let s=new N,r=new Wt,o=new Wt;function a(u){let h=0,c=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,M=0,m=0,d=0,b=0,v=0,S=0,D=0,C=0,x=0;u.sort(Wy);for(let y=0,g=u.length;y<g;y++){let E=u[y],L=E.color,I=E.intensity,U=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*I,c+=L.g*I,f+=L.b*I;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],I);x++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,F=e.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=E.shadow.matrix,b++}n.directional[p]=V,p++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(L).multiplyScalar(I),V.distance=U,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[M]=V;let O=E.shadow;if(E.map&&(n.spotLightMap[D]=E.map,D++,O.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[M]=O.matrix,E.castShadow){let F=e.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[M]=F,n.spotShadowMap[M]=H,S++}M++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(L).multiplyScalar(I),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=V,m++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let O=E.shadow,F=e.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[_]=F,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=E.shadow.matrix,v++}n.point[_]=V,_++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(I),V.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[d]=V,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=c,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==p||w.pointLength!==_||w.spotLength!==M||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==b||w.numPointShadows!==v||w.numSpotShadows!==S||w.numSpotMaps!==D||w.numLightProbes!==x)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=m,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=x,w.directionalLength=p,w.pointLength=_,w.spotLength=M,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=b,w.numPointShadows=v,w.numSpotShadows=S,w.numSpotMaps=D,w.numLightProbes=x,n.version=Gy++)}function l(u,h){let c=0,f=0,p=0,_=0,M=0,m=h.matrixWorldInverse;for(let d=0,b=u.length;d<b;d++){let v=u[d];if(v.isDirectionalLight){let S=n.directional[c];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),c++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=n.hemi[M];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),M++}}}return{setup:a,setupView:l,state:n}}function pd(i){let t=new Xy(i),e=[],n=[];function s(h){u.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pd(i),t.set(s,[a])):r>=o.length?(a=new pd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Oh=class extends us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bh=class extends us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`;function $y(i,t,e){let n=new So,s=new ut,r=new ut,o=new ae,a=new Oh({depthPacking:t0}),l=new Bh,u={},h=e.maxTextureSize,c={[cs]:je,[je]:cs,[un]:un},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Yy,fragmentShader:Zy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new Te;_.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ve(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dd;let d=this.type;this.render=function(C,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),g=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(os),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=d!==Ui&&this.type===Ui,U=d===Ui&&this.type!==Ui;for(let H=0,V=C.length;H<V;H++){let O=C[H],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();if(s.multiply(q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,F.mapSize.y=r.y)),F.map===null||I===!0||U===!0){let B=this.type!==Ui?{minFilter:Ln,magFilter:Ln}:{};F.map!==null&&F.map.dispose(),F.map=new Bi(s.x,s.y,B),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let z=F.getViewportCount();for(let B=0;B<z;B++){let Y=F.getViewport(B);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(o),F.updateMatrices(O,B),n=F.getFrustum(),S(x,w,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Ui&&b(F,w),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,g,E)};function b(C,x){let w=t.update(M);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Bi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,M,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(x,null,w,p,M,null)}function v(C,x,w,y){let g=null,E=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)g=E;else if(g=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let L=g.uuid,I=x.uuid,U=u[L];U===void 0&&(U={},u[L]=U);let H=U[I];H===void 0&&(H=g.clone(),U[I]=H,x.addEventListener("dispose",D)),g=H}if(g.visible=x.visible,g.wireframe=x.wireframe,y===Ui?g.side=x.shadowSide!==null?x.shadowSide:x.side:g.side=x.shadowSide!==null?x.shadowSide:c[x.side],g.alphaMap=x.alphaMap,g.alphaTest=x.alphaTest,g.map=x.map,g.clipShadows=x.clipShadows,g.clippingPlanes=x.clippingPlanes,g.clipIntersection=x.clipIntersection,g.displacementMap=x.displacementMap,g.displacementScale=x.displacementScale,g.displacementBias=x.displacementBias,g.wireframeLinewidth=x.wireframeLinewidth,g.linewidth=x.linewidth,w.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let L=i.properties.get(g);L.light=w}return g}function S(C,x,w,y,g){if(C.visible===!1)return;if(C.layers.test(x.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&g===Ui)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let I=t.update(C),U=C.material;if(Array.isArray(U)){let H=I.groups;for(let V=0,O=H.length;V<O;V++){let F=H[V],q=U[F.materialIndex];if(q&&q.visible){let z=v(C,q,y,g);C.onBeforeShadow(i,C,x,w,I,z,F),i.renderBufferDirect(w,null,I,z,C,F),C.onAfterShadow(i,C,x,w,I,z,F)}}}else if(U.visible){let H=v(C,U,y,g);C.onBeforeShadow(i,C,x,w,I,H,null),i.renderBufferDirect(w,null,I,H,C,null),C.onAfterShadow(i,C,x,w,I,H,null)}}let L=C.children;for(let I=0,U=L.length;I<U;I++)S(L[I],x,w,y,g)}function D(C){C.target.removeEventListener("dispose",D);for(let w in u){let y=u[w],g=C.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}var Jy={[Hc]:Gc,[Wc]:Yc,[Xc]:Zc,[Tr]:qc,[Gc]:Hc,[Yc]:Wc,[Zc]:Xc,[qc]:Tr};function Ky(i,t){function e(){let k=!1,bt=new ae,Q=null,it=new ae(0,0,0,0);return{setMask:function(Tt){Q!==Tt&&!k&&(i.colorMask(Tt,Tt,Tt,Tt),Q=Tt)},setLocked:function(Tt){k=Tt},setClear:function(Tt,wt,Xt,xe,Ne){Ne===!0&&(Tt*=xe,wt*=xe,Xt*=xe),bt.set(Tt,wt,Xt,xe),it.equals(bt)===!1&&(i.clearColor(Tt,wt,Xt,xe),it.copy(bt))},reset:function(){k=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let k=!1,bt=!1,Q=null,it=null,Tt=null;return{setReversed:function(wt){if(bt!==wt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let xe=Tt;Tt=null,this.setClear(xe)}bt=wt},getReversed:function(){return bt},setTest:function(wt){wt?J(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(wt){Q!==wt&&!k&&(i.depthMask(wt),Q=wt)},setFunc:function(wt){if(bt&&(wt=Jy[wt]),it!==wt){switch(wt){case Hc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=wt}},setLocked:function(wt){k=wt},setClear:function(wt){Tt!==wt&&(bt&&(wt=1-wt),i.clearDepth(wt),Tt=wt)},reset:function(){k=!1,Q=null,it=null,Tt=null,bt=!1}}}function s(){let k=!1,bt=null,Q=null,it=null,Tt=null,wt=null,Xt=null,xe=null,Ne=null;return{setTest:function(ie){k||(ie?J(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(ie){bt!==ie&&!k&&(i.stencilMask(ie),bt=ie)},setFunc:function(ie,Zn,Ai){(Q!==ie||it!==Zn||Tt!==Ai)&&(i.stencilFunc(ie,Zn,Ai),Q=ie,it=Zn,Tt=Ai)},setOp:function(ie,Zn,Ai){(wt!==ie||Xt!==Zn||xe!==Ai)&&(i.stencilOp(ie,Zn,Ai),wt=ie,Xt=Zn,xe=Ai)},setLocked:function(ie){k=ie},setClear:function(ie){Ne!==ie&&(i.clearStencil(ie),Ne=ie)},reset:function(){k=!1,bt=null,Q=null,it=null,Tt=null,wt=null,Xt=null,xe=null,Ne=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,u=new WeakMap,h={},c={},f=new WeakMap,p=[],_=null,M=!1,m=null,d=null,b=null,v=null,S=null,D=null,C=null,x=new Gt(0,0,0),w=0,y=!1,g=null,E=null,L=null,I=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=O>=2);let q=null,z={},B=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),$=new ae().fromArray(B),X=new ae().fromArray(Y);function nt(k,bt,Q,it){let Tt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(k,wt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Q;Xt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(bt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return wt}let dt={};dt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Tr),ot(!1),vt(xf),J(i.CULL_FACE),P(os);function J(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function xt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Rt(k,bt){return c[k]!==bt?(i.bindFramebuffer(k,bt),c[k]=bt,k===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=bt),k===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function It(k,bt){let Q=p,it=!1;if(k){Q=f.get(bt),Q===void 0&&(Q=[],f.set(bt,Q));let Tt=k.textures;if(Q.length!==Tt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Xt=Tt.length;wt<Xt;wt++)Q[wt]=i.COLOR_ATTACHMENT0+wt;Q.length=Tt.length,it=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,it=!0);it&&i.drawBuffers(Q)}function ne(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let st={[Is]:i.FUNC_ADD,[Em]:i.FUNC_SUBTRACT,[Am]:i.FUNC_REVERSE_SUBTRACT};st[Cm]=i.MIN,st[Rm]=i.MAX;let pt={[Im]:i.ZERO,[Pm]:i.ONE,[Lm]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[Om]:i.SRC_ALPHA_SATURATE,[Fm]:i.DST_COLOR,[Um]:i.DST_ALPHA,[Dm]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[zm]:i.ONE_MINUS_DST_COLOR,[Nm]:i.ONE_MINUS_DST_ALPHA,[Bm]:i.CONSTANT_COLOR,[km]:i.ONE_MINUS_CONSTANT_COLOR,[Vm]:i.CONSTANT_ALPHA,[Hm]:i.ONE_MINUS_CONSTANT_ALPHA};function P(k,bt,Q,it,Tt,wt,Xt,xe,Ne,ie){if(k===os){M===!0&&(xt(i.BLEND),M=!1);return}if(M===!1&&(J(i.BLEND),M=!0),k!==Tm){if(k!==m||ie!==y){if((d!==Is||S!==Is)&&(i.blendEquation(i.FUNC_ADD),d=Is,S=Is),ie)switch(k){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFunc(i.ONE,i.ONE);break;case _f:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _f:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,v=null,D=null,C=null,x.set(0,0,0),w=0,m=k,y=ie}return}Tt=Tt||bt,wt=wt||Q,Xt=Xt||it,(bt!==d||Tt!==S)&&(i.blendEquationSeparate(st[bt],st[Tt]),d=bt,S=Tt),(Q!==b||it!==v||wt!==D||Xt!==C)&&(i.blendFuncSeparate(pt[Q],pt[it],pt[wt],pt[Xt]),b=Q,v=it,D=wt,C=Xt),(xe.equals(x)===!1||Ne!==w)&&(i.blendColor(xe.r,xe.g,xe.b,Ne),x.copy(xe),w=Ne),m=k,y=!1}function yt(k,bt){k.side===un?xt(i.CULL_FACE):J(i.CULL_FACE);let Q=k.side===je;bt&&(Q=!Q),ot(Q),k.blending===as&&k.transparent===!1?P(os):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let it=k.stencilWrite;a.setTest(it),it&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(k){g!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),g=k)}function vt(k){k!==bm?(J(i.CULL_FACE),k!==E&&(k===xf?i.cullFace(i.BACK):k===wm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),E=k}function mt(k){k!==L&&(V&&i.lineWidth(k),L=k)}function zt(k,bt,Q){k?(J(i.POLYGON_OFFSET_FILL),(I!==bt||U!==Q)&&(i.polygonOffset(bt,Q),I=bt,U=Q)):xt(i.POLYGON_OFFSET_FILL)}function _t(k){k?J(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+H-1),q!==k&&(i.activeTexture(k),q=k)}function T(k,bt,Q){Q===void 0&&(q===null?Q=i.TEXTURE0+H-1:Q=q);let it=z[Q];it===void 0&&(it={type:void 0,texture:void 0},z[Q]=it),(it.type!==k||it.texture!==bt)&&(q!==Q&&(i.activeTexture(Q),q=Q),i.bindTexture(k,bt||dt[k]),it.type=k,it.texture=bt)}function Z(){let k=z[q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(k){$.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function Ct(k){X.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function Kt(k,bt){let Q=u.get(bt);Q===void 0&&(Q=new WeakMap,u.set(bt,Q));let it=Q.get(k);it===void 0&&(it=i.getUniformBlockIndex(bt,k.name),Q.set(k,it))}function qt(k,bt){let it=u.get(bt).get(k);l.get(bt)!==it&&(i.uniformBlockBinding(bt,it,k.__bindingPointIndex),l.set(bt,it))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,z={},c={},f=new WeakMap,p=[],_=null,M=!1,m=null,d=null,b=null,v=null,S=null,D=null,C=null,x=new Gt(0,0,0),w=0,y=!1,g=null,E=null,L=null,I=null,U=null,$.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:xt,bindFramebuffer:Rt,drawBuffers:It,useProgram:ne,setBlending:P,setMaterial:yt,setFlipSided:ot,setCullFace:vt,setLineWidth:mt,setPolygonOffset:zt,setScissorTest:_t,activeTexture:R,bindTexture:T,unbindTexture:Z,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:Pt,texImage3D:Ot,updateUBOMapping:Kt,uniformBlockBinding:qt,texStorage2D:te,texStorage3D:ht,texSubImage2D:et,texSubImage3D:Lt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:At,scissor:Bt,viewport:Ct,reset:de}}function md(i,t,e,n){let s=jy(n);switch(e){case Bd:return i*t;case Vd:return i*t;case Hd:return i*t*2;case du:return i*t/s.components*s.byteLength;case pu:return i*t/s.components*s.byteLength;case Gd:return i*t*2/s.components*s.byteLength;case mu:return i*t*2/s.components*s.byteLength;case kd:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case gu:return i*t*4/s.components*s.byteLength;case ka:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:case eh:return Math.max(i,16)*Math.max(t,8)/4;case jc:case th:return Math.max(i,8)*Math.max(t,8)/2;case nh:case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wa:case yh:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wd:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jy(i){switch(i){case Oi:case Fd:return{byteLength:1,components:1};case Mo:case zd:case No:return{byteLength:2,components:1};case uu:case fu:return{byteLength:2,components:4};case Us:case hu:case Qn:return{byteLength:4,components:1};case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ut,h=new WeakMap,c,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return p?new OffscreenCanvas(R,T):Ya("canvas")}function M(R,T,Z){let tt=1,rt=_t(R);if((rt.width>Z||rt.height>Z)&&(tt=Z/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let et=Math.floor(tt*rt.width),Lt=Math.floor(tt*rt.height);c===void 0&&(c=_(et,Lt));let Mt=T?_(et,Lt):c;return Mt.width=et,Mt.height=Lt,Mt.getContext("2d").drawImage(R,0,0,et,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Lt+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,T,Z,tt,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let et=T;if(T===i.RED&&(Z===i.FLOAT&&(et=i.R32F),Z===i.HALF_FLOAT&&(et=i.R16F),Z===i.UNSIGNED_BYTE&&(et=i.R8)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.R8UI),Z===i.UNSIGNED_SHORT&&(et=i.R16UI),Z===i.UNSIGNED_INT&&(et=i.R32UI),Z===i.BYTE&&(et=i.R8I),Z===i.SHORT&&(et=i.R16I),Z===i.INT&&(et=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(et=i.RG32F),Z===i.HALF_FLOAT&&(et=i.RG16F),Z===i.UNSIGNED_BYTE&&(et=i.RG8)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RG8UI),Z===i.UNSIGNED_SHORT&&(et=i.RG16UI),Z===i.UNSIGNED_INT&&(et=i.RG32UI),Z===i.BYTE&&(et=i.RG8I),Z===i.SHORT&&(et=i.RG16I),Z===i.INT&&(et=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Z===i.UNSIGNED_INT&&(et=i.RGB32UI),Z===i.BYTE&&(et=i.RGB8I),Z===i.SHORT&&(et=i.RGB16I),Z===i.INT&&(et=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Z===i.UNSIGNED_INT&&(et=i.RGBA32UI),Z===i.BYTE&&(et=i.RGBA8I),Z===i.SHORT&&(et=i.RGBA16I),Z===i.INT&&(et=i.RGBA32I)),T===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),T===i.RGBA){let Lt=rt?Cl:se.getTransfer(tt);Z===i.FLOAT&&(et=i.RGBA32F),Z===i.HALF_FLOAT&&(et=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(et=Lt===pe?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function S(R,T){let Z;return R?T===null||T===Us||T===Cr?Z=i.DEPTH24_STENCIL8:T===Qn?Z=i.DEPTH32F_STENCIL8:T===Mo&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Us||T===Cr?Z=i.DEPTH_COMPONENT24:T===Qn?Z=i.DEPTH_COMPONENT32F:T===Mo&&(Z=i.DEPTH_COMPONENT16),Z}function D(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ln&&R.minFilter!==fi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=R.target;T.removeEventListener("dispose",C),w(T),T.isVideoTexture&&h.delete(T)}function x(R){let T=R.target;T.removeEventListener("dispose",x),g(T)}function w(R){let T=n.get(R);if(T.__webglInit===void 0)return;let Z=R.source,tt=f.get(Z);if(tt){let rt=tt[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(R),Object.keys(tt).length===0&&f.delete(Z)}n.remove(R)}function y(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let Z=R.source,tt=f.get(Z);delete tt[T.__cacheKey],o.memory.textures--}function g(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let rt=0;rt<T.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[tt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Z=R.textures;for(let tt=0,rt=Z.length;tt<rt;tt++){let et=n.get(Z[tt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(Z[tt])}n.remove(R)}let E=0;function L(){E=0}function I(){let R=E;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function U(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function H(R,T){let Z=n.get(R);if(R.isVideoTexture&&mt(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){let tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,R,T);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function V(R,T){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){X(Z,R,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function O(R,T){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){X(Z,R,T);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function F(R,T){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){nt(Z,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let q={[vo]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[Kc]:i.MIRRORED_REPEAT},z={[Ln]:i.NEAREST,[jm]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[nc]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},B={[n0]:i.NEVER,[l0]:i.ALWAYS,[i0]:i.LESS,[qd]:i.LEQUAL,[s0]:i.EQUAL,[a0]:i.GEQUAL,[r0]:i.GREATER,[o0]:i.NOTEQUAL};function Y(R,T){if(T.type===Qn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===fi||T.magFilter===nc||T.magFilter===ha||T.magFilter===Ds||T.minFilter===fi||T.minFilter===nc||T.minFilter===ha||T.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,q[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,q[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,q[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,z[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,z[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,B[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ln||T.minFilter!==ha&&T.minFilter!==Ds||T.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $(R,T){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C));let tt=T.source,rt=f.get(tt);rt===void 0&&(rt={},f.set(tt,rt));let et=U(T);if(et!==R.__cacheKey){rt[et]===void 0&&(rt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),rt[et].usedTimes++;let Lt=rt[R.__cacheKey];Lt!==void 0&&(rt[R.__cacheKey].usedTimes--,Lt.usedTimes===0&&y(T)),R.__cacheKey=et,R.__webglTexture=rt[et].texture}return Z}function X(R,T,Z){let tt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=i.TEXTURE_3D);let rt=$(R,T),et=T.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+Z);let Lt=n.get(et);if(et.version!==Lt.__version||rt===!0){e.activeTexture(i.TEXTURE0+Z);let Mt=se.getPrimaries(se.workingColorSpace),At=T.colorSpace===ss?null:se.getPrimaries(T.colorSpace),te=T.colorSpace===ss||Mt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ht=M(T.image,!1,s.maxTextureSize);ht=zt(T,ht);let Pt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),Bt=v(T.internalFormat,Pt,Ot,T.colorSpace,T.isVideoTexture);Y(tt,T);let Ct,Kt=T.mipmaps,qt=T.isVideoTexture!==!0,de=Lt.__version===void 0||rt===!0,k=et.dataReady,bt=D(T,ht);if(T.isDepthTexture)Bt=S(T.format===Rr,T.type),de&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Bt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Pt,Ot,null));else if(T.isDataTexture)if(Kt.length>0){qt&&de&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,Kt[0].width,Kt[0].height);for(let Q=0,it=Kt.length;Q<it;Q++)Ct=Kt[Q],qt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,Pt,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,Q,Bt,Ct.width,Ct.height,0,Pt,Ot,Ct.data);T.generateMipmaps=!1}else qt?(de&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,ht.width,ht.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Pt,Ot,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Pt,Ot,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Bt,Kt[0].width,Kt[0].height,ht.depth);for(let Q=0,it=Kt.length;Q<it;Q++)if(Ct=Kt[Q],T.format!==Bn)if(Pt!==null)if(qt){if(k)if(T.layerUpdates.size>0){let Tt=md(Ct.width,Ct.height,T.format,T.type);for(let wt of T.layerUpdates){let Xt=Ct.data.subarray(wt*Tt/Ct.data.BYTES_PER_ELEMENT,(wt+1)*Tt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,wt,Ct.width,Ct.height,1,Pt,Xt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,ht.depth,Pt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Bt,Ct.width,Ct.height,ht.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,ht.depth,Pt,Ot,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Bt,Ct.width,Ct.height,ht.depth,0,Pt,Ot,Ct.data)}else{qt&&de&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,Kt[0].width,Kt[0].height);for(let Q=0,it=Kt.length;Q<it;Q++)Ct=Kt[Q],T.format!==Bn?Pt!==null?qt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,Pt,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,Q,Bt,Ct.width,Ct.height,0,Pt,Ot,Ct.data)}else if(T.isDataArrayTexture)if(qt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Bt,ht.width,ht.height,ht.depth),k)if(T.layerUpdates.size>0){let Q=md(ht.width,ht.height,T.format,T.type);for(let it of T.layerUpdates){let Tt=ht.data.subarray(it*Q/ht.data.BYTES_PER_ELEMENT,(it+1)*Q/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,Pt,Ot,Tt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Pt,Ot,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ht.width,ht.height,ht.depth,0,Pt,Ot,ht.data);else if(T.isData3DTexture)qt?(de&&e.texStorage3D(i.TEXTURE_3D,bt,Bt,ht.width,ht.height,ht.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Pt,Ot,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ht.width,ht.height,ht.depth,0,Pt,Ot,ht.data);else if(T.isFramebufferTexture){if(de)if(qt)e.texStorage2D(i.TEXTURE_2D,bt,Bt,ht.width,ht.height);else{let Q=ht.width,it=ht.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Bt,Q,it,0,Pt,Ot,null),Q>>=1,it>>=1}}else if(Kt.length>0){if(qt&&de){let Q=_t(Kt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Bt,Q.width,Q.height)}for(let Q=0,it=Kt.length;Q<it;Q++)Ct=Kt[Q],qt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt,Ot,Ct):e.texImage2D(i.TEXTURE_2D,Q,Bt,Pt,Ot,Ct);T.generateMipmaps=!1}else if(qt){if(de){let Q=_t(ht);e.texStorage2D(i.TEXTURE_2D,bt,Bt,Q.width,Q.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Ot,ht)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Pt,Ot,ht);m(T)&&d(tt),Lt.__version=et.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function nt(R,T,Z){if(T.image.length!==6)return;let tt=$(R,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Z);let et=n.get(rt);if(rt.version!==et.__version||tt===!0){e.activeTexture(i.TEXTURE0+Z);let Lt=se.getPrimaries(se.workingColorSpace),Mt=T.colorSpace===ss?null:se.getPrimaries(T.colorSpace),At=T.colorSpace===ss||Lt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let te=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let it=0;it<6;it++)!te&&!ht?Pt[it]=M(T.image[it],!0,s.maxCubemapSize):Pt[it]=ht?T.image[it].image:T.image[it],Pt[it]=zt(T,Pt[it]);let Ot=Pt[0],Bt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),Kt=v(T.internalFormat,Bt,Ct,T.colorSpace),qt=T.isVideoTexture!==!0,de=et.__version===void 0||tt===!0,k=rt.dataReady,bt=D(T,Ot);Y(i.TEXTURE_CUBE_MAP,T);let Q;if(te){qt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Kt,Ot.width,Ot.height);for(let it=0;it<6;it++){Q=Pt[it].mipmaps;for(let Tt=0;Tt<Q.length;Tt++){let wt=Q[Tt];T.format!==Bn?Bt!==null?qt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,wt.width,wt.height,Bt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,wt.width,wt.height,Bt,Ct,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Kt,wt.width,wt.height,0,Bt,Ct,wt.data)}}}else{if(Q=T.mipmaps,qt&&de){Q.length>0&&bt++;let it=_t(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Kt,it.width,it.height)}for(let it=0;it<6;it++)if(ht){qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Pt[it].width,Pt[it].height,Bt,Ct,Pt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,Pt[it].width,Pt[it].height,0,Bt,Ct,Pt[it].data);for(let Tt=0;Tt<Q.length;Tt++){let Xt=Q[Tt].image[it].image;qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Xt.width,Xt.height,Bt,Ct,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Kt,Xt.width,Xt.height,0,Bt,Ct,Xt.data)}}else{qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Bt,Ct,Pt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,Bt,Ct,Pt[it]);for(let Tt=0;Tt<Q.length;Tt++){let wt=Q[Tt];qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Bt,Ct,wt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Kt,Bt,Ct,wt.image[it])}}}m(T)&&d(i.TEXTURE_CUBE_MAP),et.__version=rt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function dt(R,T,Z,tt,rt,et){let Lt=r.convert(Z.format,Z.colorSpace),Mt=r.convert(Z.type),At=v(Z.internalFormat,Lt,Mt,Z.colorSpace),te=n.get(T),ht=n.get(Z);if(ht.__renderTarget=T,!te.__hasExternalTextures){let Pt=Math.max(1,T.width>>et),Ot=Math.max(1,T.height>>et);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,At,Pt,Ot,T.depth,0,Lt,Mt,null):e.texImage2D(rt,et,At,Pt,Ot,0,Lt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,rt,ht.__webglTexture,0,ot(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,rt,ht.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(R,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let tt=T.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,et=S(T.stencilBuffer,rt),Lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=ot(T);vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,et,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,R)}else{let tt=T.textures;for(let rt=0;rt<tt.length;rt++){let et=tt[rt],Lt=r.convert(et.format,et.colorSpace),Mt=r.convert(et.type),At=v(et.internalFormat,Lt,Mt,et.colorSpace),te=ot(T);Z&&vt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,At,T.width,T.height):vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,At,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,At,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(T.depthTexture);tt.__renderTarget=T,(!tt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let rt=tt.__webglTexture,et=ot(T);if(T.depthTexture.format===Sr)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(T.depthTexture.format===Rr)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Rt(R){let T=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=tt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");xt(T.__webglFramebuffer,R)}else if(Z){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=i.createRenderbuffer(),J(T.__webglDepthbuffer[tt],R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,T,Z){let tt=n.get(R);T!==void 0&&dt(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Rt(R)}function ne(R){let T=R.texture,Z=n.get(R),tt=n.get(T);R.addEventListener("dispose",x);let rt=R.textures,et=R.isWebGLCubeRenderTarget===!0,Lt=rt.length>1;if(Lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=T.version,o.memory.textures++),et){Z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Mt]=[];for(let At=0;At<T.mipmaps.length;At++)Z.__webglFramebuffer[Mt][At]=i.createFramebuffer()}else Z.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)Z.__webglFramebuffer[Mt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let Mt=0,At=rt.length;Mt<At;Mt++){let te=n.get(rt[Mt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<rt.length;Mt++){let At=rt[Mt];Z.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt]);let te=r.convert(At.format,At.colorSpace),ht=r.convert(At.type),Pt=v(At.internalFormat,te,ht,At.colorSpace,R.isXRRenderTarget===!0),Ot=ot(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),J(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Y(i.TEXTURE_CUBE_MAP,T);for(let Mt=0;Mt<6;Mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)dt(Z.__webglFramebuffer[Mt][At],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,At);else dt(Z.__webglFramebuffer[Mt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(T)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let Mt=0,At=rt.length;Mt<At;Mt++){let te=rt[Mt],ht=n.get(te);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Y(i.TEXTURE_2D,te),dt(Z.__webglFramebuffer,R,te,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m(te)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,tt.__webglTexture),Y(Mt,T),T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)dt(Z.__webglFramebuffer[At],R,T,i.COLOR_ATTACHMENT0,Mt,At);else dt(Z.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Mt,0);m(T)&&d(Mt),e.unbindTexture()}R.depthBuffer&&Rt(R)}function st(R){let T=R.textures;for(let Z=0,tt=T.length;Z<tt;Z++){let rt=T[Z];if(m(rt)){let et=b(R),Lt=n.get(rt).__webglTexture;e.bindTexture(et,Lt),d(et),e.unbindTexture()}}}let pt=[],P=[];function yt(R){if(R.samples>0){if(vt(R)===!1){let T=R.textures,Z=R.width,tt=R.height,rt=i.COLOR_BUFFER_BIT,et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(R),Mt=T.length>1;if(Mt)for(let At=0;At<T.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let At=0;At<T.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let te=n.get(T[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,Z,tt,0,0,Z,tt,rt,i.NEAREST),l===!0&&(pt.length=0,P.length=0,pt.push(i.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.resolveDepthBuffer===!1&&(pt.push(et),P.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let At=0;At<T.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let te=n.get(T[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ot(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function zt(R,T){let Z=R.colorSpace,tt=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==zr&&Z!==ss&&(se.getTransfer(Z)===pe?(tt!==Bn||rt!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function _t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=It,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=vt}function tv(i,t){function e(n,s=ss){let r,o=se.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fd)return i.BYTE;if(n===zd)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===hu)return i.INT;if(n===Us)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===No)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===kd)return i.RGB;if(n===Bn)return i.RGBA;if(n===Vd)return i.LUMINANCE;if(n===Hd)return i.LUMINANCE_ALPHA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===du)return i.RED;if(n===pu)return i.RED_INTEGER;if(n===Gd)return i.RG;if(n===mu)return i.RG_INTEGER;if(n===gu)return i.RGBA_INTEGER;if(n===ka||n===Va||n===Ha||n===Ga)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jc||n===Qc||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ah)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ch)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ph)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_h)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===yh||n===vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wd||n===Mh||n===Sh||n===bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kh=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Tn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ev={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(u,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],f=h.position.distanceTo(c.position),p=.02,_=.005;u.inputState.pinching&&f>p+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=p-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Pr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends hs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,h=null,c=null,f=null,p=null,_=null,M=new Vh,m=e.getContextAttributes(),d=null,b=null,v=[],S=[],D=new ut,C=null,x=new hn;x.viewport=new ae;let w=new hn;w.viewport=new ae;let y=[x,w],g=new kh,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=v[X];return nt===void 0&&(nt=new mo,v[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=v[X];return nt===void 0&&(nt=new mo,v[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=v[X];return nt===void 0&&(nt=new mo,v[X]=nt),nt.getHandSpace()};function I(X){let nt=S.indexOf(X.inputSource);if(nt===-1)return;let dt=v[nt];dt!==void 0&&(dt.update(X.inputSource,X.frame,u||o),dt.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let X=0;X<v.length;X++){let nt=S[X];nt!==null&&(S[X]=null,v[X].disconnect(nt))}E=null,L=null,M.reset(),t.setRenderTarget(d),p=null,f=null,c=null,s=null,b=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return c},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Bi(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,dt=null,J=null;m.depth&&(J=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Rr:Sr,dt=m.stencil?Cr:Us);let xt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};c=new XRWebGLBinding(s,e),f=c.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Bi(f.textureWidth,f.textureHeight,{format:Bn,type:Oi,depthTexture:new il(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function H(X){for(let nt=0;nt<X.removed.length;nt++){let dt=X.removed[nt],J=S.indexOf(dt);J>=0&&(S[J]=null,v[J].disconnect(dt))}for(let nt=0;nt<X.added.length;nt++){let dt=X.added[nt],J=S.indexOf(dt);if(J===-1){for(let Rt=0;Rt<v.length;Rt++)if(Rt>=S.length){S.push(dt),J=Rt;break}else if(S[Rt]===null){S[Rt]=dt,J=Rt;break}if(J===-1)break}let xt=v[J];xt&&xt.connect(dt)}}let V=new N,O=new N;function F(X,nt,dt){V.setFromMatrixPosition(nt.matrixWorld),O.setFromMatrixPosition(dt.matrixWorld);let J=V.distanceTo(O),xt=nt.projectionMatrix.elements,Rt=dt.projectionMatrix.elements,It=xt[14]/(xt[10]-1),ne=xt[14]/(xt[10]+1),st=(xt[9]+1)/xt[5],pt=(xt[9]-1)/xt[5],P=(xt[8]-1)/xt[0],yt=(Rt[8]+1)/Rt[0],ot=It*P,vt=It*yt,mt=J/(-P+yt),zt=mt*-P;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(zt),X.translateZ(mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xt[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let _t=It+mt,R=ne+mt,T=ot-zt,Z=vt+(J-zt),tt=st*ne/R*_t,rt=pt*ne/R*_t;X.projectionMatrix.makePerspective(T,Z,tt,rt,_t,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,dt=X.far;M.texture!==null&&(M.depthNear>0&&(nt=M.depthNear),M.depthFar>0&&(dt=M.depthFar)),g.near=w.near=x.near=nt,g.far=w.far=x.far=dt,(E!==g.near||L!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),E=g.near,L=g.far),x.layers.mask=X.layers.mask|2,w.layers.mask=X.layers.mask|4,g.layers.mask=x.layers.mask|w.layers.mask;let J=X.parent,xt=g.cameras;q(g,J);for(let Rt=0;Rt<xt.length;Rt++)q(xt[Rt],J);xt.length===2?F(g,x,w):g.projectionMatrix.copy(x.projectionMatrix),z(X,g,J)};function z(X,nt,dt){dt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(dt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Eh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(g)};let B=null;function Y(X,nt){if(h=nt.getViewerPose(u||o),_=nt,h!==null){let dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let J=!1;dt.length!==g.cameras.length&&(g.cameras.length=0,J=!0);for(let Rt=0;Rt<dt.length;Rt++){let It=dt[Rt],ne=null;if(p!==null)ne=p.getViewport(It);else{let pt=c.getViewSubImage(f,It);ne=pt.viewport,Rt===0&&(t.setRenderTargetTextures(b,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(b))}let st=y[Rt];st===void 0&&(st=new hn,st.layers.enable(Rt),st.viewport=new ae,y[Rt]=st),st.matrix.fromArray(It.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(It.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ne.x,ne.y,ne.width,ne.height),Rt===0&&(g.matrix.copy(st.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),J===!0&&g.cameras.push(st)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let Rt=c.getDepthInformation(dt[0]);Rt&&Rt.isValid&&Rt.texture&&M.init(t,Rt,s.renderState)}}for(let dt=0;dt<v.length;dt++){let J=S[dt],xt=v[dt];J!==null&&xt!==void 0&&xt.update(J,nt,u||o)}B&&B(X,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),_=null}let $=new Jd;$.setAnimationLoop(Y),this.setAnimationLoop=function(X){B=X},this.dispose=function(){}}},Cs=new Vn,sv=new Wt;function rv(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,$d(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,v,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),c(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,v):d.isSpriteMaterial?u(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===je&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===je&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),v=b.envMap,S=b.envMapRotation;v&&(m.envMap.value=v,Cs.copy(S),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Cs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function c(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===je&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let S=v.program;n.uniformBlockBinding(b,S)}function u(b,v){let S=s[b.id];S===void 0&&(_(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let D=v.program;n.updateUBOMapping(b,D);let C=t.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let v=c();b.__bindingPointIndex=v;let S=i.createBuffer(),D=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function c(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],S=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,x=S.length;C<x;C++){let w=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,g=w.length;y<g;y++){let E=w[y];if(p(E,C,y,D)===!0){let L=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],U=0;for(let H=0;H<I.length;H++){let V=I[H],O=M(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,L+U,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,v,S,D){let C=b.value,x=v+"_"+S;if(D[x]===void 0)return typeof C=="number"||typeof C=="boolean"?D[x]=C:D[x]=C.clone(),!0;{let w=D[x];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return D[x]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function _(b){let v=b.uniforms,S=0,D=16;for(let x=0,w=v.length;x<w;x++){let y=Array.isArray(v[x])?v[x]:[v[x]];for(let g=0,E=y.length;g<E;g++){let L=y[g],I=Array.isArray(L.value)?L.value:[L.value];for(let U=0,H=I.length;U<H;U++){let V=I[U],O=M(V),F=S%D,q=F%O.boundary,z=F+q;S+=q,z!==0&&D-z<O.storage&&(S+=D-z),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=O.storage}}}let C=S%D;return C>0&&(S+=D-C),b.__size=S,b.__cache={},this}function M(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:u,dispose:d}}var sl=class{constructor(t={}){let{canvas:e=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),M=new Int32Array(4),m=null,d=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=ls,this.toneMappingExposure=1;let S=this,D=!1,C=0,x=0,w=null,y=-1,g=null,E=new ae,L=new ae,I=null,U=new Gt(0),H=0,V=e.width,O=e.height,F=1,q=null,z=null,B=new ae(0,0,V,O),Y=new ae(0,0,V,O),$=!1,X=new So,nt=!1,dt=!1,J=new Wt,xt=new Wt,Rt=new N,It=new ae,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function pt(){return w===null?F:1}let P=n;function yt(A,G){return e.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){let G="webgl2";if(P=yt(G,A),P===null)throw yt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ot,vt,mt,zt,_t,R,T,Z,tt,rt,et,Lt,Mt,At,te,ht,Pt,Ot,Bt,Ct,Kt,qt,de,k;function bt(){ot=new S_(P),ot.init(),qt=new tv(P,ot),vt=new g_(P,ot,t,qt),mt=new Ky(P,ot),vt.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),zt=new T_(P),_t=new Oy,R=new Qy(P,ot,mt,_t,vt,qt,zt),T=new __(S),Z=new M_(S),tt=new L0(P),de=new p_(P,tt),rt=new b_(P,tt,zt,de),et=new A_(P,rt,tt,zt),Bt=new E_(P,vt,R),ht=new x_(_t),Lt=new zy(S,T,Z,ot,vt,de,ht),Mt=new rv(S,_t),At=new ky,te=new qy(ot),Ot=new d_(S,T,Z,mt,et,p,l),Pt=new $y(S,et,vt),k=new ov(P,zt,vt,mt),Ct=new m_(P,ot,zt),Kt=new w_(P,ot,zt),zt.programs=Lt.programs,S.capabilities=vt,S.extensions=ot,S.properties=_t,S.renderLists=At,S.shadowMap=Pt,S.state=mt,S.info=zt}bt();let Q=new Hh(S,P);this.xr=Q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(V,O,!1))},this.getSize=function(A){return A.set(V,O)},this.setSize=function(A,G,K=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,O=G,e.width=Math.floor(A*F),e.height=Math.floor(G*F),K===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(V*F,O*F).floor()},this.setDrawingBufferSize=function(A,G,K){V=A,O=G,F=K,e.width=Math.floor(A*K),e.height=Math.floor(G*K),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(B)},this.setViewport=function(A,G,K,j){A.isVector4?B.set(A.x,A.y,A.z,A.w):B.set(A,G,K,j),mt.viewport(E.copy(B).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(Y)},this.setScissor=function(A,G,K,j){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,G,K,j),mt.scissor(L.copy(Y).multiplyScalar(F).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(A){mt.setScissorTest($=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){z=A},this.getClearColor=function(A){return A.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(A=!0,G=!0,K=!0){let j=0;if(A){let W=!1;if(w!==null){let gt=w.texture.format;W=gt===gu||gt===mu||gt===pu}if(W){let gt=w.texture.type,Et=gt===Oi||gt===Us||gt===Mo||gt===Cr||gt===uu||gt===fu,Dt=Ot.getClearColor(),Ut=Ot.getClearAlpha(),Ht=Dt.r,$t=Dt.g,Nt=Dt.b;Et?(_[0]=Ht,_[1]=$t,_[2]=Nt,_[3]=Ut,P.clearBufferuiv(P.COLOR,0,_)):(M[0]=Ht,M[1]=$t,M[2]=Nt,M[3]=Ut,P.clearBufferiv(P.COLOR,0,M))}else j|=P.COLOR_BUFFER_BIT}G&&(j|=P.DEPTH_BUFFER_BIT),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),At.dispose(),te.dispose(),_t.dispose(),T.dispose(),Z.dispose(),et.dispose(),de.dispose(),k.dispose(),Lt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",cf),Q.removeEventListener("sessionend",hf),Ss.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let A=zt.autoReset,G=Pt.enabled,K=Pt.autoUpdate,j=Pt.needsUpdate,W=Pt.type;bt(),zt.autoReset=A,Pt.enabled=G,Pt.autoUpdate=K,Pt.needsUpdate=j,Pt.type=W}function wt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xt(A){let G=A.target;G.removeEventListener("dispose",Xt),xe(G)}function xe(A){Ne(A),_t.remove(A)}function Ne(A){let G=_t.get(A).programs;G!==void 0&&(G.forEach(function(K){Lt.releaseProgram(K)}),A.isShaderMaterial&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,K,j,W,gt){G===null&&(G=ne);let Et=W.isMesh&&W.matrixWorld.determinant()<0,Dt=vm(A,G,K,j,W);mt.setMaterial(j,Et);let Ut=K.index,Ht=1;if(j.wireframe===!0){if(Ut=rt.getWireframeAttribute(K),Ut===void 0)return;Ht=2}let $t=K.drawRange,Nt=K.attributes.position,oe=$t.start*Ht,ye=($t.start+$t.count)*Ht;gt!==null&&(oe=Math.max(oe,gt.start*Ht),ye=Math.min(ye,(gt.start+gt.count)*Ht)),Ut!==null?(oe=Math.max(oe,0),ye=Math.min(ye,Ut.count)):Nt!=null&&(oe=Math.max(oe,0),ye=Math.min(ye,Nt.count));let be=ye-oe;if(be<0||be===1/0)return;de.setup(W,j,Dt,K,Ut);let wn,ce=Ct;if(Ut!==null&&(wn=tt.get(Ut),ce=Kt,ce.setIndex(wn)),W.isMesh)j.wireframe===!0?(mt.setLineWidth(j.wireframeLinewidth*pt()),ce.setMode(P.LINES)):ce.setMode(P.TRIANGLES);else if(W.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),mt.setLineWidth(Ft*pt()),W.isLineSegments?ce.setMode(P.LINES):W.isLineLoop?ce.setMode(P.LINE_LOOP):ce.setMode(P.LINE_STRIP)}else W.isPoints?ce.setMode(P.POINTS):W.isSprite&&ce.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ce.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ft=W._multiDrawStarts,Ci=W._multiDrawCounts,he=W._multiDrawCount,$n=Ut?tt.get(Ut).bytesPerElement:1,tr=_t.get(j).currentProgram.getUniforms();for(let Rn=0;Rn<he;Rn++)tr.setValue(P,"_gl_DrawID",Rn),ce.render(Ft[Rn]/$n,Ci[Rn])}else if(W.isInstancedMesh)ce.renderInstances(oe,be,W.count);else if(K.isInstancedBufferGeometry){let Ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ci=Math.min(K.instanceCount,Ft);ce.renderInstances(oe,be,Ci)}else ce.render(oe,be)};function ie(A,G,K){A.transparent===!0&&A.side===un&&A.forceSinglePass===!1?(A.side=je,A.needsUpdate=!0,ca(A,G,K),A.side=cs,A.needsUpdate=!0,ca(A,G,K),A.side=un):ca(A,G,K)}this.compile=function(A,G,K=null){K===null&&(K=A),d=te.get(K),d.init(G),v.push(d),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),A!==K&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let j=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let Et=0;Et<gt.length;Et++){let Dt=gt[Et];ie(Dt,K,W),j.add(Dt)}else ie(gt,K,W),j.add(gt)}),v.pop(),d=null,j},this.compileAsync=function(A,G,K=null){let j=this.compile(A,G,K);return new Promise(W=>{function gt(){if(j.forEach(function(Et){_t.get(Et).currentProgram.isReady()&&j.delete(Et)}),j.size===0){W(A);return}setTimeout(gt,10)}ot.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Zn=null;function Ai(A){Zn&&Zn(A)}function cf(){Ss.stop()}function hf(){Ss.start()}let Ss=new Jd;Ss.setAnimationLoop(Ai),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(A){Zn=A,Q.setAnimationLoop(A),A===null?Ss.stop():Ss.start()},Q.addEventListener("sessionstart",cf),Q.addEventListener("sessionend",hf),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,G,w),d=te.get(A,v.length),d.init(G),v.push(d),xt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(xt),dt=this.localClippingEnabled,nt=ht.init(this.clippingPlanes,dt),m=At.get(A,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let gt=S.xr.getDepthSensingMesh();gt!==null&&ec(gt,G,-1/0,S.sortObjects)}ec(A,G,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(q,z),st=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,st&&Ot.addToRenderList(m,A),this.info.render.frame++,nt===!0&&ht.beginShadows();let K=d.state.shadowsArray;Pt.render(K,A,G),nt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,W=m.transmissive;if(d.setupLights(),G.isArrayCamera){let gt=G.cameras;if(W.length>0)for(let Et=0,Dt=gt.length;Et<Dt;Et++){let Ut=gt[Et];ff(j,W,A,Ut)}st&&Ot.render(A);for(let Et=0,Dt=gt.length;Et<Dt;Et++){let Ut=gt[Et];uf(m,A,Ut,Ut.viewport)}}else W.length>0&&ff(j,W,A,G),st&&Ot.render(A),uf(m,A,G);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(S,A,G),de.resetDefaultState(),y=-1,g=null,v.pop(),v.length>0?(d=v[v.length-1],nt===!0&&ht.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ec(A,G,K,j){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){j&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);let Et=et.update(A),Dt=A.material;Dt.visible&&m.push(A,Et,Dt,K,It.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){let Et=et.update(A),Dt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),It.copy(Et.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(Dt)){let Ut=Et.groups;for(let Ht=0,$t=Ut.length;Ht<$t;Ht++){let Nt=Ut[Ht],oe=Dt[Nt.materialIndex];oe&&oe.visible&&m.push(A,Et,oe,K,It.z,Nt)}}else Dt.visible&&m.push(A,Et,Dt,K,It.z,null)}}let gt=A.children;for(let Et=0,Dt=gt.length;Et<Dt;Et++)ec(gt[Et],G,K,j)}function uf(A,G,K,j){let W=A.opaque,gt=A.transmissive,Et=A.transparent;d.setupLightsView(K),nt===!0&&ht.setGlobalState(S.clippingPlanes,K),j&&mt.viewport(E.copy(j)),W.length>0&&la(W,G,K),gt.length>0&&la(gt,G,K),Et.length>0&&la(Et,G,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ff(A,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new Bi(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?No:Oi,minFilter:Ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let gt=d.state.transmissionRenderTarget[j.id],Et=j.viewport||E;gt.setSize(Et.z,Et.w);let Dt=S.getRenderTarget();S.setRenderTarget(gt),S.getClearColor(U),H=S.getClearAlpha(),H<1&&S.setClearColor(16777215,.5),S.clear(),st&&Ot.render(K);let Ut=S.toneMapping;S.toneMapping=ls;let Ht=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),nt===!0&&ht.setGlobalState(S.clippingPlanes,j),la(A,K,j),R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Nt=0,oe=G.length;Nt<oe;Nt++){let ye=G[Nt],be=ye.object,wn=ye.geometry,ce=ye.material,Ft=ye.group;if(ce.side===un&&be.layers.test(j.layers)){let Ci=ce.side;ce.side=je,ce.needsUpdate=!0,df(be,K,j,wn,ce,Ft),ce.side=Ci,ce.needsUpdate=!0,$t=!0}}$t===!0&&(R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt))}S.setRenderTarget(Dt),S.setClearColor(U,H),Ht!==void 0&&(j.viewport=Ht),S.toneMapping=Ut}function la(A,G,K){let j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,gt=A.length;W<gt;W++){let Et=A[W],Dt=Et.object,Ut=Et.geometry,Ht=j===null?Et.material:j,$t=Et.group;Dt.layers.test(K.layers)&&df(Dt,G,K,Ut,Ht,$t)}}function df(A,G,K,j,W,gt){A.onBeforeRender(S,G,K,j,W,gt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(S,G,K,j,A,gt),W.transparent===!0&&W.side===un&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,S.renderBufferDirect(K,G,j,W,A,gt),W.side=cs,W.needsUpdate=!0,S.renderBufferDirect(K,G,j,W,A,gt),W.side=un):S.renderBufferDirect(K,G,j,W,A,gt),A.onAfterRender(S,G,K,j,W,gt)}function ca(A,G,K){G.isScene!==!0&&(G=ne);let j=_t.get(A),W=d.state.lights,gt=d.state.shadowsArray,Et=W.state.version,Dt=Lt.getParameters(A,W.state,gt,G,K),Ut=Lt.getProgramCacheKey(Dt),Ht=j.programs;j.environment=A.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(A.isMeshStandardMaterial?Z:T).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",Xt),Ht=new Map,j.programs=Ht);let $t=Ht.get(Ut);if($t!==void 0){if(j.currentProgram===$t&&j.lightsStateVersion===Et)return mf(A,Dt),$t}else Dt.uniforms=Lt.getUniforms(A),A.onBeforeCompile(Dt,S),$t=Lt.acquireProgram(Dt,Ut),Ht.set(Ut,$t),j.uniforms=Dt.uniforms;let Nt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=ht.uniform),mf(A,Dt),j.needsLights=Sm(A),j.lightsStateVersion=Et,j.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.lightProbe.value=W.state.probe,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.directionalShadowMap.value=W.state.directionalShadowMap,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotShadowMap.value=W.state.spotShadowMap,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMap.value=W.state.pointShadowMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=$t,j.uniformsList=null,$t}function pf(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=wr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function mf(A,G){let K=_t.get(A);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function vm(A,G,K,j,W){G.isScene!==!0&&(G=ne),R.resetTextureUnits();let gt=G.fog,Et=j.isMeshStandardMaterial?G.environment:null,Dt=w===null?S.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:zr,Ut=(j.isMeshStandardMaterial?Z:T).get(j.envMap||Et),Ht=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$t=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Nt=!!K.morphAttributes.position,oe=!!K.morphAttributes.normal,ye=!!K.morphAttributes.color,be=ls;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(be=S.toneMapping);let wn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ce=wn!==void 0?wn.length:0,Ft=_t.get(j),Ci=d.state.lights;if(nt===!0&&(dt===!0||A!==g)){let zn=A===g&&j.id===y;ht.setState(j,A,zn)}let he=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ci.state.version||Ft.outputColorSpace!==Dt||W.isBatchedMesh&&Ft.batching===!1||!W.isBatchedMesh&&Ft.batching===!0||W.isBatchedMesh&&Ft.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ft.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ft.instancing===!1||!W.isInstancedMesh&&Ft.instancing===!0||W.isSkinnedMesh&&Ft.skinning===!1||!W.isSkinnedMesh&&Ft.skinning===!0||W.isInstancedMesh&&Ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ft.instancingMorph===!1&&W.morphTexture!==null||Ft.envMap!==Ut||j.fog===!0&&Ft.fog!==gt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ht.numPlanes||Ft.numIntersection!==ht.numIntersection)||Ft.vertexAlphas!==Ht||Ft.vertexTangents!==$t||Ft.morphTargets!==Nt||Ft.morphNormals!==oe||Ft.morphColors!==ye||Ft.toneMapping!==be||Ft.morphTargetsCount!==ce)&&(he=!0):(he=!0,Ft.__version=j.version);let $n=Ft.currentProgram;he===!0&&($n=ca(j,G,W));let tr=!1,Rn=!1,to=!1,we=$n.getUniforms(),ci=Ft.uniforms;if(mt.useProgram($n.program)&&(tr=!0,Rn=!0,to=!0),j.id!==y&&(y=j.id,Rn=!0),tr||g!==A){mt.buffers.depth.getReversed()?(J.copy(A.projectionMatrix),f0(J),d0(J),we.setValue(P,"projectionMatrix",J)):we.setValue(P,"projectionMatrix",A.projectionMatrix),we.setValue(P,"viewMatrix",A.matrixWorldInverse);let Ji=we.map.cameraPosition;Ji!==void 0&&Ji.setValue(P,Rt.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&we.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),g!==A&&(g=A,Rn=!0,to=!0)}if(W.isSkinnedMesh){we.setOptional(P,W,"bindMatrix"),we.setOptional(P,W,"bindMatrixInverse");let zn=W.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),we.setValue(P,"boneTexture",zn.boneTexture,R))}W.isBatchedMesh&&(we.setOptional(P,W,"batchingTexture"),we.setValue(P,"batchingTexture",W._matricesTexture,R),we.setOptional(P,W,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",W._indirectTexture,R),we.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",W._colorsTexture,R));let eo=K.morphAttributes;if((eo.position!==void 0||eo.normal!==void 0||eo.color!==void 0)&&Bt.update(W,K,$n),(Rn||Ft.receiveShadow!==W.receiveShadow)&&(Ft.receiveShadow=W.receiveShadow,we.setValue(P,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ci.envMap.value=Ut,ci.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(ci.envMapIntensity.value=G.environmentIntensity),Rn&&(we.setValue(P,"toneMappingExposure",S.toneMappingExposure),Ft.needsLights&&Mm(ci,to),gt&&j.fog===!0&&Mt.refreshFogUniforms(ci,gt),Mt.refreshMaterialUniforms(ci,j,F,O,d.state.transmissionRenderTarget[A.id]),wr.upload(P,pf(Ft),ci,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(wr.upload(P,pf(Ft),ci,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&we.setValue(P,"center",W.center),we.setValue(P,"modelViewMatrix",W.modelViewMatrix),we.setValue(P,"normalMatrix",W.normalMatrix),we.setValue(P,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let zn=j.uniformsGroups;for(let Ji=0,Ki=zn.length;Ji<Ki;Ji++){let gf=zn[Ji];k.update(gf,$n),k.bind(gf,$n)}}return $n}function Mm(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Sm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,G,K){_t.get(A.texture).__webglTexture=G,_t.get(A.depthTexture).__webglTexture=K;let j=_t.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){let K=_t.get(A);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,K=0){w=A,C=G,x=K;let j=!0,W=null,gt=!1,Et=!1;if(A){let Ut=_t.get(A);if(Ut.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Ut.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Ut.__hasExternalTextures)R.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Nt=A.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&_t.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Et=!0);let $t=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[G])?W=$t[G][K]:W=$t[G],gt=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?W=_t.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?W=$t[K]:W=$t,E.copy(A.viewport),L.copy(A.scissor),I=A.scissorTest}else E.copy(B).multiplyScalar(F).floor(),L.copy(Y).multiplyScalar(F).floor(),I=$;if(mt.bindFramebuffer(P.FRAMEBUFFER,W)&&j&&mt.drawBuffers(A,W),mt.viewport(E),mt.scissor(L),mt.setScissorTest(I),gt){let Ut=_t.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ut.__webglTexture,K)}else if(Et){let Ut=_t.get(A.texture),Ht=G||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,K||0,Ht)}y=-1},this.readRenderTargetPixels=function(A,G,K,j,W,gt,Et){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){mt.bindFramebuffer(P.FRAMEBUFFER,Dt);try{let Ut=A.texture,Ht=Ut.format,$t=Ut.type;if(!vt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-j&&K>=0&&K<=A.height-W&&P.readPixels(G,K,j,W,qt.convert(Ht),qt.convert($t),gt)}finally{let Ut=w!==null?_t.get(w).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,G,K,j,W,gt,Et){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){let Ut=A.texture,Ht=Ut.format,$t=Ut.type;if(!vt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-j&&K>=0&&K<=A.height-W){mt.bindFramebuffer(P.FRAMEBUFFER,Dt);let Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,gt.byteLength,P.STREAM_READ),P.readPixels(G,K,j,W,qt.convert(Ht),qt.convert($t),0);let oe=w!==null?_t.get(w).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,oe);let ye=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await u0(P,ye,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,gt),P.deleteBuffer(Nt),P.deleteSync(ye),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,K=0){A.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);let j=Math.pow(2,-K),W=Math.floor(A.image.width*j),gt=Math.floor(A.image.height*j),Et=G!==null?G.x:0,Dt=G!==null?G.y:0;R.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,Et,Dt,W,gt),mt.unbindTexture()},this.copyTextureToTexture=function(A,G,K=null,j=null,W=0){A.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],G=arguments[2],W=arguments[3]||0,K=null);let gt,Et,Dt,Ut,Ht,$t,Nt,oe,ye,be=A.isCompressedTexture?A.mipmaps[W]:A.image;K!==null?(gt=K.max.x-K.min.x,Et=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,Ut=K.min.x,Ht=K.min.y,$t=K.isBox3?K.min.z:0):(gt=be.width,Et=be.height,Dt=be.depth||1,Ut=0,Ht=0,$t=0),j!==null?(Nt=j.x,oe=j.y,ye=j.z):(Nt=0,oe=0,ye=0);let wn=qt.convert(G.format),ce=qt.convert(G.type),Ft;G.isData3DTexture?(R.setTexture3D(G,0),Ft=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Ft=P.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Ft=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let Ci=P.getParameter(P.UNPACK_ROW_LENGTH),he=P.getParameter(P.UNPACK_IMAGE_HEIGHT),$n=P.getParameter(P.UNPACK_SKIP_PIXELS),tr=P.getParameter(P.UNPACK_SKIP_ROWS),Rn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ht),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$t);let to=A.isDataArrayTexture||A.isData3DTexture,we=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ci=_t.get(A),eo=_t.get(G),zn=_t.get(ci.__renderTarget),Ji=_t.get(eo.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,zn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let Ki=0;Ki<Dt;Ki++)to&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,W,$t+Ki),A.isDepthTexture?(we&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(G).__webglTexture,W,ye+Ki),P.blitFramebuffer(Ut,Ht,gt,Et,Nt,oe,gt,Et,P.DEPTH_BUFFER_BIT,P.NEAREST)):we?P.copyTexSubImage3D(Ft,W,Nt,oe,ye+Ki,Ut,Ht,gt,Et):P.copyTexSubImage2D(Ft,W,Nt,oe,ye+Ki,Ut,Ht,gt,Et);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else we?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ft,W,Nt,oe,ye,gt,Et,Dt,wn,ce,be.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Ft,W,Nt,oe,ye,gt,Et,Dt,wn,be.data):P.texSubImage3D(Ft,W,Nt,oe,ye,gt,Et,Dt,wn,ce,be):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,W,Nt,oe,gt,Et,wn,ce,be.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,W,Nt,oe,be.width,be.height,wn,be.data):P.texSubImage2D(P.TEXTURE_2D,W,Nt,oe,gt,Et,wn,ce,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ci),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$n),P.pixelStorei(P.UNPACK_SKIP_ROWS,tr),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rn),W===0&&G.generateMipmaps&&P.generateMipmap(Ft),mt.unbindTexture()},this.copyTextureToTexture3D=function(A,G,K=null,j=null,W=0){return A.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,A=arguments[2],G=arguments[3],W=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,K,j,W)},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){C=0,x=0,w=null,mt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var rl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new N,bo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wo=class extends us{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,oo=new N,gr=new N,xr=new N,_r=new ut,ao=new ut,ep=new Wt,Pa=new N,lo=new N,La=new N,gd=new ut,Lc=new ut,xd=new ut,al=class extends dn{constructor(t=new wo){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ol(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new bo(n,3,0,!1)),mr.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=mr,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),ep.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Da(Pa.set(-.5,-.5,0),xr,o,gr,s,r),Da(lo.set(.5,-.5,0),xr,o,gr,s,r),Da(La.set(.5,.5,0),xr,o,gr,s,r),gd.set(0,0),Lc.set(1,0),xd.set(1,1);let a=t.ray.intersectTriangle(Pa,lo,La,!1,oo);if(a===null&&(Da(lo.set(-.5,.5,0),xr,o,gr,s,r),Lc.set(0,1),a=t.ray.intersectTriangle(Pa,La,lo,!1,oo),a===null))return;let l=t.ray.origin.distanceTo(oo);l<t.near||l>t.far||e.push({distance:l,point:oo.clone(),uv:rs.getInterpolation(oo,Pa,lo,La,gd,Lc,xd,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Da(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ao.x=r*_r.x-s*_r.y,ao.y=s*_r.x+r*_r.y):ao.copy(_r),i.copy(t),i.x+=ao.x,i.y+=ao.y,i.applyMatrix4(ep)}var _d=new N,yd=new ae,vd=new ae,av=new N,Md=new Wt,Ua=new N,Dc=new ti,Sd=new Wt,Uc=new Ja,ll=class extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vf,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dc.copy(this.boundingSphere),Dc.applyMatrix4(s),t.ray.intersectsSphere(Dc)!==!1&&(Sd.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Sd),!(this.boundingBox!==null&&Uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Uc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Km?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;yd.fromBufferAttribute(s.attributes.skinIndex,t),vd.fromBufferAttribute(s.attributes.skinWeight,t),_d.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=vd.getComponent(r);if(o!==0){let a=yd.getComponent(r);Md.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(av.copy(_d).applyMatrix4(Md),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},To=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},cl=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,l,u=Ln,h=Ln,c,f){super(null,o,a,l,u,h,s,r,c,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bd=new Wt,lv=new Wt,hl=class i{constructor(t=[],e=[]){this.uuid=di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:lv;bd.multiplyMatrices(a,e[r]),bd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new cl(e,t,t,Bn,Qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new To),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Eo=class extends re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Wt,wd=new Wt,Na=[],Td=new kn,cv=new Wt,co=new ve,ho=new ti,Ur=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Td.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),ho.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),wd.multiplyMatrices(n,yr),co.matrixWorld=wd,co.raycast(t,Na);for(let o=0,a=Na.length;o<a;o++){let l=Na[o];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cl(new Float32Array(s*this.count),s,this.count,du,Qn));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Nr=class extends fn{constructor(t,e,n,s,r,o,a,l,u){super(t,e,n,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,l=new Wt;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new N)}r[0]=new N,o[0]=new N;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ke(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ao=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*h-p*c+this.aX,u=f*c+p*h+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gh=class extends Ao{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,h,c){let f=(o-r)/u-(a-r)/(u+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+c)+(l-a)/c;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fa=new N,Nc=new _u,Fc=new _u,zc=new _u,Co=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),u=Fa);let c=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(c),p),M=Math.pow(c.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),Nc.initNonuniformCatmullRom(u.x,c.x,f.x,h.x,_,M,m),Fc.initNonuniformCatmullRom(u.y,c.y,f.y,h.y,_,M,m),zc.initNonuniformCatmullRom(u.z,c.z,f.z,h.z,_,M,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(u.x,c.x,f.x,h.x,this.tension),Fc.initCatmullRom(u.y,c.y,f.y,h.y,this.tension),zc.initCatmullRom(u.z,c.z,f.z,h.z,this.tension));return n.set(Nc.calc(l),Fc.calc(l),zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ed(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function hv(i,t){let e=1-i;return e*e*t}function uv(i,t){return 2*(1-i)*i*t}function fv(i,t){return i*i*t}function go(i,t,e,n){return hv(i,t)+uv(i,e)+fv(i,n)}function dv(i,t){let e=1-i;return e*e*e*t}function pv(i,t){let e=1-i;return 3*e*e*i*t}function mv(i,t){return 3*(1-i)*i*i*t}function gv(i,t){return i*i*i*t}function xo(i,t,e,n,s){return dv(i,t)+pv(i,e)+mv(i,n)+gv(i,s)}var ul=class extends Hn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wh=class extends Hn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y),xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Hn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends Hn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Hn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Hn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y),go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return n.set(Ed(a,l.x,u.x,h.x,c.x),Ed(a,l.y,u.y,h.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Co,CubicBezierCurve:ul,CubicBezierCurve3:Wh,EllipseCurve:Ao,LineCurve:fl,LineCurve3:Xh,QuadraticBezierCurve:dl,QuadraticBezierCurve3:pl,SplineCurve:ml}),qh=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let h=l[u];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this}},xl=class extends qh{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fl(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new dl(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ul(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ml(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let u=new Ao(t,e,n,s,r,o,a,l);if(this.curves.length>0){let c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_l=class i extends Te{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],u=[],h=1/e,c=new N,f=new ut,p=new N,_=new N,M=new N,m=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(_)}for(let b=0;b<=e;b++){let v=n+b*h*s,S=Math.sin(v),D=Math.cos(v);for(let C=0;C<=t.length-1;C++){c.x=t[C].x*S,c.y=t[C].y,c.z=t[C].x*D,o.push(c.x,c.y,c.z),f.x=b/e,f.y=C/(t.length-1),a.push(f.x,f.y);let x=l[3*C+0]*S,w=l[3*C+1],y=l[3*C+0]*D;u.push(x,w,y)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let S=v+b*t.length,D=S,C=S+t.length,x=S+t.length+1,w=S+1;r.push(D,C,w),r.push(x,w,C)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yl=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],u=new N,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let c=0,f=3;c<=e;c++,f+=3){let p=n+c/e*s;u.x=t*Math.cos(p),u.y=t*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let c=1;c<=e;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fs=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],c=[],f=[],p=[],_=0,M=[],m=n/2,d=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function b(){let S=new N,D=new N,C=0,x=(e-t)/n;for(let w=0;w<=r;w++){let y=[],g=w/r,E=g*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,U=I*l+a,H=Math.sin(U),V=Math.cos(U);D.x=E*H,D.y=-g*n+m,D.z=E*V,c.push(D.x,D.y,D.z),S.set(H,x,V).normalize(),f.push(S.x,S.y,S.z),p.push(I,1-g),y.push(_++)}M.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let g=M[y][w],E=M[y+1][w],L=M[y+1][w+1],I=M[y][w+1];(t>0||y!==0)&&(h.push(g,E,I),C+=3),(e>0||y!==r-1)&&(h.push(E,L,I),C+=3)}u.addGroup(d,C,0),d+=C}function v(S){let D=_,C=new ut,x=new N,w=0,y=S===!0?t:e,g=S===!0?1:-1;for(let L=1;L<=s;L++)c.push(0,m*g,0),f.push(0,g,0),p.push(.5,.5),_++;let E=_;for(let L=0;L<=s;L++){let U=L/s*l+a,H=Math.cos(U),V=Math.sin(U);x.x=y*V,x.y=m*g,x.z=y*H,c.push(x.x,x.y,x.z),f.push(0,g,0),C.x=H*.5+.5,C.y=V*.5*g+.5,p.push(C.x,C.y),_++}for(let L=0;L<s;L++){let I=D+L,U=E+L;S===!0?h.push(U,U+1,I):h.push(U+1,U,I),w+=3}u.addGroup(d,w,S===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yh=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),u(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new N,S=new N,D=new N;for(let C=0;C<e.length;C+=3)p(e[C+0],v),p(e[C+1],S),p(e[C+2],D),l(v,S,D,b)}function l(b,v,S,D){let C=D+1,x=[];for(let w=0;w<=C;w++){x[w]=[];let y=b.clone().lerp(S,w/C),g=v.clone().lerp(S,w/C),E=C-w;for(let L=0;L<=E;L++)L===0&&w===C?x[w][L]=y:x[w][L]=y.clone().lerp(g,L/E)}for(let w=0;w<C;w++)for(let y=0;y<2*(C-w)-1;y++){let g=Math.floor(y/2);y%2===0?(f(x[w][g+1]),f(x[w+1][g]),f(x[w][g])):(f(x[w][g+1]),f(x[w+1][g+1]),f(x[w+1][g]))}}function u(b){let v=new N;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(b),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function h(){let b=new N;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let S=m(b)/2/Math.PI+.5,D=d(b)/Math.PI+.5;o.push(S,1-D)}_(),c()}function c(){for(let b=0;b<o.length;b+=6){let v=o[b+0],S=o[b+2],D=o[b+4],C=Math.max(v,S,D),x=Math.min(v,S,D);C>.9&&x<.1&&(v<.2&&(o[b+0]+=1),S<.2&&(o[b+2]+=1),D<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,v){let S=b*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function _(){let b=new N,v=new N,S=new N,D=new N,C=new ut,x=new ut,w=new ut;for(let y=0,g=0;y<r.length;y+=9,g+=6){b.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),S.set(r[y+6],r[y+7],r[y+8]),C.set(o[g+0],o[g+1]),x.set(o[g+2],o[g+3]),w.set(o[g+4],o[g+5]),D.copy(b).add(v).add(S).divideScalar(3);let E=m(D);M(C,g+0,b,E),M(x,g+2,v,E),M(w,g+4,S,E)}}function M(b,v,S,D){D<0&&b.x===1&&(o[v]=b.x-1),S.x===0&&S.z===0&&(o[v]=D/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ro=class extends xl{constructor(t){super(t),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xl().fromJSON(s))}return this}},xv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=np(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u,h,c,f,p;if(n&&(r=Sv(i,t,r,e)),i.length>80*e){a=u=i[0],l=h=i[1];for(let _=e;_<s;_+=e)c=i[_],f=i[_+1],c<a&&(a=c),f<l&&(l=f),c>u&&(u=c),f>h&&(h=f);p=Math.max(u-a,h-l),p=p!==0?32767/p:0}return Io(r,o,e,a,l,p,0),o}};function np(i,t,e,n,s){let r,o;if(s===Dv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ad(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ad(r,i[r],i[r+1],o);return o&&Il(o,o.next)&&(Lo(o),o=o.next),o}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Il(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Av(i,n,s,r);let a=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,r?yv(i,n,s,r):_v(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Lo(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=vv(zs(i),t,e),Io(i,t,e,n,s,r,2)):o===2&&Mv(i,t,e,n,s,r):Io(zs(i),t,e,n,s,r,1);break}}}function _v(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,u=n.y,h=s<r?s<o?s:o:r<o?r:o,c=a<l?a<u?a:u:l<u?l:u,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>u?a:u:l>u?l:u,_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=c&&_.y<=p&&Mr(s,a,r,l,o,u,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function yv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,h=s.y,c=r.y,f=o.y,p=a<l?a<u?a:u:l<u?l:u,_=h<c?h<f?h:f:c<f?c:f,M=a>l?a>u?a:u:l>u?l:u,m=h>c?h>f?h:f:c>f?c:f,d=Zh(p,_,t,e,n),b=Zh(M,m,t,e,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=d&&S&&S.z<=b;){if(v.x>=p&&v.x<=M&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&Mr(a,h,l,c,u,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=p&&S.x<=M&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&Mr(a,h,l,c,u,f,S.x,S.y)&&Pe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=M&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&Mr(a,h,l,c,u,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=M&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&Mr(a,h,l,c,u,f,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function vv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Il(s,r)&&ip(s,n,n.next,r)&&Po(s,r)&&Po(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Lo(n),Lo(n.next),n=i=r),n=n.next}while(n!==i);return zs(n)}function Mv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Iv(o,a)){let l=sp(o,a);o=zs(o,o.next),l=zs(l,l.next),Io(o,t,e,n,s,r,0),Io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sv(i,t,e,n){let s=[],r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,u=np(i,a,l,n,!1),u===u.next&&(u.steiner=!0),s.push(Rv(u));for(s.sort(bv),r=0;r<s.length;r++)e=wv(s[r],e);return e}function bv(i,t){return i.x-t.x}function wv(i,t){let e=Tv(i,t);if(!e)return t;let n=sp(e,i);return zs(n,n.next),zs(e,e.next)}function Tv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,u=s.y,h=1/0,c;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Mr(o<u?r:n,o,l,u,o<u?n:r,o,e.x,e.y)&&(c=Math.abs(o-e.y)/(r-e.x),Po(e,i)&&(c<h||c===h&&(e.x>s.x||e.x===s.x&&Ev(s,e)))&&(s=e,h=c)),e=e.next;while(e!==a);return s}function Ev(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Av(i,t,e,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cv(s)}function Cv(i){let t,e,n,s,r,o,a,l,u=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(l=u;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,u*=2}while(o>1);return i}function Zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Iv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pv(i,t)&&(Po(i,t)&&Po(t,i)&&Lv(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Il(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Il(i,t){return i.x===t.x&&i.y===t.y}function ip(i,t,e,n){let s=Oa(Pe(i,t,e)),r=Oa(Pe(i,t,n)),o=Oa(Pe(e,n,i)),a=Oa(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&za(i,e,t)||r===0&&za(i,n,t)||o===0&&za(e,i,n)||a===0&&za(e,t,n))}function za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function Pv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ip(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Po(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function Lv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sp(i,t){let e=new $h(i.i,i.x,i.y),n=new $h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ad(i,t,e,n){let s=new $h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _o=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cd(t),Rd(n,t);let o=t.length;e.forEach(Cd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rd(n,e[l]);let a=xv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vl=class i extends Te{constructor(t=new Ro([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,c=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Uv,v,S=!1,D,C,x,w;d&&(v=d.getSpacedPoints(h),S=!0,f=!1,D=d.computeFrenetFrames(h,!1),C=new N,x=new N,w=new N),f||(m=0,p=0,_=0,M=0);let y=a.extractPoints(u),g=y.shape,E=y.holes;if(!_o.isClockWise(g)){g=g.reverse();for(let st=0,pt=E.length;st<pt;st++){let P=E[st];_o.isClockWise(P)&&(E[st]=P.reverse())}}let I=_o.triangulateShape(g,E),U=g;for(let st=0,pt=E.length;st<pt;st++){let P=E[st];g=g.concat(P)}function H(st,pt,P){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,P)}let V=g.length,O=I.length;function F(st,pt,P){let yt,ot,vt,mt=st.x-pt.x,zt=st.y-pt.y,_t=P.x-st.x,R=P.y-st.y,T=mt*mt+zt*zt,Z=mt*R-zt*_t;if(Math.abs(Z)>Number.EPSILON){let tt=Math.sqrt(T),rt=Math.sqrt(_t*_t+R*R),et=pt.x-zt/tt,Lt=pt.y+mt/tt,Mt=P.x-R/rt,At=P.y+_t/rt,te=((Mt-et)*R-(At-Lt)*_t)/(mt*R-zt*_t);yt=et+mt*te-st.x,ot=Lt+zt*te-st.y;let ht=yt*yt+ot*ot;if(ht<=2)return new ut(yt,ot);vt=Math.sqrt(ht/2)}else{let tt=!1;mt>Number.EPSILON?_t>Number.EPSILON&&(tt=!0):mt<-Number.EPSILON?_t<-Number.EPSILON&&(tt=!0):Math.sign(zt)===Math.sign(R)&&(tt=!0),tt?(yt=-zt,ot=mt,vt=Math.sqrt(T)):(yt=mt,ot=zt,vt=Math.sqrt(T/2))}return new ut(yt/vt,ot/vt)}let q=[];for(let st=0,pt=U.length,P=pt-1,yt=st+1;st<pt;st++,P++,yt++)P===pt&&(P=0),yt===pt&&(yt=0),q[st]=F(U[st],U[P],U[yt]);let z=[],B,Y=q.concat();for(let st=0,pt=E.length;st<pt;st++){let P=E[st];B=[];for(let yt=0,ot=P.length,vt=ot-1,mt=yt+1;yt<ot;yt++,vt++,mt++)vt===ot&&(vt=0),mt===ot&&(mt=0),B[yt]=F(P[yt],P[vt],P[mt]);z.push(B),Y=Y.concat(B)}for(let st=0;st<m;st++){let pt=st/m,P=p*Math.cos(pt*Math.PI/2),yt=_*Math.sin(pt*Math.PI/2)+M;for(let ot=0,vt=U.length;ot<vt;ot++){let mt=H(U[ot],q[ot],yt);J(mt.x,mt.y,-P)}for(let ot=0,vt=E.length;ot<vt;ot++){let mt=E[ot];B=z[ot];for(let zt=0,_t=mt.length;zt<_t;zt++){let R=H(mt[zt],B[zt],yt);J(R.x,R.y,-P)}}}let $=_+M;for(let st=0;st<V;st++){let pt=f?H(g[st],Y[st],$):g[st];S?(x.copy(D.normals[0]).multiplyScalar(pt.x),C.copy(D.binormals[0]).multiplyScalar(pt.y),w.copy(v[0]).add(x).add(C),J(w.x,w.y,w.z)):J(pt.x,pt.y,0)}for(let st=1;st<=h;st++)for(let pt=0;pt<V;pt++){let P=f?H(g[pt],Y[pt],$):g[pt];S?(x.copy(D.normals[st]).multiplyScalar(P.x),C.copy(D.binormals[st]).multiplyScalar(P.y),w.copy(v[st]).add(x).add(C),J(w.x,w.y,w.z)):J(P.x,P.y,c/h*st)}for(let st=m-1;st>=0;st--){let pt=st/m,P=p*Math.cos(pt*Math.PI/2),yt=_*Math.sin(pt*Math.PI/2)+M;for(let ot=0,vt=U.length;ot<vt;ot++){let mt=H(U[ot],q[ot],yt);J(mt.x,mt.y,c+P)}for(let ot=0,vt=E.length;ot<vt;ot++){let mt=E[ot];B=z[ot];for(let zt=0,_t=mt.length;zt<_t;zt++){let R=H(mt[zt],B[zt],yt);S?J(R.x,R.y+v[h-1].y,v[h-1].x+P):J(R.x,R.y,c+P)}}}X(),nt();function X(){let st=s.length/3;if(f){let pt=0,P=V*pt;for(let yt=0;yt<O;yt++){let ot=I[yt];xt(ot[2]+P,ot[1]+P,ot[0]+P)}pt=h+m*2,P=V*pt;for(let yt=0;yt<O;yt++){let ot=I[yt];xt(ot[0]+P,ot[1]+P,ot[2]+P)}}else{for(let pt=0;pt<O;pt++){let P=I[pt];xt(P[2],P[1],P[0])}for(let pt=0;pt<O;pt++){let P=I[pt];xt(P[0]+V*h,P[1]+V*h,P[2]+V*h)}}n.addGroup(st,s.length/3-st,0)}function nt(){let st=s.length/3,pt=0;dt(U,pt),pt+=U.length;for(let P=0,yt=E.length;P<yt;P++){let ot=E[P];dt(ot,pt),pt+=ot.length}n.addGroup(st,s.length/3-st,1)}function dt(st,pt){let P=st.length;for(;--P>=0;){let yt=P,ot=P-1;ot<0&&(ot=st.length-1);for(let vt=0,mt=h+m*2;vt<mt;vt++){let zt=V*vt,_t=V*(vt+1),R=pt+yt+zt,T=pt+ot+zt,Z=pt+ot+_t,tt=pt+yt+_t;Rt(R,T,Z,tt)}}}function J(st,pt,P){l.push(st),l.push(pt),l.push(P)}function xt(st,pt,P){It(st),It(pt),It(P);let yt=s.length/3,ot=b.generateTopUV(n,s,yt-3,yt-2,yt-1);ne(ot[0]),ne(ot[1]),ne(ot[2])}function Rt(st,pt,P,yt){It(st),It(pt),It(yt),It(pt),It(P),It(yt);let ot=s.length/3,vt=b.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);ne(vt[0]),ne(vt[1]),ne(vt[3]),ne(vt[1]),ne(vt[2]),ne(vt[3])}function It(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ne(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new i(n,t.options)}},Uv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(u,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],h=t[n*3+1],c=t[n*3+2],f=t[s*3],p=t[s*3+1],_=t[s*3+2],M=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new ut(o,1-l),new ut(u,1-c),new ut(f,1-_),new ut(M,1-d)]:[new ut(a,1-l),new ut(h,1-c),new ut(p,1-_),new ut(m,1-d)]}};function Nv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Do=class i extends Yh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Os=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),u=0,h=[],c=new N,f=new N,p=[],_=[],M=[],m=[];for(let d=0;d<=n;d++){let b=[],v=d/n,S=0;d===0&&o===0?S=.5/e:d===n&&l===Math.PI&&(S=-.5/e);for(let D=0;D<=e;D++){let C=D/e;c.x=-t*Math.cos(s+C*r)*Math.sin(o+v*a),c.y=t*Math.cos(o+v*a),c.z=t*Math.sin(s+C*r)*Math.sin(o+v*a),_.push(c.x,c.y,c.z),f.copy(c).normalize(),M.push(f.x,f.y,f.z),m.push(C+S,1-v),b.push(u++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let v=h[d][b+1],S=h[d][b],D=h[d+1][b],C=h[d+1][b+1];(d!==0||o>0)&&p.push(v,S,C),(d!==n-1||l<Math.PI)&&p.push(S,D,C)}this.setIndex(p),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(M,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Uo=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],u=[],h=new N,c=new N,f=new N;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let M=_/s*r,m=p/n*Math.PI*2;c.x=(t+e*Math.cos(m))*Math.cos(M),c.y=(t+e*Math.cos(m))*Math.sin(M),c.z=e*Math.sin(m),a.push(c.x,c.y,c.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(c,h).normalize(),l.push(f.x,f.y,f.z),u.push(_/s),u.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let M=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,b=(s+1)*p+_;o.push(M,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ml=class i extends Te{constructor(t=new pl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,u=new ut,h=new N,c=[],f=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function M(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),d()}function m(v){h=t.getPointAt(v/e,h);let S=o.normals[v],D=o.binormals[v];for(let C=0;C<=s;C++){let x=C/s*Math.PI*2,w=Math.sin(x),y=-Math.cos(x);l.x=y*S.x+w*D.x,l.y=y*S.y+w*D.y,l.z=y*S.z+w*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,c.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let S=1;S<=s;S++){let D=(s+1)*(v-1)+(S-1),C=(s+1)*v+(S-1),x=(s+1)*v+S,w=(s+1)*(v-1)+S;_.push(D,C,w),_.push(C,x,w)}}function b(){for(let v=0;v<=e;v++)for(let S=0;S<=s;S++)u.x=v/e,u.y=S/s,p.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Qe=class extends us{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ba(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jh=class extends Fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,a=2*e-n;break;case bf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:o=t,l=2*n-e;break;case bf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let u=(n-e)*.5,h=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),M=_*_,m=M*_,d=-f*m+2*f*M-f*_,b=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*_+1,v=(-1-p)*m+(1.5+p)*M+.5*_,S=p*m-p*M;for(let D=0;D!==a;++D)r[D]=d*o[h+D]+b*o[u+D]+v*o[l+D]+S*o[c+D];return r}},Kh=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=(n-e)/(s-e),c=1-h;for(let f=0;f!==a;++f)r[f]=o[u+f]*c+o[l+f]*h;return r}},jh=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ba(e,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ba(t.times,Array),values:Ba(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case wh:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return wh;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Fv(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],h=t[a+1];if(u!==h&&(a!==1||u!==t[0]))if(s)l=!0;else{let c=a*n,f=c-n,p=c+n;for(let _=0;_!==n;++_){let M=e[c+_];if(M!==e[f+_]||M!==e[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let c=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[c+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=wh;var Bs=class extends ei{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Xa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qh=class extends ei{};Qh.prototype.ValueTypeName="color";var tu=class extends ei{};tu.prototype.ValueTypeName="number";var eu=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),u=t*a;for(let h=u+a;u!==h;u+=4)pi.slerpFlat(r,0,o,u-a,o,u,l);return r}},Sl=class extends ei{InterpolantFactoryMethodLinear(t){return new eu(this.times,this.values,this.getValueSize(),t)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ei{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Xa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends ei{};nu.prototype.ValueTypeName="vector";var iu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,c){return u.push(h,c),this},this.removeHandler=function(h){let c=u.indexOf(h);return c!==-1&&u.splice(c,2),this},this.getHandler=function(h){for(let c=0,f=u.length;c<f;c+=2){let p=u[c],_=u[c+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},zv=new iu,su=class{constructor(t){this.manager=t!==void 0?t:zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};su.DEFAULT_MATERIAL_NAME="__DEFAULT";var bl=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Oc=new Wt,Id=new N,Pd=new N,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ld=new Wt,uo=new N,Bc=new N,ru=class extends wl{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),uo.setFromMatrixPosition(t.matrixWorld),n.position.copy(uo),Bc.copy(n.position),Bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bc),n.updateMatrixWorld(),s.makeTranslation(-uo.x,-uo.y,-uo.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},Tl=class extends bl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ou=class extends wl{constructor(){super(new nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},El=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yu="\\[\\]\\.:\\/",Ov=new RegExp("["+yu+"]","g"),vu="[^"+yu+"]",Bv="[^"+yu.replace("\\.","")+"]",kv=/((?:WC+[\/:])*)/.source.replace("WC",vu),Vv=/(WCOD+)?/.source.replace("WCOD",Bv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),Gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),Wv=new RegExp("^"+kv+Vv+Hv+Gv+"$"),Xv=["material","materials","bones","map"],au=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(t){let e=Wv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=au;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Mu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Te,u=0;for(let h=0;h<i.length;++h){let c=i[h],f=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in c.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(c.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in c.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(c.morphAttributes[p])}if(t){let p;if(e)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,h),u+=p}}if(e){let h=0,c=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let _=0;_<p.count;++_)c.push(p.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(c)}for(let h in r){let c=rp(r[h]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,c)}for(let h in o){let c=o[h][0].length;if(c===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<c;++f){let p=[];for(let M=0;M<o[h].length;++M)p.push(o[h][M][f]);let _=rp(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function rp(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let h=i[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new re(o,e,n),l=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute){let c=l/e;for(let f=0,p=h.count;f<p;f++)for(let _=0;_<e;_++){let M=h.getComponent(f,_);a.setComponent(f+c,_,M)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var{PI:fs}=Math,qv=i=>{let t=new Ro;return i.forEach(([e,n],s)=>s?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t},Yv=i=>new Gt(i),xi=(i,t)=>{i=i.index?i.toNonIndexed():i;for(let r of Object.keys(i.attributes))["position","normal"].includes(r)||i.deleteAttribute(r);let e=i.attributes.position.count,n=new Float32Array(e*3),s=Yv(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new re(n,3)),i},En=(i,t,e,n=.006)=>{let s=new vl(qv(i),{depth:t-n*2,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:4});return s.translate(0,0,-(t-n*2)/2),s.rotateY(-fs/2),xi(s,e)},tn=(i,t,e,n,s,r=0,o=i,a=14)=>{let l=new Fs(o,i,t,a);return l.rotateX(fs/2),l.translate(r,n,e+t/2),xi(l,s)},We=(i,t,e,n,s,r,o)=>{let a=new Ns(i,t,e);return a.translate(n,s,r),xi(a,o)},zo=(i,t,e,n,s,r,o)=>{let a=new Uo(i,t,6,14);return o==="x"&&a.rotateY(fs/2),a.translate(e,n,s),xi(a,r)},Dn="#3b4047",Mn="#1c1f23",Su="#6d3f22",ki="#7b838b",op,Vs=(i,t=[])=>{let e=new Tn;return op||=[new Qe({vertexColors:!0,metalness:.82,roughness:.34}),new Qe({vertexColors:!0,metalness:0,roughness:.55})],[i,t].forEach((n,s)=>{if(n.length){let r=new ve(Mu(n),op[s]);r.castShadow=!0,e.add(r)}}),e};function Pl(i){let t,e;return i==="rev"?(t=Vs([En([[-.05,.035],[.04,.03],[.05,.045],[.13,.045],[.135,.125],[-.02,.125],[-.045,.095]],.036,Dn),tn(.017,.2,.12,.108,Dn),En([[.13,.066],[.3,.07],[.3,.086],[.13,.086]],.022,Dn),tn(.036,.085,.035,.082,ki,0,.036,12),...[0,1,2,3,4,5].map(n=>tn(.009,.087,.034,.082+Math.sin(n*fs/3)*.03,Mn,Math.cos(n*fs/3)*.03,.009,8)),En([[-.052,.1],[-.075,.135],[-.055,.142],[-.028,.118]],.014,ki),We(.007,.02,.03,0,.134,.295,Mn),zo(.027,.005,0,.018,.055,Dn,"x"),tn(.01,.012,.318,.108,"#050505")],[En([[-.055,.045],[.022,.04],[0,-.03],[-.022,-.105],[-.095,-.1],[-.075,-.03]],.044,Su,.012)]),e=[0,.108,.34]):i==="smg"?(t=Vs([En([[-.12,.03],[.22,.03],[.24,.055],[.24,.11],[-.12,.115]],.046,Dn),tn(.013,.15,.23,.083,Mn),tn(.021,.07,.3,.083,Dn),En([[.06,.03],[.105,.03],[.125,-.15],[.085,-.16]],.03,Mn),En([[-.12,.09],[-.3,.085],[-.3,-.02],[-.275,-.02],[-.27,.065],[-.12,.068]],.022,Mn),We(.012,.035,.012,0,.13,.2,Mn),We(.02,.025,.02,0,.128,-.07,Mn),zo(.025,.005,0,.012,.035,Dn,"x"),...[0,1,2,3].map(n=>We(.05,.012,.014,0,.083,.13+n*.026,Mn))],[En([[-.045,.035],[.018,.035],[0,-.1],[-.055,-.095]],.038,"#24282b",.01)]),e=[0,.083,.38]):i==="shot"?(t=Vs([tn(.017,.5,.06,.1,Dn,-.0175),tn(.017,.5,.06,.1,Dn,.0175),En([[-.09,.045],[.08,.05],[.1,.085],[.08,.122],[-.05,.12],[-.1,.085]],.044,ki),tn(.011,.004,.557,.1,"#050505",-.0175),tn(.011,.004,.557,.1,"#050505",.0175),zo(.026,.005,0,.028,0,Dn,"x"),We(.008,.012,.012,0,.124,.54,"#c8a24a")],[En([[-.08,.115],[-.09,.05],[-.16,.02],[-.36,-.055],[-.375,.045],[-.2,.08]],.04,Su,.012),En([[.09,.058],[.32,.066],[.32,.092],[.09,.092]],.046,Su,.01)]),e=[0,.1,.57]):i==="snip"?(t=Vs([tn(.013,.52,.1,.095,Dn),tn(.021,.06,.6,.095,Mn),En([[-.1,.06],[.14,.06],[.14,.118],[-.1,.118]],.038,Dn),tn(.021,.2,-.05,.165,Mn),tn(.031,.055,.14,.165,Mn,0,.031),tn(.027,.045,-.09,.165,Mn),We(.014,.035,.02,0,.135,0,Mn),We(.014,.035,.02,0,.135,.1,Mn),tn(.024,.003,.195,.165,"#35607a"),En([[0,.06],[.055,.06],[.05,-.015],[.005,-.012]],.026,Mn),We(.05,.01,.01,-.035,.105,-.04,ki),zo(.024,.005,0,.038,-.045,Dn,"x")],[En([[.3,.055],[.3,.088],[-.1,.1],[-.2,.09],[-.4,.1],[-.41,-.035],[-.3,-.02],[-.17,.035],[-.125,-.06],[-.075,-.055],[-.06,.045]],.042,"#4c5337",.01)]),e=[0,.095,.67]):(t=Vs([tn(.015,.05,0,0,ki),We(.012,.012,.075,.022,0,.02,ki),zo(.02,.003,0,.036,.04,ki)].map(n=>n.rotateX(-fs/2)),[xi(new Os(.058,14,10).scale(1,1.18,1).translate(0,-.045,0),"#46552f"),...[-.09,-.045,0].map(n=>xi(new Uo(n===-.045?.058:.046,.005,5,16).rotateX(fs/2).translate(0,n,0),"#364224"))]),e=[0,0,0]),t.tip=new N(...e),t.scale.setScalar(1.18),t}function ap(){let i=o=>new _l(o.map(a=>new ut(...a)),40),t=Vs([],[xi(i([[0,.118],[.045,.116],[.074,.1],[.082,.03],[.086,.006]]),"#17181b"),xi(i([[.086,.03],[.0875,.03],[.0885,.008],[.086,.008]]),"#8e2b2f"),xi(i([[.082,.01],[.105,.003],[.142,.008],[.15,.018],[.143,.012],[.104,-.004],[.08,0]]),"#17181b")]),e=t.children[0];e.material=e.material.clone(),e.material.side=un,e.position.set(0,.078,.03),e.rotation.set(-.1,0,.1);let n=[1,-1].map(o=>{let a=new Fs(.031,.031,.01,24);return a.rotateZ(fs/2),a.rotateY(o*-.22),a.translate(o*.086,.044,.052),xi(a,"#0b0c0e")}),s=[We(.166,.009,.009,0,.064,.082,"#0b0c0e"),...[1,-1].map(o=>We(.007,.008,.075,o*.085,.058,.018,"#0b0c0e"))],r=new ve(Mu([...n,...s]),new Qe({vertexColors:!0,roughness:.12,metalness:.2}));return t.add(r),t}function lp(){let n="#4f5a3c",s="#39422b";return Vs([...[-1,1].map(o=>We(.05,.1,.04,o*.3,.44639999999999996,.42000000000000004,ki)),...[-1,1].map(o=>We(.03,.05,.3,o*.595,.396,0,ki))],[We(1.15,.5184,.8,0,.2592,0,n),We(1.2,.17279999999999998,.8500000000000001,0,.612,0,s),...[-1,1].map(o=>We(.09,.5327999999999999,.8300000000000001,o*.42,.26639999999999997,0,s)),We(.52,.17,.012,0,.2592,.41200000000000003,"#f2c23e"),...[-1,0,1].map(o=>We(.045,.1,.014,o*.11,.2592,.41800000000000004,"#2b2f22"))])}var Le=[{id:"seed",name:"حب",n:3,gap:.7},{id:"rev",name:"مسدس",mag:6,spare:1/0,dmg:38,head:2.7,gap:.33,load:1.5,spread:.007,kick:.03,range:90},{id:"smg",name:"رشاش",mag:24,spare:48,dmg:11,head:1.8,gap:.085,load:1.8,spread:.024,kick:.01,range:60,auto:1},{id:"shot",name:"شوزن",mag:2,spare:10,dmg:13,head:1.4,gap:.42,load:1.6,spread:.062,kick:.06,range:26,pel:8},{id:"snip",name:"قناصة",mag:3,spare:6,dmg:100,head:3,gap:1.15,load:2.2,spread:.045,kick:.055,range:160,zoom:1},{id:"nade",name:"قنبلة",n:2,gap:.9}],Oo=()=>Le.map(i=>({n:i.mag||i.n,spare:i.spare||0})),Ll=i=>{Le.forEach((t,e)=>{i[e].n=t.mag||t.n,i[e].spare=t.spare||0})},Dl=i=>!!Le[i]?.mag,cp=1.7,bu=6.2;var{sin:en,cos:Ul,PI:ni,max:Gn,min:Vi,abs:wu,exp:hp,sqrt:hM,atan2:Fl,acos:Zv}=Math,An=(i,t,e)=>Gn(t,Vi(e,i)),Ce=(i,t,e)=>i+(t-i)*e,kr=(i,t,e)=>(e=An((e-i)/(t-i),0,1),e*e*(3-2*e)),Bo,dp,Nl,Eu,$v={"<f4":Float32Array,"|i1":Int8Array,"<u2":Uint16Array,"|u1":Uint8Array};function up(i){let t=new Uint32Array(i,0,1)[0],e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=o=>{let[a,l,u]=e.a[o];return new $v[u](i,n+a,l)},r=new Te;return r.setAttribute("position",new re(s("p"),3)),r.setAttribute("normal",new re(s("n"),3,!0)),r.setAttribute("uv",new re(s("uv"),2,!0)),r.setAttribute("skinIndex",new re(s("j"),4)),r.setAttribute("skinWeight",new re(s("w"),4,!0)),r.setAttribute("iri",new re(s("r"),1,!0)),r.setIndex(new re(s("i"),1)),r.boundingSphere=new ti(new N(0,.5,0),1.6),[r,e.bones]}function pp(i,t,e){[Bo,Nl]=up(t),dp=e?up(e)[0]:Bo,Eu=[0,1,2,3].map(n=>{let s=new Qe({map:i["bird"+n],normalMap:i.birdn,roughness:.72,metalness:0});return s.normalScale.set(.55,.55),s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float iri; varying float vIri;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vIri = iri;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vIri;`).replace("#include <opaque_fragment>",`float fz = 1. - abs(dot(normal, normalize(vViewPosition))); vec3 sh = mix(vec3(.05,.40,.31), vec3(.44,.16,.42), smoothstep(.12,.62,fz)); outgoingLight = mix(outgoingLight, outgoingLight * .72 + sh * (.03 + .34 * dot(reflectedLight.directDiffuse, vec3(.6))), vIri * .75);
#include <opaque_fragment>`)},s})}var Br=Math.hypot(.125,.035),Tu=Math.hypot(.2,.035),Jv=Fl(-.035,.125),Kv=Fl(.035,.2),jv=i=>.34+.28*kr(.1,1.8,i)+.64*kr(1.8,5.2,i),Qv={},fp=(i,t)=>{let e=Qv[i]||=t(),n=e.clone();return n.tip=e.tip,n};function mp(i=0){let t={},e=[];for(let l of Nl){let u=new To;u.name=l.n;let h=l.p<0?[0,0,0]:Nl[l.p].at;u.position.set(l.at[0]-h[0],l.at[1]-h[1],l.at[2]-h[2]),l.p>=0&&e[l.p].add(u),e.push(u),t[l.n]=u}let n=e.map(l=>l.position.clone()),s=new hl(e,Nl.map(l=>new Wt().makeTranslation(-l.at[0],-l.at[1],-l.at[2]))),r=new ll(Bo,Eu[i]);r.add(t.root),r.bind(s,new Wt),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!0,r.boundingSphere=Bo.boundingSphere,r.rotation.order="YXZ";let o={ph:Math.random()*6,walk:0,peck:0,pk:0,air:0,open:0,flap:Math.random()*6,pitch:0,bank:0,ly:0,lp:0,arm:0,dead:0,puff:0,sp:0,py:0,fold:1,crouch:0,glide:0,coo:0,dt:0,dx:0,dz:1,ac:0,vf:0,hl:0,tuck:0,flare:0,sq:0,sv:0,was:0,lv:0},a={mesh:r,bone:t,e:o,coat:i,far(l){let u=l?dp:Bo;r.geometry!==u&&(r.geometry=u)},setCoat(l){a.coat=l,r.material=Eu[l]},wear(l,u){if(l&&!a.hat&&(a.hat=fp("hat",ap),t.head.add(a.hat),a.hold=new Tn,r.add(a.hold)),!!a.hat&&(a.hat.visible!==l&&(a.hat.visible=l,l&&(o.pop=1)),u!==a.w&&(a.gun&&(a.gun.visible=!1),a.w=u,a.gun=null,u&&u!==0))){let h="g"+u;a[h]||=(()=>{let c=fp(u,()=>Pl(Le[u].id));return a.hold.add(c),c})(),a.gun=a[h],a.gun.visible=!0}},snap(){o.walk=o.peck=o.air=o.open=o.dead=o.dt=o.pitch=o.bank=o.tuck=o.flare=o.sq=o.sv=o.ac=o.hl=o.was=0},pose(l,u){let h=P=>1-hp(-u*P),c=o;u=Vi(u,.1),c.sp+=(l.sp-c.sp)*h(12),c.air+=((l.air?1:0)-c.air)*h(11);let f=l.turn||0,p=!l.air&&!l.dead;c.walk+=((p&&(l.sp>.12||wu(f)>1.1)?1:0)-c.walk)*h(13),c.peck+=((l.peck||0)-c.peck)*h(l.peck>c.peck?17:12),c.arm+=((l.aim?1:0)-c.arm)*h(13),c.dt=l.dead?c.dt+u:0,c.dead=l.dead?kr(-.1,.44,c.dt):0,c.coo+=((l.coo?1:0)-c.coo)*h(6),c.puff+=((l.puff||0)-c.puff)*h(4),c.ly+=((l.ly||0)-c.ly)*h(16),c.lp+=((l.lp||0)-c.lp)*h(16),l.sp>.3&&(c.dx+=((l.fx||0)-c.dx)*h(13),c.dz+=((l.fz??1)-c.dz)*h(13));let _=l.sp*(l.fz??1);c.ac+=((p?An((_-c.vf)/Gn(u,.004),-26,26):0)-c.ac)*h(9),c.vf=_,c.hl+=((p?An(f*.11,-.75,.75)*(1-c.arm):0)-c.hl)*h(11);let M=An(c.ly*(1-c.walk*.6)+c.hl,-1.15,1.15),m=l.air&&l.vy<-.3&&(l.h??9)<1.8;c.flare+=((m?1:0)-c.flare)*h(m?11:9),c.tuck+=((l.air&&!m?1:0)-c.tuck)*h(m?12:l.air?5.5:16),l.air&&(c.lv=l.vy),c.was&&!l.air&&(c.sv-=Vi(4.2,1.4+wu(c.lv)*.8)),c.was=l.air?1:0;for(let P=0;P<4;P++){let yt=u/4;c.sv+=(-c.sq*480-c.sv*27)*yt,c.sq=An(c.sq+c.sv*yt,-.13,.03)}let d=Gn(l.sp,p?Vi(1.5,wu(f)*.2):0),b=jv(Gn(c.sp,d*.8));c.ph+=d*u/b*2*ni;let v=c.walk*(1-c.air)*(1-c.dead),S=kr(2.4,4.8,c.sp),D=Ce(.6,.4,S),C=b*D*.5*Vi(1,c.sp/Gn(d,.1));for(let P=0;P<e.length;P++)e[P].position.copy(n[P]);let x=l.air?An((l.vy+3)/5,0,1):0,w=l.air?An(l.sp/9,0,1):0;c.glide+=((l.air&&l.vy<-1.4&&l.sp>3.5?1:0)-c.glide)*h(5);let y=Gn(1-c.glide,c.flare);c.flap+=u*Ce(29,42,Gn(x,c.flare))*(.15+.85*y);let g=en(c.flap),E=en(c.flap-1.05),L=Ce(.95,1.15,x)*y,I=Gn(c.air,0)>.12||l.dead&&c.dead<.8?1:0;c.open+=(I-c.open)*h(I?26:16);let U=Gn(c.open,c.dead*.75),H=U>.5?.001:1;for(let[P,yt]of[["L",1],["R",-1]]){let ot=P==="R"&&c.arm>.04&&c.air<.5&&!l.dead;t["fold"+P].scale.setScalar(ot?.001:H);let vt=t["arm"+P],mt=t["hand"+P],zt=ot?Ce(.3,.62,c.arm):U>.5?Ce(.35,1,kr(.5,1,U)):.001;if(vt.scale.setScalar(zt),vt.rotation.order="YZX",ot)vt.rotation.set(-1.25*c.arm,-yt*1.28*c.arm,yt*-.42),mt.rotation.set(0,yt*.5,yt*-.35),mt.scale.set(.72,1,.55);else{mt.scale.setScalar(1);let _t=c.dead;vt.rotation.set(Ce(-.12-.35*Ul(c.flap)*L*(1-_t),0,_t),yt*Ce(Ce(.12,-.1,w),.35,_t),yt*Ce(.1+g*L+c.glide*.16,-.12,_t)),mt.rotation.set(0,yt*Ce((.28-.28*Ul(c.flap))*-y*.9+c.glide*-.1,-.3,_t),yt*Ce((E*.62-.12)*L-c.glide*.06,-.15,_t))}}let V=en(c.ph*2)*Ce(.012,.034,S)*v,O=An(c.ac*.013,-.24,.22)*(1-c.peck),F=Ce(Ce(-.55,.3,w)-An(l.vy*.06,0,.32)*w+An(-l.vy*.035,0,.2)*w,-.66,c.flare);c.pitch+=((l.air?F:0)-c.pitch)*h(8),c.bank+=((l.air?An(-f*.24,-.85,.85):An(-f*c.sp*.012,-.22,.22))-c.bank)*h(6);let q=1.02,z=c.peck,B=c.pitch+z*q+S*v*.22+O+c.arm*(1-z)*-.16*(1-c.air)+c.coo*.1,Y=en(c.ph)*.055*v*(1-S*.5);t.body.rotation.order="YXZ",t.body.rotation.set(B,Y*.5-M*0,c.bank+en(c.ph)*.045*v),t.body.position.y+=V-Ce(.038,.056,S)*v-.012*z+c.sq,t.body.position.x+=en(c.ph)*.016*v;let $=1+c.puff*.05+c.coo*.045*(.5+.5*en(c.flap*.35));t.body.scale.set($,1+($-1)*.5,1);let X=(c.ph/ni%1+1)%1,nt=X<.62?1-X/.62*2:-1+2*kr(.62,1,X),dt=nt*.3*v*(1-S*.7)*Vi(1,c.sp/.8)*(1-z),J=c.arm*(1-z)*.06,xt=l.pp===void 0?0:l.pp,Rt=z*(1-.16*xt),It=c.air*Ce(.35,.95,w),ne=-c.pitch-c.arm*0,st=c.lp*(1-z);t.neck.rotation.order=t.neck2.rotation.order=t.head.rotation.order="YXZ",t.neck.rotation.set(dt*.9+S*v*.16+Rt*.92+It*.85+J+c.dead*.95,M*.3,0),t.neck2.rotation.set(dt*.5+Rt*.55-It*.1-st*.25+c.dead*.55,M*.32,0),t.head.rotation.set(-dt*1.4+Rt*.02-It*.75+ne*(1-It*.4)*(1-z)-st*.75-(S*v*.36+O)*(1-z)+c.arm*.1-c.coo*-.35,M*.38,(l.tilt||0)*(1-z)*.5),c.coo>.02?t.neck.scale.setScalar(1+c.coo*.16*(.6+.4*en(c.flap*.35))):t.neck.scale.setScalar(1),t.tail.rotation.set(c.flare*.35-O*.5-c.air*Ce(.35,-.05,w)-z*.3+V*2+c.coo*.4,0,0);let pt=1+c.air*Ce(1.25,.35,w*(1-c.flare))+c.dead*.4+c.coo*.5;t.tail.scale.set(pt,1,1);for(let[P,yt]of[["L",0],["R",ni]]){let ot=((c.ph+yt)/(2*ni)%1+1)%1,vt,mt=0,zt=0;if(ot<D)vt=Ce(C,-C,ot/D);else{let ie=(ot-D)/(1-D);vt=Ce(-C,C,ie*ie*(3-2*ie)),mt=en(ni*ie)*Ce(.08,.15,S),zt=en(ni*Vi(1,ie*1.25))*.75}vt*=v,mt*=v,zt*=v;let _t=Gn(c.tuck,c.dead*.8),R=t["leg"+P],T=t["shin"+P],Z=t["foot"+P],tt=t.body.position.y,rt=t.body.position.z,et=n[12].y,Lt=n[12].z,Mt=Ul(B),At=en(B),te=tt+et*Mt-Lt*At,ht=rt+et*At+Lt*Mt,Pt=.035+mt,Ot=-.02+vt*c.dz+c.flare*.11,Bt=Pt-te,Ct=Ot-ht,Kt=Vi(Math.hypot(Bt,Ct),(Br+Tu)*.999),qt=Fl(Ct,-Bt),de=Zv(An((Br*Br+Kt*Kt-Tu*Tu)/(2*Br*Kt),-1,1)),k=qt-de,bt=-Ul(k)*Br,Q=en(k)*Br,it=Math.hypot(Bt,Ct)||1,Tt=Bt/it*Kt,wt=Ct/it*Kt,Xt=Fl(wt-Q,-(Tt-bt)),xe=-(k-Jv),Ne=-(Xt-Kv);xe=Ce(xe,B+.75,_t),Ne=Ce(Ne,B+1.55,_t),R.rotation.x=xe-B,R.rotation.z=Math.atan(vt*c.dx*3.3)*(1-_t),T.rotation.x=Ne-xe,Z.rotation.x=Ce(-Ne+zt,.9,_t)}if(a.hat){c.pop=Gn(0,(c.pop||0)-u*5),a.hat.scale.setScalar(1+en((1-c.pop)*ni)*.35),c.kick=Gn(0,(c.kick||0)-u*7);let P=c.kick*c.kick;a.hold.visible=c.arm>.35,a.hold.position.set(-.255-.02*c.air,t.body.position.y+.06+(1-c.arm)*-.25+V,.235+(1-c.arm)*-.12-P*.07),a.hold.rotation.set(-(l.lp||0)-P*.42+(c.load||0)*.7,0,(c.load||0)*.5)}if(r.rotation.z=0,c.dead>.001){let P=c.dead,yt=c.dt;t.root.rotation.z=P*ni*.97+en(yt*13)*.1*hp(-yt*4)*P,t.root.rotation.x=-en(P*ni)*.35,t.root.position.y=P*.655+.4*en(ni*Vi(1,yt/.44))+.06*en(ni*An((yt-.44)/.2,0,1))}else t.root.rotation.z=t.root.rotation.x=0,t.root.position.y=0}};return a}var pn={x:42,z:30,solids:[["b",-43.1,0,-31.1,43.1,2.84,-30],["b",-43.1,0,30,43.1,2.84,31.1],["b",-43.1,0,-30,-42,2.84,30],["b",42,0,-30,43.1,2.84,30],["b",-43.7,0,-31.7,-41.1,4.2,-29.1],["b",-43.95,4.2,-31.95,-40.85,4.6,-28.85],["b",-43.7,0,29.1,-41.1,4.2,31.7],["b",-43.95,4.2,28.85,-40.85,4.6,31.95],["b",41.1,0,-31.7,43.7,4.2,-29.1],["b",40.85,4.2,-31.95,43.95,4.6,-28.85],["b",41.1,0,29.1,43.7,4.2,31.7],["b",40.85,4.2,28.85,43.95,4.6,31.95],["b",-36.5,0,-23.5,-21.5,9,-10.5],["b",-37.2,9,-24.2,-20.8,9.7,-9.8],["b",-21.5,0,-17.8,-19.7,.28,-13.2],["b",-21.6,7.5,-18.1,-19.4,7.8,-12.9],["b",-25.9,3.4,-10.65,-23.3,5.3,-9.35],["b",31.3,0,11.1,35.1,1.1,15.3],["c",33.2,1.26,13.2,2.3,6.16],["b",31.3,0,16.5,35.1,1.1,20.7],["c",33.2,1.26,18.6,2.3,6.16],["c",-32.6,9.76,-19,2,13.86],["b",-2.7,0,-7.8,5.7,4.25,-3.2],["b",-11.6,0,-25.65,-7.4,3.45,-23.35],["b",-5.5,0,-25.65,-1.3,3.45,-23.35],["b",.6,0,-25.65,4.8,3.45,-23.35],["b",-38.2,0,6.8,-35.8,3.45,11.2],["b",5.6,0,-6.45,13.2,2.6,-4.55],["b",-21.1,0,1.9,-18.9,3.2,4.1],["b",13.9,0,3.9,16.1,3.2,6.1],["b",22.9,0,-2.1,25.1,3.2,.1],["b",-8.1,0,-15.1,-5.9,3.2,-12.9],["c",-33,0,21,.7,2.1],["c",9,0,-14,.7,2.6],["c",36,0,-23,.7,2.2],["c",19,0,15,.7,2.3],["c",-14,0,25,.7,2],["c",-15.5,0,-7,.24,2.8],["c",26.5,0,7,.24,2.8],["c",12.5,0,23,.24,2.8],["c",-3,0,6,.24,2.8],["b",36.3,0,2.3,39.7,6.2,5.7],["b",35.95,6.2,1.95,40.05,6.65,6.05],["c",24,0,-20,4.6,.95],["c",24,.95,-20,4.15,8.8],["c",24,8.8,-20,3.8,11.8],["c",24,11.8,-20,2.2,13],["c",24,13,-20,.8,15.6],["b",-14.248,0,8.252,-11.752,2.64,10.748],["b",-11.284,0,9.116,-9.116,2.04,11.284],["b",-13.789,2.64,8.411,-11.811,4.38,10.389],["b",11.848,0,-20.152,14.152,2.44,-17.848],["b",-39.848,0,-5.248,-37.352,2.64,-2.752],["b",-39.455,0,-2.255,-37.345,2.04,-.145],["b",28.777,0,-7.723,31.223,2.24,-5.277],["b",-4.4,0,20.3,.4,1.86,24.7],["c",5.2,0,13.2,.56,1.12],["c",6.4,0,14,.56,1.12],["c",-24,0,26,.56,1.12],["c",-28,0,17,.22,7.2],["c",-11,0,17,.22,7.2],["b",-9.1,0,25.4,-6.9,3.6,27.6],["b",7.065,0,26.065,8.935,3.06,27.935],["b",35.29,0,-11.21,37.71,3.96,-8.79],["b",-25.99,9.76,-14.99,-24.01,13,-13.01],["b",11.2,0,-15.4,18.8,1.34,-10.6],["b",18.8,0,27.15,29.2,.85,28.85],["b",18.875,.85,28.075,21.325,2.2,28.825],["b",21.475,.85,28.075,23.925,2.2,28.825],["b",24.075,.85,28.075,26.525,2.2,28.825],["b",26.675,.85,28.075,29.125,2.2,28.825],["b",16.75,0,21.4,18.45,.85,27],["b",16.775,.85,21.475,17.525,2.2,24.125],["b",16.775,.85,24.275,17.525,2.2,26.925],["c",23.7,0,23.4,.36,1.1],["b",-35.3,0,24.1,-29.9,1,26.9]],wires:[[[-28,7.2,15.2],[-11,7.2,15.2],.25],[[-28,7.2,18.8],[-11,7.2,18.8],.25],[[-44.8,14.5,-6.2],[4.2,14.5,-32.6],1.6],[[-44.8,14.5,-9.8],[44.8,14.5,13.8],4.2],[[-10,14.5,32.6],[44.8,14.5,10.2],2.6],[[7.8,14.5,-32.6],[44.8,14.5,11.4],2.6],[[-11.8,14.5,32.6],[-44.8,14.5,-8.6],2.2]]};var e1={"|i1":Int8Array,"<u2":Uint16Array,"|u1":Uint8Array,"<u4":Uint32Array},{sin:gp,cos:xp,PI:ds,floor:n1}=Math,i1=new N(.62,.8,.46).normalize(),_p=["floor","floorn","brick","brickn","plaster","plastern","paint","paintn","city0","city1","sky","shade","bird0","bird1","bird2","bird3","birdn"];async function yp(i,t,e=8){let n={},s=0;return await Promise.all(_p.map(async r=>{let o=await new Promise((l,u)=>{let h=new Image;h.onload=()=>l(h),h.onerror=()=>u(Error(r)),h.src=i(r+".webp")});await o.decode?.().catch(()=>{});let a=n[r]=new fn(o);r!=="sky"&&(a.wrapS=a.wrapT=vo),a.anisotropy=e,!/n$/.test(r)&&r!=="shade"&&(a.colorSpace=vn),(r==="shade"||/^bird/.test(r))&&(a.flipY=!1),a.needsUpdate=!0,t?.(++s/_p.length)})),n}var s1=i=>{let t=i;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)};function vp(i,t,e,n){let s=new Uint32Array(n,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),o=4+s,a=y=>{let[g,E,L]=r.a[y];return new e1[L](n,o+g,E)},l=(y,g,E,L)=>{let I=a(y),U=new Float32Array(I.length);for(let H=0;H<I.length;H++)U[H]=g[H%L]+I[H]/65535*(E[H%L]-g[H%L]);return U},u=l("p",r.lo,r.hi,3),h=l("uv",r.ul,r.uh,2),c=a("n"),f=a("uv1"),p=a("c"),_=a("i"),M=new Uint8Array(256);for(let y=0;y<256;y++)M[y]=Math.round(new Gt().setRGB(y/255,0,0,vn).r*255);let m=p.map(y=>M[y]),d=new Tn;i.add(d);let b=0,v=0,S=y=>new Qe({vertexColors:!0,aoMap:e.shade,...y}),D={floor:S({map:e.floor,normalMap:e.floorn,roughness:.93}),brick:S({map:e.brick,normalMap:e.brickn,roughness:.9}),plaster:S({map:e.plaster,normalMap:e.plastern,roughness:.88}),paint:S({map:e.paint,normalMap:e.paintn,roughness:.58,side:un}),gloss:S({map:e.paint,roughness:.28,side:un})};e.shade.channel=1,D.floor.normalScale.set(.8,.8),D.paint.normalScale.set(.35,.35),D.floor.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position.xz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <map_fragment>",`#include <map_fragment>
float q1 = texture2D(map, vW * .0137 + .3).g, q2 = texture2D(map, vW.yx * .031 + .7).g; diffuseColor.rgb *= .74 + .62 * smoothstep(.05, .42, q1 * .6 + q2 * .4);`)};for(let[y,g,E]of r.g){let L=new Te;L.setAttribute("position",new re(u.subarray(b*3,(b+g)*3),3)),L.setAttribute("normal",new re(c.subarray(b*3,(b+g)*3),3,!0)),L.setAttribute("uv",new re(h.subarray(b*2,(b+g)*2),2)),L.setAttribute("uv1",new re(f.subarray(b*2,(b+g)*2),2,!0)),L.setAttribute("color",new re(m.subarray(b*3,(b+g)*3),3,!0));let I=_.subarray(v,v+E);L.setIndex(new re(g<65536?new Uint16Array(I):I,1));let U=new ve(L,D[y]);U.castShadow=y!=="floor",U.receiveShadow=!0,U.matrixAutoUpdate=!1,d.add(U),b+=g,v+=E}let C=(y,g)=>{let E=new Os(y,48,24,0,2*ds,0,ds/2+.12),L=E.attributes.uv,I=E.attributes.position;for(let H=0;H<L.count;H++)L.setY(H,Math.max(.004,Math.asin(Math.min(1,Math.max(0,I.getY(H)/y)))/(ds/2)));let U=new ve(E,new mi({map:e.sky,side:je,depthWrite:!1,fog:!1,color:new Gt(g,g,g),toneMapped:!0}));return U.renderOrder=-2,U},x=C(900,1.5);x.frustumCulled=!1,i.add(x);{let y=new Dr,g=C(50,1.25);g.material.color.setRGB(1.5,1.2,.84);let E=new ve(new Os(49,24,12,0,2*ds,ds/2+.02,ds/2),new mi({color:new Gt(.3,.28,.26),side:je}));y.add(g,E);let L=new Lr(t);i.environment=L.fromScene(y,.02,.1,100).texture,i.environmentIntensity=.92,L.dispose()}let w=new El(16772296,4.1);w.position.copy(i1).multiplyScalar(90),w.castShadow=!0,i.add(w,w.target),i.fog=new rl(12834534,90,620);{let y=w.shadow,g=y.camera;w.updateMatrixWorld();let E=new Wt().lookAt(w.position,new N,new N(0,1,0)).invert(),L=new kn,I=new N;for(let U of[-pn.x-2,pn.x+2])for(let H of[-pn.z-2,pn.z+2])for(let V of[0,15])L.expandByPoint(I.set(U,V,H).applyMatrix4(E));Object.assign(g,{left:L.min.x,right:L.max.x,top:L.max.y,bottom:L.min.y,near:20,far:170}),g.updateProjectionMatrix(),y.bias=-6e-4,y.normalBias=.035,y.radius=2.2}return r1(d,e),a1(d),{root:d,sun:w,sky:x,mats:D}}function r1(i,t){let e=s1(77),n=[[],[]],s=[[],[]],r=[[],[]],o=[[],[]],a=[[],[]],l=new Gt,u=["#e6d9bf","#d9c7a6","#efe8da","#cdb58f","#c9a48a","#d8d3c8","#cfb496","#e9dfc8","#a9b5b8"],h=(d,b,v,S,D,C,x,w,y,g)=>{let E=n[d].length/3;for(let L of[b,v,S,D])n[d].push(...L);for(let L=0;L<4;L++)r[d].push(...C),o[d].push(y.r,y.g,y.b);s[d].push(...g?[0,0,0,0,0,0,0,0].map((L,I)=>I%2?.985:.02):[0,0,x,0,x,w,0,w]),a[d].push(E,E+1,E+2,E,E+2,E+3)},c=(d,b,v,S,D,C,x,w,y)=>{let g=d-S/2,E=d+S/2,L=v-C/2,I=v+C/2,U=b+D,H=34,V=Math.max(1,Math.round(D/H*4))/4,O=F=>Math.max(1,Math.round(F/H*4))/4;h(x,[g,b,I],[E,b,I],[E,U,I],[g,U,I],[0,0,1],O(S),V,w,y),h(x,[E,b,L],[g,b,L],[g,U,L],[E,U,L],[0,0,-1],O(S),V,w,y),h(x,[E,b,I],[E,b,L],[E,U,L],[E,U,I],[1,0,0],O(C),V,w,y),h(x,[g,b,L],[g,b,I],[g,U,I],[g,U,L],[-1,0,0],O(C),V,w,y),h(x,[g,U,I],[E,U,I],[E,U,L],[g,U,L],[0,1,0],0,0,w,!0)},f=-86,p=(d,b)=>d.clone().multiplyScalar(b);c(0,f,0,pn.x*2+2.1,-f-.04,pn.z*2+2.1,0,l.set("#e6d9bf").clone());for(let d=-8;d<=8;d++)for(let b=-8;b<=8;b++){let v=d*104+(e()-.5)*14,S=b*82+(e()-.5)*12,D=Math.hypot(v,S);if(Math.abs(d)<1&&Math.abs(b)<1||D>720)continue;let C=Math.abs(d)<=1&&Math.abs(b)<=1,x=!C&&e()<.2,w=50+e()*32,y=40+e()*24,g=C?-12-e()*14+(e()<.3?14:0):x?26+e()*74:-26+e()*40,E=e()<.55?0:1;l.set(u[n1(e()*u.length)]);let L=l.clone();c(v,f,S,w,g-f,y,E,L);for(let I of[-1,1])c(v+I*(w/2-.6),g,S,1.2,2.4,y,E,L,1),c(v,g,S+I*(y/2-.6),w,2.4,1.2,E,L,1);if(c(v+(e()-.5)*w*.5,g,S+(e()-.5)*y*.5,11,8,9,E,p(L,.92),1),D<420)for(let I=0;I<5;I++)c(v+(e()-.5)*w*.8,g,S+(e()-.5)*y*.8,2+e()*5,1.6+e()*3,2+e()*4,E,l.set(["#dfe0dc","#8f959a","#b7b2a6"][I%3]).clone(),1)}c(-250,f,-330,34,270,34,1,l.set("#b9c9d2").clone()),c(300,f,-260,40,215,30,0,l.set("#d4c4a6").clone());let _=(d,b,v,S)=>{let D=n[1].length/3,C=14;for(let[x,w]of v)for(let y=0;y<=C;y++){let g=y/C*2*ds;n[1].push(d+xp(g)*x,w,b+gp(g)*x),r[1].push(xp(g),.15,gp(g)),o[1].push(S.r,S.g,S.b),s[1].push(.02,.985)}for(let x=0;x<v.length-1;x++)for(let w=0;w<C;w++){let y=D+x*(C+1)+w,g=y+C+1;a[1].push(y,g,y+1,g,g+1,y+1)}},M=l.set("#f3ead6").clone();_(150,190,[[8,f],[7,0],[7,12],[10,14],[10,17],[6,17.5],[5.4,44],[8.4,46],[8.4,49],[4.4,49.5],[4.2,60],[5.4,61],[5,65],[3,70],[.6,73],[.4,80],[0,80]],M),_(190,215,[[26,f],[26,-8],[27,-6],[24,6],[17,15],[8,20],[1,22],[.8,30],[0,30]],M),_(-175,260,[[6,f],[5.4,8],[8,10],[8,13],[4.6,13.5],[4.2,38],[6.4,40],[6.4,42],[3,43],[2.6,52],[.4,60],[0,66]],M);for(let d of[0,1]){let b=new Te;b.setAttribute("position",new Qt(n[d],3)),b.setAttribute("normal",new Qt(r[d],3)),b.setAttribute("uv",new Qt(s[d],2)),b.setAttribute("color",new Qt(o[d],3)),b.setIndex(a[d]);let v=new ve(b,new Qe({map:t["city"+d],vertexColors:!0,roughness:1,color:15921129}));v.matrixAutoUpdate=!1,i.add(v)}let m=new ve(new yl(900,32),new Qe({color:10129796,roughness:1}));m.rotation.x=-ds/2,m.position.y=f,i.add(m)}var o1=([i,t,e],n)=>[i[0]+(t[0]-i[0])*n,i[1]+(t[1]-i[1])*n-e*4*n*(1-n),i[2]+(t[2]-i[2])*n];function a1(i){let t=new Qe({color:1513498,roughness:.7});for(let e of pn.wires){let n=new Co(Array.from({length:25},(r,o)=>new N(...o1(e,o/24)))),s=new ve(new Ml(n,48,e[2]<1?.045:.07,5),t);s.castShadow=!0,s.matrixAutoUpdate=!1,i.add(s)}}var{sin:ii,cos:ms,PI:Au,max:ko,min:Vr,random:ee}=Math,Xe=(i=0,t=0,e=0)=>new N(i,t,e),Vo=new Wt,Mp=new pi,Sp=new Vn,_i=Xe(),ps=Xe(),zl=new Gt,Hr=new Wt().makeScale(0,0,0),l1=()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");for(let e=0;e<26;e++){let n=ee()*6.28,s=ee()*34,r=64+ms(n)*s,o=64+ii(n)*s,a=14+ee()*20,l=t.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,.17)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(0,0,128,128)}return new Nr(i)},c1=()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.translate(64,64);let e=t.createRadialGradient(0,0,0,0,0,60);e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,226,150,.95)"),e.addColorStop(.6,"rgba(255,140,40,.4)"),e.addColorStop(1,"rgba(255,90,0,0)"),t.fillStyle=e,t.beginPath();for(let n=0;n<22;n++){let s=n/22*6.283,r=n%2?22:40+n*37%23;t.lineTo(ms(s)*r,ii(s)*r)}return t.fill(),new Nr(i)};function bp(i,t,e){let n=new Tn;i.add(n);let s=l1(),r=c1(),o=0,a=(z,B,Y)=>Array.from({length:z},()=>{let $=new al(new wo({map:B,transparent:!0,depthWrite:!1,blending:Y?yo:as}));return $.visible=!1,n.add($),{s:$,t:9,d:1,v:Xe(),a:0,r0:0,r1:0,o:1}}),l=a(40,s),u=a(14,r,!0),h=0,c=0,f=(z,B,Y,$,X,nt=.7,dt)=>{let J=l[h=(h+1)%l.length];J.s.position.copy(z),J.s.material.color.set(X),J.s.material.rotation=ee()*6,J.r0=B,J.r1=Y,J.d=$,J.t=0,J.o=nt,J.v.copy(dt||Xe(0,.3,0)),J.s.visible=!0},p=(z,B,Y)=>{let $=u[c=(c+1)%u.length];$.s.position.copy(z),$.s.material.rotation=ee()*6,$.r0=B,$.r1=B*1.25,$.d=Y,$.t=0,$.o=1,$.v.set(0,0,0),$.s.visible=!0},_=(z,B,Y)=>{let $=new Ur(B,Y,z);$.frustumCulled=!1,$.castShadow=!1;for(let X=0;X<z;X++)$.setMatrixAt(X,Hr),$.setColorAt(X,zl.set("#fff"));return n.add($),{m:$,l:Array.from({length:z},()=>({t:99,d:0,p:Xe(),v:Xe(),r:Xe(),w:Xe(),s:1})),i:0}},M=new Te;{let z=[],B=[];for(let $=0;$<=7;$++){let X=$/7,nt=.034*ii(Au*Vr(1,X*.85+.1))**.7,dt=(X-.5)*.22,J=.02*(X-.5)**2*8;if(z.push(-nt,J,dt,0,J+.006,dt,nt,J,dt),$<7){let xt=$*3;B.push(xt,xt+3,xt+1,xt+1,xt+3,xt+4,xt+1,xt+4,xt+2,xt+2,xt+4,xt+5)}}M.setAttribute("position",new Qt(z,3)),M.setIndex(B),M.computeVertexNormals()}let m=_(110,M,new Qe({side:un,roughness:.8})),d=_(90,new Do(.05,0),new Qe({roughness:.9,flatShading:!0})),b=[["#a9b1bb","#6c7581","#33695f"],["#6c7581","#3b3f47","#8f98a4"],["#454b55","#33373f","#555c67"],["#ece8e2","#b39a8d","#7a4436"]],v=(z,B,Y,$,X,nt)=>{let dt=z.i=(z.i+1)%z.l.length,J=z.l[dt];J.p.copy(B),J.v.copy(Y),J.r.set(ee()*6,ee()*6,ee()*6),J.w.set(ee()*8-4,ee()*8-4,ee()*8-4),J.s=$,J.t=0,J.d=X,J.rest=!1,z.m.setColorAt(dt,zl.set(nt)),z.m.instanceColor.needsUpdate=!0},S=(()=>{let z=document.createElement("canvas");z.width=z.height=64;let B=z.getContext("2d"),Y=B.createRadialGradient(32,32,3,32,32,30);return Y.addColorStop(0,"rgba(12,12,12,.95)"),Y.addColorStop(.3,"rgba(30,28,26,.8)"),Y.addColorStop(.5,"rgba(150,145,138,.45)"),Y.addColorStop(1,"rgba(120,115,108,0)"),B.fillStyle=Y,B.fillRect(0,0,64,64),new Nr(z)})(),D=new Ur(new Pr(.26,.26),new mi({map:S,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),80);D.frustumCulled=!1;for(let z=0;z<80;z++)D.setMatrixAt(z,Hr);n.add(D);let C=0,x=new Fs(.008,.008,1,5);x.rotateX(Au/2),x.translate(0,0,.5);let w=Array.from({length:16},()=>{let z=new ve(x,new mi({color:16769696,transparent:!0,depthWrite:!1,blending:yo}));return z.visible=!1,n.add(z),{m:z,t:9}}),y=0,g=new Tl(16756832,0,14,1.6);n.add(g);let E=0,L=260,I=new Ur(new Do(.058,1).scale(1,.72,1.25),new Qe({color:16777215,roughness:.55}),L);I.castShadow=!0,I.receiveShadow=!0,I.frustumCulled=!1;let U=new Map,H=[];for(let z=L-1;z>=0;z--)I.setMatrixAt(z,Hr),I.setColorAt(z,zl.set("#fff")),H.push(z);n.add(I);let V=[],O=["#f3c84a","#e9b233","#f6dc8a","#d99a2b","#c9b48a"],F={root:n,smoke:f,clearGrain(){for(let[,z]of U)I.setMatrixAt(z.i,Hr),H.push(z.i);U.clear(),V.length=0,I.instanceMatrix.needsUpdate=!0},grains:U,addGrain(z,B,Y,$){if(U.has(z)||!H.length)return;let X=H.pop(),nt={i:X,x:B,z:Y,r:z*1.7%6.28,s:.85+z*37%10/22};U.set(z,nt),I.setColorAt(X,zl.set(O[z%O.length])),I.instanceColor.needsUpdate=!0,$?V.push({g:nt,id:z,t:0,d:.45+ee()*.2,from:$}):q(nt,B,.045,Y)},dropGrain(z){let B=U.get(z);B&&(U.delete(z),I.setMatrixAt(B.i,Hr),I.instanceMatrix.needsUpdate=!0,H.push(B.i))},feathers(z,B,Y=16,$=1){for(let X=0;X<Y;X++){let nt=ee()*6.28,dt=1.2+ee()*2.6*$;v(m,ps.copy(z).add(_i.set(ee()*.3-.15,ee()*.3,ee()*.3-.15)),_i.set(ms(nt)*dt,1+ee()*2.6*$,ii(nt)*dt),.7+ee()*.9,13+ee()*9,b[B][X%3])}f(z,.3,1.1,.5,"#e9ebee",.5)},muzzle(z,B,Y){let $=Y===3?.95:Y===4?.85:Y===2?.42:.62;p(ps.copy(z).addScaledVector(B,.08),$,.055);for(let X=0;X<(Y===2?1:3);X++)f(ps.copy(z).addScaledVector(B,.15+X*.22),.14,.6+ee()*.5,.55+ee()*.4,"#dfe0df",Y===2?.22:.42,Xe(B.x*1.3,.45+B.y,B.z*1.3));g.position.copy(z).addScaledVector(B,.3),E=1},streak(z,B){let Y=w[y=(y+1)%w.length],$=z.distanceTo(B);$<1.4||(Y.m.position.copy(z),Y.m.lookAt(B),Y.l=$,Y.t=0,Y.a=z.clone(),Y.b=B.clone(),Y.m.visible=!0)},strike(z,B,Y){Vo.lookAt(Xe(B[0],B[1],B[2]),Xe(),Math.abs(B[1])>.9?Xe(1,0,0):Xe(0,1,0)),Vo.setPosition(z.x+B[0]*.012,z.y+B[1]*.012,z.z+B[2]*.012),C=(C+1)%80,D.setMatrixAt(C,Vo),D.instanceMatrix.needsUpdate=!0,f(ps.copy(z).add(_i.set(B[0]*.12,B[1]*.12,B[2]*.12)),.12,.62,.55,Y?"#b9b9b9":"#d6cbb8",.55,Xe(B[0]*.9,B[1]*.9+.2,B[2]*.9));for(let $=0;$<5;$++)v(d,z,_i.set(B[0]*2+ee()*3-1.5,B[1]*2+ee()*2.6,B[2]*2+ee()*3-1.5),.3+ee()*.6,1.6,Y?"#77787c":"#b98a70")},boom(z){p(z,4.6,.12),p(ps.copy(z).add(_i.set(0,.6,0)),3.4,.2);for(let B=0;B<12;B++){let Y=ee()*6.28,$=ee()*1.8;f(ps.set(z.x+ms(Y)*$,z.y+.3+ee()*1.4,z.z+ii(Y)*$),.8,2.8+ee()*1.6,1.3+ee()*.9,B%3?"#8d8a86":"#4e4a46",.75,Xe(ms(Y)*1.4,1+ee(),ii(Y)*1.4))}for(let B=0;B<26;B++){let Y=ee()*6.28;v(d,z,_i.set(ms(Y)*(2+ee()*6),3+ee()*6,ii(Y)*(2+ee()*6)),.6+ee()*1.3,2.6,B%2?"#5b5c60":"#8a8b8e")}g.position.copy(z).add(_i.set(0,1,0)),E=4},dust(z){for(let B=0;B<3;B++){let Y=ee()*6.28;f(ps.copy(z).add(_i.set(ms(Y)*.2,.08,ii(Y)*.2)),.14,.7,.5,"#c9c5bd",.28,Xe(ms(Y)*.8,.25,ii(Y)*.8))}},tick(z){for(let B of[l,u])for(let Y of B)if(Y.t<Y.d){Y.t+=z;let $=Vr(1,Y.t/Y.d);Y.s.position.addScaledVector(Y.v,z),Y.v.multiplyScalar(1-z*1.6),Y.s.scale.setScalar(Y.r0+(Y.r1-Y.r0)*(1-(1-$)**2)),Y.s.material.opacity=Y.o*(B===u?1-$*$:Vr(1,(1-$)*1.5)),$>=1&&(Y.s.visible=!1)}for(let B of[m,d]){let Y=!1;B.l.forEach(($,X)=>{if($.t>=$.d)return;Y=!0,$.t+=z;let nt=B===m,dt=$.p.y<14?t.ground($.p.x,$.p.z,$.p.y,.02)+(nt?.012:.03):0;$.rest||($.v.y-=(nt?5:16)*z,nt&&($.v.multiplyScalar(1-z*2.4),$.v.y=ko($.v.y,-.75),$.v.x+=ii($.t*5+X)*z*2.2),$.p.addScaledVector($.v,z),$.r.addScaledVector($.w,z*(nt?.4:1.6)),$.p.y<=dt&&($.p.y=dt,nt||Math.abs($.v.y)<1.4?($.rest=!0,nt&&($.r.x=0,$.r.z=0)):($.v.y*=-.32,$.v.x*=.6,$.v.z*=.6)));let J=$.s*Vr(1,($.d-$.t)*2);$.t>=$.d?B.m.setMatrixAt(X,Hr):B.m.setMatrixAt(X,Vo.compose($.p,Mp.setFromEuler(Sp.set($.r.x,$.r.y,$.r.z)),_i.setScalar(J)))}),Y&&(B.m.instanceMatrix.needsUpdate=!0)}for(let B of w)if(B.m.visible){B.t+=z;let Y=Vr(B.l,B.t*260),$=ko(0,Y-7);if($>=B.l-.1){B.m.visible=!1;continue}B.m.position.lerpVectors(B.a,B.b,$/B.l),B.m.scale.set(1,1,ko(.1,Y-$)),B.m.material.opacity=.75}for(let B=V.length-1;B>=0;B--){let Y=V[B];Y.t+=z;let $=Vr(1,Y.t/Y.d);U.has(Y.id)&&q(Y.g,Y.from.x+(Y.g.x-Y.from.x)*$,Y.from.y*(1-$)+ii($*Au)*.55+.045,Y.from.z+(Y.g.z-Y.from.z)*$),$>=1&&V.splice(B,1)}E=ko(0,E-z*14*ko(1,E)),g.intensity=E*26},warm(z){for(let B of[l,u])B[0].s.visible=z;w[0].m.visible=z,z&&(w[0].l=1,w[0].t=0,w[0].a=Xe(),w[0].b=Xe())}};function q(z,B,Y,$){I.setMatrixAt(z.i,Vo.compose(ps.set(B,Y,$),Mp.setFromEuler(Sp.set(0,z.r,0)),_i.setScalar(z.s))),I.instanceMatrix.needsUpdate=!0}return F}var{min:Wn,max:Un,abs:Sn,sqrt:wp,hypot:yi,sin:Tp,cos:Cu,atan2:h1,PI:Ol}=Math,fe=(i,t,e)=>Un(t,Wn(e,i)),Xn=i=>(i=(i+Ol)%(2*Ol),i<0?i+Ol:i-Ol);function Bl(i){let t=i.solids,e=i.x+1,n=i.z+1,s=t.filter(x=>x[0]==="b").map(x=>x.slice(1)),r=t.filter(x=>x[0]==="c").map(x=>x.slice(1)),o=i.wires;{let x=[...s,...r.map(g=>[g[0]-g[3],g[1],g[2]-g[3],g[0]+g[3],g[4],g[2]+g[3]])],w=.27*2+.08,y=[];for(let g of x)for(let E of x)if(g!==E)for(let[L,I]of[[0,2],[2,0]]){let U=E[L]-g[L+3],H=Un(g[I],E[I]),V=Wn(g[I+3],E[I+3]),O=Un(g[1],E[1]),F=Wn(g[4],E[4]);if(U>0&&U<w&&V-H>.05&&F-O>.3){let q=[0,O,0,0,F,0];q[L]=g[L+3],q[L+3]=E[L],q[I]=H,q[I+3]=V,y.push(q)}}s.push(...y)}let a=([x,w,y],g)=>x[1]+(w[1]-x[1])*g-y*4*g*(1-g);function l(x,w,y,g=.16){let E=0,L=0;for(let I of s)I[4]>E&&I[4]<=y+.3&&x>I[0]-g&&x<I[3]+g&&w>I[2]-g&&w<I[5]+g&&(E=I[4]);for(let I of r)I[4]>E&&I[4]<=y+.3&&yi(x-I[0],w-I[2])<I[3]+g*.5&&(E=I[4]);for(let I of o){let[U,H]=I,V=H[0]-U[0],O=H[2]-U[2],F=fe(((x-U[0])*V+(w-U[2])*O)/(V*V+O*O),0,1);if(yi(U[0]+V*F-x,U[2]+O*F-w)<.3){let q=a(I,F)+.06;q>E&&q<=y+.12&&(E=q,L=1)}}return l.wire=L,E}let u=(x,w,y,g=.27,E=.92)=>{for(let L of s)if(w+E>L[1]&&w+.3<L[4]&&x>L[0]-g&&x<L[3]+g&&y>L[2]-g&&y<L[5]+g)return!0;for(let L of r)if(w+E>L[1]&&w+.3<L[4]&&yi(x-L[0],y-L[2])<L[3]+g)return!0;return!1};function h(x){for(let w=0;w<3;w++){let y=!1;for(let g of s)if(x.y+.92>g[1]&&x.y+.3<g[4]){let E=g[0]-.27,L=g[3]+.27,I=g[2]-.27,U=g[5]+.27;if(x.x>E&&x.x<L&&x.z>I&&x.z<U){let H=x.x-E,V=L-x.x,O=x.z-I,F=U-x.z,q=Wn(H,V,O,F);q===H?x.x=E:q===V?x.x=L:q===O?x.z=I:x.z=U,y=!0}}for(let g of r)if(x.y+.92>g[1]&&x.y+.3<g[4]){let E=x.x-g[0],L=x.z-g[2],I=yi(E,L),U=g[3]+.27;if(I<U){let H=I>1e-4?U/I:0;x.x=H?g[0]+E*H:g[0]+U,x.z=H?g[2]+L*H:g[2],y=!0}}if(x.x=fe(x.x,-e,e),x.z=fe(x.z,-n,n),!y)return w>0}return!0}function c(x,w,y){let g=Un(1,Math.ceil(y/.017)),E=y/g;for(let L=0;L<g;L++)f(x,w,E)}function f(x,w,y){let g=Wn(1,yi(w.mx,w.mz)),E=w.face!==void 0,L=E?w.face:g>.05?h1(w.mx,w.mz):x.yaw,I=Xn(L-x.yaw),U=x.air?9.5*(w.run?1.15:1):(w.run?5.4:2.1)*(E||g<.05?1:.4+.6*Un(0,Cu(I))),H=x.air?13:24,V=w.mx*U*(w.slow||1),O=w.mz*U*(w.slow||1),F=V-x.vx,q=O-x.vz,z=yi(F,q),B=Wn(1,H*y/Un(z,1e-6));x.vx+=F*B,x.vz+=q*B;let Y=E?16:x.air?5.5:8.5,$=fe(I*(E?24:11),-Y,Y),X=x.om||0,nt=(E?420:95)*y;if(x.om=X+fe($-X,-nt,nt),x.om*I>0&&Sn(x.om*y)>Sn(I)&&(x.om=I/y),x.yaw=Xn(x.yaw+x.om*y),x.turn=x.om,w.up&&(x.st>.04||!x.air&&x.st>.12))x.air?x.vy=Wn(x.vy+26*y,5.4):(x.air=1,x.vy=4.6,x.y+=.02,x.st-=.03),x.st=Un(0,x.st-y*.115),x.y>21&&(x.vy=Wn(x.vy,0));else if(x.air){let It=yi(x.vx,x.vz)>3?-3.1:-5.6;x.vy=x.vy>It?Un(It,x.vy-15*y):Wn(It,x.vy+20*y)}x.air||(x.st=Wn(1,x.st+y*.22)),x.x+=x.vx*y,x.z+=x.vz*y;let dt=x.y;x.air&&(x.y+=x.vy*y);let J=x.x,xt=x.z;if(x.air&&x.vy>0)for(let It of s)It[1]>.5&&x.x>It[0]-.27&&x.x<It[3]+.27&&x.z>It[2]-.27&&x.z<It[5]+.27&&dt+.92<=It[1]+.01&&x.y+.92>It[1]&&(x.y=It[1]-.92,x.vy=0);h(x),Sn(x.x-J)+Sn(x.z-xt)>1e-6?(x.vx=x.vx*.8,x.vz=x.vz*.8,x.bump=1):x.bump=0;let Rt=l(x.x,x.z,Un(x.y,dt));x.wire=l.wire,x.air?x.vy<=0&&x.y<=Rt+.001&&(x.y=Rt,x.vy=0,x.air=0,x.land=1):Rt<x.y-.02?x.y-Rt>.3?(x.air=1,x.vy=0):x.y=Un(Rt,x.y-6*y):x.y=Rt}let p={t:0,n:[0,1,0]};function _(x,w,y=200){let g=y,E=0,L=0,I=0;if(w[1]<-1e-6){let U=-x[1]/w[1];U>0&&U<g&&Sn(x[0]+w[0]*U)<e+1&&Sn(x[2]+w[2]*U)<n+1&&(g=U,L=1)}for(let U of s){let H=0,V=g,O=-1,F=0,q=!0;for(let z=0;z<3;z++){let B=U[z],Y=U[z+3];if(Sn(w[z])<1e-9){if(x[z]<B||x[z]>Y){q=!1;break}}else{let $=(B-x[z])/w[z],X=(Y-x[z])/w[z],nt=-1;if($>X){let dt=$;$=X,X=dt,nt=1}if($>H&&(H=$,O=z,F=nt),X<V&&(V=X),H>V){q=!1;break}}}q&&O>=0&&H<g&&(g=H,E=O===0?F:0,L=O===1?F:0,I=O===2?F:0)}for(let U of r){let H=x[0]-U[0],V=x[2]-U[2],O=w[0]*w[0]+w[2]*w[2],F=H*w[0]+V*w[2],q=H*H+V*V-U[3]*U[3],z=F*F-O*q;if(O>1e-9&&z>0){let B=(-F-wp(z))/O,Y=x[1]+w[1]*B;B>0&&B<g&&Y>U[1]&&Y<U[4]&&(g=B,E=(H+w[0]*B)/U[3],L=0,I=(V+w[2]*B)/U[3])}if(w[1]<0){let B=(U[4]-x[1])/w[1];B>0&&B<g&&yi(H+w[0]*B,V+w[2]*B)<U[3]&&(g=B,E=I=0,L=1)}}return p.t=g,p.n=[E,L,I],g}let M=(x,w)=>{let y=[w[0]-x[0],w[1]-x[1],w[2]-x[2]],g=yi(...y);return g<.01?!0:_(x,[y[0]/g,y[1]/g,y[2]/g],g)>=g-.02},m=(x,w=[])=>{let y=x.peck?.42:(x.air,.3),g=x.peck?.16:x.air?.72:.9;return w[0]=x.x+Tp(x.yaw)*y,w[1]=x.y+g,w[2]=x.z+Cu(x.yaw)*y,w},d=(x,w,y,g,E,L)=>{let I=x[0]-y,U=x[1]-g,H=x[2]-E,V=I*w[0]+U*w[1]+H*w[2],O=I*I+U*U+H*H-L*L,F=V*V-O;if(F<0)return-1;let q=-V-wp(F);return q>0?q:O<0?0:-1},b=[];function v(x,w,y,g=0){let E=Tp(y.yaw),L=Cu(y.yaw),I=y.y+(y.dead?.2:.5);m(y,b);let U=d(x,w,b[0],b[1],b[2],.155+g*.6),H=d(x,w,y.x+E*.05,I,y.z+L*.05,.27+g),V=d(x,w,y.x-E*.22,I-.04,y.z-L*.22,.2+g),O=[U,H,V].filter(q=>q>=0);if(!O.length)return null;let F=Wn(...O);return{t:F,head:U>=0&&U<=F+.12}}let S=(x,w,y=.6)=>Sn(x)<i.x-.8&&Sn(w)<i.z-.8&&!u(x,0,w,y,1.2);function D(x,w){x.vy-=16*w;let y=yi(x.vx,x.vy,x.vz);if(y<.02)return;let g=[x.vx/y,x.vy/y,x.vz/y],E=y*w,L=_([x.x,x.y,x.z],g,E+.12);if(L<E+.12){let I=p.n,U=Un(0,L-.12);x.x+=g[0]*U,x.y+=g[1]*U,x.z+=g[2]*U;let H=x.vx*I[0]+x.vy*I[1]+x.vz*I[2];x.vx=(x.vx-1.42*H*I[0])*.72,x.vy=(x.vy-1.42*H*I[1])*.72,x.vz=(x.vz-1.42*H*I[2])*.72,x.hits=(x.hits||0)+1}else x.x+=x.vx*w,x.y+=x.vy*w,x.z+=x.vz*w;x.y<.1&&Sn(x.x)<e&&Sn(x.z)<n&&(x.y=.1,x.vy=Sn(x.vy)*.3)}let C=[];for(let x of s)if(x[4]>1.5&&x[3]-x[0]>.9&&x[5]-x[2]>.9){let w=x[3]-x[0],y=x[5]-x[2],g=Un(1,Wn(8,Math.round(Un(w,y)/6)));for(let E=0;E<g;E++){let L=(E+.5)/g,I=fe(w>=y?x[0]+w*L:(x[0]+x[3])/2,-e+.1,e-.1),U=fe(w>=y?(x[2]+x[5])/2:x[2]+y*L,-n+.1,n-.1);Sn(l(I,U,x[4]+.1)-x[4])<.02&&!u(I,x[4],U,.3)&&C.push([I,x[4],U])}}for(let x of o)for(let w of[.25,.4,.5,.6,.75]){let y=x[0][0]+(x[1][0]-x[0][0])*w,g=x[0][2]+(x[1][2]-x[0][2])*w;Sn(y)<i.x&&Sn(g)<i.z&&C.push([y,a(x,w)+.06,g])}return{move:c,ground:l,inside:u,ray:_,hit:p,sees:M,hitBird:v,headAt:m,free:S,ball:D,spots:C,box:s,cyl:r,X:e,Z:n}}var{min:Gr,max:mn,abs:gs,hypot:ue,sin:Hi,cos:Gi,atan2:Ep,PI:vM,floor:Ru,round:Ee}=Math,qn=1,Wr=2,Hs=4,Gs=8,Hl=16,Wo=32,Ho=7,kl=8,Iu=30,Vl={mode:"pts",min:4,rounds:3,bots:5,level:1,flock:28},u1=["زاجل","نفّاخ","هزّاز","شقلباز","قطيفي","يماني","بخاري","مسكي"],Pu=[{react:1.35,err:.105,sharp:.35,thr:1.25},{react:.85,err:.062,sharp:.6,thr:1},{react:.48,err:.034,sharp:.9,thr:.85}],f1=i=>{let t="";for(let e=0;e<i.length;e+=4096)t+=String.fromCharCode(...i.subarray(e,e+4096));return btoa(t)},Ap=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Go=class{constructor(t,{send:e,tap:n=null,rnd:s=Math.random,now:r=()=>performance.now(),keep:o=null}){this.P=Bl(t),this.MAP=t,this.sendTo=e,this.tap=n,this.R=s,this.now=r,this.cfg={...Vl},this.ag=new Map,this.birds=[],this.grains=new Map,this.gid=1,this.on="lobby",this.lead=null,this.round=0,this.t=0,this.ev=[],this.acc=0,this.hist=[],this.nades=[],this.past={},o&&(this.past=o.past||{},this.cfg={...Vl,...o.cfg},this.resume=o.on==="play",this.round=mn(0,(o.round||0)-(this.resume?1:0)),this.oldBots=o.bots||[],this.was=o.was||[])}humans(){return[...this.ag.values()].filter(t=>!t.bot&&t.on)}can(t){return this.kicked?.has(t)?"صاحب الغرفة طلّعك.":!this.ag.get(t)&&this.humans().length>=kl?"الغرفة مليانة.":""}join(t,e){let n=this.ag.get(t);if(!n){if(this.humans().length>=kl)return"الغرفة مليانة.";if(this.ag.size>=kl){let r=[...this.ag.values()].find(o=>o.bot)||[...this.ag.values()].find(o=>!o.on);r&&this.remove(r.id)}let s=this.past[t];n={id:t,name:"",bot:!1,pts:s?.pts||0,ko:s?.ko||0,bad:s?.bad||0,on:!0,alive:!1,body:-1,back:0},this.ag.set(t,n),this.on==="play"&&(n.back=this.cfg.mode==="pts"&&this.phase==="live"?this.t+1.5:1/0)}return n.on=!0,n.name=this.clean(e,n),this.lead||=t,this.on==="play"&&n.alive?this.tell(n,this.goMsg(n)):this.on==="play"&&this.tell(n,this.goMsg(n)),n.back===1/0&&this.phase==="live"&&(this.cfg.mode==="pts"||n.grace>this.t)&&(n.back=this.t+.6),n.grace=0,this.view(),""}clean(t,e){t=String(t||"").replace(/[<>&"]/g,"").replace(/\s+/g," ").trim().slice(0,12)||"حمامة";let n=[...this.ag.values()].filter(o=>o!==e).map(o=>o.name),s=t,r=2;for(;n.includes(s);)s=t+" "+r++;return s}remove(t){let e=this.ag.get(t);e&&(e.body>=0&&this.free(e),this.ag.delete(t))}drop(t,e){let n=this.ag.get(t);!n||n.bot||(this.past[t]={pts:n.pts,ko:n.ko,bad:n.bad},n.on=!1,n.grace=n.alive&&!e?this.t+15:0,n.body>=0&&this.free(n),n.alive=!1,n.back=1/0,(e||this.on==="lobby")&&this.ag.delete(t),this.view())}free(t){let e=this.birds[t.body];e&&e.who===t.id&&(e.who=null,e.armed=!1,e.hat=!1,e.lp=0,this.calm(e)),t.body=-1}tell(t,e){!t.bot&&t.on&&this.sendTo(t.id,e)}all(t){this.tap?.(t);for(let e of this.ag.values())this.tell(e,t)}view(){this.all({t:"v",on:this.on,cfg:this.cfg,round:this.round,phase:this.phase,left:this.left(),lead:this.lead,win:this.win||null,ps:[...this.ag.values()].map(t=>({id:t.id,name:t.name,pts:t.pts,ko:t.ko,bad:t.bad,bot:t.bot?1:0,on:t.on?1:0,up:t.alive?1:0}))})}left(){return this.on==="play"?mn(0,this.phase==="live"?this.end-this.t:this.next-this.t):0}save(){let t={...this.past};for(let e of this.ag.values())e.bot||(t[e.id]={pts:e.pts,ko:e.ko,bad:e.bad});return{cfg:this.cfg,round:this.round,on:this.on,past:t,was:this.humans().map(e=>e.id),bots:this.oldBots?.length?this.oldBots:[...this.ag.values()].filter(e=>e.bot).map(e=>({name:e.name,pts:e.pts,ko:e.ko,bad:e.bad}))}}setCfg(t){let e=this.cfg;["pts","last"].includes(t.mode)&&(e.mode=t.mode);for(let[n,s,r]of[["min",1,15],["rounds",1,99],["bots",0,7],["level",0,2],["flock",14,40]])Number.isFinite(t[n])&&(e[n]=fe(Ee(t[n]),s,r));this.view()}start(t){if(!t){this.round=0,this.past={},this.oldBots=[];for(let e of this.ag.values())e.pts=e.ko=e.bad=0}this.on="play",this.win=null,this.fill(),this.newRound()}fill(){for(let[s,r]of[...this.ag])r.on||this.ag.delete(s);let t=this.humans().length,e=this.demo?0:fe(mn(t<2?1:0,this.cfg.bots),0,kl-t),n=[...this.ag.values()].filter(s=>s.bot);for(let s of n.slice(e))this.ag.delete(s.id);for(let s=n.length;s<e;s++){let r=this.oldBots?.shift(),o=r?.name||u1.find(l=>![...this.ag.values()].some(u=>u.name===l))||"بوت "+s,a="b"+this.gid++;this.ag.set(a,{id:a,name:o,bot:!0,pts:r?.pts||0,ko:r?.ko||0,bad:r?.bad||0,on:!0,alive:!1,body:-1,back:0})}}spot(t=.7){for(let e=0;e<60;e++){let n=(this.R()*2-1)*(this.MAP.x-2),s=(this.R()*2-1)*(this.MAP.z-2);if(this.P.free(n,s,t))return[n,s]}return[0,8]}newBird(t,e,n){let s=this.R();return{x:t,y:e,z:n,vx:0,vy:0,vz:0,yaw:this.R()*6.28-3.14,air:0,st:1,dead:!1,who:null,coat:s<.5?0:s<.74?1:s<.89?2:3,peck:0,coo:0,armed:!1,hat:!1,w:0,lp:0,turn:0,br:{s:"idle",t:this.R()*2,n:0}}}newRound(){this.round++,this.phase="live",this.t=0,this.end=this.cfg.min*60,this.open=8,this.birds=[],this.grains.clear(),this.nades=[],this.hist=[],this.crate=null,this.crateT=25+this.R()*10,this.feedT=0,this.ev=[],this.warned=!1;let t=this.cfg.flock+this.ag.size;for(let n=0;n<5;n++)this.feed(!0);let e=[...this.grains.values()];for(let n=0;n<t;n++){let s=null;for(let r=0;r<30&&!s;r++){let o=e[Ru(this.R()*e.length)],a=this.R()*6.28,l=1+this.R()*9,u=o.x+Gi(a)*l,h=o.z+Hi(a)*l;this.P.free(u,h,.4)&&!this.birds.some(c=>ue(c.x-u,c.z-h)<.8)&&(s=[u,h])}s||=this.spot(),this.birds.push(this.newBird(s[0],0,s[1]))}for(let n of this.ag.values())n.alive=!1,n.body=-1,n.back=0,n.grace=0,n.on&&this.embody(n,!0);this.kos=0;for(let n of this.ag.values())this.tell(n,this.goMsg(n));this.tap?.(this.goMsg({body:-1})),this.view()}goMsg(t){let e=this.birds[t.body];return{t:"go",round:this.round,open:this.open-this.t,you:t.alive?t.body:-1,at:e&&t.alive?[e.x,e.y,e.z,e.yaw]:null,coats:this.birds.map(n=>n.coat).join(""),gr:[...this.grains.values()].map(n=>[n.id,Ee(n.x*100)/100,Ee(n.z*100)/100]),crate:this.crate,bag:t.bag&&t.alive?t.bag.map(n=>[n.n,n.spare===1/0?-1:n.spare]):null,hp:t.hp||100}}embody(t,e){let n=[...this.ag.values()].filter(l=>l!==t&&l.alive).map(l=>this.birds[l.body]),s=this.birds.map((l,u)=>[l,u]).filter(([l])=>!l.who&&!l.dead&&!l.gone);if(!s.length){let[l,u]=this.spot();if(this.birds.forEach((h,c)=>{!s.length&&!h.who&&(Object.assign(h,this.newBird(l,14,u),{air:1,coat:h.coat}),s.push([h,c]))}),!s.length)return!1}let r=s.map(([l,u])=>[Gr(26,...n.map(h=>ue(h.x-l.x,h.z-l.z)))+this.R()*8-(l.air?30:0)-(l.y>.5?12:0),u]).sort((l,u)=>u[0]-l[0]),o=r[0][1],a=this.birds[o];return a.who=t.id,a.peck=0,a.armed=a.hat=!1,Object.assign(t,{body:o,alive:!0,hp:100,slot:1,drawn:!1,hatT:0,bag:Oo(),gap:0,load:0,ate:0,seedT:0,lastM:this.t,sus:null,foe:-1,st:"blend"}),t.bot?this.calm(a):a.vx=a.vz=0,e||(this.tell(t,{t:"be",i:o,at:[a.x,a.y,a.z,a.yaw],air:a.air}),this.view()),!0}addGrain(t,e){if(this.grains.size>170||gs(t)>this.MAP.x-.4||gs(e)>this.MAP.z-.4||this.P.inside(t,0,e,.1,.3))return;let n={id:this.gid++,x:t,z:e};return this.grains.set(n.id,n),n}feed(t){let[e,n]=this.spot(1.6),s=[];for(let r=0,o=10+Ru(this.R()*8);r<o;r++){let a=this.R()*6.28,l=this.R()**.6*2.4,u=this.addGrain(e+Gi(a)*l,n+Hi(a)*l);u&&s.push([u.id,Ee(u.x*100)/100,Ee(u.z*100)/100])}!t&&s.length&&this.ev.push({t:"g",a:s})}eat(t){let e=t.x+Hi(t.yaw)*.42,n=t.z+Gi(t.yaw)*.42;if(t.y>.4)return 0;let s=null,r=.62;for(let a of this.grains.values()){let l=ue(a.x-e,a.z-n);l<r&&(r=l,s=a)}if(!s)return 0;this.grains.delete(s.id),this.ev.push({t:"g",d:[s.id]});let o=t.who&&this.ag.get(t.who);return o&&(o.hp=Gr(100,o.hp+7),o.ate++,o.ate%8===0&&this.intel(o),this.tell(o,{t:"ate",n:o.ate%8,hp:o.hp})),1}intel(t){let e=this.birds[t.body],n=null,s=1e9;for(let o of this.ag.values())if(o!==t&&o.alive){let a=this.birds[o.body],l=ue(a.x-e.x,a.z-e.z);l<s&&(s=l,n=o)}if(!n)return;let r=this.birds[n.body];this.tell(t,{t:"intel",at:[r.x,r.y,r.z]}),t.bot&&(t.sus||={},t.sus[n.body]=(t.sus[n.body]||0)+Pu[this.cfg.level].sharp)}msg(t,e){let n=this.ag.get(t);if(!n||!e)return;let s=t===this.lead;if(e.t==="cfg"&&s&&this.on==="lobby")return this.setCfg(e.c||{});if(e.t==="start"&&s&&this.on!=="play")return this.start();if(e.t==="lobby"&&s)return this.toLobby();if(e.t==="kick"&&s&&e.id!==t&&this.ag.has(e.id)){let a=this.ag.get(e.id);return this.tell(a,{t:"out"}),this.remove(e.id),delete this.past[e.id],this.kicked=(this.kicked||new Set).add(e.id),this.view()}if(e.t==="name")return n.name=this.clean(e.n,n),this.view();if(e.t==="again")return this.tell(n,this.goMsg(n));if(this.on!=="play"||!n.alive)return;let r=this.birds[n.body],o=a=>Number.isFinite(a);if(e.t==="m"){if(e.i!==n.body||![e.x,e.y,e.z,e.r].every(o))return;let a=mn(.02,this.t-n.lastM);if(ue(e.x-r.x,e.y-r.y,e.z-r.z)>13*a+2.2||gs(e.x)>this.P.X+.1||gs(e.z)>this.P.Z+.1||e.y<-.1||e.y>24)return this.tell(n,{t:"put",i:n.body,at:[r.x,r.y,r.z,r.yaw]});n.lastM=this.t,r.x=e.x,r.y=e.y,r.z=e.z,r.yaw=Xn(e.r),r.air=e.f&qn?1:0,r.lp=o(e.p)?fe(e.p,-1.5,1.5):0,r.spd=o(e.s)?e.s:0}else e.t==="peck"?this.peck(r):e.t==="coo"?r.air||(r.coo=1.3):this.act(n,e)}peck(t){return t.peck>.05||t.air||t.armed?!1:(t.peck=.42,t.bite=!0,!0)}act(t,e){let n=this.birds[t.body];if(e.t==="draw"){let s=e.s|0;if(s<0||s>=Le.length||this.t<this.open-.3)return;t.slot=s,t.load=0,t.drawn=Dl(s)||s===5,n.w=s,n.armed=t.drawn,t.drawn&&(n.hat=!0,t.gap=this.t+.22)}else e.t==="hide"?(t.drawn&&(t.hatT=this.t+2.2),t.drawn=!1,n.armed=!1,t.load=0):e.t==="load"?this.reload(t):e.t==="shot"?this.fire(t,e)||this.tell(t,{t:"am",s:t.slot,n:t.bag[t.slot].n,spare:t.bag[t.slot].spare===1/0?-1:t.bag[t.slot].spare}):e.t==="throw"&&this.toss(t,e)}reload(t){let e=Le[t.slot],n=t.bag[t.slot];!e.mag||!t.drawn||t.load||n.n>=e.mag||n.spare<=0||(t.load=this.t+e.load)}loaded(t){t.load=0;let e=Le[t.slot],n=t.bag[t.slot],s=Gr(e.mag-n.n,n.spare);n.n+=s,n.spare-=s}scare(t,e,n,s=0){this.birds.forEach(r=>{if(r.dead||r.who&&!this.ag.get(r.who)?.bot)return;let o=ue(r.x-t,r.z-e);if(!(o>n)&&this.R()<mn(s,1.15-o/n)&&r.br.s!=="fly"){if(r.who&&this.ag.get(r.who).st!=="blend")return;r.br.scare=.06+this.R()*.4+o*.012,r.br.from=[t,e]}})}fire(t,e){let n=Le[t.slot],s=t.bag[t.slot],r=this.birds[t.body];if(t.load&&this.t>=t.load-.35&&this.loaded(t),!n.mag||!t.drawn||t.load||s.n<=0||this.t<t.gap-.3||!Array.isArray(e.o)||!Array.isArray(e.d)||r.air>1)return!1;let o=c=>Array.isArray(c)&&c.length===3&&c.every(Number.isFinite);if(!o(e.o)||!e.d.length||e.d.length>(n.pel||1)||!e.d.every(o)||ue(e.o[0]-r.x,e.o[1]-r.y,e.o[2]-r.z)>9)return!1;s.n--,t.gap=mn(t.gap,this.t)+n.gap,r.hat=!0,t.shotAt=this.t;let a=this.rewind(e.vt),l=[],u=new Map,h=[r.x,r.y+.8,r.z];for(let c of e.d){let f=ue(...c)||1;c=c.map(d=>d/f);let p=this.P.ray(e.o,c,n.range+8),_=-1,M=!1;for(let d=0;d<this.birds.length;d++){let b=this.birds[d];if(d===t.body||b.dead||b.gone)continue;let v=this.P.hitBird(e.o,c,a?{...a[d],dead:!1}:b,e.pad?.07:.02);v&&v.t<p&&(p=v.t,_=d,M=v.head)}let m=[e.o[0]+c[0]*p,e.o[1]+c[1]*p,e.o[2]+c[2]*p];if(_>=0){let d=[m[0]-c[0]*.3,m[1]-c[1]*.3,m[2]-c[2]*.3];if(!this.P.sees(h,d)){let b=[d[0]-h[0],d[1]-h[1],d[2]-h[2]],v=ue(...b),S=this.P.ray(h,b.map(D=>D/v),v);m[0]=h[0]+b[0]/v*S,m[1]=h[1]+b[1]/v*S,m[2]=h[2]+b[2]/v*S,_=-1}}if(l.push([Ee(m[0]*100)/100,Ee(m[1]*100)/100,Ee(m[2]*100)/100,_>=0?1:p<n.range?0:2]),_>=0){let d=fe(1.25-p/n.range,.35,1),b=u.get(_)||{d:0,h:!1};b.d+=n.dmg*(M?n.head:1)*(n.pel?d:mn(.7,d)),b.h||=M,u.set(_,b)}}this.ev.push({t:"sh",i:t.body,w:t.slot,h:l});for(let[c,f]of u)this.hurt(c,f.d,t,f.h,h);this.scare(r.x,r.z,n.id==="smg"?11:15);for(let c of l)this.scare(c[0],c[2],4,.6);return this.heard(t),!s.n&&s.spare>0&&this.reload(t),!0}rewind(t){if(!Number.isFinite(t)||!this.hist.length)return null;let e=fe(t,this.clock()-700,this.clock()),n=null,s=1e9;for(let r of this.hist){let o=gs(r.t-e);o<s&&(s=o,n=r)}return n&&n.b.length===this.birds.length?n.b:null}clock(){return this.t*1e3}toss(t,e){let n=e.s|0,s=Le[n],r=this.birds[t.body];if(!s||s.mag||!t.bag[n]||t.bag[n].n<=0||this.t<(t.tossT||0)||!Array.isArray(e.d)||e.d.length!==3||!e.d.every(Number.isFinite)||n===5&&(!t.drawn||t.slot!==5))return!1;t.tossT=this.t+s.gap-.05,t.bag[n].n--;let o=ue(...e.d)||1,a=e.d.map(l=>l/o);if(n===0){let l=[],u=r.x+a[0]*2.6,h=r.z+a[2]*2.6;for(let c=0;c<12;c++){let f=this.R()*6.28,p=this.R()**.6*1.9,_=this.addGrain(u+Gi(f)*p,h+Hi(f)*p);_&&l.push([_.id,Ee(_.x*100)/100,Ee(_.z*100)/100])}this.ev.push({t:"g",a:l,i:t.body}),t.seedT=this.t;for(let c of this.birds)!c.who&&!c.dead&&!c.air&&ue(c.x-u,c.z-h)<16&&this.R()<.7&&(c.br={s:"idle",t:this.R()*.8,n:0,hub:[u,h]})}else{let l={id:this.gid++,x:r.x+Hi(r.yaw)*.3,y:r.y+.9,z:r.z+Gi(r.yaw)*.3,vx:a[0]*13,vy:a[1]*13+3.6,vz:a[2]*13,t:cp,by:t.id};this.nades.push(l),this.ev.push({t:"nade",id:l.id,p:[l.x,l.y,l.z,l.vx,l.vy,l.vz].map(u=>Ee(u*1e3)/1e3),i:t.body}),r.hat=!0}return!0}boom(t){this.ev.push({t:"boom",id:t.id,at:[Ee(t.x*100)/100,Ee(t.y*100)/100,Ee(t.z*100)/100]});let e=this.ag.get(t.by);this.birds.forEach((n,s)=>{if(n.dead||n.gone)return;let r=ue(n.x-t.x,n.y+.4-t.y,n.z-t.z);r<bu&&this.P.sees([t.x,t.y+.25,t.z],[n.x,n.y+.7,n.z])&&this.hurt(s,135*(1-r/bu)**.8,e||null,!1,[t.x,t.y,t.z])}),this.scare(t.x,t.z,34,.9)}hurt(t,e,n,s,r){let o=this.birds[t];if(o.dead||this.phase!=="live")return;let a=o.who&&this.ag.get(o.who);if(!a){this.ko(t,n,s);return}if(a.hp-=e,n&&n!==a&&n.alive!==void 0&&this.tell(n,{t:"mark",h:s?1:0,d:Ee(e)}),a.hp<=0){this.ko(t,n,s);return}this.tell(a,{t:"hp",hp:Ee(a.hp),from:[r[0],r[2]]}),a.bot&&(a.sus||={},n&&n.alive&&n!==a&&(a.sus[n.body]=3,(a.st!=="hunt"||a.foe!==n.body)&&this.hunt(a,n.body,.3)))}ko(t,e,n){let s=this.birds[t],r=s.who&&this.ag.get(s.who);s.dead=!0,s.deadT=this.t+7,s.armed=s.hat=!1,s.peck=s.coo=0,s.vx=s.vz=0,s.who=null,s.lp=0,s.fall=s.y>.05;let o=0;e&&e!==r?(r?(o=3,e.ko++):(o=-1,e.bad++),e.pts+=o):e&&e===r&&(e.pts-=1,o=-1),r&&(r.alive=!1,r.body=-1,r.drawn=!1,r.back=this.cfg.mode==="pts"?this.t+4:1/0,r.st="dead"),this.ev.push({t:"ko",i:t,by:e?.id||"",at:r?.id||"",h:n?1:0,p:o}),e&&!r&&this.tell(e,{t:"mark",h:0,d:0,bad:1}),r?(this.tell(r,{t:"dead",by:e?.id||"",back:this.cfg.mode==="pts"?4:0}),this.kos++,this.view()):e&&this.view()}toLobby(){for(let[t,e]of[...this.ag])e.bot||!e.on?this.ag.delete(t):(e.alive=!1,e.body=-1);this.on="lobby",this.birds=[],this.round=0,this.view()}tick(t){if(this.on!=="play")return;this.acc=Gr(this.acc+t,.5);let e=0;for(;this.acc>=1/Iu-1e-6;)if(this.acc-=1/Iu,this.step(1/Iu),e++,this.on!=="play")return;e&&this.flush()}flush(){let t=this.birds.length,e=new Int16Array(t*Ho);this.birds.forEach((r,o)=>{let a=o*Ho;e[a]=Ee(r.x*100),e[a+1]=Ee(r.y*100),e[a+2]=Ee(r.z*100),e[a+3]=Ee(r.yaw*5e3),e[a+4]=this.flags(r)|r.w<<8,e[a+5]=Ee(r.lp*5e3),e[a+6]=(this.hist.length,0)});let n=f1(new Uint8Array(e.buffer)),s=this.ev;this.ev=[],this.all({t:"s",n:Ee(this.clock()),l:Ee(this.left()*10)/10,b:n,...s.length?{e:s}:{}})}flags(t){return(t.air?qn:0)|(t.peck>0?Wr:0)|(t.dead?Hs:0)|(t.armed?Gs:0)|(t.hat?Hl:0)|(t.coo>0?Wo:0)}step(t){if(this.t+=t,this.phase==="end"){if(this.birds.forEach((s,r)=>this.live(s,r,t)),this.t>=this.next){if(this.round>=this.cfg.rounds)return this.finish();this.fill(),this.newRound()}return}if((this.feedT-=t)<=0&&(this.feedT=7+this.R()*6,this.grains.size<90&&this.feed()),!this.crate&&this.t>this.crateT){let[s,r]=this.spot(1.2);this.crate=[Ee(s*10)/10,Ee(r*10)/10],this.ev.push({t:"crate",at:this.crate})}for(let s of[...this.nades])this.P.ball(s,t/2),this.P.ball(s,t/2),(s.t-=t)<=0&&(this.nades.splice(this.nades.indexOf(s),1),this.boom(s));for(let s of this.ag.values()){if(!s.alive){s.on&&this.t>=s.back&&s.back!==1/0&&this.embody(s);continue}let r=this.birds[s.body];s.load&&this.t>=s.load&&this.loaded(s),r.hat&&!s.drawn&&this.t>s.hatT&&(r.hat=!1),s.bag[0].n<3&&this.t-(s.seedT||0)>14&&(s.bag[0].n++,s.seedT=this.t,this.tell(s,{t:"seed",n:s.bag[0].n})),this.crate&&ue(r.x-this.crate[0],r.z-this.crate[1])<1.25&&r.y<1&&(Ll(s.bag),s.hp=Gr(100,s.hp+50),this.crate=null,this.crateT=this.t+30+this.R()*15,this.ev.push({t:"crate",at:null}),this.tell(s,{t:"bag",hp:s.hp})),s.bot&&this.think(s,r,t)}this.birds.forEach((s,r)=>this.live(s,r,t)),this.hist.push({t:this.clock(),b:this.birds.map(s=>({x:s.x,y:s.y,z:s.z,yaw:s.yaw,air:s.air,peck:s.peck>0}))}),this.hist.length>24&&this.hist.shift();let e=[...this.ag.values()].filter(s=>s.alive||s.grace>this.t),n=e.filter(s=>!s.bot).length;if(this.cfg.mode==="last"&&this.ag.size>1){if(e.length<=1)return this.endRound(e[0]);!n&&this.humans().length&&this.end-this.t>25&&(this.end=this.t+25)}this.t>=this.end&&!this.demo&&this.endRound(null)}endRound(t){this.cfg.mode==="last"&&t?(t.pts+=5,this.win=t.id):this.win=null,this.phase="end",this.next=this.t+9;for(let e of this.ag.values()){e.drawn=!1;let n=this.birds[e.body];n&&(n.armed=n.hat=!1)}this.view()}finish(){this.on="over",this.phase="";for(let t of this.ag.values())t.alive=!1,t.body=-1;this.view()}live(t,e,n){if(t.dead){if(t.y>0){let r=this.P.ground(t.x,t.z,t.y);t.vy=mn(-12,(t.vy||0)-16*n),t.y=mn(r,t.y+t.vy*n),t.y===r&&(t.vy=0)}if(this.t>t.deadT&&this.phase==="live"){let r=this.R()<.5?-1:1,o=this.R()<.5;Object.assign(t,{dead:!1,x:o?r*this.P.X:(this.R()*2-1)*this.P.X,z:o?(this.R()*2-1)*this.P.Z:r*this.P.Z,y:13+this.R()*4,vx:0,vy:0,vz:0,air:1,st:1,peck:0}),this.flyTo(t,...this.landing())}return}if(t.peck>0){let r=t.peck;t.peck-=n,t.bite&&r>.24&&t.peck<=.24&&(t.bite=!1,this.eat(t)),t.peck<=0&&(t.peck=0)}t.coo>0&&(t.coo-=n);let s=t.who&&this.ag.get(t.who);s&&!s.bot||s&&s.st!=="blend"||this.brain(t,n)}calm(t){t.br={s:t.air?"fly":"idle",t:.3+this.R()*1.5,n:0},t.air&&this.flyTo(t,...this.landing())}landing(t){for(let s=0;s<20;s++){if(this.R()<.3&&this.P.spots.length){let a=this.P.spots[Ru(this.R()*this.P.spots.length)];if((!t||ue(a[0]-t[0],a[2]-t[1])>22)&&!this.birds.some(l=>!l.dead&&ue(l.x-a[0],l.z-a[2])<.9&&gs(l.y-a[1])<1))return a}let[r,o]=this.spot();if(!t||ue(r-t[0],o-t[1])>20)return[r,0,o]}let[e,n]=this.spot();return[e,0,n]}flyTo(t,e,n,s){t.br={s:"fly",x:e,y:n,z:s,t:0,top:mn(n+2.5,5+this.R()*6),dn:!1}}wing(t,e,n){let s=t.br;s.t+=e;let r=s.x-t.x,o=s.z-t.z,a=ue(r,o),l=t.y-s.y;!s.dn&&t.y<s.top&&s.t<3.2&&a>3?s.up=!0:s.dn?s.up=a>1.2&&l<a*.16+.25:(s.up=t.y<Gr(s.top,s.y+a*.42)&&t.vy<1,a<l*2.9+1&&(s.dn=!0)),t.bump&&t.air&&(s.up=!0,s.bumps=(s.bumps||0)+1),a<.5&&l<.5&&(s.up=!1);let u=a<.06?0:fe(a/3.2,.1,1),h=t.bump?.7:0,c=r*u/(a||1),f=o*u/(a||1);if(this.P.move(t,{mx:c+f*h,mz:f-c*h,up:s.up,run:n},e),!t.air&&s.t>.3){if(a<2.4||s.t>9)return t.vx=t.vz=0,!0;if(t.st=mn(t.st,.3),s.dn=!1,s.top=t.y+4,s.t=0,s.n=(s.n||0)+1,s.n>3)return!0}if(s.t>12){let[p,_]=this.spot();Object.assign(s,{x:p,y:0,z:_,t:3.3,dn:!1,top:t.y+1})}return t.st=mn(t.st,.15),!1}brain(t,e){let n=t.br,s=this.R,r=this.P;if(n.scare!==void 0&&(n.scare-=e)<=0){this.flyTo(t,...this.landing(n.from)),t.peck=0;return}if(n.s==="fly"){this.wing(t,e,n.fast)&&(t.br={s:"idle",t:.5+s()*1.6,n:0});return}if(t.peck>0){r.move(t,{mx:0,mz:0},e);return}if(t.air){r.move(t,{mx:0,mz:0},e),t.air||(n.t=.4);return}if(n.s==="walk"){let p=n.x-t.x,_=n.z-t.z,M=ue(p,_);if(n.t-=e,n.stk=t.bump?(n.stk||0)+e:0,M<(n.g?.46:.3)||n.t<=0||n.stk>.4){t.br={s:"idle",t:n.g&&M<.6?.02:s()*.8,n:n.g&&M<.6?1+(s()<.4)+(s()<.2):0,hub:n.hub};return}let m=p/M,d=_/M;for(let v of this.birds)if(v!==t&&!v.dead&&gs(v.y-t.y)<1){let S=t.x-v.x,D=t.z-v.z,C=ue(S,D);C<.75&&C>.01&&(m+=S/C*(1-C/.75)*1.5,d+=D/C*(1-C/.75)*1.5)}let b=mn(1,ue(m,d));r.move(t,{mx:m/b,mz:d/b,run:n.run,slow:n.slow},e);return}if(r.move(t,{mx:0,mz:0},e),(n.t-=e)>0)return;if(n.n>0){n.n--,this.peck(t),n.t=.05+s()*.3;return}let o=t.y>.5,a=s();if(o?a<.16:a<.013){this.flyTo(t,...this.landing());return}if(a>.955){t.coo=1.3,n.t=1.4+s();return}if(o){n.t=1+s()*3.5;return}if(a>.8){n.t=.8+s()*2.6;return}let l=null,u=a<.5?11:5;for(let p of this.grains.values()){let _=ue(p.x-t.x,p.z-t.z)+s()*1.6;_<u&&(u=_,l=p)}let h=(p,_)=>{let M=Math.ceil(ue(p-t.x,_-t.z)/.5);for(let m=1;m<=M;m++)if(r.inside(t.x+(p-t.x)*m/M,0,t.z+(_-t.z)*m/M,.3))return!1;return!0},c=.55+s()*.45,f=s()<.05;if(l&&h(l.x,l.z)){t.br={s:"walk",x:l.x,z:l.z,g:1,t:7,slow:c,run:f,hub:n.hub};return}for(let p=0;p<6;p++){let _=n.hub&&s()<.8?n.hub:null,M=_?Ep(_[0]-t.x,_[1]-t.z)+(s()-.5):t.yaw+(s()-.5)*(p<3?2.6:6.2),m=1+s()*(_?5:5.5),d=t.x+Hi(M)*m,b=t.z+Gi(M)*m;if(r.free(d,b,.4)&&h(d,b)){t.br={s:"walk",x:d,z:b,t:6,slow:c,run:f},s()<.45&&(t.br.g=1);return}}n.t=.5}heard(t){let e=this.birds[t.body];for(let n of this.ag.values())if(n.bot&&n!==t&&n.alive){let s=this.birds[n.body],r=ue(e.x-s.x,e.z-s.z);r<45&&this.P.sees([s.x,s.y+.85,s.z],[e.x,e.y+.7,e.z])&&(n.sus||={},n.sus[t.body]=mn(n.sus[t.body]||0,r<28?1.4:.9))}}hunt(t,e,n=1){let s=Pu[this.cfg.level];t.st="hunt",t.foe=e,t.lost=0,t.aim=s.react*(.7+this.R()*.6)*n+.25,t.err=s.err*2.4,t.side=this.R()<.5?1:-1,t.rest=0}think(t,e,n){let s=Pu[this.cfg.level],r=this.R,o=t.sus||={};if((t.lookT=(t.lookT||0)-n)<=0){t.lookT=.25;for(let v in o)(o[v]-=.02)<=0&&delete o[v];let b=[e.x,e.y+.85,e.z];this.t>this.open&&this.birds.forEach((v,S)=>{if(S===t.body||v.dead||v.gone){v.dead&&delete o[S];return}let D=ue(v.x-e.x,v.y-e.y,v.z-e.z);if(D>42||!this.P.sees(b,[v.x,v.y+.75,v.z]))return;let C=D<14?1:.5,x=0;v.hat&&(x+=(.1+s.sharp*.55)*C);let w=v.spd??ue(v.vx,v.vz);!v.air&&w>3.4&&(x+=.05*s.sharp*C);let y=t.mem||={},g=y[S]||={x:v.x,z:v.z,t:this.t};ue(g.x-v.x,g.z-v.z)>.25||v.peck>0||v.air?(g.x=v.x,g.z=v.z,g.t=this.t):this.t-g.t>9&&(x+=.035*s.sharp*C),x&&(o[S]=(o[S]||0)+x)})}if(t.st==="blend"){if(this.t>this.open+4)for(let b in o){let v=this.birds[b];if(o[b]>s.thr&&v&&!v.dead&&ue(v.x-e.x,v.z-e.z)<38&&!e.air){this.hunt(t,+b),e.br={s:"idle",t:1,n:0};break}}return}let a=this.birds[t.foe],l=[e.x,e.y+.82,e.z];if(!a||a.dead){t.wait=(t.wait||0)+n,this.P.move(e,{mx:0,mz:0},n),t.wait>.7+r()*.4&&(t.wait=0,delete o[t.foe],this.leave(t,e));return}let u=[a.x,a.y+.5,a.z],h=ue(u[0]-l[0],u[1]-l[1],u[2]-l[2]),c=this.P.sees(l,u),f=Ep(a.x-e.x,a.z-e.z);if(t.lost=c?0:t.lost+n,t.lost>3.2)return delete o[t.foe],this.leave(t,e);let p=h<11&&t.bag[3].n+t.bag[3].spare>0?3:h>24&&t.bag[4].n+t.bag[4].spare>0?4:h<24&&t.bag[2].n+t.bag[2].spare>0&&t.aim>0?t.lean??=r()<.5?2:1:1;t.drawn?!t.bag[t.slot].n&&!t.load&&(t.bag[t.slot].spare>0?this.reload(t):this.act(t,{t:"draw",s:1})):this.act(t,{t:"draw",s:p}),t.aim-=n,t.err+=(s.err-t.err)*n*1.6;let _=Le[t.slot];e.lp=Math.asin(fe((u[1]-l[1])/mn(h,.1),-1,1)),(t.turnT=(t.turnT||0)-n)<=0&&(t.turnT=.5+r()*.9,r()<.4&&(t.side*=-1),t.go=h>16?.7:h<6?-.7:(r()-.4)*.6),e.bump&&(t.side*=-1);let M=Hi(f)*t.go+Gi(f)*t.side*.75,m=Gi(f)*t.go-Hi(f)*t.side*.75,d=mn(1,ue(M,m));if(this.P.move(e,{mx:M/d,mz:m/d,face:f,run:c?this.cfg.level>0&&r()<.5:!0,up:t.hop>this.t},n),r()<n*.12*(1+this.cfg.level)&&(t.hop=this.t+.5),c&&t.aim<=0&&gs(Xn(e.yaw-f))<.25&&this.t>=t.gap&&this.t>=t.rest&&!t.load&&t.bag[t.slot].n>0&&_.mag){let b=t.err*(1+(a.spd??ue(a.vx,a.vz))*.1)*(e.air?1.8:1),v=()=>(r()+r()+r()-1.5)*1.15,S=[(u[0]-l[0])/h,(u[1]-l[1])/h,(u[2]-l[2])/h],D=[],C=v()*b,x=v()*b;for(let w=0;w<(_.pel||1);w++){let y=C+(_.pel?v()*_.spread:0),g=x+(_.pel?v()*_.spread:0);D.push([S[0]+Gi(f)*y,S[1]+g,S[2]-Hi(f)*y])}this.fire(t,{o:l,d:D}),_.auto?r()<.16&&(t.rest=this.t+.35+r()*.5):t.rest=this.t+_.gap+.15+r()*(.55-this.cfg.level*.15)}}leave(t,e){t.st="blend",t.foe=-1,t.lean=void 0,this.act(t,{t:"hide"}),e.lp=0,this.R()<.75?this.flyTo(e,...this.landing([e.x,e.z])):e.br={s:"idle",t:1.5,n:1}}};var{hypot:Ws,abs:Cp,max:Rp,min:Xs,sign:Ip}=Math;function Pp({P:i,cv:t,playing:e,onPress:n,onDevice:s,menu:r}){let o={x:0,y:0,dx:0,dy:0,run:!1,fly:!1,fire:!1,aim:!1,dev:matchMedia("(pointer:coarse)").matches?"touch":"mouse",sens:1,pad:null},a=new Set,l={x:0,y:0,run:!1,fly:!1,fire:!1,aim:!1},u={x:0,y:0,run:!1,fly:!1,fire:!1,aim:!1},h={fire:!1,aim:!1},c=O=>{o.dev!==O&&(o.dev=O,u.x=u.y=0,s(O))},f={KeyE:"peck",KeyQ:"swap",KeyR:"load",KeyF:"coo",Tab:"board",Digit1:"s0",Digit2:"s1",Digit3:"s2",Digit4:"s3",Digit5:"s4",Digit6:"s5",KeyM:"pause"};addEventListener("keydown",O=>{if(!O.target.matches?.("input")){if(!e()){["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(O.code)?(O.preventDefault(),r.move(O.code==="ArrowRight"?1:O.code==="ArrowLeft"?-1:0,O.code==="ArrowDown"?1:O.code==="ArrowUp"?-1:0)):O.code==="Escape"&&r.back();return}c("mouse"),["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(O.code)&&O.preventDefault(),!O.repeat&&(a.add(O.code),f[O.code]&&n(f[O.code],!0),O.code==="Escape"&&!document.pointerLockElement&&n("pause",!0))}}),addEventListener("keyup",O=>{a.delete(O.code),O.code==="Tab"&&n("board",!1)}),addEventListener("blur",()=>{a.clear(),h.fire=h.aim=!1});let p=!1,_=0;t.addEventListener("mousedown",O=>{if(!(!e()||O.sourceCapabilities?.firesTouchEvents)){if(c("mouse"),!document.pointerLockElement){p=!0;try{t.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(t.requestPointerLock)return}O.button===0&&(h.fire=!0,n("fire",!0)),O.button===2&&(h.aim=!0,n("aim",!0))}}),addEventListener("mouseup",O=>{p=!1,O.button===0&&(h.fire=!1),O.button===2&&(h.aim=!1)}),addEventListener("contextmenu",O=>{O.target.matches?.("input")||O.preventDefault()}),addEventListener("mousemove",O=>{if(!e()||!(document.pointerLockElement||p))return;let F=Ws(O.movementX,O.movementY),q=F>130&&_<14;_=F,!(q||F>700)&&(o.dx+=O.movementX*.0025*o.sens,o.dy+=O.movementY*.0024*o.sens)}),addEventListener("wheel",O=>{e()&&n(O.deltaY>0?"next":"prev",!0)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement||(h.fire=h.aim=!1,e()&&o.dev==="mouse"&&n("pause",!0))});let M=document.getElementById("joy"),m=M.firstElementChild,d=new Map,b=null,v=()=>.0062*o.sens,S=58,D=(O,F,q)=>{if(O.pointerType==="mouse")return!1;c("touch");let[z,B]=i(O);return d.set(O.pointerId,{kind:F,act:q,x:z,y:B,x0:z,y0:B}),!0};t.addEventListener("pointerdown",O=>{if(!e()||O.pointerType==="mouse")return;let[F]=i(O),q=o.W();F<q*.42&&![...d.values()].some(z=>z.kind==="joy")?(D(O,"joy"),C(O)):D(O,"look")}),M.addEventListener("pointerdown",O=>{e()&&(O.preventDefault(),![...d.values()].some(F=>F.kind==="joy")&&D(O,"joy")&&C(O))});let C=O=>{let[F,q]=i(O);b||=o.joyAt();let z=F-b[0],B=q-b[1],Y=Ws(z,B),$=Xs(1,Y/S);l.run=Y>S*1.45,M.classList.toggle("run",l.run),Y>8?(l.x=z/Y*$,l.y=-B/Y*$):l.x=l.y=0;let X=Xs(Y,S*1.05)/(Y||1);m.style.transform=`translate(${z*X}px,${B*X}px)`};document.querySelectorAll("[data-t]").forEach(O=>{O.addEventListener("pointerdown",F=>{if(!e())return;F.preventDefault(),F.stopPropagation();let q=O.dataset.t;if(F.pointerType==="mouse"){n(q,!0);return}D(F,"btn",q),O.classList.add("dn"),(q==="fire"||q==="fly")&&(l[q]=!0),q==="aim"&&(l.aim=!l.aim,O.classList.toggle("on",l.aim)),n(q,!0)})}),addEventListener("pointermove",O=>{let F=d.get(O.pointerId);if(!F)return;if(F.kind==="joy")return C(O);let[q,z]=i(O);if(F.kind==="look"||F.act==="fire"||F.act==="aim"){let B=O.timeStamp,Y=Rp(4,Xs(60,B-(F.t||B-16))),$=Ws(q-F.x,z-F.y)/Y;F.v=(F.v||0)+($-(F.v||0))*.5;let X=v()*(1+Rp(0,Xs(1,(F.v-.3)/1.1))*1.1);o.dx+=(q-F.x)*X,o.dy+=(z-F.y)*v(),F.t=B}F.x=q,F.y=z});let x=O=>{let F=d.get(O.pointerId);F&&(d.delete(O.pointerId),F.kind==="joy"&&(l.x=l.y=0,l.run=!1,b=null,m.style.transform="",M.classList.remove("run")),F.kind==="btn"&&([...d.values()].some(q=>q.act===F.act)||((F.act==="fire"||F.act==="fly")&&(l[F.act]=!1),document.querySelectorAll(`[data-t=${F.act}]`).forEach(q=>q.classList.remove("dn"))),F.act==="board"&&n("board",!1)))};addEventListener("pointerup",x),addEventListener("pointercancel",x),o.unaim=()=>{l.aim=!1,document.querySelector("[data-t=aim]")?.classList.remove("on")},o.reset=()=>{a.clear(),d.clear(),b=null,l.x=l.y=0,l.run=l.fly=l.fire=!1,o.unaim(),h.fire=h.aim=!1,m.style.transform="",o.dx=o.dy=0,y=new Set(w),o.fire=o.fly=o.aim=!1,document.querySelectorAll(".dn").forEach(O=>O.classList.remove("dn"))};let w=new Set,y=new Set,g=!1,E=0,L=0,I=0,U=(O,F,q=.14)=>{let z=Ws(O,F);if(z<q)return[0,0];let B=Xs(1,(z-q)/(.95-q))/z;return[O*B,F*B]},H={1:"swap",2:"load",3:"coo",4:"prev",5:"next",8:"board",9:"pause",11:"board",12:"s0",13:"s5",17:"board"};function V(O){let F=[...navigator.getGamepads?.()||[]].find(J=>J&&J.connected&&(J.mapping==="standard"||J.buttons.length>=12));if(o.pad=F||null,!F){o.dev==="pad"&&c(matchMedia("(pointer:coarse)").matches?"touch":"mouse"),u.x=u.y=0,u.fly=u.fire=u.aim=u.run=!1;return}let q=new Set;F.buttons.forEach((J,xt)=>{(J.pressed||J.value>.35)&&q.add(xt)});let[z,B]=U(F.axes[0]||0,F.axes[1]||0),[Y,$]=U(F.axes[2]||0,F.axes[3]||0,.1);if((q.size||z||B||Y||$)&&o.dev!=="pad"){c("pad"),w=q,y=new Set(q),I=0;return}let X=J=>q.has(J)&&!w.has(J),nt=J=>!q.has(J)&&w.has(J);for(let J of[...y])q.has(J)||y.delete(J);let dt=J=>q.has(J)&&!y.has(J);if(o.dev==="pad")if(e()){u.x=z,u.y=-B,X(10)&&(g=!g),Ws(z,B)<.4&&(g=!1),u.run=g,u.fly=dt(0),u.fire=dt(7),u.aim=dt(6);let J=Ws(Y,$),xt=J*J*.75+J*.25;E=J>.93?Xs(1,E+O*3.2):0,J&&(o.dx+=Y/J*xt*(3.9+E*2.1)*O*o.sens,o.dy+=$/J*xt*2.3*O*o.sens),X(7)&&n("fire",!0),X(6)&&n("aim",!0),X(0)&&n("fly",!0);for(let Rt in H)X(+Rt)&&n(H[Rt],!0),H[Rt]==="board"&&nt(+Rt)&&n("board",!1)}else{u.x=u.y=0,u.fly=u.fire=u.aim=!1;let J=q.has(15)?1:q.has(14)?-1:Cp(z)>.55?Ip(z):0,xt=q.has(13)?1:q.has(12)?-1:Cp(B)>.55?Ip(B):0,Rt=J*10+xt;Rt!==I?(I=Rt,L=.38,Rt&&r.move(xt?0:J,xt)):Rt&&(L-=O)<=0&&(L=.13,r.move(xt?0:J,xt)),X(0)&&(y.add(0),r.ok()),X(1)&&(y.add(1),r.back()),X(9)&&(y.add(9),r.start())}w=q}return o.buzz=(O,F=.5,q=.3)=>{if(o.dev==="pad")try{o.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:O,strongMagnitude:F,weakMagnitude:q})?.catch?.(()=>{})}catch{}else if(o.dev==="touch")try{navigator.vibrate?.(Xs(60,O/3))}catch{}},o.tick=O=>{V(O);let F=(a.has("KeyD")||a.has("ArrowRight")?1:0)-(a.has("KeyA")||a.has("ArrowLeft")?1:0),q=(a.has("KeyW")||a.has("ArrowUp")?1:0)-(a.has("KeyS")||a.has("ArrowDown")?1:0),z=Ws(F,q)||1,B=o.dev==="pad"?u:o.dev==="touch"?l:null;B?(o.x=B.x,o.y=B.y,o.run=B.run,o.fly=B.fly,o.fire=B.fire,o.aim=B.aim):(o.x=F/z,o.y=q/z,o.run=a.has("ShiftLeft")||a.has("ShiftRight"),o.fly=a.has("Space"),o.fire=h.fire,o.aim=h.aim)},o}var Lp={flap:[[.1,1],[1.22,.9],[2.24,1]],burst:[[3.36,.9],[4.38,.75]],coo:[[5.25,.95],[6.32,.95],[7.39,1.9]],rev:[[9.41,.8]],smg:[[10.33,.3]],shot:[[10.75,1.05]],snip:[[11.92,1.7]],boom:[[13.74,2.9]],load1:[[16.76,.5],[17.38,.5]],load2:[[18,.5]],bolt:[[18.62,.95]],dry:[[19.69,.18]],pin:[[19.99,.5]],seed:[[20.61,.9]],peck:[[21.63,.055],[21.805,.055],[21.98,.055],[22.155,.055]],thud:[[22.33,.5]],puff:[[22.95,.4],[23.47,.35]],crate:[[23.94,.55]],ric:[[24.61,.5],[25.23,.45]],ding:[[25.8,1.7]]};var Ue,Yo,Ys,Xo,qs,Gl,Zo=!1,Lu=!1,Dp={},p1=1,m1={flap:.3,burst:.34,coo:.42,rev:.85,smg:.55,shot:.95,snip:1,boom:1.1,load1:.5,load2:.5,bolt:.5,dry:.4,pin:.5,seed:.5,peck:.3,thud:.6,puff:.55,crate:.7,ric:.3,ding:.45},g1={flap:.12,peck:.04,smg:.05,coo:.25,ric:.06},Up=async i=>{let t=await fetch(`snd/${i}.mp3?v=${p1}`);if(!t.ok)throw Error(i);return Ue.decodeAudioData(await t.arrayBuffer())};function xs(){if(!Ue){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ue=new i,Xo=Ue.createDynamicsCompressor(),Xo.threshold.value=-14,Xo.ratio.value=5,Ys=Ue.createGain(),Ys.gain.value=Zo?0:1,Ys.connect(Xo),Xo.connect(Ue.destination),Gl=Ue.createGain(),Gl.gain.value=.16,Gl.connect(Ys)}Ue.state!=="running"&&!document.hidden&&Ue.resume().catch(()=>{}),!Lu&&(!Yo||!qs)&&(Lu=!0,(async()=>{try{if(Yo||=await Up("fx"),!qs){let i=await Up("air");qs=Ue.createBufferSource(),qs.buffer=i,qs.loop=!0,qs.connect(Gl),qs.start()}}catch{}Lu=!1})())}function vi(i,t=1,e=0,n=0,s=1){if(!Yo||Zo||t<.015||Ue.state!=="running")return;let r=Ue.currentTime,o=Lp[i];if(!o||r-(Dp[i]??-9)<(g1[i]||.02))return;Dp[i]=r;let[a,l]=o[Math.floor(Math.random()*o.length)],u=Ue.createBufferSource(),h=Ue.createGain();u.buffer=Yo,u.playbackRate.value=s*(.96+Math.random()*.08),h.gain.value=t*(m1[i]||.5),u.connect(h);let c=h;if(n>.15){let f=Ue.createBiquadFilter();f.type="lowpass",f.frequency.value=9e3*(1-n)**1.5+700,c.connect(f),c=f}if(e&&Ue.createStereoPanner){let f=Ue.createStereoPanner();f.pan.value=Math.max(-1,Math.min(1,e))*.85,c.connect(f),c=f}c.connect(Ys),u.start(0,a,l+.03)}var qo=window.Aswat;qo&&(qo.muted=()=>Zo,addEventListener("load",()=>qo.load(["join","clap","tap"])));var nn=(i,t)=>{try{qo?.play(i,t)}catch{}},Du=i=>{Zo=i,i&&qo?.hush?.(),Ys&&Ys.gain.setTargetAtTime(i?0:1,Ue.currentTime,.03)},Wl=()=>Zo,Np=()=>!!Yo&&Ue?.state==="running";document.addEventListener("visibilitychange",()=>{Ue&&(document.hidden?Ue.suspend():Ue.resume().catch(()=>{}))});var zp=new URLSearchParams(location.search),Xl=["localhost","127.0.0.1"].includes(location.hostname)?zp.get("ps"):null,Op="hamam-ksa-",Bp=()=>{if(!Xl)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[i,t]=Xl.split(":");return{host:i,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},Fp=null,kp=()=>Fp||=new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src="vendor/peerjs.min.js?v=1",e.onload=i,e.onerror=()=>{Fp=null,t()},document.head.append(e)}),Uu=i=>location.origin+location.pathname+"?r="+i+(Xl?"&ps="+Xl:""),Wi=(zp.get("r")||"").replace(/\D/g,"").slice(0,5),Nu=1,Fu=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function Vp({room:i,onHi:t,onMsg:e,onDrop:n,onNet:s}){let r=new Map,o=null,a=!1,l=()=>{a||kp().then(()=>{a||(o=new window.Peer(Op+i,Bp()),o.on("open",()=>s("")),o.on("connection",c=>{r.set(c,{id:null,at:Date.now()});let f=()=>{let p=r.get(c);r.delete(c),p?.id&&![...r.values()].some(_=>_.id===p.id)&&n(p.id)};c.on("data",p=>{let _=r.get(c);if(!(!_||!p||typeof p!="object")&&(_.at=Date.now(),p.t!=="p"))if(p.t==="hi"){let M=String(p.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(M))return;let m=Fu(M);p.id=m;let d=t(m,p);if(d){c.send({t:"no",m:d});return}for(let[b,v]of[...r])b!==c&&v.id===m&&r.delete(b);_.id=m,e(m,p)}else if(p.t==="bye"){let M=_.id;_.id=null,M&&n(M,1)}else _.id&&e(_.id,p)}),c.on("close",f),c.on("error",f)}),o.on("disconnected",()=>setTimeout(()=>{try{o.destroyed||o.reconnect()}catch{}},1500)),o.on("error",c=>{if(c.type==="unavailable-id"){s("نجهّز الغرفة…");try{o.destroy()}catch{}setTimeout(l,3e3)}else c.type!=="peer-unavailable"&&s("النت ضعيف، نحاول مرة ثانية…")}))}).catch(()=>{s("النت ضعيف، نحاول مرة ثانية…"),setTimeout(l,3e3)})};l();let u=(c,f)=>{try{c.open&&c.send(f)}catch{}},h=setInterval(()=>{for(let[c,f]of[...r])if(Date.now()-f.at>15e3){r.delete(c);try{c.close()}catch{}f.id&&![...r.values()].some(p=>p.id===f.id)&&n(f.id)}else u(c,{t:"p"})},4e3);return{to:(c,f)=>{for(let[p,_]of r)_.id===c&&u(p,f)},all:(c,f)=>{for(let[p,_]of r)_.id&&_.id!==f&&u(p,c)},close(){for(let c of r.keys())u(c,{t:"end"});a=!0,clearInterval(h),setTimeout(()=>{try{o.destroy()}catch{}},400)}}}function Hp({room:i,hello:t,onMsg:e,onNet:n,onEnd:s}){let r=null,o=null,a=0,l=null,u=!1,h=0,c=(d=2500)=>{if(!u){if(l){if(d)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let b=o;o=null;try{b&&b.close()}catch{}if(h||!d)try{r&&r.destroy()}catch{}_()},d)}},f=()=>{h++,a=Date.now(),n(h>1?"لقينا الغرفة وما قدرنا نوصلها. جرّبوا نفس الواي فاي. نحاول…":"النت بطيء، نحاول مرة ثانية…"),c()},p=d=>{if(!u){u=!0,clearInterval(M);try{r.destroy()}catch{}s(d)}},_=()=>{u||kp().then(()=>{if(u)return;(!r||r.destroyed)&&(r=new window.Peer(Bp()),r.on("error",b=>{n(b.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز. نحاول…":"النت ضعيف، نحاول مرة ثانية…"),c()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let d=()=>{let b=r.connect(Op+i,{reliable:!0,serialization:"json"});if(!b)return c();o=b,a=Date.now(),b.on("open",()=>{b.was=1,h=0,a=Date.now(),n(""),b.send({t:"hi",...t()})}),b.on("data",v=>{if(a=Date.now(),!(!v||v.t==="p")){if(v.t==="no")return p(v.m);if(v.t==="end")return p("صاحب الغرفة قفلها.");e(v)}}),b.on("close",()=>{o===b&&!u&&!l&&(b.was&&n("صاحب الغرفة طلع، ننتظره…"),c())}),b.on("error",()=>{o===b&&!u&&!l&&!b.was&&f()})};r.open?d():r.once("open",d)}).catch(()=>{n("النت ضعيف، نحاول مرة ثانية…"),c()})},M=setInterval(()=>{try{o?.open&&o.send({t:"p"})}catch{}if(o&&!o.open&&!o.was&&!l&&a&&Date.now()-a>11e3)return f();a&&Date.now()-a>14e3&&(a=Date.now(),n("صاحب الغرفة طلع، ننتظره…"),c())},4e3),m=()=>{!u&&!document.hidden&&!o?.open&&Date.now()-a>1500&&c(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),n("ندخلك الغرفة…"),_(),{send:d=>{try{if(o?.open)return o.send(d),!0}catch{}return!1},close(){try{o?.open&&o.send({t:"bye"})}catch{}setTimeout(()=>p(""),200)}}}var{min:on,max:an,abs:oi,ceil:_1,hypot:Nn,sin:rn,cos:gn,atan2:y1,PI:$r,exp:jo,tan:Bu,atan:FM,random:qe,floor:Jp,round:Yr,sqrt:v1}=Math,ct=i=>document.getElementById(i),Ms=ct("app"),Kp=["localhost","127.0.0.1"].includes(location.hostname),Ie={get(i,t){try{return JSON.parse(localStorage.getItem("hamam-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("hamam-"+i,JSON.stringify(t))}catch{}},del(i){try{localStorage.removeItem("hamam-"+i)}catch{}}},Se=(i,t)=>{i=typeof i=="string"?ct(i):i,i.hidden===!!t&&(i.hidden=!t)},Ze=(i,t)=>{i.textContent!==t&&(i.textContent=t)},ge=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},ke=()=>performance.now()/1e3,M1=i=>String(i).padStart(2,"0"),Qo=Ie.get("id","");/^p-[a-z0-9]{10,24}$/.test(Qo)||(Qo="p-"+[...crypto.getRandomValues(new Uint8Array(16))].map(i=>(i%36).toString(36)).join(""),Ie.set("id",Qo));var Re=Fu(Qo),aa=ct("cv"),Ye=new sl({canvas:aa,antialias:!0,powerPreference:"high-performance"});Ye.toneMapping=cu;Ye.toneMappingExposure=1;Ye.shadowMap.enabled=!0;Ye.shadowMap.type=lu;var Mi=new Dr,Yt=new hn(58,1,.06,1200),Fn=Bl(pn),xn=(i=0,t=0,e=0)=>new N(i,t,e),ku,Fe,bi,Yi=1,si=1,Xr=!1,jp=0,ta=Ie.get("scale",1),Jl=1,S1=i=>Xr?[i.clientY,jp-i.clientX]:[i.clientX,i.clientY],Vt=null,Zt=null,Ks=null,Oe="",Ti=null,Je=!1,Ei=!1,Ku=!1,ft=null,$e=-1,wi=100,ju=0,Qu=0,Vu=0,Kl=0,ze=null,le=null,Qp=0,qr=0,_s=null,Cn=null,Zs=0,Hu=0,lt={slot:1,last:1,drawn:!1,bag:Oo(),gap:0,load:0,bloom:0,toss:0},at={yaw:.6,pitch:-.12,kick:0,d:2.9,off:0,fov:58,y:0,shake:0,eye:0},Kr=()=>Vt?.on==="play"&&Vt.phase==="live",Zi=()=>Vt?.on==="play",Ql=()=>Zi()&&!Je&&!Ei&&ct("turn").hidden;var ys=i=>Vt?.ps.find(t=>t.id===i)?.name||"حمامة",$i=i=>{Zt&&!Ti||Zt?Zt.msg(Re,i):Ks?.send(i)},_e=[],Yn=[],vs=0,Si=null,ea=0,na=[],tm=0,em=!0,b1=()=>{Yn.length=0,na=[],Si=null,ea=0};function nm(i){for(vs=i.length;_e.length<vs;){let t={m:mp(0),s:{sp:0,vy:0,turn:0},f:0,x:0,y:0,z:0,yaw:0,sp:0,vy:0,turn:0,lt:qe()*2,ly:0,lp:0,tl:0,ft:0};t.m.mesh.matrixAutoUpdate=!0,Mi.add(t.m.mesh),_e.push(t)}_e.forEach((t,e)=>{t.m.mesh.visible=e<vs,e<vs&&(t.m.setCoat(+i[e]),t.m.wear(!1,0),t.m.snap(),t.fresh=!0,t.f=0,t.fell=!1)})}function w1(i){let t=i.n,e=performance.now(),n=e-t;Si===null||oi(n-Si)>400?(Si=n,ea=0):(ea+=(on(120,oi(n-Si))-ea)*.06,Si+=(n-Si)*(n<Si?.25:.03));let s=Ap(i.b),r=new Int16Array(s.buffer,0,s.length>>1);if(!(r.length<vs*Ho)&&!(Yn.length&&t<=Yn.at(-1).n)&&(Yn.push({n:t,q:r}),Yn.length>40&&Yn.shift(),i.e))for(let o of i.e)o.t==="sh"&&o.i===$e&&ft?sm(o,!0):na.push({n:t,e:o})}var T1=()=>Si===null?0:performance.now()-Si-(em?42:fe(75+ea*2.2,85,240)),E1=xn(0,1,0),Me=xn(),ia=xn(),A1=(i,t,e,n)=>{if(oi(t)>1.1||oi(n)>1.1)return!1;let s=rn(i.yaw),r=gn(i.yaw),o=at.eye>.5?.8:1.15;return((t*r-n*s)/(.52*o))**2+((e+.5)/(.72*o))**2+((t*s+n*r)/(.85*o))**2<1};function C1(i){let t=tm=T1();for(;na.length&&na[0].n<=t;)sm(na.shift().e);for(;Yn.length>2&&Yn[1].n<=t;)Yn.shift();let e=Yn[0],n=Yn[1]||e;if(!e)return;let s=n===e?0:fe((t-e.n)/(n.n-e.n),0,1.15),r=an(.001,(n.n-e.n)/1e3),o=at.fov/58,a=Yt.position,l=1-jo(-i*14);for(let u=0;u<vs;u++){let h=_e[u],c=u*Ho,f=e.q,p=n.q,_=u===$e&&ft,M,m,d=0;if(_){let E=ft;h.x=E.x,h.y=E.y,h.z=E.z,h.yaw=E.yaw,h.sp=Nn(E.vx,E.vz),h.vy=E.vy,h.turn=E.turn||0,h.mx=E.vx,h.mz=E.vz,M=(E.air?qn:0)|(ft.peck>0?Wr:0)|(lt.drawn?Gs:0)|(lt.drawn||lt.hat>ke()?Hl:0)|(ft.coo>0?Wo:0),m=lt.slot,d=lt.drawn?at.pitch+at.kick:0}else{let E=f[c]/100,L=f[c+1]/100,I=f[c+2]/100,U=p[c]/100,H=p[c+1]/100,V=p[c+2]/100,O=h.fresh||Nn(U-E,H-L,V-I)>3,F=O?1:s;h.x=E+(U-E)*F,h.y=L+(H-L)*F,h.z=I+(V-I)*F;let q=f[c+3]/5e3,z=Xn(p[c+3]/5e3-q);h.yaw=Xn(q+z*F),O?(h.sp=h.vy=h.turn=h.mx=h.mz=0,h.m.snap()):(h.mx+=((U-E)/r-h.mx)*l,h.mz+=((V-I)/r-h.mz)*l,h.sp+=(Nn(U-E,V-I)/r-h.sp)*l,h.vy+=((H-L)/r-h.vy)*l,h.turn+=(z/r-h.turn)*l),M=p[c+4]&255,m=p[c+4]>>8,d=p[c+5]/5e3}let b=h.x-a.x,v=h.y-a.y,S=h.z-a.z,D=Nn(b,v,S),C=h.fresh?M:h.f;h.fresh=!1,h.f=M;let x=E=>M&E&&!(C&E);x(qn)?(bn(qe()<.5?"burst":"flap",h,_?.8:1,30),h.y<1&&D<16&&Fe.dust(Me.set(h.x,h.y,h.z)),h.ft=.5):M&qn&&!(M&Hs)&&h.vy>-1.5&&(h.ft-=i)<=0&&(h.ft=.55+qe()*.3,bn("flap",h,_?.55:.7,22)),x(Wr)&&bn("peck",h,_?.8:.7,9),x(Wo)&&bn("coo",h,.9,20),C&qn&&!(M&qn)&&!(M&Hs)&&D<12&&h.y<1&&Fe.dust(Me.set(h.x,h.y,h.z));let w=h.sp<.15&&!(M&(qn|Wr|Hs|Gs));if(w){if((h.lt-=i)<=0){h.lt=.35+qe()*2.1;let E=qe();h.ly=(qe()-.5)*2,h.lp=E<.25?.45:(qe()-.5)*.3,h.tl=qe()<.3?(qe()-.5)*1.2:0}}else h.ly=h.lp=h.tl=0;let y=h.s;y.sp=h.sp,y.vy=h.vy;{let E=Nn(h.mx,h.mz),L=rn(h.yaw),I=gn(h.yaw);y.fx=E>.2?(h.mx*I-h.mz*L)/E:0,y.fz=E>.2?(h.mx*L+h.mz*I)/E:1}y.h=M&qn&&h.vy<0&&D<40?h.y-Fn.ground(h.x,h.z,h.y):9,y.turn=h.turn,y.air=!!(M&qn),y.peck=M&Wr?1:0,y.dead=!!(M&Hs),y.aim=!!(M&Gs),y.coo=!!(M&Wo),y.ly=h.ly,y.lp=M&Gs?d:h.lp,y.tilt=h.tl,y.puff=w&&h.lt>1.6?1:0,h.m.e.load=_&&lt.load?rn(on(1,an(0,1-(lt.load-ke())/Le[lt.slot].load))*$r):0,h.m.wear(!!(M&Hl),M&Gs?m:0);let g=h.m.mesh;g.position.set(h.x,h.y,h.z),g.rotation.y=h.yaw,h.d=D,h.m.far(D*o>11),g.visible=_?!(at.eye>.5||at.now<.7):!(Zi()&&A1(h,b,v,S)),h.m.pose(y,i)}}var ql=xn();function bn(i,t,e=1,n=40,s=1){let r=t.x-Yt.position.x,o=t.y-Yt.position.y,a=t.z-Yt.position.z,l=Nn(r,o,a);l>n*3||(ql.setFromMatrixColumn(Yt.matrixWorld,0),vi(i,e/(1+(l/n*2.2)**2),l<1?0:(r*ql.x+o*ql.y+a*ql.z)/l,fe(l/(n*2.4),0,.9),s))}var ri=[],$s=xn(),R1={1:"rev",2:"smg",3:"shot",4:"snip"},$l=[],tf=(i,t)=>{let e=i?.m.gun;return e?(i.m.mesh.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),t.copy(e.tip).applyMatrix4(e.matrixWorld)):t.set(i.x,i.y+.8,i.z)};function im(i,t,e,n){let s=_e[i];if(!s)return;s.m.e.kick=1,tf(s,$s);let r=Me.copy(e).sub($s);r.lengthSq()<.01&&r.set(rn(s.yaw),0,gn(s.yaw)),r.normalize(),n&&at.eye>.5||Fe.muzzle($s,r,t),bn(R1[t],s,1,t===4?70:48),t===4&&n&&setTimeout(()=>ft&&bn("bolt",ft,.7),380)}function sm(i,t){if(i.t==="g"){for(let n of i.d||[])Fe.dropGrain(n);let e=i.i!==void 0&&_e[i.i];for(let[n,s,r]of i.a||[])Fe.addGrain(n,s,r,e?xn(e.x,e.y+.7,e.z):xn(s,9,r));e&&bn("seed",e,.8,16)}else if(i.t==="sh"){if(!_e[i.i])return;if(!t){im(i.i,i.w,ia.set(...i.h[0]),!1),tf(_e[i.i],$s);let n=i.w===3?3:1;for(let s=0;s<on(n,i.h.length);s++)Fe.streak($s,ia.set(...i.h[s]))}let e=0;for(let n of i.h)if(Me.set(n[0],n[1],n[2]),n[3]===1)Fe.smoke(Me,.12,.5,.3,"#f2f2f2",.6);else if(n[3]===0){let s=ia.set(_e[i.i].x,_e[i.i].y+.8,_e[i.i].z),r=Me.clone().sub(s),o=r.length();if(o>.05){r.divideScalar(o);let a=Me.clone().addScaledVector(r,-.4);Fn.ray([a.x,a.y,a.z],[r.x,r.y,r.z],1.2),Fn.hit.t<1.1&&Fe.strike(Me.clone(),Fn.hit.n.slice(),Me.y<.05),e++||bn("ric",Me,.6,14)}}}else if(i.t==="ko"){let e=_e[i.i];if(e&&(Fe.feathers(Me.set(e.x,e.y+.5,e.z),e.m.coat,i.at?30:18,i.at?1.25:1),bn("puff",e,1,30),setTimeout(()=>bn("thud",e,.7,16),230)),!Zi())return;let n=i.by,s=i.at;n&&s&&n!==s?zu([ys(n)," طيّح ",ys(s)],n===Re||s===Re):s?zu([ys(s)," طاح بقنبلته"],s===Re):n&&zu([ys(n)," طيّح حمامة بريئة"],n===Re),n===Re&&s&&s!==Re?(qr++,ai(qr>1?`${ys(s)} برّا. ${["","","ثنتين ورا بعض","ثلاث ورا بعض","أربع ورا بعض"][on(4,qr)]}`:`طيّحت ${ys(s)}، زادك 3`,"good"),kt.buzz(160,.8,.5)):n===Re&&!s&&(qr=0,ai("هذي حمامة بريئة، نقصك 1","bad"))}else if(i.t==="nade"){let e=$l.find(n=>!n.visible);if(!e)return;e.visible=!0,ri.push({id:i.id,o:e,t:0,acc:0,b:{x:i.p[0],y:i.p[1],z:i.p[2],vx:i.p[3],vy:i.p[4],vz:i.p[5]},p:xn(i.p[0],i.p[1],i.p[2]),hits:0}),_e[i.i]&&bn("pin",_e[i.i],.8,14)}else if(i.t==="boom"){let e=ri.findIndex(s=>s.id===i.id);e>=0&&(ri[e].o.visible=!1,ri.splice(e,1)),Me.set(...i.at),Fe.boom(Me.clone()),bn("boom",Me,1,80);let n=Me.distanceTo(Yt.position);at.shake=an(at.shake,fe(1.1-n/32,0,1)),n<18&&kt.buzz(280,1,.8)}else i.t==="crate"&&(i.at?(rm(i.at),Zi()&&ai("نزل صندوق ذخيرة")):(Cn&&bn("crate",{x:Cn[0],y:.5,z:Cn[1]},1,24),Cn=null,bi.visible=!1))}function rm(i,t){Cn=i,bi.visible=!!i,i&&(bi.position.set(i[0],t?0:16,i[1]),bi.rotation.y=i[0]*7%6,Zs=t?0:16,Hu=0)}function I1(i){for(let t of ri){for(t.acc+=i,t.t+=i;t.acc>=1/60;)t.acc-=1/60,Fn.ball(t.b,1/60);t.o.position.set(t.b.x,t.b.y,t.b.z);let e=Nn(t.b.vx,t.b.vz);t.o.rotation.x+=e*i*1.6,t.o.rotation.z+=i*e*.7,(t.b.hits||0)>t.hits&&(t.hits=t.b.hits,t.hits<4&&bn("dry",t.b,.8,14,.7)),t.t>4&&(t.dead=!0)}for(let t=ri.length-1;t>=0;t--)ri[t].dead&&(ri[t].o.visible=!1,ri.splice(t,1));if(Cn&&Zs>0){if(Hu+=22*i,Zs-=Hu*i,Zs<=0){Zs=0;let t=xn(Cn[0],0,Cn[1]);bn("crate",t,1,30);for(let e=0;e<3;e++)Fe.dust(t)}bi.position.y=Zs}}function Gu(i,t){if(i.t==="go"){em=t,b1(),nm(i.coats),Fe.clearGrain();for(let[e,n,s]of i.gr)Fe.addGrain(e,n,s);rm(i.crate,!0);for(let e of ri)e.o.visible=!1;ri.length=0}else i.t==="s"&&w1(i)}function P1(i){let t=i[3],e=-1;for(let n=0;n<12;n++){let s=Xn(i[3]+(n%2?1:-1)*_1(n/2)*$r/6),r=[i[0],i[1]+.95,i[2]],o=on(3.6,Fn.ray(r,[-rn(s),.12,-gn(s)],5))*2+on(7,Fn.ray(r,[rn(s),0,gn(s)],9))-n*.15;o>e&&(e=o,t=s)}return t}function Gp(i,t,e){$e=i,ft={x:t[0],y:t[1],z:t[2],yaw:t[3],vx:0,vy:0,vz:0,air:e?1:0,st:1,peck:0,coo:0},at.yaw=P1(t),at.pitch=-.12,at.kick=0,at.y=t[1],Object.assign(lt,{slot:1,last:1,drawn:!1,bag:Oo(),gap:0,load:0,bloom:0,hat:0,toss:0}),wi=100,ju=0,qr=0,ze=le=null,kt.unaim(),_e[i]&&(_e[i].ly=0),sn()}function ef(i){if(i.t==="v"){let t=Vt,e=t?.on;Vt={...i},Vu=i.left,Kl=ke(),t&&i.on==="lobby"&&e==="lobby"&&i.ps.length>t.ps.length&&nn("join",.7),i.on==="play"&&i.phase==="end"&&t?.phase==="live"&&(lt.drawn=!1,kt.unaim(),nn(i.win===Re?"win":"clap",.7)),i.on==="over"&&e!=="over"&&(ft=null,$e=-1,Je=!1,document.exitPointerLock?.(),nn("win",.8)),i.on!=="play"?(ft=null,$e=-1,ze=le=null,nf()):Ti=null,e!==i.on&&(Je=!1,kt.reset(),i.on!=="play"&&document.exitPointerLock?.()),li()}else if(i.t==="go")Ti=null,ft=null,$e=-1,_s=null,ct("feed").replaceChildren(),ct("hurt").style.opacity=0,Gu(i,!!Zt),Qu=ke()+an(0,i.open),ze=null,le=null,i.at&&i.you>=0?(Gp(i.you,i.at,0),i.bag&&i.bag.forEach(([t,e],n)=>{lt.bag[n].n=t,lt.bag[n].spare=e<0?1/0:e}),wi=i.hp,$i({t:"hide"}),i.open>0&&(nn("start",.6),ai("تصرّف مثل الحمام. الأسلحة تفتح بعد شوي"))):(le={x:0,y:5,z:14,vx:0,vy:0,vz:0},at.yaw=$r,at.pitch=-.3),sn();else if(i.t==="s")Gu(i),Vu=i.l,Kl=ke();else if(i.t==="be")Gp(i.i,i.at,i.air),ai("رجعت بحمامة ثانية. محد يعرفك");else if(i.t==="put")ft&&i.i===$e&&([ft.x,ft.y,ft.z]=i.at,ft.vx=ft.vy=ft.vz=0);else if(i.t==="am"){let t=lt.bag[i.s];t&&(t.n=i.n,t.spare=i.spare<0?1/0:i.spare,sn())}else if(i.t==="ate")ju=i.n,wi=i.hp,sn();else if(i.t==="intel")_s={p:xn(...i.at),t:ke()+6},vi("ding",.9),ai("الحب جاب لك خبر: فيه عميل هناك","good");else if(i.t==="seed")lt.bag[0].n=i.n,sn();else if(i.t==="bag")Ll(lt.bag),wi=i.hp,ai("تعبّت ذخيرتك وصحتك","good"),sn();else if(i.t==="mark"){if(!i.bad){let t=ct("hitm");t.className="",t.offsetWidth,t.className=i.h?"go head":"go",vi("puff",.5,0,0,1.3)}kt.buzz(60,.3,.4)}else if(i.t==="hp")wi=i.hp,L1(i.from),sn();else if(i.t==="dead"){let t=_e[$e];ze={by:i.by,back:i.back?ke()+i.back:0,i:$e,t:ke(),p:xn(ft?.x||0,ft?.y||0,ft?.z||0)},wi=0,ft=null,lt.drawn=!1,qr=0,kt.unaim(),kt.buzz(400,1,1),sn(),t&&(t.lt=1)}else i.t==="out"&&Qr("صاحب الغرفة طلّعك")}function L1(i){vi("puff",.8),at.shake=an(at.shake,.35),kt.buzz(140,.8,.4);let t=ct("hurt");if(t.style.transition="none",t.style.opacity=.75,requestAnimationFrame(()=>{t.style.transition="opacity .7s",t.style.opacity=wi<30?.28:0}),ft){let e=y1(i[0]-ft.x,i[1]-ft.z),n=ct("from");n.style.transform=`rotate(${-Xn(e-at.yaw)}rad)`,n.style.transition="none",n.style.opacity=1,requestAnimationFrame(()=>{n.style.transition="opacity 1.1s .3s",n.style.opacity=0})}}function nf(){if(Ti||!Fe)return;let i=Ti=new Go(pn,{send:()=>{},tap:e=>{i===Ti&&Gu(e,!0)}});i.demo=!0,i.cfg.flock=34;let t=i.spot.bind(i);i.spot=(e=.7)=>{for(let n=0;n<40;n++){let s=-8+qe()*12,r=8+qe()*11;if(Fn.free(s,r,e))return[s,r]}return t(e)},i.crate=0,i.start(),i.crateT=1/0;for(let e=0;e<40;e++)i.step(1/30)}var De=xn(),kt=Pp({P:S1,cv:aa,playing:Ql,onPress:am,onDevice:B1,menu:{move:q1,ok:Y1,back:Z1,start:$1}});kt.W=()=>Yi;kt.joyAt=()=>{let i=ct("joy");return[i.offsetLeft+i.offsetWidth/2,i.offsetTop+i.offsetHeight/2]};var om=i=>1.22**(i-5);kt.sens=om(+Ie.get("sens",5));var Zr=()=>kt.aim&&!!ft&&Kr()||kt.aim&&!!ft&&!lt.drawn,Wu=()=>Zr()&&(!lt.drawn||Le[lt.slot].zoom);function am(i){if(i==="pause"){Zi()&&(Je=!Je,Je&&(kt.reset(),document.exitPointerLock?.()),li());return}if(i==="board"){Ku=arguments[1],li();return}if(!ft)return;let t=ke();if(i==="fire")return lt.drawn?lt.slot===5?Wp(5):cm(!0):qu();if(i==="coo"){!ft.air&&ft.coo<=0&&(ft.coo=1.3,jr(),$i({t:"coo"}));return}if(i==="peck")return lt.drawn?null:qu();if(i==="load")return jl();if(i==="swap")return lt.drawn?Xu():Yl(lt.last);if(i==="s0")return Wp(0);if(/^s\d$/.test(i)){let e=+i[1];return lt.drawn&&lt.slot===e?Xu():Yl(e)}if(i==="next"||i==="prev"){if(!lt.drawn)return Yl(lt.last);let e=lt.slot;for(let n=0;n<5;n++){e=(e-1+(i==="next"?1:4))%5+1;let s=lt.bag[e];if(s.n+(s.spare||0)>0)break}e!==lt.slot&&Yl(e)}}function Yl(i){if(!Kr())return;let t=Qu-ke();if(t>0)return ai(`الأسلحة تفتح بعد ${Math.ceil(t)}`);let e=lt.bag[i];if(e.n+(e.spare||0)<=0)return ai(i===5?"خلصت القنابل":"خلصت ذخيرته");Object.assign(lt,{slot:i,last:i,drawn:!0,load:0,gap:ke()+.24,bloom:0}),kt.unaim(),ft.peck=0,vi("load2",.5),jr(),$i({t:"draw",s:i}),Dl(i)&&e.n<=0&&jl(),sn()}function Xu(){lt.drawn=!1,lt.load=0,lt.hat=ke()+2.2,kt.unaim(),vi("load2",.35,0,0,.85),$i({t:"hide"}),sn()}function qu(){!ft||ft.air||ft.peck>.05||lt.drawn||(ft.peck=.42,jr(),$i({t:"peck"}))}function jl(){let i=Le[lt.slot],t=lt.bag[lt.slot];!lt.drawn||!i.mag||lt.load||t.n>=i.mag||t.spare<=0||(lt.load=ke()+i.load,kt.unaim(),vi(lt.slot===1?"load1":"load2",.9),setTimeout(()=>lt.load&&vi(lt.slot===4?"bolt":"load1",.8),i.load*620),$i({t:"load"}),sn())}function Wp(i){let t=ke(),e=lt.bag[i];if(!(!Kr()||t<lt.toss||t<lt.gap&&i===5)){if(e.n<=0)return ai(i?"خلصت القنابل":"خلص الحب. يرجع لحاله بعد شوي");lt.toss=t+Le[i].gap,e.n--,jr(),Jr(De),$i({t:"throw",s:i,d:i?[De.x,De.y+.12,De.z]:[rn(at.yaw),0,gn(at.yaw)]}),i===5&&e.n<=0&&setTimeout(()=>lt.drawn&&lt.slot===5&&Xu(),500),sn()}}var Jr=i=>{let t=at.pitch+at.kick;return i.set(rn(at.yaw)*gn(t),rn(t),gn(at.yaw)*gn(t))};function lm(){let i=Le[lt.slot],t=ft?Nn(ft.vx,ft.vz):0,e=Zr();return i.zoom&&e?.0012+t*.004+(ft.air?.02:0):(i.spread+t*.0032+(ft.air?.02:0)+lt.bloom)*(e?.5:1)}function cm(i){let t=Le[lt.slot],e=lt.bag[lt.slot],n=ke();if(!Kr()||!ft||!t.mag||lt.load||n<lt.gap)return;if(e.n<=0){e.spare>0?jl():i&&(vi("dry",1),ai("خلصت ذخيرته، بدّل السلاح"));return}lt.gap=an(lt.gap,n-.05)+t.gap,e.n--,Jr(De);let s=Yt.position,r=Me.set(ft.x,ft.y+.85,ft.z),o=an(0,r.sub(s).dot(De)),a=[s.x+De.x*o,s.y+De.y*o,s.z+De.z*o],l=lm(),u=-gn(at.yaw),h=rn(at.yaw),c=at.pitch+at.kick,f=-rn(at.yaw)*rn(c),p=gn(c),_=-gn(at.yaw)*rn(c),M=[],m=()=>(qe()+qe()+qe()-1.5)*1.15;for(let v=0;v<(t.pel||1);v++){let S=m()*l,D=m()*l;M.push([De.x+u*S+f*D,De.y+p*D,De.z+h*S+_*D].map(C=>Yr(C*1e5)/1e5))}ft.yaw=at.yaw,jr(),$i({t:"shot",o:a.map(v=>Yr(v*1e3)/1e3),d:M,vt:tm,pad:kt.dev==="mouse"?0:1});let d=Fn.ray(a,M[0],t.range),b=xn(a[0]+M[0][0]*d,a[1]+M[0][1]*d,a[2]+M[0][2]*d);if(_e[$e]&&(_e[$e].m.pose(_e[$e].s,1e-4),im($e,lt.slot,b,!0),tf(_e[$e],$s),at.eye<.5))for(let v=0;v<on(3,M.length);v++)Fe.streak($s,v?xn(a[0]+M[v][0]*d,a[1]+M[v][1]*d,a[2]+M[v][2]*d):b);at.kick=on(.16,at.kick+t.kick),at.yaw=Xn(at.yaw+(qe()-.5)*t.kick*.35),lt.bloom=on(.05,lt.bloom+t.kick*.45),at.shake=an(at.shake,t.id==="smg"?.1:.22),kt.buzz(t.id==="smg"?45:110,t.id==="smg"?.3:.8,.4),!e.n&&e.spare>0&&setTimeout(()=>ft&&lt.drawn&&!lt.bag[lt.slot].n&&jl(),260),sn()}function jr(){if(!ft)return;Qp=0;let i=t=>Yr(t*100)/100;$i({t:"m",i:$e,x:i(ft.x),y:i(ft.y),z:i(ft.z),r:Yr(ft.yaw*1e3)/1e3,p:lt.drawn?Yr((at.pitch+at.kick)*1e3)/1e3:0,f:ft.air?qn:0,s:i(Nn(ft.vx,ft.vz))})}function D1(){if(kt.dev==="mouse"||!lt.drawn||!ft)return 1;Jr(De);for(let i=0;i<vs;i++){let t=_e[i];if(i===$e||t.f&Hs)continue;let e=t.x-Yt.position.x,n=t.y+.5-Yt.position.y,s=t.z-Yt.position.z,r=e*De.x+n*De.y+s*De.z;if(!(r<1.5||r>45)&&Nn(e-De.x*r,n-De.y*r,s-De.z*r)<.42+r*.012)return .5}return 1}function U1(i){kt.tick(i);let t=Ql();t||(kt.dx=kt.dy=0);let e=Bu(at.fov*$r/360)/Bu(29*$r/180),n=D1()*(Wu()?e*1.15:Zr()?.72:1);at.yaw=Xn(at.yaw-kt.dx*n),at.pitch=fe(at.pitch-kt.dy*n,-1.35,1.2),kt.dx=kt.dy=0,at.kick*=jo(-i*7),lt.bloom*=jo(-i*5);let s=ke();if(lt.load&&s>=lt.load){lt.load=0;let c=Le[lt.slot],f=lt.bag[lt.slot],p=on(c.mag-f.n,f.spare);f.n+=p,f.spare-=p,sn()}let r=t?kt.x:0,o=t?kt.y:0,a=rn(at.yaw),l=gn(at.yaw),u=a*o-l*r,h=l*o+a*r;if(ft){ft.peck>0&&(ft.peck=an(0,ft.peck-i)),ft.coo>0&&(ft.coo-=i);let c=ft.peck>0&&!ft.air,f=lt.drawn||Wu()&&!ft.air&&Nn(r,o)<.05&&!1?at.yaw:void 0;Fn.move(ft,{mx:c?0:u,mz:c?0:h,run:t&&kt.run&&!Zr(),up:t&&kt.fly,slow:ft.air||kt.run?1:Zr()?.6:.85,face:f},i),t&&kt.fire&&(lt.drawn?Le[lt.slot].auto&&cm(!1):qu()),(Qp+=i)>.048&&jr()}else if(le){let c=kt.run?16:9,f=1-jo(-i*7);Jr(De),le.vx+=((De.x*o-l*r)*c-le.vx)*f,le.vz+=((De.z*o+a*r)*c-le.vz)*f,le.vy+=((De.y*o+(t&&kt.fly?.8:0))*c-le.vy)*f,le.x=fe(le.x+le.vx*i,-pn.x,pn.x),le.z=fe(le.z+le.vz*i,-pn.z,pn.z),le.y=fe(le.y+le.vy*i,.8,24)}ze&&!ze.back&&s-ze.t>3&&!le&&Kr()&&(le={x:ze.p.x,y:ze.p.y+4,z:ze.p.z,vx:0,vy:0,vz:0},at.pitch=-.4,sn())}var $o=.9,Xi=xn(),qi=xn(),Zl=(i,t,e,n)=>{if(e<.01)return 0;let s=Fn.ray([i.x,i.y,i.z],[t.x,t.y,t.z],e+n);return an(0,on(e,s-n))};function N1(i){let t=(s,r,o)=>s+(r-s)*(1-jo(-i*o)),e=58,n=0;if(Zi())if(le)Yt.position.set(le.x,le.y,le.z),Jr(Xi),Yt.lookAt(Me.copy(Yt.position).add(Xi)),at.fov=t(at.fov,58,10),at.now=9,at.eye=0;else{let s=ft||ze&&_e[ze.i]||{x:0,y:0,z:14},r=Wu();if(Jr(Xi),at.y=oi(s.y-at.y)>3?s.y:ft?.air?t(at.y,s.y,30):t(at.y,s.y,14),n=r?1:0,at.eye=t(at.eye,n,22),at.eye>.5)Yt.position.set(s.x+Xi.x*.12,at.y+.93,s.z+Xi.z*.12),e=lt.drawn?11:15.8,at.now=0;else{let o=ft&&lt.drawn,a=o&&Zr();at.d=t(at.d,(a?1.35:o?2.25:ft?.air?3.7:3)*(si<520?1.17:1),10),at.off=t(at.off,o?.56:0,10),e=a?42:ft?.air?64:58+fe(Nn(ft?.vx||0,ft?.vz||0)-2.6,0,2.6)*1.5;let l=-gn(at.yaw),u=rn(at.yaw),h=ze&&!ft?.5:o?.98:.92;qi.set(s.x,at.y+h,s.z);let c=Zl(qi,Me.set(l,0,u),at.off,.16);qi.x+=l*c,qi.z+=u*c;let f=Zl(qi,Me.copy(Xi).negate(),at.d,.16);f<2&&(qi.y+=Zl(qi,E1,(2-f)*.32,.2),f=Zl(qi,Me.copy(Xi).negate(),at.d,.16)),at.now=at.now===void 0||f<at.now?f:t(at.now,f,9),Yt.position.copy(qi).addScaledVector(Xi,-at.now),Yt.position.y=an(.12,Yt.position.y)}if(at.fov=at.eye>.5||oi(e-at.fov)>30?e:t(at.fov,e,13),Yt.lookAt(Me.copy(Yt.position).add(Xi)),at.shake>.005){let o=at.shake**2*.05*(at.fov/58);Yt.rotation.z+=(qe()-.5)*o,Yt.rotation.x+=(qe()-.5)*o,Yt.rotation.y+=(qe()-.5)*o}at.shake=an(0,at.shake-i*2.4)}else{$o+=i*.035;let s=7.5,r=rn($o)*s,o=14+gn($o)*s;at.fov=50,Yt.position.set(r-2,1.5,o),Yt.lookAt(-2-rn($o)*6,1.55,14-gn($o)*6),at.now=9,at.eye=0}Yt.fov!==at.fov&&(Yt.fov=at.fov,Yt.updateProjectionMatrix()),Yt.updateMatrixWorld()}var Ko=0;function ai(i,t=""){let e=ct("say");e.textContent=i,e.className="on "+t,Ko=ke()+2.2}function zu(i,t){let e=ge("li",t?"me":"");i.forEach((s,r)=>e.append(r%2?s:r===0||i.length>2?ge("b","",s):s));let n=ct("feed");for(n.append(e);n.children.length>4;)n.firstChild.remove();setTimeout(()=>e.remove(),6e3)}ct("slots").replaceChildren(...Le.map((i,t)=>{let e=ge("button");return e.dataset.t2=t,e.setAttribute("aria-label",i.name),e.innerHTML=`<em>${t+1}</em><svg viewBox="0 0 44 28"><use href="#w${t}"/></svg><b></b>`,e.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),Ql()&&am("s"+t)}),e}));for(let i=0;i<8;i++)ct("corn").append(ge("i"));var F1={mouse:[["كليك يسار","انقر الحب","أطلق"],["كليك يمين","منظار","صوّب"],["Space","طر"],["Shift","اركض"],["Q","اسحب السلاح","خبّ السلاح"],["1","ارم حب"],["Tab","النقاط"]],pad:[["R2","انقر الحب","أطلق"],["L2","منظار","صوّب"],["✕","طر"],["L3","اركض"],["○","اسحب السلاح","خبّ السلاح"],["R1","بدّل السلاح"],["▲","ارم حب"]]},z1=0;function sn(){let i=lt.bag[lt.slot],t=!!ft&&lt.drawn,e=Le[lt.slot];[...ct("slots").children].forEach((r,o)=>{let a=lt.bag[o],l=a.n+(a.spare||0);r.classList.toggle("on",t&&lt.slot===o),r.classList.toggle("no",l<=0),Ze(r.lastElementChild,o===1?"":String(l))}),Se("ammo",t),t&&(Ze(ct("ammo").firstElementChild,lt.load?"…":String(i.n)),Ze(ct("ammo").lastElementChild,e.mag?"/ "+(i.spare===1/0?"∞":i.spare):"")),ct("life").firstElementChild.style.transform=`scaleX(${fe(wi/100,0,1)})`,ct("life").classList.toggle("low",wi<35),[...ct("corn").children].forEach((r,o)=>r.classList.toggle("on",o<ju)),ct("cross").className=t?"":"calm";for(let r of["mid","slots","cross"])Se(r,!!ft);let n=(r,o,a)=>{let l=ct(r).querySelector("use");l.getAttribute("href")!==o&&l.setAttribute("href",o),Ze(ct(r).querySelector("span"),a)};n("bFire",t?lt.slot===5?"#i-throw":"#i-fire":"#i-peck",t?lt.slot===5?"ارم":"أطلق":"انقر"),n("bAim",t?"#i-aim":"#i-bino",t?"صوّب":"منظار"),n("bSwap","#i-hat",t?"خبّ السلاح":"اسحب السلاح"),Se("bLoad",t&&!!e.mag);for(let r of["bFire","bAim","bSwap","bCoo"])Se(r,!!ft);let s=F1[kt.dev];if(Se("keys",!!s&&!!ft),s){let r=kt.dev+t;ct("keys").dataset.k!==r&&(ct("keys").dataset.k=r,ct("keys").replaceChildren(...s.map(([o,a,l])=>{let u=ge("p");return u.append(ge("kbd","",o),t&&l||a),u})))}}var Ou={};function Xp(i,t,e,n){let s=Ou[i];if(!t){s&&(s.remove(),delete Ou[i]);return}s||(s=Ou[i]=ge("i",n?"hot":""),ct("marks").append(s)),Me.copy(t).applyMatrix4(Yt.matrixWorldInverse);let r=Me.z>-.1;Me.copy(t).project(Yt);let o=Me.x,a=Me.y;if(r){o=-o,a=-1;let u=an(oi(o),.01);oi(o)<.9&&(o=o/u*.9)}let l=r||oi(o)>.88||oi(a)>.8;o=fe(o,-.86,.86),a=fe(a,-.35,.74),s.classList.toggle("off",l),Ze(s,e+(l?o<0?" ◂":" ▸":"")),s.style.transform=`translate(${(o+1)/2*Yi}px,${(1-a)/2*si}px)`}function O1(i){if(!Zi())return;let t=ke();Ko&&t>Ko&&(Ko=0,ct("say").className="");let e=an(0,Vu-(Vt.phase==="live"&&!(Zt&&Je&&hm()),t-Kl)),n=Math.ceil(e);Vt.phase==="live"&&(Ze(ct("clock"),Jp(n/60)+":"+M1(n%60)),ct("clock").className=n<=30?"hot":"");let s=Qu-t;Ze(ct("sub"),Vt.phase==="live"&&s>0?`الأسلحة تفتح بعد ${Math.ceil(s)}`:`جولة ${Vt.round} من ${Vt.cfg.rounds}`),ft&&(ct("wing").firstElementChild.style.transform=`scaleX(${fe(ft.st,0,1)})`,lt.drawn&&ct("cross").style.setProperty("--g",(4+lm()/Bu(at.fov*$r/360)*si*.5).toFixed(1)+"px"));let r=!!ft&&at.eye>.5;Se("bino",r&&!lt.drawn),Se("scope",r&&lt.drawn),ct("cross").style.opacity=r&&lt.drawn?0:1,_s&&t>_s.t&&(_s=null),Xp("intel",(ft||le)&&_s&&ia.copy(_s.p).setY(_s.p.y+1.1),"عميل هنا",!0);let a=Cn&&ft?Nn(ft.x-Cn[0],ft.z-Cn[1]):0;Xp("crate",Cn&&ft&&!r&&a>2.5?ia.set(Cn[0],Zs+1.05,Cn[1]):null,"ذخيرة "+Yr(a/2)+"م"),ze?(Se("down",Vt.phase==="live"&&!le),Ze(ct("down").firstElementChild,ze.by&&ze.by!==Re?`طيّحك ${ys(ze.by)}`:"طحت"),Ze(ct("down").lastElementChild,ze.back?`ترجع بحمامة ثانية بعد ${an(1,Math.ceil(ze.back-t))}`:"بتتفرج لين تخلص الجولة")):Se("down",!1),le&&Kr()&&!Ko&&Ze(ct("sub"),Vt.cfg.mode==="pts"?"لحظة وتنزل":"تتفرج لين الجولة الجاية. تحرّك وطر براحتك"),Vt.phase==="end"&&Ze(ct("board").querySelector(".next"),Vt.round>=Vt.cfg.rounds?`النتيجة النهائية بعد ${Math.ceil(e)}`:`الجولة الجاية بعد ${Math.ceil(e)}`),Se("lock",kt.dev==="mouse"&&Ql()&&!document.pointerLockElement&&!!aa.requestPointerLock)}var hm=()=>!!Zt&&!Oe,sa=()=>["help","pause","board","lobby","home"].map(ct).find(i=>!i.hidden&&(i.id!=="board"||Vt?.on==="over"));function li(){let i=Vt?.on,t=i==="over",e=kt.dev;Ms.classList.toggle("touch",e==="touch"),Ms.classList.toggle("nt",e!=="touch"),Ms.classList.toggle("pad",e==="pad"),Se("home",!Vt&&!Js),Se("lobby",i==="lobby"),Se("hud",i==="play"),Se("touch",e==="touch"&&!Je),Se("pause",Je&&Zi()&&!Ei),Se("help",Ei),Se("board",t||i==="play"&&!Je&&!Ei&&(Ku||Vt.phase==="end")),Se("wait",Js&&!Vt),Je&&(Se("prc",!!Oe),ct("prc").querySelector("b").textContent=Oe,Se("stop",!!Zt)),i==="lobby"&&H1(),(i==="play"||t)&&G1(),sn();let n=sa();e==="pad"&&n&&!n.contains(document.activeElement)&&af(n)}function B1(){li(),sn(),Ei&&sf(kt.dev),z1=0}var k1=[["mode","نوع اللعب",["pts","last"],i=>i==="pts"?"نقاط":"آخر واحد يبقى",i=>i==="pts"?"إذا طحت ترجع بحمامة ثانية":"اللي يطيح يطلع لين الجولة الجاية"],["min","مدة الجولة",[1,2,3,4,5,6,8,10,15],i=>i===1?"دقيقة":i===2?"دقيقتين":i<11?i+" دقايق":i+" دقيقة"],["rounds","الجولات",null,i=>i===1?"جولة":i===2?"جولتين":i<11?i+" جولات":i+" جولة"],["bots","عملاء الكمبيوتر",null,i=>i===0?"بدون":String(i)],["level","ذكاء الكمبيوتر",[0,1,2],i=>["سهل","متوسط","صعب"][i]],["flock","الحمام البريء",[14,20,28,34,40],i=>String(i),()=>"كل ما زاد صار التخفي أسهل"]],qp={rounds:[1,99],bots:[0,7]},V1=k1.map(([i,t,e,n,s])=>{let r=ge("div","ln"),o=ge("span","",t),a=ge("div","st"),l=ge("button","","−"),u=ge("b"),h=ge("button","","+");l.setAttribute("aria-label",t+" أقل"),h.setAttribute("aria-label",t+" أكثر");let c=s&&o.appendChild(ge("small"));a.append(l,u,h),r.append(o,a),ct("set").append(r);let f=_=>{let M=Vt.cfg[i];if(e){let d=e.indexOf(M);return d<0&&(d=e.findIndex(b=>b>=M)),e[d+_]}let m=M+_;return m>=(i==="bots"&&hm()?1:qp[i][0])&&m<=qp[i][1]?m:void 0},p=_=>{let M=f(_);M!==void 0&&(nn("tap"),Zt.msg(Re,{t:"cfg",c:{[i]:M}}),Ie.set("cfg",Vt.cfg))};return l.onclick=()=>p(-1),h.onclick=()=>p(1),()=>{Ze(u,n(Vt.cfg[i])),c&&Ze(c,s(Vt.cfg[i])),l.disabled=!Zt||f(-1)===void 0,h.disabled=!Zt||f(1)===void 0}});function H1(){V1.forEach(t=>t()),Se("qrbox",!!Oe),ct("who").querySelector("ul").replaceChildren(...Vt.ps.filter(t=>!t.bot).map(t=>{let e=ge("li",t.on?"":"off");if(e.append(t.name+(t.id===Re?" (أنت)":t.id===Vt.lead?" (صاحب الغرفة)":"")),Zt&&t.id!==Re){let n=ge("button","","طلّعه");n.onclick=()=>{if(n.dataset.s)return Zt.msg(Re,{t:"kick",id:t.id});n.dataset.s=1,n.textContent="متأكد؟",setTimeout(()=>{delete n.dataset.s,n.textContent="طلّعه"},2500)},e.append(n)}return e})),Se("start",!0),ct("start").disabled=!Zt,Ze(ct("start"),Zt?"ابدأ":"ننتظر صاحب الغرفة يبدأ"),Ze(ct("back"),Oe?"اطلع من الغرفة":"رجوع")}function G1(){let i=Vt.on==="over",t=[...Vt.ps].filter(n=>n.on||n.pts||n.ko).sort((n,s)=>s.pts-n.pts||s.ko-n.ko||n.bad-s.bad),e=ct("board");Ze(e.querySelector("h2"),i?t.length>1&&t[0].pts===t[1].pts&&t[0].ko===t[1].ko?"تعادل":t[0]?.id===Re?"فزت باللعبة":`الفايز ${t[0]?.name||""}`:Vt.phase==="end"?Vt.cfg.mode==="last"?Vt.win?Vt.win===Re?"أنت آخر واحد بقى":`آخر واحد بقى: ${ys(Vt.win)}`:"خلص الوقت ومحد فاز":`خلصت الجولة ${Vt.round}`:`جولة ${Vt.round} من ${Vt.cfg.rounds}`),e.querySelector("tbody").replaceChildren(...t.map(n=>{let s=ge("tr",n.id===Re?"me":"");return s.append(...[n.name,n.ko,n.bad,n.pts].map(r=>ge("td","",String(r)))),s.lastChild.dir="ltr",s})),Se("overbtn",i),Se("again",!!Zt),Vt.phase!=="end"&&Ze(e.querySelector(".next"),i&&!Zt?"ننتظر صاحب الغرفة يبدأ لعبة ثانية":""),ct("tops").replaceChildren(...[...new Set([...t.slice(0,3),t.find(n=>n.id===Re)])].filter(Boolean).map(n=>{let s=ge("li",n.id===Re?"me":""),r=ge("b","",String(n.pts));return r.dir="ltr",s.append(n.name,r),s}))}var W1={touch:[["العصا يسار","امش، وادفعها بعيد تركض"],["اسحب يمين الشاشة","لف الكاميرا"],["انقر","كل الحب مثل الحمام"],["منظار","راقب من بعيد"],["طر","خلك ضاغط عشان ترتفع"],["اسحب السلاح","تطلع القبعة وينكشف أمرك"],["المربعات تحت","اختر سلاح أو ارم حب"],["هديل","سوّ صوت حمامة"]],pad:[["العصا اليسار","امش"],["العصا اليمين","لف الكاميرا"],["R2","انقر الحب، وبالسلاح أطلق"],["L2","منظار، وبالسلاح صوّب"],["✕","طر، خلك ضاغط"],["L3","اركض"],["○","اسحب السلاح وخبّه"],["L1 و R1","بدّل السلاح"],["□","عبّي"],["△","هديل"],["السهم فوق","ارم حب"],["السهم تحت","قنبلة"],["لوحة اللمس","النقاط"],["Options","القائمة"]],mouse:[["W A S D","امش"],["الماوس","لف الكاميرا"],["كليك يسار","انقر الحب، وبالسلاح أطلق"],["كليك يمين","منظار، وبالسلاح صوّب"],["Space","طر، خلك ضاغط"],["Shift","اركض"],["Q","اسحب السلاح وخبّه"],["2 لين 6","اختر سلاح"],["R","عبّي"],["F","هديل"],["1","ارم حب"],["Tab","النقاط"],["Esc","القائمة"]]},X1=["السرب فيه حمام بريء وفيه عملاء متخفين مثلك. محد يعرف مين مين.","تطيّح عميل يزيدك 3 نقاط. تطيّح بريء ينقصك 1.","كل ما أكلت 8 حبات يجيك خبر بمكان عميل. والحب يرجّع صحتك.","إذا سحبت السلاح طلعت قبعتك وعرفوك. خبّه واختلط بالسرب."];function sf(i){document.querySelectorAll(".tabs button").forEach(t=>{t.classList.toggle("on",t.dataset.h===i),t.setAttribute("aria-pressed",t.dataset.h===i)}),ct("help").querySelector("dl").replaceChildren(...W1[i].map(([t,e])=>{let n=ge("div"),s=ge("dt"),r=ge("dd","",e);return s.append(ge("kbd","",t)),n.append(r,s),n}))}ct("rules").append(...(()=>{let i=ge("ul");return X1.forEach(t=>i.append(ge("li","",t))),[i]})());document.querySelectorAll(".tabs button").forEach(i=>{i.onclick=()=>{nn("tap"),sf(i.dataset.h)}});var tc=i=>{nn("tap"),Ei=i,i&&sf(kt.dev),li()};ct("how").onclick=ct("how2").onclick=()=>tc(!0);ct("hclose").onclick=()=>tc(!1);var Yp,ra=i=>{let t=ct("toast");t.textContent=i,t.className="on",clearTimeout(Yp),Yp=setTimeout(()=>{t.className=""},2600)},rf=()=>{if(kt.dev==="mouse")try{aa.requestPointerLock?.()?.catch?.(()=>{})}catch{}};ct("cont").onclick=()=>{nn("tap"),Je=!1,kt.reset(),li(),rf()};ct("sens").value=Ie.get("sens",5);ct("sens").oninput=i=>{Ie.set("sens",+i.target.value),kt.sens=om(+i.target.value)};var um=()=>Ze(ct("snd"),Wl()?"الصوت طافي":"الصوت شغّال");ct("snd").onclick=()=>{Du(!Wl()),Ie.set("mute",Wl()),um()};Du(Ie.get("mute",!1));um();var fm=(i,t,e)=>{let n=0;i.addEventListener("click",()=>{n?(clearTimeout(n),n=0,i.textContent=t(),e()):(i.textContent="متأكد؟ اضغط مرة ثانية",n=setTimeout(()=>{n=0,i.textContent=t()},2500))})};fm(ct("stop"),()=>"أنهِ اللعبة وارجع للإعدادات",()=>{Je=!1,Zt?.msg(Re,{t:"lobby"})});fm(ct("leave"),()=>"اطلع",()=>Qr());var of=()=>{let i=sa();return i?[...i.querySelectorAll("button,input")].filter(t=>!t.disabled&&t.offsetParent):[]},Zp=i=>{let t=0,e=0,n=i,s=i.offsetWidth,r=i.offsetHeight;for(;n&&n!==Ms;)t+=n.offsetLeft-(n===i?0:n.scrollLeft),e+=n.offsetTop-(n===i?0:n.scrollTop),n=n.offsetParent;return[t+s/2,e+r/2]};function af(i){(i.querySelector(".main:not([hidden]):not(:disabled)")||of()[0])?.focus({preventScroll:!1})}function q1(i,t){let e=of(),n=document.activeElement;if(!e.length)return;if(!e.includes(n))return af(sa());if(n.type==="range"&&i){n.value=+n.value+i*(document.dir==="rtl"?-1:1),n.dispatchEvent(new Event("input"));return}let[s,r]=Zp(n),o=null,a=1e9;for(let l of e)if(l!==n){let[u,h]=Zp(l),c=u-s,f=h-r,p=c*i+f*t,_=oi(i?f:c);if(p<6)continue;let M=p+_*2.2;M<a&&(a=M,o=l)}o&&(o.focus(),o.scrollIntoView?.({block:"nearest"}),nn("tap",.5))}function Y1(){let i=document.activeElement;xs(),of().includes(i)?i.tagName==="INPUT"||i.click():sa()&&af(sa())}function Z1(){if(Ei)return tc(!1);if(Je)return ct("cont").click();if(Vt?.on==="lobby")return ct("back").click()}function $1(){if(xs(),Ei)return tc(!1);if(Je)return ct("cont").click();if(Vt?.on==="lobby"&&Zt)return ct("start").click();if(Vt?.on==="over"&&Zt)return ct("again").click();!Vt&&!Js&&ct("solo").click()}var Js=!1;var oa=i=>{ct("net").textContent=i,Se("net",!!i)},dm=()=>{let i=ct("name").value.trim().replace(/[<>&"]/g,"").slice(0,12)||"لاعب";return ct("name").value.trim()&&Ie.set("name",i),i};ct("name").value=Ie.get("name","");for(let i of["name","code"])ct(i).onkeydown=t=>{t.key==="Enter"&&(t.target.blur(),i==="code"&&ct("enter").click())};function lf(i){let t=Zt=new Go(pn,{send:(n,s)=>{if(n===Re)return ef(s);if(s.t==="s"){t.half&&t.net?.to(n,{...s,e:t.evs.length?t.evs:void 0});return}t.net?.to(n,s)},keep:i});t.half=0,t.evs=[];let e=t.flush.bind(t);return t.flush=()=>{t.lastR!==t.round&&(t.lastR=t.round,t.evs=[]),t.evs.push(...t.ev),t.half^=1;let n=t.half;e(),n&&(t.evs=[])},i||(t.cfg={...Vl,...Ie.get("cfg",{})}),t.join(Re,dm()),t}ct("solo").onclick=()=>{nn("tap"),document.activeElement?.blur(),xs(),Oe="",lf(),Zt.cfg.bots<1&&Zt.setCfg({bots:1}),js()};var pm=self!==window.top&&!Kp;ct("make").onclick=()=>{if(pm)return ra("الغرف تشتغل لما تفتح اللعبة من موقعها. هنا العب لحالك");nn("tap"),document.activeElement?.blur(),xs(),mm()};function mm(i){Oe=i?.code||String(1e4+crypto.getRandomValues(new Uint32Array(1))[0]%9e4);let t=lf(i);t.net=Vp({room:Oe,onHi:(e,n)=>n.v!==Nu?"اللعبة تحدثت. سكّر الصفحة وافتحها من جديد.":Zt===t?t.can(e):"الغرفة قفلت.",onMsg:(e,n)=>{if(Zt===t)if(n.t==="hi"){let s=t.join(e,String(n.name||""));s&&t.net.to(e,{t:"no",m:s})}else["cfg","start","lobby","kick"].includes(n.t)||t.msg(e,n)},onDrop:(e,n)=>Zt===t&&t.drop(e,n),onNet:oa}),ct("rcode").textContent=Oe,gm(Uu(Oe)),js(),li()}function Yu(i){if(pm)return ra("الغرف تشتغل لما تفتح اللعبة من موقعها");let t=String(i).replace(/[٠-٩]/g,n=>"٠١٢٣٤٥٦٧٨٩".indexOf(n)).replace(/\D/g,"");if(t.length!==5)return ra("الرمز 5 أرقام");Js=!0,Oe=t;let e=dm();Ks=Hp({room:t,hello:()=>({id:Qo,name:e,v:Nu}),onMsg:n=>{Js&&(Js=!1),ef(n),n.t==="v"&&js()},onNet:oa,onEnd:n=>{Ks=null,Qr(n)}}),ct("rcode").textContent=Oe,gm(Uu(Oe)),li()}ct("enter").onclick=()=>{nn("tap"),document.activeElement?.blur(),xs(),Yu(ct("code").value)};Wi&&(ct("code").value=Wi);function Qr(i){let t=Zt,e=Ks;Zt=Ks=null,Ie.del("room"),Ie.del("join"),t?.net?.close(),e?.close(),Vt=null,ft=null,$e=-1,ze=le=null,Js=!1,Je=Ei=Ku=!1,Oe="",oa(""),kt.reset(),document.exitPointerLock?.(),Ti=null,nf(),i&&ra(i),new URLSearchParams(location.search).has("r")&&history.replaceState(null,"",location.pathname+location.search.replace(/[?&]r=\d*/,"").replace(/^&/,"?")),li()}ct("back").onclick=()=>{nn("tap"),Qr()};ct("nogo").onclick=()=>Qr();ct("quit").onclick=()=>{nn("tap"),Qr()};ct("start").onclick=()=>{Zt&&(nn("tap"),xs(),Zt.start(),js(),rf())};ct("again").onclick=()=>{Zt&&(nn("tap"),Zt.start(),js(),rf())};var js=()=>{Zt?Ie.set("room",{code:Oe,at:Date.now(),...Zt.save()}):Ks&&Vt&&Oe&&Ie.set("join",{code:Oe,at:Date.now()})};setInterval(js,3e3);addEventListener("pagehide",js);function J1(){let i=Ie.get("room",null),t=Ie.get("join",null),e=n=>n&&Date.now()-n.at<20*6e4;if(Ie.del("room"),Ie.del("join"),e(i)&&!(Wi&&Wi!==i.code)){i.code?mm(i):(Oe="",lf(i));let n=Zt;if(!n.resume)return;let s=(n.was||[]).filter(a=>a!==Re);if(!i.code||!s.length)return n.start(!0);oa("ننتظر أصحابك يرجعون…");let r=ke(),o=setInterval(()=>{if(Zt!==n||Vt?.on==="play")return clearInterval(o);(s.every(a=>n.ag.get(a)?.on)||ke()-r>14)&&(clearInterval(o),oa(""),n.start(!0))},250);return}if(Wi&&Ie.get("name","")&&e(t)&&t.code===Wi)return Yu(Wi);if(!Wi&&e(t))return Yu(t.code)}var $p;async function gm(i){try{await($p||=new Promise((o,a)=>{let l=ge("script");l.src="vendor/qrcode.js?v=1",l.onload=o,l.onerror=a,document.head.append(l)}));let t=window.qrcode(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n=6,s=ct("qr"),r=s.getContext("2d");s.width=s.height=(e+4)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.fillStyle="#000";for(let o=0;o<e;o++)for(let a=0;a<e;a++)t.isDark(o,a)&&r.fillRect((a+2)*n,(o+2)*n,n,n)}catch{$p=null}}function Qs(){let i=navigator.standalone,t=innerWidth,e=i?(t<innerHeight?an:on)(screen.width,screen.height)-innerHeight:0,n=innerHeight+(e>0&&e<100?e:0),s=t<n,r=matchMedia("(pointer:coarse)").matches,o=Ie.get("side",!1);Xr=s&&r&&o,ct("turn").hidden=!(s&&r&&!o),document.documentElement.style.height=document.body.style.height=n+"px",Yi=Xr?n:t,si=Xr?t:n,jp=t;let a=Ms.style;a.width=Yi+"px",a.height=si+"px",a.transform=Xr?`translateX(${t}px) rotate(90deg)`:"",a.setProperty("--vh",si/100+"px");let l=getComputedStyle(ct("pad")),u=["paddingTop","paddingRight","paddingBottom","paddingLeft"].map(h=>l[h]);(Xr?[u[1],u[2],u[3],u[0]]:u).forEach((h,c)=>a.setProperty(["--t","--r","--b","--l"][c],h)),Ms.classList.toggle("low",si<420),Ms.classList.toggle("tall",Yi<760&&si>Yi*.9),Ye.setPixelRatio(on(devicePixelRatio||1,2,v1(36e5/(Yi*si)))*ta),Ye.setSize(Yi,si,!1),Yt.aspect=Yi/si,Yt.updateProjectionMatrix(),ct("turn").hidden||kt.reset()}ct("side").onclick=()=>{Ie.set("side",!0),Qs()};var xm=!1,Zu=0,Jo=0,_m=0,$u=0,K1=i=>{(Zt&&Vt?.on==="play"&&!(Je||Ei)||Zt&&Oe)&&Zt.tick(i)};function Ju(i,t=i){Ti&&Ti.tick(i),K1(t),U1(i),N1(i),C1(i),I1(i),Fe.tick(i),O1(i),ku.sky.position.set(Yt.position.x,0,Yt.position.z),Ye.shadowMap.needsUpdate=_m++%Jl===0,Ye.render(Mi,Yt)}function ym(i){requestAnimationFrame(ym);let t=(i-Zu)/1e3,e=on(.1,t);Zu=i,!(t<=0||xm||!ct("turn").hidden&&!Zi()&&!Oe)&&($u=performance.now(),Ju(e,on(.5,t)),Jo=t>.026&&t<.2?Jo+1:an(0,Jo-2),Jo>150&&(Jo=0,Jl===1?Jl=2:ta===1&&(ta=.75,Ie.set("scale",ta),Qs())))}try{let i=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),33)"],{type:"text/javascript"})));i.onmessage=()=>{let t=performance.now(),e=t-$u;document.hidden&&Zt&&Oe&&e>30&&($u=t,Zt.tick(on(.5,e/1e3)))}}catch{}async function j1(){let i=ct("load").querySelector("u"),t=l=>{i.style.width=l*100+"%"},e="?v=1",n=async l=>{let u=await fetch("assets/"+l+e);if(!u.ok)throw Error(l);return u.arrayBuffer()};Qs(),li();let[s,r,o,a]=await Promise.all([yp(l=>"assets/"+l+e,l=>t(l*.7),on(8,Ye.capabilities.getMaxAnisotropy())),n("bird.bin"),n("birdlow.bin"),n("roof.bin")]);pp(s,r,o),t(.78),await new Promise(l=>setTimeout(l)),ku=vp(Mi,Ye,s,a),ku.sun.shadow.mapSize.set(2048,2048),Ye.shadowMap.autoUpdate=!1,Fe=bp(Mi,Fn),bi=lp(),bi.visible=!1,Mi.add(bi),$l=Array.from({length:6},()=>{let l=Pl("nade");return l.visible=!1,Mi.add(l),l}),t(.86),await new Promise(l=>setTimeout(l));for(let l in s)Ye.initTexture(s[l]);nm("0123".repeat(12)),_e.forEach((l,u)=>{l.m.mesh.position.set(-6+u%12,0,14+Jp(u/12)),l.m.wear(!0,1+u%4),l.m.far(u%2),l.m.pose({sp:0,vy:0,aim:1},.1),l.m.mesh.frustumCulled=!1}),bi.visible=!0,$l[0].visible=!0,Fe.warm(!0),Yt.position.set(0,3,24),Yt.lookAt(0,.5,14),Yt.updateMatrixWorld(),Ye.shadowMap.needsUpdate=!0,await Ye.compileAsync?.(Mi,Yt).catch(()=>{}),t(.95),Ye.render(Mi,Yt),_e.forEach(l=>l.m.far(!0)),Ye.render(Mi,Yt),Fe.warm(!1),Fe.tick(.001),bi.visible=$l[0].visible=!1,_e.forEach(l=>{l.m.wear(!1,0),l.m.mesh.frustumCulled=!0}),t(1),J1(),Vt?.on!=="play"&&nf(),li(),Zu=performance.now(),requestAnimationFrame(ym),setTimeout(()=>ct("load").classList.add("gone"),120),setTimeout(()=>Se("load",!1),700),Ms.dataset.ready=1}for(let i of["pointerdown","keydown","touchend"])addEventListener(i,xs,{passive:!0});addEventListener("resize",Qs);addEventListener("orientationchange",()=>setTimeout(Qs,250));matchMedia("(pointer:coarse)").addEventListener?.("change",Qs);aa.addEventListener("webglcontextlost",i=>{i.preventDefault(),ra("الجهاز وقّف الرسم، نفتحها من جديد…"),setTimeout(()=>location.reload(),900)});for(let i of["gesturestart","dblclick","selectstart","dragstart"])document.addEventListener(i,t=>{t.target.matches?.("input")||t.preventDefault()});j1().catch(i=>{console.error(i);let t=ct("load");t.querySelector("p").textContent="ما اكتمل التحميل. تأكد من النت وافتحها مرة ثانية.";let e=ge("button","b main","حاول مرة ثانية");e.onclick=()=>location.reload(),t.append(e)});Kp&&(window.T={get S(){return Vt},get my(){return ft},get you(){return $e},get host(){return Zt},get link(){return Ks},get down(){return ze},get ghost(){return le},get hp(){return wi},get paused(){return Je},arm:lt,view:at,birds:_e,I:kt,gl:Ye,scene:Mi,cam:Yt,phys:Fn,fx:()=>Fe,frame:Ju,recv:ef,snaps:Yn,demo:()=>Ti,soundOk:Np,count:()=>vs,hd:(i,t)=>{ta=i,Qs(),xm=t,t&&(_m=0,Ju(1e-4),Ye.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4)))},sh:i=>{Jl=i}});
