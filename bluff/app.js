var qf=0,th=1,Xf=2;var du=1,hc=2,qn=3,_i=0,Ke=1,Yn=2,xi=0,gs=1,Mi=2,eh=3,nh=4,Yf=5,Oi=100,Zf=101,$f=102,Jf=103,Kf=104,Qf=200,jf=201,td=202,ed=203,$o=204,Jo=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,Ko=0,Qo=1,jo=2,_s=3,tl=4,el=5,nl=6,il=7,pu=0,ud=1,fd=2,yi=0,dd=1,pd=2,md=3,gd=4,vd=5,uc=6,xd=7,ih="attached",yd="detached",mu=300,Ms=301,bs=302,sl=303,rl=304,za=306,Qn=1e3,zi=1001,al=1002,an=1003,_d=1004;var Dr=1005;var hn=1006,mo=1007;var Zn=1008;var jn=1009,gu=1010,vu=1011,er=1012,fc=1013,ki=1014,bn=1015,ur=1016,dc=1017,pc=1018,ws=1020,xu=35902,yu=1021,_u=1022,un=1023,Mu=1024,bu=1025,vs=1026,Ss=1027,fr=1028,mc=1029,wu=1030,gc=1031;var vc=1033,la=33776,ca=33777,ha=33778,ua=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37808,ml=37809,gl=37810,vl=37811,xl=37812,yl=37813,_l=37814,Ml=37815,bl=37816,wl=37817,Sl=37818,Tl=37819,Al=37820,El=37821,fa=36492,Cl=36494,Rl=36495,Su=36283,Il=36284,Pl=36285,Ll=36286;var da=2300,Dl=2301,go=2302,sh=2400,rh=2401,ah=2402;var Md=3200,bd=3201;var Tu=0,wd=1,gi="",Re="srgb",Is="srgb-linear",ka="linear",he="srgb";var Ji=7680;var oh=519,Sd=512,Td=513,Ad=514,Au=515,Ed=516,Cd=517,Rd=518,Id=519,Ul=35044;var lh="300 es",$n=2e3,pa=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vo=Math.PI/180,ma=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function Pd(i,t){return(i%t+t)%t}function xo(i,t,e){return(1-e)*i+e*t}function Ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],w=s[4],b=s[7],P=s[2],A=s[5],I=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*m+o*w+l*A,r[6]=a*p+o*b+l*I,r[1]=c*v+h*_+u*P,r[4]=c*m+h*w+u*A,r[7]=c*p+h*b+u*I,r[2]=f*v+d*_+g*P,r[5]=f*m+d*w+g*A,r[8]=f*p+d*b+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yo=new Gt;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=ga("canvas");return i.style.display="block",i}var ch={};function Qs(i){i in ch||(ch[i]=!0,console.warn(i))}function Dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ud(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hh=[.64,.33,.3,.6,.15,.06],uh=[.2126,.7152,.0722],fh=[.3127,.329],dh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Is]:{primaries:hh,whitePoint:fh,transfer:ka,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:uh,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:hh,whitePoint:fh,transfer:he,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:uh,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});var Ki,Nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=ga("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,va=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_o(s[a].image)):r.push(_o(s[a]))}else r=_o(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Od=0,Fe=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=hn,a=Zn,o=un,l=jn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Jn(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=mu;Fe.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,P=(p+1)/2,A=(h+f)/4,I=(u+v)/4,T=(g+m)/4;return w>b&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=I/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new va(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xa=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,_=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let P=Math.sqrt(w),A=Math.atan2(P,p*_);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let b=o*_;if(l=l*m+f*b,c=c*m+d*b,h=h*m+g*b,u=u*m+v*b,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mo=new z,mh=new Ot,Dn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Nr.subVectors(this.max,Gs),Qi.subVectors(t.a,Gs),ji.subVectors(t.b,Gs),ts.subVectors(t.c,Gs),hi.subVectors(ji,Qi),ui.subVectors(ts,ji),Ii.subVectors(Qi,ts);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ii.z,Ii.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ii.z,0,-Ii.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ii.y,Ii.x,0];return!bo(e,Qi,ji,ts,Nr)||(e=[1,0,0,0,1,0,0,0,1],!bo(e,Qi,ji,ts,Nr))?!1:(Fr.crossVectors(hi,ui),e=[Fr.x,Fr.y,Fr.z],bo(e,Qi,ji,ts,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new z,new z,new z,new z,new z,new z,new z,new z],yn=new z,Ur=new Dn,Qi=new z,ji=new z,ts=new z,hi=new z,ui=new z,Ii=new z,Gs=new z,Nr=new z,Fr=new z,Pi=new z;function bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bd=new Dn,Ws=new z,wo=new z,Un=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(wo)),this.expandByPoint(Ws.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new z,So=new z,Or=new z,fi=new z,To=new z,Br=new z,Ao=new z,nr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Or),o=fi.dot(this.direction),l=-fi.dot(Or),c=fi.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(So).addScaledVector(Or,f),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){To.subVectors(e,t),Br.subVectors(n,t),Ao.crossVectors(To,Br);let a=this.direction.dot(Ao),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,t);let l=o*this.direction.dot(Br.crossVectors(fi,Br));if(l<0)return null;let c=o*this.direction.dot(To.cross(fi));if(c<0||l+c>a)return null;let h=-o*fi.dot(Ao);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),di.crossVectors(n,sn),di.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),di.crossVectors(n,sn)),di.normalize(),zr.crossVectors(sn,di),s[0]=di.x,s[4]=zr.x,s[8]=sn.x,s[1]=di.y,s[5]=zr.y,s[9]=sn.y,s[2]=di.z,s[6]=zr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],w=n[7],b=n[11],P=n[15],A=s[0],I=s[4],T=s[8],x=s[12],y=s[1],C=s[5],B=s[9],L=s[13],D=s[2],Z=s[6],G=s[10],tt=s[14],V=s[3],j=s[7],ot=s[11],ft=s[15];return r[0]=a*A+o*y+l*D+c*V,r[4]=a*I+o*C+l*Z+c*j,r[8]=a*T+o*B+l*G+c*ot,r[12]=a*x+o*L+l*tt+c*ft,r[1]=h*A+u*y+f*D+d*V,r[5]=h*I+u*C+f*Z+d*j,r[9]=h*T+u*B+f*G+d*ot,r[13]=h*x+u*L+f*tt+d*ft,r[2]=g*A+v*y+m*D+p*V,r[6]=g*I+v*C+m*Z+p*j,r[10]=g*T+v*B+m*G+p*ot,r[14]=g*x+v*L+m*tt+p*ft,r[3]=_*A+w*y+b*D+P*V,r[7]=_*I+w*C+b*Z+P*j,r[11]=_*T+w*B+b*G+P*ot,r[15]=_*x+w*L+b*tt+P*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,w=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,b=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,A=e*_+n*w+s*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=_*I,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*I,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*I,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*I,t[4]=w*I,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*I,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*I,t[8]=b*I,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*I,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*I,t[12]=P*I,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*I,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,w=l*h,b=l*u,P=n.x,A=n.y,I=n.z;return s[0]=(1-(v+p))*P,s[1]=(d+b)*P,s[2]=(g-w)*P,s[3]=0,s[4]=(d-b)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+w)*I,s[9]=(m-_)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let c=1/r,h=1/a,u=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$n){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(o===$n)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pa)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,g,v;if(o===$n)g=(a+r)*u,v=-2*u;else if(o===pa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new z,_n=new Lt,zd=new z(0,0,0),kd=new z(1,1,1),di=new z,zr=new z,sn=new z,gh=new Lt,vh=new Ot,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vd=0,xh=new z,ns=new Ot,Hn=new Lt,kr=new z,qs=new z,Hd=new z,Gd=new Ot,yh=new z(1,0,0),_h=new z(0,1,0),Mh=new z(0,0,1),bh={type:"added"},Wd={type:"removed"},is={type:"childadded",child:null},Eo={type:"childremoved",child:null},Ce=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Qe,n=new Ot,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Gt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(qs,kr,this.up):Hn.lookAt(kr,qs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Hn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new z(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new z,Gn=new z,Co=new z,Wn=new z,ss=new z,rs=new z,wh=new z,Ro=new z,Io=new z,Po=new z,Lo=new ve,Do=new ve,Uo=new ve,vi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Gn.subVectors(n,e),Co.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Gn),l=Mn.dot(Co),c=Gn.dot(Gn),h=Gn.dot(Co),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lo.setScalar(0),Do.setScalar(0),Uo.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(Do,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Gn.subVectors(t,e),Mn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Mn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),Ro.subVectors(t,n);let l=ss.dot(Ro),c=rs.dot(Ro);if(l<=0&&c<=0)return e.copy(n);Io.subVectors(t,s);let h=ss.dot(Io),u=rs.dot(Io);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);Po.subVectors(t,r);let d=ss.dot(Po),g=rs.dot(Po);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(rs,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return wh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(wh,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Pd(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return te.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Je(Ge.r*255,0,255))*65536+Math.round(Je(Ge.g*255,0,255))*256+Math.round(Je(Ge.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Re){te.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Vr);let n=xo(pi.h,Vr.h,e),s=xo(pi.s,Vr.s,e),r=xo(pi.l,Vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new kt;kt.NAMES=Cu;var qd=0,ti=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Jn(),this.name="",this.blending=gs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Jo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Jo&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new z,Hr=new qt,$t=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}};var _a=class extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ma=class extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xd=0,cn=new Lt,Fo=new Ce,as=new z,rn=new Dn,Xs=new Dn,Ue=new z,be=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?Ma:_a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(rn.min,Xs.min),rn.expandByPoint(Ue),Ue.addVectors(rn.max,Xs.max),rn.expandByPoint(Ue)):(rn.expandByPoint(Xs.min),rn.expandByPoint(Xs.max))}rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),Ue.add(as)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new z,l[T]=new z;let c=new z,h=new z,u=new z,f=new qt,d=new qt,g=new qt,v=new z,m=new z;function p(T,x,y){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[T].add(v),o[x].add(v),o[y].add(v),l[T].add(m),l[x].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,x=_.length;T<x;++T){let y=_[T],C=y.start,B=y.count;for(let L=C,D=C+B;L<D;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new z,b=new z,P=new z,A=new z;function I(T){P.fromBufferAttribute(s,T),A.copy(P);let x=o[T];w.copy(x),w.sub(P.multiplyScalar(P.dot(x))).normalize(),b.crossVectors(A,x);let C=b.dot(l[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,C)}for(let T=0,x=_.length;T<x;++T){let y=_[T],C=y.start,B=y.count;for(let L=C,D=C+B;L<D;L+=3)I(t.getX(L+0)),I(t.getX(L+1)),I(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new $t(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new Lt,Li=new nr,Gr=new Un,Th=new z,Wr=new z,qr=new z,Xr=new z,Oo=new z,Yr=new z,Ah=new z,Zr=new z,oe=class extends Ce{constructor(t=new be,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oo.fromBufferAttribute(u,t),a?Yr.addScaledVector(Oo,h):Yr.addScaledVector(Oo.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Gr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Gr,Th)===null||Li.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,P=w;b<P;b+=3){let A=o.getX(b),I=o.getX(b+1),T=o.getX(b+2);s=$r(this,p,t,n,c,h,u,A,I,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=$r(this,a,t,n,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,P=w;b<P;b+=3){let A=b,I=b+1,T=b+2;s=$r(this,p,t,n,c,h,u,A,I,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,w=m+1,b=m+2;s=$r(this,a,t,n,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yd(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:i}}function $r(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Wr),i.getVertexPosition(l,qr),i.getVertexPosition(c,Xr);let h=Yd(i,t,e,n,Wr,qr,Xr,Ah);if(h){let u=new z;vi.getBarycoord(Ah,Wr,qr,Xr,u),s&&(h.uv=vi.getInterpolatedAttribute(s,o,l,c,u,new qt)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,u,new qt)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};vi.getNormal(Wr,qr,Xr,f.normal),h.face=f,h.barycoord=u}return h}var Vi=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(v,m,p,_,w,b,P,A,I,T,x){let y=b/I,C=P/T,B=b/2,L=P/2,D=A/2,Z=I+1,G=T+1,tt=0,V=0,j=new z;for(let ot=0;ot<G;ot++){let ft=ot*C-L;for(let Rt=0;Rt<Z;Rt++){let Bt=Rt*y-B;j[v]=Bt*_,j[m]=ft*w,j[p]=D,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(Rt/I),u.push(1-ot/T),tt+=1}}for(let ot=0;ot<T;ot++)for(let ft=0;ft<I;ft++){let Rt=f+ft+Z*ot,Bt=f+ft+Z*(ot+1),J=f+(ft+1)+Z*(ot+1),at=f+(ft+1)+Z*ot;l.push(Rt,Bt,at),l.push(Bt,J,at),V+=6}o.addGroup(d,V,x),d+=V,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Zd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var $d={clone:Ts,merge:Ye},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ba=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new z,Eh=new qt,Ch=new qt,Ne=class extends ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Ch),e.subVectors(Ch,Eh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,ls=1,Bl=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(os,ls,t,e);s.layers=this.layers,this.add(s);let r=new Ne(os,ls,t,e);r.layers=this.layers,this.add(r);let a=new Ne(os,ls,t,e);a.layers=this.layers,this.add(a);let o=new Ne(os,ls,t,e);o.layers=this.layers,this.add(o);let l=new Ne(os,ls,t,e);l.layers=this.layers,this.add(l);let c=new Ne(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wa=class extends Fe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zl=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:xi});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=hn),new Bl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bo=new z,Qd=new z,jd=new Gt,Xn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bo.subVectors(n,e).cross(Qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jd.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Un,Jr=new z,ir=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],w=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,m-d,b-p).normalize(),n[1].setComponents(l+r,f+c,m+d,b+p).normalize(),n[2].setComponents(l+a,f+h,m+g,b+_).normalize(),n[3].setComponents(l-a,f-h,m-g,b-_).normalize(),n[4].setComponents(l-o,f-u,m-v,b-w).normalize(),e===$n)n[5].setComponents(l+o,f+u,m+v,b+w).normalize();else if(e===pa)n[5].setComponents(o,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Iu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Oe=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*f-a;for(let w=0;w<c;w++){let b=w*u-r;g.push(b,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let w=_+c*p,b=_+c*(p+1),P=_+1+c*(p+1),A=_+1+c*p;d.push(w,b,A),d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
}`,A0=`#define TOON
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
}`,E0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:ep,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:fp,bsdfs:dp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:yp,color_fragment:_p,color_pars_fragment:Mp,color_pars_vertex:bp,color_vertex:wp,common:Sp,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Ep,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Ip,colorspace_fragment:Pp,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Up,envmap_pars_fragment:Np,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:Op,fog_vertex:Bp,fog_pars_vertex:zp,fog_fragment:kp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:qp,lights_pars_begin:Xp,lights_toon_fragment:Zp,lights_toon_pars_fragment:$p,lights_phong_fragment:Jp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Qp,lights_physical_pars_fragment:jp,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:fm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:vm,normal_fragment_begin:xm,normal_fragment_maps:ym,normal_pars_fragment:_m,normal_pars_vertex:Mm,normal_vertex:bm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Em,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:Im,project_vertex:Pm,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Om,shadowmap_vertex:Bm,shadowmask_pars_fragment:zm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:qm,tonemapping_fragment:Xm,tonemapping_pars_fragment:Ym,transmission_fragment:Zm,transmission_pars_fragment:$m,uv_pars_fragment:Jm,uv_pars_vertex:Km,uv_vertex:Qm,worldpos_vertex:jm,background_vert:t0,background_frag:e0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:r0,depth_vert:a0,depth_frag:o0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:f0,linedashed_frag:d0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:v0,meshmatcap_vert:x0,meshmatcap_frag:y0,meshnormal_vert:_0,meshnormal_frag:M0,meshphong_vert:b0,meshphong_frag:w0,meshphysical_vert:S0,meshphysical_frag:T0,meshtoon_vert:A0,meshtoon_frag:E0,points_vert:C0,points_frag:R0,shadow_vert:I0,shadow_frag:P0,sprite_vert:L0,sprite_frag:D0},ut={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ye([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ye([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ye([ut.points,ut.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ye([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ye([ut.common,ut.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ye([ut.sprite,ut.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ye([ut.common,ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ye([ut.lights,ut.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Pn.physical={uniforms:Ye([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Kr={r:0,b:0,g:0},Ui=new Qe,U0=new Lt;function N0(i,t,e,n,s,r,a){let o=new kt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?e:t).get(w)),w}function v(_){let w=!1,b=g(_);b===null?p(o,l):b&&b.isColor&&(p(b,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,w){let b=g(w);b&&(b.isCubeTexture||b.mapping===za)?(h===void 0&&(h=new oe(new Vi(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Ts(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(w.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(Ui)),h.material.toneMapped=te.getTransfer(b.colorSpace)!==he,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new oe(new Oe(2,2),new fn({name:"BackgroundMaterial",uniforms:Ts(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=te.getTransfer(b.colorSpace)!==he,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,w){_.getRGB(Kr,Ru(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function F0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,C,B,L,D){let Z=!1,G=u(L,B,C);r!==G&&(r=G,c(r.object)),Z=d(y,L,B,D),Z&&g(y,L,B,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(y,C,B,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,B){let L=B.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let Z=D[C.id];Z===void 0&&(Z={},D[C.id]=Z);let G=Z[L];return G===void 0&&(G=f(l()),Z[L]=G),G}function f(y){let C=[],B=[],L=[];for(let D=0;D<e;D++)C[D]=0,B[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:L,object:y,attributes:{},index:null}}function d(y,C,B,L){let D=r.attributes,Z=C.attributes,G=0,tt=B.getAttributes();for(let V in tt)if(tt[V].location>=0){let ot=D[V],ft=Z[V];if(ft===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(y,C,B,L){let D={},Z=C.attributes,G=0,tt=B.getAttributes();for(let V in tt)if(tt[V].location>=0){let ot=Z[V];ot===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));let ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),D[V]=ft,G++}r.attributes=D,r.attributesNum=G,r.index=L}function v(){let y=r.newAttributes;for(let C=0,B=y.length;C<B;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let B=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;B[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),D[y]!==C&&(i.vertexAttribDivisor(y,C),D[y]=C)}function _(){let y=r.newAttributes,C=r.enabledAttributes;for(let B=0,L=C.length;B<L;B++)C[B]!==y[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function w(y,C,B,L,D,Z,G){G===!0?i.vertexAttribIPointer(y,C,B,D,Z):i.vertexAttribPointer(y,C,B,L,D,Z)}function b(y,C,B,L){v();let D=L.attributes,Z=B.getAttributes(),G=C.defaultAttributeValues;for(let tt in Z){let V=Z[tt];if(V.location>=0){let j=D[tt];if(j===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let ot=j.normalized,ft=j.itemSize,Rt=t.get(j);if(Rt===void 0)continue;let Bt=Rt.buffer,J=Rt.type,at=Rt.bytesPerElement,q=J===i.INT||J===i.UNSIGNED_INT||j.gpuType===fc;if(j.isInterleavedBufferAttribute){let H=j.data,it=H.stride,ht=j.offset;if(H.isInstancedInterleavedBuffer){for(let K=0;K<V.locationSize;K++)p(V.location+K,H.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let K=0;K<V.locationSize;K++)w(V.location+K,ft/V.locationSize,J,ot,it*at,(ht+ft/V.locationSize*K)*at,q)}else{if(j.isInstancedBufferAttribute){for(let H=0;H<V.locationSize;H++)p(V.location+H,j.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let H=0;H<V.locationSize;H++)m(V.location+H);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let H=0;H<V.locationSize;H++)w(V.location+H,ft/V.locationSize,J,ot,ft*at,ft/V.locationSize*H*at,q)}}else if(G!==void 0){let ot=G[tt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(V.location,ot);break;case 3:i.vertexAttrib3fv(V.location,ot);break;case 4:i.vertexAttrib4fv(V.location,ot);break;default:i.vertexAttrib1fv(V.location,ot)}}}}_()}function P(){T();for(let y in n){let C=n[y];for(let B in C){let L=C[B];for(let D in L)h(L[D].object),delete L[D];delete C[B]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let B in C){let L=C[B];for(let D in L)h(L[D].object),delete L[D];delete C[B]}delete n[y.id]}function I(y){for(let C in n){let B=n[C];if(B[y.id]===void 0)continue;let L=B[y.id];for(let D in L)h(L[D].object),delete L[D];delete B[y.id]}}function T(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function O0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function B0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let T=I===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==jn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==bn&&!T)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function z0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,w=_*4,b=p.clippingState||null;l.value=b,b=h(g,f,w,d);for(let P=0;P!==w;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=d;w!==v;++w,b+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function k0(i){let t=new WeakMap;function e(a,o){return o===sl?a.mapping=Ms:o===rl&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===sl||o===rl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Sa=class extends ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,Rh=[.125,.215,.35,.446,.526,.582],Bi=20,zo=new Sa,Ih=new kt,ko=null,Vo=0,Ho=0,Go=!1,Fi=(1+Math.sqrt(5))/2,cs=1/Fi,Ph=[new z(-Fi,cs,0),new z(Fi,cs,0),new z(-cs,0,Fi),new z(cs,0,Fi),new z(0,Fi,-cs),new z(0,Fi,cs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],As=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Vo,Ho),this._renderer.xr.enabled=Go,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:ur,format:un,colorSpace:Is,depthBuffer:!1},s=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V0(r)),this._blurMaterial=H0(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,zo)}_sceneToCubeUV(t,e,n,s){let o=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ih),h.toneMapping=yi,h.autoClear=!1;let d=new on({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new oe(new Vi,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Ih),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;Qr(s,_*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ph[(s-r-1)%Ph.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new oe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let p=[],_=0;for(let I=0;I<Bi;++I){let T=I/v,x=Math.exp(-T*T/2);p.push(x),I===0?_+=x:I<m&&(_+=2*x)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let b=this._sizeLods[s],P=3*b*(s>w-ms?s-w+ms:0),A=4*(this._cubeSize-b);Qr(e,P,A,3*b,2*b),l.setRenderTarget(e),l.render(u,zo)}};function V0(i){let t=[],e=[],n=[],s=i,r=i-ms+1+Rh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ms?l=Rh[a-i+ms-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),w=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let A=0;A<d;A++){let I=A%3*2/3-1,T=A>2?0:-1,x=[I,T,0,I+2/3,T,0,I+2/3,T+1,0,I,T,0,I+2/3,T+1,0,I,T+1,0];_.set(x,v*g*A),w.set(f,m*g*A);let y=[A,A,A,A,A,A];b.set(y,p*g*A)}let P=new be;P.setAttribute("position",new $t(_,v)),P.setAttribute("uv",new $t(w,m)),P.setAttribute("faceIndex",new $t(b,p)),t.push(P),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(i,t,e){let n=new wn(i,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function H0(i,t,e){let n=new Float32Array(Bi),s=new z(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Dh(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Uh(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function G0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===sl||l===rl,h=l===Ms||l===bs;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new As(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new As(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function W0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q0(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let w=0,b=_.length;w<b;w+=3){let P=_[w+0],A=_[w+1],I=_[w+2];f.push(P,A,A,I,I,P)}}else if(g!==void 0){let _=g.array;v=g.version;for(let w=0,b=_.length/3-1;w<b;w+=3){let P=w+0,A=w+1,I=w+2;f.push(P,A,A,I,I,P)}}else return;let m=new(Eu(f)?Ma:_a)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function X0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Y0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Z0(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let x=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let b=o.attributes.position.count*w,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*P*4*u),I=new xa(A,b,P,u);I.type=bn,I.needsUpdate=!0;let T=w*4;for(let y=0;y<u;y++){let C=m[y],B=p[y],L=_[y],D=b*P*4*y;for(let Z=0;Z<C.count;Z++){let G=Z*T;d===!0&&(s.fromBufferAttribute(C,Z),A[D+G+0]=s.x,A[D+G+1]=s.y,A[D+G+2]=s.z,A[D+G+3]=0),g===!0&&(s.fromBufferAttribute(B,Z),A[D+G+4]=s.x,A[D+G+5]=s.y,A[D+G+6]=s.z,A[D+G+7]=0),v===!0&&(s.fromBufferAttribute(L,Z),A[D+G+8]=s.x,A[D+G+9]=s.y,A[D+G+10]=s.z,A[D+G+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new qt(b,P)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ta=class extends Fe{constructor(t,e,n,s,r,a,o,l,c,h=vs){if(h!==vs&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=ki),n===void 0&&h===Ss&&(n=ws),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pu=new Fe,Nh=new Ta(1,1),Lu=new xa,Du=new Ol,Uu=new wa,Fh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),kh=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Pe(e,n)}}function eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Pe(e,n)}}function ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),Pe(e,n)}}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=Au,r=Nh):r=Pu,e.setTexture2D(t||r,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Du,s)}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uu,s)}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lu,s)}function mg(i){switch(i){case 5126:return J0;case 35664:return K0;case 35665:return Q0;case 35666:return j0;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function xg(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function yg(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function _g(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mg(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wg(i,t){i.uniform1iv(this.addr,t)}function Sg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function Ag(i,t){i.uniform4iv(this.addr,t)}function Eg(i,t){i.uniform1uiv(this.addr,t)}function Cg(i,t){i.uniform2uiv(this.addr,t)}function Rg(i,t){i.uniform3uiv(this.addr,t)}function Ig(i,t){i.uniform4uiv(this.addr,t)}function Pg(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pu,r[a])}function Lg(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Du,r[a])}function Dg(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Uu,r[a])}function Ug(i,t,e){let n=this.cache,s=t.length,r=Va(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lu,r[a])}function Ng(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return xg;case 35666:return yg;case 35674:return _g;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return wg;case 35667:case 35671:return Sg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Eg;case 36294:return Cg;case 36295:return Rg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}},Vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ng(e.type)}},Hl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function Vh(i,t){i.seq.push(t),i.map[t.id]=t}function Fg(i,t,e){let n=i.name,s=n.length;for(Wo.lastIndex=0;;){let r=Wo.exec(n),a=Wo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vh(e,c===void 0?new kl(o,i,t):new Vl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Hl(o),Vh(e,u)),e=u}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Fg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Og=37297,Bg=0;function zg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gh=new Gt;function kg(i){te._getMatrix(Gh,te.workingColorSpace,i);let t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zg(i.getShaderSource(t),a)}else return s}function Vg(i,t){let e=kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hg(i,t){let e;switch(t){case dd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case gd:e="ACESFilmic";break;case uc:e="AgX";break;case xd:e="Neutral";break;case vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jr=new z;function Gg(){te.getLuminanceCoefficients(jr);let i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function js(i){return i!==""}function qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(i){return i.replace(Yg,$g)}var Zg=new Map;function $g(i,t){let e=Ft[t];if(e===void 0){let n=Zg.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Jg,Kg)}function Kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Qg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function ev(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function nv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qg(e),c=jg(e),h=tv(e),u=ev(e),f=nv(e),d=Wg(e),g=qg(r),v=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Ft.tonemapping_pars_fragment:"",e.toneMapping!==yi?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=Gl(a),a=qh(a,e),a=Xh(a,e),o=Gl(o),o=qh(o,e),o=Xh(o,e),a=Yh(a),o=Yh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=_+m+a,b=_+p+o,P=Hh(s,s.VERTEX_SHADER,w),A=Hh(s,s.FRAGMENT_SHADER,b);s.attachShader(v,P),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(P).trim(),D=s.getShaderInfoLog(A).trim(),Z=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,A);else{let tt=Wh(s,P,"vertex"),V=Wh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+tt+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(L===""||D==="")&&(G=!1);G&&(C.diagnostics={runnable:Z,programLog:B,vertexShader:{log:L,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(P),s.deleteShader(A),T=new ys(s,v),x=Xg(s,v)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let x;this.getAttributes=function(){return x===void 0&&I(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Og)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var sv=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ql(t),e.set(t,n)),n}},ql=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i,t,e,n,s,r,a){let o=new ya,l=new Wl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,C,B,L){let D=B.fog,Z=L.geometry,G=x.isMeshStandardMaterial?B.environment:null,tt=(x.isMeshStandardMaterial?e:t).get(x.envMap||G),V=tt&&tt.mapping===za?tt.image.height:null,j=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=ot!==void 0?ot.length:0,Rt=0;Z.morphAttributes.position!==void 0&&(Rt=1),Z.morphAttributes.normal!==void 0&&(Rt=2),Z.morphAttributes.color!==void 0&&(Rt=3);let Bt,J,at,q;if(j){let le=Pn[j];Bt=le.vertexShader,J=le.fragmentShader}else Bt=x.vertexShader,J=x.fragmentShader,l.update(x),at=l.getVertexShaderID(x),q=l.getFragmentShaderID(x);let H=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),ht=L.isInstancedMesh===!0,K=L.isBatchedMesh===!0,vt=!!x.map,wt=!!x.matcap,Yt=!!tt,U=!!x.aoMap,ye=!!x.lightMap,Zt=!!x.bumpMap,Jt=!!x.normalMap,Pt=!!x.displacementMap,pe=!!x.emissiveMap,It=!!x.metalnessMap,R=!!x.roughnessMap,M=x.anisotropy>0,W=x.clearcoat>0,et=x.dispersion>0,rt=x.iridescence>0,Q=x.sheen>0,Et=x.transmission>0,pt=M&&!!x.anisotropyMap,_t=W&&!!x.clearcoatMap,jt=W&&!!x.clearcoatNormalMap,lt=W&&!!x.clearcoatRoughnessMap,Mt=rt&&!!x.iridescenceMap,Dt=rt&&!!x.iridescenceThicknessMap,Nt=Q&&!!x.sheenColorMap,bt=Q&&!!x.sheenRoughnessMap,Kt=!!x.specularMap,Wt=!!x.specularColorMap,fe=!!x.specularIntensityMap,N=Et&&!!x.transmissionMap,dt=Et&&!!x.thicknessMap,$=!!x.gradientMap,nt=!!x.alphaMap,xt=x.alphaTest>0,mt=!!x.alphaHash,Vt=!!x.extensions,Te=yi;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Te=i.toneMapping);let Ve={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:J,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:K,batchingColor:K&&L._colorsTexture!==null,instancing:ht,instancingColor:ht&&L.instanceColor!==null,instancingMorph:ht&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Is,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:wt,envMap:Yt,envMapMode:Yt&&tt.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:ye,bumpMap:Zt,normalMap:Jt,displacementMap:f&&Pt,emissiveMap:pe,normalMapObjectSpace:Jt&&x.normalMapType===wd,normalMapTangentSpace:Jt&&x.normalMapType===Tu,metalnessMap:It,roughnessMap:R,anisotropy:M,anisotropyMap:pt,clearcoat:W,clearcoatMap:_t,clearcoatNormalMap:jt,clearcoatRoughnessMap:lt,dispersion:et,iridescence:rt,iridescenceMap:Mt,iridescenceThicknessMap:Dt,sheen:Q,sheenColorMap:Nt,sheenRoughnessMap:bt,specularMap:Kt,specularColorMap:Wt,specularIntensityMap:fe,transmission:Et,transmissionMap:N,thicknessMap:dt,gradientMap:$,opaque:x.transparent===!1&&x.blending===gs&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:xt,alphaHash:mt,combine:x.combine,mapUv:vt&&v(x.map.channel),aoMapUv:U&&v(x.aoMap.channel),lightMapUv:ye&&v(x.lightMap.channel),bumpMapUv:Zt&&v(x.bumpMap.channel),normalMapUv:Jt&&v(x.normalMap.channel),displacementMapUv:Pt&&v(x.displacementMap.channel),emissiveMapUv:pe&&v(x.emissiveMap.channel),metalnessMapUv:It&&v(x.metalnessMap.channel),roughnessMapUv:R&&v(x.roughnessMap.channel),anisotropyMapUv:pt&&v(x.anisotropyMap.channel),clearcoatMapUv:_t&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(x.sheenRoughnessMap.channel),specularMapUv:Kt&&v(x.specularMap.channel),specularColorMapUv:Wt&&v(x.specularColorMap.channel),specularIntensityMapUv:fe&&v(x.specularIntensityMap.channel),transmissionMapUv:N&&v(x.transmissionMap.channel),thicknessMapUv:dt&&v(x.thicknessMap.channel),alphaMapUv:nt&&v(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Jt||M),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Z.attributes.uv&&(vt||nt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:it,skinning:L.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:pe&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yn,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(_(y,x),w(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function _(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function w(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)}function b(x){let y=g[x.type],C;if(y){let B=Pn[y];C=$d.clone(B.uniforms)}else C=x.uniforms;return C}function P(x,y){let C;for(let B=0,L=h.length;B<L;B++){let D=h[B];if(D.cacheKey===y){C=D,++C.usedTimes;break}}return C===void 0&&(C=new iv(i,y,x,r),h.push(C)),C}function A(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function I(x){l.remove(x)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:T}}function av(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(f||$h),s.length>1&&s.sort(f||$h)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jh,i.set(n,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new kt};break;case"SpotLight":e={position:new z,direction:new z,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dv(i){let t=new cv,e=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Lt,a=new Lt;function o(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,w=0,b=0,P=0,A=0,I=0;c.sort(fv);for(let x=0,y=c.length;x<y;x++){let C=c[x],B=C.color,L=C.intensity,D=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*L,u+=B.g*L,f+=B.b*L;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],L);I++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,V=e.get(C);V.shadowIntensity=tt.intensity,V.shadowBias=tt.bias,V.shadowNormalBias=tt.normalBias,V.shadowRadius=tt.radius,V.shadowMapSize=tt.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=G,d++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(B).multiplyScalar(L),G.distance=D,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;let tt=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,tt.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=tt.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=tt.intensity,V.shadowBias=tt.bias,V.shadowNormalBias=tt.normalBias,V.shadowRadius=tt.radius,V.shadowMapSize=tt.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Z,b++}v++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(B).multiplyScalar(L),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let tt=C.shadow,V=e.get(C);V.shadowIntensity=tt.intensity,V.shadowBias=tt.bias,V.shadowNormalBias=tt.normalBias,V.shadowRadius=tt.radius,V.shadowMapSize=tt.mapSize,V.shadowCameraNear=tt.camera.near,V.shadowCameraFar=tt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(L),G.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==w||T.numSpotShadows!==b||T.numSpotMaps!==P||T.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=w,T.numSpotShadows=b,T.numSpotMaps=P,T.numLightProbes=I,n.version=uv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let w=c[p];if(w.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(w.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Kh(i){let t=new dv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function pv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kh(i),t.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xl=class extends ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`;function vv(i,t,e){let n=new ir,s=new qt,r=new qt,a=new ve,o=new Xl({depthPacking:bd}),l=new Yl,c={},h=e.maxTextureSize,u={[_i]:Ke,[Ke]:_i,[Yn]:Yn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(A,I,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let x=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(xi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=p!==qn&&this.type===qn,D=p===qn&&this.type!==qn;for(let Z=0,G=A.length;Z<G;Z++){let tt=A[Z],V=tt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();if(s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y)),V.map===null||L===!0||D===!0){let ft=this.type!==qn?{minFilter:an,magFilter:an}:{};V.map!==null&&V.map.dispose(),V.map=new wn(s.x,s.y,ft),V.map.texture.name=tt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ot=V.getViewportCount();for(let ft=0;ft<ot;ft++){let Rt=V.getViewport(ft);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),B.viewport(a),V.updateMatrices(tt,ft),n=V.getFrustum(),b(I,T,V.camera,tt,this.type)}V.isPointLightShadow!==!0&&this.type===qn&&_(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,y,C)};function _(A,I){let T=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,T,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,T,d,v,null)}function w(A,I,T,x){let y=null,C=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=T.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let B=y.uuid,L=I.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let Z=D[L];Z===void 0&&(Z=y.clone(),D[L]=Z,I.addEventListener("dispose",P)),y=Z}if(y.visible=I.visible,y.wireframe=I.wireframe,x===qn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=i.properties.get(y);B.light=T}return y}function b(A,I,T,x,y){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let L=t.update(A),D=A.material;if(Array.isArray(D)){let Z=L.groups;for(let G=0,tt=Z.length;G<tt;G++){let V=Z[G],j=D[V.materialIndex];if(j&&j.visible){let ot=w(A,j,x,y);A.onBeforeShadow(i,A,I,T,L,ot,V),i.renderBufferDirect(T,null,L,ot,A,V),A.onAfterShadow(i,A,I,T,L,ot,V)}}}else if(D.visible){let Z=w(A,D,x,y);A.onBeforeShadow(i,A,I,T,L,Z,null),i.renderBufferDirect(T,null,L,Z,A,null),A.onAfterShadow(i,A,I,T,L,Z,null)}}let B=A.children;for(let L=0,D=B.length;L<D;L++)b(B[L],I,T,x,y)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let x=c[T],y=A.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var xv={[Ko]:Qo,[jo]:nl,[tl]:il,[_s]:el,[Qo]:Ko,[nl]:jo,[il]:tl,[el]:_s};function yv(i,t){function e(){let N=!1,dt=new ve,$=null,nt=new ve(0,0,0,0);return{setMask:function(xt){$!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),$=xt)},setLocked:function(xt){N=xt},setClear:function(xt,mt,Vt,Te,Ve){Ve===!0&&(xt*=Te,mt*=Te,Vt*=Te),dt.set(xt,mt,Vt,Te),nt.equals(dt)===!1&&(i.clearColor(xt,mt,Vt,Te),nt.copy(dt))},reset:function(){N=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,$=null,nt=null,xt=null;return{setReversed:function(mt){if(dt!==mt){let Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Te=xt;xt=null,this.setClear(Te)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?H(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(mt){$!==mt&&!N&&(i.depthMask(mt),$=mt)},setFunc:function(mt){if(dt&&(mt=xv[mt]),nt!==mt){switch(mt){case Ko:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=mt}},setLocked:function(mt){N=mt},setClear:function(mt){xt!==mt&&(dt&&(mt=1-mt),i.clearDepth(mt),xt=mt)},reset:function(){N=!1,$=null,nt=null,xt=null,dt=!1}}}function s(){let N=!1,dt=null,$=null,nt=null,xt=null,mt=null,Vt=null,Te=null,Ve=null;return{setTest:function(le){N||(le?H(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(le){dt!==le&&!N&&(i.stencilMask(le),dt=le)},setFunc:function(le,vn,Bn){($!==le||nt!==vn||xt!==Bn)&&(i.stencilFunc(le,vn,Bn),$=le,nt=vn,xt=Bn)},setOp:function(le,vn,Bn){(mt!==le||Vt!==vn||Te!==Bn)&&(i.stencilOp(le,vn,Bn),mt=le,Vt=vn,Te=Bn)},setLocked:function(le){N=le},setClear:function(le){Ve!==le&&(i.clearStencil(le),Ve=le)},reset:function(){N=!1,dt=null,$=null,nt=null,xt=null,mt=null,Vt=null,Te=null,Ve=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,w=null,b=null,P=null,A=null,I=new kt(0,0,0),T=0,x=!1,y=null,C=null,B=null,L=null,D=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=tt>=1):V.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=tt>=2);let j=null,ot={},ft=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Bt=new ve().fromArray(ft),J=new ve().fromArray(Rt);function at(N,dt,$,nt){let xt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<$;Vt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(dt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return mt}let q={};q[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(_s),Zt(!1),Jt(th),H(i.CULL_FACE),U(xi);function H(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function it(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ht(N,dt){return u[N]!==dt?(i.bindFramebuffer(N,dt),u[N]=dt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function K(N,dt){let $=d,nt=!1;if(N){$=f.get(dt),$===void 0&&($=[],f.set(dt,$));let xt=N.textures;if($.length!==xt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Vt=xt.length;mt<Vt;mt++)$[mt]=i.COLOR_ATTACHMENT0+mt;$.length=xt.length,nt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,nt=!0);nt&&i.drawBuffers($)}function vt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let wt={[Oi]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};wt[Jf]=i.MIN,wt[Kf]=i.MAX;let Yt={[Qf]:i.ZERO,[jf]:i.ONE,[td]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Jo]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(N,dt,$,nt,xt,mt,Vt,Te,Ve,le){if(N===xi){v===!0&&(it(i.BLEND),v=!1);return}if(v===!1&&(H(i.BLEND),v=!0),N!==Yf){if(N!==m||le!==x){if((p!==Oi||b!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,b=Oi),le)switch(N){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,w=null,P=null,A=null,I.set(0,0,0),T=0,m=N,x=le}return}xt=xt||dt,mt=mt||$,Vt=Vt||nt,(dt!==p||xt!==b)&&(i.blendEquationSeparate(wt[dt],wt[xt]),p=dt,b=xt),($!==_||nt!==w||mt!==P||Vt!==A)&&(i.blendFuncSeparate(Yt[$],Yt[nt],Yt[mt],Yt[Vt]),_=$,w=nt,P=mt,A=Vt),(Te.equals(I)===!1||Ve!==T)&&(i.blendColor(Te.r,Te.g,Te.b,Ve),I.copy(Te),T=Ve),m=N,x=!1}function ye(N,dt){N.side===Yn?it(i.CULL_FACE):H(i.CULL_FACE);let $=N.side===Ke;dt&&($=!$),Zt($),N.blending===gs&&N.transparent===!1?U(xi):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let nt=N.stencilWrite;o.setTest(nt),nt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function Jt(N){N!==qf?(H(i.CULL_FACE),N!==C&&(N===th?i.cullFace(i.BACK):N===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),C=N}function Pt(N){N!==B&&(G&&i.lineWidth(N),B=N)}function pe(N,dt,$){N?(H(i.POLYGON_OFFSET_FILL),(L!==dt||D!==$)&&(i.polygonOffset(dt,$),L=dt,D=$)):it(i.POLYGON_OFFSET_FILL)}function It(N){N?H(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function R(N){N===void 0&&(N=i.TEXTURE0+Z-1),j!==N&&(i.activeTexture(N),j=N)}function M(N,dt,$){$===void 0&&(j===null?$=i.TEXTURE0+Z-1:$=j);let nt=ot[$];nt===void 0&&(nt={type:void 0,texture:void 0},ot[$]=nt),(nt.type!==N||nt.texture!==dt)&&(j!==$&&(i.activeTexture($),j=$),i.bindTexture(N,dt||q[N]),nt.type=N,nt.texture=dt)}function W(){let N=ot[j];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){Bt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Bt.copy(N))}function bt(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function Kt(N,dt){let $=c.get(dt);$===void 0&&($=new WeakMap,c.set(dt,$));let nt=$.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(dt,N.name),$.set(N,nt))}function Wt(N,dt){let nt=c.get(dt).get(N);l.get(dt)!==nt&&(i.uniformBlockBinding(dt,nt,N.__bindingPointIndex),l.set(dt,nt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ot={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,w=null,b=null,P=null,A=null,I=new kt(0,0,0),T=0,x=!1,y=null,C=null,B=null,L=null,D=null,Bt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:it,bindFramebuffer:ht,drawBuffers:K,useProgram:vt,setBlending:U,setMaterial:ye,setFlipSided:Zt,setCullFace:Jt,setLineWidth:Pt,setPolygonOffset:pe,setScissorTest:It,activeTexture:R,bindTexture:M,unbindTexture:W,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:Mt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:Wt,texStorage2D:jt,texStorage3D:lt,texSubImage2D:Q,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:Nt,viewport:bt,reset:fe}}function Qh(i,t,e,n){let s=_v(n);switch(e){case yu:return i*t;case Mu:return i*t;case bu:return i*t*2;case fr:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case wu:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fa:case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Su:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _v(i){switch(i){case jn:case gu:return{byteLength:1,components:1};case er:case vu:case ur:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case ki:case fc:case bn:return{byteLength:4,components:1};case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return d?new OffscreenCanvas(R,M):ga("canvas")}function v(R,M,W){let et=1,rt=It(R);if((rt.width>W||rt.height>W)&&(et=W/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(et*rt.width),Et=Math.floor(et*rt.height);u===void 0&&(u=g(Q,Et));let pt=M?g(Q,Et):u;return pt.width=Q,pt.height=Et,pt.getContext("2d").drawImage(R,0,0,Q,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Et+")."),pt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,M,W,et,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=M;if(M===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),M===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),M===i.RGBA){let Et=rt?ka:te.getTransfer(et);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=Et===he?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(R,M){let W;return R?M===null||M===ki||M===ws?W=i.DEPTH24_STENCIL8:M===bn?W=i.DEPTH32F_STENCIL8:M===er&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===ws?W=i.DEPTH_COMPONENT24:M===bn?W=i.DEPTH_COMPONENT32F:M===er&&(W=i.DEPTH_COMPONENT16),W}function P(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),T(M),M.isVideoTexture&&h.delete(M)}function I(R){let M=R.target;M.removeEventListener("dispose",I),y(M)}function T(R){let M=n.get(R);if(M.__webglInit===void 0)return;let W=R.source,et=f.get(W);if(et){let rt=et[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&x(R),Object.keys(et).length===0&&f.delete(W)}n.remove(R)}function x(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let W=R.source,et=f.get(W);delete et[M.__cacheKey],a.memory.textures--}function y(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let rt=0;rt<M.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)i.deleteFramebuffer(M.__webglFramebuffer[et]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=R.textures;for(let et=0,rt=W.length;et<rt;et++){let Q=n.get(W[et]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(W[et])}n.remove(R)}let C=0;function B(){C=0}function L(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function D(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Z(R,M){let W=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let et=R.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,R,M);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function G(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){J(W,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function tt(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){J(W,R,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function V(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){at(W,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let j={[Qn]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},ot={[an]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},ft={[Sd]:i.NEVER,[Id]:i.ALWAYS,[Td]:i.LESS,[Au]:i.LEQUAL,[Ad]:i.EQUAL,[Rd]:i.GEQUAL,[Ed]:i.GREATER,[Cd]:i.NOTEQUAL};function Rt(R,M){if(M.type===bn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===hn||M.magFilter===mo||M.magFilter===Dr||M.magFilter===Zn||M.minFilter===hn||M.minFilter===mo||M.minFilter===Dr||M.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,j[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,j[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,j[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ot[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===an||M.minFilter!==Dr&&M.minFilter!==Zn||M.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let et=M.source,rt=f.get(et);rt===void 0&&(rt={},f.set(et,rt));let Q=D(M);if(Q!==R.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[Q].usedTimes++;let Et=rt[R.__cacheKey];Et!==void 0&&(rt[R.__cacheKey].usedTimes--,Et.usedTimes===0&&x(M)),R.__cacheKey=Q,R.__webglTexture=rt[Q].texture}return W}function J(R,M,W){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let rt=Bt(R,M),Q=M.source;e.bindTexture(et,R.__webglTexture,i.TEXTURE0+W);let Et=n.get(Q);if(Q.version!==Et.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let pt=te.getPrimaries(te.workingColorSpace),_t=M.colorSpace===gi?null:te.getPrimaries(M.colorSpace),jt=M.colorSpace===gi||pt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let lt=v(M.image,!1,s.maxTextureSize);lt=pe(M,lt);let Mt=r.convert(M.format,M.colorSpace),Dt=r.convert(M.type),Nt=w(M.internalFormat,Mt,Dt,M.colorSpace,M.isVideoTexture);Rt(et,M);let bt,Kt=M.mipmaps,Wt=M.isVideoTexture!==!0,fe=Et.__version===void 0||rt===!0,N=Q.dataReady,dt=P(M,lt);if(M.isDepthTexture)Nt=b(M.format===Ss,M.type),fe&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,Mt,Dt,null));else if(M.isDataTexture)if(Kt.length>0){Wt&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,Kt[0].width,Kt[0].height);for(let $=0,nt=Kt.length;$<nt;$++)bt=Kt[$],Wt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Nt,bt.width,bt.height,0,Mt,Dt,bt.data);M.generateMipmaps=!1}else Wt?(fe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,lt.width,lt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Mt,Dt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,lt.width,lt.height,0,Mt,Dt,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Wt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,Kt[0].width,Kt[0].height,lt.depth);for(let $=0,nt=Kt.length;$<nt;$++)if(bt=Kt[$],M.format!==un)if(Mt!==null)if(Wt){if(N)if(M.layerUpdates.size>0){let xt=Qh(bt.width,bt.height,M.format,M.type);for(let mt of M.layerUpdates){let Vt=bt.data.subarray(mt*xt/bt.data.BYTES_PER_ELEMENT,(mt+1)*xt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,mt,bt.width,bt.height,1,Mt,Vt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,lt.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Nt,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,lt.depth,Mt,Dt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Nt,bt.width,bt.height,lt.depth,0,Mt,Dt,bt.data)}else{Wt&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,Kt[0].width,Kt[0].height);for(let $=0,nt=Kt.length;$<nt;$++)bt=Kt[$],M.format!==un?Mt!==null?Wt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Nt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Nt,bt.width,bt.height,0,Mt,Dt,bt.data)}else if(M.isDataArrayTexture)if(Wt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,lt.width,lt.height,lt.depth),N)if(M.layerUpdates.size>0){let $=Qh(lt.width,lt.height,M.format,M.type);for(let nt of M.layerUpdates){let xt=lt.data.subarray(nt*$/lt.data.BYTES_PER_ELEMENT,(nt+1)*$/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,Mt,Dt,xt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Dt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,Mt,Dt,lt.data);else if(M.isData3DTexture)Wt?(fe&&e.texStorage3D(i.TEXTURE_3D,dt,Nt,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Dt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,Mt,Dt,lt.data);else if(M.isFramebufferTexture){if(fe)if(Wt)e.texStorage2D(i.TEXTURE_2D,dt,Nt,lt.width,lt.height);else{let $=lt.width,nt=lt.height;for(let xt=0;xt<dt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Nt,$,nt,0,Mt,Dt,null),$>>=1,nt>>=1}}else if(Kt.length>0){if(Wt&&fe){let $=It(Kt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Nt,$.width,$.height)}for(let $=0,nt=Kt.length;$<nt;$++)bt=Kt[$],Wt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt,Dt,bt):e.texImage2D(i.TEXTURE_2D,$,Nt,Mt,Dt,bt);M.generateMipmaps=!1}else if(Wt){if(fe){let $=It(lt);e.texStorage2D(i.TEXTURE_2D,dt,Nt,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Dt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Mt,Dt,lt);m(M)&&p(et),Et.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function at(R,M,W){if(M.image.length!==6)return;let et=Bt(R,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let Q=n.get(rt);if(rt.version!==Q.__version||et===!0){e.activeTexture(i.TEXTURE0+W);let Et=te.getPrimaries(te.workingColorSpace),pt=M.colorSpace===gi?null:te.getPrimaries(M.colorSpace),_t=M.colorSpace===gi||Et===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let jt=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let nt=0;nt<6;nt++)!jt&&!lt?Mt[nt]=v(M.image[nt],!0,s.maxCubemapSize):Mt[nt]=lt?M.image[nt].image:M.image[nt],Mt[nt]=pe(M,Mt[nt]);let Dt=Mt[0],Nt=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),Kt=w(M.internalFormat,Nt,bt,M.colorSpace),Wt=M.isVideoTexture!==!0,fe=Q.__version===void 0||et===!0,N=rt.dataReady,dt=P(M,Dt);Rt(i.TEXTURE_CUBE_MAP,M);let $;if(jt){Wt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Kt,Dt.width,Dt.height);for(let nt=0;nt<6;nt++){$=Mt[nt].mipmaps;for(let xt=0;xt<$.length;xt++){let mt=$[xt];M.format!==un?Nt!==null?Wt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,Kt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,mt.width,mt.height,Nt,bt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,Kt,mt.width,mt.height,0,Nt,bt,mt.data)}}}else{if($=M.mipmaps,Wt&&fe){$.length>0&&dt++;let nt=It(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Kt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt[nt].width,Mt[nt].height,Nt,bt,Mt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,Mt[nt].width,Mt[nt].height,0,Nt,bt,Mt[nt].data);for(let xt=0;xt<$.length;xt++){let Vt=$[xt].image[nt].image;Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,Vt.width,Vt.height,Nt,bt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,Kt,Vt.width,Vt.height,0,Nt,bt,Vt.data)}}else{Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt,bt,Mt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,Nt,bt,Mt[nt]);for(let xt=0;xt<$.length;xt++){let mt=$[xt];Wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,Nt,bt,mt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,Kt,Nt,bt,mt.image[nt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Q.__version=rt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function q(R,M,W,et,rt,Q){let Et=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),_t=w(W.internalFormat,Et,pt,W.colorSpace),jt=n.get(M),lt=n.get(W);if(lt.__renderTarget=M,!jt.__hasExternalTextures){let Mt=Math.max(1,M.width>>Q),Dt=Math.max(1,M.height>>Q);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,_t,Mt,Dt,M.depth,0,Et,pt,null):e.texImage2D(rt,Q,_t,Mt,Dt,0,Et,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Jt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,lt.__webglTexture,0,Zt(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,lt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(R,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let et=M.depthTexture,rt=et&&et.isDepthTexture?et.type:null,Q=b(M.stencilBuffer,rt),Et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Zt(M);Jt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Q,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let et=M.textures;for(let rt=0;rt<et.length;rt++){let Q=et[rt],Et=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),_t=w(Q.internalFormat,Et,pt,Q.colorSpace),jt=Zt(M);W&&Jt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,_t,M.width,M.height):Jt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,_t,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_t,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(M.depthTexture);et.__renderTarget=M,(!et.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let rt=et.__webglTexture,Q=Zt(M);if(M.depthTexture.format===vs)Jt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===Ss)Jt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ht(R){let M=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=et}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");it(M.__webglFramebuffer,R)}else if(W){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=i.createRenderbuffer(),H(M.__webglDepthbuffer[et],R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),H(M.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(R,M,W){let et=n.get(R);M!==void 0&&q(et.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ht(R)}function vt(R){let M=R.texture,W=n.get(R),et=n.get(M);R.addEventListener("dispose",I);let rt=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Et=rt.length>1;if(Et||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,a.memory.textures++),Q){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let _t=0;_t<M.mipmaps.length;_t++)W.__webglFramebuffer[pt][_t]=i.createFramebuffer()}else W.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)W.__webglFramebuffer[pt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Et)for(let pt=0,_t=rt.length;pt<_t;pt++){let jt=n.get(rt[pt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Jt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let _t=rt[pt];W.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);let jt=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),Mt=w(_t.internalFormat,jt,lt,_t.colorSpace,R.isXRRenderTarget===!0),Dt=Zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),H(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,M);for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)q(W.__webglFramebuffer[pt][_t],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else q(W.__webglFramebuffer[pt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let pt=0,_t=rt.length;pt<_t;pt++){let jt=rt[pt],lt=n.get(jt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Rt(i.TEXTURE_2D,jt),q(W.__webglFramebuffer,R,jt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,et.__webglTexture),Rt(pt,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)q(W.__webglFramebuffer[_t],R,M,i.COLOR_ATTACHMENT0,pt,_t);else q(W.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,pt,0);m(M)&&p(pt),e.unbindTexture()}R.depthBuffer&&ht(R)}function wt(R){let M=R.textures;for(let W=0,et=M.length;W<et;W++){let rt=M[W];if(m(rt)){let Q=_(R),Et=n.get(rt).__webglTexture;e.bindTexture(Q,Et),p(Q),e.unbindTexture()}}}let Yt=[],U=[];function ye(R){if(R.samples>0){if(Jt(R)===!1){let M=R.textures,W=R.width,et=R.height,rt=i.COLOR_BUFFER_BIT,Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),pt=M.length>1;if(pt)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);let jt=n.get(M[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,W,et,0,0,W,et,rt,i.NEAREST),l===!0&&(Yt.length=0,U.length=0,Yt.push(i.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Yt.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);let jt=n.get(M[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Zt(R){return Math.min(s.maxSamples,R.samples)}function Jt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function pe(R,M){let W=R.colorSpace,et=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Is&&W!==gi&&(te.getTransfer(W)===he?(et!==un||rt!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=V,this.rebindTextures=K,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Jt}function bv(i,t){function e(n,s=gi){let r,a=te.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.BYTE;if(n===vu)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===_u)return i.RGB;if(n===un)return i.RGBA;if(n===Mu)return i.LUMINANCE;if(n===bu)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===fr)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===wu)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pl||n===ml||n===gl||n===vl||n===xl||n===yl||n===_l||n===Ml||n===bl||n===wl||n===Sl||n===Tl||n===Al||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===Cl||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===Il||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zl=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ze=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},wv={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:Sv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new $l,m=e.getContextAttributes(),p=null,_=null,w=[],b=[],P=new qt,A=null,I=new Ne;I.viewport=new ve;let T=new Ne;T.viewport=new ve;let x=[I,T],y=new Zl,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=w[J];return at===void 0&&(at=new tr,w[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=w[J];return at===void 0&&(at=new tr,w[J]=at),at.getGripSpace()},this.getHand=function(J){let at=w[J];return at===void 0&&(at=new tr,w[J]=at),at.getHandSpace()};function L(J){let at=b.indexOf(J.inputSource);if(at===-1)return;let q=w[at];q!==void 0&&(q.update(J.inputSource,J.frame,c||a),q.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<w.length;J++){let at=b[J];at!==null&&(b[J]=null,w[J].disconnect(at))}C=null,B=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,_=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new wn(d.framebufferWidth,d.framebufferHeight,{format:un,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,q=null,H=null;m.depth&&(H=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?Ss:vs,q=m.stencil?ws:ki);let it={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new wn(f.textureWidth,f.textureHeight,{format:un,type:jn,depthTexture:new Ta(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(J){for(let at=0;at<J.removed.length;at++){let q=J.removed[at],H=b.indexOf(q);H>=0&&(b[H]=null,w[H].disconnect(q))}for(let at=0;at<J.added.length;at++){let q=J.added[at],H=b.indexOf(q);if(H===-1){for(let ht=0;ht<w.length;ht++)if(ht>=b.length){b.push(q),H=ht;break}else if(b[ht]===null){b[ht]=q,H=ht;break}if(H===-1)break}let it=w[H];it&&it.connect(q)}}let G=new z,tt=new z;function V(J,at,q){G.setFromMatrixPosition(at.matrixWorld),tt.setFromMatrixPosition(q.matrixWorld);let H=G.distanceTo(tt),it=at.projectionMatrix.elements,ht=q.projectionMatrix.elements,K=it[14]/(it[10]-1),vt=it[14]/(it[10]+1),wt=(it[9]+1)/it[5],Yt=(it[9]-1)/it[5],U=(it[8]-1)/it[0],ye=(ht[8]+1)/ht[0],Zt=K*U,Jt=K*ye,Pt=H/(-U+ye),pe=Pt*-U;if(at.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(pe),J.translateZ(Pt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),it[10]===-1)J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let It=K+Pt,R=vt+Pt,M=Zt-pe,W=Jt+(H-pe),et=wt*vt/R*It,rt=Yt*vt/R*It;J.projectionMatrix.makePerspective(M,W,et,rt,It,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,q=J.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(q=v.depthFar)),y.near=T.near=I.near=at,y.far=T.far=I.far=q,(C!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,B=y.far),I.layers.mask=J.layers.mask|2,T.layers.mask=J.layers.mask|4,y.layers.mask=I.layers.mask|T.layers.mask;let H=J.parent,it=y.cameras;j(y,H);for(let ht=0;ht<it.length;ht++)j(it[ht],H);it.length===2?V(y,I,T):y.projectionMatrix.copy(I.projectionMatrix),ot(J,y,H)};function ot(J,at,q){q===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(q.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ma*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ft=null;function Rt(J,at){if(h=at.getViewerPose(c||a),g=at,h!==null){let q=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let H=!1;q.length!==y.cameras.length&&(y.cameras.length=0,H=!0);for(let ht=0;ht<q.length;ht++){let K=q[ht],vt=null;if(d!==null)vt=d.getViewport(K);else{let Yt=u.getViewSubImage(f,K);vt=Yt.viewport,ht===0&&(t.setRenderTargetTextures(_,Yt.colorTexture,f.ignoreDepthValues?void 0:Yt.depthStencilTexture),t.setRenderTarget(_))}let wt=x[ht];wt===void 0&&(wt=new Ne,wt.layers.enable(ht),wt.viewport=new ve,x[ht]=wt),wt.matrix.fromArray(K.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(K.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(vt.x,vt.y,vt.width,vt.height),ht===0&&(y.matrix.copy(wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),H===!0&&y.cameras.push(wt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")){let ht=u.getDepthInformation(q[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let q=0;q<w.length;q++){let H=b[q],it=w[q];H!==null&&it!==void 0&&it.update(H,at,c||a)}ft&&ft(J,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let Bt=new Iu;Bt.setAnimationLoop(Rt),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},Ni=new Qe,Av=new Lt;function Ev(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ru(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,Ni.copy(b),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Ni)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let b=w.program;n.uniformBlockBinding(_,b)}function c(_,w){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));let P=w.program;n.updateUBOMapping(_,P);let A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let w=u();_.__bindingPointIndex=w;let b=i.createBuffer(),P=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let w=s[_.id],b=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,I=b.length;A<I;A++){let T=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,y=T.length;x<y;x++){let C=T[x];if(d(C,A,x,P)===!0){let B=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],D=0;for(let Z=0;Z<L.length;Z++){let G=L[Z],tt=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,B+D,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,D),D+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,w,b,P){let A=_.value,I=w+"_"+b;if(P[I]===void 0)return typeof A=="number"||typeof A=="boolean"?P[I]=A:P[I]=A.clone(),!0;{let T=P[I];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return P[I]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(_){let w=_.uniforms,b=0,P=16;for(let I=0,T=w.length;I<T;I++){let x=Array.isArray(w[I])?w[I]:[w[I]];for(let y=0,C=x.length;y<C;y++){let B=x[y],L=Array.isArray(B.value)?B.value:[B.value];for(let D=0,Z=L.length;D<Z;D++){let G=L[D],tt=v(G),V=b%P,j=V%tt.boundary,ot=V+j;b+=j,ot!==0&&P-ot<tt.storage&&(b+=P-ot),B.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=tt.storage}}}let A=b%P;return A>0&&(b+=P-A),_.__size=b,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Aa=class{constructor(t={}){let{canvas:e=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,P=!1,A=0,I=0,T=null,x=-1,y=null,C=new ve,B=new ve,L=null,D=new kt(0),Z=0,G=e.width,tt=e.height,V=1,j=null,ot=null,ft=new ve(0,0,G,tt),Rt=new ve(0,0,G,tt),Bt=!1,J=new ir,at=!1,q=!1,H=new Lt,it=new Lt,ht=new z,K=new ve,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Yt(){return T===null?V:1}let U=n;function ye(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){let F="webgl2";if(U=ye(F,S),U===null)throw ye(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Zt,Jt,Pt,pe,It,R,M,W,et,rt,Q,Et,pt,_t,jt,lt,Mt,Dt,Nt,bt,Kt,Wt,fe,N;function dt(){Zt=new W0(U),Zt.init(),Wt=new bv(U,Zt),Jt=new B0(U,Zt,t,Wt),Pt=new yv(U,Zt),Jt.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),pe=new Y0(U),It=new av,R=new Mv(U,Zt,Pt,It,Jt,Wt,pe),M=new k0(b),W=new G0(b),et=new tp(U),fe=new F0(U,et),rt=new q0(U,et,pe,fe),Q=new $0(U,rt,et,pe),Nt=new Z0(U,Jt,R),lt=new z0(It),Et=new rv(b,M,W,Zt,Jt,fe,lt),pt=new Ev(b,It),_t=new lv,jt=new pv(Zt),Dt=new N0(b,M,W,Pt,Q,d,l),Mt=new vv(b,Q,Jt),N=new Cv(U,pe,Jt,Pt),bt=new O0(U,Zt,pe),Kt=new X0(U,Zt,pe),pe.programs=Et.programs,b.capabilities=Jt,b.extensions=Zt,b.properties=It,b.renderLists=_t,b.shadowMap=Mt,b.state=Pt,b.info=pe}dt();let $=new Jl(b,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(G,tt,!1))},this.getSize=function(S){return S.set(G,tt)},this.setSize=function(S,F,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,tt=F,e.width=Math.floor(S*V),e.height=Math.floor(F*V),X===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(G*V,tt*V).floor()},this.setDrawingBufferSize=function(S,F,X){G=S,tt=F,V=X,e.width=Math.floor(S*X),e.height=Math.floor(F*X),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(ft)},this.setViewport=function(S,F,X,Y){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,F,X,Y),Pt.viewport(C.copy(ft).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Rt)},this.setScissor=function(S,F,X,Y){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,F,X,Y),Pt.scissor(B.copy(Rt).multiplyScalar(V).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(S){Pt.setScissorTest(Bt=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(S=!0,F=!0,X=!0){let Y=0;if(S){let O=!1;if(T!==null){let ct=T.texture.format;O=ct===vc||ct===gc||ct===mc}if(O){let ct=T.texture.type,gt=ct===jn||ct===ki||ct===er||ct===ws||ct===dc||ct===pc,St=Dt.getClearColor(),Tt=Dt.getClearAlpha(),zt=St.r,Ht=St.g,At=St.b;gt?(g[0]=zt,g[1]=Ht,g[2]=At,g[3]=Tt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=zt,v[1]=Ht,v[2]=At,v[3]=Tt,U.clearBufferiv(U.COLOR,0,v))}else Y|=U.COLOR_BUFFER_BIT}F&&(Y|=U.DEPTH_BUFFER_BIT),X&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),jt.dispose(),It.dispose(),M.dispose(),W.dispose(),Q.dispose(),fe.dispose(),N.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",Xc),$.removeEventListener("sessionend",Yc),Ri.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=pe.autoReset,F=Mt.enabled,X=Mt.autoUpdate,Y=Mt.needsUpdate,O=Mt.type;dt(),pe.autoReset=S,Mt.enabled=F,Mt.autoUpdate=X,Mt.needsUpdate=Y,Mt.type=O}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Vt(S){let F=S.target;F.removeEventListener("dispose",Vt),Te(F)}function Te(S){Ve(S),It.remove(S)}function Ve(S){let F=It.get(S).programs;F!==void 0&&(F.forEach(function(X){Et.releaseProgram(X)}),S.isShaderMaterial&&Et.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,X,Y,O,ct){F===null&&(F=vt);let gt=O.isMesh&&O.matrixWorld.determinant()<0,St=Hf(S,F,X,Y,O);Pt.setMaterial(Y,gt);let Tt=X.index,zt=1;if(Y.wireframe===!0){if(Tt=rt.getWireframeAttribute(X),Tt===void 0)return;zt=2}let Ht=X.drawRange,At=X.attributes.position,ne=Ht.start*zt,de=(Ht.start+Ht.count)*zt;ct!==null&&(ne=Math.max(ne,ct.start*zt),de=Math.min(de,(ct.start+ct.count)*zt)),Tt!==null?(ne=Math.max(ne,0),de=Math.min(de,Tt.count)):At!=null&&(ne=Math.max(ne,0),de=Math.min(de,At.count));let me=de-ne;if(me<0||me===1/0)return;fe.setup(O,Y,St,X,Tt);let $e,re=bt;if(Tt!==null&&($e=et.get(Tt),re=Kt,re.setIndex($e)),O.isMesh)Y.wireframe===!0?(Pt.setLineWidth(Y.wireframeLinewidth*Yt()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(O.isLine){let Ct=Y.linewidth;Ct===void 0&&(Ct=1),Pt.setLineWidth(Ct*Yt()),O.isLineSegments?re.setMode(U.LINES):O.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else O.isPoints?re.setMode(U.POINTS):O.isSprite&&re.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ct=O._multiDrawStarts,zn=O._multiDrawCounts,ae=O._multiDrawCount,xn=Tt?et.get(Tt).bytesPerElement:1,$i=It.get(Y).currentProgram.getUniforms();for(let nn=0;nn<ae;nn++)$i.setValue(U,"_gl_DrawID",nn),re.render(Ct[nn]/xn,zn[nn])}else if(O.isInstancedMesh)re.renderInstances(ne,me,O.count);else if(X.isInstancedBufferGeometry){let Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,zn=Math.min(X.instanceCount,Ct);re.renderInstances(ne,me,zn)}else re.render(ne,me)};function le(S,F,X){S.transparent===!0&&S.side===Yn&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,Lr(S,F,X),S.side=_i,S.needsUpdate=!0,Lr(S,F,X),S.side=Yn):Lr(S,F,X)}this.compile=function(S,F,X=null){X===null&&(X=S),p=jt.get(X),p.init(F),w.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==X&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let Y=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ct=O.material;if(ct)if(Array.isArray(ct))for(let gt=0;gt<ct.length;gt++){let St=ct[gt];le(St,X,O),Y.add(St)}else le(ct,X,O),Y.add(ct)}),w.pop(),p=null,Y},this.compileAsync=function(S,F,X=null){let Y=this.compile(S,F,X);return new Promise(O=>{function ct(){if(Y.forEach(function(gt){It.get(gt).currentProgram.isReady()&&Y.delete(gt)}),Y.size===0){O(S);return}setTimeout(ct,10)}Zt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let vn=null;function Bn(S){vn&&vn(S)}function Xc(){Ri.stop()}function Yc(){Ri.start()}let Ri=new Iu;Ri.setAnimationLoop(Bn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(S){vn=S,$.setAnimationLoop(S),S===null?Ri.stop():Ri.start()},$.addEventListener("sessionstart",Xc),$.addEventListener("sessionend",Yc),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,F,T),p=jt.get(S,w.length),p.init(F),w.push(p),it.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(it),q=this.localClippingEnabled,at=lt.init(this.clippingPlanes,q),m=_t.get(S,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){let ct=b.xr.getDepthSensingMesh();ct!==null&&po(ct,F,-1/0,b.sortObjects)}po(S,F,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(j,ot),wt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,wt&&Dt.addToRenderList(m,S),this.info.render.frame++,at===!0&&lt.beginShadows();let X=p.state.shadowsArray;Mt.render(X,S,F),at===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ct=F.cameras;if(O.length>0)for(let gt=0,St=ct.length;gt<St;gt++){let Tt=ct[gt];$c(Y,O,S,Tt)}wt&&Dt.render(S);for(let gt=0,St=ct.length;gt<St;gt++){let Tt=ct[gt];Zc(m,S,Tt,Tt.viewport)}}else O.length>0&&$c(Y,O,S,F),wt&&Dt.render(S),Zc(m,S,F);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(b,S,F),fe.resetDefaultState(),x=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],at===!0&&lt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function po(S,F,X,Y){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){Y&&K.setFromMatrixPosition(S.matrixWorld).applyMatrix4(it);let gt=Q.update(S),St=S.material;St.visible&&m.push(S,gt,St,X,K.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){let gt=Q.update(S),St=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),K.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),K.copy(gt.boundingSphere.center)),K.applyMatrix4(S.matrixWorld).applyMatrix4(it)),Array.isArray(St)){let Tt=gt.groups;for(let zt=0,Ht=Tt.length;zt<Ht;zt++){let At=Tt[zt],ne=St[At.materialIndex];ne&&ne.visible&&m.push(S,gt,ne,X,K.z,At)}}else St.visible&&m.push(S,gt,St,X,K.z,null)}}let ct=S.children;for(let gt=0,St=ct.length;gt<St;gt++)po(ct[gt],F,X,Y)}function Zc(S,F,X,Y){let O=S.opaque,ct=S.transmissive,gt=S.transparent;p.setupLightsView(X),at===!0&&lt.setGlobalState(b.clippingPlanes,X),Y&&Pt.viewport(C.copy(Y)),O.length>0&&Pr(O,F,X),ct.length>0&&Pr(ct,F,X),gt.length>0&&Pr(gt,F,X),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function $c(S,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new wn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?ur:jn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let ct=p.state.transmissionRenderTarget[Y.id],gt=Y.viewport||C;ct.setSize(gt.z,gt.w);let St=b.getRenderTarget();b.setRenderTarget(ct),b.getClearColor(D),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),wt&&Dt.render(X);let Tt=b.toneMapping;b.toneMapping=yi;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),at===!0&&lt.setGlobalState(b.clippingPlanes,Y),Pr(S,X,Y),R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let At=0,ne=F.length;At<ne;At++){let de=F[At],me=de.object,$e=de.geometry,re=de.material,Ct=de.group;if(re.side===Yn&&me.layers.test(Y.layers)){let zn=re.side;re.side=Ke,re.needsUpdate=!0,Jc(me,X,Y,$e,re,Ct),re.side=zn,re.needsUpdate=!0,Ht=!0}}Ht===!0&&(R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct))}b.setRenderTarget(St),b.setClearColor(D,Z),zt!==void 0&&(Y.viewport=zt),b.toneMapping=Tt}function Pr(S,F,X){let Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=S.length;O<ct;O++){let gt=S[O],St=gt.object,Tt=gt.geometry,zt=Y===null?gt.material:Y,Ht=gt.group;St.layers.test(X.layers)&&Jc(St,F,X,Tt,zt,Ht)}}function Jc(S,F,X,Y,O,ct){S.onBeforeRender(b,F,X,Y,O,ct),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(b,F,X,Y,S,ct),O.transparent===!0&&O.side===Yn&&O.forceSinglePass===!1?(O.side=Ke,O.needsUpdate=!0,b.renderBufferDirect(X,F,Y,O,S,ct),O.side=_i,O.needsUpdate=!0,b.renderBufferDirect(X,F,Y,O,S,ct),O.side=Yn):b.renderBufferDirect(X,F,Y,O,S,ct),S.onAfterRender(b,F,X,Y,O,ct)}function Lr(S,F,X){F.isScene!==!0&&(F=vt);let Y=It.get(S),O=p.state.lights,ct=p.state.shadowsArray,gt=O.state.version,St=Et.getParameters(S,O.state,ct,F,X),Tt=Et.getProgramCacheKey(St),zt=Y.programs;Y.environment=S.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(S.isMeshStandardMaterial?W:M).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Vt),zt=new Map,Y.programs=zt);let Ht=zt.get(Tt);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===gt)return Qc(S,St),Ht}else St.uniforms=Et.getUniforms(S),S.onBeforeCompile(St,b),Ht=Et.acquireProgram(St,Tt),zt.set(Tt,Ht),Y.uniforms=St.uniforms;let At=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=lt.uniform),Qc(S,St),Y.needsLights=Wf(S),Y.lightsStateVersion=gt,Y.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function Kc(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=ys.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Qc(S,F){let X=It.get(S);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Hf(S,F,X,Y,O){F.isScene!==!0&&(F=vt),R.resetTextureUnits();let ct=F.fog,gt=Y.isMeshStandardMaterial?F.environment:null,St=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Is,Tt=(Y.isMeshStandardMaterial?W:M).get(Y.envMap||gt),zt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ht=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,de=!!X.morphAttributes.color,me=yi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(me=b.toneMapping);let $e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=$e!==void 0?$e.length:0,Ct=It.get(Y),zn=p.state.lights;if(at===!0&&(q===!0||S!==y)){let ln=S===y&&Y.id===x;lt.setState(Y,S,ln)}let ae=!1;Y.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==zn.state.version||Ct.outputColorSpace!==St||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==Tt||Y.fog===!0&&Ct.fog!==ct||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==lt.numPlanes||Ct.numIntersection!==lt.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==Ht||Ct.morphTargets!==At||Ct.morphNormals!==ne||Ct.morphColors!==de||Ct.toneMapping!==me||Ct.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Ct.__version=Y.version);let xn=Ct.currentProgram;ae===!0&&(xn=Lr(Y,F,O));let $i=!1,nn=!1,Vs=!1,ge=xn.getUniforms(),In=Ct.uniforms;if(Pt.useProgram(xn.program)&&($i=!0,nn=!0,Vs=!0),Y.id!==x&&(x=Y.id,nn=!0),$i||y!==S){Pt.buffers.depth.getReversed()?(H.copy(S.projectionMatrix),Ud(H),Nd(H),ge.setValue(U,"projectionMatrix",H)):ge.setValue(U,"projectionMatrix",S.projectionMatrix),ge.setValue(U,"viewMatrix",S.matrixWorldInverse);let li=ge.map.cameraPosition;li!==void 0&&li.setValue(U,ht.setFromMatrixPosition(S.matrixWorld)),Jt.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,nn=!0,Vs=!0)}if(O.isSkinnedMesh){ge.setOptional(U,O,"bindMatrix"),ge.setOptional(U,O,"bindMatrixInverse");let ln=O.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ge.setValue(U,"boneTexture",ln.boneTexture,R))}O.isBatchedMesh&&(ge.setOptional(U,O,"batchingTexture"),ge.setValue(U,"batchingTexture",O._matricesTexture,R),ge.setOptional(U,O,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",O._indirectTexture,R),ge.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",O._colorsTexture,R));let Hs=X.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&Nt.update(O,X,xn),(nn||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,ge.setValue(U,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(In.envMap.value=Tt,In.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(In.envMapIntensity.value=F.environmentIntensity),nn&&(ge.setValue(U,"toneMappingExposure",b.toneMappingExposure),Ct.needsLights&&Gf(In,Vs),ct&&Y.fog===!0&&pt.refreshFogUniforms(In,ct),pt.refreshMaterialUniforms(In,Y,V,tt,p.state.transmissionRenderTarget[S.id]),ys.upload(U,Kc(Ct),In,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ys.upload(U,Kc(Ct),In,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(U,"center",O.center),ge.setValue(U,"modelViewMatrix",O.modelViewMatrix),ge.setValue(U,"normalMatrix",O.normalMatrix),ge.setValue(U,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let ln=Y.uniformsGroups;for(let li=0,ci=ln.length;li<ci;li++){let jc=ln[li];N.update(jc,xn),N.bind(jc,xn)}}return xn}function Gf(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Wf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,F,X){It.get(S.texture).__webglTexture=F,It.get(S.depthTexture).__webglTexture=X;let Y=It.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let X=It.get(S);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,X=0){T=S,A=F,I=X;let Y=!0,O=null,ct=!1,gt=!1;if(S){let Tt=It.get(S);if(Tt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(Tt.__hasExternalTextures)R.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let At=S.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&It.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(gt=!0);let Ht=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?O=Ht[F][X]:O=Ht[F],ct=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?O=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Ht)?O=Ht[X]:O=Ht,C.copy(S.viewport),B.copy(S.scissor),L=S.scissorTest}else C.copy(ft).multiplyScalar(V).floor(),B.copy(Rt).multiplyScalar(V).floor(),L=Bt;if(Pt.bindFramebuffer(U.FRAMEBUFFER,O)&&Y&&Pt.drawBuffers(S,O),Pt.viewport(C),Pt.scissor(B),Pt.setScissorTest(L),ct){let Tt=It.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,X)}else if(gt){let Tt=It.get(S.texture),zt=F||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.__webglTexture,X||0,zt)}x=-1},this.readRenderTargetPixels=function(S,F,X,Y,O,ct,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){Pt.bindFramebuffer(U.FRAMEBUFFER,St);try{let Tt=S.texture,zt=Tt.format,Ht=Tt.type;if(!Jt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-Y&&X>=0&&X<=S.height-O&&U.readPixels(F,X,Y,O,Wt.convert(zt),Wt.convert(Ht),ct)}finally{let Tt=T!==null?It.get(T).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(S,F,X,Y,O,ct,gt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){let Tt=S.texture,zt=Tt.format,Ht=Tt.type;if(!Jt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-Y&&X>=0&&X<=S.height-O){Pt.bindFramebuffer(U.FRAMEBUFFER,St);let At=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(F,X,Y,O,Wt.convert(zt),Wt.convert(Ht),0);let ne=T!==null?It.get(T).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,ne);let de=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Dd(U,de,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.deleteBuffer(At),U.deleteSync(de),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,X=0){S.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-X),O=Math.floor(S.image.width*Y),ct=Math.floor(S.image.height*Y),gt=F!==null?F.x:0,St=F!==null?F.y:0;R.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,gt,St,O,ct),Pt.unbindTexture()},this.copyTextureToTexture=function(S,F,X=null,Y=null,O=0){S.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let ct,gt,St,Tt,zt,Ht,At,ne,de,me=S.isCompressedTexture?S.mipmaps[O]:S.image;X!==null?(ct=X.max.x-X.min.x,gt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,zt=X.min.y,Ht=X.isBox3?X.min.z:0):(ct=me.width,gt=me.height,St=me.depth||1,Tt=0,zt=0,Ht=0),Y!==null?(At=Y.x,ne=Y.y,de=Y.z):(At=0,ne=0,de=0);let $e=Wt.convert(F.format),re=Wt.convert(F.type),Ct;F.isData3DTexture?(R.setTexture3D(F,0),Ct=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Ct=U.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Ct=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let zn=U.getParameter(U.UNPACK_ROW_LENGTH),ae=U.getParameter(U.UNPACK_IMAGE_HEIGHT),xn=U.getParameter(U.UNPACK_SKIP_PIXELS),$i=U.getParameter(U.UNPACK_SKIP_ROWS),nn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Tt),U.pixelStorei(U.UNPACK_SKIP_ROWS,zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);let Vs=S.isDataArrayTexture||S.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let In=It.get(S),Hs=It.get(F),ln=It.get(In.__renderTarget),li=It.get(Hs.__renderTarget);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ci=0;ci<St;ci++)Vs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(S).__webglTexture,O,Ht+ci),S.isDepthTexture?(ge&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(F).__webglTexture,O,de+ci),U.blitFramebuffer(Tt,zt,ct,gt,At,ne,ct,gt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ge?U.copyTexSubImage3D(Ct,O,At,ne,de+ci,Tt,zt,ct,gt):U.copyTexSubImage2D(Ct,O,At,ne,de+ci,Tt,zt,ct,gt);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ge?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ct,O,At,ne,de,ct,gt,St,$e,re,me.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,O,At,ne,de,ct,gt,St,$e,me.data):U.texSubImage3D(Ct,O,At,ne,de,ct,gt,St,$e,re,me):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,At,ne,ct,gt,$e,re,me.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,At,ne,me.width,me.height,$e,me.data):U.texSubImage2D(U.TEXTURE_2D,O,At,ne,ct,gt,$e,re,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,zn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),U.pixelStorei(U.UNPACK_SKIP_PIXELS,xn),U.pixelStorei(U.UNPACK_SKIP_ROWS,$i),U.pixelStorei(U.UNPACK_SKIP_IMAGES,nn),O===0&&F.generateMipmaps&&U.generateMipmap(Ct),Pt.unbindTexture()},this.copyTextureToTexture3D=function(S,F,X=null,Y=null,O=0){return S.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],F=arguments[3],O=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,X,Y,O)},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),Pt.unbindTexture()},this.resetState=function(){A=0,I=0,T=null,Pt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ul,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xe=new z,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $t(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rr=class extends ti{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hs,Ys=new z,us=new z,fs=new z,ds=new qt,Zs=new qt,Nu=new Lt,ta=new z,$s=new z,ea=new z,jh=new qt,qo=new qt,tu=new qt,Ra=class extends Ce{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ca(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new sr(n,3,0,!1)),hs.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),Nu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;na(ta.set(-.5,-.5,0),fs,a,us,s,r),na($s.set(.5,-.5,0),fs,a,us,s,r),na(ea.set(.5,.5,0),fs,a,us,s,r),jh.set(0,0),qo.set(1,0),tu.set(1,1);let o=t.ray.intersectTriangle(ta,$s,ea,!1,Ys);if(o===null&&(na($s.set(-.5,.5,0),fs,a,us,s,r),qo.set(0,1),o=t.ray.intersectTriangle(ta,ea,$s,!1,Ys),o===null))return;let l=t.ray.origin.distanceTo(Ys);l<t.near||l>t.far||e.push({distance:l,point:Ys.clone(),uv:vi.getInterpolation(Ys,ta,$s,ea,jh,qo,tu,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function na(i,t,e,n,s,r){ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zs.x=r*ds.x-s*ds.y,Zs.y=s*ds.x+r*ds.y):Zs.copy(ds),i.copy(t),i.x+=Zs.x,i.y+=Zs.y,i.applyMatrix4(Nu)}var eu=new z,nu=new ve,iu=new ve,Rv=new z,su=new Lt,ia=new z,Xo=new Un,ru=new Lt,Yo=new nr,Ia=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ia),this.boundingBox.expandByPoint(ia)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ia),this.boundingSphere.expandByPoint(ia)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(s),t.ray.intersectsSphere(Xo)!==!1&&(ru.copy(s).invert(),Yo.copy(t.ray).applyMatrix4(ru),!(this.boundingBox!==null&&Yo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;nu.fromBufferAttribute(s.attributes.skinIndex,t),iu.fromBufferAttribute(s.attributes.skinWeight,t),eu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=iu.getComponent(r);if(a!==0){let o=nu.getComponent(r);su.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Rv.copy(eu).applyMatrix4(su),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},ar=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cs=class extends Fe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=an,h=an,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},au=new Lt,Iv=new Lt,Pa=class i{constructor(t=[],e=[]){this.uuid=Jn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Lt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Iv;au.multiplyMatrices(o,e[r]),au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Cs(e,t,t,un,bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ar),this.bones.push(a),this.boneInverses.push(new Lt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ei=class extends $t{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new Lt,ou=new Lt,sa=[],lu=new Dn,Pv=new Lt,Js=new oe,Ks=new Un,Hi=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),lu.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Ks.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),ou.multiplyMatrices(n,ps),Js.matrixWorld=ou,Js.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){let l=sa[a];l.instanceId=r,l.object=this,e.push(l)}sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,fr,bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var or=class extends ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cu=new Lt,Kl=new nr,ra=new Un,aa=new z,La=class extends Ce{constructor(t=new be,e=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;cu.copy(s).invert(),Kl.copy(t.ray).applyMatrix4(cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);aa.fromBufferAttribute(u,m),hu(aa,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)aa.fromBufferAttribute(u,g),hu(aa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hu(i,t,e,n,s,r,a){let o=Kl.distanceSqToPoint(i);if(o<e){let l=new z;Kl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends Fe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ua=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lr=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function _(){let b=new z,P=new z,A=0,I=(e-t)/n;for(let T=0;T<=r;T++){let x=[],y=T/r,C=y*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,D=L*l+o,Z=Math.sin(D),G=Math.cos(D);P.x=C*Z,P.y=-y*n+m,P.z=C*G,u.push(P.x,P.y,P.z),b.set(Z,I,G).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-y),x.push(g++)}v.push(x)}for(let T=0;T<s;T++)for(let x=0;x<r;x++){let y=v[x][T],C=v[x+1][T],B=v[x+1][T+1],L=v[x][T+1];(t>0||x!==0)&&(h.push(y,C,L),A+=3),(e>0||x!==r-1)&&(h.push(C,B,L),A+=3)}c.addGroup(p,A,0),p+=A}function w(b){let P=g,A=new qt,I=new z,T=0,x=b===!0?t:e,y=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let C=g;for(let B=0;B<=s;B++){let D=B/s*l+o,Z=Math.cos(D),G=Math.sin(D);I.x=x*G,I.y=m*y,I.z=x*Z,u.push(I.x,I.y,I.z),f.push(0,y,0),A.x=Z*.5+.5,A.y=G*.5*y+.5,d.push(A.x,A.y),g++}for(let B=0;B<s;B++){let L=P+B,D=C+B;b===!0?h.push(D,D+1,L):h.push(D+1,D,L),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Na=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,f=new z,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],w=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+b,1-w),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let w=h[p][_+1],b=h[p][_],P=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&d.push(w,b,A),(p!==n-1||l<Math.PI)&&d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var je=class extends ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rh:r=t,o=2*e-n;break;case ah:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:a=t,l=2*n-e;break;case ah:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*v+.5*g,b=d*m-d*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+_*a[c+P]+w*a[l+P]+b*a[u+P];return r}},jl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},tc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Dl;var Gi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=da;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Sn{};ec.prototype.ValueTypeName="color";var nc=class extends Sn{};nc.prototype.ValueTypeName="number";var ic=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fa=class extends Sn{InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=da;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Sn{};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Dv=new rc,ac=class{constructor(t){this.manager=t!==void 0?t:Dv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},hr=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zo=new Lt,uu=new z,fu=new z,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fu),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=class extends Oa{constructor(){super(new Ne(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ma*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ba=class extends cr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new oc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lc=class extends Oa{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yc="\\[\\]\\.:\\/",Uv=new RegExp("["+yc+"]","g"),_c="[^"+yc+"]",Nv="[^"+yc.replace("\\.","")+"]",Fv=/((?:WC+[\/:])*)/.source.replace("WC",_c),Ov=/(WCOD+)?/.source.replace("WCOD",Nv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),kv=new RegExp("^"+Fv+Ov+Bv+zv+"$"),Vv=["material","materials","bones","map"],cc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uv,"")}static parseTrackName(t){let e=kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=cc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function dr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Fu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let g=Fu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Fu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new $t(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var dn=Uint8Array,Ls=Uint16Array,Hv=Int32Array,Ou=new dn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Bu=new dn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Gv=new dn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zu=function(i,t){for(var e=new Ls(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Hv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},ku=zu(Ou,2),Vu=ku.b,Wv=ku.r;Vu[28]=258,Wv[258]=28;var Hu=zu(Bu,0),qv=Hu.b,Zx=Hu.r,wc=new Ls(32768);for(se=0;se<32768;++se)ni=(se&43690)>>1|(se&21845)<<1,ni=(ni&52428)>>2|(ni&13107)<<2,ni=(ni&61680)>>4|(ni&3855)<<4,wc[se]=((ni&65280)>>8|(ni&255)<<8)>>1;var ni,se,pr=(function(i,t,e){for(var n=i.length,s=0,r=new Ls(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ls(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Ls(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[wc[u]>>l]=c}else for(o=new Ls(n),s=0;s<n;++s)i[s]&&(o[s]=wc[a[i[s]-1]++]>>15-i[s]);return o}),mr=new dn(288);for(se=0;se<144;++se)mr[se]=8;var se;for(se=144;se<256;++se)mr[se]=9;var se;for(se=256;se<280;++se)mr[se]=7;var se;for(se=280;se<288;++se)mr[se]=8;var se,Gu=new dn(32);for(se=0;se<32;++se)Gu[se]=5;var se;var Xv=pr(mr,9,1);var Yv=pr(Gu,5,1),Mc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Tn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},bc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Zv=function(i){return(i+7)/8|0},$v=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new dn(i.subarray(t,e))};var Jv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],An=function(i,t,e){var n=new Error(t||Jv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,An),!e)throw n;return n},Kv=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new dn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new dn(s*3));var c=function(vt){var wt=e.length;if(vt>wt){var Yt=new dn(Math.max(wt*2,vt));Yt.set(e),e=Yt}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n,p=s*8;do{if(!d){h=Tn(i,u,1);var _=Tn(i,u+1,3);if(u+=3,_)if(_==1)d=Xv,g=Yv,v=9,m=5;else if(_==2){var A=Tn(i,u,31)+257,I=Tn(i,u+10,15)+4,T=A+Tn(i,u+5,31)+1;u+=14;for(var x=new dn(T),y=new dn(19),C=0;C<I;++C)y[Gv[C]]=Tn(i,u+C*3,7);u+=I*3;for(var B=Mc(y),L=(1<<B)-1,D=pr(y,B,1),C=0;C<T;){var Z=D[Tn(i,u,L)];u+=Z&15;var w=Z>>4;if(w<16)x[C++]=w;else{var G=0,tt=0;for(w==16?(tt=3+Tn(i,u,3),u+=2,G=x[C-1]):w==17?(tt=3+Tn(i,u,7),u+=3):w==18&&(tt=11+Tn(i,u,127),u+=7);tt--;)x[C++]=G}}var V=x.subarray(0,A),j=x.subarray(A);v=Mc(V),m=Mc(j),d=pr(V,v,1),g=pr(j,m,1)}else An(1);else{var w=Zv(u)+4,b=i[w-4]|i[w-3]<<8,P=w+b;if(P>s){l&&An(0);break}o&&c(f+b),e.set(i.subarray(w,P),f),t.b=f+=b,t.p=u=P*8,t.f=h;continue}if(u>p){l&&An(0);break}}o&&c(f+131072);for(var ot=(1<<v)-1,ft=(1<<m)-1,Rt=u;;Rt=u){var G=d[bc(i,u)&ot],Bt=G>>4;if(u+=G&15,u>p){l&&An(0);break}if(G||An(2),Bt<256)e[f++]=Bt;else if(Bt==256){Rt=u,d=null;break}else{var J=Bt-254;if(Bt>264){var C=Bt-257,at=Ou[C];J=Tn(i,u,(1<<at)-1)+Vu[C],u+=at}var q=g[bc(i,u)&ft],H=q>>4;q||An(3),u+=q&15;var j=qv[H];if(H>3){var at=Bu[H];j+=bc(i,u)&(1<<at)-1,u+=at}if(u>p){l&&An(0);break}o&&c(f+131072);var it=f+J;if(f<j){var ht=r-j,K=Math.min(j,it);for(ht+f<0&&An(3);f<K;++f)e[f]=n[ht+f]}for(;f<it;++f)e[f]=e[f-j]}}t.l=d,t.p=Rt,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h);return f!=e.length&&a?$v(e,0,f):e.subarray(0,f)};var Qv=new dn(0);var jv=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&An(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&An(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Ga(i,t){return Kv(i.subarray(jv(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var tx=typeof TextDecoder<"u"&&new TextDecoder,ex=0;try{tx.decode(Qv,{stream:!0}),ex=1}catch{}var Wu=async(i,t)=>{let e=await createImageBitmap(new Blob([i],{type:"image/webp"}),{colorSpaceConversion:"none"}),n=new Fe(e);return n.flipY=!1,n.anisotropy=8,t?n.colorSpace=Re:n.format=fr,n.needsUpdate=!0,n},En,nx=()=>{if(En)return En;let i=256,t=new Float32Array(i*i),e=new Uint8Array(i*i*4),n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let[r,a]of[[20,.45],[40,1],[80,.7]]){let o=Float32Array.from({length:r*r},s),l=c=>c*c*(3-2*c);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*r,f=c/i*r,d=u|0,g=f|0,v=l(u-d),m=l(f-g),p=(_,w)=>o[w%r*r+_%r];t[c*i+h]+=a*((p(d,g)*(1-v)+p(d+1,g)*v)*(1-m)+(p(d,g+1)*(1-v)+p(d+1,g+1)*v)*m)}}for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=(c,h)=>t[(h+i)%i*i+(c+i)%i],l=(r*i+a)*4;e[l]=Sc(128-(o(a+1,r)-o(a-1,r))*210),e[l+1]=Sc(128-(o(a,r+1)-o(a,r-1))*210),e[l+2]=Sc(o(a,r)/2.15*255),e[l+3]=255}return En=new Cs(e,i,i),En.wrapS=En.wrapT=Qn,En.magFilter=hn,En.minFilter=Zn,En.generateMipmaps=!0,En.anisotropy=4,En.needsUpdate=!0,En},Sc=i=>Math.max(0,Math.min(255,i));function Wa(i){let t=new je({metalness:0,...i});return t.onBeforeCompile=e=>{e.uniforms.coat={value:nx()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 made;varying vec3 vMd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMd=made.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D coat;varying vec3 vMd;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 ct=texture2D(coat,vMapUv*22.).rgb-.5;ct*=1.-max(vMd.z*.72,max(vMd.x,vMd.y)*.9);diffuseColor.rgb*=1.+ct.b*.75;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.33,vMd.x);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=vMd.y*.75;`).replace("#include <normal_fragment_maps>",Ft.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;","vec3 mapN;mapN.xy=vec2(texture2D(normalMap,vNormalMapUv*vec2(1.,.5)).r,texture2D(normalMap,vNormalMapUv*vec2(1.,.5)+vec2(0.,.5)).r)*2.-1.;mapN.xy+=ct.xy*.68;mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));"))},t}async function qu(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=e.off,s=4+t,r=e.nv,a=(f,d,g,v)=>{let m=Ga(new Uint8Array(i,s+n[d*2],n[d*2+1])),p=new Uint8Array(m.length),_=m.length/v;for(let w=0,b=0;w<v;w++)for(let P=w,A=0;A<_;A++,P+=v)p[P]=m[b++];return new f(p.buffer,0,g)},o=new be,l=a(Int16Array,0,r*4,8),c=new Float32Array(r*3);for(let f=0;f<r;f++)for(let d=0;d<3;d++)c[f*3+d]=l[f*4+d]*e.sc+e.mid[d];o.setAttribute("position",new $t(c,3)),o.setAttribute("normal",new $t(a(Int8Array,1,r*4,4),4,!0)),o.setAttribute("uv",new $t(a(Uint16Array,2,r*2,4),2,!0)),o.setAttribute("skinIndex",new $t(a(Uint8Array,3,r*4,4),4)),o.setAttribute("skinWeight",new $t(a(Uint8Array,4,r*4,4),4,!0)),o.setAttribute("made",new $t(a(Uint8Array,8,r*4,4),4,!0)),o.setIndex(new $t(a(Uint16Array,5,e.nf*3,6),1));let[h,u]=await Promise.all([Wu(new Uint8Array(i,s+n[12],n[13]),1),Wu(new Uint8Array(i,s+n[14],n[15]))]);return o.computeTangents(),ix(o,e.bones),{g:o,map:h,nrm:u,bones:e.bones}}function ix(i,t){let e=l=>t.findIndex(c=>c[0]===l),n=l=>new z(...t[e(l)].slice(2)),s=i.attributes.position,r=i.attributes.skinIndex,a=i.attributes.skinWeight,o=new z;for(let l of["L","R"]){let c=n("hand"+l),h=c.clone().sub(n("fore"+l)).normalize(),u=e("fore"+l),f=e("hand"+l);for(let d=0;d<s.count;d++){let g=0;for(let _=0;_<4;_++)[u,f].includes(r.getComponent(d,_))&&(g+=a.getComponent(d,_));if(g<.95)continue;let v=o.fromBufferAttribute(s,d).sub(c).dot(h);if(v>.028)continue;let m=Math.max(0,(v+.05)/.078),p=m*m*(3-2*m);r.setXYZW(d,u,f,0,0),a.setXYZW(d,1-p,p,0,0)}}}function sx(i,t){if(i.userData.lite)return i;let e=i.attributes.position,n=i.attributes.skinIndex,s=i.attributes.skinWeight,r=i.index.array,a=r.length,o=new Map,l=new Uint16Array(e.count),c=[],h=new Set,u=t.map(d=>/^(hand|f\d|t[abc])/.test(d[0]));for(let d=0;d<e.count;d++){let g=0;for(let _=1;_<4;_++)s.getComponent(d,_)>s.getComponent(d,g)&&(g=_);let v=e.getX(d),m=u[n.getComponent(d,g)]?.011:.026,p=[n.getComponent(d,g),Math.round(v/m),Math.round(e.getY(d)/m),Math.round(e.getZ(d)/m)].join();o.has(p)||o.set(p,d),l[d]=o.get(p)}for(let d=0;d<a;d+=3){let g=l[r[d]],v=l[r[d+1]],m=l[r[d+2]];if(g===v||v===m||g===m)continue;let p=Math.min(g,v,m),_=p===g?g+","+v+","+m:p===v?v+","+m+","+g:m+","+g+","+v;h.has(_)||(h.add(_),c.push(g,v,m))}let f=new Uint16Array(a+c.length);return f.set(r),f.set(c,a),i.setIndex(new $t(f,1)),i.setDrawRange(0,a),i.userData.lite=[a,c.length],i}function Xu(i,t){sx(i.g,i.bones);let e={},n=i.bones.map(([o,l,c,h,u])=>{let f=new ar;if(f.name=o,f.userData.rest=new z(c,h,u),l>=0){let d=i.bones[l];f.position.set(c-d[2],h-d[3],u-d[4])}else f.position.set(c,h,u);return f.userData.pos=f.position.clone(),e[o]=f});i.bones.forEach(([,o],l)=>{o>=0&&n[o].add(n[l])});let s=new Ia(i.g,t||Wa({map:i.map,normalMap:i.nrm,roughness:.78}));s.add(n[0]),s.updateMatrixWorld(!0),s.bind(new Pa(n)),s.frustumCulled=!1;let[r,a]=i.g.userData.lite;return s.onBeforeShadow=()=>i.g.setDrawRange(r,a),s.onAfterShadow=()=>i.g.setDrawRange(0,r),{m:s,B:e,list:n}}var E=(i,t,e)=>new z(i,t,e),Xt=(i,t,e)=>Math.min(e,Math.max(t,i)),Cn=(i,t,e)=>i+(t-i)*e,si={io:i=>i<.5?4*i*i*i:1-(2-2*i)**3/2,out:i=>1-(1-i)**3,in:i=>i*i,lin:i=>i,back:i=>1+2.4*(i-1)**3+1.4*(i-1)**2},Tc=i=>1-i*i*i*(10-i*(15-6*i)),Yu=i=>i-i*i*i*(6-i*(8-3*i)),Zu=(i,t)=>{let e=Math.hypot(i.x,i.y,i.z),n=e<1e-6?2:2*Math.atan2(e,i.w)/e;return t.set(i.x*n,i.y*n,i.z*n)},rx=(i,t)=>{let e=i.length();return e<1e-6?t.identity():t.setFromAxisAngle(ax.copy(i).divideScalar(e),e)},ax=new z,qa=new Ot,ke=new Ot,ox=new Lt,$u=new Ot,lx=new Ot,vr=E(),cx=E(),hx=E(),Ac=E(),gr=E(),Nn=new Qe,ii=(i,t,e)=>{let n=vr.copy(i).normalize(),s=cx.crossVectors(n,t).normalize(),r=hx.crossVectors(s,n);return e.setFromRotationMatrix(ox.makeBasis(n,r,s))},ux={flat:[.12,.1,.16,.1],rest:[.42,.5,.6,.3],fan:[.01,.03,.06,.2,0,1],mine:[.01,.03,.06,.2,0,1],grip:[.62,1.38,1.42,.5,.55],cup:[.75,.8,.9,.7,.2],tilt:[.6,.65,.75,.9],lid:[.4,.44,.55,.3],claw:[.62,.62,.66,.55],point:[0,1.5,1.55,.3,.9],fist:[1.52,1.55,1.58,.2,1],pinch:[.75,.85,1.1,.8],open:[0,0,.05,0]},fx=i=>i.length>5?i:[...i,0,0].slice(0,6),qi=(i,t,e,n="rest")=>({p:i,f:t.clone().normalize(),u:e.clone().normalize(),c:fx(ux[n]||n)});function dx(i){if(i.fpg)return{...i,g:i.fpg};let t=i.g.attributes,e=t.skinIndex,n=t.skinWeight,s=i.g.index.array.subarray(0,i.g.userData.lite?.[0]),r=t.position.count,a=E(),o=T=>i.bones.findIndex(x=>x[0]===T),l=T=>E(...i.bones[o(T)].slice(2)),c=i.bones.map(([T])=>/^(arm|fore|hand|f\d|t[abc])/.test(T)?T.at(-1):""),h={};for(let T of["L","R"]){let x=l("arm"+T),y=l("fore"+T).sub(x),C=y.length();h[T]={o:x,x:y.divideScalar(C),l:C,k:o("arm"+T)}}let u=new Array(r).fill(""),f={},d=T=>{let x=h[u[T]];return a.fromBufferAttribute(t.position,T).sub(x.o).dot(x.x)/x.l};for(let T=0;T<r;T++){let x={L:0,R:0};for(let C=0;C<4;C++){let B=c[e.getComponent(T,C)];B&&(x[B]+=n.getComponent(T,C))}let y=x.L>x.R?"L":"R";x[y]>.6&&(u[T]=y,f[T]=x[y],d(T)<.22&&(u[T]=""))}let g=[],v=T=>[0,1,2].map(x=>Math.round(t.position.getComponent(T,x)*2e4)).join(),m=new Map;for(let T=0;T<s.length;T+=3){let x=[s[T],s[T+1],s[T+2]];if(x.every(y=>u[y])){g.push(...x);for(let y=0;y<3;y++){let C=x[y],B=x[(y+1)%3],L=v(C),D=v(B),Z=L<D?L+"|"+D:D+"|"+L;m.set(Z,m.has(Z)?null:[C,B])}}}let p=[...m.values()].filter(T=>T&&d(T[0])<.5&&d(T[1])<.5),_=new Map;for(let[T,x]of p)for(let y of[T,x])_.has(y)||_.set(y,r+_.size);for(let[T,x]of p)g.push(x,T,_.get(T),x,_.get(T),_.get(x));let w=new be,b=r+_.size;for(let T in t){let x=t[T],y=x.itemSize,C=new x.array.constructor(b*y);C.set(x.array.subarray(0,r*y));for(let[B,L]of _)for(let D=0;D<y;D++)C[L*y+D]=C[B*y+D];w.setAttribute(T,new $t(C,y,x.normalized))}let P=w.attributes.skinIndex,A=w.attributes.skinWeight,I=w.attributes.position;for(let T=0;T<r;T++)if(u[T])for(let x=0;x<4;x++)A.setComponent(T,x,c[P.getComponent(T,x)]===u[T]?A.getComponent(T,x)/f[T]:0);for(let[T,x]of _)for(let y of[T,x]){let C=h[u[T]];P.setXYZW(y,C.k,0,0,0),A.setXYZW(y,1,0,0,0),y===x&&(a.fromBufferAttribute(I,T).addScaledVector(C.x,-.5),I.setXYZ(x,a.x,a.y,a.z))}return w.setIndex(g),i.fpg=w,{...i,g:w}}function Ju(i,t,e,n,s,r=[[.6,.08,.8],[.6,-.58,.55],[.18,-.98,-.02]]){let a=(u,f,d)=>E(0,0,0).addScaledVector(e,u).addScaledVector(n,f).addScaledVector(s,d).normalize(),o=["ta","tb","tc"].map(u=>i(u+t)),l=[E().subVectors(o[1],o[0]).normalize(),E().subVectors(o[2],o[1]).normalize(),a(.023,.008,.005)],c=r.map(u=>a(...u)),h=new Ot;return l.map((u,f)=>{let d=new Ot().setFromUnitVectors(u.clone().applyQuaternion(h),c[f]).multiply(h),g=h.clone().invert().multiply(d);return h.copy(d),g})}var px=[.75,-1,-.25],Fn=class{constructor(t,{arms:e=!1,mat:n}={}){let s=e?dx(t):t,{m:r,B:a}=Xu(s,n);this.root=new Ze,this.root.add(r),this.mesh=r,this.B=a,this.arms=e,r.castShadow=r.receiveShadow=!0;let o=l=>a[l].userData.rest;this.rest=o,this.S={};for(let l of["L","R"]){let c=E().subVectors(o("hand"+l),o("fore"+l)).normalize(),h=E().subVectors(o("fore"+l),o("arm"+l)).normalize(),u=E(0,0,1),f=u.clone().addScaledVector(c,-c.z).normalize(),d=E().crossVectors(c,f);l==="R"&&d.negate();let g=c.clone().multiplyScalar(.78).addScaledVector(f,.62);this.S[l]={l1:o("arm"+l).distanceTo(o("fore"+l)),l2:o("fore"+l).distanceTo(o("hand"+l)),Q1:ii(h,u,new Ot).invert(),Q2:ii(c,f,new Ot).invert(),curl:E().crossVectors(c,d).normalize(),th:E().crossVectors(g,d.clone().addScaledVector(f,-.55)).normalize(),hd:c,hs:f,hn:d,opp:Ju(o,l,c,f,d),pin:Ju(o,l,c,f,d,[[.55,.22,.62],[.86,-.44,.12],[.88,-.44,-.16]]),sock:ii(c,f,new Ot),sh:null}}this.vv={},this.fol={t:0,l:0},this.v={y:-.33,z:0,lean:.04,twist:0,side:0,yaw:0,pitch:.12,roll:0,jaw:0,lid:0,ear:0,legs:1},this.tw=[],this.h={L:qi(E(.2,.835,.36),E(-.35,-.05,1),E(-1,0,-.3),"flat"),R:qi(E(-.2,.835,.36),E(.35,-.05,1),E(1,0,-.3),"flat")},this.ht={},this.t=Math.random()*9,this.blink=1+Math.random()*3,this.look=null,this.life=1,this.shake=0,this.update(0)}to(t,e=.4,n="io"){for(let s in t)this.tw=this.tw.filter(r=>r.k!==s),e<=0?(this.v[s]=t[s],this.vv[s]=0):this.tw.push({k:s,a:this.v[s],b:t[s],v:n==="io"?Xt(this.vv[s]||0,-5,5):0,t:0,dur:e,f:n==="io"?null:si[n]});return this}move(t,e,n=.4,{arc:s=0,ease:r="io"}={}){let a=this.h[t],o=typeof e=="function"?e():e;a.q||=ii(a.f,a.u,new Ot),ii(o.f,o.u,qa),ke.copy(qa).invert().premultiply(a.q),ke.w<0&&ke.set(-ke.x,-ke.y,-ke.z,-ke.w);let l=r==="io",c=l&&a.vp;return this.ht[t]={to:e,t:0,dur:n,arc:s,f:l?null:si[r],dp:a.p.clone().sub(o.p),dr:Zu(ke,E()),dc:a.c.map((h,u)=>h-o.c[u]),vp:c?a.vp.clone().clampLength(0,2.6):E(),vr:c?a.vr.clone().clampLength(0,11):E()},this}bone(t,e){return e.setFromMatrixPosition(this.B[t].matrixWorld)}spot(t,e,n,s,r=E()){let a=this.S[t];return r.copy(this.rest("hand"+t)).addScaledVector(a.hd,e).addScaledVector(a.hs,n).addScaledVector(a.hn,s).sub(this.rest("hand"+t))}hold(t,e,n,s){let r=this.S[t];this.B["hand"+t].add(e),e.position.copy(this.spot(t,...n)),e.quaternion.copy(r.sock).multiply(s)}update(t){this.t+=t;{let h=this.elbow||px,u=t>0&&this.el?1-Math.exp(-t*9):1;this.el=(this.el||h).map((f,d)=>f+(h[d]-f)*u)}let e=this.v,n=this.B,s=this.t,r=this.life;for(let h of this.tw){h.t+=t;let u=Xt(h.t/h.dur,0,1),f=e[h.k];e[h.k]=h.f?Cn(h.a,h.b,h.f(u)):h.b+(h.a-h.b)*Tc(u)+h.v*h.dur*Yu(u),t>0&&(this.vv[h.k]=u<1?(e[h.k]-f)/t:0)}if(this.tw=this.tw.filter(h=>h.t<h.dur),this.look&&r){let h=1-Math.exp(-t*5);e.yaw+=(Xt(this.look[0],-1.15,1.15)-e.yaw)*h,e.pitch+=(Xt(this.look[1],-.5,.6)-e.pitch)*h}this.blink-=t,this.blink<0&&(this.blink=2+Math.random()*4);let a=Math.max(this.blink<.16?Math.sin(this.blink/.16*Math.PI):0,e.lid)*1.05,o=Math.sin(s*1.7)*r,l=Math.sin(s*.63)*r,c=this.shake*Math.sin(s*47);if(this.arms)n.hips.position.y=.95+e.y,this.chestQ=new Ot,this.chestP=n.chest.userData.rest.clone().add(E(0,e.y,0));else{let h=this.h.L.p,u=this.h.R.p,f=this.fol,d=1-Math.exp(-t*9),g=e.legs*r;f.t+=(Xt((u.z-h.z)*.75,-.34,.34)*g-f.t)*d,f.l+=(Xt((Math.max(u.z,h.z)-.4)*.85,0,.22)*g-f.l)*d;let v=e.lean+f.l,m=e.twist+f.t;n.hips.position.y=.95+e.y+o*.002,n.hips.position.z=e.z,n.hips.quaternion.setFromEuler(Nn.set(v*.3,0,e.side*.4));let p=n.spine.quaternion.setFromEuler(Nn.set(v*.4+o*.012,m*.4+l*.012,e.side*.3)),_=n.chest.quaternion.setFromEuler(Nn.set(v*.3+o*.016,m*.6+e.yaw*.14,e.side*.3+l*.01)),w=$u.copy(n.hips.quaternion).multiply(p).multiply(_),b=lx.setFromEuler(Nn.set(e.pitch+o*.012+c*.01,e.yaw+l*.03,e.roll+c*.012,"YXZ")),P=new Ot().copy(w).slerp(b,.45);n.neck.quaternion.copy(w).invert().multiply(P),n.head.quaternion.copy(P.invert()).multiply(b),n.jaw.quaternion.setFromEuler(Nn.set(e.jaw*.5,0,0));let A=Math.max(0,Math.sin(s*.9+2)-.93)*4*r;for(let x of["L","R"]){let y=x==="L"?1:-1;n["lid"+x].quaternion.setFromEuler(Nn.set(a,0,0)),n["ear"+x].quaternion.setFromEuler(Nn.set(e.ear*.4+A*.12,0,y*(e.ear*.35+A*(x==="L"?.22:-.1)))),e.legs?(n["thigh"+x].quaternion.setFromEuler(Nn.set(-1.5*e.legs,y*.16,0)),n["shin"+x].quaternion.setFromEuler(Nn.set(1.42*e.legs,0,0))):(n["thigh"+x].quaternion.setFromEuler(Nn.set(0,0,y*.045)),n["shin"+x].quaternion.identity())}this.chestQ=w.clone();let I=Ac.copy(n.hips.position);I.add(vr.copy(n.spine.userData.pos).applyQuaternion(n.hips.quaternion));let T=new Ot().copy(n.hips.quaternion).multiply(p);I.add(vr.copy(n.chest.userData.pos).applyQuaternion(T)),this.chestP=I.clone()}for(let h of["L","R"])this.arm(h,t,o)}arm(t,e,n){let s=this.h[t],r=this.ht[t],a=this.B,o=this.S[t],l=t==="L"?1:-1;if(s.q||=ii(s.f,s.u,new Ot),r){r.t+=e;let V=r.dur?Xt(r.t/r.dur,0,1):1,j=typeof r.to=="function"?r.to():r.to,ot=r.f?1-r.f(V):Tc(V),ft=r.f?0:Yu(V)*r.dur,Rt=Math.sin(Math.PI*V),Bt=vr.copy(s.p),J=$u.copy(s.q),at=Bt.clone(),q=J.clone();s.p.copy(j.p).addScaledVector(r.dp,ot).addScaledVector(r.vp,ft),s.p.y+=Rt*Rt*r.arc,ii(j.f,j.u,qa),s.q.copy(rx(Ac.copy(r.dr).multiplyScalar(ot).addScaledVector(r.vr,ft),ke)).multiply(qa),s.f=E(1,0,0).applyQuaternion(s.q),s.u=E(0,1,0).applyQuaternion(s.q),s.c=j.c.map((H,it)=>{let ht=Xt(V*1.24-[0,.06,.12,.03,.05,.05][it],0,1);return H+r.dc[it]*(r.f?ot:Tc(ht))}),e>0&&(s.vp=(s.vp||E()).lerp(at.subVectors(s.p,at).divideScalar(e),.7),ke.copy(q).invert().premultiply(s.q),ke.w<0&&ke.set(-ke.x,-ke.y,-ke.z,-ke.w),s.vr=(s.vr||E()).lerp(Zu(ke,Ac).divideScalar(e),.7)),V>=1&&typeof r.to!="function"&&(delete this.ht[t],s.vp=s.vr=null)}let c=E().copy(s.p);this.shake&&c.add(vr.set(Math.sin(this.t*41+l),Math.sin(this.t*53),0).multiplyScalar(this.shake*.004)),c.y+=n*.0015;let h=this.t*1.1+l;this.life&&(c.x+=Math.sin(h)*.0012,c.z+=Math.sin(h*.73)*.0014);let u=this.tap?.[t]||0,f=o.sh?o.sh.clone():E().copy(a["arm"+t].userData.pos).applyQuaternion(this.chestQ).add(this.chestP),d=E().subVectors(c,f),g=d.length(),v=(o.l1+o.l2)*.985,m=Xt((g/v-.74)/.26,0,1);!o.sh&&m&&(f.addScaledVector(d,.13*m*m),f.y+=.012*m,d.subVectors(c,f),g=d.length()),g>v&&(f.addScaledVector(d.normalize(),g-v),d.subVectors(c,f),g=v),d.normalize();let p=Xt((o.l1*o.l1-o.l2*o.l2+g*g)/(2*g),-o.l1,o.l1),_=Math.sqrt(Math.max(1e-6,o.l1*o.l1-p*p)),w=E(l*this.el[0],this.el[1],this.el[2]);w.addScaledVector(d,-w.dot(d)).normalize();let b=E().copy(f).addScaledVector(d,p).addScaledVector(w,_),P=E().subVectors(b,f).normalize(),A=E().subVectors(c,b).normalize();gr.crossVectors(P,A),gr.lengthSq()<1e-6&&gr.set(-1,0,0),gr.normalize();let I=a["arm"+t],T=a["fore"+t],x=a["hand"+t],y=this.chestQ.clone().invert(),C=gr.clone(),B=ii(P,E().crossVectors(C,P),new Ot).multiply(o.Q1),L=E().crossVectors(C,A),D=E().copy(s.u).addScaledVector(A,-s.u.dot(A)),Z=D.lengthSq()>.02?Math.atan2(E().crossVectors(L,D).dot(A),L.dot(D)):0;l*Z>2.6&&(Z-=l*Math.PI*2),L.applyAxisAngle(A,Z*(this.arms?.86:.62));let G=ii(A,L,new Ot).multiply(o.Q2),tt=s.q.clone().multiply(o.Q2);I.position.copy(f).sub(this.chestP).applyQuaternion(y),I.quaternion.copy(y).multiply(B),T.quaternion.copy(B).invert().multiply(G),x.quaternion.copy(G).invert().multiply(tt);for(let V=0;V<4;V++){let j=(V===2?s.c[1]*.45+s.c[2]*.55:s.c[V&&V-(V>2)])+(this.life?Math.sin(this.t*1.3+V*1.3+l)*.022:0)-(u?Math.max(0,Math.sin(this.t*11-V*.9))*.34*u:0);a[`f${V}a${t}`].quaternion.setFromAxisAngle(o.curl,j*.94+Math.max(0,j-1)*.2),a[`f${V}b${t}`].quaternion.setFromAxisAngle(o.curl,j*1.02+Math.max(0,j-1)),a[`f${V}c${t}`].quaternion.setFromAxisAngle(o.curl,Math.max(-.1,j*.62+Math.max(0,j-1)*.2))}[.72,.5,.42].forEach((V,j)=>{let ot=a["t"+"abc"[j]+t].quaternion.setFromAxisAngle(o.th,s.c[3]*V);s.c[4]&&ot.slerp(o.opp[j],Xt(s.c[4],0,1)),s.c[5]&&ot.slerp(o.pin[j],Xt(s.c[5],0,1))})}};var Ec="10",Cc=async(i,t)=>{let e=await fetch(i+"?v="+Ec);if(!e.ok)throw Error(i+" "+e.status);let n=await e.arrayBuffer();return t?.(n.byteLength),n},Ku=Cc;async function Xa(i,t){let e=await Cc(i,t),n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n,a={},o=(l,c,h,u)=>{let f=Ga(new Uint8Array(e,r+c[h*2],c[h*2+1])),d=new Uint8Array(f.length),g=f.length/u;for(let v=0,m=0;v<u;v++)for(let p=v,_=0;_<g;_++,p+=u)d[p]=f[m++];return new l(d.buffer)};for(let l of s){let c=new be,h=o(Int16Array,l.off,0,8),u=l.nv,f=new Float32Array(u*3),d=o(Uint16Array,l.off,2,4),g=new Float32Array(u*2);for(let p=0;p<u;p++){for(let _=0;_<3;_++)f[p*3+_]=h[p*4+_]*l.sc+l.mid[_];for(let _=0;_<2;_++)g[p*2+_]=d[p*2+_]/65535*l.uv[2]+l.uv[_]}c.setAttribute("position",new $t(f,3)),c.setAttribute("normal",new $t(o(Int8Array,l.off,1,4),4,!0)),c.setAttribute("uv",new $t(g,2));let v=o(Uint8Array,l.off,3,4),m=new Float32Array(u*3);for(let p=0;p<u;p++)for(let _=0;_<3;_++)m[p*3+_]=(v[p*4+_]/255)**2.2;c.setAttribute("color",new $t(m,3)),c.setIndex(new $t(o(Uint16Array,l.off,4,2),1)),l.off.length>10&&c.setAttribute("uv1",new $t(o(Uint16Array,l.off,5,4),2,!0)),a[l.n]=c}return a}var Qu=async(i,{srgb:t=!0,repeat:e=!1,flip:n=!0,aniso:s=4}={},r)=>{let a=await Cc(i,r),o=await createImageBitmap(new Blob([a],{type:"image/webp"}),{imageOrientation:n?"flipY":"none",colorSpaceConversion:"none"}),l=new Fe(o);return l.flipY=!1,t&&(l.colorSpace=Re),e&&(l.wrapS=l.wrapT=Qn),l.anisotropy=s,l.needsUpdate=!0,l},On=(i,t={})=>{let e=new Da(i);return e.colorSpace=Re,e.anisotropy=t.aniso??4,e},Xi=(i,t=128,e=128)=>{let n=Object.assign(document.createElement("canvas"),{width:t,height:e}),s=n.getContext("2d"),r=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);return i.forEach(([a,o])=>r.addColorStop(a,o)),s.fillStyle=r,s.fillRect(0,0,t,e),On(n)};var mx=["K","Q","A","J","back"],gx={K:"#a3261c",Q:"#97206f",A:"#b0780c",J:"#1d1a1a"},Si={K:"KING",Q:"QUEEN",A:"ACE",J:"JOKER"},yr=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),xr=(i,t=700)=>`${t} ${i}px Oswald, sans-serif`,_r=(i,t,e)=>{i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=e,i.fill()},ie=(i,t,e,n)=>{let s=new Path2D(t);e&&(i.fillStyle=e,i.fill(s)),n&&(i.strokeStyle=n,i.stroke(s))},Ae=(i,t,e,n,s)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fillStyle=s,i.fill()},ju=(i,t,e,n=5)=>{let s=[[-46,t]];for(let r=0;r<n;r++){let a=-46+92*r/(n-1);s.push([a,t-(r%2?26:40)]),r<n-1&&s.push([a+46/(n-1),t-12])}s.push([46,t]),_r(i,s,e);for(let r=0;r<n;r++)Ae(i,-46+92*r/(n-1),t-(r%2?29:43),5,e)},vx={K(i,t){ie(i,"M-92 0 C-88 -46 -52 -62 0 -62 C52 -62 88 -46 92 0Z",t),ie(i,"M-26 -60 L0 -4 L26 -60Z","#efe0bd");for(let e of[-1,1])for(let n=0;n<4;n++)Ae(i,e*(44+n*13),-44+n*13,4,"#efe0bd");ie(i,"M-24 -50 C-28 -84 -30 -100 -32 -118 L32 -118 C30 -100 28 -84 24 -50Z","#c99a5b","#2a1a12"),ie(i,"M-34 -112 C-40 -140 -26 -152 0 -152 C26 -152 40 -140 34 -112 C40 -92 28 -74 0 -74 C-28 -74 -40 -92 -34 -112Z","#d8ae72","#2a1a12");for(let e of[-1,1])ie(i,`M${e*34} -138 L${e*62} -150 L${e*40} -124Z`,"#c99a5b","#2a1a12"),ie(i,`M${e*10} -124 L${e*30} -124 L${e*26} -116 L${e*13} -116Z`,"#2a1a12"),ie(i,`M${e*7} -131 L${e*33} -127 L${e*32} -121 L${e*9} -123Z`,"#8a5a34"),Ae(i,e*9,-92,3,"#2a1a12");ie(i,"M0 -94 L0 -84 M-16 -83 C-8 -78 8 -78 16 -83",null,"#2a1a12"),ju(i,-146,t)},Q(i,t){ie(i,"M-84 0 C-80 -44 -50 -58 0 -58 C50 -58 80 -44 84 0Z",t),ie(i,"M-40 -56 C-20 -30 20 -30 40 -56 L30 -66 L-30 -66Z","#efe0bd"),Ae(i,0,-36,7,"#e2b23c"),ie(i,"M-16 -56 L-16 -80 L16 -80 L16 -56Z","#d99c5c");for(let e of[-1,1])ie(i,`M${e*14} -128 C${e*30} -176 ${e*60} -196 ${e*78} -200 C${e*78} -164 ${e*60} -128 ${e*38} -110Z`,"#e0a868","#2a1a12"),ie(i,`M${e*26} -130 C${e*38} -162 ${e*58} -180 ${e*70} -186 C${e*68} -158 ${e*54} -134 ${e*40} -120Z`,"#c98476");ie(i,"M-44 -116 C-38 -146 38 -146 44 -116 C40 -96 20 -78 0 -70 C-20 -78 -40 -96 -44 -116Z","#e0a868","#2a1a12"),ie(i,"M-40 -104 C-20 -110 -8 -100 0 -92 C8 -100 20 -110 40 -104 C30 -88 14 -76 0 -70 C-14 -76 -30 -88 -40 -104Z","#f6e8cc"),Ae(i,0,-80,5,"#2a1a12");for(let e of[-1,1])ie(i,`M${e*10} -112 C${e*16} -122 ${e*28} -122 ${e*36} -114 C${e*28} -106 ${e*16} -106 ${e*10} -112Z`,"#2a1a12"),Ae(i,e*22,-114,2.6,"#f6e8cc"),ie(i,`M${e*34} -114 L${e*44} -122`,null,"#2a1a12");i.save(),i.scale(.78,.8),ju(i,-172,t,5),i.restore()},J(i){ie(i,"M-86 0 C-82 -44 -52 -58 0 -58 L0 0Z","#1d1a1a"),ie(i,"M86 0 C82 -44 52 -58 0 -58 L0 0Z","#2f8f63");for(let t=-3;t<=3;t++)_r(i,[[t*24-13,-50+Math.abs(t)*5],[t*24+13,-50+Math.abs(t)*5],[t*24,-24+Math.abs(t)*5]],t%2?"#e8c14a":"#efe0bd");ie(i,"M-40 -112 C-40 -140 40 -140 40 -112 C44 -88 26 -62 0 -62 C-26 -62 -44 -88 -40 -112Z","#b1946a","#1d1a1a"),ie(i,"M-30 -90 C-20 -100 20 -100 30 -90 C30 -72 16 -64 0 -64 C-16 -64 -30 -72 -30 -90Z","#4a3a30"),ie(i,"M-24 -84 C-10 -76 10 -76 24 -84 C18 -68 -18 -68 -24 -84Z","#f3e6c4");for(let t=-3;t<=3;t++)ie(i,`M${t*6} -80 L${t*6} -72`,null,"#1d1a1a");ie(i,"M-9 -99 L9 -99 L0 -90Z","#1d1a1a");for(let t of[-1,1])Ae(i,t*18,-112,8,"#f3e6c4"),Ae(i,t*17,-111,4,"#1d1a1a"),ie(i,`M${t*6} -120 L${t*30} -128 L${t*30} -120Z`,"#1d1a1a");Ae(i,30,-96,5,"#6a4a30"),Ae(i,-33,-100,4,"#6a4a30"),ie(i,"M-42 -120 C-60 -190 -96 -170 -92 -128 C-84 -146 -66 -146 -42 -120Z","#1d1a1a"),ie(i,"M42 -120 C60 -190 96 -170 92 -128 C84 -146 66 -146 42 -120Z","#2f8f63"),ie(i,"M-42 -120 C-30 -176 -10 -196 0 -200 C10 -196 30 -176 42 -120 C20 -134 -20 -134 -42 -120Z","#e8c14a","#1d1a1a");for(let[t,e]of[[-92,-122],[92,-122],[0,-204]])Ae(i,t,e,9,"#c8382a"),Ae(i,t-2,e-2,3,"#f3e6c4")}};function Ya(i,t){i.save(),i.lineJoin="round",i.lineCap="round";let e=gx[t];if(t==="back"){i.fillStyle="#cdb98c",i.fillRect(0,0,256,364),i.fillStyle="#4c5636",i.fillRect(16,16,224,332),i.strokeStyle="#cdb98c",i.lineWidth=3,i.strokeRect(26,26,204,312),i.save(),i.beginPath(),i.rect(28,28,200,308),i.clip(),i.strokeStyle="#7d8655",i.lineWidth=3;for(let n=-364;n<620;n+=26)i.beginPath(),i.moveTo(n,0),i.lineTo(n+364,364),i.moveTo(n+364,0),i.lineTo(n,364),i.stroke();i.restore(),Ae(i,256/2,364/2,62,"#cdb98c"),Ae(i,256/2,364/2,55,"#4c5636"),i.translate(256/2,364/2),_r(i,[[0,-46],[14,-14],[46,0],[14,14],[0,46],[-14,14],[-46,0],[-14,-14]],"#cdb98c"),ie(i,"M-24 0 C-12 -14 12 -14 24 0 C12 14 -12 14 -24 0Z","#4c5636"),Ae(i,0,0,7,"#cdb98c")}else{i.fillStyle="#eadcb8",i.fillRect(0,0,256,364);let n=i.createRadialGradient(256/2,364/2,90,256/2,364/2,230);n.addColorStop(0,"#fff3d020"),n.addColorStop(1,"#8a6a3a60"),i.fillStyle=n,i.fillRect(0,0,256,364),i.strokeStyle=e,i.lineWidth=4,i.strokeRect(56,34,144,296);for(let s of[0,1])i.save(),s&&(i.translate(256,364),i.rotate(Math.PI)),i.fillStyle=e,i.textAlign="center",i.textBaseline="middle",t==="J"?(i.font=xr(30),[..."JOKER"].forEach((r,a)=>i.fillText(r,29,36+a*32))):(i.font=xr(74),i.fillText(t,29,52),i.save(),i.translate(29,116),tf(i,t,e,1),i.restore()),i.restore();if(t==="A")i.save(),i.translate(256/2,364/2),tf(i,t,e,4.6),Ae(i,0,-4,25,"#eadcb8"),ie(i,"M-20 -4 C-10 -17 10 -17 20 -4 C10 9 -10 9 -20 -4Z","#1d1a1a"),Ae(i,0,-4,8.5,"#f0b429"),Ae(i,0,-4,3.6,"#1d1a1a"),i.restore();else for(let s of[0,1])i.save(),i.translate(256/2,364/2),s&&i.rotate(Math.PI),i.beginPath(),i.rect(-70,-146,140,146),i.clip(),i.lineWidth=2.6,i.scale(.76,.72),vx[t](i,e),i.restore();t!=="A"&&(i.fillStyle=e,i.fillRect(58,364/2-2,140,4))}i.restore()}function tf(i,t,e,n){i.save(),i.scale(n,n),t==="K"?_r(i,[[0,-17],[13,0],[0,17],[-13,0]],e):t==="Q"?ie(i,"M0 15 C-20 0 -15 -15 -6 -14 C-2 -14 0 -9 0 -7 C0 -9 2 -14 6 -14 C15 -15 20 0 0 15Z",e):ie(i,"M0 -17 C5 -8 16 -2 15 6 C14 13 5 12 2 7 C2 12 4 15 6 17 L-6 17 C-4 15 -2 12 -2 7 C-5 12 -14 13 -15 6 C-16 -2 -5 -8 0 -17Z",e),i.restore()}function ef(){let i=yr(1280,364),t=i.getContext("2d");return mx.forEach((e,n)=>{t.save(),t.translate(n*256,0),t.beginPath(),t.rect(0,0,256,364),t.clip(),Ya(t,e),t.restore()}),i}var nf={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[1,-1],[-1,1]],5:[[-1,-1],[1,1],[1,-1],[-1,1],[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]},Mr=(i,t="#f4ead2",e="#1b1412")=>`<svg viewBox="-50 -50 100 100"><rect x="-46" y="-46" width="92" height="92" rx="16" fill="${t}"/>${nf[i].map(([n,s])=>`<circle cx="${n*24}" cy="${s*24}" r="10.5" fill="${e}"/>`).join("")}</svg>`;function sf(i,t,e,n,s,r,a){i.save(),i.translate(e,n),i.scale(s/100,s/100),r&&(i.beginPath(),i.roundRect(-47,-47,94,94,15),i.fillStyle=r,i.fill());for(let[o,l]of nf[t])Ae(i,o*25,l*25,11,a);i.restore()}function rf(){let i=yr(384,64),t=i.getContext("2d");t.fillStyle="#e2c692",t.fillRect(0,0,384,64);for(let e=1;e<7;e++){let n=e*64-32,s=t.createRadialGradient(n,32,14,n,32,46);s.addColorStop(0,"#0000"),s.addColorStop(1,"#6a431888"),t.fillStyle=s,t.fillRect(n-32,0,64,64),sf(t,e,n,32,60,0,"#24140d")}return i}function af(){let i=yr(512,128),t=i.getContext("2d");t.fillStyle="#d9b64a",t.fillRect(0,0,512,128);for(let e of[0,256])t.strokeStyle="#3a2412",t.lineWidth=5,t.strokeRect(e+12,8,232,112),t.fillStyle="#3a2412",t.font=xr(38),t.textAlign="center",t.textBaseline="middle",t.fillText("POISON",e+128,98),Ae(t,e+128,42,25,"#3a2412"),t.fillRect(e+114,58,28,18),Ae(t,e+118,42,7,"#d9b64a"),Ae(t,e+138,42,7,"#d9b64a"),_r(t,[[e+128,50],[e+124,58],[e+132,58]],"#d9b64a");return i}function Za(i=512,t=256){let e=yr(i,t),n=e.getContext("2d"),s=(r,a,o)=>{n.font=xr(a);let l=n.measureText(r).width;l>o&&(n.font=xr(Math.floor(a*o/l)))};return{c:e,set(r){n.clearRect(0,0,i,t),n.textAlign="center",n.textBaseline="middle";for(let a of r){if(a.dice){a.dice.forEach((o,l)=>sf(n,o,a.x+l*a.gap,a.y,a.s,a.hot?.[l]?"#7dff9a":"#fff6e0","#1b1412"));continue}n.save(),n.translate(a.x??i/2,a.y),a.slant&&n.transform(1,0,-.18,1,0,0),s(a.t,a.s,a.max||i*.92),a.r&&(n.textAlign="right"),a.glow&&(n.shadowColor=a.glow,n.shadowBlur=18),n.fillStyle=a.c||"#fff3dc",n.fillText(a.t,0,0),a.glow&&n.fillText(a.t,0,0),n.restore()}}}}var of=i=>{let t=yr(256,364),e=t.getContext("2d");return Ya(e,i),t.toDataURL("image/png")};var ce={card:3.4,deal:2.1,shake:2.7,play:1.7,bid:1.7,call:1.4,flip:.45,hold:3.4,cup:1.05,sum:2.6,take:1.5,wait:2.6,click:1.7,bang:3.6,grab:1,gulp:1.5,sip:1.4,poison:3.4};function br(i,t){switch(i.e){case"deal":return t==="deck"?(i.round===1?6.4:0)+ce.card+ce.deal:ce.shake;case"play":return ce.play;case"bid":return ce.bid;case"call":return ce.call;case"reveal":return i.cards?i.cards.length*ce.flip+.5+ce.hold:Object.keys(i.hands).length*ce.cup+ce.sum;case"shot":return ce.take+ce.wait+(i.dead?ce.bang:ce.click);case"drink":return ce.grab+ce.gulp+(i.dead?ce.poison:ce.sip);case"end":return 10;default:return 0}}var Be=(i,t,e,n,s,r,a)=>[(i-2)/30,(t-.5)*2.053*n,(.5-e)*1.155*n,-n,...s,...r,...a],wr={close:.35,turned:.6,open:.955,down:1.43,lay:.28,drop:1.5,hand:[Be(2,.775,.99,.4,[-.45,.55,-.7],[-.35,-.75,-.55],[.55,.6,.7,.35]),Be(5,.75,.92,.41,[-.46,.6,-.65],[-.5,-.55,-.67],[.52,.56,.62,.15]),Be(8,.72,.84,.42,[-.48,.62,-.62],[-.55,-.42,-.72],[.45,.5,.56,.1]),Be(11,.68,.76,.435,[-.56,.55,-.62],[-.42,-.48,-.77],[.48,.52,.58,.22]),Be(14,.64,.62,.465,[-.68,.38,-.63],[-.28,-.62,-.73],[.72,.78,.86,.62]),Be(18,.6,.43,.5,[-.85,.15,-.5],[-.08,-.9,-.42],[.85,.95,1.05,.72]),Be(20,.625,.425,.505,[-.77,.33,-.55],[-.3,-.84,-.36],[.88,1.05,1.15,.7]),Be(21,.665,.475,.5,[-.7,.45,-.55],[-.62,-.62,.25],[.88,1.15,1.25,.66]),Be(22.5,.73,.61,.475,[-.8,.35,-.45],[-.46,-.44,.72],[.88,1.25,1.35,.62]),Be(24,.775,.73,.455,[-.9,.18,-.36],[-.32,-.28,.88],[.86,1.32,1.4,.6]),Be(27,.785,.81,.45,[-.97,.1,-.16],[-.12,-.04,.99],[.84,1.36,1.42,.58]),Be(29,.755,.775,.465,[-.86,.2,-.45],[-.42,-.04,.88],[.8,1.36,1.42,.5]),Be(30.5,.71,.7,.495,[-.66,.28,-.7],[-.68,.1,.72],[.64,1.22,1.32,.3]),Be(32,.668,.62,.53,[-.44,.26,-.86],[-.86,.14,.48],[.52,.95,1.05,.1]),Be(34,.645,.575,.575,[-.34,.22,-.92],[-.9,.18,.38],[.36,.44,.52,-.04]),Be(39,.64,.555,.585,[-.32,.2,-.93],[-.92,.16,.36],[.3,.34,.42,-.06]),Be(44,.645,.575,.57,[-.28,.24,-.93],[-.94,.06,.3],[.36,.42,.5,.04]),Be(50,.72,.8,.46,[-.25,.28,-.93],[-.55,-.8,-.1],[.5,.6,.7,.25])],tilt:[[.6,0],[.7,.1],[.77,.45],[.85,.58],[.9,.5],[.955,.15]],head:[[0,0],[.2,-.012],[.3,-.05],[.43,-.1],[.55,-.112],[.66,-.108],[.74,-.045],[.8,0],[.9,0],[1.05,-.035],[1.2,-.04],[1.4,-.03],[1.6,0]]},We={close:.44,side:.82,open:1,lay:1.36,drop:1.5,hand:[[0,-.17,.842,.34,.3,-.06,1,0,-1,0,.42,.5,.6,.3],[.14,-.165,.93,.36,.48,.25,.84,.08,-.95,.2,.34,.4,.5,.2],[.3,-.1,1.09,.345,.84,.2,.42,-.02,-.9,-.42,.3,.34,.42,.12],[.44,-.03,1.155,.33,.93,-.1,.26,-.1,-.86,-.5,.62,.66,.74,.62],[.58,-.07,1.2,.33,.86,.22,.22,-.06,-.7,-.7,.8,.95,1.05,.72],[.7,-.21,1.165,.29,.55,.68,.22,.4,-.2,-.88,.86,1.05,1.15,.7],[.82,-.32,1.075,.24,.12,.92,.34,.55,.22,-.8,.88,1.12,1.22,.66],[.92,-.31,.985,.32,.1,.42,.9,.7,.66,-.3,.74,1,1.1,.45],[1,-.25,.935,.47,.2,.18,.96,.5,.85,-.2,.42,.55,.66,.1],[1.1,-.19,.925,.58,.26,.12,.95,.3,.95,-.12,.12,.16,.26,-.08],[1.24,-.18,.93,.6,.22,.1,.97,.24,.97,-.1,.16,.22,.34,-.08],[1.4,-.18,.935,.575,.22,.1,.97,.3,.95,-.1,.24,.32,.44,0],[1.54,-.2,.93,.46,.28,.06,.95,.86,.2,-.2,.36,.44,.54,.18],[1.7,-.17,.85,.35,.3,-.06,1,0,-1,0,.42,.5,.6,.3]],body:[[0,.05,0,0],[.44,.08,.05,0],[.82,-.05,-.26,-.03],[1,.2,-.02,0],[1.14,.4,.16,.03],[1.4,.34,.13,.03],[1.7,.06,0,0]]};function Ds(i,t){let e=i.length;if(t<=i[0][0])return i[0].slice(1);if(t>=i[e-1][0])return i[e-1].slice(1);let n=0;for(;i[n+1][0]<t;)n++;let s=i[n],r=i[n+1],a=r[0]-s[0],o=(t-s[0])/a,l=i[n-1],c=i[n+2],h=o*o,u=(f,d,g,v)=>{if(!f||!g)return 0;let m=(d[v]-f[v])/(d[0]-f[0]),p=(g[v]-d[v])/(g[0]-d[0]);return m*p<=0?0:(m*(g[0]-d[0])+p*(d[0]-f[0]))/(g[0]-f[0])};return s.slice(1).map((f,d)=>{let g=d+1,v=u(l,s,r,g)*a,m=u(s,r,c,g)*a;return s[g]*(1+2*o)*(1-o)**2+v*o*(1-o)**2+r[g]*h*(3-2*o)+m*h*(o-1)})}Ft.tonemapping_pars_fragment=Ft.tonemapping_pars_fragment.replace("color = AgXOutsetMatrix * color;",`color = pow(max(color, vec3(0.)), vec3(1.22)); float agl = dot(color, vec3(.2126, .7152, .0722)); color = agl + 1.06 * (color - agl);
	color = AgXOutsetMatrix * color;`);var lf=Symbol("snap"),Qt=.8,Ut=(i=0,t=0,e=0,n="YXZ")=>new Ot().setFromEuler(new Qe(i,t,e,n)),cf=E(0,1,0),Le=Math.PI/2,xx={at:[.074,-.004,.0235],turn:.42,tilt:.08},ri=.088,ze=ri*364/256,tn=(i=0,t=!1)=>Ut(0,i).multiply(Ut(t?-Le:Le)),yx=i=>i.players.map(t=>t.id),Se=(i,t)=>i+Math.random()*(t-i),hf=(i,t,e,n=0)=>(i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float gl=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=mix(gl*vec3(1.45,.90,.46),outgoingLight,${t.toFixed(2)})*${e.toFixed(2)};outgoingLight/=1.+${n.toFixed(2)}*gl;
#include <opaque_fragment>`)},i),Rc={falcon:{b:[.13,.015,.05,0],R:[[-.19,.842,.37],[.22,-.05,1],[0,-1,0],"rest"]},camel:{b:[-.13,.05,-.06,.05],R:[[-.25,.842,.27],[.12,-.05,1],[0,-1,0],"flat"]},hyena:{b:[.3,-.07,.06,-.07],R:[[-.155,1.065,.365],[.1,.92,-.36],[.62,-.2,-.76],[.95,1.05,1.15,.35,.35]],e:[.28,-1,.12]},fennec:{b:[.1,.03,-.07,.03],R:[[-.055,.858,.385],[.96,-.05,.2],[0,-1,.05],"flat"]}},Us={K:0,Q:1,A:2,J:3,back:4},Lc={K:"KINGS",Q:"QUEENS",A:"ACES"},$a=class{constructor(){this.p=E(0,0,0),this.q=new Ot,this.s=1,this.face=4,this.tint=[0,0,0,0],this.b=0,this.vis=!1,this.w=null,this.goal=null}set(t,e,n=1){return this.p.copy(t),this.q.copy(e),this.s=n,this.w=null,this.goal=null,this.vis=!0,this}to(t,e=.3,{arc:n=0,delay:s=0,ease:r="io",spin:a=0}={}){return this.w={p:null,q:null,s:this.s,t:-s,dur:e,arc:n,f:si[r],spin:a},this.goal=t,this.vis=!0,this}step(t){if(!this.goal)return;let e=typeof this.goal=="function"?this.goal():this.goal,n=this.w;if(!e)return;if(!n){this.p.copy(e.p),this.q.copy(e.q),this.s=e.s??1;return}if(n.t+=t,n.t<0)return;n.p||(n.p=this.p.clone(),n.q=this.q.clone(),n.s=this.s);let s=Xt(n.t/n.dur,0,1),r=n.f(s);this.p.lerpVectors(n.p,e.p,r),this.p.y+=Math.sin(Math.PI*s)*n.arc,this.q.slerpQuaternions(n.q,e.q,r),n.spin&&this.q.multiply(Ut(0,0,n.spin*(1-r))),this.s=Cn(n.s,e.s??1,r),s>=1&&(this.w=null,typeof this.goal!="function"&&(this.goal=null))}},Ja=class{constructor(t,e,n){this.ui=e,this.snd=n;let s=this.r=new Aa({canvas:t,antialias:!0,powerPreference:"high-performance"});s.toneMapping=uc,s.toneMappingExposure=1.7,s.shadowMap.enabled=!0,s.shadowMap.type=hc,s.info.autoReset=!0,this.sc=new Es,this.sc.background=new kt(722694),this.sc.fog=new Ea(853254,4.2,11),this.cam=new Ne(56,1,.04,30),this.dpr=this.full=Math.min(devicePixelRatio||1,2),this.cq={p:E(1.7,2,2.2),l:E(0,.7,0),f:50,r:0},this.base={p:E(1.7,2,2.2),q:new Ot},this.halfH=this.halfW=.47,this.ct=null,this.view="menu",this.drag={x:0,y:0,on:!1,man:0,keep:!1},this.hd={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0},this.hV={},this.head(),this.kick=0,this.time=0,this.rate=1,this.waits=[],this.epoch=0,this.seats={},this.cards=Array.from({length:48},()=>new $a),this.held={},this.pile=[],this.sel=new Set,this.lookOn=!1,this.queue=[],this.busy=null,this.fps=60,this.slow=0,this.data={},this.lobbyR={},this.v=null,this.me=null,this.peek=0}async load(t){let e=0,n=w=>t?.(e+=w),s=(w,b)=>Qu("assets/"+w+".webp",b,n),r={repeat:!0},[a,o,l,c,h,u,f,d,g,v,m,p]=await Promise.all([Xa("assets/room.bin",n),Xa("assets/props.bin",n),Xa("assets/gun.bin",n),s("gun",{flip:!0,aniso:8}),s("gunr",{srgb:!1}),s("brick",r),s("plank",r),s("plaster",r),s("paint",r),s("posters"),s("light",{aniso:1}),s("table",{aniso:8}),document.fonts?.load("700 40px Oswald").catch(()=>0)]);m.channel=1;let _={brick:u,plank:f,wood:f,plaster:d,paint:g,poster:v};this.room=new Ze;for(let w in a){let b=w==="glow"?new on({vertexColors:!0}):new on({map:_[w],vertexColors:!0,lightMap:m,lightMapIntensity:6*Math.PI});w==="glow"?b.color.setScalar(2.6):hf(b,w==="plaster"?.85:.55,1.05,1.6);let P=new oe(a[w],b);P.matrixAutoUpdate=!1,this.room.add(P)}return this.sc.add(this.room),this.maps=_,this.P=o,this.gunK={...l,map:c,rough:h},this.lights(),this.things(p),this.build(),await Promise.all(["falcon","camel","hyena","fennec","oryx"].map(async w=>{this.data[w]=await qu(await Ku("assets/"+w+".bin",n))})),this.band(),this.resize(),this.warm(),this}lights(){let t=this.sc,e=this.spot=new Ba(16758904,30,7,1,.85,1.6);e.position.set(-.74,2.12,-.18),e.target.position.set(0,.7,0),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.camera.near=.6,e.shadow.camera.far=4,e.shadow.bias=-9e-4,e.shadow.normalBias=.003,e.shadow.radius=2.6,t.add(e,e.target);let n=this.teal=new wi(6280908,.34);n.position.set(-3,1.8,-3.2);let s=this.red=new wi(16730676,.4);s.position.set(3,1.9,-2.6);let r=this.key=new wi(16757891,.38);r.position.set(.4,2.2,3),t.add(n,s,r,new hr(16758928,5905428,.3));let a=new Es,o=(c,h,u,f,d,g,v)=>{let m=new oe(new Oe(g,v),new on({color:new kt(c).multiplyScalar(h),side:2}));m.position.set(u,f,d),m.lookAt(0,0,0),a.add(m)};a.background=new kt(1837832),o("#ffb070",9,0,4,0,3,3),o("#48c8c0",3,-4,1.5,-3,2,3),o("#ff3a28",3,4,1.2,-3,2,2),o("#ffa060",1.2,0,1,5,5,2);let l=new As(this.r);this.sc.environment=l.fromScene(a,.03).texture,this.sc.environmentIntensity=.5,l.dispose()}std(t={}){return new je({vertexColors:!0,map:this.maps.paint,roughness:.72,...t})}things(t){let e=this.P,n=this.sc,s=(K,vt,wt={})=>{let Yt=new oe(K,vt);return Yt.castShadow=wt.cast??!0,Yt.receiveShadow=wt.recv??!0,n.add(Yt),Yt};this.play=new Ze,n.add(this.play);let r=this.std({map:this.maps.wood,roughness:.6,envMapIntensity:.6});this.tbl=s(e["table.wood"],r);let a=new Ua(.986,72);this.top=s(a,hf(new je({map:t,roughness:.92,envMapIntensity:.1,color:7226402}),.98,1),{cast:!1}),this.top.rotation.x=-Le,this.top.position.y=Qt,this.chairs=new Hi(e["chair.wood"],r,4),this.chairs.castShadow=this.chairs.receiveShadow=!0,this.chairs.frustumCulled=!1,n.add(this.chairs);let o=this.blob=new Hi(new Oe(.95,.95).rotateX(-Le),new on({map:Xi([[0,"#000c"],[.45,"#0008"],[1,"#0000"]]),transparent:!0,depthWrite:!1,fog:!1}),4);o.frustumCulled=!1,n.add(o),this.G={gun:this.gunK["gun.metal"],grip:this.gunK["gun.wood"],bottle:dr([e["bottle.metal"],e["bottle.paint"]]),cup:e["cup.paint"],label:e["label.paint"],guitar:dr([e["guitar.wood"],e["guitar.paint"]])},this.M={gun:new je({map:this.gunK.map,roughnessMap:this.gunK.rough,metalness:.82,envMapIntensity:1.7}),grip:new je({map:this.gunK.map,roughnessMap:this.gunK.rough,envMapIntensity:.6}),bottle:this.std({map:null,roughness:.16,metalness:.1,envMapIntensity:1.6}),cup:this.std({roughness:.55}),label:null};let l=On(af());l.wrapS=Qn;let c=this.G.label,h=c.attributes.position,u=c.attributes.uv;for(let K=0;K<h.count;K++)u.setXY(K,0,0);this.G.label=new lr(.0327,.0327,.046,22,1,!0),this.G.label.translate(0,.037,0),this.M.label=new je({map:l,roughness:.8});let f=ri/2,d=ze/2,g=.006,v=[0,4e-4,.0014,.0032,g];for(let K=1;K<8;K++)v.push(g+(ze-2*g)*K/8);v.push(ze-g,ze-.0032,ze-.0014,ze-4e-4,ze);let m=[],p=[],_=[-1,-.6,0,.6,1];v.forEach((K,vt)=>{let wt=Math.max(0,g-Math.min(K,ze-K)),Yt=f-g+Math.sqrt(g*g-wt*wt);for(let U of _)m.push(U*Yt,K-d,0);if(vt)for(let U=0;U<4;U++){let ye=(vt-1)*5+U,Zt=vt*5+U;p.push(ye,ye+1,Zt+1,ye,Zt+1,Zt)}});let w=new be;w.setAttribute("position",new Me(m,3)),w.setAttribute("uv",new Me(new Array(m.length/3*2).fill(0),2)),w.setIndex(p),w.computeVertexNormals();let b=w.clone().rotateY(Math.PI),P=(K,vt)=>{let wt=K.attributes.position,Yt=K.attributes.uv,U=new Float32Array(wt.count).fill(vt);for(let ye=0;ye<wt.count;ye++)Yt.setXY(ye,(vt?-wt.getX(ye):wt.getX(ye))/ri+.5,wt.getY(ye)/ze+.5),wt.setZ(ye,vt?-5e-4:5e-4);return K.setAttribute("side",new $t(U,1)),K},A=dr([P(w,0),P(b,1)]),I=this.cards.length;this.aF=new ei(new Float32Array(I),1),this.aT=new ei(new Float32Array(I*4),4),A.setAttribute("aFace",this.aF),A.setAttribute("aTint",this.aT),this.aB=new ei(new Float32Array(I),1),A.setAttribute("aBend",this.aB);let T=new je({map:On(ef(),{aniso:8}),color:13616828,roughness:.8,envMapIntensity:.3});T.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
attribute float side,aFace,aBend;attribute vec4 aTint;varying vec4 vT;`).replace("#include <beginnormal_vertex>",`vec3 objectNormal=normalize(vec3(0.,aBend*position.y*${(8/ze/ze).toFixed(1)},1.))*sign(normal.z);`).replace("#include <begin_vertex>",`vec3 transformed=position;transformed.z+=aBend*(1.-position.y*position.y*${(4/ze/ze).toFixed(1)});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.994+.003+(side<.5?aFace:4.))/5.,uv.y);vT=aTint;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
float lu=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,vT.rgb*(lu*.9+.1),vT.a);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(vT.a*.42+.10*(1.-smoothstep(.95,1.5,length(vViewPosition))));`).replace("#include <opaque_fragment>",`float cl=dot(outgoingLight,vec3(.3,.55,.15))/max(.02,dot(diffuseColor.rgb,vec3(.3,.55,.15)));outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(1.16,1.07,.90)*cl,.86);
#include <opaque_fragment>`)},this.cardM=new Hi(A,T,I),this.cardM.castShadow=this.cardM.receiveShadow=!0,this.cardM.frustumCulled=!1,n.add(this.cardM);let x=new Vi(.021,.021,.021),y=x.attributes.uv,C=[3,4,1,6,2,5];for(let K=0;K<6;K++)for(let vt=0;vt<4;vt++)y.setX(K*4+vt,(C[K]-1+y.getX(K*4+vt))/6);this.dice=new Hi(x,new je({map:On(rf()),roughness:.5}),20),this.dice.castShadow=!0,this.dice.frustumCulled=!1,n.add(this.dice);let B=(K,vt)=>{let wt=new oe(K,new on({transparent:!0,depthWrite:!1,fog:!1,...vt}));return wt.visible=!1,n.add(wt),wt},L=Object.assign(document.createElement("canvas"),{width:512,height:512}),D=L.getContext("2d");D.strokeStyle="#fff",D.lineWidth=7,D.shadowColor="#fff",D.shadowBlur=9,D.beginPath(),D.arc(256,256,232,0,7),D.stroke(),this.ring=B(new Oe(.92,.92).rotateX(-Le),{map:On(L)}),this.ring.position.y=Qt+.0022;let Z=new be;Z.setAttribute("position",new Me([-.045,0,.425,.045,0,.425,0,0,.475],3)),Z.setAttribute("uv",new Me([0,0,0,0,0,0],2)),this.arrow=B(Z,{side:2}),this.arrow.position.y=Qt+.0024,this.ringC=new kt(16773336),this.txt=Za(512,256),this.txtM=B(new Oe(.76,.38).rotateX(-Le),{map:On(this.txt.c),toneMapped:!1}),this.txtM.position.y=Qt+.0026,this.big=Za(768,128),this.bigM=B(new Oe(.66,.11),{map:On(this.big.c),side:2,toneMapped:!1});let G=Object.assign(document.createElement("canvas"),{width:256,height:256}),tt=G.getContext("2d");tt.fillStyle="#5a0d12";for(let K=0;K<26;K++){let vt=Math.random()*6.3,wt=Math.random()**1.6*100,Yt=26*(1-wt/120)+4;tt.beginPath(),tt.arc(128+Math.cos(vt)*wt,128+Math.sin(vt)*wt,Yt,0,7),tt.fill()}tt.beginPath(),tt.arc(128,128,52,0,7),tt.fill(),this.stainT=On(G),this.under=[0,1,2].map(()=>B(new Oe(ri*1.5,ze*1.4).rotateX(-Le),{map:Xi([[0,"#000d"],[.45,"#0009"],[1,"#0000"]])})),this.flash=B(new Oe(.5,.5),{map:Xi([[0,"#fff"],[.2,"#ffe9a8"],[.5,"#ff9a30a0"],[1,"#ff600000"]]),blending:Mi,toneMapped:!1}),this.flash.material.depthTest=!1;let V=Xi([[0,"#ff6a4ac0"],[.25,"#ff3a2460"],[.6,"#ff20101c"],[1,"#ff000000"]]),j=new on({map:V,transparent:!0,depthWrite:!1,blending:Mi,fog:!1}),ft=[[-1.75,2,-4.1,0,1.5],[1.62,2,-4.1,0,1.5],[3.55,2,-4.1,0,1.3],[-3.92,2,-1.2,1,1.4],[3.92,2,-1,-1,1.4],[3.92,2,1.4,-1,1.4],[-.95,2,3.72,2,1.5],[1.9,2,3.72,2,1.5]].map(([K,vt,wt,Yt,U])=>new Oe(U,U).rotateY(Yt===2?Math.PI:Yt*Le).translate(K,vt,wt));ft.push(new Oe(2.6,.55).translate(.15,2.33,-4.2)),this.halo=new oe(dr(ft),j),n.add(this.halo);let Rt=new oe(new lr(.24,1.25,1.35,28,1,!0).translate(0,1.4,0),new fn({transparent:!0,depthWrite:!1,side:2,blending:Mi,vertexShader:"varying float h;varying vec3 n,e;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float h;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6);gl_FragColor=vec4(vec3(1.,.62,.34)*f*pow(h,1.7)*.115,1.);}"}));n.add(Rt),this.cone=Rt;let Bt=new oe(new Na(.064,20,14).scale(1,1.12,1),new on({color:16768164,toneMapped:!1,fog:!1}));Bt.position.set(0,2.118,0);let J=new Ra(new rr({map:Xi([[0,"#ffd9a0c0"],[.18,"#ffb06060"],[.55,"#ff804018"],[1,"#ff600000"]]),transparent:!0,depthWrite:!1,blending:Mi,fog:!1}));J.scale.setScalar(.72),J.position.set(0,2.09,0),this.bulb=new Ze,this.bulb.add(Bt,J),n.add(this.bulb);let at=70,q=new Float32Array(at*3);for(let K=0;K<at;K++){let vt=Math.random()*6.3,wt=Math.sqrt(Math.random())*1.1;q.set([Math.cos(vt)*wt,Se(.9,2),Math.sin(vt)*wt],K*3)}let H=new be;H.setAttribute("position",new $t(q,3)),this.dust=new La(H,new or({map:Xi([[0,"#fff"],[1,"#fff0"]],32,32),color:16763024,size:.011,transparent:!0,opacity:.32,depthWrite:!1,blending:Mi})),n.add(this.dust);let it=new Oe(14,14).rotateX(-Le),ht=it.attributes.uv;for(let K=0;K<ht.count;K++)ht.setXY(K,ht.getX(K)*9,ht.getY(K)*9);this.floor=new oe(it,new je({map:this.maps.plank,color:12608586,roughness:.7,envMapIntensity:.2})),this.floor.position.y=-20,this.floor.receiveShadow=!0,n.add(this.floor)}build(){this.menuCards()}band(){let t=Wa({map:this.data.oryx.map,normalMap:this.data.oryx.nrm,roughness:.85,color:10128e3,envMapIntensity:.3}),e=this.oryx=new Fn(this.data.oryx,{mat:t});e.mesh.castShadow=!1,e.root.position.set(-1.42,0,-2.95),e.root.rotation.y=.42,this.sc.add(e.root),e.v.y=-.27,e.v.lean=.16,e.v.pitch=.42,e.v.yaw=.3;let n=new oe(this.G.guitar,this.std({map:this.maps.wood,roughness:.45,color:11575440}));e.root.add(n),n.position.set(-.06,.93,.235),n.rotation.set(-.12,-.12,.32),this.gtr=n,e.move("L",()=>qi(E(.42+Math.sin(this.time*.7)*.03,1.045,.25),E(-.35,.75,.45),E(-.55,.3,-.6),[1,1.05,1.1,.4]),0),e.move("R",()=>{let s=Math.sin(this.time*6.2)*(.5+.5*Math.sin(this.time*.8));return qi(E(-.235,.965+s*.028,.315),E(.85,-.45+s*.16,.1),E(.3,.8,.3),[.8,.9,1,.6])},0)}mesh(t,e=!0){let n=new oe(this.G[t],this.M[t]);if(n.castShadow=e,n.receiveShadow=!0,t==="bottle"&&n.add(new oe(this.G.label,this.M.label)),t==="gun"){let s=new oe(this.G.grip,this.M.grip);s.castShadow=e,s.receiveShadow=!0,n.add(s)}return n}menuCards(){if(this.free(),[[-.16,.22,.3,"Q"],[-.09,.235,.1,"K"],[-.02,.24,-.08,"A"],[.05,.235,-.26,"J"],[.12,.22,-.42,"K"],[.34,-.28,1.1,"back"],[.37,-.25,1.25,"back"],[-.4,-.3,2.2,"back"],[-.38,-.27,2.5,"A"]].forEach(([e,n,s,r],a)=>{let o=this.cards[a];o.face=Us[r],o.set(E(e,Qt+.002+a*.0012,n),tn(s,r!=="back"))}),!this.menuG){let e=this.menuG=new Ze,n=(s,r,a,o)=>{let l=this.mesh(s);l.position.set(r,Qt+(s==="gun"?.025:0),a),s==="gun"&&l.quaternion.copy(Ut(0,o).multiply(Ut(0,0,Le))),e.add(l)};n("gun",.28,.12,.8),n("cup",-.52,.1,0),n("cup",.1,-.55,0),n("bottle",-.44,-.02,.4),n("bottle",.5,-.18,0),this.sc.add(e)}}free(){for(let t of this.cards)t.vis=!1,t.goal=t.w=null,t.tint=[0,0,0,0],t.b=0,t.face=4,t.s=1;this.held={},this.pile=[],this.sel.clear(),this.used=0}take(){let t=this.cards.find(e=>!e.vis);return t&&(t.vis=!0,t.face=4,t.tint=[0,0,0,0],t.s=1),t||new $a}w(t){return new Promise((e,n)=>this.waits.push({t:this.time+t,ok:e,no:n}))}cut(){this.epoch++,this.cur=null,this.rate=1,this.ff=-1;let t=this.waits;this.waits=[];for(let e of t)e.no(lf)}get SEAT(){return this.port?1.27:1.44}names(t){this.info={};for(let e of[...t.seats,...t.wait])this.info[e.id]=e}layout(){let t=this.ids||[],e=t.length,n=this.port,s=t.indexOf(this.me),r=s<0?e+(e<4?1:0):e,a=n?103:98,o={2:[180],3:[-a,a],4:[-a,180,a]},l=this.SEAT,c=this.view==="menu"?1:n?1.06:1.2;this.ring.scale.setScalar(n?1.12:1.2),this.arrow.scale.setScalar(n?1.12:1.2),this.tbl.scale.set(c,1,c),this.top.scale.set(c,c,1);let h={};t.forEach((g,v)=>{let m=s<0?e<4?v+1:v:(v-s+e)%e;h[g]=m===0?0:o[Math.max(2,r)][m-1]*Math.PI/180});let u=new Lt,f=new Lt().makeScale(0,0,0),d=0;for(let g of t){let v=this.seats[g];if(!v)continue;v.a=h[g],v.g.position.set(Math.sin(v.a)*l,0,Math.cos(v.a)*l),v.g.rotation.y=v.a+Math.PI,v.g.updateMatrixWorld(!0);let m=g===this.me&&this.view!=="win"&&this.view!=="spec";u.compose(v.g.localToWorld(E(0,0,-0)),Ut(0,v.a),E(1,1,1)),this.chairs.setMatrixAt(d,m?f:u),this.blob.setMatrixAt(d,m?f:u.clone().setPosition(v.g.position.x,.012,v.g.position.z)),d++}if(this.view==="menu")for(let[g,v]of[[.5,1.32],[2.3,1.25],[3.9,1.3],[5.35,1.5]])u.compose(E(Math.sin(g)*v,0,Math.cos(g)*v),Ut(0,g+(g>5?.5:0)),E(1,1,1)),this.chairs.setMatrixAt(d,u),this.blob.setMatrixAt(d,u.clone().setPosition(Math.sin(g)*v,.012,Math.cos(g)*v)),d++;else if(e<4)for(let g of e===2?[-1,1]:[2]){let v=g*Le,m=l+.06;u.compose(E(Math.sin(v)*m,0,Math.cos(v)*m),Ut(0,v+(g===2?0:g*.12)),E(1,1,1)),this.chairs.setMatrixAt(d,u),this.blob.setMatrixAt(d,u.clone().setPosition(Math.sin(v)*m,.012,Math.cos(v)*m)),d++}for(;d<4;d++)this.chairs.setMatrixAt(d,f),this.blob.setMatrixAt(d,f);this.chairs.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0}at(t,e,n,s,r=E()){return this.seats[t].g.localToWorld(r.set(e,n,s))}clearSeats(){for(let t of Object.values(this.seats)){t.rig.mesh.skeleton.dispose(),t.fp?.mesh.skeleton.dispose(),t.strip?.m.material.map.dispose(),this.sc.remove(t.g,t.stain),t.strip&&this.sc.remove(t.strip.m);for(let e of t.own)this.sc.remove(e)}this.seats={},this.ids=[]}mat(t){let e=this.data[t];if(e.mat)return e.mat;let n=e.mat=Wa({map:e.map,normalMap:e.nrm,roughness:.8,envMapIntensity:.45}),s=n.onBeforeCompile;return n.onBeforeCompile=r=>{s(r),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float rm=1.-saturate(dot(normal,normalize(vViewPosition)));rm*=rm*rm;outgoingLight+=rm*(diffuseColor.rgb+.03)*mix(vec3(.30,.95,.90),vec3(1.5,.55,.32),smoothstep(-.5,.4,normal.x))*(.5+.5*normal.y)*.9;
#include <opaque_fragment>`)},n}game(t,e,n){this.names(e),this.me=t.players.some(s=>s.id===n)?n:null,this.clearSeats(),this.free(),this.menuG&&(this.menuG.visible=!1),this.mode=t.mode,this.ids=yx(t),this.v=t,this.won=null;for(let s of t.players){let r=new Ze,a=this.info[s.id]?.ch||"falcon",o=this.seats[s.id]={id:s.id,g:r,own:[],alive:s.alive,bottles:[]};this.sc.add(r),o.rig=new Fn(this.data[a],{mat:this.mat(a)}),r.add(o.rig.root),s.id===this.me&&(o.fp=new Fn(this.data[a],{arms:!0,mat:this.mat(a)}),r.add(o.fp.root),o.rig.root.visible=!1);let l=c=>(o.own.push(c),this.sc.add(c),c);if(t.mode==="deck")o.gun=l(this.mesh("gun"));else{o.cup=l(this.mesh("cup")),o.cup.userData.k={x:0,y:0,z:0,r:0};for(let u=0;u<s.bottles;u++)o.bottles.push(l(this.mesh("bottle")));let c=Za(640,136),h=new oe(new Oe(.47,.1),new on({map:On(c.c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));h.visible=!1,this.sc.add(h),o.strip={b:c,m:h}}}this.setView("play",0),this.head({}),Object.assign(this.hd,{yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0}),this.hV={},this.layout();for(let s of Object.values(this.seats))this.idle(s,0),this.rest(s),s.alive||this.slump(s,0)}near(t){return t.fp&&!this.port&&!this.third(t)?.1:0}R(t){return t.fp&&!this.third(t)?t.fp:t.rig}third(t){return!t.fp||this.view==="spec"||this.view==="win"}both(t,e){e(t.rig),t.fp&&e(t.fp)}gunRest(t){let e=t.gun,n=t.fp;e.position.copy(this.at(t.id,n?-.33:-.34,Qt+.0255,n?.56:.43)),e.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(Ut(0,Math.PI+(n?-.5:-.45))).multiply(Ut(0,0,-Le))}rest(t){t.gun&&!t.gunHeld&&(this.sc.add(t.gun),this.gunRest(t)),t.cup&&this.cup(t),t.bottles.forEach((e,n)=>{e!==t.sip&&(e.position.copy(this.at(t.id,-.37-(n?.085:0),Qt,(t.fp?.5:.4)+(n?.055:0))),e.quaternion.copy(Ut(0,t.a+2.9+n)))})}cup(t){let e=t.cup.userData.k;t.cup.position.copy(this.at(t.id,e.x,Qt+e.y,.43+this.near(t)+e.z)),t.cup.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(Ut(e.t||0)).multiply(Ut(0,0,e.r))}pose(t,e,n,s,r,a){let o=e==="L"?E().crossVectors(r,s):E().crossVectors(s,r);return qi(n,s,o,a)}idle(t,e=.45,n=!1){let s=(d,...g)=>this.pose(t,d,...g),r=E(0,-1,0);if(!t.alive)return;let a=this.mode==="deck",o=a&&this.held[t.id]?.length,l=Rc[this.info[t.id]?.ch]||Rc.falcon,[c,h,u,f]=l.b;if(t.rig.elbow=l.e||null,t.rig.to({lean:c,side:h,twist:u,roll:f,jaw:0,lid:0,ear:0},e),t.rig.move("R",s("R",E(...l.R[0]),E(...l.R[1]),E(...l.R[2]),l.R[3]),e,{arc:.02}),a?this.leftHand(t,e):t.rig.on!=="cup"&&t.rig.move("L",this.cupHand(t),e,{arc:.02}),t.rig.on=a?null:"cup",t.fp){let d=t.fp;d.elbow=null;let g=this.near(t);d.move("R",s("R",E(-.17,.848,.33+g*1.35),E(.38,-.08,1),r,"rest"),e,{arc:.02}),!n&&(a||d.on!=="cup")&&d.move("L",a?o?()=>this.fanHand(t):s("L",E(.2,.845,.32+g),E(-.35,-.08,1),r,"flat"):this.cupHand(t),e,{arc:a&&o&&this.raise?0:.02}),d.on=a?null:"cup"}}cupHand(t){let e=t.fp?.012:0,n=E(.055,.118+e,-.095),s=E(-.42,-.42,.8),r=E(-.2,-1,-.45);return()=>{let a=t.cup.userData.k,o=Ut(a.t||0).multiply(Ut(0,0,a.r)),l=Math.abs(a.r)>1.6,c=n.clone().applyQuaternion(o).add(E(a.x,Qt+a.y,.43+this.near(t)+a.z));return this.pose(t,"L",c,s.clone().applyQuaternion(o),r.clone().applyQuaternion(o),l?"claw":Math.abs(a.r)>.3?"tilt":"cup")}}lidHand(t){return()=>{let e=t.cup.userData.k,n=Ut(e.t||0).multiply(Ut(0,0,e.r)),s=E(0,1,0).applyQuaternion(n),r=E(.55,.3,.62);r.addScaledVector(s,-r.dot(s)).normalize();let a=E(0,-.012,0).applyQuaternion(n).add(E(e.x,Qt+e.y,.43+this.near(t)+e.z)).addScaledVector(r,-.085).addScaledVector(s,-.02);return this.pose(t,"R",a,r,s,"lid")}}fan(t,e,n){let s=this.base,r=this.port;if(n){let l=r?.46:.45,c=Xt(this.halfW*2*l*.86/(ri*3.1),.8,r?1.06:1.18),h=(t-(e-1)/2)*-.285-.1,u=.112*c,f=this.sel.has(t)?.028:0,d=(u+f)*Math.cos(h)-u,g=E((u+f)*-Math.sin(h)+(r?-.004:-.05)+(this.fanX||0),d*Math.cos(.16)-this.halfH*l*.3,-l-d*Math.sin(.16)+t*.0016),v=s.q.clone().multiply(Ut(-.16)).multiply(Ut(0,0,h));return{p:g.applyQuaternion(s.q).add(s.p),q:v,s:c}}let a=this.seats[this.me],o=(t-(e-1)/2)*.2;return{p:this.at(this.me,.13-o*.13,Qt+.004+t*.0011,.4+this.near(a)+.02*Math.cos(o*3)),q:Ut(0,a.a).multiply(tn(-.12+o)),s:1}}palm(){if(this.pm)return this.pm;let t=xx,e=Math.cos(t.tilt),n=Math.sin(t.tilt),s=Math.cos(t.turn),r=Math.sin(t.turn),a=[s*e,r,s*n],o=[-n,0,e];return this.pm={x:[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],y:a,z:o,o:t.at}}fanHand(t){let e=this.base,n=this.raise>.5,s=E(0,-1,0);if(!n)return this.pose(t,"L",E(.185,.85,.28+this.near(t)),E(-.33,-.05,1),s,"flat");let r=this.port,a=r?.46:.45,o=Xt(this.halfW*2*a*.86/(ri*3.1),.8,r?1.06:1.18),l=this.palm(),c=-ze/2*o,h=-.1,u=e.q.clone().multiply(Ut(-.16)).multiply(Ut(0,0,h)),f=E(1,0,0).applyQuaternion(u),d=E(0,1,0).applyQuaternion(u),g=E(0,0,1).applyQuaternion(u),v=.112*o,m=v*Math.cos(h)-v,p=E(v*-Math.sin(h)+(r?-.004:-.05)+(this.fanX||0),m*Math.cos(.16)-this.halfH*a*.3,-a-m*Math.sin(.16)).applyQuaternion(e.q).add(e.p).addScaledVector(d,c),_=T=>E(0,0,0).addScaledVector(f,l.x[T]).addScaledVector(d,l.y[T]).addScaledVector(g,l.z[T]),w=_(0),b=_(1),P=_(2),A=p.addScaledVector(w,-l.o[0]).addScaledVector(b,-l.o[1]).addScaledVector(P,-l.o[2]),I=t.g.quaternion.clone().invert();return this.pose(t,"L",t.g.worldToLocal(A),w.applyQuaternion(I),P.applyQuaternion(I),"mine")}cardsUp(t,e=.45){if(this.mode==="deck")for(let n of Object.values(this.seats)){let s=n.id===t;!n.alive||!this.third(n)||!!n.up===s||(n.up=s,this.held[n.id]?.length&&(s?this.own(n.id,e,.02):this.layOther(n,e),this.leftHand(n,e),this.snd.card(s?"fan":"lay",{at:e*(s?.7:.92),pan:this.pan(n),gain:s?.4:.5})))}}pan(t){return!t||t.id===this.me?0:Math.sin(t.a)*.7}layOther(t,e){let n=this.held[t.id],s=n.length,r=this.time,a=t.rig.B.handL,o=new Ot,l=a.matrixWorld.clone().invert(),c=o.setFromRotationMatrix(a.matrixWorld).clone().invert();n.forEach((h,u)=>{let f=h.p.clone().applyMatrix4(l),d=c.clone().multiply(h.q),g=h.s;h.to(()=>{let v=Xt((this.time-r)/Math.max(e,.01),0,1),m=Xt((v-.35)/.65,0,1),p=m*m*(3-2*m),_=this.hold(t,Math.max(0,this.held[t.id]?.indexOf(h)??u),this.held[t.id]?.length||s);if(p>=1)return _;let w=f.clone().applyMatrix4(a.matrixWorld).lerp(_.p,p);return w.y=Math.max(w.y,Qt+.004+u*.0011),{p:w,q:o.setFromRotationMatrix(a.matrixWorld).clone().multiply(d).slerp(_.q,p),s:Cn(g,1,p)}},.01)})}leftHand(t,e){let n=t.up&&this.held[t.id]?.length,s=(...r)=>this.pose(t,"L",...r);t.rig.move("L",n?s(E(.15,.945,.27),E(.12,.92,.2),E(-.09,.22,-1),"fan"):s(E(.19,.848,.31),E(-.3,-.06,1),E(0,-1,0),"flat"),e,{arc:.02})}hold(t,e,n){if(!t.up){let v=(e-(n-1)/2)*.2;return{p:this.at(t.id,.13-v*.13,Qt+.004+e*.0011,.42+.02*Math.cos(v*3)),q:Ut(0,t.a).multiply(tn(-.12+v)),s:1}}let s=t.rig.B.handL,r=t.rig.S.L,a=(e-(n-1)/2)*-.26,o=this.palm(),l=new Ot().setFromRotationMatrix(s.matrixWorld),c=v=>E(0,0,0).addScaledVector(r.hd,v[0]).addScaledVector(r.hs,v[1]).addScaledVector(r.hn,v[2]).applyQuaternion(l),h=new Ot().setFromRotationMatrix(new Lt().makeBasis(c(o.x),c(o.y),c(o.z))),u=t.rig.spot("L",...o.o).applyMatrix4(s.matrixWorld),f=1.04,d=.105*f,g=d-ze/2*f;return{p:u.add(E(-Math.sin(a)*d,Math.cos(a)*d-g,e*.0012).applyQuaternion(h)),q:h.multiply(Ut(0,0,a)),s:f}}own(t,e=.35,n=.04){let s=this.held[t]||[],r=this.seats[t];s.forEach((a,o)=>{t===this.me&&!this.third(r)?a.to(()=>this.fan(this.held[t].indexOf(a),this.held[t].length,this.raise>.5),e,{arc:.02,delay:o*n}):a.to(()=>this.hold(r,this.held[t].indexOf(a),this.held[t].length),e,{arc:.03,delay:o*n})})}lift(t){if(t=t?1:0,this.raise===t||!this.me)return;t&&this.letGo(),this.raise=t;let e=this.seats[this.me];this.mode==="deck"?this.held[this.me]?.length&&(this.own(this.me,.32,.025),this.busyHand||e.fp.move("L",()=>this.fanHand(e),.3),this.snd.card(t?"fan":"lay",{at:t?.2:.28,gain:t?.75:.8})):this.peekDice(t)}async peekDice(t){let e=this.seats[this.me],n=e?.cup?.userData.k;!n||!e.alive||(this.ease(n,t?{x:.12,y:.036,z:-0,r:-1.05}:{x:0,y:0,z:0,r:0},t?.34:.24),this.snd.play(t?"slide":"cup"),this.showDice(e,this.v.hand,t))}ease(t,e,n,s="io"){let r={};for(let o in e)r[o]=t[o];let a=this.time;(this.eases||=[]).push(()=>{let o=Xt((this.time-a)/n,0,1),l=si[s](o);for(let c in e)t[c]=Cn(r[c],e[c],l);return o<1})}showDice(t,e,n,s){let r=t.strip;r.m.visible=!!n,n&&(r.b.set([{dice:e,x:68,y:68,gap:126,s:112,hot:s}]),r.m.material.map.needsUpdate=!0,r.t0=this.time)}setDice(t,e){this.dv||={},this.dv[t]=e}shot(t){let e=this.port,n=this.asp,s=this.SEAT,r=Xt(Math.atan(.6/n)*360/Math.PI,78,99);if(t==="menu")return e?{p:E(1.25,2.35,2.95),l:E(0,.98,0),f:50,r:0}:{p:E(1,2,2.5),l:E(-.42,.78,0),f:46,r:0};if(t==="lobby")return e?{p:E(0,-18.6,6.4),l:E(0,-19.86,0),f:40,r:0}:((a,o)=>({p:E(a,-18.75,o),l:E(a,-19.1,0),f:34,r:0}))(...(this.lob?.seats.length||1)>2?[1.28,5.5]:[.95,4.9]);if(t==="win"){let a=this.seats[this.won];if(a)return e?{p:this.at(a.id,-.05,1.38,1.65),l:this.at(a.id,-.03,.92,0),f:50,r:0}:{p:this.at(a.id,.05,1.36,1.35),l:this.at(a.id,-.38,1.12,0),f:44,r:0}}return t==="spec"?e?{p:E(0,2.2,2.75),l:E(0,.82,-.25),f:68,r:0}:{p:E(0,2,2.45),l:E(0,.78,-.2),f:54,r:0}:t==="up"?e?{p:E(0,1.55,s+.3),l:E(0,.88,s-1.33),f:r,r:0}:{p:E(0,1.46,s+.08),l:E(0,.93,s-1.38),f:63,r:0}:e?{p:E(0,1.53,s+.38),l:E(0,.93,s-1.33),f:r,r:0}:{p:E(0,1.42,s+.18),l:E(0,1,s-1.38),f:63,r:0}}head(t={},e=7){this.hT={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,...t},this.hW=e}yawTo(t,e=1){let n=this.seats[t];if(!n||t===this.me)return 0;let s=Math.sin(n.a)*this.SEAT,r=Math.cos(n.a)*this.SEAT;return-Math.atan2(s,this.cq.p.z-r)*e*(this.port?.62:.24)}face(t,e={},n){this.head({yaw:this.yawTo(t),...e},n)}spring(t,e,n,s){let r=this.hV;for(let a in e){let o=-n*n*(t[a]-e[a])-2*n*.86*(r[a]||0);r[a]=(r[a]||0)+o*s,t[a]+=r[a]*s}}cv(t,e,n){let s=this.base,r=Math.min(this.halfW,.62),a=E(t*r*n,e*this.halfH*n,-n).applyQuaternion(s.q).add(s.p);return this.seats[this.me].g.worldToLocal(a)}cl(t,e,n){return this.seats[this.me].g.worldToLocal(E(t,e,n).applyQuaternion(this.base.q).add(this.base.p))}cd(t,e,n){let s=this.seats[this.me].g.quaternion.clone().invert();return E(t,e,n).normalize().applyQuaternion(this.base.q).applyQuaternion(s)}setView(t,e=1.1){this.view=t,this.letGo(),this.calm=5;let n=this.shot(t),s=this.cq;this.ct=e?{a:{p:s.p.clone(),l:s.l.clone(),f:s.f,r:s.r},b:n,t:0,dur:e}:null,e||(s.p.copy(n.p),s.l.copy(n.l),s.f=n.f,s.r=n.r);let r=t==="lobby";this.room.visible=this.halo.visible=this.bulb.visible=this.cone.visible=this.dust.visible=this.tbl.visible=this.top.visible=this.chairs.visible=this.blob.visible=!r,this.oryx&&(this.oryx.root.visible=!r),this.floor.visible=r,this.menuG&&(this.menuG.visible=t==="menu"),this.sc.fog.near=r?4:4.2,this.sc.fog.far=r?10.5:11,this.sc.fog.color.set(r?328195:853254),this.sc.background.set(r?328195:722694),this.spot.position.set(r?.4:-.74,r?-16.6:2.12,r?1.5:-.18),this.spot.target.position.set(0,r?-19.6:.7,0),this.spot.shadow.camera.far=r?6:4,this.spot.distance=r?9:7,this.spot.intensity=r?60:30;for(let a of Object.values(this.seats))if(a.fp){let o=this.third(a);a.fp.root.visible=!o,a.rig.root.visible=o}this.ids&&this.layout()}resize(t=innerWidth,e=innerHeight){this.asp=t/e;let n=this.port;if(this.port=this.asp<.95,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=this.asp,this.view){let s=this.shot(this.view);this.cq.p.copy(s.p),this.cq.l.copy(s.l),this.cq.f=s.f,this.ct=null}if(n!==this.port&&this.ids?.length){this.layout();for(let s of Object.values(this.seats))this.rest(s)}this.view==="lobby"&&this.stand()}lobby(t){if(this.names(t),this.view!=="lobby"&&(this.cut(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("lobby",0)),this.lob=t,!this.ct){let n=this.shot("lobby");this.cq.p.copy(n.p),this.cq.l.copy(n.l)}let e={};t.seats.forEach((n,s)=>{e[n.id+n.ch]=[n,s]});for(let n in this.lobbyR)e[n]||(this.sc.remove(this.lobbyR[n].root),delete this.lobbyR[n]);for(let n in e)if(!this.lobbyR[n]){let[s]=e[n],r=this.lobbyR[n]=new Fn(this.data[s.ch],{mat:this.mat(s.ch)});Object.assign(r.v,{y:0,legs:0,lean:0,pitch:.02}),r.id=s.id,this.sc.add(r.root);let a={falcon:1,fennec:1}[s.ch];r.elbow=[1.2,-.35,-.5],r.move("L",a?this.pose(null,"L",E(.215,1,.035),E(-.8,-.45,.5),E(-.45,-.1,-.6),"rest"):this.pose(null,"L",E(.29,.905,.05),E(.05,-1,.16),E(-1,0,.1),"rest"),0),r.move("R",s.ch==="camel"?this.pose(null,"R",E(-.21,1.02,.04),E(.8,-.4,.5),E(.45,-.1,-.6),"rest"):this.pose(null,"R",E(-.29,.9,.05),E(-.05,-1,.16),E(1,0,.1),s.ch==="hyena"?"fist":"rest"),0),r.pop=this.time}this.stand()}stand(){let t=this.lob;if(!t)return;let e=t.seats.length,n=this.port?e>3?.53:.66:.8;t.seats.forEach((s,r)=>{let a=this.lobbyR[s.id+s.ch];if(!a)return;let o=r-(e-1)/2;a.root.position.set(o*n,-20,this.port&&e>2?r%2?-.55:0:-Math.abs(o)*.25),a.root.rotation.y=-o*.16})}leaveLobby(){for(let t in this.lobbyR)this.sc.remove(this.lobbyR[t].root);this.lobbyR={},this.lob=null}menu(){this.cut(),this.leaveLobby(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("menu",0),this.menuCards(),this.menuG.visible=!0,this.layout()}portrait(t,e=132){let n=new Fn(this.data[t],{mat:this.mat(t)}),s=new wn(e,e,{colorSpace:Re,samples:4}),r=new Ne(t==="fennec"?26:21,1,.1,5),a=new Es;a.add(n.root,new hr(16767416,8007712,2.2));let o=new wi(16763024,3.4),l=new wi(6280908,2);o.position.set(1,1.5,2),l.position.set(-2,.6,-1),a.add(o,l),Object.assign(n.v,{y:0,legs:0,yaw:.38,pitch:0}),n.update(.01);let c={falcon:1.7,camel:1.77,hyena:1.73,fennec:1.79}[t];r.position.set(0,c,1.35),r.lookAt(0,c,0);let h=this.r,u=h.getClearAlpha();h.setRenderTarget(s),h.setClearColor(0,0),h.clear(),h.render(a,r);let f=new Uint8Array(e*e*4);h.readRenderTargetPixels(s,0,0,e,e,f),h.setRenderTarget(null),h.setClearColor(0,u),s.dispose();let d=Object.assign(document.createElement("canvas"),{width:e,height:e}),g=d.getContext("2d"),v=g.createImageData(e,e);for(let m=0;m<e;m++)v.data.set(f.subarray((e-1-m)*e*4,(e-m)*e*4),m*e*4);for(let m=0;m<v.data.length;m+=4)for(let p=0;p<3;p++)v.data[m+p]=255*Math.min(1,(v.data[m+p]/255)**(1/2.2)*1.05);return g.putImageData(v,0,0),d.toDataURL("image/png")}setRing(t){this.ring.visible=this.arrow.visible=t}turn(t){let e=t&&t===this.me;if(e&&this.letGo(),this.cardsUp(t),this.ringT=e?3538773:16771528,t){this.setRing(!0);let n=this.seats[t].a,s=this.arrow.rotation.y;n=s+Math.atan2(Math.sin(n-s),Math.cos(n-s)),this.ease(this.arrow.rotation,{y:n},.45)}this.now=t;for(let n of Object.values(this.seats))n.alive&&t&&this.gaze(n,t);this.mode==="dice"&&this.say(t?[{t:e?"YOUR":(this.nm(t)+"'S").toUpperCase(),y:88,s:62,slant:1},{t:"TURN",y:164,s:88,slant:1}]:null)}nm(t){return this.info[t]?.name||""}say(t){this.txtM.visible=!!t,t&&(this.txt.set(t),this.txtM.material.map.needsUpdate=!0)}gaze(t,e,n=1.3){let s=this.seats[e];if(!s||s===t){t.rig.look=this.mode==="deck"?[.12,.42]:[0,.4];return}let r=this.at(e,0,n,0);t.g.worldToLocal(r),t.rig.look=[Math.atan2(r.x,r.z),-Math.atan2(r.y-1.33,Math.hypot(r.x,r.z))+.04]}async run(t,e,n){let s=this.epoch;this.names(n);for(let r=0;r<t.length;r++){let a=t[r],o=this.time;this.cur={i:r,e:a,t0:o,end:o+br(a,e.mode)};try{await this["on_"+a.e]?.(a,e,t)}catch(c){if(c===lf)return!1;console.error(c)}if(s!==this.epoch)return!1;let l=br(a,e.mode)-(this.time-o);if(l>.01)try{await this.w(l)}catch{return!1}this.ff===r&&(this.rate=1,this.ff=-1)}return this.cur=null,this.rate=1,s!==this.epoch?!1:(this.settle(e),!0)}skip(t){this.cur?.i===t&&(this.ff=t,this.rate=9)}settle(t){this.v=t;for(let e of t.players){let n=this.seats[e.id];if(n){if(t.mode==="deck"){let s=this.held[e.id]||=[];for(;s.length>e.count;)s.pop().vis=!1;for(;s.length<e.count;){let r=this.take();s.push(r)}e.id===this.me&&s.forEach((r,a)=>r.face=Us[t.hand[a]]),s.some(r=>!r.goal)&&this.own(e.id,.01,0)}else for(;n.bottles.length>e.bottles;)this.sc.remove(n.bottles.pop());!e.alive&&n.alive&&this.slump(n,0)}}t.phase==="turn"&&(this.turn(t.turn),this.lift(this.lookOn||t.turn===this.me))}snap(t,e,n){if(this.cut(),this.leaveLobby(),this.eases=[],this.rate=1,this.cur=null,this.raise=0,this.fanX=0,this.clipOn=!1,this.game(t,e,n),this.busyHand=!1,this.me&&!t.players.find(s=>s.id===this.me).alive&&this.setView("spec",0),this.me||this.setView("spec",0),t.mode==="deck"){if(t.last)for(let s=0;s<t.last.n;s++)this.toPile(this.take(),s,0)}else this.dv=this.me?{[this.me]:t.hand}:{};this.settle(t);for(let s of Object.values(this.seats))this.idle(s,0);t.phase==="turn"&&this.turn(t.turn)}toPile(t,e,n=.4,s=0){this.pile.push(t);let r=Se(-.5,.5);t.to({p:E(Se(-.02,.02)+e*.012,Qt+.002+this.pile.length*.0011,Se(-.02,.02)),q:tn(r),s:1},n,{arc:.06,delay:s,spin:1.5,ease:"out"})}async on_deal(t,e){this.v=e,this.sel.clear(),this.say(null),this.turn(null),this.setRing(!1),this.ui.table(null),this.raise=0,this.lookOn=!1;for(let h of Object.values(this.seats))h.strip&&(h.strip.m.visible=!1),h.alive&&(h.rig.look=[0,.35]);if(e.mode==="dice")return this.shake(t,e);for(let h of e.players)this.held[h.id]=[];for(let h of Object.values(this.seats))this.idle(h);let n=this.cards.slice(0,20);for(let h of this.cards)h.tint=[0,0,0,0];let s=h=>({p:E(0,Qt+.002+h*.0011,0),q:tn(0),s:1});this.pile=[],this.cards.forEach((h,u)=>{u>19&&(h.vis=!1,h.goal=h.w=null)}),t.round!==1&&this.snd.card("shuffle",{gain:.8}),n.forEach((h,u)=>{h.vis||h.set(E(0,Qt+.002+u*.0011,0),tn(0)),h.to(s(u),.35,{arc:.03}),h.fd=1}),t.round===1&&await this.intro(n,s),await this.w(.35);for(let h of n)h.face=4;let r=n[19];r.face=Us[t.table];let a=this.port?.28:.24,o=this.time;r.to(()=>{let h=this.time-o,u=si.io(Xt(h/.6,0,1))*(1-si.io(Xt((h-2.45)/.4,0,1))),f=Math.max(0,2.35-h);return{p:E(0,Qt+.03+a*u,0),q:Ut(0,f*f*2.4).multiply(Ut(Le*(1-u))),s:1+.65*u}},.25),this.big.set([{t:Si[t.table]+"'S TABLE",y:66,s:96,glow:{K:"#ff5a40",Q:"#ff50c0",A:"#ffc040"}[t.table]}]),this.bigM.material.map.needsUpdate=!0,this.bigM.visible=!0,this.bigT=()=>{let h=this.time-o,u=Xt((h-.35)/.4,0,1)*(1-Xt((h-2.3)/.3,0,1)),f=Math.max(0,2.35-h);this.bigM.position.set(0,Qt+a+.235,0),this.bigM.rotation.y=f*f*2.4,this.bigM.material.opacity=u},this.snd.card("draw",{at:.1}),await this.w(2.35),this.snd.card("land",{at:.46,gain:.9}),await this.w(.6),this.bigM.visible=!1,this.bigT=null,r.to(s(19),.2),await this.w(.1),r.face=4,this.ui.table(t.table);let l=e.players.filter(h=>h.alive).map(h=>h.id),c=19;for(let h=0;h<5;h++)for(let u of l){let f=n[c--];if(!f)break;let d=this.seats[u];this.held[u].push(f),f.to({p:this.at(u,.05-h*.045,Qt+.003+h*.001,.47),q:Ut(0,d.a).multiply(tn(0)),s:1},.34,{arc:.03,delay:h*.16+l.indexOf(u)*.05,ease:"out"}),this.snd.card("land",{at:h*.16+l.indexOf(u)*.05+.24,pan:this.pan(d),gain:u===this.me?.6:.42}),u===this.me&&(f.face=Us[e.hand[h]])}for(await this.w(1.25);c>=0;)n[c--].vis=!1;for(let h of l)this.own(h,.35,.03),this.idle(this.seats[h],.4);await this.w(.5),this.setRing(!0)}async intro(t,e){let n=[..."KKKKKKQQQQQQAAAAAAJJ"],s=this.port?5:7,r=Math.ceil(20/s),a=this.port?.108:.118,o=.152;await this.w(.2),t.forEach((l,c)=>{c%2&&this.snd.card("land",{at:c*.025+.28,pan:(c%s/(s-1)-.5)*.5,gain:.42}),l.face=Us[n[c]],l.to({p:E((c%s-(s-1)/2)*a,Qt+.003,(Math.floor(c/s)-(r-1)/2)*o+.02),q:tn(0),s:1.1},.4,{arc:.05,delay:c*.025,ease:"out"})}),await this.w(1.15),t.forEach((l,c)=>{c%3===0&&this.snd.card("flip",{at:c*.02+.24,pan:(c%s/(s-1)-.5)*.5,gain:.5}),l.to({p:E((c%s-(s-1)/2)*a,Qt+.004,(Math.floor(c/s)-(r-1)/2)*o+.02),q:tn(0,!0),s:1.1},.34,{arc:.08,delay:c*.02})}),this.ui.deck(!0),await this.w(3.9),this.ui.deck(!1),t.forEach((l,c)=>l.to(e(c),.4,{arc:.05,delay:c*.012})),this.snd.card("shuffle",{gain:.8}),await this.w(.65)}holdR(t,e,n){let s=this.R(t),r=s.B.handR,a=s.S.R,o=s.spot("R",.118+e*.006,-.004+e*.01,.02+e*.0016),l=new Ot().setFromRotationMatrix(r.matrixWorld),c=a.hd.clone().multiplyScalar(.8).addScaledVector(a.hs,.6).applyQuaternion(l),h=a.hn.clone().applyQuaternion(l).negate();h.addScaledVector(c,-h.dot(c)).normalize(),c.normalize();let u=E().crossVectors(c,h);return{p:o.applyMatrix4(r.matrixWorld),q:new Ot().setFromRotationMatrix(new Lt().makeBasis(u,c,h)).multiply(Ut(0,0,(e-(n-1)/2)*-.16)),s:1}}async on_play(t,e){let n=this.held[t.by],s=this.seats[t.by],r=t.by===this.me,a;r&&this.sent?.length===t.n&&(a=this.sent.map(h=>n[h]).filter(Boolean)),(!a||a.length!==t.n)&&(a=n.slice(-t.n)),this.sent=null;let o=(h,...u)=>this.pose(s,h,...u),l=this.R(s),c=r&&!this.third(s);return this.ui.claim(t.by,t.n,t.table),this.sel.clear(),this.speak(s,t.n,t.table),c?this.throwMine(s,l,n,a,t):this.throwOther(s,l,n,a,t)}async throwOther(t,e,n,s,r){e.elbow=null,t.up||(this.cardsUp(r.by,.16),await this.w(.16));let a=this.time,o=()=>this.time-a,l=e.S.R,c=s.length,h=E(),u=E(),f=E(),d=(T,x,y)=>{let C=Xt((T-x)/(y-x),0,1);return C*C*(3-2*C)},g=!0,v=!1,m=T=>{let x=Ds(We.hand,T);return{p:E(x[0],x[1],x[2]),f:E(x[3],x[4],x[5]).normalize(),m:E(x[6],x[7],x[8]).normalize(),c:x.slice(9)}},p=T=>T.p.clone().addScaledVector(T.f,.118).addScaledVector(T.m,.04).addScaledVector(E().crossVectors(T.f,T.m).normalize(),.012),_=()=>{h.set(0,0,0);for(let T of s)h.add(u.set(0,.036,0).applyQuaternion(T.q).add(T.p));return t.g.worldToLocal(h.divideScalar(c)).clone()};e.move("R",()=>{let T=o(),x=m(T);return v||f.copy(_()).sub(p(m(We.close))).clampLength(0,.16),x.p.addScaledVector(f,d(T,.08,We.close-.02)*(1-d(T,We.close+.06,.74))),this.pose(t,"R",x.p,x.f,x.m,x.c)},.16),e.tw=e.tw.filter(T=>!["lean","twist","side"].includes(T.k));let w=[e.v.lean,e.v.twist,e.v.side];(this.eases||=[]).push(()=>{if(g){let T=o(),x=d(T,0,.3),y=Ds(We.body,T);[e.v.lean,e.v.twist,e.v.side]=y.map((C,B)=>Cn(w[B],C,x))}return g}),this.face(r.by,{z:-.04}),t.rig.look=[.16,.55];let b=this.w.bind(this);await b(We.close),v=!0,this.held[r.by]=n.filter(T=>!s.includes(T));for(let T=0;T<c;T++)this.snd.card("draw",{at:.02+T*.07,pan:this.pan(t),gain:(t.id===this.me?1:.7)*(T?.6:1)});let P=T=>{let x=e.B.handR,y=o(),C=T-(c-1)/2,B=new Ot().setFromRotationMatrix(x.matrixWorld),L=l.hd.clone().applyQuaternion(B),D=l.hs.clone().applyQuaternion(B).negate(),Z=E().crossVectors(L,D),G=new Ot().setFromRotationMatrix(new Lt().makeBasis(Z,L,D));return{p:e.spot("R",.118,.048-C*.0012,.046).applyMatrix4(x.matrixWorld),q:G.multiply(Ut(0,0,C*.16)),s:1.1}};s.forEach((T,x)=>T.to(()=>P(x),.16,{delay:x*.012})),this.held[r.by].length&&this.own(r.by,.34,.02);let A=null,I=E();this.eases.push(()=>{let T=P((c-1)/2).p,x=this.time-(A?.t??this.time);return A&&x>1e-4&&I.lerp(T.clone().sub(A.p).divideScalar(x),.6),A={p:T,t:this.time},g&&o()<We.open}),await b(We.side-We.close),t.rig.look=null,this.gaze(t,this.me&&this.seats[this.me].alive?this.me:t.id),await b(We.open-We.side),s.forEach((T,x)=>{T.face=4,this.sail(T,x,c,I)}),await b(.2);for(let T=0;T<c;T++)this.snd.card("land",{at:.02+T*.055,pan:this.pan(t)*.4,gain:T?.85:1.25});this.kick=Math.max(this.kick,.1),await b(We.lay-We.open-.2),this.cardsUp(null,.34),await b(We.drop-We.lay),g=!1,this.idle(t,.32)}async throwMine(t,e,n,s,r){this.lookOn=!1,this.letGo();let a=this.time,o=e.S.R,l=s.length,c=this.port,h=wr,u=E(),f=E(),d=E(),g=E(c?-.004:-.05,-this.halfH*(c?.46:.45)*.3,0).sub(E(-.03,-.083,0)),v=c?.7:1;this.clipOn=!0;let m=()=>this.time-a,p=(L,D,Z)=>{let G=Xt((L-D)/(Z-D),0,1);return G*G*(3-2*G)},_=L=>{let D=Ds(h.hand,L),Z=this.base.q,G=t.g.quaternion.clone().invert(),tt=(ft,Rt,Bt)=>E(ft,Rt,Bt).normalize().applyQuaternion(Z).applyQuaternion(G),V=E(D[0]*v,D[1],D[2]).add(g).applyQuaternion(Z).add(this.base.p),j=E(D[3],D[4],D[5]),ot=E(D[6],D[7],D[8]);return{p:t.g.worldToLocal(V),f:tt(...j),m:tt(...ot),c:D.slice(9)}},w=()=>{u.set(0,0,0);for(let L of s)u.add(f.set(.012,.034,0).applyQuaternion(L.q).add(L.p));return t.g.worldToLocal(u.divideScalar(l)).clone()},b=w(),P=!1,A=L=>{let D=E().crossVectors(L.f,L.m).normalize();return L.p.clone().addScaledVector(L.f,.118).addScaledVector(L.m,.04).addScaledVector(D,.012)};d.copy(b).sub(A(_(h.close))).clampLength(0,.2),e.move("R",()=>{let L=m(),D=_(L);return!P&&L<h.close&&(b=w(),d.copy(b).sub(A(_(h.close))).clampLength(0,.2)),D.p.addScaledVector(d,p(L,.06,h.close-.02)*(1-p(L,h.close+.06,h.turned))),this.pose(t,"R",D.p,D.f,D.m,D.c)},.2);let I=this.w.bind(this);this.eases||=[];let T=!0;this.eases.push(()=>(T&&(this.hT.pitch=Ds(h.head,m())[0],this.hW=16),T)),await I(h.close),P=!0,this.held[r.by]=n.filter(L=>!s.includes(L));for(let L=0;L<l;L++)this.snd.card("draw",{at:.02+L*.07,pan:this.pan(t),gain:(t.id===this.me?1:.7)*(L?.6:1)});let x=L=>{let D=e.B.handR,Z=m(),G=L-(l-1)/2,tt=1-p(Z,h.close+.03,h.turned),V=new Ot().setFromRotationMatrix(D.matrixWorld),j=o.hd.clone().applyQuaternion(V),ot=o.hs.clone().applyQuaternion(V).negate(),ft=E().crossVectors(j,ot),Rt=new Ot().setFromRotationMatrix(new Lt().makeBasis(ft,j,ot)).multiply(Ut(0,Math.PI*tt+Ds(h.tilt,Z)[0])).multiply(Ut(0,0,G*.16));return{p:e.spot("R",.118,.048-G*.0012,.046).applyMatrix4(D.matrixWorld),q:Rt,s:1}};s.forEach((L,D)=>{L.to(()=>x(D),.16,{delay:D*.012});let Z=this.time;this.eases.push(()=>{if(L.fly)return!1;let G=this.time-Z;return L.b=.004+.009*Math.sin(Xt(G/.3,0,1)*Math.PI),L.vis})}),this.held[r.by].length&&this.own(r.by,.34,.02);let y=null,C=E();this.eases.push(()=>{let L=x((l-1)/2).p,D=this.time-(y?.t??this.time);return y&&D>1e-4&&C.lerp(L.clone().sub(y.p).divideScalar(D),.6),y={p:L,t:this.time},T&&m()<h.open}),await I(h.open-h.close),s.forEach((L,D)=>{L.face=4,this.sail(L,D,l,C)}),await I(.2);for(let L=0;L<l;L++)this.snd.card("land",{at:.02+L*.055,pan:this.pan(t)*.4,gain:L?.85:1.25});this.kick=Math.max(this.kick,.1),await I(h.down-h.open-.2);let B=!this.lookOn&&this.held[r.by].length>0;B&&this.layFan(t,e),T=!1,this.clipOn=!1,this.head({},8),await I(h.drop-h.down),t.rig.look=null,this.gaze(t,t.id),this.idle(t,.32,B),B||this.lift(this.lookOn)}layFan(t,e){let n=this.held[this.me],s=n.length,r=this.time,a=e.B.handL,o=a.matrixWorld.clone().invert(),l=new Ot().setFromRotationMatrix(a.matrixWorld).invert(),c=E(),h=E(),u=new Ot;this.raise=0,n.forEach((f,d)=>{let g=f.p.clone().applyMatrix4(o),v=l.clone().multiply(f.q),m=f.s;f.to(()=>{let p=Xt((this.time-r-.06)/(wr.lay-.06),0,1),_=p*p*(3-2*p),w=this.fan(d,s,!1),b=u.setFromRotationMatrix(a.matrixWorld).clone().multiply(v).slerp(w.q,_),P=g.clone().applyMatrix4(a.matrixWorld).lerp(w.p,_);return c.set(1,0,0).applyQuaternion(b),h.set(0,1,0).applyQuaternion(b),P.y=Math.max(P.y,Qt+.003+d*.0011+Math.abs(c.y)*ri/2+Math.abs(h.y)*ze/2),{p:P,q:b,s:Cn(m,1,_)}},.01)}),e.move("L",()=>this.fanHand(t),wr.lay),this.snd.card("lay",{at:wr.lay-.03,gain:.8})}sail(t,e,n,s){let r=t.p.clone(),a=t.q.clone(),o=this.time+e*.014,l=.2+e*.012,c=.24,h=t.b,u=E(0,1,0).applyQuaternion(a),f=Math.atan2(u.x,u.z),d=-(.75+Se(-.12,.12)+e*.1),g=E(Se(-.015,.015)+(e-(n-1)/2)*.022,0,Se(-.02,.015)),v=E(g.x-r.x,0,g.z-r.z).normalize(),m=Qt+.002+this.pile.push(t)*.0011,p=g.clone().addScaledVector(v,-.034),_=s.clone();_.y=0;let w=_.lerp(v.clone().multiplyScalar(_.length()),.55).clampLength(.6,2.2),b=this.under[e];t.goal=t.w=null,t.fly=!0,(this.eases||=[]).push(()=>{let P=this.time-o;if(!t.vis||!this.pile.includes(t))return t.fly=!1,b.visible=!1,!1;if(P<0)return!0;let A=Xt(P/l,0,1),I=Xt((P-l)/c,0,1),T=A*A*(3-2*A),x=A*(1-A)*(1-A),y=A*A*(A-1),C=.28;if(A<1)t.p.set(Cn(r.x,p.x,T)+(w.x*x+v.x*C*y)*l,0,Cn(r.z,p.z,T)+(w.z*x+v.z*C*y)*l),t.p.y=Cn(r.y,m,A*A*(1.6-.6*A))+.012*Math.sin(Math.PI*A);else{let G=1-(1-I)**2;t.p.copy(p).addScaledVector(v,.034*G),t.p.y=m}let B=Xt(P/(l+c),0,1),L=d*(1-(1-B)**2.2);t.q.copy(a).slerp(tn(f),1-(1-A)**2).premultiply(Ut(0,L)),t.b=h*(1-A)+.003*Math.sin(Math.PI*Math.min(1,I*1.6)),t.s=1;let D=t.p.y-Qt,Z=b.material;return b.visible=!0,b.position.set(t.p.x,Qt+.0016,t.p.z),b.rotation.y=f+L,b.scale.setScalar(1+D*2.4),Z.opacity=.62*Math.exp(-D*9)*(1-.55*I),I>=1&&(t.fly=!1,t.b=0),I<1})}async on_turn(t,e){this.turn(t.who)}async on_bid(t){let e=this.seats[t.by],n=this.R(e);this.ui.bid(t.by,t.n,t.face),t.by===this.me&&this.lift(!1),this.face(t.by);let s=(...r)=>this.pose(e,"R",...r);n.move("R",s(E(-.17,1.02,.4),E(.18,.45,.85),E(.35,-.9,.3),"point"),.24),n.arms||n.to({lean:.12,jaw:.55},.22),await this.w(.23),n.move("R",s(E(-.13,.885,.47),E(.15,-.3,1),E(.2,-1,-.2),"point"),.13,{ease:"in"}),await this.w(.13),this.snd.play("tap"),this.kick=Math.max(this.kick,.15),n.move("R",s(E(-.13,.92,.47),E(.15,-.12,1),E(.2,-1,-.1),"point"),.12),n.arms||n.to({jaw:.15},.16),await this.w(.12),n.move("R",s(E(-.13,.885,.48),E(.15,-.3,1),E(.2,-1,-.2),"point"),.1,{ease:"in"}),await this.w(.16),n.arms||n.to({jaw:0},.2),this.idle(e,.5)}speak(t,e,n){let s="KQA".indexOf(n)*3+e-1;if(s<0||e>3)return;let r=this.pan(t),a=this.time+.12,o=t.rig,l=e===1||n==="Q"?[.24,.38]:[.26,.42],c=!1;(this.eases||=[]).push(()=>{let h=this.time-a;if(h<0)return!0;c||(c=!0,this.snd.say("claim-"+(this.info[t.id]?.ch||"falcon"),r,1,s*1.4,1.38));let u=h<.9&&t.alive,f=(d,g)=>h>d&&h<d+g?Math.sin(Math.PI*(h-d)/g):0;return o.v.jaw=u?.62*f(0,l[0]+.04)+.75*f(l[0]+.06,l[1]):0,u})}shout(t){this.snd.say("liar-"+(this.info[t.id]?.ch||"falcon"),t.id===this.me?0:Math.sin(t.a)*.7)}async on_call(t){let e=this.seats[t.by],n=this.seats[t.on];if(t.auto||!e)return this.ui.liar(t.by,t.on,t.auto),this.snd.play("liar"),e&&this.shout(e),this.lift(!1),this.head({pitch:-.04,z:-.05}),this.cardsUp(null),this.w(ce.call);this.cardsUp(null,.3);let s=this.R(e),r=s.arms,a=(h,...u)=>this.pose(e,h,...u),o=Object.values(this.seats).filter(h=>h.alive&&h!==e);if(r)return this.callMine(e,s,t,o);s.elbow=null,this.face(t.by,{z:-.05},9),s.move("R",a("R",E(-.27,1.3,.22),E(.1,.92,.3),E(.92,-.1,.25),"fist"),.24),s.to({lean:-.1,ear:1,twist:-.16,side:-.03,jaw:.35},.22),e.rig.look=null,this.gaze(e,t.on),await this.w(.2),this.ui.liar(t.by,t.on,t.auto),this.shout(e),s.move("R",a("R",E(-.13,.858,.46),E(.3,-.05,.95),E(1,-.06,-.3),"fist"),.11,{ease:"in"}),s.to({lean:.4,jaw:1,twist:.14,side:.02},.13),await this.w(.11),this.snd.play("cup"),this.kick=.75,s.move("R",a("R",E(-.13,.872,.455),E(.3,0,.95),E(1,-.06,-.3),"fist"),.09,{ease:"out"});for(let h of o)h.rig.to({lean:-.07,ear:.7},.14),this.gaze(h,t.by);await this.w(.1),s.move("R",a("R",E(-.13,.858,.46),E(.3,-.05,.95),E(1,-.06,-.3),"fist"),.1),await this.w(.24);for(let h of o)h.rig.to({lean:.05,ear:0},.5);let l=this.at(t.on,0,1.2,0);e.g.worldToLocal(l);let c=l.sub(E(-.2,1.15,.1)).normalize();s.move("R",a("R",E(-.19,1.1,.02).addScaledVector(c,.44),c,E(.35,-.94,0),"point"),.24,{arc:.03}),s.to({jaw:.3,lean:.3,twist:.18},.22),this.gaze(e,t.on),n?.rig&&n.rig.to({lean:-.08,ear:-1},.3);for(let h of o)h!==n&&this.gaze(h,t.on);t.on!==this.me?this.face(t.on,{},5):this.head({yaw:this.yawTo(t.by,.5)},5),await this.w(.46),s.to({jaw:0},.2),this.idle(e,.5)}async callMine(t,e,n,s){let r=(...d)=>this.pose(t,"R",...d),a=this.mode==="deck"&&this.raise>.5,o=this.port;this.lookOn=!1,this.letGo(),this.mode!=="deck"&&this.lift(!1),this.busyHand=!0;let l=o?E(-.165,.858,.44):E(-.225,.858,.43),c=E(.62,-.02,.78),h=E(.78,-.1,-.62);this.clipOn=a&&2,this.fanX=0,a&&this.ease(this,{fanX:o?-.03:-.115},.3),this.head({roll:-.06,pitch:.035,z:.02},9),e.move("R",r(this.cv(o?.62:.5,o?.02:.1,.42),this.cd(-.3,.86,-.42),this.cd(-.9,-.25,-.35),"fist"),.2),await this.w(.18),this.ui.liar(n.by,n.on,n.auto),this.shout(t),e.move("R",r(l,c,h,"fist"),.12,{ease:"in"}),this.head({roll:o?-.12:-.19,pitch:o?-.2:-.33,x:.04,y:-.1,z:o?-.24:-.17},14),await this.w(.12),this.snd.play("cup"),this.kick=1;let u=l.clone();u.y+=.016,e.move("R",r(u,c,h,"fist"),.07,{ease:"out"});for(let d of s)d.rig.to({lean:-.07,ear:.7},.14),this.gaze(d,n.by);await this.w(.07),e.move("R",r(l,c,h,"fist"),.1),await this.w(.37);for(let d of s)d.rig.to({lean:.05,ear:0},.5);this.clipOn=!1;let f=a&&this.held[this.me]?.length;f&&this.layFan(t,e),this.head({yaw:this.yawTo(n.on,.8),pitch:-.03,z:-.04},5),e.move("R",r(l.clone().add(E(-.02,.05,-.05)),E(.42,.02,1),E(.35,-.92,0),"rest"),.22),await this.w(.2),this.busyHand=!1,this.fanX=0,this.idle(t,.4,f),f||this.lift(!1)}async on_reveal(t,e){if(t.hands)return this.cups(t,e);let n=t.cards.length,s=this.pile.slice(-n),r=this.pile.slice(0,-n),a=this.port?2.15:1.75,o=ri*a*1.14;r.forEach((c,h)=>c.to({p:E(this.port?.27:.31,Qt+.002+h*.0011,-.13),q:c.q.clone(),s:1},.35));let l=Ut(0,0);s.forEach((c,h)=>c.to({p:E((h-(n-1)/2)*o,Qt+.012,.02),q:l.clone().multiply(tn(0)),s:a},.32,{arc:.05}));for(let c of Object.values(this.seats))c.alive&&(c.rig.look=[0,.5]);this.head({pitch:this.port?-.05:-.09,z:-.1,y:.02},4.5),this.snd.card("draw",{at:.12,gain:.7}),await this.w(.42);for(let c=0;c<n;c++){let h=s[c],u=t.cards[c]===e.table||t.cards[c]==="J";h.face=Us[t.cards[c]],h.to({p:E((c-(n-1)/2)*o,Qt+.006,.02),q:l.clone().multiply(tn(0,!0)),s:a},.34,{arc:.12}),this.snd.card("flip",{at:.27,gain:1.15}),await this.w(ce.flip*.7),h.tint=u?[.05,.62,.16,.86]:[.86,.045,.03,.86],await this.w(ce.flip*.3)}this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(ce.hold-.4),[...s,...r].forEach((c,h)=>{c.tint=[0,0,0,0],c.to({p:E(Se(-.02,.02),Qt+.002+h*.0011,Se(-.02,.02)),q:tn(Se(-.4,.4)),s:1},.35,{arc:.04})}),this.ui.verdict(null),this.head({},4),this.snd.card("lay",{at:.3,gain:.55}),await this.w(.3);for(let c of s)c.face=4}aim(t){return t.fp&&!this.third(t)?this.pose(t,"R",this.cv(this.port?.72:1.06,this.port?-.64:-.86,.4),this.cd(-.46,.66,.6),this.cd(-.82,-.56,-.05),"grip"):this.pose(t,"R",E(-.475,1.4,.045),E(1,.03,-.06),E(-.06,0,-1),"grip")}async on_shot(t,e){let n=this.seats[t.who],s=this.R(n),r=t.who===this.me,a=s.arms,o=(...f)=>this.pose(n,"R",...f);this.ui.trigger(t.who),this.snd.duck(!0);for(let f of Object.values(this.seats))f.alive&&f!==n&&this.gaze(f,t.who);n.rig.look=[-.45,.5],r&&(this.lift(!1),this.letGo()),this.cardsUp(null);let l=a?E(-.315,.905,.43):E(-.315,.895,.3),c=E(-.16,-.42,.9),h=E(.72,-.72,0);if(s.elbow=[.9,-.7,-.2],a?this.head(this.port?{yaw:-.3,pitch:-.2,roll:-.13,x:.05,z:-.14,y:-.05}:{yaw:-.27,pitch:-.36,roll:-.17,x:.11,z:-.22,y:-.12},5.5):(this.face(t.who,{z:-.08},5),s.to({lean:.13,twist:-.1},.5)),s.move("R",o(l.clone().add(E(.02,.085,-.01)),E(-.12,-.3,.95),E(.35,-.93,0),"claw"),.36,{arc:.04}),await this.w(.36),s.move("R",o(l,c,h,"open"),.16),await this.w(.14),s.move("R",o(l,c,h,"grip"),.13),await this.w(.12),n.gunHeld=!0,s.hold("R",n.gun,[.145,.05,.028],new Ot().setFromRotationMatrix(new Lt().makeBasis(E(0,0,1),E(0,1,0),E(-1,0,0)))),this.snd.play("spin"),s.move("R",a?o(this.cv(this.port?.72:.92,this.port?-.62:-.86,.43),this.cd(-.34,.34,-.88),this.cd(-.9,-.22,.32),"grip"):o(E(-.26,1.08,.38),E(.15,.45,.85),E(.95,-.1,.1),"grip"),.42),a?this.head({yaw:-.17,pitch:-.15,roll:-.03,z:-.06,x:.03},5):(s.to({lean:.02,twist:0},.5),n.rig.look=[-.32,.22]),await this.w(.5),s.move("R",this.aim(n),.55),this.snd.play("cock"),a&&this.head({yaw:.05,pitch:.03,roll:.17,x:-.03},3.6),n.rig.look=[0,.02],n.rig.to({lean:-.03,ear:-.8,side:.03},.5),await this.w(.5),this.snd.play("heart"),n.rig.shake=1,n.fp&&(n.fp.shake=.8),n.rig.to({lid:.55,jaw:.12},.9),a&&this.head({yaw:-.1,pitch:.01,roll:.13},1.3),await this.w(1.1),this.snd.play("heart"),n.rig.to({lid:1,side:.06,jaw:0,pitch:-.03},.3),a&&this.head({yaw:-.05,pitch:.035,roll:.19,y:-.02},3),await this.w(ce.take+ce.wait-2.74-.62),n.rig.shake=0,n.fp&&(n.fp.shake=0),!t.dead){this.snd.play("click"),this.kick=.25,this.ui.shots(t.who,t.shots),n.rig.to({lid:0,ear:.2,jaw:.5,lean:-.06,side:0},.12),a&&this.head({yaw:-.02,pitch:.02,roll:.05,y:.02},9),await this.w(.18),n.rig.to({lean:.2,jaw:.15,pitch:.3,lid:.45},.5),n.rig.look=null,a&&this.head({yaw:-.06,pitch:-.1,roll:.02,y:-.06,z:-.03},5),await this.w(.32),a&&this.head({yaw:-.2,pitch:-.24,roll:-.09,z:-.09},5),s.move("R",o(l,c,h,"grip"),.46,{arc:.02}),await this.w(.45),this.drop(n),this.snd.play("cup"),s.move("R",o(l.clone().add(E(.02,.05,-.03)),c,h,"open"),.16),await this.w(.1),this.head({},4),this.gaze(n,n.id),this.idle(n,.45),this.snd.duck(!1);return}this.snd.play("bang"),this.ui.flash(),this.ui.shots(t.who,t.shots),this.kick=1.6;let u=this.flash;u.position.setFromMatrixPosition(n.gun.matrixWorld),u.visible=!0,u.material.opacity=1,this.ease(u.material,{opacity:0},.16),this.drop(n),n.alive=!1,n.gun&&(n.gun.visible=!0),r&&(this.tilt(0,0),this.raise=0,this.free1(n),this.setView("spec",0)),this.free1(n),this.slump(n,.55),this.stain(n),await this.w(.4),this.snd.play("fall"),await this.w(.7),this.ui.dead(t.who),this.snd.duck(!1)}drop(t){t.gunHeld=!1,this.sc.add(t.gun),this.gunRest(t)}free1(t){for(let e of this.held[t.id]||[]){let n=E(Se(-.12,.12),0,.42+Se(-.03,.05));e.face=4,e.to({p:this.at(t.id,n.x,Qt+.003+Math.random()*.004,n.z),q:Ut(0,Se(0,6)).multiply(tn(0)),s:1},.4,{arc:.1})}this.held[t.id]=[]}stain(t){if(t.stain)return;let e=t.stain=new oe(new Oe(.42,.42).rotateX(-Le),this.stainM);e.position.copy(this.at(t.id,-.06,Qt+.0016,.5)),e.rotation.y=Math.random()*6,this.sc.add(e)}slump(t,e){t.alive=!1;let n=t.rig;n.on=null,t.fp&&(t.fp.on=null),n.look=null,n.elbow=[1,-.2,-.3],n.life=0;let s=n.rest("head").y-.95>.72;n.to({lean:s?1.02:1.13,z:-.05,side:.06,yaw:-.55,pitch:s?.95:1.05,roll:-1.12,lid:1,jaw:.35,ear:-1.2,twist:.1},e,"in");let r=E(0,-1,0);n.move("L",this.pose(t,"L",E(.36,.845,.4),E(.25,-.02,1),r,"rest"),e*1.1),n.move("R",this.pose(t,"R",E(-.4,.845,.34),E(-.3,-.02,1),r,"rest"),e*1.1)}tilt(){}async shake(t,e){this.dv=this.me?{[this.me]:e.hand}:{};let n=Object.values(this.seats).filter(o=>o.alive),s=o=>n.forEach((l,c)=>o(l,l.cup.userData.k,c));this.setRing(!0),s((o,l)=>{o.cup.visible=!0,Object.assign(l,{x:0,y:0,z:0,r:0,t:0}),this.both(o,c=>{c.on="cup",c.move("L",this.cupHand(o),.3)})}),this.head({pitch:.03},5),await this.w(.3),this.diceHide=!0,s((o,l)=>{this.ease(l,{x:-.01,y:o.fp?.35:.3,z:o.fp?0:-.06,r:-2.45,t:.25},.34),this.both(o,c=>c.move("R",this.lidHand(o),.36,{arc:.05})),this.third(o)?o.rig.to({lean:-.04},.3):this.head({pitch:.07,y:.01},5),o.rig.look=[0,.3]}),await this.w(.34),this.snd.play("dice");let r=this.time,a=this.epoch;(this.eases||=[]).push(()=>{if(a!==this.epoch)return!1;let o=this.time-r,l=Math.min(1,o*7)*Xt((1.02-o)*7,0,1);return s((c,h,u)=>{let f=o*23+u*1.7;h.y=(c.fp?.35:.3)+Math.sin(f)*.042*l,h.x=-.01+Math.sin(f*.5+u)*.022*l,h.z=(c.fp?0:-.06)+Math.cos(f)*.012*l,h.r=-2.45+Math.sin(f+.8)*.16*l}),o<1.02}),await this.w(.52),this.snd.play("dice"),await this.w(.52),s((o,l)=>{this.ease(l,{x:.07,y:.33,z:.02,r:-1.35,t:0},.17),this.both(o,c=>c.move("R",this.pose(o,"R",E(-.26,1.06,.42),E(-.12,.55,.8),E(.75,-.2,.5),"open"),.2))}),await this.w(.15),s((o,l)=>this.ease(l,{x:0,y:0,z:0,r:0},.17,"in")),this.head({pitch:-.05,z:-.03},10),await this.w(.17),this.snd.play("cup"),this.kick=.7,this.diceHide=!1,s(o=>{o.rig.to({lean:.08},.12),this.idle(o,.5)}),await this.w(.3),this.head({},4),s(o=>o.rig.to({lean:.05},.4))}async cups(t,e){let n=Object.keys(t.hands).sort((l,c)=>this.ids.indexOf(l)-this.ids.indexOf(c));this.lift(!1);let s=0,r=l=>l===t.face||e.onesWild&&l===1,a=l=>({dice:[l],x:372,y:0,gap:0,s:62});for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);let o=(l,c)=>this.say([...l?[{t:`${l===this.me?"YOU SHOW":this.nm(l).toUpperCase()+" SHOWS"}:  ${c}x`,x:332,y:84,s:46,max:310,r:1},{...a(t.face),y:84}]:[{t:`BID:  ${t.n}x`,x:332,y:84,s:46,max:300,r:1},{...a(t.face),y:84}],{t:`TOTALING:  ${s}x`,x:332,y:164,s:58,max:310,r:1,c:s>=t.n?"#7dff9a":"#ffd0a0"},{...a(t.face),y:164}]);for(let l of n){let c=this.seats[l],h=t.hands[l],u=h.filter(r).length;this.dv[l]=h,this.face(l,{pitch:-.02},5);{let f=c.cup.userData.k;this.ease(f,{x:.09,y:.06,z:-.01,r:-.42},.16),this.w(.15).then(()=>this.ease(f,{x:.165,y:0,z:-.02,r:0},.16,"in"),()=>0)}this.snd.play("slide"),await this.w(.28),this.showDice(c,h,!0,h.map(r));for(let f of Object.values(this.seats))f.alive&&this.gaze(f,l,.9);for(let f=0;f<u;f++)s++,o(l,f+1),this.snd.play("tick"),await this.w(.1);u||o(l,0),await this.w(Math.max(.1,ce.cup-.28-u*.1))}o(null,0),this.head({pitch:-.03,z:-.04},4),this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(ce.sum-.35),this.ui.verdict(null);for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);for(let l of n)this.ease(this.seats[l].cup.userData.k,{x:0,y:0,z:0,r:0},.25)}async on_drink(t){let e=this.seats[t.who],n=this.R(e),s=t.who===this.me,r=e.bottles[e.bottles.length-1];if(!r)return;n.elbow=null,this.ui.trigger(t.who,!0),this.say(null),this.snd.duck(!0);for(let d of Object.values(this.seats))d.alive&&d!==e&&this.gaze(d,t.who);let a=r.position.clone();e.g.worldToLocal(a),e.rig.look=[-.4,.45],n.arms?this.head({yaw:-.22,pitch:-.18,roll:-.12,x:.04,z:-.08},5.5):(this.face(t.who,{},5),n.to({lean:.1,twist:-.1},.4)),n.move("R",this.pose(e,"R",E(a.x+.02,.872,a.z-.1),E(-.05,-.05,1),E(1,0,0),"open"),.45,{arc:.05}),await this.w(.45),n.move("R",this.pose(e,"R",E(a.x+.02,.872,a.z-.1),E(-.05,-.05,1),E(1,0,0),"cup"),.1),this.snd.play("glass"),e.sip=r,n.hold("R",r,[.078,-.045,.04],new Ot),await this.w(.1);let o=n.arms,l=1.29;o?this.head({yaw:-.06,pitch:-.04},5):(this.face(t.who,{z:-.08},5),n.to({lean:.02,twist:0},.4)),n.move("R",o?this.pose(e,"R",this.cv(.56,this.port?-.4:-.62,.4),this.cd(-.8,.18,-.56),this.cd(-.5,.05,.86),"cup"):this.pose(e,"R",E(-.2,l-.06,.27),E(.72,.15,-.1),E(.1,-.2,-1),"cup"),.42),e.rig.look=null,n.arms||n.to({yaw:0,pitch:.05,jaw:.3},.3),await this.w(ce.grab-.55+.05),e.rig.to({pitch:-.42,jaw:.5,lid:.8,lean:-.08},.35),o&&this.head({pitch:.3,z:.05,roll:.04},5.5);let c=o?this.cd(.04,-.52,.85):E(.12,-.38,-.9).normalize(),h=o?this.cd(-.93,.3,.18):E(.85,.2,.03),u=o?this.cl(.115,-.085,-.235):E(-.155,l+.055,.255),f=this.time;n.move("R",()=>{let d=c.clone().addScaledVector(h,-c.dot(h)/h.lengthSq()),g=this.time-f,v=u.clone();return v.y+=Math.max(0,Math.sin((g-.4)*9))*.01*Xt(g*3-1.2,0,1),qi(v,h,d,"cup")},.4),this.snd.play("drink"),await this.w(ce.gulp-.12),o&&this.head({pitch:.02,yaw:-.05},6),n.move("R",this.pose(e,"R",o?E(-.42,1.12,.2):E(-.4,1.26,.06),E(-.35,.55,-.55),E(-.3,.5,-.8),"open"),.26),e.rig.to({twist:-.2},.25),await this.w(.12),this.sc.attach(r);{let d=r.position.clone(),g=this.at(e.id,-.62,0,-1.5).sub(this.at(e.id,0,0,0)),v=this.time;(this.eases||=[]).push(()=>{let m=this.time-v;return r.parent?(r.position.set(d.x+g.x*m,Math.max(.05,d.y+1.5*m-4.9*m*m),d.z+g.z*m),r.rotation.x+=.32,r.rotation.z+=.19,m<.62?!0:(this.sc.remove(r),this.snd.play("glass"),!1)):!1})}if(e.rig.to({twist:0},.5),e.bottles=e.bottles.filter(d=>d!==r),e.sip=null,this.ui.bottles(t.who,t.bottles),this.head({},4),!t.dead){n.arms||n.to({pitch:.3,lid:.4,jaw:.8,lean:.12},.25),e.rig.shake=1,this.idle(e,.4),await this.w(.6),e.rig.shake=0,this.gaze(e,e.id),this.idle(e,.3),this.snd.duck(!1);return}this.say([{t:s?"YOU ARE":this.nm(t.who).toUpperCase()+" IS",y:80,s:52,slant:1},{t:"POISONED!",y:158,s:92,slant:1,c:"#6bff8a"}]),this.ui.poison(t.who),e.rig.shake=2.2,e.fp&&(e.fp.shake=2),e.rig.to({pitch:.2,jaw:1,lid:.2,lean:.15},.3),this.kick=.4,await this.w(1.1),e.rig.shake=0,s&&(this.idle(e,.1),this.raise=0,this.setView("spec",1.4)),this.slump(e,.55),e.cup.visible=!1,await this.w(.42),this.snd.play("fall"),this.kick=.5,await this.w(.5),this.ui.dead(t.who),this.snd.duck(!1)}async on_left(t){let e=this.seats[t.who];e&&this.slump(e,.4)}async on_end(t,e){this.won=t.winner;let n=this.seats[t.winner];this.setRing(!1),this.say(null),await this.w(.35),this.setView("win",.01);for(let s of Object.values(this.seats))s!==n&&(s.g.visible=!1);if(n){n.rig.look=null;for(let r of this.held[n.id]||[])r.vis=!1;this.held[n.id]=[],this.idle(n,.01),n.rig.to({yaw:-.12,pitch:-.05,lean:-.08,jaw:.15},.8),n.rig.elbow=[1.1,-.6,-.2];let s=this.mode==="deck";if(n.rig.move("L",this.pose(n,"L",E(.17,.85,.37),E(-.5,-.05,1),E(0,-1,0),"rest"),.4),s)n.gunHeld=!0,n.rig.hold("R",n.gun,[.145,.05,.028],new Ot().setFromRotationMatrix(new Lt().makeBasis(E(0,0,1),E(0,1,0),E(-1,0,0)))),n.rig.move("R",this.pose(n,"R",E(-.3,1.12,.2),E(.2,.95,.15),E(.8,-.1,-.3),"grip"),.6);else{n.cup.visible=!1;let r=n.bottles[0];r&&(n.sip=r,n.rig.hold("R",r,[.078,-.045,.04],new Ot)),n.rig.move("R",this.pose(n,"R",E(-.33,1.16,.26),E(.55,.1,.8),E(.8,0,-.55),"cup"),.6)}}this.snd.play("win"),this.ui.win(t.winner),await this.w(6)}hit(t,e){let n=this.held[this.me];if(!n||this.raise<.5||this.third(this.seats[this.me]))return-1;let s=E(),r=-1,a=1e9,o=this.r.domElement.clientWidth,l=this.r.domElement.clientHeight;for(let c=n.length-1;c>=0;c--){let h=n[c],u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,p])=>(s.set(m*ri/2*h.s,p*ze/2*h.s,0).applyQuaternion(h.q).add(h.p).project(this.cam),[(s.x+1)/2*o,(1-s.y)/2*l])),f=!0;for(let m=0;m<4;m++){let[p,_]=u[m],[w,b]=u[(m+1)%4];(w-p)*(e-_)-(b-_)*(t-p)>6*Math.hypot(w-p,b-_)&&(f=!1)}if(f)return c;let d=(u[0][0]+u[2][0])/2,g=(u[0][1]+u[2][1])/2,v=Math.hypot(d-t,g-e);v<a&&(a=v,r=c)}return a<34?r:-1}pick(t){let e=this.held[this.me];e?.[t]&&(this.sel.has(t)?this.sel.delete(t):(this.sel.size>=3&&this.sel.delete([...this.sel][0]),this.sel.add(t)),e.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:[0,0,0,0]}),this.snd.card("draw",{at:.03,gain:.45}),this.own(this.me,.12,0))}hover(t){this.held[this.me]?.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:s===t?[1,.95,.8,.35]:[0,0,0,0]})}clearSel(){this.sel.clear(),(this.held[this.me]||[]).forEach(t=>t.tint=[0,0,0,0])}live(t){for(let e of Object.values(this.seats)){if(!e.alive)continue;let n=this.R(e),s=this.now===e.id;n.tap||={},e.fid=(e.fid??Se(1.5,5))-t;let r=e.tapT>this.time?1:0;if(n.tap.R=(n.tap.R||0)+(r-(n.tap.R||0))*Math.min(1,t*6),e.fid>0)continue;e.fid=s?Se(1.6,3.2):Se(3,7);let a=Math.random();if(n.arms){a<.4&&(e.tapT=this.time+Se(.9,1.8));continue}if(a<.45){this.habit(e,n),e.fid+=2;continue}let o=this.mode==="deck"&&this.held[e.id]?.length,l=c=>this.w(c).then(()=>{e.alive&&!this.cur&&(this.idle(e,.7),this.gaze(e,this.now||e.id))},()=>0);if(o&&e.up)n.look=[.16,.55],n.move("L",this.pose(e,"L",E(.1,.985,.27),E(-.24,.88,.28),E(-.08,.3,-1),"fan"),.6),n.to({lean:.11},.6),l(Se(1.2,2));else if(a<.88){let c=this.ids.filter(h=>h!==e.id&&this.seats[h].alive);c.length&&this.gaze(e,c[Math.floor(Math.random()*c.length)]),l(Se(1,1.8))}else n.to({side:Se(-.07,.07),lean:Se(-.05,.1),twist:Se(-.08,.08)},.8),l(Se(1.4,2.4))}}habit(t,e){let n=this.info[t.id]?.ch,s=this.time,r={falcon:1.5,camel:2.6,hyena:1.3,fennec:1.1}[n]||1.4;if(n==="falcon"){t.tapT=this.time+r;return}(this.eases||=[]).push(()=>{let a=this.time-s,o=a/r,l=o<1&&t.alive&&!this.cur,c=l?Math.sin(Math.PI*o)**.5:0;return n==="camel"?(e.v.jaw=.16*c*(.5-.5*Math.cos(a*7.5)),e.v.roll=Rc.camel.b[3]+.03*c*Math.sin(a*3.75)):n==="hyena"?(e.v.jaw=c*(.34+.16*Math.sin(a*27)),e.v.y=-.33+.007*c*Math.sin(a*27)):e.v.ear=c*.75*Math.sin(a*17),l})}frame(t){let e=t;if(t=Math.min(t,.3)*this.rate*(this.lite||1),document.hidden)return;for(let o=t;o>1e-6;o-=.034)this.step(Math.min(o,.034));let n=this.cam,s=this.cq,r=this.drag;if(!r.on&&!r.keep){let o=Math.exp(-e*4.5);r.x*=o,r.y*=o,r.man*=o}if(this.kick*=Math.exp(-e*7),this.camOnly(e),this.draw(),this.labels(),this.lite)return;let a=this.r.shadowMap;a.autoUpdate=!1,a.needsUpdate=!0,this.r.render(this.sc,n),this.pace(e)}grab(){let t=this.drag,e=1-t.man;t.x+=this.hd.yaw*e,t.y+=this.hd.pitch*e,t.man=1,t.on=t.keep=!0}letGo(){this.drag.keep=!1}camOnly(){let t=this.cam,e=this.cq;if(t.position.copy(e.p),this.view==="menu"){let a=Math.sin(this.time*.11)*.12;t.position.applyAxisAngle(cf,a)}t.up.set(0,1,0),t.lookAt(e.l),this.halfH=Math.tan(e.f*Math.PI/360),this.halfW=this.halfH*this.asp;let n=this.kick*.012,s=this.time,r=this.hd;if(this.view==="play"){let a=this.shot("up"),o=this.base,l=new Ot().setFromRotationMatrix(new Lt().lookAt(a.p,a.l,cf));o?(o.p.copy(a.p),o.q.copy(l)):this.base={p:a.p,q:l},this.clipOn&&this.base.q.multiply(Ut(r.pitch)),this.clipOn===2&&this.base.p.add(E(r.x,r.y,r.z));let c=Xt(r.up,-.1,1.1);t.position.lerp(a.p,c),t.quaternion.slerp(l,Xt(c,0,1)),t.position.add(E(r.x,r.y,r.z)),t.quaternion.premultiply(Ut(0,r.yaw*(1-this.drag.man))).multiply(Ut(r.pitch*(1-this.drag.man))).multiply(Ut(0,0,r.roll))}else this.base={p:t.position.clone(),q:t.quaternion.clone()};t.quaternion.premultiply(Ut(0,this.drag.x+Math.sin(s*61)*n)).multiply(Ut(this.drag.y+Math.sin(s*73)*n+Math.sin(s*.8)*.0022,Math.sin(s*.53)*.002)),t.fov!==e.f&&(t.fov=e.f),t.updateProjectionMatrix(),t.updateMatrixWorld()}step(t){this.time+=t;let e=this.waits.filter(s=>s.t<=this.time);if(e.length){this.waits=this.waits.filter(s=>s.t>this.time);for(let s of e)s.ok()}if(this.eases&&(this.eases=this.eases.filter(s=>s())),this.ct){let s=this.ct;s.t+=t;let r=si.io(Xt(s.t/s.dur,0,1)),a=this.cq;a.p.lerpVectors(s.a.p,s.b.p,r),a.l.lerpVectors(s.a.l,s.b.l,r),a.f=Cn(s.a.f,s.b.f,r),r>=1&&(this.ct=null)}if(this.view==="play"&&(this.cur||this.head(this.now&&this.now!==this.me?{yaw:this.yawTo(this.now)}:this.raise&&this.mode==="dice"?{roll:this.port?-.1:-.13,pitch:this.port?-.08:-.03,z:-.04}:{},4.5),this.live(t),this.spring(this.hd,{...this.hT,up:this.raise||this.lean||0},this.hW,t)),this.bigT?.(),this.oryx?.root.visible){let s=this.oryx;s.v.pitch=.36+Math.sin(this.time*3.1)*.07,s.v.side=Math.sin(this.time*1.55)*.05,s.update(t)}for(let s in this.lobbyR){let r=this.lobbyR[s];r.v.yaw=Math.sin(this.time*.5+r.root.position.x*3)*.18,r.update(t)}for(let s of Object.values(this.seats)){if(s.cup&&this.cup(s),s.fp&&s.fp.root.visible){let r=this.port?E(.2,1.02,-.4):E(.2,1.1,-.1);r.y-=.5*Xt((Math.abs(this.drag.x)-.12)/.5,0,1),s.fp.S.L.sh=r,s.fp.S.R.sh=E(-r.x,r.y,r.z),s.fp.update(t)}s.rig.root.visible&&s.rig.update(t),s.g.updateMatrixWorld(!0)}this.ringC.lerp(new kt(this.ringT||16773336),1-Math.exp(-t*8)),this.ring.material.color.copy(this.ringC),this.arrow.material.color.copy(this.ringC);for(let s of this.cards)s.vis&&s.step(t);let n=this.dust.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-t*.012*(1+s%3);r<.85&&(r=2),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(this.time*.3+s)*t*.008)}n.needsUpdate=!0}draw(){let t=new Lt,e=E(),n=new Lt().makeScale(0,0,0),s=0;for(let a of this.cards)a.vis&&(this.cardM.setMatrixAt(s,t.compose(a.p,a.q,e.setScalar(a.s))),this.aF.setX(s,a.face),this.aT.setXYZW(s,...a.tint),this.aB.setX(s,a.b),s++);this.cardM.count=s,this.cardM.visible=s>0,this.cardM.instanceMatrix.needsUpdate=this.aF.needsUpdate=this.aT.needsUpdate=this.aB.needsUpdate=!0;let r=0;if(this.mode==="dice"&&!this.diceHide&&this.view!=="menu"&&this.view!=="lobby"){let a=[[0,0],[.025,.012],[-.022,.017],[.012,-.024],[-.017,-.018]],o={1:Ut(),6:Ut(Math.PI),2:Ut(-Le),5:Ut(Le),3:Ut(0,0,Le),4:Ut(0,0,-Le)};for(let l of Object.values(this.seats)){let c=this.dv?.[l.id],h=l.cup.userData.k;!c||!l.alive||Math.abs(h.r)+h.y+Math.abs(h.x)<.02||c.forEach((u,f)=>{this.dice.setMatrixAt(r++,t.compose(this.at(l.id,a[f][0],Qt+.0108,.43+this.near(l)+a[f][1]),Ut(0,l.a+f*1.3).multiply(o[u]),E(1,1,1)))})}}this.dice.count=r,this.dice.visible=r>0,this.dice.instanceMatrix.needsUpdate=!0;for(let a of Object.values(this.seats))if(a.strip?.m.visible){let o=a.strip.m,l=si.out(Xt((this.time-a.strip.t0)/.2,0,1));a.fp&&!this.third(a)?(o.position.copy(this.at(a.id,this.port?-.03:Xt(.27+(354+(innerWidth>2*innerHeight?50:0)-innerWidth/2)/innerHeight,.08,.36),Qt+.004,this.port?.6:.76)),o.rotation.set(-Le,0,0)):(o.position.copy(this.at(a.id,0,this.port&&Math.abs(Math.sin(a.a))<.1?1.09:.985,.46)),o.quaternion.copy(this.cam.quaternion));{let c=l*(this.port?this.third(a)?.9:.95:1.05);o.scale.set(c,c,1)}}this.flash.visible&&(this.flash.quaternion.copy(this.cam.quaternion),this.flash.material.opacity<=.01&&(this.flash.visible=!1))}labels(){let t=[],e=this.r.domElement.clientWidth,n=this.r.domElement.clientHeight,s=E(),r=(a,o)=>{s.copy(o).project(this.cam),t.push({id:a,x:(s.x+1)/2*e,y:(1-s.y)/2*n,ok:s.z<1&&Math.abs(s.x)<(this.drag.man>.3?1.08:1.9)})};if(this.view==="lobby")for(let a in this.lobbyR){let o=this.lobbyR[a];r(o.id,E(o.root.position.x,-20.03,o.root.position.z+.15))}else if(this.view==="play"||this.view==="spec")for(let a of Object.values(this.seats))this.third(a)&&(r(a.id,this.at(a.id,0,a.alive?{fennec:1.8,camel:1.72}[this.info[a.id]?.ch]||1.68:1.12,a.alive?0:.5)),Math.abs(Math.sin(a.a))<.1&&(t.at(-1).mid=1));this.ui.labels(t)}pace(t){if(this.fixed||this.step2>1)return;if(this.calm>0){this.calm-=Math.min(t,.1),this.pn=this.pt=this.bad=0;return}if(t>.2||(this.pn=(this.pn||0)+1,this.pt=(this.pt||0)+t,this.pt<2))return;let e=this.fps=this.pn/this.pt;if(this.pn=this.pt=0,this.bad=e<48?(this.bad||0)+1:0,!(this.bad<3))if(this.bad=0,this.calm=4,this.step2=(this.step2||0)+1,this.step2===1){let n=this.spot.shadow;n.mapSize.set(1024,1024),n.map?.dispose(),n.map=null}else this.dpr>1.7&&(this.dpr=1.7,this.r.setPixelRatio(1.7),this.r.setSize(innerWidth,innerHeight,!1))}warm(){let t=new Ze,e=this.sc,n=l=>(t.add(l),l),s=[],r=l=>{s.push([l,l.visible,l.frustumCulled]),l.visible=!0,l.frustumCulled=!1};for(let l of["falcon","camel","hyena","fennec"])n(new Fn(this.data[l],{mat:this.mat(l)}).root),n(new Fn(this.data[l],{arms:!0,mat:this.mat(l)}).root);for(let l of["gun","cup","bottle"])n(this.mesh(l));n(new oe(new Oe(.1,.1),this.stainM=new je({map:this.stainT,transparent:!0,opacity:.8,depthWrite:!1,roughness:.35}))),e.add(t),e.traverse(r);let a=[this.dice.count,this.cardM.count];this.dice.count=this.cardM.count=1;let o=new Ne(60,1,.1,60);o.position.set(0,1.6,3.4),o.lookAt(0,.9,0),this.r.shadowMap.autoUpdate=!0,this.r.render(e,o),[this.dice.count,this.cardM.count]=a;for(let[l,c,h]of s)l.visible=c,l.frustumCulled=h;e.remove(t),t.traverse(l=>l.skeleton?.dispose())}};var Qa={tap:i=>i.noise(0,.025,2600,"bandpass",.25),select:i=>{i.noise(0,.05,3400,"bandpass",.3),i.tone(0,.05,620,760,.06,"triangle")},slide:i=>i.noise(0,.16,2400,"bandpass",.3,5200,.05),shuffle:i=>{for(let t=0;t<16;t++)i.noise(t*.045+i.r(.012),.035,3e3+i.r(1200),"bandpass",.22);i.thud(.8,.25)},deal:i=>{for(let t=0;t<5;t++)i.noise(t*.11,.08,2600,"bandpass",.3,4400),i.thud(t*.11+.07,.12)},slap:i=>{i.noise(0,.07,1800,"lowpass",.55),i.thud(0,.5)},flip:i=>{i.noise(0,.1,2800,"bandpass",.35,5200),i.thud(.1,.18)},dice:i=>{for(let t=0;t<13;t++)i.noise(t*.055+i.r(.025),.03,1500+i.r(1600),"bandpass",.5)},cup:i=>{i.thud(0,.7),i.noise(0,.06,900,"lowpass",.5)},turn:i=>{i.tone(0,.5,523,523,.12,"sine"),i.tone(.11,.6,784,784,.12,"sine")},tick:i=>i.noise(0,.02,4200,"bandpass",.45),liar:i=>{i.thud(0,.8),i.noise(0,.12,700,"lowpass",.3)},truth:i=>[523,659,784].forEach((t,e)=>i.tone(e*.09,.4,t,t,.13,"triangle")),lie:i=>[311,277,208].forEach((t,e)=>i.tone(e*.13,.42,t,t*.97,.16,"triangle")),spin:i=>{let t=0;for(let e=0;e<18;e++)i.noise(t,.018,3800,"bandpass",.4),t+=.028+e*.0035},cock:i=>{i.noise(0,.02,2600,"bandpass",.7),i.noise(.09,.03,1500,"bandpass",.8)},heart:i=>[0,.16,.9,1.06].forEach((t,e)=>i.tone(t,.16,62,44,e%2?.4:.6,"sine")),click:i=>{i.noise(0,.018,3200,"bandpass",.9),i.tone(0,.05,900,500,.1,"square",2200)},bang:i=>{i.noise(0,.5,5200,"lowpass",.7,220),i.noise(0,.05,7e3,"highpass",.3),i.tone(0,.4,130,34,.5,"sine"),i.noise(.08,1.3,900,"lowpass",.2,160)},drink:i=>{[0,.3,.62].forEach(t=>i.tone(t,.13,170,330,.3,"sine")),i.noise(0,.8,700,"lowpass",.08)},glass:i=>[2093,3136,4410].forEach((t,e)=>i.tone(e*.012,.45,t,t*.995,.09,"sine")),fall:i=>{i.thud(0,1),i.noise(0,.18,500,"lowpass",.6),i.thud(.14,.4)},win:i=>[392,494,587,784].forEach((t,e)=>{i.tone(e*.13,.7,t,t,.13,"triangle"),i.tone(e*.13,.7,t/2,t/2,.08,"sine")})},_x={draw:[[.1,.17,.07],[.35,.21,.11],[.64,.18,.06],[.9,.19,.03]],land:[[1.17,.21,.05],[1.46,.2,.04],[1.74,.23,.05],[2.05,.2,.04],[2.33,.19,.03]],flip:[[2.6,.21,.07],[2.89,.18,.02],[3.15,.22,.06],[3.45,.19,.05]],fan:[[3.72,.46,.3],[4.26,.48,.32]],lay:[[4.82,.34,.04],[5.24,.33,.03],[5.65,.35,.05]],shuffle:[[6.08,.72,.166],[6.88,.824,.697]]},Mx={draw:"slide",land:"slap",flip:"flip",fan:"slide",lay:"slide",shuffle:"shuffle"},py=Object.keys(Qa);function Ns(i,t,e){let n=i.sampleRate*2,s=Ns.b?.sampleRate===i.sampleRate?Ns.b:i.createBuffer(1,n,i.sampleRate);if(s!==Ns.b){let c=s.getChannelData(0);for(let h=0;h<n;h++)c[h]=Math.random()*2-1;Ns.b=s}let r=1+(Math.random()-.5)*.06,a=Math.max(e,i.currentTime),o=(c,h,u,f=.004)=>{let d=i.createGain();return d.gain.setValueAtTime(0,a+c),d.gain.linearRampToValueAtTime(u,a+c+f),d.gain.exponentialRampToValueAtTime(4e-4,a+c+Math.max(h,f+.01)),d.gain.linearRampToValueAtTime(0,a+c+Math.max(h,f+.01)+.01),d.connect(t),d},l={r:c=>Math.random()*c,noise(c,h,u,f,d,g,v){let m=i.createBufferSource(),p=i.createBiquadFilter();m.buffer=s,m.loop=!0,p.type=f,p.Q.value=f==="bandpass"?1.1:.7,p.frequency.setValueAtTime(u*r,a+c),g&&p.frequency.exponentialRampToValueAtTime(g,a+c+h),m.connect(p).connect(o(c,h,d,v)),m.start(a+c,Math.random()),m.stop(a+c+h+.1)},tone(c,h,u,f,d,g,v){let m=i.createOscillator();m.type=g,m.frequency.setValueAtTime(u*r,a+c),m.frequency.exponentialRampToValueAtTime(f*r,a+c+h);let p=m;if(v){let _=i.createBiquadFilter();_.type="lowpass",_.frequency.value=v,p=m.connect(_)}p.connect(o(c,h,d)),m.start(a+c),m.stop(a+c+h+.1)},thud:(c,h)=>l.tone(c,.13,150,55,h*.55,"sine")};return l}var bx=.1025,uf=168.75556,Dc=.26,Ka=.08;function ff({dir:i="assets/",ver:t="1",voices:e=[]}={}){let n,s,r,a,o=!1,l=!1,c=null,h=0,u=0,f=!1,d=null,g=0,v={},m=()=>{if(!n){n=new(globalThis.AudioContext||globalThis.webkitAudioContext),a=n.createGain(),a.gain.value=o?0:1;let P=n.createDynamicsCompressor();P.threshold.value=-8,P.ratio.value=12,a.connect(P).connect(n.destination),s=n.createGain(),s.connect(a),r=n.createGain(),r.gain.value=0,r.connect(a),l&&b();for(let A of e)w(A,44100);w("cards",44100).then(A=>{if(!A)return;let I=A.getChannelData(0),T=0;for(;T<I.length&&Math.abs(I[T])<.012;)T++;g=Math.min(.06,Math.max(0,T/A.sampleRate-bx)),d=A})}n.state!=="running"&&n.resume().catch(()=>{})},p=22050,_={},w=(P,A)=>_[P]||=fetch(`${i}${P}.mp3?v=${t}`).then(I=>{if(!I.ok)throw I.status;return I.arrayBuffer()}).then(I=>new Promise((T,x)=>new(globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext)(1,1,A).decodeAudioData(I,T,x))).catch(()=>(delete _[P],null)),b=async()=>{let P=await w("bar",p);if(!P||!l||c||!n)return;c=n.createBufferSource(),c.buffer=P,c.loop=!0,c.loopStart=.3,c.loopEnd=.3+uf,c.connect(r);let A=r.gain;A.cancelScheduledValues(n.currentTime),A.setValueAtTime(0,n.currentTime),A.linearRampToValueAtTime(f?Ka:Dc,n.currentTime+2.5),c.start(0,.3+u),h=n.currentTime-u};return{wake:m,play(P,A=0){n?.state==="running"&&Qa[P]&&Qa[P](Ns(n,s,n.currentTime+A))},card(P,{at:A=0,pan:I=0,gain:T=1}={}){if(n?.state!=="running")return;let x=d,y=_x[P];if(!x){A<.3&&Qa[Mx[P]](Ns(n,s,n.currentTime+A));return}let C=Math.floor(Math.random()*y.length);y.length>1&&C===v[P]&&(C=(C+1)%y.length),v[P]=C;let[B,L,D]=y[C],Z=.95+Math.random()*.1,G=D/Z,tt=Math.max(0,G-A)*Z,V=n.currentTime+Math.max(0,A-G),j=n.createBufferSource(),ot=n.createGain();if(j.buffer=x,j.playbackRate.value=Z,ot.gain.setValueAtTime(0,V),ot.gain.linearRampToValueAtTime(T*(.88+Math.random()*.24),V+.004),j.connect(ot),I&&n.createStereoPanner){let ft=n.createStereoPanner();ft.pan.value=I,ot.connect(ft).connect(s)}else ot.connect(s);j.start(V,g+B+tt,L-tt)},async say(P,A=0,I=1,T=0,x=0){if(n?.state!=="running")return;let y=await w(P,44100);if(!y)return;let C=n.createBufferSource(),B=n.createGain();if(C.buffer=y,B.gain.value=I,C.connect(B),n.createStereoPanner){let L=n.createStereoPanner();L.pan.value=A,B.connect(L).connect(s)}else B.connect(s);if(c){let L=r.gain,D=n.currentTime;L.setTargetAtTime(Ka,D,.05),L.setTargetAtTime(f?Ka:Dc,D+(x||y.duration),.4)}return x?C.start(0,T,x):C.start(),x||y.duration},music(P){l=P,P?n&&b():c&&(u=(n.currentTime-h)%uf,c.stop(),c=null)},duck(P){f=P,n&&c&&(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(P?Ka:Dc,n.currentTime,.25))},mute(P){o=P,n&&a.gain.setTargetAtTime(P?0:1,n.currentTime,.02)}}}var wx=["K","Q","A"],Sx=(i,t)=>{for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i},ja=(i,t,e)=>{let n=i.order.length,s=i.order.indexOf(t);for(let r=1;r<=n;r++){let a=i.order[(s+r)%n];if(a!==t&&i.p[a].alive&&(!e||e(a)))return a}return null},Os=i=>i.order.filter(t=>i.p[t].alive),Tx=i=>t=>i.p[t].hand.length>0;function pf({mode:i="deck",players:t,rng:e=Math.random,onesWild:n=!1}){if(t.length<2||t.length>4||new Set(t).size!==t.length)throw Error("2 to 4 different players");let s={mode:i,onesWild:n,order:[...t],p:{},round:0,turn:null,last:null,table:null,phase:"show",winner:null,starter:t[Math.floor(e()*t.length)]};for(let r of t)s.p[r]={alive:!0,hand:[],shots:0,bullet:Math.floor(e()*6),bottles:2};return s}function to(i,t=Math.random){if(i.phase!=="show")return null;if(i.round++,i.last=null,i.turn=i.starter,i.phase="turn",i.mode==="deck"){i.table=wx[Math.floor(t()*3)];let e=Sx([..."KKKKKKQQQQQQAAAAAAJJ"],t);for(let n of i.order)i.p[n].hand=i.p[n].alive?e.splice(0,5):[]}else for(let e of i.order)i.p[e].hand=i.p[e].alive?Array.from({length:5},()=>1+Math.floor(t()*6)):[];return[{e:"deal",round:i.round,table:i.table,turn:i.turn}]}var Uc=i=>i.phase==="turn"&&!!i.last&&(i.mode==="deck"?!Os(i).some(t=>t!==i.turn&&i.p[t].hand.length):i.last.n>=Os(i).length*5&&i.last.face===6),Ax=(i,t,e)=>Number.isInteger(t)&&Number.isInteger(e)&&e>=1&&e<=6&&t>=1&&t<=Os(i).length*5&&(!i.last||t>i.last.n||t===i.last.n&&e>i.last.face);function df(i,t,e){let n=i.last,s=[{e:"call",by:t,on:n.by,auto:!!e}],r;if(i.mode==="deck")r=n.cards.every(l=>l===i.table||l==="J"),s.push({e:"reveal",cards:[...n.cards],truth:r});else{let l={},c=0;for(let h of Os(i))l[h]=[...i.p[h].hand],c+=l[h].filter(u=>u===n.face||i.onesWild&&u===1).length;r=c>=n.n,s.push({e:"reveal",hands:l,total:c,n:n.n,face:n.face,truth:r})}let a=r?t:n.by,o=i.p[a];if(i.mode==="deck"){let l=o.shots===o.bullet;o.shots++,o.alive=!l,s.push({e:"shot",who:a,shots:o.shots,dead:l})}else o.bottles--,o.alive=o.bottles>0,s.push({e:"drink",who:a,bottles:o.bottles,dead:!o.alive});return i.starter=o.alive?a:ja(i,a),Ex(i,s),s}function Ex(i,t){i.turn=null;let e=Os(i);e.length<2?(i.phase="end",i.winner=e[0]??null,t.push({e:"end",winner:i.winner})):i.phase="show"}function Fs(i,t,e){if(i.phase!=="turn"||i.turn!==t||!e||typeof e!="object")return null;if(e.t==="call")return i.last?df(i,t):null;if(Uc(i))return null;let n=i.p[t];if(i.mode==="deck"&&e.t==="play"){let s=e.cards;if(!Array.isArray(s)||s.length<1||s.length>3||new Set(s).size!==s.length||!s.every(c=>Number.isInteger(c)&&c>=0&&c<n.hand.length))return null;let r=s.map(c=>n.hand[c]);n.hand=n.hand.filter((c,h)=>!s.includes(h)),i.last={by:t,cards:r,n:r.length};let a=[{e:"play",by:t,n:r.length,table:i.table,left:n.hand.length}],o=Os(i).length===2,l=ja(i,t,Tx(i));return!l||o&&!n.hand.length?a.concat(df(i,ja(i,t),!0)):(i.turn=l,a.push({e:"turn",who:l}),a)}return i.mode==="dice"&&e.t==="bid"&&Ax(i,e.n,e.face)?(i.last={by:t,n:e.n,face:e.face},i.turn=ja(i,t),[{e:"bid",by:t,n:e.n,face:e.face},{e:"turn",who:i.turn}]):null}function Nc(i){if(i.phase!=="turn")return null;if(Uc(i))return Fs(i,i.turn,{t:"call"});if(i.mode==="deck")return Fs(i,i.turn,{t:"play",cards:[0]});let t=i.last;return Fs(i,i.turn,t?t.face<6?{t:"bid",n:t.n,face:t.face+1}:{t:"bid",n:t.n+1,face:1}:{t:"bid",n:1,face:1})}function eo(i,t){return{mode:i.mode,onesWild:i.onesWild,round:i.round,phase:i.phase,turn:i.turn,table:i.table,winner:i.winner,last:i.last&&{by:i.last.by,n:i.last.n,...i.mode==="dice"&&{face:i.last.face}},hand:i.p[t]?[...i.p[t].hand]:[],mustCall:i.turn===t&&Uc(i),players:i.order.map(e=>({id:e,alive:i.p[e].alive,count:i.p[e].hand.length,shots:i.p[e].shots,bottles:i.p[e].bottles}))}}function mf(i,t=Math.random){if(i.mustCall)return{t:"call"};if(i.mode==="deck"){let o=i.hand.flatMap((c,h)=>c===i.table||c==="J"?[h]:[]),l=i.hand.flatMap((c,h)=>c===i.table||c==="J"?[]:[h]);return i.last&&t()<[0,.12,.3,.55][i.last.n]+o.length*.07?{t:"call"}:o.length&&t()<.7?{t:"play",cards:o.slice(0,1+Math.floor(t()*Math.min(3,o.length)))}:{t:"play",cards:(l.length?l:o).slice(0,t()<.75?1:2)}}let e=i.players.filter(o=>o.alive).length*5,n=o=>i.hand.filter(l=>l===o||i.onesWild&&l===1).length,s=o=>n(o)+(e-5)*(i.onesWild&&o!==1?1/3:1/6),r=i.last;if(r&&r.n>s(r.face)+.6+t()*1.4)return{t:"call"};let a=[];for(let o=1;o<=6;o++){let l=r?o>r.face?r.n:r.n+1:Math.max(1,Math.round(s(o))-1);l<=e&&a.push([s(o)-l+t()*.8,l,o])}return a.length?(a.sort((o,l)=>l[0]-o[0]),{t:"bid",n:a[0][1],face:a[0][2]}):{t:"call"}}var Sr=["falcon","camel","hyena","fennec"],Bc=1,Oc=["Rattle","Duke","Mirage","Sly","Copper","Velvet"],Tr=i=>(Array.from(String(i??"").normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu,"").replace(/\s+/g," ").trim()).slice(0,12).join("")||"Player").trim();function vf({code:i,me:t,name:e,ch:n,solo:s=!1,send:r,save:a=()=>{},now:o=()=>Date.now(),rng:l=Math.random,speed:c=1,saved:h=null}){let u=h||{code:i,me:t,solo:s,mode:"deck",ones:!1,seats:[],wait:[],s:null,seq:0,turnNo:0},f=null,d=null,g=null,v=0,m=new Set,p=!1,_=q=>u.seats.find(H=>H.id===q),w=()=>[...u.seats,...u.wait],b=()=>w().filter(q=>!q.bot&&q.on),P=q=>{let H=u.seats.map(it=>it.ch);return Sr.includes(q)&&!H.includes(q)?q:Sr.find(it=>!H.includes(it))},A=()=>({code:u.code,host:u.me,mode:u.mode,ones:u.ones,solo:u.solo,playing:!!u.s,seats:u.seats.map(({id:q,name:H,ch:it,bot:ht,on:K})=>({id:q,name:H,ch:it,bot:!!ht,on:K})),wait:u.wait.map(({id:q,name:H})=>({id:q,name:H}))}),I=()=>a({...u,at:o()}),T=()=>Math.max(0,v-o())/c,x=q=>{for(let H of b())r(H.id,q(H.id))},y=()=>{I(),x(q=>({t:"lobby",you:q,L:A()}))},C=q=>r(q,{t:"sync",you:q,L:A(),seq:u.seq,no:u.turnNo,v:u.s&&eo(u.s,q),left:f?30*1e3:T(),busy:!!f}),B=(q,H)=>{clearTimeout(d),d=setTimeout(q,Math.max(0,H))};function L(q){clearTimeout(g);let it=o();f=q.map(ht=>({e:ht,end:it+=br(ht,u.s.mode)*1e3*c})),m.clear(),u.seq++,u.s.phase==="turn"&&u.turnNo++,I(),x(ht=>({t:"ev",seq:u.seq,no:u.turnNo,ev:q,v:eo(u.s,ht),names:void 0})),D()}let D=()=>B(Z,f[f.length-1].end-o());function Z(){if(p)return;f=null,m.clear();let q=u.s;if(q){if(q.phase==="show")return L(to(q,l));if(q.phase==="end")return V();G(30)}}function G(q){v=o()+q*1e3*c,x(()=>({t:"clock",no:u.turnNo,left:q*1e3})),B(()=>{let H=Nc(u.s);H&&L(H)},q*1e3*c+400),tt()}function tt(){clearTimeout(g);let q=u.s;if(f||q?.phase!=="turn")return;let H=_(q.turn),it=u.turnNo;if(!H.bot&&H.on)return;let ht=H.bot?1500+l()*2300:H.gone?2500:Math.max(1500,20*1e3-(o()-H.off));g=setTimeout(()=>{if(p||u.turnNo!==it||f||!H.bot&&H.on)return;let K=Fs(q,H.id,mf(eo(q,H.id),l))||Nc(q);K&&L(K)},ht*c)}function V(){u.s=null,v=0;for(let q of u.wait){if(u.seats.length>=4){let H=u.seats.findLastIndex(it=>it.bot);if(H<0)break;u.seats.splice(H,1)}u.seats.push({...q,ch:P(q.ch)}),q.in=1}u.wait=u.wait.filter(q=>!q.in),u.seats=u.seats.filter(q=>q.bot||q.on||q.id===u.me),y()}function j(){u.s||u.seats.length<2||(u.s=pf({mode:u.mode,players:u.seats.map(q=>q.id),rng:l,onesWild:u.ones}),y(),L(to(u.s,l)))}function ot(q,H){if(H.v!==Bc)return"Refresh to update";let it=w().find(ht=>ht.id===q);if(it)it.on=!0,it.gone=0,H.name&&!u.s&&(it.name=Tr(H.name)),clearTimeout(it.id&&ft.get(q));else if(it={id:q,name:Tr(H.name),ch:H.ch,on:!0},u.s){if(u.seats.filter(ht=>!ht.bot).length+u.wait.length>=4)return"This table is full";u.wait.push(it)}else{if(u.seats.length>=4){let ht=u.seats.findLastIndex(K=>K.bot);if(ht<0)return"This table is full";u.seats.splice(ht,1)}it.ch=P(it.ch),u.seats.push(it)}}let ft=new Map;function Rt(q,H){let it=w().find(ht=>ht.id===q);if(!(!it||!it.on&&!H)){if(it.on=!1,it.off=o(),it.gone=H?1:0,u.wait=u.wait.filter(ht=>ht.id!==q),u.s)tt();else{let ht=()=>{!it.on&&!u.s&&(u.seats=u.seats.filter(K=>K!==it),y())};H?ht():ft.set(q,setTimeout(ht,20*1e3*c))}y(),Bt()}}function Bt(){if(!f)return;let q=o(),H=f.findIndex(vt=>vt.end>q+150);if(H<0)return;let it=b().filter(vt=>m.has(vt.id+":"+H)).length,ht=b().length;if(!it||it<ht){it&&x(()=>({t:"votes",seq:u.seq,k:H,h:it,n:ht}));return}let K=f[H].end-q-250;if(K>0)for(let vt=H;vt<f.length;vt++)f[vt].end-=K;x(()=>({t:"ff",seq:u.seq,k:H})),D()}function J(q,H){if(p||!H||typeof H!="object")return;let it=w().find(K=>K.id===q),ht=q===u.me;if(it){if(H.t==="hi"){C(q),y();return}if(H.t==="sync")return C(q);if(H.t==="act"){if(f||!u.s||H.no!==u.turnNo)return;let K=Fs(u.s,q,H.a);K?L(K):C(q);return}if(H.t==="skip"){f&&H.seq===u.seq&&Number.isInteger(H.k)&&(m.add(q+":"+H.k),Bt());return}if(!u.s){if(H.t==="ch"&&_(q)&&Sr.includes(H.ch)){let K=u.seats.find(vt=>vt.ch===H.ch);if(K&&K!==it){if(!K.bot)return;K.ch=it.ch}it.ch=H.ch,y()}if(ht){if(H.t==="mode"&&["deck","dice"].includes(H.mode)&&(u.mode=H.mode,y()),H.t==="ones"&&(u.ones=!!H.on,y()),H.t==="bot"&&u.seats.length<4){let K=u.seats.map(vt=>vt.name);u.seats.push({id:"b-"+Math.floor(l()*1e9).toString(36),name:Oc.filter(vt=>!K.includes(vt))[Math.floor(l()*(Oc.length-K.filter(vt=>Oc.includes(vt)).length))],ch:P(),bot:!0,on:!0}),y()}if(H.t==="kick"&&H.id!==u.me){let K=_(H.id);K&&(u.seats=u.seats.filter(vt=>vt!==K),K.bot||r(K.id,{t:"no",m:"The host removed you"}),y())}H.t==="start"&&j()}}}}function at(){for(let it of w())!it.bot&&it.id!==u.me&&(it.on=!1,it.off=o());let q=_(u.me);q&&(q.on=!0);let H=u.s;if(!H)return u.seats=u.seats.filter(it=>it.bot||it.on),y();if(u.seq++,H.phase==="end")return V();if(C(u.me),H.phase==="show")return L(to(H,l));u.turnNo++,C(u.me),G(30)}return h||u.seats.push({id:t,name:Tr(e),ch:P(n),on:!0}),{hi:ot,drop:Rt,msg:J,sync:C,resume:at,pushLobby:y,back:V,start:j,get R(){return u},away:q=>x(()=>({t:"away",on:q})),stop(){p=!0,clearTimeout(d),clearTimeout(g);for(let q of ft.values())clearTimeout(q)}}}var yf=new URLSearchParams(location.search),no=["localhost","127.0.0.1"].includes(location.hostname)?yf.get("ps"):null,_f="bluff-ksa-",Mf=()=>{if(!no)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[i,t]=no.split(":");return{host:i,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},xf=null,bf=()=>xf||=new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src="vendor/peerjs.min.js?v=1",e.onload=i,e.onerror=()=>{xf=null,t()},document.head.append(e)}),zc=i=>location.origin+location.pathname+"?r="+i+(no?"&ps="+no:""),Ti=(yf.get("r")||"").replace(/\D/g,"").slice(0,5),kc=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function wf({room:i,onHi:t,onMsg:e,onDrop:n,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||bf().then(()=>{o||(a=new window.Peer(_f+i,Mf()),a.on("open",()=>s("")),a.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let f=()=>{let d=r.get(u);r.delete(u),d?.id&&![...r.values()].some(g=>g.id===d.id)&&n(d.id)};u.on("data",d=>{let g=r.get(u);if(!(!g||!d||typeof d!="object")&&(g.at=Date.now(),d.t!=="p"))if(d.t==="hi"){let v=String(d.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(v))return;let m=kc(v);d.id=m;let p=t(m,d);if(p){u.send({t:"no",m:p});return}for(let[_,w]of[...r])_!==u&&w.id===m&&r.delete(_);g.id=m,e(m,d)}else if(d.t==="bye"){let v=g.id;g.id=null,v&&n(v,1)}else g.id&&e(g.id,d)}),u.on("close",f),u.on("error",f)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",u=>{if(u.type==="unavailable-id"){s("Setting up the table…");try{a.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("Weak connection, trying again…")}))}).catch(()=>{s("Weak connection, trying again…"),setTimeout(l,3e3)})};l();let c=(u,f)=>{try{u.open&&u.send(f)}catch{}},h=setInterval(()=>{for(let[u,f]of[...r])if(Date.now()-f.at>15e3){r.delete(u);try{u.close()}catch{}f.id&&![...r.values()].some(d=>d.id===f.id)&&n(f.id)}else c(u,{t:"p"})},4e3);return{to:(u,f)=>{for(let[d,g]of r)g.id===u&&c(d,f)},all:(u,f)=>{for(let[d,g]of r)g.id&&g.id!==f&&c(d,u)},close(){for(let u of r.keys())c(u,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function Sf({room:i,hello:t,onMsg:e,onNet:n,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,u=(p=2500)=>{if(!c){if(l){if(p)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let _=a;a=null;try{_&&_.close()}catch{}if(h||!p)try{r&&r.destroy()}catch{}g()},p)}},f=()=>{h++,o=Date.now(),n(h>1?"Found the table but could not reach it. Try the same Wi-Fi as the host. Still trying…":"Slow connection, trying again…"),u()},d=p=>{if(!c){c=!0,clearInterval(v);try{r.destroy()}catch{}s(p)}},g=()=>{c||bf().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(Mf()),r.on("error",_=>{n(_.type==="peer-unavailable"?"Table not found yet. Check the code. Still trying…":"Weak connection, trying again…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let p=()=>{let _=r.connect(_f+i,{reliable:!0,serialization:"json"});if(!_)return u();a=_,o=Date.now(),_.on("open",()=>{_.was=1,h=0,o=Date.now(),n(""),_.send({t:"hi",...t()})}),_.on("data",w=>{if(o=Date.now(),!(!w||w.t==="p")){if(w.t==="no")return d(w.m);if(w.t==="end")return d("The host closed this table.");e(w)}}),_.on("close",()=>{a===_&&!c&&!l&&(_.was&&n("Host is away…"),u())}),_.on("error",()=>{a===_&&!c&&!l&&!_.was&&f()})};r.open?p():r.once("open",p)}).catch(()=>{n("Weak connection, trying again…"),u()})},v=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return f();o&&Date.now()-o>14e3&&(o=Date.now(),n("Host is away…"),u())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&u(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),n("Joining the table…"),g(),{send:p=>{try{if(a?.open)return a.send(p),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>d(""),200)}}}var st=i=>document.querySelector(i),Ir=["localhost","127.0.0.1"].includes(location.hostname),oi=new URLSearchParams(location.search),De={get:(i,t)=>{try{return JSON.parse(localStorage.getItem("bluff-"+i))??t}catch{return t}},set:(i,t)=>{try{t===null?localStorage.removeItem("bluff-"+i):localStorage.setItem("bluff-"+i,JSON.stringify(t))}catch{}}},Ix=()=>"p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),i=>(i%36).toString(36)).join(""),lo=De.get("id");/^p-[a-z0-9]{10,24}$/.test(lo||"")||De.set("id",lo=Ix());var ee=kc(lo),Zi={sound:!0,music:!0,buzz:!0,...De.get("opt",{})},mn=ff({ver:Ec,voices:["falcon","camel","hyena","fennec"].flatMap(i=>["liar-"+i,"claim-"+i])}),so=i=>{if(Zi.buzz)try{navigator.vibrate?.(i)}catch{}},xe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},k={L:null,v:null,seq:-1,no:-1,clock:null,q:[],run:!1,tableOf:null,ch:De.get("ch",Sr[Math.floor(Math.random()*4)]),bid:{n:1,f:2},hov:-1},we=null,gn=null,yt=null,qe="load",Ar=null,Rr=i=>{let t=[...k.L?.seats||[],...k.L?.wait||[]].find(e=>e.id===i);return t?t.name:""},Er=i=>i===ee?"You":Rr(i);function Ci(i){qe=i,ks(k.net||""),document.body.dataset.s=i;for(let t of document.querySelectorAll(".scr")){let e=t.id===i;t.hidden=!e}}var Uf=null;function co(i){let t=st("#"+i);Uf=document.activeElement,t.showModal?t.showModal():t.setAttribute("open","")}var ro=()=>{for(let i of document.querySelectorAll("dialog[open]"))i.close();Uf?.focus?.({preventScroll:!0})},Tf;function zs(i,t=2600){let e=st("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(Tf),Tf=setTimeout(()=>e.classList.remove("on"),t)}var ks=i=>{k.net=i,we&&qe==="game"&&!(k.L?.seats||[]).some(e=>!e.bot&&e.id!==ee)&&(i=""),qe==="waitS"&&(i="");let t=st("#net");t.textContent=i,t.hidden=!i};async function Gc(){try{!Ar&&navigator.wakeLock&&(Ar=await navigator.wakeLock.request("screen"),Ar.addEventListener("release",()=>Ar=null))}catch{}}function Vc({solo:i=!1,saved:t=null,name:e}){Bs(!0);let n=t?.code||String(1e4+crypto.getRandomValues(new Uint32Array(1))[0]%9e4),s=(r,a)=>{a=JSON.parse(JSON.stringify(a)),r===ee?queueMicrotask(()=>Wc(a)):gn?.to(r,a)};if(we=vf({code:n,me:ee,name:e,ch:k.ch,solo:i,saved:t,save:r=>De.set("host",r),send:s,speed:Ir&&+oi.get("speed")||1}),i||(gn=wf({room:n,onHi:(r,a)=>we?.hi(r,a),onMsg:(r,a)=>{we?.msg(r,a)},onDrop:(r,a)=>we?.drop(r,a),onNet:ks})),t)we.resume();else{if(i)for(let r=0;r<3;r++)we.msg(ee,{t:"bot"});we.pushLobby()}Gc()}function Nf(i,t){Bs(!0),k.code=i,De.set("join",{code:i,at:Date.now()});let e=!0;st("#wait").hidden=!1,st("#waitT").textContent="JOINING TABLE "+i,Ci("waitS"),gn=Sf({room:i,hello:()=>({id:lo,name:t,ch:k.ch,v:Bc}),onMsg:n=>{e=!1,Wc(n)},onNet:n=>{ks(n),e&&(st("#waitM").textContent=n||"Waiting for the host…")},onEnd:n=>{gn=null,De.set("join",null),ks(""),Ff(),n&&(/update/i.test(n)&&(st("#upd").hidden=!1),zs(n,5e3))}}),Gc()}var ai=i=>{we?we.msg(ee,i):gn&&!gn.send?.(i)&&zs("Not connected, one moment…")};function Bs(i){we&&(we.stop(),De.set("host",null)),we=null;let t=gn;gn=null;try{t?.close()}catch{}k.L=k.v=k.clock=null,k.seq=k.no=-1,k.q=[],k.run=!1,k.tableOf=null,ks("");try{Ar?.release()}catch{}i||(De.set("join",null),Ff())}function Ff(){Ci("menu"),yt.menu(),en(),oi.get("r")&&history.replaceState(null,"",location.pathname+(oi.get("ps")?"?ps="+oi.get("ps"):"")),oi.delete("r")}function Wc(i){switch(i.L&&(k.L=i.L),Ir&&(window.netlog||=[]).push(i),i.t){case"lobby":k.L.playing?qe!=="game"?(Ci("game"),k.v&&ao()):(yt.names(k.L),Ei()):(k.run=!1,k.v&&(k.v=null,k.q=[],k.clock=null,k.seq=-1),Df());break;case"sync":if(k.seq=i.seq,k.no=i.no,!i.v){k.v=null,k.run=!1,k.q=[],Df();break}k.v=i.v,k.q=[],k.clock=i.busy||i.v.phase!=="turn"?null:{no:i.no,end:performance.now()+i.left},Ci("game"),ao();break;case"ev":if(k.seq>=0&&i.seq!==k.seq+1&&k.v){k.seq=i.seq,k.no=i.no,k.v=i.v,k.q=[],ao();break}k.seq=i.seq,k.clock=null,k.q.push(i),Px();break;case"clock":k.clock={no:i.no,end:performance.now()+i.left},en();break;case"ff":i.seq===k.seq&&yt.skip(i.k);break;case"votes":st("#skip span").textContent=`SKIP ${i.h}/${i.n}`;break;case"away":ks(i.on?"Host is away…":"");break;case"no":{let t=gn;gn=null;try{t?.close()}catch{}Bs(),zs(i.m,5e3)}}}function ao(){k.run=!1,yt.snap(k.v,k.L,ee),ho(k.v.last?{by:k.v.last.by,n:k.v.last.n,face:k.v.last.face}:null),Of.table(k.v.table),st("#win").hidden=k.v.phase!=="end",Ei(),Bf(),en()}async function Px(){if(k.run){k.q.length&&(yt.rate=Math.max(yt.rate,5));return}for(k.run=!0;k.q.length;){if(k.q.length>2||document.hidden){let r=k.q[k.q.length-1];k.q=[],k.v=r.v,k.no=r.no,ao(),k.run=!1;return}let i=k.q.shift(),t=yt.epoch;k.no=i.no,(i.ev[0].e==="deal"&&i.ev[0].round===1||!k.v||qe!=="game")&&(yt.cut(),yt.leaveLobby(),yt.eases=[],Ci("game"),st("#win").hidden=!0,yt.game(i.v,k.L,ee),k.shown=null,Ei(i.v));let n=yt.epoch;i.ev[0].e==="deal"&&ho(null),k.v0=k.v,k.v=i.v,en();let s=await yt.run(i.ev,i.v,k.L);if(yt.epoch!==n)return;Ei(),Bf()}k.run=!1,en()}var Af=0,Ef=[40,40],Cf=()=>{let i=performance.now();if(i-Af>500){Af=i;let t=st("#tab").getBoundingClientRect(),e=st("#gear").getBoundingClientRect();Ef=[(t.width?t.right:20)+52,e.width?innerWidth-e.left+48:60]}return Ef},Of={labels(i){let t=st("#labels");for(let s of t.children)s.dataset.ok=0;let e=innerWidth,n=qe==="lobby";for(let s of i){let r=Yi[s.id];if(!r)continue;let a="-50%";if(!n){let o=e>innerHeight;if(o&&s.mid)s.x+=46,s.y=Math.max(74,s.y+44),a="0";else{let l=o?Cf()[0]:40,c=o?Cf()[1]:40;s.x=Math.max(l,Math.min(e-c,s.x)),s.y=Math.max(o?52:s.mid?st("#tab").hidden?142:176:s.x<e/2?150:172,s.y)}}r.dataset.ok=s.ok?1:0,r.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(${a},${qe==="lobby"?"0":"-100%"})`}},table(i){k.tableOf=i,en()},deck(i){st("#deckis").hidden=!i,document.body.classList.toggle("dk",i)},claim(i,t,e){let n=st("#say");n.replaceChildren(xe("b","",Er(i)),xe("i","",i===ee?"CLAIM":"CLAIMS"),xe("strong","",`${t} x ${t>1?Lc[e]:Si[e]}`)),io(n,"fly"),setTimeout(()=>ho({by:i,n:t}),900)},bid(i,t,e){let n=st("#say"),s=xe("strong","dice",t+" x ");s.insertAdjacentHTML("beforeend",Mr(e)),n.replaceChildren(xe("b","",i===ee?"Your bid":Rr(i)+"’s bid"),s),io(n,"fly"),setTimeout(()=>ho({by:i,n:t,face:e}),900)},liar(i,t,e){let n=st("#say");n.replaceChildren(xe("b","",e?"Last cards, automatic call":`${Er(i)} ${i===ee?"call":"calls"} ${t===ee?"you":Rr(t)}`),xe("strong","liar","LIAR!")),n.style.setProperty("--sx",Math.sin(yt.seats[i]?.a||0)<-.5?"10%":"0%"),io(n,"slam"),so([40,40,90])},verdict(i){let t=st("#verdict");if(i===null){t.hidden=!0;return}t.hidden=!1,t.textContent=i?"TRUTH":"LIE!",t.className=i?"ok":"no"},trigger(i,t){let e=st("#say");e.replaceChildren(xe("b","",t?`${Er(i)} ${i===ee?"drink":"drinks"}`:`${Er(i)} ${i===ee?"pull":"pulls"} the trigger`)),io(e,"low"),document.body.classList.toggle("danger",!0),setTimeout(()=>document.body.classList.remove("danger"),3600)},shots(i,t){(k.shown||={})[i]=t,Ei(),en()},bottles(i,t){(k.shownB||={})[i]=t,Ei()},poison(){so([80,60,160])},flash(){let i=st("#flash");i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),so([160])},dead(i){Ei(),i===ee&&zs("You are out. Watch the rest from here.",3200)},win(i){st("#winN").textContent=Rr(i),st("#winW").textContent=i===ee?"You are the last one standing":"Last one standing",st("#win").hidden=!1,st("#winI").textContent="",k.winAt=performance.now()+(10-.4)*1e3,en()}},io=(i,t)=>{i.className="",i.offsetWidth,i.className=t},Yi={};function Ei(i=k.v){let t=st("#labels"),e=qe==="lobby",n=k.L;if(!n){t.replaceChildren(),Yi={};return}let s=n.seats.map(r=>r.id);for(let r in Yi)s.includes(r)||(Yi[r].remove(),delete Yi[r]);for(let r of n.seats){let a=Yi[r.id];a||(a=Yi[r.id]=xe("div","lab"),t.append(a));let o=i?.players.find(c=>c.id===r.id),l=xe("span","nm",r.name);if(a.replaceChildren(l),a.classList.toggle("off",!r.on&&!r.bot),a.classList.toggle("turn",!e&&i?.turn===r.id&&i.phase==="turn"),!r.on&&!r.bot&&l.append(xe("small",""," away")),e){if(a.classList.remove("dead"),r.id===n.host?l.prepend(xe("small","crown","HOST ")):r.bot&&l.append(xe("small",""," bot")),we&&r.id!==ee){let c=xe("button","kick","×");c.setAttribute("aria-label","Remove "+r.name),c.onclick=()=>ai({t:"kick",id:r.id}),a.prepend(c)}}else if(o){a.classList.toggle("dead",!o.alive&&!k.run||yt.seats[r.id]?.alive===!1);let c=xe("span","rv");if(i.mode==="deck"){let h=k.shown?.[r.id]??(k.run&&k.v0?k.v0.players.find(u=>u.id===r.id)?.shots??o.shots:o.shots);c.innerHTML=qc(h,20),c.append(`(${h}|6)`)}else{let h=k.shownB?.[r.id]??(k.run&&k.v0?k.v0.players.find(u=>u.id===r.id)?.bottles??o.bottles:o.bottles);c.innerHTML=Lx.repeat(h)}a.append(c)}}k.run||(k.shown=k.shownB=null)}var qc=(i,t)=>`<svg viewBox="-50 -50 100 100" width="${t}" height="${t}" aria-hidden="true"><circle r="46" fill="#e9dcc0"/><circle r="6" fill="#2a1a14"/>${[0,1,2,3,4,5].map(e=>{let n=e*Math.PI/3-Math.PI/2;return`<circle cx="${(Math.cos(n)*28).toFixed(1)}" cy="${(Math.sin(n)*28).toFixed(1)}" r="11.5" fill="${e<i?"#c8382a":"#2a1a14"}"/>`}).join("")}</svg>`,Lx='<svg viewBox="0 0 20 34" width="12" height="20" aria-hidden="true"><path d="M7 1h6v8c5 3 6 5 6 9v13c0 2-1 3-3 3H4c-2 0-3-1-3-3V18c0-4 1-6 6-9z" fill="#c9a62e"/><path d="M1 19h18v9H1z" fill="#2a1a14"/></svg>';function ho(i){k.claim=i,en()}var Rn=()=>k.v?.phase==="turn"&&k.v.turn===ee&&!k.run&&k.clock?.no===k.no&&qe==="game",Dx={},Ux=i=>Dx[i]||=of(i);function en(){if(qe!=="game"||!k.v){document.body.classList.remove("my");return}let i=k.v,t=Rn(),e=i.mode==="deck",n=k.tableOf,s=i.players.find(l=>l.id===ee)?.alive;document.body.classList.toggle("my",t),document.body.classList.toggle("dice",!e);let r=st("#tab");r.hidden=st("#win").hidden===!1||(e?!n:!k.claim),e&&n?(st("#tabN").textContent=Si[n]+"’S",st("#tabN").style.color={K:"#ff5b45",Q:"#ff5fd0",A:"#ffc23d"}[n],st("#tabT").hidden=!1,st("#tabI").src=Ux(n),st("#tabI").hidden=!1,st("#tabI").alt=Si[n]):(st("#tabT").hidden=!0,st("#tabI").hidden=!0);let a=st("#tabC");if(!k.claim)a.replaceChildren(xe("span","","Waiting For"),xe("span","","First Claim"));else if(e)a.replaceChildren(xe("span","",Er(k.claim.by)),xe("i","",k.claim.by===ee?"CLAIM":"CLAIMS"),xe("b","",`${k.claim.n} x ${k.claim.n>1?Lc[n]:Si[n]}`));else{let l=xe("b","dice",k.claim.n+" x ");l.insertAdjacentHTML("beforeend",Mr(k.claim.face)),a.replaceChildren(xe("span","",k.claim.by===ee?"Your bid":Rr(k.claim.by)+"’s bid"),l)}if(st("#act").hidden=!t||!e,st("#bid").hidden=!t||e,st("#mineR").hidden=!(e&&s)||!st("#win").hidden,e&&s){let l=i.players.find(c=>c.id===ee).shots;st("#mineR").innerHTML=qc(k.shown?.[ee]??(k.run&&k.v0?k.v0.players.find(c=>c.id===ee)?.shots??l:l),54)+"<span>YOU</span>"}let o=yt.sel.size;st("#throw").textContent=o?`THROW (${o})`:"PICK CARDS",st("#throw").disabled=!o||i.mustCall;for(let l of document.querySelectorAll(".liarB"))l.disabled=!i.last;st("#must").hidden=!(t&&i.mustCall),t&&!e&&zf(),st("#look").hidden=!(i.phase==="turn"&&s&&!k.run&&!t&&i.hand.length),st("#look").textContent=yt.lookOn||yt.raise&&!e?"HIDE":e?"LOOK AT CARDS":"LOOK AT DICE",st("#watch").hidden=!!s||i.phase==="end"||!!(k.run&&yt.seats[ee]?.alive),st("#watch").textContent=i.players.some(l=>l.id===ee)?"You are out, watching":"Watching. You join the next game"}var uo=()=>k.v.players.filter(i=>i.alive).length*5,Hc=(i,t)=>i>=1&&i<=uo()&&t>=1&&t<=6&&(!k.v.last||i>k.v.last.n||i===k.v.last.n&&t>k.v.last.face);function Bf(){let i=k.v;if(i?.mode!=="dice"||i.turn!==ee)return;let t=i.last;k.bid=t?t.face<6?{n:t.n,f:t.face+1}:{n:Math.min(uo(),t.n+1),f:6}:{n:1,f:i.hand[0]||2}}function zf(){let{n:i,f:t}=k.bid;st("#bn").textContent=i,st("#bf").innerHTML=Mr(t),st("#bf").setAttribute("aria-label","Face "+t),st("#place").disabled=!Hc(i,t)||k.v.mustCall;let e=k.v.last?.n||1;st("#nUp").disabled=i>=uo(),st("#nDn").disabled=i<=e,st("#place").textContent=Hc(i,t)?"PLACE BID":"BID HIGHER"}function Ai(i,t){if(!Rn())return;let e=k.bid;e.n=Math.max(k.v.last?.n||1,Math.min(uo(),e.n+i)),e.f=(e.f-1+t+6)%6+1,mn.play("tap"),zf()}var fo=i=>{Rn()&&(i.t==="play"&&(yt.sent=i.cards),k.clock=null,ai({t:"act",no:k.no,a:i}),en())},Rf=()=>{let i=[...yt.sel].sort((t,e)=>t-e);i.length&&Rn()&&fo({t:"play",cards:i})},If=()=>{k.v?.last&&fo({t:"call"})},Pf=()=>{Hc(k.bid.n,k.bid.f)&&fo({t:"bid",n:k.bid.n,face:k.bid.f})},Lf=-1;function pn(){requestAnimationFrame(pn);let i=performance.now(),t=Math.min(.3,(i-pn.t)/1e3);if(pn.t=i,document.hidden)return;yt.frame(t);let e=st("#time"),n=k.clock;if(n&&qe==="game"&&k.v?.phase==="turn"){let s=Math.max(0,Math.ceil((n.end-i)/1e3));e.hidden=!1,e.textContent!==String(s)&&(e.textContent=s,e.classList.toggle("low",s<=5),s<=5&&s!==Lf&&k.v.turn===ee&&mn.play("tick"),Lf=s)}else e.hidden=!0;if(st("#skip").hidden=!(yt.cur&&yt.cur.e.e!=="end"&&qe==="game"&&yt.cur.end-yt.time>1&&yt.rate===1),yt.cur&&yt.cur.i+"/"+k.seq!==pn.k&&(pn.k=yt.cur.i+"/"+k.seq,st("#skip span").textContent="SKIP"),!st("#win").hidden){let s=Math.max(0,Math.ceil((k.winAt-i)/1e3))||0;st("#winI").textContent=s}Rn()!==pn.m&&(pn.m=Rn(),pn.m&&(mn.play("turn"),so(30)),en())}pn.t=0;function Df(){let i=k.L;Ci("lobby"),st("#win").hidden=!0,yt.lobby(i),Ei();let t=i.host===ee;for(let r of document.querySelectorAll("#modes button"))r.setAttribute("aria-pressed",r.dataset.m===i.mode),r.disabled=!t;st("#ones").hidden=i.mode!=="dice",st("#onesI").checked=i.ones,st("#onesI").disabled=!t,st("#start").hidden=!t,st("#start").disabled=i.seats.length<2,st("#start").textContent=i.seats.length<2?"NEED 1 MORE":"START",st("#hostw").hidden=t,st("#addbot").hidden=!t||i.seats.length>3,st("#inv").hidden=i.solo;let e=zc(i.code);st("#code").textContent=i.code,!i.solo&&st("#qr").dataset.u!==e&&(st("#qr").dataset.u=e,Fx(e));let n=i.seats.find(r=>r.id===ee)?.ch,s=Object.fromEntries(i.seats.filter(r=>!r.bot).map(r=>[r.ch,r.id]));for(let r of document.querySelectorAll("#cast button"))r.setAttribute("aria-pressed",r.dataset.c===n),r.disabled=!!s[r.dataset.c]&&s[r.dataset.c]!==ee;n&&De.set("ch",k.ch=n)}var Nx=i=>new Promise((t,e)=>{let n=xe("script");n.src=i,n.onload=t,n.onerror=e,document.head.append(n)});async function Fx(i){try{window.qrcode||await Nx("vendor/qrcode.js?v=1");let t=window.qrcode(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n=8,s=st("#qr"),r=s.getContext("2d");s.width=s.height=(e+6)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.fillStyle="#1a0f0c";for(let a=0;a<e;a++)for(let o=0;o<e;o++)t.isDark(a,o)&&r.fillRect((o+3)*n,(a+3)*n,n,n)}catch{st("#qr").hidden=!0}}async function Ox(){let i=zc(k.L.code);try{navigator.share&&/iPhone|iPad|Android/i.test(navigator.userAgent)?await navigator.share({title:"Bluff Room",url:i}):(await navigator.clipboard.writeText(i),zs("Link copied"))}catch(t){t?.name!=="AbortError"&&zs(i,6e3)}}var Cr=null;function oo(i){Cr=i,st("#askT").textContent={host:"Create a table",join:"Join a table",bots:"Play vs bots"}[i],st("#askC").hidden=i!=="join",st("#nameI").value=De.get("name",""),st("#codeI").value=Ti||"",st("#askE").textContent="",st("#askGo").textContent={host:"CREATE",join:"TAKE A SEAT",bots:"DEAL ME IN"}[i];let t=matchMedia("(pointer:coarse)").matches;st("#askGo").autofocus=t,co("ask"),t||st("#nameI").focus()}function Bx(i){i?.preventDefault();let t=st("#nameI").value.trim();if(!t){st("#askE").textContent="Type your name first.",st("#nameI").focus();return}let e=Tr(t),n=st("#codeI").value.replace(/[٠-٩]/g,s=>"٠١٢٣٤٥٦٧٨٩".indexOf(s)).replace(/\D/g,"");if(Cr==="join"&&n.length!==5){st("#askE").textContent="The code has 5 numbers.",st("#codeI").focus();return}De.set("name",e),document.activeElement?.blur?.(),ro(),Cr==="host"&&Vc({name:e}),Cr==="bots"&&Vc({name:e,solo:!0}),Cr==="join"&&Nf(n,e)}function zx(){addEventListener("pointerdown",()=>mn.wake(),{capture:!0}),addEventListener("touchend",()=>mn.wake(),{capture:!0,passive:!0}),document.addEventListener("visibilitychange",()=>{we&&!we.R.solo&&we.away(document.hidden),document.hidden||(mn.wake(),pn.t=performance.now(),(we||gn)&&(Gc(),we?we.sync(ee):ai({t:"sync"})))}),addEventListener("pagehide",()=>{we&&!we.R.solo&&we.away(!0)});for(let s of["contextmenu","gesturestart","dblclick","selectstart","dragstart"])document.addEventListener(s,r=>{/^INPUT$/.test(r.target.tagName)||r.preventDefault()});document.addEventListener("click",s=>{let r=s.target.closest?.("[data-do]");if(!r||r.disabled)return;let a=r.dataset.do;["liar","throw","place"].includes(a)||mn.play("tap"),{host:()=>oo("host"),join:()=>oo("join"),bots:()=>oo("bots"),how:()=>Vf(k.L?.mode||"deck"),set:()=>co("set"),shut:ro,leave:()=>{qe==="game"||k.L?.seats.length>1?co("bye"):Bs()},really:()=>{ro(),Bs()},copy:Ox,bot:()=>ai({t:"bot"}),start:()=>ai({t:"start"}),throw:Rf,liar:If,place:Pf,look:()=>{yt.lookOn=!(yt.mode==="dice"?yt.raise:yt.lookOn),yt.lift(yt.lookOn),en()},skip:()=>{yt.cur&&ai({t:"skip",seq:k.seq,k:yt.cur.i}),r.blur()},reload:()=>location.replace(location.pathname+"?u="+Date.now()+(Ti?"&r="+Ti:"")),cancel:()=>Bs(),nUp:()=>Ai(1,0),nDn:()=>Ai(-1,0),fUp:()=>Ai(0,1),fDn:()=>Ai(0,-1)}[a]?.()});for(let s of document.querySelectorAll("#modes button"))s.onclick=()=>{mn.play("select"),ai({t:"mode",mode:s.dataset.m})};st("#onesI").onchange=s=>ai({t:"ones",on:s.target.checked}),st("#askF").onsubmit=Bx;for(let s of document.querySelectorAll("#cast button"))s.onclick=()=>{mn.play("select"),ai({t:"ch",ch:s.dataset.c})};for(let s of["sound","music","buzz"]){let r=st("#o-"+s);r.checked=Zi[s],r.onchange=()=>{Zi[s]=r.checked,De.set("opt",Zi),kf()}}navigator.vibrate||(st("#o-buzz").closest("label").hidden=!0);let i=st("#cv"),t=null;i.addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,dx:yt.drag.x,dy:yt.drag.y,m:0,id:s.pointerId};try{i.setPointerCapture(s.pointerId)}catch{}}),i.addEventListener("pointermove",s=>{if(!t){if(s.pointerType==="mouse"&&Rn()&&yt.mode==="deck"){let o=yt.hit(s.clientX,s.clientY);o!==k.hov&&(k.hov=o,yt.hover(o)),i.style.cursor=o>=0?"pointer":""}return}if(s.pointerId!==t.id)return;let r=s.clientX-t.x,a=s.clientY-t.y;if(t.m=Math.max(t.m,Math.hypot(r,a)),t.m>9&&qe==="game"){let o=yt.drag;o.on||(yt.grab(),t.dx=o.x,t.dy=o.y);let l=(c,h)=>Math.max(-h,Math.min(h,c));o.x=l(t.dx-r*.0042,1.4),o.y=l(t.dy-a*.003,.42)}});let e=s=>{if(!t||s.pointerId!==t.id)return;let r=t;if(t=null,yt.drag.on=!1,r.m<=9&&s.type==="pointerup"&&Rn()&&yt.mode==="deck"&&!k.v.mustCall){let a=yt.hit(s.clientX,s.clientY);a>=0&&(yt.pick(a),en())}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),document.addEventListener("touchmove",s=>{s.target.closest?.(".scroll")||s.preventDefault()},{passive:!1}),addEventListener("keydown",s=>{if(document.querySelector("dialog[open]")||qe!=="game"||s.repeat&&!/^(Arrow|Key[AD])/.test(s.code))return;let r=s.code,a=yt.mode==="deck",o=k.v?.hand.length||0;if(r==="Space"&&!(Rn()&&a)){s.preventDefault(),st("#look").hidden||st("#look").click();return}Rn()&&(a?r==="KeyA"||r==="ArrowLeft"?(k.hov=(Math.max(k.hov,0)-1+o)%o,yt.hover(k.hov)):r==="KeyD"||r==="ArrowRight"?(k.hov=(k.hov+1)%o,yt.hover(k.hov)):r==="Space"?(s.preventDefault(),k.hov>=0&&!k.v.mustCall&&(yt.pick(k.hov),en())):r==="KeyE"&&Rf():((r==="KeyW"||r==="ArrowUp")&&Ai(1,0),(r==="KeyS"||r==="ArrowDown")&&Ai(-1,0),(r==="KeyA"||r==="ArrowLeft")&&Ai(0,-1),(r==="KeyD"||r==="ArrowRight")&&Ai(0,1),r==="KeyE"&&Pf()),r==="KeyQ"&&If())});let n=()=>yt.resize(innerWidth,innerHeight);addEventListener("resize",n),addEventListener("orientationchange",()=>setTimeout(n,250));for(let s of document.querySelectorAll("dialog"))s.addEventListener("click",r=>{r.target===s&&ro()})}function kf(){mn.mute(!Zi.sound),mn.music(Zi.music&&Zi.sound)}function Vf(i){for(let t of document.querySelectorAll(".howp"))t.hidden=t.dataset.m!==i;for(let t of document.querySelectorAll("#howT button"))t.setAttribute("aria-pressed",t.dataset.h===i),t.onclick=()=>Vf(t.dataset.h);st("#how").open||co("how")}function kx(){for(let i of document.querySelectorAll("canvas[data-card]"))i.width=256,i.height=364,Ya(i.getContext("2d"),i.dataset.card);for(let i of document.querySelectorAll("[data-die]"))i.innerHTML=Mr(+i.dataset.die);for(let i of document.querySelectorAll("[data-cyl]"))i.innerHTML=qc(+i.dataset.cyl,84);st("#deckis").replaceChildren(xe("b","","Deck Contains"),...["K","Q","A","J"].map((i,t)=>{let e=xe("span","",`${t<3?6:2} x ${Si[i]}`);return e.style.color=i==="J"?"#8fe0b8":{K:"#ff7a62",Q:"#ff86da",A:"#ffcf5e"}[i],e.style.animationDelay=.25+t*.55+"s",e}))}async function Vx(){let i=st("#bar"),t=(r,a)=>{console.error(r),st("#loadM").textContent=a,st("#retry").hidden=!1,i.parentElement.hidden=!0};st("#retry").onclick=()=>location.reload(),kx();try{yt=new Ja(st("#cv"),Of,mn)}catch(r){return t(r,"This browser could not start 3D graphics. Update it or try another one.")}Ir&&oi.get("dpr")&&(yt.dpr=+oi.get("dpr"),yt.fixed=1),Ir&&oi.get("lite")&&(yt.lite=+oi.get("lite")),st("#cv").addEventListener("webglcontextlost",r=>{r.preventDefault(),Ci("load"),t(r,"The graphics stopped. Tap to come back to your seat.")});try{await yt.load(r=>{i.style.transform=`scaleX(${Math.min(1,r/43e5)})`})}catch(r){return t(r,"Some files did not arrive. Check the connection and try again.")}zx(),kf(),yt.menu();for(let r of document.querySelectorAll("#cast button"))r.querySelector("img").src=yt.portrait(r.dataset.c);yt.setView("menu",0),requestAnimationFrame(r=>{pn.t=r,pn()});let e=De.get("host"),n=De.get("join"),s=r=>r&&Date.now()-r.at<15*6e4;if(s(e)&&(!Ti||Ti===e.code)){Vc({solo:e.solo,saved:e,name:De.get("name")});return}De.set("host",null),Ci("menu"),Ti&&(s(n)&&n.code===Ti&&De.get("name")?Nf(n.code,De.get("name")):oo("join"))}Ir&&(window.B={G:k,me:ee,act:fo,got:Wc,get H(){return we},get N(){return gn},get stage(){return yt},get screen(){return qe},mine:Rn});Vx();
