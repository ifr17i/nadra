var Ed=0,Eh=1,Cd=2;var Xu=1,Lc=2,jn=3,Ei=0,nn=1,ei=2,Ti=0,_s=1,zn=2,Ch=3,Rh=4,Rd=5,Gi=100,Id=101,Pd=102,Ld=103,Dd=104,Ud=200,Nd=201,Fd=202,Od=203,ml=204,gl=205,Bd=206,zd=207,kd=208,Vd=209,Hd=210,Gd=211,Wd=212,qd=213,Xd=214,vl=0,yl=1,xl=2,Ss=3,_l=4,Ml=5,bl=6,wl=7,Dc=0,Yd=1,Zd=2,Ai=0,$d=1,Jd=2,Kd=3,Qd=4,jd=5,Uc=6,tp=7,Ih="attached",ep="detached",Yu=300,Ts=301,As=302,Sl=303,Tl=304,ja=306,ai=1e3,qi=1001,Al=1002,hn=1003,np=1004;var Gr=1005;var Qe=1006,Uo=1007;var ni=1008;var oi=1009,Zu=1010,$u=1011,lr=1012,Nc=1013,Xi=1014,An=1015,_r=1016,Fc=1017,Oc=1018,Es=1020,Ju=35902,Ku=1021,Qu=1022,gn=1023,ju=1024,tf=1025,Ms=1026,Cs=1027,Mr=1028,Bc=1029,ef=1030,zc=1031;var kc=1033,_a=33776,Ma=33777,ba=33778,wa=33779,El=35840,Cl=35841,Rl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Ul=37808,Nl=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Vl=37815,Hl=37816,Gl=37817,Wl=37818,ql=37819,Xl=37820,Yl=37821,Sa=36492,Zl=36494,$l=36495,nf=36283,Jl=36284,Kl=36285,Ql=36286;var Ta=2300,jl=2301,No=2302,Ph=2400,Lh=2401,Dh=2402;var ip=3200,sp=3201;var Vc=0,rp=1,wi="",Ue="srgb",Us="srgb-linear",to="linear",ue="srgb";var ts=7680;var Uh=519,ap=512,op=513,lp=514,sf=515,cp=516,hp=517,up=518,fp=519,tc=35044;var Nh="300 es",ii=2e3,Aa=2001,Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,Ea=180/Math.PI;function si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function dp(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],w=s[4],b=s[7],P=s[2],A=s[5],I=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*m+o*w+l*A,r[6]=a*p+o*b+l*I,r[1]=c*v+h*_+u*P,r[4]=c*m+h*w+u*A,r[7]=c*p+h*b+u*I,r[2]=f*v+d*_+g*P,r[5]=f*m+d*w+g*A,r[8]=f*p+d*b+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new Zt;function rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pp(){let i=Ca("canvas");return i.style.display="block",i}var Fh={};function rr(i){i in Fh||(Fh[i]=!0,console.warn(i))}function mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?to:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oh=[.64,.33,.3,.6,.15,.06],Bh=[.2126,.7152,.0722],zh=[.3127,.329],kh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Us]:{primaries:Oh,whitePoint:zh,transfer:to,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:Bh,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:Oh,whitePoint:zh,transfer:ue,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:Bh,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});var es,ec=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=Ca("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yp=0,Ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zo(s[a].image)):r.push(zo(s[a]))}else r=zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xp=0,ke=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=Qe,a=ni,o=gn,l=oi,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=si(),this.name="",this.source=new Ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ai:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ai:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Yu;ke.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,P=(p+1)/2,A=(h+f)/4,I=(u+v)/4,T=(g+m)/4;return w>b&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=I/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ra(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ia=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,_=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let P=Math.sqrt(w),A=Math.atan2(P,p*_);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let b=o*_;if(l=l*m+f*b,c=c*m+d*b,h=h*m+g*b,u=u*m+v*b,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new z,Hh=new Nt,kn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),qr.subVectors(this.max,$s),ns.subVectors(t.a,$s),is.subVectors(t.b,$s),ss.subVectors(t.c,$s),vi.subVectors(is,ns),yi.subVectors(ss,is),Fi.subVectors(ns,ss);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!Vo(e,ns,is,ss,qr)||(e=[1,0,0,0,1,0,0,0,1],!Vo(e,ns,is,ss,qr))?!1:(Xr.crossVectors(vi,yi),e=[Xr.x,Xr.y,Xr.z],Vo(e,ns,is,ss,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new z,new z,new z,new z,new z,new z,new z,new z],wn=new z,Wr=new kn,ns=new z,is=new z,ss=new z,vi=new z,yi=new z,Fi=new z,$s=new z,qr=new z,Xr=new z,Oi=new z;function Vo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _p=new kn,Js=new z,Ho=new z,Cn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Ho)),this.expandByPoint(Js.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new z,Go=new z,Yr=new z,xi=new z,Wo=new z,Zr=new z,qo=new z,Yi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Go.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Go);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),o=xi.dot(this.direction),l=-xi.dot(Yr),c=xi.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Go).addScaledVector(Yr,f),d}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){Wo.subVectors(e,t),Zr.subVectors(n,t),qo.crossVectors(Wo,Zr);let a=this.direction.dot(qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);let l=o*this.direction.dot(Zr.crossVectors(xi,Zr));if(l<0)return null;let c=o*this.direction.dot(Wo.cross(xi));if(c<0||l+c>a)return null;let h=-o*xi.dot(qo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,bp)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),_i.crossVectors(n,ln),_i.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),_i.crossVectors(n,ln)),_i.normalize(),$r.crossVectors(ln,_i),s[0]=_i.x,s[4]=$r.x,s[8]=ln.x,s[1]=_i.y,s[5]=$r.y,s[9]=ln.y,s[2]=_i.z,s[6]=$r.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],w=n[7],b=n[11],P=n[15],A=s[0],I=s[4],T=s[8],y=s[12],x=s[1],C=s[5],k=s[9],L=s[13],U=s[2],Z=s[6],G=s[10],nt=s[14],V=s[3],Q=s[7],ot=s[11],vt=s[15];return r[0]=a*A+o*x+l*U+c*V,r[4]=a*I+o*C+l*Z+c*Q,r[8]=a*T+o*k+l*G+c*ot,r[12]=a*y+o*L+l*nt+c*vt,r[1]=h*A+u*x+f*U+d*V,r[5]=h*I+u*C+f*Z+d*Q,r[9]=h*T+u*k+f*G+d*ot,r[13]=h*y+u*L+f*nt+d*vt,r[2]=g*A+v*x+m*U+p*V,r[6]=g*I+v*C+m*Z+p*Q,r[10]=g*T+v*k+m*G+p*ot,r[14]=g*y+v*L+m*nt+p*vt,r[3]=_*A+w*x+b*U+P*V,r[7]=_*I+w*C+b*Z+P*Q,r[11]=_*T+w*k+b*G+P*ot,r[15]=_*y+w*L+b*nt+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,w=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,b=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,A=e*_+n*w+s*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=_*I,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*I,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*I,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*I,t[4]=w*I,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*I,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*I,t[8]=b*I,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*I,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*I,t[12]=P*I,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*I,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=l*c,w=l*h,b=l*u,P=n.x,A=n.y,I=n.z;return s[0]=(1-(v+p))*P,s[1]=(d+b)*P,s[2]=(g-w)*P,s[3]=0,s[4]=(d-b)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+w)*I,s[9]=(m-_)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),a=rs.set(s[4],s[5],s[6]).length(),o=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let c=1/r,h=1/a,u=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ii){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(o===ii)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Aa)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ii){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,g,v;if(o===ii)g=(a+r)*u,v=-2*u;else if(o===Aa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new z,Sn=new Lt,Mp=new z(0,0,0),bp=new z(1,1,1),_i=new z,$r=new z,ln=new z,Gh=new Lt,Wh=new Nt,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,qh=new z,as=new Nt,Jn=new Lt,Jr=new z,Ks=new z,Sp=new z,Tp=new Nt,Xh=new z(1,0,0),Yh=new z(0,1,0),Zh=new z(0,0,1),$h={type:"added"},Ap={type:"removed"},os={type:"childadded",child:null},Xo={type:"childremoved",child:null},Pe=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new je,n=new Nt,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Zt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return qh.copy(t).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ks,Jr,this.up):Jn.lookAt(Jr,Ks,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Jn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new z(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new z,Kn=new z,Yo=new z,Qn=new z,ls=new z,cs=new z,Jh=new z,Zo=new z,$o=new z,Jo=new z,Ko=new be,Qo=new be,jo=new be,Si=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Kn.subVectors(n,e),Yo.subVectors(t,e);let a=Tn.dot(Tn),o=Tn.dot(Kn),l=Tn.dot(Yo),c=Kn.dot(Kn),h=Kn.dot(Yo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ko.setScalar(0),Qo.setScalar(0),jo.setScalar(0),Ko.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(Qo,r.y),a.addScaledVector(jo,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Kn.subVectors(t,e),Tn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Tn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),Zo.subVectors(t,n);let l=ls.dot(Zo),c=cs.dot(Zo);if(l<=0&&c<=0)return e.copy(n);$o.subVectors(t,s);let h=ls.dot($o),u=cs.dot($o);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ls,a);Jo.subVectors(t,r);let d=ls.dot(Jo),g=cs.dot(Jo);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(cs,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Jh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Jh,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=dp(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tl(a,r,t+1/3),this.g=tl(a,r,t),this.b=tl(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ee.fromWorkingColorSpace(Ze.copy(this),t),Math.round(en(Ze.r*255,0,255))*65536+Math.round(en(Ze.g*255,0,255))*256+Math.round(en(Ze.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ue){ee.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Kr);let n=Oo(Mi.h,Kr.h,e),s=Oo(Mi.s,Kr.s,e),r=Oo(Mi.l,Kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Bt;Bt.NAMES=af;var Ep=0,Rn=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=si(),this.name="",this.blending=_s,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},We=class extends Rn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new z,Qr=new Kt,Qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}};var Pa=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cp=0,mn=new Lt,el=new Pe,hs=new z,cn=new kn,Qs=new kn,Be=new z,de=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?La:Pa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(cn.min,Qs.min),cn.expandByPoint(Be),Be.addVectors(cn.max,Qs.max),cn.expandByPoint(Be)):(cn.expandByPoint(Qs.min),cn.expandByPoint(Qs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Be.add(hs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new z,l[T]=new z;let c=new z,h=new z,u=new z,f=new Kt,d=new Kt,g=new Kt,v=new z,m=new z;function p(T,y,x){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[T].add(v),o[y].add(v),o[x].add(v),l[T].add(m),l[y].add(m),l[x].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,y=_.length;T<y;++T){let x=_[T],C=x.start,k=x.count;for(let L=C,U=C+k;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new z,b=new z,P=new z,A=new z;function I(T){P.fromBufferAttribute(s,T),A.copy(P);let y=o[T];w.copy(y),w.sub(P.multiplyScalar(P.dot(y))).normalize(),b.crossVectors(A,y);let C=b.dot(l[T])<0?-1:1;a.setXYZW(T,w.x,w.y,w.z,C)}for(let T=0,y=_.length;T<y;++T){let x=_[T],C=x.start,k=x.count;for(let L=C,U=C+k;L<U;L+=3)I(t.getX(L+0)),I(t.getX(L+1)),I(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Qt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new Lt,Bi=new Yi,jr=new Cn,Qh=new z,ta=new z,ea=new z,na=new z,nl=new z,ia=new z,jh=new z,sa=new z,se=class extends Pe{constructor(t=new de,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(nl.fromBufferAttribute(u,t),a?ia.addScaledVector(nl,h):ia.addScaledVector(nl.sub(e),h))}e.add(ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(jr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(jr,Qh)===null||Bi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,P=w;b<P;b+=3){let A=o.getX(b),I=o.getX(b+1),T=o.getX(b+2);s=ra(this,p,t,n,c,h,u,A,I,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=ra(this,a,t,n,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,P=w;b<P;b+=3){let A=b,I=b+1,T=b+2;s=ra(this,p,t,n,c,h,u,A,I,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,w=m+1,b=m+2;s=ra(this,a,t,n,c,h,u,_,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rp(i,t,e,n,s,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ei,o),l===null)return null;sa.copy(o),sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ta),i.getVertexPosition(l,ea),i.getVertexPosition(c,na);let h=Rp(i,t,e,n,ta,ea,na,jh);if(h){let u=new z;Si.getBarycoord(jh,ta,ea,na,u),s&&(h.uv=Si.getInterpolatedAttribute(s,o,l,c,u,new Kt)),r&&(h.uv1=Si.getInterpolatedAttribute(r,o,l,c,u,new Kt)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};Si.getNormal(ta,ea,na,f.normal),h.face=f,h.barycoord=u}return h}var Zi=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(v,m,p,_,w,b,P,A,I,T,y){let x=b/I,C=P/T,k=b/2,L=P/2,U=A/2,Z=I+1,G=T+1,nt=0,V=0,Q=new z;for(let ot=0;ot<G;ot++){let vt=ot*C-L;for(let It=0;It<Z;It++){let qt=It*x-k;Q[v]=qt*_,Q[m]=vt*w,Q[p]=U,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(It/I),u.push(1-ot/T),nt+=1}}for(let ot=0;ot<T;ot++)for(let vt=0;vt<I;vt++){let It=f+vt+Z*ot,qt=f+vt+Z*(ot+1),J=f+(vt+1)+Z*(ot+1),at=f+(vt+1)+Z*ot;l.push(It,qt,at),l.push(qt,J,at),V+=6}o.addGroup(d,V,y),d+=V,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function of(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Pp={clone:Rs,merge:Ke},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Rn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Da=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new z,tu=new Kt,eu=new Kt,ze=class extends Da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,sc=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new ze(us,fs,t,e);r.layers=this.layers,this.add(r);let a=new ze(us,fs,t,e);a.layers=this.layers,this.add(a);let o=new ze(us,fs,t,e);o.layers=this.layers,this.add(o);let l=new ze(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new ze(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ua=class extends ke{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ts,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rc=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ti});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=Qe),new sc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},il=new z,Up=new z,Np=new Zt,ti=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=il.subVectors(n,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Np.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Cn,aa=new z,hr=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],w=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,m-d,b-p).normalize(),n[1].setComponents(l+r,f+c,m+d,b+p).normalize(),n[2].setComponents(l+a,f+h,m+g,b+_).normalize(),n[3].setComponents(l-a,f-h,m-g,b-_).normalize(),n[4].setComponents(l-o,f-u,m-v,b-w).normalize(),e===ii)n[5].setComponents(l+o,f+u,m+v,b+w).normalize();else if(e===Aa)n[5].setComponents(o,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(aa.x=s.normal.x>0?t.max.x:t.min.x,aa.y=s.normal.y>0?t.max.y:t.min.y,aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ve=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*f-a;for(let w=0;w<c;w++){let b=w*u-r;g.push(b,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let w=_+c*p,b=_+c*(p+1),P=_+1+c*(p+1),A=_+1+c*p;d.push(w,b,A),d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,Fm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Hp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:qp,batching_vertex:Xp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:$p,iridescence_fragment:Jp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,cube_uv_reflection_fragment:om,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:vm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Rm,envmap_vertex:xm,fog_vertex:_m,fog_pars_vertex:Mm,fog_fragment:bm,fog_pars_fragment:wm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Em,lights_pars_begin:Cm,lights_toon_fragment:Im,lights_toon_pars_fragment:Pm,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Um,lights_physical_pars_fragment:Nm,lights_fragment_begin:Fm,lights_fragment_maps:Om,lights_fragment_end:Bm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Hm,map_fragment:Gm,map_pars_fragment:Wm,map_particle_fragment:qm,map_particle_pars_fragment:Xm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:$m,morphcolor_vertex:Jm,morphnormal_vertex:Km,morphtarget_pars_vertex:Qm,morphtarget_vertex:jm,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:f0,project_vertex:d0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:x0,shadowmap_vertex:_0,shadowmask_pars_fragment:M0,skinbase_vertex:b0,skinning_pars_vertex:w0,skinning_vertex:S0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:E0,tonemapping_fragment:C0,tonemapping_pars_fragment:R0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:k0,cube_frag:V0,depth_vert:H0,depth_frag:G0,distanceRGBA_vert:W0,distanceRGBA_frag:q0,equirect_vert:X0,equirect_frag:Y0,linedashed_vert:Z0,linedashed_frag:$0,meshbasic_vert:J0,meshbasic_frag:K0,meshlambert_vert:Q0,meshlambert_frag:j0,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},ht={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},On={basic:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ke([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ke([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ke([ht.points,ht.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ke([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ke([ht.common,ht.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ke([ht.sprite,ht.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ke([ht.common,ht.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ke([ht.lights,ht.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};On.physical={uniforms:Ke([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var oa={r:0,b:0,g:0},ki=new je,gg=new Lt;function vg(i,t,e,n,s,r,a){let o=new Bt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?e:t).get(w)),w}function v(_){let w=!1,b=g(_);b===null?p(o,l):b&&b.isColor&&(p(b,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,w){let b=g(w);b&&(b.isCubeTexture||b.mapping===ja)?(h===void 0&&(h=new se(new Zi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Rs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(w.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(ki)),h.material.toneMapped=ee.getTransfer(b.colorSpace)!==ue,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new se(new ve(2,2),new vn({name:"BackgroundMaterial",uniforms:Rs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ee.getTransfer(b.colorSpace)!==ue,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,w){_.getRGB(oa,of(i)),n.buffers.color.setClear(oa.r,oa.g,oa.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function yg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(x,C,k,L,U){let Z=!1,G=u(L,k,C);r!==G&&(r=G,c(r.object)),Z=d(x,L,k,U),Z&&g(x,L,k,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(x,C,k,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,C,k){let L=k.wireframe===!0,U=n[x.id];U===void 0&&(U={},n[x.id]=U);let Z=U[C.id];Z===void 0&&(Z={},U[C.id]=Z);let G=Z[L];return G===void 0&&(G=f(l()),Z[L]=G),G}function f(x){let C=[],k=[],L=[];for(let U=0;U<e;U++)C[U]=0,k[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:L,object:x,attributes:{},index:null}}function d(x,C,k,L){let U=r.attributes,Z=C.attributes,G=0,nt=k.getAttributes();for(let V in nt)if(nt[V].location>=0){let ot=U[V],vt=Z[V];if(vt===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor)),ot===void 0||ot.attribute!==vt||vt&&ot.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(x,C,k,L){let U={},Z=C.attributes,G=0,nt=k.getAttributes();for(let V in nt)if(nt[V].location>=0){let ot=Z[V];ot===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor));let vt={};vt.attribute=ot,ot&&ot.data&&(vt.data=ot.data),U[V]=vt,G++}r.attributes=U,r.attributesNum=G,r.index=L}function v(){let x=r.newAttributes;for(let C=0,k=x.length;C<k;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){let k=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;k[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),U[x]!==C&&(i.vertexAttribDivisor(x,C),U[x]=C)}function _(){let x=r.newAttributes,C=r.enabledAttributes;for(let k=0,L=C.length;k<L;k++)C[k]!==x[k]&&(i.disableVertexAttribArray(k),C[k]=0)}function w(x,C,k,L,U,Z,G){G===!0?i.vertexAttribIPointer(x,C,k,U,Z):i.vertexAttribPointer(x,C,k,L,U,Z)}function b(x,C,k,L){v();let U=L.attributes,Z=k.getAttributes(),G=C.defaultAttributeValues;for(let nt in Z){let V=Z[nt];if(V.location>=0){let Q=U[nt];if(Q===void 0&&(nt==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),nt==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let ot=Q.normalized,vt=Q.itemSize,It=t.get(Q);if(It===void 0)continue;let qt=It.buffer,J=It.type,at=It.bytesPerElement,yt=J===i.INT||J===i.UNSIGNED_INT||Q.gpuType===Nc;if(Q.isInterleavedBufferAttribute){let H=Q.data,Y=H.stride,st=Q.offset;if(H.isInstancedInterleavedBuffer){for(let pt=0;pt<V.locationSize;pt++)p(V.location+pt,H.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let pt=0;pt<V.locationSize;pt++)m(V.location+pt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let pt=0;pt<V.locationSize;pt++)w(V.location+pt,vt/V.locationSize,J,ot,Y*at,(st+vt/V.locationSize*pt)*at,yt)}else{if(Q.isInstancedBufferAttribute){for(let H=0;H<V.locationSize;H++)p(V.location+H,Q.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let H=0;H<V.locationSize;H++)m(V.location+H);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let H=0;H<V.locationSize;H++)w(V.location+H,vt/V.locationSize,J,ot,vt*at,vt/V.locationSize*H*at,yt)}}else if(G!==void 0){let ot=G[nt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(V.location,ot);break;case 3:i.vertexAttrib3fv(V.location,ot);break;case 4:i.vertexAttrib4fv(V.location,ot);break;default:i.vertexAttrib1fv(V.location,ot)}}}}_()}function P(){T();for(let x in n){let C=n[x];for(let k in C){let L=C[k];for(let U in L)h(L[U].object),delete L[U];delete C[k]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let k in C){let L=C[k];for(let U in L)h(L[U].object),delete L[U];delete C[k]}delete n[x.id]}function I(x){for(let C in n){let k=n[C];if(k[x.id]===void 0)continue;let L=k[x.id];for(let U in L)h(L[U].object),delete L[U];delete k[x.id]}}function T(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function xg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _g(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==gn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let T=I===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==oi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==An&&!T)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function Mg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,w=_*4,b=p.clippingState||null;l.value=b,b=h(g,f,w,d);for(let P=0;P!==w;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=d;w!==v;++w,b+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function bg(i){let t=new WeakMap;function e(a,o){return o===Sl?a.mapping=Ts:o===Tl&&(a.mapping=As),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sl||o===Tl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Na=class extends Da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,nu=[.125,.215,.35,.446,.526,.582],Wi=20,sl=new Na,iu=new Bt,rl=null,al=0,ol=0,ll=!1,Hi=(1+Math.sqrt(5))/2,ds=1/Hi,su=[new z(-Hi,ds,0),new z(Hi,ds,0),new z(-ds,0,Hi),new z(ds,0,Hi),new z(0,Hi,-ds),new z(0,Hi,ds),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){rl=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rl,al,ol),this._renderer.xr.enabled=ll,t.scissorTest=!1,la(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rl=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:_r,format:gn,colorSpace:Us,depthBuffer:!1},s=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(r)),this._blurMaterial=Sg(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,sl)}_sceneToCubeUV(t,e,n,s){let o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(iu),h.toneMapping=Ai,h.autoClear=!1;let d=new We({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new se(new Zi,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(iu),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;la(s,_*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ts||t.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;la(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,sl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=su[(s-r-1)%su.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new se(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Wi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Wi;m>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);let p=[],_=0;for(let I=0;I<Wi;++I){let T=I/v,y=Math.exp(-T*T/2);p.push(y),I===0?_+=y:I<m&&(_+=2*y)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let b=this._sizeLods[s],P=3*b*(s>w-xs?s-w+xs:0),A=4*(this._cubeSize-b);la(e,P,A,3*b,2*b),l.setRenderTarget(e),l.render(u,sl)}};function wg(i){let t=[],e=[],n=[],s=i,r=i-xs+1+nu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-xs?l=nu[a-i+xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),w=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let A=0;A<d;A++){let I=A%3*2/3-1,T=A>2?0:-1,y=[I,T,0,I+2/3,T,0,I+2/3,T+1,0,I,T,0,I+2/3,T+1,0,I,T+1,0];_.set(y,v*g*A),w.set(f,m*g*A);let x=[A,A,A,A,A,A];b.set(x,p*g*A)}let P=new de;P.setAttribute("position",new Qt(_,v)),P.setAttribute("uv",new Qt(w,m)),P.setAttribute("faceIndex",new Qt(b,p)),t.push(P),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(i,t,e){let n=new En(i,t,e);return n.texture.mapping=ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function la(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sg(i,t,e){let n=new Float32Array(Wi),s=new z(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function au(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function ou(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function Tg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Sl||l===Tl,h=l===Ts||l===As;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Is(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Is(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let w=0,b=_.length;w<b;w+=3){let P=_[w+0],A=_[w+1],I=_[w+2];f.push(P,A,A,I,I,P)}}else if(g!==void 0){let _=g.array;v=g.version;for(let w=0,b=_.length/3-1;w<b;w+=3){let P=w+0,A=w+1,I=w+2;f.push(P,A,A,I,I,P)}}else return;let m=new(rf(f)?La:Pa)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Cg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let y=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let b=o.attributes.position.count*w,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*P*4*u),I=new Ia(A,b,P,u);I.type=An,I.needsUpdate=!0;let T=w*4;for(let x=0;x<u;x++){let C=m[x],k=p[x],L=_[x],U=b*P*4*x;for(let Z=0;Z<C.count;Z++){let G=Z*T;d===!0&&(s.fromBufferAttribute(C,Z),A[U+G+0]=s.x,A[U+G+1]=s.y,A[U+G+2]=s.z,A[U+G+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),A[U+G+4]=s.x,A[U+G+5]=s.y,A[U+G+6]=s.z,A[U+G+7]=0),v===!0&&(s.fromBufferAttribute(L,Z),A[U+G+8]=s.x,A[U+G+9]=s.y,A[U+G+10]=s.z,A[U+G+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Kt(b,P)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fa=class extends ke{constructor(t,e,n,s,r,a,o,l,c,h=Ms){if(h!==Ms&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Xi),n===void 0&&h===Cs&&(n=Es),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cf=new ke,lu=new Fa(1,1),hf=new Ia,uf=new ic,ff=new Ua,cu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eo(i,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Fe(e,n)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),Fe(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),Fe(e,n)}}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lu.compareFunction=sf,r=lu):r=cf,e.setTexture2D(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ff,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Vg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Wg;case 36295:return qg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rv(i,t){i.uniform1iv(this.addr,t)}function av(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function hv(i,t){i.uniform2uiv(this.addr,t)}function uv(i,t){i.uniform3uiv(this.addr,t)}function fv(i,t){i.uniform4uiv(this.addr,t)}function dv(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||cf,r[a])}function pv(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function mv(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ff,r[a])}function gv(i,t,e){let n=this.cache,s=t.length,r=eo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hf,r[a])}function vv(i){switch(i){case 5126:return Qg;case 35664:return jg;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vv(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function yv(i,t,e){let n=i.name,s=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),a=cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pu(e,c===void 0?new ac(o,i,t):new oc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lc(o),pu(e,u)),e=u}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);yv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xv=37297,_v=0;function Mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gu=new Zt;function bv(i){ee._getMatrix(gu,ee.workingColorSpace,i);let t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Mv(i.getShaderSource(t),a)}else return s}function wv(i,t){let e=bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sv(i,t){let e;switch(t){case $d:e="Linear";break;case Jd:e="Reinhard";break;case Kd:e="Cineon";break;case Qd:e="ACESFilmic";break;case Uc:e="AgX";break;case tp:e="Neutral";break;case jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ca=new z;function Tv(){ee.getLuminanceCoefficients(ca);let i=ca.x.toFixed(4),t=ca.y.toFixed(4),e=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ar(i){return i!==""}function yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(Rv,Pv)}var Iv=new Map;function Pv(i,t){let e=Ht[t];if(e===void 0){let n=Iv.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return cc(e)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(Lv,Dv)}function Dv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Uv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Nv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(t="ENVMAP_MODE_REFRACTION"),t}function Ov(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:t="ENVMAP_BLENDING_MULTIPLY";break;case Yd:t="ENVMAP_BLENDING_MIX";break;case Zd:t="ENVMAP_BLENDING_ADD";break}return t}function Bv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Uv(e),c=Nv(e),h=Fv(e),u=Ov(e),f=Bv(e),d=Av(e),g=Ev(r),v=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(m=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),a=cc(a),a=yu(a,e),a=xu(a,e),o=cc(o),o=yu(o,e),o=xu(o,e),a=_u(a),o=_u(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=_+m+a,b=_+p+o,P=mu(s,s.VERTEX_SHADER,w),A=mu(s,s.FRAGMENT_SHADER,b);s.attachShader(v,P),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(P).trim(),U=s.getShaderInfoLog(A).trim(),Z=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,A);else{let nt=vu(s,P,"vertex"),V=vu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+nt+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||U==="")&&(G=!1);G&&(C.diagnostics={runnable:Z,programLog:k,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(P),s.deleteShader(A),T=new ws(s,v),y=Cv(s,v)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,xv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var kv=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function Vv(i,t,e,n,s,r,a){let o=new cr,l=new hc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,C,k,L){let U=k.fog,Z=L.geometry,G=y.isMeshStandardMaterial?k.environment:null,nt=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),V=nt&&nt.mapping===ja?nt.image.height:null,Q=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=ot!==void 0?ot.length:0,It=0;Z.morphAttributes.position!==void 0&&(It=1),Z.morphAttributes.normal!==void 0&&(It=2),Z.morphAttributes.color!==void 0&&(It=3);let qt,J,at,yt;if(Q){let ce=On[Q];qt=ce.vertexShader,J=ce.fragmentShader}else qt=y.vertexShader,J=y.fragmentShader,l.update(y),at=l.getVertexShaderID(y),yt=l.getFragmentShaderID(y);let H=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),st=L.isInstancedMesh===!0,pt=L.isBatchedMesh===!0,At=!!y.map,it=!!y.matcap,zt=!!nt,D=!!y.aoMap,Te=!!y.lightMap,kt=!!y.bumpMap,Vt=!!y.normalMap,Pt=!!y.displacementMap,xe=!!y.emissiveMap,Ut=!!y.metalnessMap,R=!!y.roughnessMap,M=y.anisotropy>0,W=y.clearcoat>0,tt=y.dispersion>0,rt=y.iridescence>0,j=y.sheen>0,Et=y.transmission>0,dt=M&&!!y.anisotropyMap,_t=W&&!!y.clearcoatMap,te=W&&!!y.clearcoatNormalMap,lt=W&&!!y.clearcoatRoughnessMap,Mt=rt&&!!y.iridescenceMap,Ot=rt&&!!y.iridescenceThicknessMap,Gt=j&&!!y.sheenColorMap,bt=j&&!!y.sheenRoughnessMap,jt=!!y.specularMap,Jt=!!y.specularColorMap,pe=!!y.specularIntensityMap,N=Et&&!!y.transmissionMap,ft=Et&&!!y.thicknessMap,$=!!y.gradientMap,et=!!y.alphaMap,xt=y.alphaTest>0,mt=!!y.alphaHash,Xt=!!y.extensions,Ce=Ai;y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Xe={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:qt,fragmentShader:J,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:pt,batchingColor:pt&&L._colorsTexture!==null,instancing:st,instancingColor:st&&L.instanceColor!==null,instancingMorph:st&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Us,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:it,envMap:zt,envMapMode:zt&&nt.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Te,bumpMap:kt,normalMap:Vt,displacementMap:f&&Pt,emissiveMap:xe,normalMapObjectSpace:Vt&&y.normalMapType===rp,normalMapTangentSpace:Vt&&y.normalMapType===Vc,metalnessMap:Ut,roughnessMap:R,anisotropy:M,anisotropyMap:dt,clearcoat:W,clearcoatMap:_t,clearcoatNormalMap:te,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:rt,iridescenceMap:Mt,iridescenceThicknessMap:Ot,sheen:j,sheenColorMap:Gt,sheenRoughnessMap:bt,specularMap:jt,specularColorMap:Jt,specularIntensityMap:pe,transmission:Et,transmissionMap:N,thicknessMap:ft,gradientMap:$,opaque:y.transparent===!1&&y.blending===_s&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:xt,alphaHash:mt,combine:y.combine,mapUv:At&&v(y.map.channel),aoMapUv:D&&v(y.aoMap.channel),lightMapUv:Te&&v(y.lightMap.channel),bumpMapUv:kt&&v(y.bumpMap.channel),normalMapUv:Vt&&v(y.normalMap.channel),displacementMapUv:Pt&&v(y.displacementMap.channel),emissiveMapUv:xe&&v(y.emissiveMap.channel),metalnessMapUv:Ut&&v(y.metalnessMap.channel),roughnessMapUv:R&&v(y.roughnessMap.channel),anisotropyMapUv:dt&&v(y.anisotropyMap.channel),clearcoatMapUv:_t&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(y.sheenRoughnessMap.channel),specularMapUv:jt&&v(y.specularMap.channel),specularColorMapUv:Jt&&v(y.specularColorMap.channel),specularIntensityMapUv:pe&&v(y.specularIntensityMap.channel),transmissionMapUv:N&&v(y.transmissionMap.channel),thicknessMapUv:ft&&v(y.thicknessMap.channel),alphaMapUv:et&&v(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Vt||M),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Z.attributes.uv&&(At||et),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:L.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:It,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ei,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)x.push(C),x.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(_(x,y),w(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function _(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function w(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let x=g[y.type],C;if(x){let k=On[x];C=Pp.clone(k.uniforms)}else C=y.uniforms;return C}function P(y,x){let C;for(let k=0,L=h.length;k<L;k++){let U=h[k];if(U.cacheKey===x){C=U,++C.usedTimes;break}}return C===void 0&&(C=new zv(i,x,y,r),h.push(C)),C}function A(y){if(--y.usedTimes===0){let x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function I(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:T}}function Hv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Gv),n.length>1&&n.sort(f||bu),s.length>1&&s.sort(f||bu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Wv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wu,i.set(n,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Bt};break;case"SpotLight":e={position:new z,direction:new z,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yv=0;function Zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $v(i){let t=new qv,e=Xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Lt,a=new Lt;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,w=0,b=0,P=0,A=0,I=0;c.sort(Zv);for(let y=0,x=c.length;y<x;y++){let C=c[y],k=C.color,L=C.intensity,U=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*L,u+=k.g*L,f+=k.b*L;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],L);I++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let nt=C.shadow,V=e.get(C);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=G,d++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(k).multiplyScalar(L),G.distance=U,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;let nt=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,nt.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=nt.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Z,b++}v++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(k).multiplyScalar(L),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let nt=C.shadow,V=e.get(C);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(L),G.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==w||T.numSpotShadows!==b||T.numSpotMaps!==P||T.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=w,T.numSpotShadows=b,T.numSpotMaps=P,T.numLightProbes=I,n.version=Yv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let w=c[p];if(w.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(w.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Su(i){let t=new $v(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Su(i),t.set(s,[o])):r>=a.length?(o=new Su(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fc=class extends Rn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends Rn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function jv(i,t,e){let n=new hr,s=new Kt,r=new Kt,a=new be,o=new fc({depthPacking:sp}),l=new dc,c={},h=e.maxTextureSize,u={[Ei]:nn,[nn]:Ei,[ei]:ei},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Kv,fragmentShader:Qv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let p=this.type;this.render=function(A,I,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ti),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=p!==jn&&this.type===jn,U=p===jn&&this.type!==jn;for(let Z=0,G=A.length;Z<G;Z++){let nt=A[Z],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||L===!0||U===!0){let vt=this.type!==jn?{minFilter:hn,magFilter:hn}:{};V.map!==null&&V.map.dispose(),V.map=new En(s.x,s.y,vt),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ot=V.getViewportCount();for(let vt=0;vt<ot;vt++){let It=V.getViewport(vt);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),k.viewport(a),V.updateMatrices(nt,vt),n=V.getFrustum(),b(I,T,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===jn&&_(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,x,C)};function _(A,I){let T=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new En(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,T,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,T,d,v,null)}function w(A,I,T,y){let x=null,C=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)x=C;else if(x=T.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let k=x.uuid,L=I.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let Z=U[L];Z===void 0&&(Z=x.clone(),U[L]=Z,I.addEventListener("dispose",P)),x=Z}if(x.visible=I.visible,x.wireframe=I.wireframe,y===jn?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=i.properties.get(x);k.light=T}return x}function b(A,I,T,y,x){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let L=t.update(A),U=A.material;if(Array.isArray(U)){let Z=L.groups;for(let G=0,nt=Z.length;G<nt;G++){let V=Z[G],Q=U[V.materialIndex];if(Q&&Q.visible){let ot=w(A,Q,y,x);A.onBeforeShadow(i,A,I,T,L,ot,V),i.renderBufferDirect(T,null,L,ot,A,V),A.onAfterShadow(i,A,I,T,L,ot,V)}}}else if(U.visible){let Z=w(A,U,y,x);A.onBeforeShadow(i,A,I,T,L,Z,null),i.renderBufferDirect(T,null,L,Z,A,null),A.onAfterShadow(i,A,I,T,L,Z,null)}}let k=A.children;for(let L=0,U=k.length;L<U;L++)b(k[L],I,T,y,x)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let y=c[T],x=A.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}var ty={[vl]:yl,[xl]:bl,[_l]:wl,[Ss]:Ml,[yl]:vl,[bl]:xl,[wl]:_l,[Ml]:Ss};function ey(i,t){function e(){let N=!1,ft=new be,$=null,et=new be(0,0,0,0);return{setMask:function(xt){$!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),$=xt)},setLocked:function(xt){N=xt},setClear:function(xt,mt,Xt,Ce,Xe){Xe===!0&&(xt*=Ce,mt*=Ce,Xt*=Ce),ft.set(xt,mt,Xt,Ce),et.equals(ft)===!1&&(i.clearColor(xt,mt,Xt,Ce),et.copy(ft))},reset:function(){N=!1,$=null,et.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,$=null,et=null,xt=null;return{setReversed:function(mt){if(ft!==mt){let Xt=t.get("EXT_clip_control");ft?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=xt;xt=null,this.setClear(Ce)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?H(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(mt){$!==mt&&!N&&(i.depthMask(mt),$=mt)},setFunc:function(mt){if(ft&&(mt=ty[mt]),et!==mt){switch(mt){case vl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=mt}},setLocked:function(mt){N=mt},setClear:function(mt){xt!==mt&&(ft&&(mt=1-mt),i.clearDepth(mt),xt=mt)},reset:function(){N=!1,$=null,et=null,xt=null,ft=!1}}}function s(){let N=!1,ft=null,$=null,et=null,xt=null,mt=null,Xt=null,Ce=null,Xe=null;return{setTest:function(ce){N||(ce?H(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(ce){ft!==ce&&!N&&(i.stencilMask(ce),ft=ce)},setFunc:function(ce,Mn,Xn){($!==ce||et!==Mn||xt!==Xn)&&(i.stencilFunc(ce,Mn,Xn),$=ce,et=Mn,xt=Xn)},setOp:function(ce,Mn,Xn){(mt!==ce||Xt!==Mn||Ce!==Xn)&&(i.stencilOp(ce,Mn,Xn),mt=ce,Xt=Mn,Ce=Xn)},setLocked:function(ce){N=ce},setClear:function(ce){Xe!==ce&&(i.clearStencil(ce),Xe=ce)},reset:function(){N=!1,ft=null,$=null,et=null,xt=null,mt=null,Xt=null,Ce=null,Xe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,w=null,b=null,P=null,A=null,I=new Bt(0,0,0),T=0,y=!1,x=null,C=null,k=null,L=null,U=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=nt>=2);let Q=null,ot={},vt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),qt=new be().fromArray(vt),J=new be().fromArray(It);function at(N,ft,$,et){let xt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<$;Xt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ft+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return mt}let yt={};yt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(Ss),kt(!1),Vt(Eh),H(i.CULL_FACE),D(Ti);function H(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Y(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function st(N,ft){return u[N]!==ft?(i.bindFramebuffer(N,ft),u[N]=ft,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function pt(N,ft){let $=d,et=!1;if(N){$=f.get(ft),$===void 0&&($=[],f.set(ft,$));let xt=N.textures;if($.length!==xt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Xt=xt.length;mt<Xt;mt++)$[mt]=i.COLOR_ATTACHMENT0+mt;$.length=xt.length,et=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,et=!0);et&&i.drawBuffers($)}function At(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let it={[Gi]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};it[Ld]=i.MIN,it[Dd]=i.MAX;let zt={[Ud]:i.ZERO,[Nd]:i.ONE,[Fd]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function D(N,ft,$,et,xt,mt,Xt,Ce,Xe,ce){if(N===Ti){v===!0&&(Y(i.BLEND),v=!1);return}if(v===!1&&(H(i.BLEND),v=!0),N!==Rd){if(N!==m||ce!==y){if((p!==Gi||b!==Gi)&&(i.blendEquation(i.FUNC_ADD),p=Gi,b=Gi),ce)switch(N){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,w=null,P=null,A=null,I.set(0,0,0),T=0,m=N,y=ce}return}xt=xt||ft,mt=mt||$,Xt=Xt||et,(ft!==p||xt!==b)&&(i.blendEquationSeparate(it[ft],it[xt]),p=ft,b=xt),($!==_||et!==w||mt!==P||Xt!==A)&&(i.blendFuncSeparate(zt[$],zt[et],zt[mt],zt[Xt]),_=$,w=et,P=mt,A=Xt),(Ce.equals(I)===!1||Xe!==T)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Xe),I.copy(Ce),T=Xe),m=N,y=!1}function Te(N,ft){N.side===ei?Y(i.CULL_FACE):H(i.CULL_FACE);let $=N.side===nn;ft&&($=!$),kt($),N.blending===_s&&N.transparent===!1?D(Ti):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let et=N.stencilWrite;o.setTest(et),et&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function Vt(N){N!==Ed?(H(i.CULL_FACE),N!==C&&(N===Eh?i.cullFace(i.BACK):N===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),C=N}function Pt(N){N!==k&&(G&&i.lineWidth(N),k=N)}function xe(N,ft,$){N?(H(i.POLYGON_OFFSET_FILL),(L!==ft||U!==$)&&(i.polygonOffset(ft,$),L=ft,U=$)):Y(i.POLYGON_OFFSET_FILL)}function Ut(N){N?H(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function R(N){N===void 0&&(N=i.TEXTURE0+Z-1),Q!==N&&(i.activeTexture(N),Q=N)}function M(N,ft,$){$===void 0&&(Q===null?$=i.TEXTURE0+Z-1:$=Q);let et=ot[$];et===void 0&&(et={type:void 0,texture:void 0},ot[$]=et),(et.type!==N||et.texture!==ft)&&(Q!==$&&(i.activeTexture($),Q=$),i.bindTexture(N,ft||yt[N]),et.type=N,et.texture=ft)}function W(){let N=ot[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(N){qt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),qt.copy(N))}function bt(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function jt(N,ft){let $=c.get(ft);$===void 0&&($=new WeakMap,c.set(ft,$));let et=$.get(N);et===void 0&&(et=i.getUniformBlockIndex(ft,N.name),$.set(N,et))}function Jt(N,ft){let et=c.get(ft).get(N);l.get(ft)!==et&&(i.uniformBlockBinding(ft,et,N.__bindingPointIndex),l.set(ft,et))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ot={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,w=null,b=null,P=null,A=null,I=new Bt(0,0,0),T=0,y=!1,x=null,C=null,k=null,L=null,U=null,qt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:Y,bindFramebuffer:st,drawBuffers:pt,useProgram:At,setBlending:D,setMaterial:Te,setFlipSided:kt,setCullFace:Vt,setLineWidth:Pt,setPolygonOffset:xe,setScissorTest:Ut,activeTexture:R,bindTexture:M,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:Mt,texImage3D:Ot,updateUBOMapping:jt,uniformBlockBinding:Jt,texStorage2D:te,texStorage3D:lt,texSubImage2D:j,texSubImage3D:Et,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Gt,viewport:bt,reset:pe}}function Tu(i,t,e,n){let s=ny(n);switch(e){case Ku:return i*t;case ju:return i*t;case tf:return i*t*2;case Mr:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case ef:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case Qu:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case _a:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case El:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sa:case Zl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nf:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ny(i){switch(i){case oi:case Zu:return{byteLength:1,components:1};case lr:case $u:case _r:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case Xi:case Nc:case An:return{byteLength:4,components:1};case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function iy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return d?new OffscreenCanvas(R,M):Ca("canvas")}function v(R,M,W){let tt=1,rt=Ut(R);if((rt.width>W||rt.height>W)&&(tt=W/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(tt*rt.width),Et=Math.floor(tt*rt.height);u===void 0&&(u=g(j,Et));let dt=M?g(j,Et):u;return dt.width=j,dt.height=Et,dt.getContext("2d").drawImage(R,0,0,j,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+j+"x"+Et+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,M,W,tt,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),M===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),M===i.RGBA){let Et=rt?to:ee.getTransfer(tt);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Et===ue?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(R,M){let W;return R?M===null||M===Xi||M===Es?W=i.DEPTH24_STENCIL8:M===An?W=i.DEPTH32F_STENCIL8:M===lr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xi||M===Es?W=i.DEPTH_COMPONENT24:M===An?W=i.DEPTH_COMPONENT32F:M===lr&&(W=i.DEPTH_COMPONENT16),W}function P(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==Qe?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),T(M),M.isVideoTexture&&h.delete(M)}function I(R){let M=R.target;M.removeEventListener("dispose",I),x(M)}function T(R){let M=n.get(R);if(M.__webglInit===void 0)return;let W=R.source,tt=f.get(W);if(tt){let rt=tt[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(R),Object.keys(tt).length===0&&f.delete(W)}n.remove(R)}function y(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let W=R.source,tt=f.get(W);delete tt[M.__cacheKey],a.memory.textures--}function x(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let rt=0;rt<M.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[tt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=R.textures;for(let tt=0,rt=W.length;tt<rt;tt++){let j=n.get(W[tt]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(W[tt])}n.remove(R)}let C=0;function k(){C=0}function L(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function U(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Z(R,M){let W=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,R,M);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function G(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){J(W,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function nt(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){J(W,R,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function V(R,M){let W=n.get(R);if(R.version>0&&W.__version!==R.version){at(W,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let Q={[ai]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},ot={[hn]:i.NEAREST,[np]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},vt={[ap]:i.NEVER,[fp]:i.ALWAYS,[op]:i.LESS,[sf]:i.LEQUAL,[lp]:i.EQUAL,[up]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function It(R,M){if(M.type===An&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Qe||M.magFilter===Uo||M.magFilter===Gr||M.magFilter===ni||M.minFilter===Qe||M.minFilter===Uo||M.minFilter===Gr||M.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ot[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==Gr&&M.minFilter!==ni||M.type===An&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function qt(R,M){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let tt=M.source,rt=f.get(tt);rt===void 0&&(rt={},f.set(tt,rt));let j=U(M);if(j!==R.__cacheKey){rt[j]===void 0&&(rt[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[j].usedTimes++;let Et=rt[R.__cacheKey];Et!==void 0&&(rt[R.__cacheKey].usedTimes--,Et.usedTimes===0&&y(M)),R.__cacheKey=j,R.__webglTexture=rt[j].texture}return W}function J(R,M,W){let tt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=i.TEXTURE_3D);let rt=qt(R,M),j=M.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+W);let Et=n.get(j);if(j.version!==Et.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let dt=ee.getPrimaries(ee.workingColorSpace),_t=M.colorSpace===wi?null:ee.getPrimaries(M.colorSpace),te=M.colorSpace===wi||dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let lt=v(M.image,!1,s.maxTextureSize);lt=xe(M,lt);let Mt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),Gt=w(M.internalFormat,Mt,Ot,M.colorSpace,M.isVideoTexture);It(tt,M);let bt,jt=M.mipmaps,Jt=M.isVideoTexture!==!0,pe=Et.__version===void 0||rt===!0,N=j.dataReady,ft=P(M,lt);if(M.isDepthTexture)Gt=b(M.format===Cs,M.type),pe&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Gt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,lt.width,lt.height,0,Mt,Ot,null));else if(M.isDataTexture)if(jt.length>0){Jt&&pe&&e.texStorage2D(i.TEXTURE_2D,ft,Gt,jt[0].width,jt[0].height);for(let $=0,et=jt.length;$<et;$++)bt=jt[$],Jt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,Ot,bt.data):e.texImage2D(i.TEXTURE_2D,$,Gt,bt.width,bt.height,0,Mt,Ot,bt.data);M.generateMipmaps=!1}else Jt?(pe&&e.texStorage2D(i.TEXTURE_2D,ft,Gt,lt.width,lt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Mt,Ot,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,lt.width,lt.height,0,Mt,Ot,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Jt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Gt,jt[0].width,jt[0].height,lt.depth);for(let $=0,et=jt.length;$<et;$++)if(bt=jt[$],M.format!==gn)if(Mt!==null)if(Jt){if(N)if(M.layerUpdates.size>0){let xt=Tu(bt.width,bt.height,M.format,M.type);for(let mt of M.layerUpdates){let Xt=bt.data.subarray(mt*xt/bt.data.BYTES_PER_ELEMENT,(mt+1)*xt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,mt,bt.width,bt.height,1,Mt,Xt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,lt.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Gt,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,lt.depth,Mt,Ot,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Gt,bt.width,bt.height,lt.depth,0,Mt,Ot,bt.data)}else{Jt&&pe&&e.texStorage2D(i.TEXTURE_2D,ft,Gt,jt[0].width,jt[0].height);for(let $=0,et=jt.length;$<et;$++)bt=jt[$],M.format!==gn?Mt!==null?Jt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Gt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,Ot,bt.data):e.texImage2D(i.TEXTURE_2D,$,Gt,bt.width,bt.height,0,Mt,Ot,bt.data)}else if(M.isDataArrayTexture)if(Jt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Gt,lt.width,lt.height,lt.depth),N)if(M.layerUpdates.size>0){let $=Tu(lt.width,lt.height,M.format,M.type);for(let et of M.layerUpdates){let xt=lt.data.subarray(et*$/lt.data.BYTES_PER_ELEMENT,(et+1)*$/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,Mt,Ot,xt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Ot,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,lt.width,lt.height,lt.depth,0,Mt,Ot,lt.data);else if(M.isData3DTexture)Jt?(pe&&e.texStorage3D(i.TEXTURE_3D,ft,Gt,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Ot,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,lt.width,lt.height,lt.depth,0,Mt,Ot,lt.data);else if(M.isFramebufferTexture){if(pe)if(Jt)e.texStorage2D(i.TEXTURE_2D,ft,Gt,lt.width,lt.height);else{let $=lt.width,et=lt.height;for(let xt=0;xt<ft;xt++)e.texImage2D(i.TEXTURE_2D,xt,Gt,$,et,0,Mt,Ot,null),$>>=1,et>>=1}}else if(jt.length>0){if(Jt&&pe){let $=Ut(jt[0]);e.texStorage2D(i.TEXTURE_2D,ft,Gt,$.width,$.height)}for(let $=0,et=jt.length;$<et;$++)bt=jt[$],Jt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt,Ot,bt):e.texImage2D(i.TEXTURE_2D,$,Gt,Mt,Ot,bt);M.generateMipmaps=!1}else if(Jt){if(pe){let $=Ut(lt);e.texStorage2D(i.TEXTURE_2D,ft,Gt,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ot,lt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Mt,Ot,lt);m(M)&&p(tt),Et.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function at(R,M,W){if(M.image.length!==6)return;let tt=qt(R,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let j=n.get(rt);if(rt.version!==j.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);let Et=ee.getPrimaries(ee.workingColorSpace),dt=M.colorSpace===wi?null:ee.getPrimaries(M.colorSpace),_t=M.colorSpace===wi||Et===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let te=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!te&&!lt?Mt[et]=v(M.image[et],!0,s.maxCubemapSize):Mt[et]=lt?M.image[et].image:M.image[et],Mt[et]=xe(M,Mt[et]);let Ot=Mt[0],Gt=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),jt=w(M.internalFormat,Gt,bt,M.colorSpace),Jt=M.isVideoTexture!==!0,pe=j.__version===void 0||tt===!0,N=rt.dataReady,ft=P(M,Ot);It(i.TEXTURE_CUBE_MAP,M);let $;if(te){Jt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,jt,Ot.width,Ot.height);for(let et=0;et<6;et++){$=Mt[et].mipmaps;for(let xt=0;xt<$.length;xt++){let mt=$[xt];M.format!==gn?Gt!==null?Jt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,mt.width,mt.height,Gt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,mt.width,mt.height,Gt,bt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,jt,mt.width,mt.height,0,Gt,bt,mt.data)}}}else{if($=M.mipmaps,Jt&&pe){$.length>0&&ft++;let et=Ut(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,jt,et.width,et.height)}for(let et=0;et<6;et++)if(lt){Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,Gt,bt,Mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Mt[et].width,Mt[et].height,0,Gt,bt,Mt[et].data);for(let xt=0;xt<$.length;xt++){let Xt=$[xt].image[et].image;Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Xt.width,Xt.height,Gt,bt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,jt,Xt.width,Xt.height,0,Gt,bt,Xt.data)}}else{Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Gt,bt,Mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Gt,bt,Mt[et]);for(let xt=0;xt<$.length;xt++){let mt=$[xt];Jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Gt,bt,mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,jt,Gt,bt,mt.image[et])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),j.__version=rt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function yt(R,M,W,tt,rt,j){let Et=r.convert(W.format,W.colorSpace),dt=r.convert(W.type),_t=w(W.internalFormat,Et,dt,W.colorSpace),te=n.get(M),lt=n.get(W);if(lt.__renderTarget=M,!te.__hasExternalTextures){let Mt=Math.max(1,M.width>>j),Ot=Math.max(1,M.height>>j);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,j,_t,Mt,Ot,M.depth,0,Et,dt,null):e.texImage2D(rt,j,_t,Mt,Ot,0,Et,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Vt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,rt,lt.__webglTexture,0,kt(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,rt,lt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(R,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let tt=M.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,j=b(M.stencilBuffer,rt),Et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=kt(M);Vt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,j,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let tt=M.textures;for(let rt=0;rt<tt.length;rt++){let j=tt[rt],Et=r.convert(j.format,j.colorSpace),dt=r.convert(j.type),_t=w(j.internalFormat,Et,dt,j.colorSpace),te=kt(M);W&&Vt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,_t,M.width,M.height):Vt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,_t,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_t,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(M.depthTexture);tt.__renderTarget=M,(!tt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let rt=tt.__webglTexture,j=kt(M);if(M.depthTexture.format===Ms)Vt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===Cs)Vt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function st(R){let M=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){let rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=tt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Y(M.__webglFramebuffer,R)}else if(W){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=i.createRenderbuffer(),H(M.__webglDepthbuffer[tt],R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),H(M.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(R,M,W){let tt=n.get(R);M!==void 0&&yt(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&st(R)}function At(R){let M=R.texture,W=n.get(R),tt=n.get(M);R.addEventListener("dispose",I);let rt=R.textures,j=R.isWebGLCubeRenderTarget===!0,Et=rt.length>1;if(Et||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=M.version,a.memory.textures++),j){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let _t=0;_t<M.mipmaps.length;_t++)W.__webglFramebuffer[dt][_t]=i.createFramebuffer()}else W.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<M.mipmaps.length;dt++)W.__webglFramebuffer[dt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Et)for(let dt=0,_t=rt.length;dt<_t;dt++){let te=n.get(rt[dt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Vt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){let _t=rt[dt];W.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);let te=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),Mt=w(_t.internalFormat,te,lt,_t.colorSpace,R.isXRRenderTarget===!0),Ot=kt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),H(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),It(i.TEXTURE_CUBE_MAP,M);for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)yt(W.__webglFramebuffer[dt][_t],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else yt(W.__webglFramebuffer[dt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let dt=0,_t=rt.length;dt<_t;dt++){let te=rt[dt],lt=n.get(te);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),It(i.TEXTURE_2D,te),yt(W.__webglFramebuffer,R,te,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,tt.__webglTexture),It(dt,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)yt(W.__webglFramebuffer[_t],R,M,i.COLOR_ATTACHMENT0,dt,_t);else yt(W.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,dt,0);m(M)&&p(dt),e.unbindTexture()}R.depthBuffer&&st(R)}function it(R){let M=R.textures;for(let W=0,tt=M.length;W<tt;W++){let rt=M[W];if(m(rt)){let j=_(R),Et=n.get(rt).__webglTexture;e.bindTexture(j,Et),p(j),e.unbindTexture()}}}let zt=[],D=[];function Te(R){if(R.samples>0){if(Vt(R)===!1){let M=R.textures,W=R.width,tt=R.height,rt=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),dt=M.length>1;if(dt)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);let te=n.get(M[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,rt,i.NEAREST),l===!0&&(zt.length=0,D.length=0,zt.push(i.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(zt.push(j),D.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);let te=n.get(M[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function kt(R){return Math.min(s.maxSamples,R.samples)}function Vt(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function xe(R,M){let W=R.colorSpace,tt=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Us&&W!==wi&&(ee.getTransfer(W)===ue?(tt!==gn||rt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=pt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Vt}function sy(i,t){function e(n,s=wi){let r,a=ee.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zu)return i.BYTE;if(n===$u)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===Ku)return i.ALPHA;if(n===Qu)return i.RGB;if(n===gn)return i.RGBA;if(n===ju)return i.LUMINANCE;if(n===tf)return i.LUMINANCE_ALPHA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Mr)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===ef)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===_a||n===Ma||n===ba||n===wa)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Cl||n===Rl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===Zl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nf||n===Jl||n===Kl||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pc=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ge=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ry={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ry)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new mc,m=e.getContextAttributes(),p=null,_=null,w=[],b=[],P=new Kt,A=null,I=new ze;I.viewport=new be;let T=new ze;T.viewport=new be;let y=[I,T],x=new pc,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=w[J];return at===void 0&&(at=new or,w[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=w[J];return at===void 0&&(at=new or,w[J]=at),at.getGripSpace()},this.getHand=function(J){let at=w[J];return at===void 0&&(at=new or,w[J]=at),at.getHandSpace()};function L(J){let at=b.indexOf(J.inputSource);if(at===-1)return;let yt=w[at];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<w.length;J++){let at=b[J];at!==null&&(b[J]=null,w[J].disconnect(at))}C=null,k=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,_=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new En(d.framebufferWidth,d.framebufferHeight,{format:gn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,yt=null,H=null;m.depth&&(H=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?Cs:Ms,yt=m.stencil?Es:Xi);let Y={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Y),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new En(f.textureWidth,f.textureHeight,{format:gn,type:oi,depthTexture:new Fa(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(J){for(let at=0;at<J.removed.length;at++){let yt=J.removed[at],H=b.indexOf(yt);H>=0&&(b[H]=null,w[H].disconnect(yt))}for(let at=0;at<J.added.length;at++){let yt=J.added[at],H=b.indexOf(yt);if(H===-1){for(let st=0;st<w.length;st++)if(st>=b.length){b.push(yt),H=st;break}else if(b[st]===null){b[st]=yt,H=st;break}if(H===-1)break}let Y=w[H];Y&&Y.connect(yt)}}let G=new z,nt=new z;function V(J,at,yt){G.setFromMatrixPosition(at.matrixWorld),nt.setFromMatrixPosition(yt.matrixWorld);let H=G.distanceTo(nt),Y=at.projectionMatrix.elements,st=yt.projectionMatrix.elements,pt=Y[14]/(Y[10]-1),At=Y[14]/(Y[10]+1),it=(Y[9]+1)/Y[5],zt=(Y[9]-1)/Y[5],D=(Y[8]-1)/Y[0],Te=(st[8]+1)/st[0],kt=pt*D,Vt=pt*Te,Pt=H/(-D+Te),xe=Pt*-D;if(at.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(xe),J.translateZ(Pt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Y[10]===-1)J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Ut=pt+Pt,R=At+Pt,M=kt-xe,W=Vt+(H-xe),tt=it*At/R*Ut,rt=zt*At/R*Ut;J.projectionMatrix.makePerspective(M,W,tt,rt,Ut,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Q(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,yt=J.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),x.near=T.near=I.near=at,x.far=T.far=I.far=yt,(C!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,k=x.far),I.layers.mask=J.layers.mask|2,T.layers.mask=J.layers.mask|4,x.layers.mask=I.layers.mask|T.layers.mask;let H=J.parent,Y=x.cameras;Q(x,H);for(let st=0;st<Y.length;st++)Q(Y[st],H);Y.length===2?V(x,I,T):x.projectionMatrix.copy(I.projectionMatrix),ot(J,x,H)};function ot(J,at,yt){yt===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ea*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let vt=null;function It(J,at){if(h=at.getViewerPose(c||a),g=at,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let H=!1;yt.length!==x.cameras.length&&(x.cameras.length=0,H=!0);for(let st=0;st<yt.length;st++){let pt=yt[st],At=null;if(d!==null)At=d.getViewport(pt);else{let zt=u.getViewSubImage(f,pt);At=zt.viewport,st===0&&(t.setRenderTargetTextures(_,zt.colorTexture,f.ignoreDepthValues?void 0:zt.depthStencilTexture),t.setRenderTarget(_))}let it=y[st];it===void 0&&(it=new ze,it.layers.enable(st),it.viewport=new be,y[st]=it),it.matrix.fromArray(pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(At.x,At.y,At.width,At.height),st===0&&(x.matrix.copy(it.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),H===!0&&x.cameras.push(it)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let st=u.getDepthInformation(yt[0]);st&&st.isValid&&st.texture&&v.init(t,st,s.renderState)}}for(let yt=0;yt<w.length;yt++){let H=b[yt],Y=w[yt];H!==null&&Y!==void 0&&Y.update(H,at,c||a)}vt&&vt(J,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let qt=new lf;qt.setAnimationLoop(It),this.setAnimationLoop=function(J){vt=J},this.dispose=function(){}}},Vi=new je,ly=new Lt;function cy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,of(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,Vi.copy(b),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(Vi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let b=w.program;n.uniformBlockBinding(_,b)}function c(_,w){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));let P=w.program;n.updateUBOMapping(_,P);let A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let w=u();_.__bindingPointIndex=w;let b=i.createBuffer(),P=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let w=s[_.id],b=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,I=b.length;A<I;A++){let T=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,x=T.length;y<x;y++){let C=T[y];if(d(C,A,y,P)===!0){let k=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],U=0;for(let Z=0;Z<L.length;Z++){let G=L[Z],nt=v(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+U,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,U),U+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,w,b,P){let A=_.value,I=w+"_"+b;if(P[I]===void 0)return typeof A=="number"||typeof A=="boolean"?P[I]=A:P[I]=A.clone(),!0;{let T=P[I];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return P[I]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(_){let w=_.uniforms,b=0,P=16;for(let I=0,T=w.length;I<T;I++){let y=Array.isArray(w[I])?w[I]:[w[I]];for(let x=0,C=y.length;x<C;x++){let k=y[x],L=Array.isArray(k.value)?k.value:[k.value];for(let U=0,Z=L.length;U<Z;U++){let G=L[U],nt=v(G),V=b%P,Q=V%nt.boundary,ot=V+Q;b+=Q,ot!==0&&P-ot<nt.storage&&(b+=P-ot),k.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=nt.storage}}}let A=b%P;return A>0&&(b+=P-A),_.__size=b,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Oa=class{constructor(t={}){let{canvas:e=pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=Ai,this.toneMappingExposure=1;let b=this,P=!1,A=0,I=0,T=null,y=-1,x=null,C=new be,k=new be,L=null,U=new Bt(0),Z=0,G=e.width,nt=e.height,V=1,Q=null,ot=null,vt=new be(0,0,G,nt),It=new be(0,0,G,nt),qt=!1,J=new hr,at=!1,yt=!1,H=new Lt,Y=new Lt,st=new z,pt=new be,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function zt(){return T===null?V:1}let D=n;function Te(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){let F="webgl2";if(D=Te(F,S),D===null)throw Te(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let kt,Vt,Pt,xe,Ut,R,M,W,tt,rt,j,Et,dt,_t,te,lt,Mt,Ot,Gt,bt,jt,Jt,pe,N;function ft(){kt=new Ag(D),kt.init(),Jt=new sy(D,kt),Vt=new _g(D,kt,t,Jt),Pt=new ey(D,kt),Vt.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),xe=new Rg(D),Ut=new Hv,R=new iy(D,kt,Pt,Ut,Vt,Jt,xe),M=new bg(b),W=new Tg(b),tt=new Fp(D),pe=new yg(D,tt),rt=new Eg(D,tt,xe,pe),j=new Pg(D,rt,tt,xe),Gt=new Ig(D,Vt,R),lt=new Mg(Ut),Et=new Vv(b,M,W,kt,Vt,pe,lt),dt=new cy(b,Ut),_t=new Wv,te=new Jv(kt),Ot=new vg(b,M,W,Pt,j,d,l),Mt=new jv(b,j,Vt),N=new hy(D,xe,Vt,Pt),bt=new xg(D,kt,xe),jt=new Cg(D,kt,xe),xe.programs=Et.programs,b.capabilities=Vt,b.extensions=kt,b.properties=Ut,b.renderLists=_t,b.shadowMap=Mt,b.state=Pt,b.info=xe}ft();let $=new gc(b,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=kt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=kt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(G,nt,!1))},this.getSize=function(S){return S.set(G,nt)},this.setSize=function(S,F,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,nt=F,e.width=Math.floor(S*V),e.height=Math.floor(F*V),q===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(G*V,nt*V).floor()},this.setDrawingBufferSize=function(S,F,q){G=S,nt=F,V=q,e.width=Math.floor(S*q),e.height=Math.floor(F*q),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,F,q,X){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,F,q,X),Pt.viewport(C.copy(vt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(It)},this.setScissor=function(S,F,q,X){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,F,q,X),Pt.scissor(k.copy(It).multiplyScalar(V).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(S){Pt.setScissorTest(qt=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(S=!0,F=!0,q=!0){let X=0;if(S){let B=!1;if(T!==null){let ct=T.texture.format;B=ct===kc||ct===zc||ct===Bc}if(B){let ct=T.texture.type,gt=ct===oi||ct===Xi||ct===lr||ct===Es||ct===Fc||ct===Oc,wt=Ot.getClearColor(),St=Ot.getClearAlpha(),Wt=wt.r,Yt=wt.g,Tt=wt.b;gt?(g[0]=Wt,g[1]=Yt,g[2]=Tt,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Wt,v[1]=Yt,v[2]=Tt,v[3]=St,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT),q&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),te.dispose(),Ut.dispose(),M.dispose(),W.dispose(),j.dispose(),pe.dispose(),N.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",xh),$.removeEventListener("sessionend",_h),Ni.stop()};function et(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=xe.autoReset,F=Mt.enabled,q=Mt.autoUpdate,X=Mt.needsUpdate,B=Mt.type;ft(),xe.autoReset=S,Mt.enabled=F,Mt.autoUpdate=q,Mt.needsUpdate=X,Mt.type=B}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let F=S.target;F.removeEventListener("dispose",Xt),Ce(F)}function Ce(S){Xe(S),Ut.remove(S)}function Xe(S){let F=Ut.get(S).programs;F!==void 0&&(F.forEach(function(q){Et.releaseProgram(q)}),S.isShaderMaterial&&Et.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,q,X,B,ct){F===null&&(F=At);let gt=B.isMesh&&B.matrixWorld.determinant()<0,wt=Sd(S,F,q,X,B);Pt.setMaterial(X,gt);let St=q.index,Wt=1;if(X.wireframe===!0){if(St=rt.getWireframeAttribute(q),St===void 0)return;Wt=2}let Yt=q.drawRange,Tt=q.attributes.position,ie=Yt.start*Wt,me=(Yt.start+Yt.count)*Wt;ct!==null&&(ie=Math.max(ie,ct.start*Wt),me=Math.min(me,(ct.start+ct.count)*Wt)),St!==null?(ie=Math.max(ie,0),me=Math.min(me,St.count)):Tt!=null&&(ie=Math.max(ie,0),me=Math.min(me,Tt.count));let _e=me-ie;if(_e<0||_e===1/0)return;pe.setup(B,X,wt,q,St);let tn,oe=bt;if(St!==null&&(tn=tt.get(St),oe=jt,oe.setIndex(tn)),B.isMesh)X.wireframe===!0?(Pt.setLineWidth(X.wireframeLinewidth*zt()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(B.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Pt.setLineWidth(Ct*zt()),B.isLineSegments?oe.setMode(D.LINES):B.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else B.isPoints?oe.setMode(D.POINTS):B.isSprite&&oe.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)oe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))oe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ct=B._multiDrawStarts,Yn=B._multiDrawCounts,le=B._multiDrawCount,bn=St?tt.get(St).bytesPerElement:1,ji=Ut.get(X).currentProgram.getUniforms();for(let on=0;on<le;on++)ji.setValue(D,"_gl_DrawID",on),oe.render(Ct[on]/bn,Yn[on])}else if(B.isInstancedMesh)oe.renderInstances(ie,_e,B.count);else if(q.isInstancedBufferGeometry){let Ct=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Yn=Math.min(q.instanceCount,Ct);oe.renderInstances(ie,_e,Yn)}else oe.render(ie,_e)};function ce(S,F,q){S.transparent===!0&&S.side===ei&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,Hr(S,F,q),S.side=Ei,S.needsUpdate=!0,Hr(S,F,q),S.side=ei):Hr(S,F,q)}this.compile=function(S,F,q=null){q===null&&(q=S),p=te.get(q),p.init(F),w.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==q&&S.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let gt=0;gt<ct.length;gt++){let wt=ct[gt];ce(wt,q,B),X.add(wt)}else ce(ct,q,B),X.add(ct)}),w.pop(),p=null,X},this.compileAsync=function(S,F,q=null){let X=this.compile(S,F,q);return new Promise(B=>{function ct(){if(X.forEach(function(gt){Ut.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){B(S);return}setTimeout(ct,10)}kt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Mn=null;function Xn(S){Mn&&Mn(S)}function xh(){Ni.stop()}function _h(){Ni.start()}let Ni=new lf;Ni.setAnimationLoop(Xn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(S){Mn=S,$.setAnimationLoop(S),S===null?Ni.stop():Ni.start()},$.addEventListener("sessionstart",xh),$.addEventListener("sessionend",_h),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,F,T),p=te.get(S,w.length),p.init(F),w.push(p),Y.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Y),yt=this.localClippingEnabled,at=lt.init(this.clippingPlanes,yt),m=_t.get(S,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){let ct=b.xr.getDepthSensingMesh();ct!==null&&Do(ct,F,-1/0,b.sortObjects)}Do(S,F,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Q,ot),it=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,it&&Ot.addToRenderList(m,S),this.info.render.frame++,at===!0&&lt.beginShadows();let q=p.state.shadowsArray;Mt.render(q,S,F),at===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ct=F.cameras;if(B.length>0)for(let gt=0,wt=ct.length;gt<wt;gt++){let St=ct[gt];bh(X,B,S,St)}it&&Ot.render(S);for(let gt=0,wt=ct.length;gt<wt;gt++){let St=ct[gt];Mh(m,S,St,St.viewport)}}else B.length>0&&bh(X,B,S,F),it&&Ot.render(S),Mh(m,S,F);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(b,S,F),pe.resetDefaultState(),y=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],at===!0&&lt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Do(S,F,q,X){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){X&&pt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Y);let gt=j.update(S),wt=S.material;wt.visible&&m.push(S,gt,wt,q,pt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){let gt=j.update(S),wt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),pt.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),pt.copy(gt.boundingSphere.center)),pt.applyMatrix4(S.matrixWorld).applyMatrix4(Y)),Array.isArray(wt)){let St=gt.groups;for(let Wt=0,Yt=St.length;Wt<Yt;Wt++){let Tt=St[Wt],ie=wt[Tt.materialIndex];ie&&ie.visible&&m.push(S,gt,ie,q,pt.z,Tt)}}else wt.visible&&m.push(S,gt,wt,q,pt.z,null)}}let ct=S.children;for(let gt=0,wt=ct.length;gt<wt;gt++)Do(ct[gt],F,q,X)}function Mh(S,F,q,X){let B=S.opaque,ct=S.transmissive,gt=S.transparent;p.setupLightsView(q),at===!0&&lt.setGlobalState(b.clippingPlanes,q),X&&Pt.viewport(C.copy(X)),B.length>0&&Vr(B,F,q),ct.length>0&&Vr(ct,F,q),gt.length>0&&Vr(gt,F,q),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function bh(S,F,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new En(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?_r:oi,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],gt=X.viewport||C;ct.setSize(gt.z,gt.w);let wt=b.getRenderTarget();b.setRenderTarget(ct),b.getClearColor(U),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),it&&Ot.render(q);let St=b.toneMapping;b.toneMapping=Ai;let Wt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),at===!0&&lt.setGlobalState(b.clippingPlanes,X),Vr(S,q,X),R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Tt=0,ie=F.length;Tt<ie;Tt++){let me=F[Tt],_e=me.object,tn=me.geometry,oe=me.material,Ct=me.group;if(oe.side===ei&&_e.layers.test(X.layers)){let Yn=oe.side;oe.side=nn,oe.needsUpdate=!0,wh(_e,q,X,tn,oe,Ct),oe.side=Yn,oe.needsUpdate=!0,Yt=!0}}Yt===!0&&(R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct))}b.setRenderTarget(wt),b.setClearColor(U,Z),Wt!==void 0&&(X.viewport=Wt),b.toneMapping=St}function Vr(S,F,q){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ct=S.length;B<ct;B++){let gt=S[B],wt=gt.object,St=gt.geometry,Wt=X===null?gt.material:X,Yt=gt.group;wt.layers.test(q.layers)&&wh(wt,F,q,St,Wt,Yt)}}function wh(S,F,q,X,B,ct){S.onBeforeRender(b,F,q,X,B,ct),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(b,F,q,X,S,ct),B.transparent===!0&&B.side===ei&&B.forceSinglePass===!1?(B.side=nn,B.needsUpdate=!0,b.renderBufferDirect(q,F,X,B,S,ct),B.side=Ei,B.needsUpdate=!0,b.renderBufferDirect(q,F,X,B,S,ct),B.side=ei):b.renderBufferDirect(q,F,X,B,S,ct),S.onAfterRender(b,F,q,X,B,ct)}function Hr(S,F,q){F.isScene!==!0&&(F=At);let X=Ut.get(S),B=p.state.lights,ct=p.state.shadowsArray,gt=B.state.version,wt=Et.getParameters(S,B.state,ct,F,q),St=Et.getProgramCacheKey(wt),Wt=X.programs;X.environment=S.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(S.isMeshStandardMaterial?W:M).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",Xt),Wt=new Map,X.programs=Wt);let Yt=Wt.get(St);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===gt)return Th(S,wt),Yt}else wt.uniforms=Et.getUniforms(S),S.onBeforeCompile(wt,b),Yt=Et.acquireProgram(wt,St),Wt.set(St,Yt),X.uniforms=wt.uniforms;let Tt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=lt.uniform),Th(S,wt),X.needsLights=Ad(S),X.lightsStateVersion=gt,X.needsLights&&(Tt.ambientLightColor.value=B.state.ambient,Tt.lightProbe.value=B.state.probe,Tt.directionalLights.value=B.state.directional,Tt.directionalLightShadows.value=B.state.directionalShadow,Tt.spotLights.value=B.state.spot,Tt.spotLightShadows.value=B.state.spotShadow,Tt.rectAreaLights.value=B.state.rectArea,Tt.ltc_1.value=B.state.rectAreaLTC1,Tt.ltc_2.value=B.state.rectAreaLTC2,Tt.pointLights.value=B.state.point,Tt.pointLightShadows.value=B.state.pointShadow,Tt.hemisphereLights.value=B.state.hemi,Tt.directionalShadowMap.value=B.state.directionalShadowMap,Tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Tt.spotShadowMap.value=B.state.spotShadowMap,Tt.spotLightMatrix.value=B.state.spotLightMatrix,Tt.spotLightMap.value=B.state.spotLightMap,Tt.pointShadowMap.value=B.state.pointShadowMap,Tt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function Sh(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=ws.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Th(S,F){let q=Ut.get(S);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Sd(S,F,q,X,B){F.isScene!==!0&&(F=At),R.resetTextureUnits();let ct=F.fog,gt=X.isMeshStandardMaterial?F.environment:null,wt=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Us,St=(X.isMeshStandardMaterial?W:M).get(X.envMap||gt),Wt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,me=!!q.morphAttributes.color,_e=Ai;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(_e=b.toneMapping);let tn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,oe=tn!==void 0?tn.length:0,Ct=Ut.get(X),Yn=p.state.lights;if(at===!0&&(yt===!0||S!==x)){let pn=S===x&&X.id===y;lt.setState(X,S,pn)}let le=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Yn.state.version||Ct.outputColorSpace!==wt||B.isBatchedMesh&&Ct.batching===!1||!B.isBatchedMesh&&Ct.batching===!0||B.isBatchedMesh&&Ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ct.instancing===!1||!B.isInstancedMesh&&Ct.instancing===!0||B.isSkinnedMesh&&Ct.skinning===!1||!B.isSkinnedMesh&&Ct.skinning===!0||B.isInstancedMesh&&Ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ct.instancingMorph===!1&&B.morphTexture!==null||Ct.envMap!==St||X.fog===!0&&Ct.fog!==ct||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==lt.numPlanes||Ct.numIntersection!==lt.numIntersection)||Ct.vertexAlphas!==Wt||Ct.vertexTangents!==Yt||Ct.morphTargets!==Tt||Ct.morphNormals!==ie||Ct.morphColors!==me||Ct.toneMapping!==_e||Ct.morphTargetsCount!==oe)&&(le=!0):(le=!0,Ct.__version=X.version);let bn=Ct.currentProgram;le===!0&&(bn=Hr(X,F,B));let ji=!1,on=!1,Ys=!1,Me=bn.getUniforms(),Fn=Ct.uniforms;if(Pt.useProgram(bn.program)&&(ji=!0,on=!0,Ys=!0),X.id!==y&&(y=X.id,on=!0),ji||x!==S){Pt.buffers.depth.getReversed()?(H.copy(S.projectionMatrix),gp(H),vp(H),Me.setValue(D,"projectionMatrix",H)):Me.setValue(D,"projectionMatrix",S.projectionMatrix),Me.setValue(D,"viewMatrix",S.matrixWorldInverse);let mi=Me.map.cameraPosition;mi!==void 0&&mi.setValue(D,st.setFromMatrixPosition(S.matrixWorld)),Vt.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Me.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,on=!0,Ys=!0)}if(B.isSkinnedMesh){Me.setOptional(D,B,"bindMatrix"),Me.setOptional(D,B,"bindMatrixInverse");let pn=B.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Me.setValue(D,"boneTexture",pn.boneTexture,R))}B.isBatchedMesh&&(Me.setOptional(D,B,"batchingTexture"),Me.setValue(D,"batchingTexture",B._matricesTexture,R),Me.setOptional(D,B,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",B._indirectTexture,R),Me.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",B._colorsTexture,R));let Zs=q.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&Gt.update(B,q,bn),(on||Ct.receiveShadow!==B.receiveShadow)&&(Ct.receiveShadow=B.receiveShadow,Me.setValue(D,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Fn.envMap.value=St,Fn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Fn.envMapIntensity.value=F.environmentIntensity),on&&(Me.setValue(D,"toneMappingExposure",b.toneMappingExposure),Ct.needsLights&&Td(Fn,Ys),ct&&X.fog===!0&&dt.refreshFogUniforms(Fn,ct),dt.refreshMaterialUniforms(Fn,X,V,nt,p.state.transmissionRenderTarget[S.id]),ws.upload(D,Sh(Ct),Fn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ws.upload(D,Sh(Ct),Fn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Me.setValue(D,"center",B.center),Me.setValue(D,"modelViewMatrix",B.modelViewMatrix),Me.setValue(D,"normalMatrix",B.normalMatrix),Me.setValue(D,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let pn=X.uniformsGroups;for(let mi=0,gi=pn.length;mi<gi;mi++){let Ah=pn[mi];N.update(Ah,bn),N.bind(Ah,bn)}}return bn}function Td(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Ad(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,F,q){Ut.get(S.texture).__webglTexture=F,Ut.get(S.depthTexture).__webglTexture=q;let X=Ut.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let q=Ut.get(S);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,q=0){T=S,A=F,I=q;let X=!0,B=null,ct=!1,gt=!1;if(S){let St=Ut.get(S);if(St.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(St.__hasExternalTextures)R.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Tt=S.depthTexture;if(St.__boundDepthTexture!==Tt){if(Tt!==null&&Ut.has(Tt)&&(S.width!==Tt.image.width||S.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}let Wt=S.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(gt=!0);let Yt=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?B=Yt[F][q]:B=Yt[F],ct=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?B=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Yt)?B=Yt[q]:B=Yt,C.copy(S.viewport),k.copy(S.scissor),L=S.scissorTest}else C.copy(vt).multiplyScalar(V).floor(),k.copy(It).multiplyScalar(V).floor(),L=qt;if(Pt.bindFramebuffer(D.FRAMEBUFFER,B)&&X&&Pt.drawBuffers(S,B),Pt.viewport(C),Pt.scissor(k),Pt.setScissorTest(L),ct){let St=Ut.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,q)}else if(gt){let St=Ut.get(S.texture),Wt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.__webglTexture,q||0,Wt)}y=-1},this.readRenderTargetPixels=function(S,F,q,X,B,ct,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(wt=wt[gt]),wt){Pt.bindFramebuffer(D.FRAMEBUFFER,wt);try{let St=S.texture,Wt=St.format,Yt=St.type;if(!Vt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-X&&q>=0&&q<=S.height-B&&D.readPixels(F,q,X,B,Jt.convert(Wt),Jt.convert(Yt),ct)}finally{let St=T!==null?Ut.get(T).__webglFramebuffer:null;Pt.bindFramebuffer(D.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(S,F,q,X,B,ct,gt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(wt=wt[gt]),wt){let St=S.texture,Wt=St.format,Yt=St.type;if(!Vt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-X&&q>=0&&q<=S.height-B){Pt.bindFramebuffer(D.FRAMEBUFFER,wt);let Tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),D.readPixels(F,q,X,B,Jt.convert(Wt),Jt.convert(Yt),0);let ie=T!==null?Ut.get(T).__webglFramebuffer:null;Pt.bindFramebuffer(D.FRAMEBUFFER,ie);let me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await mp(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(Tt),D.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,q=0){S.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let X=Math.pow(2,-q),B=Math.floor(S.image.width*X),ct=Math.floor(S.image.height*X),gt=F!==null?F.x:0,wt=F!==null?F.y:0;R.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,gt,wt,B,ct),Pt.unbindTexture()},this.copyTextureToTexture=function(S,F,q=null,X=null,B=0){S.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],F=arguments[2],B=arguments[3]||0,q=null);let ct,gt,wt,St,Wt,Yt,Tt,ie,me,_e=S.isCompressedTexture?S.mipmaps[B]:S.image;q!==null?(ct=q.max.x-q.min.x,gt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,St=q.min.x,Wt=q.min.y,Yt=q.isBox3?q.min.z:0):(ct=_e.width,gt=_e.height,wt=_e.depth||1,St=0,Wt=0,Yt=0),X!==null?(Tt=X.x,ie=X.y,me=X.z):(Tt=0,ie=0,me=0);let tn=Jt.convert(F.format),oe=Jt.convert(F.type),Ct;F.isData3DTexture?(R.setTexture3D(F,0),Ct=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Ct=D.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Yn=D.getParameter(D.UNPACK_ROW_LENGTH),le=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bn=D.getParameter(D.UNPACK_SKIP_PIXELS),ji=D.getParameter(D.UNPACK_SKIP_ROWS),on=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,St),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);let Ys=S.isDataArrayTexture||S.isData3DTexture,Me=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Fn=Ut.get(S),Zs=Ut.get(F),pn=Ut.get(Fn.__renderTarget),mi=Ut.get(Zs.__renderTarget);Pt.bindFramebuffer(D.READ_FRAMEBUFFER,pn.__webglFramebuffer),Pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let gi=0;gi<wt;gi++)Ys&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,B,Yt+gi),S.isDepthTexture?(Me&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,B,me+gi),D.blitFramebuffer(St,Wt,ct,gt,Tt,ie,ct,gt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Me?D.copyTexSubImage3D(Ct,B,Tt,ie,me+gi,St,Wt,ct,gt):D.copyTexSubImage2D(Ct,B,Tt,ie,me+gi,St,Wt,ct,gt);Pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Me?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Ct,B,Tt,ie,me,ct,gt,wt,tn,oe,_e.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,B,Tt,ie,me,ct,gt,wt,tn,_e.data):D.texSubImage3D(Ct,B,Tt,ie,me,ct,gt,wt,tn,oe,_e):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,B,Tt,ie,ct,gt,tn,oe,_e.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,B,Tt,ie,_e.width,_e.height,tn,_e.data):D.texSubImage2D(D.TEXTURE_2D,B,Tt,ie,ct,gt,tn,oe,_e);D.pixelStorei(D.UNPACK_ROW_LENGTH,Yn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ji),D.pixelStorei(D.UNPACK_SKIP_IMAGES,on),B===0&&F.generateMipmaps&&D.generateMipmap(Ct),Pt.unbindTexture()},this.copyTextureToTexture3D=function(S,F,q=null,X=null,B=0){return S.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,S=arguments[2],F=arguments[3],B=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,q,X,B)},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),Pt.unbindTexture()},this.resetState=function(){A=0,I=0,T=null,Pt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new z,ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fr=class extends Rn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ps,js=new z,ms=new z,gs=new z,vs=new Kt,tr=new Kt,df=new Lt,ha=new z,er=new z,ua=new z,Au=new Kt,hl=new Kt,Eu=new Kt,ka=class extends Pe{constructor(t=new fr){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new za(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new ur(n,3,0,!1)),ps.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new Kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),df.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fa(ha.set(-.5,-.5,0),gs,a,ms,s,r),fa(er.set(.5,-.5,0),gs,a,ms,s,r),fa(ua.set(.5,.5,0),gs,a,ms,s,r),Au.set(0,0),hl.set(1,0),Eu.set(1,1);let o=t.ray.intersectTriangle(ha,er,ua,!1,js);if(o===null&&(fa(er.set(-.5,.5,0),gs,a,ms,s,r),hl.set(0,1),o=t.ray.intersectTriangle(ha,ua,er,!1,js),o===null))return;let l=t.ray.origin.distanceTo(js);l<t.near||l>t.far||e.push({distance:l,point:js.clone(),uv:Si.getInterpolation(js,ha,er,ua,Au,hl,Eu,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function fa(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(tr.x=r*vs.x-s*vs.y,tr.y=s*vs.x+r*vs.y):tr.copy(vs),i.copy(t),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(df)}var Cu=new z,Ru=new be,Iu=new be,uy=new z,Pu=new Lt,da=new z,ul=new Cn,Lu=new Lt,fl=new Yi,Va=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(s),t.ray.intersectsSphere(ul)!==!1&&(Lu.copy(s).invert(),fl.copy(t.ray).applyMatrix4(Lu),!(this.boundingBox!==null&&fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ru.fromBufferAttribute(s.attributes.skinIndex,t),Iu.fromBufferAttribute(s.attributes.skinWeight,t),Cu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Iu.getComponent(r);if(a!==0){let o=Ru.getComponent(r);Pu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(uy.copy(Cu).applyMatrix4(Pu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},dr=class extends Pe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ri=class extends ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,h=hn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Du=new Lt,fy=new Lt,Ha=class i{constructor(t=[],e=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Lt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:fy;Du.multiplyMatrices(o,e[r]),Du.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ri(e,t,t,gn,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new dr),this.bones.push(a),this.boneInverses.push(new Lt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},li=class extends Qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new Lt,Uu=new Lt,pa=[],Nu=new kn,dy=new Lt,nr=new se,ir=new Cn,Vn=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Nu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),ir.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Uu.multiplyMatrices(n,ys),nr.matrixWorld=Uu,nr.raycast(t,pa);for(let a=0,o=pa.length;a<o;a++){let l=pa[a];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(s*this.count),s,this.count,Mr,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pr=class extends Rn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ga=new z,Wa=new z,Fu=new Lt,sr=new Yi,ma=new Cn,dl=new z,Ou=new z,vc=class extends Pe{constructor(t=new de,e=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ga.fromBufferAttribute(e,s-1),Wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Wa);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;Fu.copy(s).invert(),sr.copy(t.ray).applyMatrix4(Fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),_=h.getX(v+1),w=ga(this,t,sr,l,p,_);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=ga(this,t,sr,l,v,m);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=ga(this,t,sr,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=ga(this,t,sr,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ga(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ga,Wa,dl,Ou)>n)return;dl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(dl);if(!(l<t.near||l>t.far))return{distance:l,point:Ou.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Bu=new z,zu=new z,qa=class extends vc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bu.fromBufferAttribute(e,s),zu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bu.distanceTo(zu);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mr=class extends Rn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ku=new Lt,yc=new Yi,va=new Cn,ya=new z,Xa=class extends Pe{constructor(t=new de,e=new mr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;ku.copy(s).invert(),yc.copy(t.ray).applyMatrix4(ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);ya.fromBufferAttribute(u,m),Vu(ya,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)ya.fromBufferAttribute(u,g),Vu(ya,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vu(i,t,e,n,s,r,a){let o=yc.distanceSqToPoint(i);if(o<e){let l=new z;yc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ya=class extends ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Za=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new Kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gr=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function _(){let b=new z,P=new z,A=0,I=(e-t)/n;for(let T=0;T<=r;T++){let y=[],x=T/r,C=x*(e-t)+t;for(let k=0;k<=s;k++){let L=k/s,U=L*l+o,Z=Math.sin(U),G=Math.cos(U);P.x=C*Z,P.y=-x*n+m,P.z=C*G,u.push(P.x,P.y,P.z),b.set(Z,I,G).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-x),y.push(g++)}v.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let x=v[y][T],C=v[y+1][T],k=v[y+1][T+1],L=v[y][T+1];(t>0||y!==0)&&(h.push(x,C,L),A+=3),(e>0||y!==r-1)&&(h.push(C,k,L),A+=3)}c.addGroup(p,A,0),p+=A}function w(b){let P=g,A=new Kt,I=new z,T=0,y=b===!0?t:e,x=b===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let C=g;for(let k=0;k<=s;k++){let U=k/s*l+o,Z=Math.cos(U),G=Math.sin(U);I.x=y*G,I.y=m*x,I.z=y*Z,u.push(I.x,I.y,I.z),f.push(0,x,0),A.x=Z*.5+.5,A.y=G*.5*x+.5,d.push(A.x,A.y),g++}for(let k=0;k<s;k++){let L=P+k,U=C+k;b===!0?h.push(U,U+1,L):h.push(U+1,U,L),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ls=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,f=new z,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],w=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+b,1-w),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let w=h[p][_+1],b=h[p][_],P=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&d.push(w,b,A),(p!==n-1||l<Math.PI)&&d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var un=class extends Rn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vr=class extends Rn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function xa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function py(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=t,o=2*e-n;break;case Dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,l=2*n-e;break;case Dh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*v+.5*g,b=d*m-d*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+_*a[c+P]+w*a[l+P]+b*a[u+P];return r}},_c=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Mc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ta:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&py(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=jl;var $i=class extends In{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ta;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends In{};bc.prototype.ValueTypeName="color";var wc=class extends In{};wc.prototype.ValueTypeName="number";var Sc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nt.slerpFlat(r,0,a,c-o,a,c,l);return r}},$a=class extends In{InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ta;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends In{};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},my=new Ac,Ec=class{constructor(t){this.manager=t!==void 0?t:my,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xr=class extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pl=new Lt,Hu=new z,Gu=new z,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cc=class extends Ja{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ea*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ka=class extends yr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rc=class extends Ja{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Rc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gc="\\[\\]\\.:\\/",gy=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",vy="[^"+Gc.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",Wc),xy=/(WCOD+)?/.source.replace("WCOD",vy),_y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),by=new RegExp("^"+yy+xy+_y+My+"$"),wy=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(t){let e=by.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Ic;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fx=new Float32Array(1);var Wu=new Lt,Qa=class{constructor(t,e,n=0,s=1/0){this.ray=new Yi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,n=[]){return Pc(t,this,n,e),n.sort(qu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pc(t[s],this,n,e);return n.sort(qu),n}};function qu(i,t){return i.distance-t.distance}function Pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function wr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let g=pf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function pf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Qt(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var yn=Uint8Array,Fs=Uint16Array,Sy=Int32Array,mf=new yn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),gf=new yn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ty=new yn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vf=function(i,t){for(var e=new Fs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Sy(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},yf=vf(mf,2),xf=yf.b,Ay=yf.r;xf[28]=258,Ay[258]=28;var _f=vf(gf,0),Ey=_f.b,Hx=_f.r,Yc=new Fs(32768);for(ae=0;ae<32768;++ae)ci=(ae&43690)>>1|(ae&21845)<<1,ci=(ci&52428)>>2|(ci&13107)<<2,ci=(ci&61680)>>4|(ci&3855)<<4,Yc[ae]=((ci&65280)>>8|(ci&255)<<8)>>1;var ci,ae,Sr=(function(i,t,e){for(var n=i.length,s=0,r=new Fs(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Fs(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Fs(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Yc[u]>>l]=c}else for(o=new Fs(n),s=0;s<n;++s)i[s]&&(o[s]=Yc[a[i[s]-1]++]>>15-i[s]);return o}),Tr=new yn(288);for(ae=0;ae<144;++ae)Tr[ae]=8;var ae;for(ae=144;ae<256;++ae)Tr[ae]=9;var ae;for(ae=256;ae<280;++ae)Tr[ae]=7;var ae;for(ae=280;ae<288;++ae)Tr[ae]=8;var ae,Mf=new yn(32);for(ae=0;ae<32;++ae)Mf[ae]=5;var ae;var Cy=Sr(Tr,9,1);var Ry=Sr(Mf,5,1),qc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Pn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Xc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Iy=function(i){return(i+7)/8|0},Py=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new yn(i.subarray(t,e))};var Ly=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ln=function(i,t,e){var n=new Error(t||Ly[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ln),!e)throw n;return n},Dy=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new yn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new yn(s*3));var c=function(At){var it=e.length;if(At>it){var zt=new yn(Math.max(it*2,At));zt.set(e),e=zt}},h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,v=t.m,m=t.n,p=s*8;do{if(!d){h=Pn(i,u,1);var _=Pn(i,u+1,3);if(u+=3,_)if(_==1)d=Cy,g=Ry,v=9,m=5;else if(_==2){var A=Pn(i,u,31)+257,I=Pn(i,u+10,15)+4,T=A+Pn(i,u+5,31)+1;u+=14;for(var y=new yn(T),x=new yn(19),C=0;C<I;++C)x[Ty[C]]=Pn(i,u+C*3,7);u+=I*3;for(var k=qc(x),L=(1<<k)-1,U=Sr(x,k,1),C=0;C<T;){var Z=U[Pn(i,u,L)];u+=Z&15;var w=Z>>4;if(w<16)y[C++]=w;else{var G=0,nt=0;for(w==16?(nt=3+Pn(i,u,3),u+=2,G=y[C-1]):w==17?(nt=3+Pn(i,u,7),u+=3):w==18&&(nt=11+Pn(i,u,127),u+=7);nt--;)y[C++]=G}}var V=y.subarray(0,A),Q=y.subarray(A);v=qc(V),m=qc(Q),d=Sr(V,v,1),g=Sr(Q,m,1)}else Ln(1);else{var w=Iy(u)+4,b=i[w-4]|i[w-3]<<8,P=w+b;if(P>s){l&&Ln(0);break}o&&c(f+b),e.set(i.subarray(w,P),f),t.b=f+=b,t.p=u=P*8,t.f=h;continue}if(u>p){l&&Ln(0);break}}o&&c(f+131072);for(var ot=(1<<v)-1,vt=(1<<m)-1,It=u;;It=u){var G=d[Xc(i,u)&ot],qt=G>>4;if(u+=G&15,u>p){l&&Ln(0);break}if(G||Ln(2),qt<256)e[f++]=qt;else if(qt==256){It=u,d=null;break}else{var J=qt-254;if(qt>264){var C=qt-257,at=mf[C];J=Pn(i,u,(1<<at)-1)+xf[C],u+=at}var yt=g[Xc(i,u)&vt],H=yt>>4;yt||Ln(3),u+=yt&15;var Q=Ey[H];if(H>3){var at=gf[H];Q+=Xc(i,u)&(1<<at)-1,u+=at}if(u>p){l&&Ln(0);break}o&&c(f+131072);var Y=f+J;if(f<Q){var st=r-Q,pt=Math.min(Q,Y);for(st+f<0&&Ln(3);f<pt;++f)e[f]=n[st+f]}for(;f<Y;++f)e[f]=e[f-Q]}}t.l=d,t.p=It,t.b=f,t.f=h,d&&(h=1,t.m=v,t.d=g,t.n=m)}while(!h);return f!=e.length&&a?Py(e,0,f):e.subarray(0,f)};var Uy=new yn(0);var Ny=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Ln(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&Ln(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function no(i,t){return Dy(i.subarray(Ny(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Fy=typeof TextDecoder<"u"&&new TextDecoder,Oy=0;try{Fy.decode(Uy,{stream:!0}),Oy=1}catch{}var bf=async(i,t)=>{let e=await createImageBitmap(new Blob([i],{type:"image/webp"}),{colorSpaceConversion:"none"}),n=new ke(e);return n.flipY=!1,n.anisotropy=8,t?n.colorSpace=Ue:n.format=Mr,n.needsUpdate=!0,n},Dn,By=()=>{if(Dn)return Dn;let i=256,t=new Float32Array(i*i),e=new Uint8Array(i*i*4),n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let[r,a]of[[20,.45],[40,1],[80,.7]]){let o=Float32Array.from({length:r*r},s),l=c=>c*c*(3-2*c);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=h/i*r,f=c/i*r,d=u|0,g=f|0,v=l(u-d),m=l(f-g),p=(_,w)=>o[w%r*r+_%r];t[c*i+h]+=a*((p(d,g)*(1-v)+p(d+1,g)*v)*(1-m)+(p(d,g+1)*(1-v)+p(d+1,g+1)*v)*m)}}for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=(c,h)=>t[(h+i)%i*i+(c+i)%i],l=(r*i+a)*4;e[l]=Zc(128-(o(a+1,r)-o(a-1,r))*210),e[l+1]=Zc(128-(o(a,r+1)-o(a,r-1))*210),e[l+2]=Zc(o(a,r)/2.15*255),e[l+3]=255}return Dn=new Ri(e,i,i),Dn.wrapS=Dn.wrapT=ai,Dn.magFilter=Qe,Dn.minFilter=ni,Dn.generateMipmaps=!0,Dn.anisotropy=4,Dn.needsUpdate=!0,Dn},Zc=i=>Math.max(0,Math.min(255,i));function io(i){let t=new un({metalness:0,...i});return t.onBeforeCompile=e=>{e.uniforms.coat={value:By()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 made;varying vec3 vMd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMd=made.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D coat;varying vec3 vMd;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 ct=texture2D(coat,vMapUv*22.).rgb-.5;ct*=1.-max(vMd.z*.72,max(vMd.x,vMd.y)*.9);diffuseColor.rgb*=1.+ct.b*.75;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.33,vMd.x);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=vMd.y*.75;`).replace("#include <normal_fragment_maps>",Ht.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;","vec3 mapN;mapN.xy=vec2(texture2D(normalMap,vNormalMapUv*vec2(1.,.5)).r,texture2D(normalMap,vNormalMapUv*vec2(1.,.5)+vec2(0.,.5)).r)*2.-1.;mapN.xy+=ct.xy*.68;mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));"))},t}async function so(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=e.off,s=4+t,r=e.nv,a=(f,d,g,v)=>{let m=no(new Uint8Array(i,s+n[d*2],n[d*2+1])),p=new Uint8Array(m.length),_=m.length/v;for(let w=0,b=0;w<v;w++)for(let P=w,A=0;A<_;A++,P+=v)p[P]=m[b++];return new f(p.buffer,0,g)},o=new de,l=a(Int16Array,0,r*4,8),c=new Float32Array(r*3);for(let f=0;f<r;f++)for(let d=0;d<3;d++)c[f*3+d]=l[f*4+d]*e.sc+e.mid[d];o.setAttribute("position",new Qt(c,3)),o.setAttribute("normal",new Qt(a(Int8Array,1,r*4,4),4,!0)),o.setAttribute("uv",new Qt(a(Uint16Array,2,r*2,4),2,!0)),o.setAttribute("skinIndex",new Qt(a(Uint8Array,3,r*4,4),4)),o.setAttribute("skinWeight",new Qt(a(Uint8Array,4,r*4,4),4,!0)),o.setAttribute("made",new Qt(a(Uint8Array,8,r*4,4),4,!0)),o.setIndex(new Qt(a(Uint16Array,5,e.nf*3,6),1));let[h,u]=await Promise.all([bf(new Uint8Array(i,s+n[12],n[13]),1),bf(new Uint8Array(i,s+n[14],n[15]))]);return o.computeTangents(),zy(o,e.bones),{g:o,map:h,nrm:u,bones:e.bones}}function zy(i,t){let e=l=>t.findIndex(c=>c[0]===l),n=l=>new z(...t[e(l)].slice(2)),s=i.attributes.position,r=i.attributes.skinIndex,a=i.attributes.skinWeight,o=new z;for(let l of["L","R"]){let c=n("hand"+l),h=c.clone().sub(n("fore"+l)).normalize(),u=e("fore"+l),f=e("hand"+l);for(let d=0;d<s.count;d++){let g=0;for(let _=0;_<4;_++)[u,f].includes(r.getComponent(d,_))&&(g+=a.getComponent(d,_));if(g<.95)continue;let v=o.fromBufferAttribute(s,d).sub(c).dot(h);if(v>.028)continue;let m=Math.max(0,(v+.05)/.078),p=m*m*(3-2*m);r.setXYZW(d,u,f,0,0),a.setXYZW(d,1-p,p,0,0)}}}function ky(i,t){if(i.userData.lite)return i;let e=i.attributes.position,n=i.attributes.skinIndex,s=i.attributes.skinWeight,r=i.index.array,a=r.length,o=new Map,l=new Uint16Array(e.count),c=[],h=new Set,u=t.map(d=>/^(hand|f\d|t[abc])/.test(d[0]));for(let d=0;d<e.count;d++){let g=0;for(let _=1;_<4;_++)s.getComponent(d,_)>s.getComponent(d,g)&&(g=_);let v=e.getX(d),m=u[n.getComponent(d,g)]?.011:.026,p=[n.getComponent(d,g),Math.round(v/m),Math.round(e.getY(d)/m),Math.round(e.getZ(d)/m)].join();o.has(p)||o.set(p,d),l[d]=o.get(p)}for(let d=0;d<a;d+=3){let g=l[r[d]],v=l[r[d+1]],m=l[r[d+2]];if(g===v||v===m||g===m)continue;let p=Math.min(g,v,m),_=p===g?g+","+v+","+m:p===v?v+","+m+","+g:m+","+g+","+v;h.has(_)||(h.add(_),c.push(g,v,m))}let f=new Uint16Array(a+c.length);return f.set(r),f.set(c,a),i.setIndex(new Qt(f,1)),i.setDrawRange(0,a),i.userData.lite=[a,c.length],i}function wf(i,t){ky(i.g,i.bones);let e={},n=i.bones.map(([o,l,c,h,u])=>{let f=new dr;if(f.name=o,f.userData.rest=new z(c,h,u),l>=0){let d=i.bones[l];f.position.set(c-d[2],h-d[3],u-d[4])}else f.position.set(c,h,u);return f.userData.pos=f.position.clone(),e[o]=f});i.bones.forEach(([,o],l)=>{o>=0&&n[o].add(n[l])});let s=new Va(i.g,t||io({map:i.map,normalMap:i.nrm,roughness:.78}));s.add(n[0]),s.updateMatrixWorld(!0),s.bind(new Ha(n)),s.frustumCulled=!1;let[r,a]=i.g.userData.lite;return s.onBeforeShadow=()=>i.g.setDrawRange(r,a),s.onAfterShadow=()=>i.g.setDrawRange(0,r),{m:s,B:e,list:n}}var E=(i,t,e)=>new z(i,t,e),Dt=(i,t,e)=>Math.min(e,Math.max(t,i)),Un=(i,t,e)=>i+(t-i)*e,xn={io:i=>i<.5?4*i*i*i:1-(2-2*i)**3/2,out:i=>1-(1-i)**3,in:i=>i*i,fall:i=>i**2.7,lin:i=>i,back:i=>1+2.4*(i-1)**3+1.4*(i-1)**2},$c=i=>1-i*i*i*(10-i*(15-6*i)),Sf=i=>i-i*i*i*(6-i*(8-3*i)),Tf=(i,t)=>{let e=Math.hypot(i.x,i.y,i.z),n=e<1e-6?2:2*Math.atan2(e,i.w)/e;return t.set(i.x*n,i.y*n,i.z*n)},Vy=(i,t)=>{let e=i.length();return e<1e-6?t.identity():t.setFromAxisAngle(Hy.copy(i).divideScalar(e),e)},Hy=new z,ro=new Nt,qe=new Nt,Gy=new Lt,Af=new Nt,Wy=new Nt,Er=E(),qy=E(),Xy=E(),Jc=E(),Ar=E(),Hn=new je,hi=(i,t,e)=>{let n=Er.copy(i).normalize(),s=qy.crossVectors(n,t).normalize(),r=Xy.crossVectors(s,n);return e.setFromRotationMatrix(Gy.makeBasis(n,r,s))},Yy={flat:[.12,.1,.16,.1],rest:[.42,.5,.6,.3],fan:[.01,.03,.06,.2,0,1],mine:[.01,.03,.06,.2,0,1],grip:[.62,1.38,1.42,.5,.55],cup:[.75,.8,.9,.7,.2],tilt:[.6,.65,.75,.9],lid:[.4,.44,.55,.3],claw:[.62,.62,.66,.55],point:[0,1.5,1.55,.3,.9],fist:[1.52,1.55,1.58,.2,1],pinch:[.75,.85,1.1,.8],open:[0,0,.05,0],reach:[.3,.42,.46,.15,.1],hook:[.52,.98,1.05,.42,.45]},Zy=i=>i.length>5?i:[...i,0,0].slice(0,6),Ii=(i,t,e,n="rest")=>({p:i,f:t.clone().normalize(),u:e.clone().normalize(),c:Zy(Yy[n]||n)});function $y(i){if(i.fpg)return{...i,g:i.fpg};let t=i.g.attributes,e=t.skinIndex,n=t.skinWeight,s=i.g.index.array.subarray(0,i.g.userData.lite?.[0]),r=t.position.count,a=E(),o=T=>i.bones.findIndex(y=>y[0]===T),l=T=>E(...i.bones[o(T)].slice(2)),c=i.bones.map(([T])=>/^(arm|fore|hand|f\d|t[abc])/.test(T)?T.at(-1):""),h={};for(let T of["L","R"]){let y=l("arm"+T),x=l("fore"+T).sub(y),C=x.length();h[T]={o:y,x:x.divideScalar(C),l:C,k:o("arm"+T)}}let u=new Array(r).fill(""),f={},d=T=>{let y=h[u[T]];return a.fromBufferAttribute(t.position,T).sub(y.o).dot(y.x)/y.l};for(let T=0;T<r;T++){let y={L:0,R:0};for(let C=0;C<4;C++){let k=c[e.getComponent(T,C)];k&&(y[k]+=n.getComponent(T,C))}let x=y.L>y.R?"L":"R";y[x]>.6&&(u[T]=x,f[T]=y[x],d(T)<.22&&(u[T]=""))}let g=[],v=T=>[0,1,2].map(y=>Math.round(t.position.getComponent(T,y)*2e4)).join(),m=new Map;for(let T=0;T<s.length;T+=3){let y=[s[T],s[T+1],s[T+2]];if(y.every(x=>u[x])){g.push(...y);for(let x=0;x<3;x++){let C=y[x],k=y[(x+1)%3],L=v(C),U=v(k),Z=L<U?L+"|"+U:U+"|"+L;m.set(Z,m.has(Z)?null:[C,k])}}}let p=[...m.values()].filter(T=>T&&d(T[0])<.5&&d(T[1])<.5),_=new Map;for(let[T,y]of p)for(let x of[T,y])_.has(x)||_.set(x,r+_.size);for(let[T,y]of p)g.push(y,T,_.get(T),y,_.get(T),_.get(y));let w=new de,b=r+_.size;for(let T in t){let y=t[T],x=y.itemSize,C=new y.array.constructor(b*x);C.set(y.array.subarray(0,r*x));for(let[k,L]of _)for(let U=0;U<x;U++)C[L*x+U]=C[k*x+U];w.setAttribute(T,new Qt(C,x,y.normalized))}let P=w.attributes.skinIndex,A=w.attributes.skinWeight,I=w.attributes.position;for(let T=0;T<r;T++)if(u[T])for(let y=0;y<4;y++)A.setComponent(T,y,c[P.getComponent(T,y)]===u[T]?A.getComponent(T,y)/f[T]:0);for(let[T,y]of _)for(let x of[T,y]){let C=h[u[T]];P.setXYZW(x,C.k,0,0,0),A.setXYZW(x,1,0,0,0),x===y&&(a.fromBufferAttribute(I,T).addScaledVector(C.x,-.5),I.setXYZ(y,a.x,a.y,a.z))}return w.setIndex(g),i.fpg=w,{...i,g:w}}function Ef(i,t,e,n,s,r=[[.6,.08,.8],[.6,-.58,.55],[.18,-.98,-.02]]){let a=(u,f,d)=>E(0,0,0).addScaledVector(e,u).addScaledVector(n,f).addScaledVector(s,d).normalize(),o=["ta","tb","tc"].map(u=>i(u+t)),l=[E().subVectors(o[1],o[0]).normalize(),E().subVectors(o[2],o[1]).normalize(),a(.023,.008,.005)],c=r.map(u=>a(...u)),h=new Nt;return l.map((u,f)=>{let d=new Nt().setFromUnitVectors(u.clone().applyQuaternion(h),c[f]).multiply(h),g=h.clone().invert().multiply(d);return h.copy(d),g})}var Jy=[.75,-1,-.25],Gn=class{constructor(t,{arms:e=!1,mat:n}={}){let s=e?$y(t):t,{m:r,B:a}=wf(s,n);this.root=new Ge,this.root.add(r),this.mesh=r,this.B=a,this.arms=e,r.castShadow=r.receiveShadow=!0;let o=l=>a[l].userData.rest;this.rest=o,this.S={};for(let l of["L","R"]){let c=E().subVectors(o("hand"+l),o("fore"+l)).normalize(),h=E().subVectors(o("fore"+l),o("arm"+l)).normalize(),u=E(0,0,1),f=u.clone().addScaledVector(c,-c.z).normalize(),d=E().crossVectors(c,f);l==="R"&&d.negate();let g=c.clone().multiplyScalar(.78).addScaledVector(f,.62);this.S[l]={l1:o("arm"+l).distanceTo(o("fore"+l)),l2:o("fore"+l).distanceTo(o("hand"+l)),Q1:hi(h,u,new Nt).invert(),Q2:hi(c,f,new Nt).invert(),curl:E().crossVectors(c,d).normalize(),th:E().crossVectors(g,d.clone().addScaledVector(f,-.55)).normalize(),hd:c,hs:f,hn:d,opp:Ef(o,l,c,f,d),pin:Ef(o,l,c,f,d,[[.55,.22,.62],[.86,-.44,.12],[.88,-.44,-.16]]),sock:hi(c,f,new Nt),sh:null}}this.vv={},this.fol={t:0,l:0},this.v={y:-.33,z:0,lean:.04,twist:0,side:0,yaw:0,pitch:.12,roll:0,jaw:0,lid:0,ear:0,legs:1},this.tw=[],this.h={L:Ii(E(.2,.835,.36),E(-.35,-.05,1),E(-1,0,-.3),"flat"),R:Ii(E(-.2,.835,.36),E(.35,-.05,1),E(1,0,-.3),"flat")},this.ht={},this.t=Math.random()*9,this.blink=1+Math.random()*3,this.look=null,this.life=1,this.shake=0,this.update(0)}to(t,e=.4,n="io"){for(let s in t)this.tw=this.tw.filter(r=>r.k!==s),e<=0?(this.v[s]=t[s],this.vv[s]=0):this.tw.push({k:s,a:this.v[s],b:t[s],v:n==="io"?Dt(this.vv[s]||0,-5,5):0,t:0,dur:e,f:n==="io"?null:xn[n]});return this}move(t,e,n=.4,{arc:s=0,ease:r="io"}={}){let a=this.h[t],o=typeof e=="function"?e():e;a.q||=hi(a.f,a.u,new Nt),hi(o.f,o.u,ro),qe.copy(ro).invert().premultiply(a.q),qe.w<0&&qe.set(-qe.x,-qe.y,-qe.z,-qe.w);let l=r==="io",c=l&&a.vp;return this.ht[t]={to:e,t:0,dur:n,arc:s,f:l?null:xn[r],dp:a.p.clone().sub(o.p),dr:Tf(qe,E()),dc:a.c.map((h,u)=>h-o.c[u]),vp:c?a.vp.clone().clampLength(0,2.6):E(),vr:c?a.vr.clone().clampLength(0,11):E()},this}bone(t,e){return e.setFromMatrixPosition(this.B[t].matrixWorld)}spot(t,e,n,s,r=E()){let a=this.S[t];return r.copy(this.rest("hand"+t)).addScaledVector(a.hd,e).addScaledVector(a.hs,n).addScaledVector(a.hn,s).sub(this.rest("hand"+t))}hold(t,e,n,s){let r=this.S[t];this.B["hand"+t].add(e),e.position.copy(this.spot(t,...n)),e.quaternion.copy(r.sock).multiply(s)}update(t){this.t+=t;{let h=this.elbow||Jy,u=t>0&&this.el?1-Math.exp(-t*9):1;this.el=(this.el||h).map((f,d)=>f+(h[d]-f)*u)}let e=this.v,n=this.B,s=this.t,r=this.life;for(let h of this.tw){h.t+=t;let u=Dt(h.t/h.dur,0,1),f=e[h.k];e[h.k]=h.f?Un(h.a,h.b,h.f(u)):h.b+(h.a-h.b)*$c(u)+h.v*h.dur*Sf(u),t>0&&(this.vv[h.k]=u<1?(e[h.k]-f)/t:0)}if(this.tw=this.tw.filter(h=>h.t<h.dur),this.look&&r){let h=1-Math.exp(-t*5);e.yaw+=(Dt(this.look[0],-1.15,1.15)-e.yaw)*h,e.pitch+=(Dt(this.look[1],-.5,.6)-e.pitch)*h}this.blink-=t,this.blink<0&&(this.blink=2+Math.random()*4);let a=Math.max(this.blink<.16?Math.sin(this.blink/.16*Math.PI):0,e.lid)*1.05,o=Math.sin(s*1.7)*r,l=Math.sin(s*.63)*r,c=this.shake*Math.sin(s*47);if(this.arms)n.hips.position.y=.95+e.y,this.chestQ=new Nt,this.chestP=n.chest.userData.rest.clone().add(E(0,e.y,0));else{let h=this.h.L.p,u=this.h.R.p,f=this.fol,d=1-Math.exp(-t*9),g=e.legs*r;f.t+=(Dt((u.z-h.z)*.75,-.34,.34)*g-f.t)*d,f.l+=(Dt((Math.max(u.z,h.z)-.4)*.85,0,.22)*g-f.l)*d;let v=e.lean+f.l,m=e.twist+f.t;n.hips.position.y=.95+e.y+o*.002,n.hips.position.z=e.z,n.hips.quaternion.setFromEuler(Hn.set(v*.3,0,e.side*.4));let p=n.spine.quaternion.setFromEuler(Hn.set(v*.4+o*.012,m*.4+l*.012,e.side*.3)),_=n.chest.quaternion.setFromEuler(Hn.set(v*.3+o*.016,m*.6+e.yaw*.14,e.side*.3+l*.01)),w=Af.copy(n.hips.quaternion).multiply(p).multiply(_),b=Wy.setFromEuler(Hn.set(e.pitch+o*.012+c*.01,e.yaw+l*.03,e.roll+c*.012,"YXZ")),P=new Nt().copy(w).slerp(b,.45);n.neck.quaternion.copy(w).invert().multiply(P),n.head.quaternion.copy(P.invert()).multiply(b),n.jaw.quaternion.setFromEuler(Hn.set(e.jaw*.5,0,0));let A=Math.max(0,Math.sin(s*.9+2)-.93)*4*r;for(let y of["L","R"]){let x=y==="L"?1:-1;n["lid"+y].quaternion.setFromEuler(Hn.set(a,0,0)),n["ear"+y].quaternion.setFromEuler(Hn.set(e.ear*.4+A*.12,0,x*(e.ear*.35+A*(y==="L"?.22:-.1)))),e.legs?(n["thigh"+y].quaternion.setFromEuler(Hn.set(-1.5*e.legs,x*.16,0)),n["shin"+y].quaternion.setFromEuler(Hn.set(1.42*e.legs,0,0))):(n["thigh"+y].quaternion.setFromEuler(Hn.set(0,0,x*.045)),n["shin"+y].quaternion.identity())}this.chestQ=w.clone();let I=Jc.copy(n.hips.position);I.add(Er.copy(n.spine.userData.pos).applyQuaternion(n.hips.quaternion));let T=new Nt().copy(n.hips.quaternion).multiply(p);I.add(Er.copy(n.chest.userData.pos).applyQuaternion(T)),this.chestP=I.clone()}for(let h of["L","R"])this.arm(h,t,o)}arm(t,e,n){let s=this.h[t],r=this.ht[t],a=this.B,o=this.S[t],l=t==="L"?1:-1;if(s.q||=hi(s.f,s.u,new Nt),r){r.t+=e;let V=r.dur?Dt(r.t/r.dur,0,1):1,Q=typeof r.to=="function"?r.to():r.to,ot=r.f?1-r.f(V):$c(V),vt=r.f?0:Sf(V)*r.dur,It=Math.sin(Math.PI*V),qt=Er.copy(s.p),J=Af.copy(s.q),at=qt.clone(),yt=J.clone();s.p.copy(Q.p).addScaledVector(r.dp,ot).addScaledVector(r.vp,vt),s.p.y+=It*It*r.arc,hi(Q.f,Q.u,ro),s.q.copy(Vy(Jc.copy(r.dr).multiplyScalar(ot).addScaledVector(r.vr,vt),qe)).multiply(ro),s.f=E(1,0,0).applyQuaternion(s.q),s.u=E(0,1,0).applyQuaternion(s.q),s.c=Q.c.map((H,Y)=>{let st=Dt(V*1.24-[0,.06,.12,.03,.05,.05][Y],0,1);return H+r.dc[Y]*(r.f?ot:$c(st))}),e>0&&(s.vp=(s.vp||E()).lerp(at.subVectors(s.p,at).divideScalar(e),.7),qe.copy(yt).invert().premultiply(s.q),qe.w<0&&qe.set(-qe.x,-qe.y,-qe.z,-qe.w),s.vr=(s.vr||E()).lerp(Tf(qe,Jc).divideScalar(e),.7)),V>=1&&typeof r.to!="function"&&(delete this.ht[t],s.vp=s.vr=null)}let c=E().copy(s.p);this.shake&&c.add(Er.set(Math.sin(this.t*41+l),Math.sin(this.t*53),0).multiplyScalar(this.shake*.004)),c.y+=n*.0015;let h=this.t*1.1+l;this.life&&(c.x+=Math.sin(h)*.0012,c.z+=Math.sin(h*.73)*.0014);let u=this.tap?.[t]||0,f=o.sh?o.sh.clone():E().copy(a["arm"+t].userData.pos).applyQuaternion(this.chestQ).add(this.chestP),d=E().subVectors(c,f),g=d.length(),v=(o.l1+o.l2)*.985,m=Dt((g/v-.74)/.26,0,1);!o.sh&&m&&(f.addScaledVector(d,.13*m*m),f.y+=.012*m,d.subVectors(c,f),g=d.length()),g>v&&(f.addScaledVector(d.normalize(),g-v),d.subVectors(c,f),g=v),d.normalize();let p=Dt((o.l1*o.l1-o.l2*o.l2+g*g)/(2*g),-o.l1,o.l1),_=Math.sqrt(Math.max(1e-6,o.l1*o.l1-p*p)),w=E(l*this.el[0],this.el[1],this.el[2]);w.addScaledVector(d,-w.dot(d)).normalize();let b=E().copy(f).addScaledVector(d,p).addScaledVector(w,_),P=E().subVectors(b,f).normalize(),A=E().subVectors(c,b).normalize();Ar.crossVectors(P,A),Ar.lengthSq()<1e-6&&Ar.set(-1,0,0),Ar.normalize();let I=a["arm"+t],T=a["fore"+t],y=a["hand"+t],x=this.chestQ.clone().invert(),C=Ar.clone(),k=hi(P,E().crossVectors(C,P),new Nt).multiply(o.Q1),L=E().crossVectors(C,A),U=E().copy(s.u).addScaledVector(A,-s.u.dot(A)),Z=U.lengthSq()>.02?Math.atan2(E().crossVectors(L,U).dot(A),L.dot(U)):0;l*Z>2.6&&(Z-=l*Math.PI*2),L.applyAxisAngle(A,Z*(this.arms?.86:.62));let G=hi(A,L,new Nt).multiply(o.Q2),nt=s.q.clone().multiply(o.Q2);I.position.copy(f).sub(this.chestP).applyQuaternion(x),I.quaternion.copy(x).multiply(k),T.quaternion.copy(k).invert().multiply(G),y.quaternion.copy(G).invert().multiply(nt);for(let V=0;V<4;V++){let Q=(V===2?s.c[1]*.45+s.c[2]*.55:s.c[V&&V-(V>2)])+(this.life?Math.sin(this.t*1.3+V*1.3+l)*.022:0)-(u?Math.max(0,Math.sin(this.t*11-V*.9))*.34*u:0);a[`f${V}a${t}`].quaternion.setFromAxisAngle(o.curl,Q*.94+Math.max(0,Q-1)*.2),a[`f${V}b${t}`].quaternion.setFromAxisAngle(o.curl,Q*1.02+Math.max(0,Q-1)),a[`f${V}c${t}`].quaternion.setFromAxisAngle(o.curl,Math.max(-.1,Q*.62+Math.max(0,Q-1)*.2))}[.72,.5,.42].forEach((V,Q)=>{let ot=a["t"+"abc"[Q]+t].quaternion.setFromAxisAngle(o.th,s.c[3]*V);s.c[4]&&ot.slerp(o.opp[Q],Dt(s.c[4],0,1)),s.c[5]&&ot.slerp(o.pin[Q],Dt(s.c[5],0,1))})}};var Kc="11",Qc=async(i,t)=>{let e=await fetch(i+"?v="+Kc);if(!e.ok)throw Error(i+" "+e.status);let n=await e.arrayBuffer();return t?.(n.byteLength),n},ao=Qc;async function Cr(i,t){let e=await Qc(i,t),n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n,a={},o=(l,c,h,u)=>{let f=no(new Uint8Array(e,r+c[h*2],c[h*2+1])),d=new Uint8Array(f.length),g=f.length/u;for(let v=0,m=0;v<u;v++)for(let p=v,_=0;_<g;_++,p+=u)d[p]=f[m++];return new l(d.buffer)};for(let l of s){let c=new de,h=o(Int16Array,l.off,0,8),u=l.nv,f=new Float32Array(u*3),d=o(Uint16Array,l.off,2,4),g=new Float32Array(u*2);for(let p=0;p<u;p++){for(let _=0;_<3;_++)f[p*3+_]=h[p*4+_]*l.sc+l.mid[_];for(let _=0;_<2;_++)g[p*2+_]=d[p*2+_]/65535*l.uv[2]+l.uv[_]}c.setAttribute("position",new Qt(f,3)),c.setAttribute("normal",new Qt(o(Int8Array,l.off,1,4),4,!0)),c.setAttribute("uv",new Qt(g,2));let v=o(Uint8Array,l.off,3,4),m=new Float32Array(u*3);for(let p=0;p<u;p++)for(let _=0;_<3;_++)m[p*3+_]=(v[p*4+_]/255)**2.2;c.setAttribute("color",new Qt(m,3)),c.setIndex(new Qt(o(Uint16Array,l.off,4,2),1)),l.off.length>10&&c.setAttribute("uv1",new Qt(o(Uint16Array,l.off,5,4),2,!0)),a[l.n]=c}return a}var Cf=async(i,{srgb:t=!0,repeat:e=!1,flip:n=!0,aniso:s=4}={},r)=>{let a=await Qc(i,r),o=await createImageBitmap(new Blob([a],{type:"image/webp"}),{imageOrientation:n?"flipY":"none",colorSpaceConversion:"none"}),l=new ke(o);return l.flipY=!1,t&&(l.colorSpace=Ue),e&&(l.wrapS=l.wrapT=ai),l.anisotropy=s,l.needsUpdate=!0,l},fn=(i,t={})=>{let e=new Ya(i);return e.colorSpace=Ue,e.anisotropy=t.aniso??4,e},Wn=(i,t=128,e=128)=>{let n=Object.assign(document.createElement("canvas"),{width:t,height:e}),s=n.getContext("2d"),r=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);return i.forEach(([a,o])=>r.addColorStop(a,o)),s.fillStyle=r,s.fillRect(0,0,t,e),fn(n)};var ye=(i=0,t=0,e=0)=>new z(i,t,e),Rt=(i,t)=>i+Math.random()*(t-i),oo=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ky=ye(0,.044,-.162),Qy=ye(0,.044,-.03),co=(i,t,e)=>{let n=Object.assign(document.createElement("canvas"),{width:i,height:t});return e(n.getContext("2d"),i,t),fn(n)},jy=()=>co(256,128,(i,t,e)=>{i.globalCompositeOperation="lighter";let n=(s,r,a,o,l)=>{let h=[],u=[];for(let f=0;f<=26;f++){let d=f/26,g=Math.sin(Math.PI*d**.62)*r*(.72+.5*Math.random()*d);h.push([4+d*s,e/2+a*d-g]),u.push([4+d*s,e/2+a*d+g*(.8+.3*Math.random())])}i.fillStyle=o,i.globalAlpha=l,i.beginPath(),[...h,...u.reverse()].forEach(([f,d],g)=>g?i.lineTo(f,d):i.moveTo(f,d)),i.fill()};i.filter="blur(5px)";for(let s=0;s<7;s++)n(Rt(130,235),Rt(13,30),Rt(-26,26),"#ff5a10",.42);i.filter="blur(3px)";for(let s=0;s<5;s++)n(Rt(90,165),Rt(10,20),Rt(-14,14),"#ffb040",.6);i.filter="blur(2px)";for(let s=0;s<3;s++)n(Rt(50,95),Rt(9,13),Rt(-5,5),"#fff6dc",1)}),tx=()=>co(128,128,(i,t)=>{i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.filter="blur(2px)";for(let n=0;n<11;n++){let s=n/11*6.283+Rt(-.25,.25),r=Rt(28,58),a=Rt(.1,.2);i.fillStyle=n%3?"#ff8a28":"#ffd890",i.globalAlpha=.75,i.beginPath(),i.moveTo(Math.cos(s-a)*9,Math.sin(s-a)*9),i.lineTo(Math.cos(s)*r,Math.sin(s)*r),i.lineTo(Math.cos(s+a)*9,Math.sin(s+a)*9),i.fill()}i.globalAlpha=1;let e=i.createRadialGradient(0,0,0,0,0,24);e.addColorStop(0,"#fff"),e.addColorStop(.5,"#ffe0a0c0"),e.addColorStop(1,"#ff800000"),i.fillStyle=e,i.fillRect(-64,-64,128,128)}),ex=()=>co(128,128,(i,t)=>{i.filter="blur(6px)";for(let e=0;e<26;e++){let n=Math.random()*6.3,s=Math.sqrt(Math.random())*30,r=Rt(8,19),a=i.createRadialGradient(64+Math.cos(n)*s,64+Math.sin(n)*s,0,64+Math.cos(n)*s,64+Math.sin(n)*s,r),o=Rt(190,255)|0;a.addColorStop(0,`rgba(${o},${o},${o},.34)`),a.addColorStop(1,`rgba(${o},${o},${o},0)`),i.fillStyle=a,i.fillRect(0,0,t,t)}}),nx=()=>co(128,128,(i,t)=>{i.translate(64,64),i.filter="blur(1.2px)";let e=(n,s,r)=>{i.fillStyle=r,i.beginPath();for(let a=0;a<18;a++){let o=a/18*6.283,l=n*Rt(1-s,1+s);i.lineTo(Math.cos(o)*l,Math.sin(o)*l)}i.fill()};e(40,.34,"#b98d72a0"),e(29,.28,"#8c5d48d0"),i.strokeStyle="#1a0d08b0",i.lineWidth=1.6;for(let n=0;n<7;n++){let s=Rt(0,6.283),r=Rt(30,56);i.beginPath(),i.moveTo(Math.cos(s)*12,Math.sin(s)*12),i.lineTo(Math.cos(s+Rt(-.2,.2))*r*.6,Math.sin(s)*r*.6),i.lineTo(Math.cos(s)*r,Math.sin(s)*r),i.stroke()}e(14,.16,"#070302")}),lo=class{constructor(t){this.sc=t,this.all=new Ge,t.add(this.all);let e=(u,f,d={})=>{let g=new se(u,new We({transparent:!0,depthWrite:!1,fog:!1,...f}));return Object.assign(g,d),g.visible=!1,g.frustumCulled=!1,this.all.add(g),g},n={blending:zn,toneMapped:!1,side:2},s=new ve(1,1).translate(.5,0,0),r=u=>s.clone().rotateX(u),a=jy();this.fire=[0,1,2].map(u=>e(r(u*Math.PI/3),{map:a,...n})),this.star=e(new ve(1,1),{map:tx(),...n}),this.gap=[0,1].map(()=>e(r(0),{map:a,...n})),this.glow=e(new ve(1,1),{map:Wn([[0,"#ffb060"],[.25,"#ff802870"],[.6,"#ff50101c"],[1,"#ff300000"]]),...n});let o=ex();this.puffs=Array.from({length:16},()=>({m:e(new ve(1,1),{map:o,color:12101014}),p:ye(),v:ye(),t:9,life:1})),this.red=Array.from({length:3},()=>({m:e(new ve(1,1),{map:o,color:5899528}),p:ye(),v:ye(),t:9,life:.3,red:1})),this.tracer=e(new ve(1,1).translate(.5,0,0),{map:Wn([[0,"#fff"],[.4,"#ffd9a0"],[1,"#ff900000"]]),...n}),this.holes=Array.from({length:3},()=>e(new ve(.11,.11),{map:nx(),polygonOffset:!0,polygonOffsetFactor:-2,fog:!0})),this.hn=0;let l=26,c=new de;this.sp=Array.from({length:l},()=>({p:ye(),v:ye(),t:9,life:.2})),c.setAttribute("position",new Qt(new Float32Array(l*6),3)),this.sparks=new qa(c,new pr({color:16756816,transparent:!0,blending:zn,toneMapped:!1,fog:!1,depthWrite:!1})),this.sparks.visible=!1,this.sparks.frustumCulled=!1,this.all.add(this.sparks);let h=16;this.dr=Array.from({length:h},()=>({p:ye(),v:ye(),t:9})),this.drops=new Vn(new Ls(.0042,6,5),new We({color:4850695}),h),this.drops.visible=!1,this.drops.frustumCulled=!1,this.all.add(this.drops),this.t=9,this.ray=new Qa,this.M=new Lt,this.a=ye(),this.b=ye()}smoke(t,e,n,s,r=1,a=12101014){let o=this.puffs.reduce((l,c)=>l.t/l.life>c.t/c.life?l:c);o.p.copy(t),o.v.copy(e),o.t=0,o.size=n,o.life=s,o.k=r,o.r=Math.random()*6.3,o.spin=Rt(-.6,.6),o.m.material.color.setHex(a)}fireOff(t,e,n,s){t.updateWorldMatrix(!0,!1);let r=this.from=t.localToWorld(Ky.clone()),a=t.localToWorld(Qy.clone()),o=this.dir=ye(0,0,-1).transformDirection(t.matrixWorld),l=ye(0,1,0).transformDirection(t.matrixWorld),c=new Nt().setFromUnitVectors(ye(1,0,0),o);this.t=0,this.lamp=s&&{l:s,i:s.intensity,c:s.color.clone(),p:s.position.clone()};let h=Rt(.26,.34),u=Rt(.13,.17),f=new Nt().setFromAxisAngle(o,Rt(0,1));for(let v of this.fire)v.position.copy(r),v.quaternion.copy(f).multiply(c),v.scale.set(h,u,u),v.visible=!0;this.star.position.copy(r).addScaledVector(o,.02),this.star.scale.setScalar(Rt(.2,.26)),this.star.rot=Rt(0,6),this.glow.position.copy(r),this.glow.scale.setScalar(1.5),this.gap.forEach((v,m)=>{v.position.copy(a),v.quaternion.setFromUnitVectors(ye(1,0,0),l.clone().addScaledVector(ye().crossVectors(o,l),m?.9:-.9).normalize()),v.scale.set(.085,.05,.05),v.visible=!0}),this.star.visible=this.glow.visible=!0,this.ray.set(e.clone().addScaledVector(o,.2),o);let d=this.ray.intersectObject(n,!0)[0];if(d&&d.face){let v=d.face.normal.clone().transformDirection(d.object.matrixWorld);v.dot(o)>0&&v.negate(),this.end=d.point;let m=this.holes[this.hn++%3];m.position.copy(d.point).addScaledVector(v,.004),m.quaternion.setFromUnitVectors(ye(0,0,1),v),m.rotateZ(Rt(0,6)),m.visible=!0;for(let p=0;p<4;p++)this.smoke(d.point.clone().addScaledVector(v,.04),v.clone().multiplyScalar(Rt(.25,.7)).add(ye(Rt(-.18,.18),Rt(-.05,.25),Rt(-.18,.18))),Rt(.12,.22),Rt(.6,1.1),.8,11106914)}else this.end=r.clone().addScaledVector(o,5);for(let v=0;v<7;v++)this.smoke(r.clone().addScaledVector(o,v*.02),o.clone().multiplyScalar(Rt(.15,.9)*(1-v*.08)).add(ye(Rt(-.08,.08),Rt(.05,.22),Rt(-.08,.08))),Rt(.07,.13),Rt(.9,1.9),.75);this.smoke(a,l.clone().multiplyScalar(.3),.06,.8,.5);for(let v of this.sp)v.p.copy(r),v.v.copy(o).multiplyScalar(Rt(1.2,5)).add(ye(Rt(-1,1),Rt(-.7,1.2),Rt(-1,1))),v.t=0,v.life=Rt(.07,.24);this.sparks.visible=!0;let g=e.clone().addScaledVector(o,.1);for(let v of this.red)v.p.copy(g),v.v.copy(o).multiplyScalar(Rt(.5,1.3)).add(ye(Rt(-.1,.1),Rt(-.05,.15),Rt(-.1,.1))),v.t=0,v.life=Rt(.22,.36),v.size=Rt(.06,.1),v.k=.8,v.r=Rt(0,6),v.spin=0;for(let v of this.dr)v.p.copy(g),v.v.copy(o).multiplyScalar(Rt(.4,2.2)).add(ye(Rt(-.45,.45),Rt(-.1,.9),Rt(-.45,.45))),v.t=0,v.k=Rt(.5,1.25);this.drops.visible=!0}clear(){this.t=9,this.lamp&&this.dark();for(let t of this.all.children)t.visible=!1;for(let t of[...this.puffs,...this.red,...this.sp,...this.dr])t.t=9}dark(){let{l:t,i:e,c:n,p:s}=this.lamp;t.intensity=e,t.color.copy(n),t.position.copy(s),this.lamp=null}update(t,e){if(this.t>6)return;let n=this.t;this.t+=t;let s=oo(1-n/.075),r=s>0;for(let u of this.fire)u.visible=r,u.material.opacity=Math.min(1,s*1.6);for(let u of this.gap)u.visible=r,u.material.opacity=s;this.star.visible=r,this.star.material.opacity=s,this.star.quaternion.copy(e.quaternion),this.star.rotateZ(this.star.rot);let a=oo(1-n/.14);if(this.glow.visible=a>0,this.glow.material.opacity=a*a*.75,this.glow.quaternion.copy(e.quaternion),this.lamp)if(a<=0)this.dark();else{let u=this.lamp;u.l.color.set(16752720),u.l.intensity=u.i+5.5*a*a,u.l.position.copy(this.from).sub(ye(0,.9,0)).setY(Math.max(.35,this.from.y-.7))}let o=this.tracer;if(o.visible=n<.05,o.visible){let u=this.from.distanceTo(this.end),f=oo(n/.05)*.55,d=this.a.copy(this.from).addScaledVector(this.dir,f*u),g=this.b.crossVectors(this.dir,ye().subVectors(e.position,d)).normalize(),v=ye().crossVectors(this.dir,g);o.position.copy(d),o.quaternion.setFromRotationMatrix(this.M.makeBasis(this.dir,g,v)),o.scale.set(u*.45,.011,1),o.material.opacity=.8}for(let u of[...this.puffs,...this.red]){u.t+=t;let f=u.t/u.life;if(f>=1){u.m.visible=!1;continue}u.v.multiplyScalar(Math.exp(-t*3.4)),u.red||(u.v.y+=t*.1),u.p.addScaledVector(u.v,t),u.m.visible=!0,u.m.position.copy(u.p),u.m.quaternion.copy(e.quaternion),u.m.rotateZ(u.r+u.spin*u.t),u.m.scale.setScalar(u.size*(1+2.6*Math.sqrt(f))),u.m.material.opacity=u.k*(1-f)**1.6*oo(f*14+.3)}let l=this.sparks.geometry.attributes.position,c=0;this.sp.forEach((u,f)=>{u.t+=t,u.t<u.life?(c++,u.v.y-=6*t,u.p.addScaledVector(u.v,t),l.setXYZ(f*2,u.p.x,u.p.y,u.p.z),l.setXYZ(f*2+1,u.p.x-u.v.x*.012,u.p.y-u.v.y*.012,u.p.z-u.v.z*.012)):(l.setXYZ(f*2,0,-9,0),l.setXYZ(f*2+1,0,-9,0))}),l.needsUpdate=c>0||this.sparks.visible,this.sparks.visible=c>0;let h=0;this.dr.forEach((u,f)=>{u.t+=t;let d=u.t<.9&&u.p.y>.802;d&&(h++,u.v.y-=9.8*t,u.p.addScaledVector(u.v,t)),this.M.makeScale(d?u.k:0,d?u.k:0,d?u.k:0).setPosition(u.p),this.drops.setMatrixAt(f,this.M)}),this.drops.instanceMatrix.needsUpdate=!0,this.drops.visible=h>0}};var ix=["K","Q","A","J","back"],sx={K:"#a3261c",Q:"#97206f",A:"#b0780c",J:"#1d1a1a"},Pi={K:"KING",Q:"QUEEN",A:"ACE",J:"JOKER"},Ir=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),Rr=(i,t=700)=>`${t} ${i}px Oswald, sans-serif`,Pr=(i,t,e)=>{i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=e,i.fill()},re=(i,t,e,n)=>{let s=new Path2D(t);e&&(i.fillStyle=e,i.fill(s)),n&&(i.strokeStyle=n,i.stroke(s))},Re=(i,t,e,n,s)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fillStyle=s,i.fill()},Rf=(i,t,e,n=5)=>{let s=[[-46,t]];for(let r=0;r<n;r++){let a=-46+92*r/(n-1);s.push([a,t-(r%2?26:40)]),r<n-1&&s.push([a+46/(n-1),t-12])}s.push([46,t]),Pr(i,s,e);for(let r=0;r<n;r++)Re(i,-46+92*r/(n-1),t-(r%2?29:43),5,e)},rx={K(i,t){re(i,"M-92 0 C-88 -46 -52 -62 0 -62 C52 -62 88 -46 92 0Z",t),re(i,"M-26 -60 L0 -4 L26 -60Z","#efe0bd");for(let e of[-1,1])for(let n=0;n<4;n++)Re(i,e*(44+n*13),-44+n*13,4,"#efe0bd");re(i,"M-24 -50 C-28 -84 -30 -100 -32 -118 L32 -118 C30 -100 28 -84 24 -50Z","#c99a5b","#2a1a12"),re(i,"M-34 -112 C-40 -140 -26 -152 0 -152 C26 -152 40 -140 34 -112 C40 -92 28 -74 0 -74 C-28 -74 -40 -92 -34 -112Z","#d8ae72","#2a1a12");for(let e of[-1,1])re(i,`M${e*34} -138 L${e*62} -150 L${e*40} -124Z`,"#c99a5b","#2a1a12"),re(i,`M${e*10} -124 L${e*30} -124 L${e*26} -116 L${e*13} -116Z`,"#2a1a12"),re(i,`M${e*7} -131 L${e*33} -127 L${e*32} -121 L${e*9} -123Z`,"#8a5a34"),Re(i,e*9,-92,3,"#2a1a12");re(i,"M0 -94 L0 -84 M-16 -83 C-8 -78 8 -78 16 -83",null,"#2a1a12"),Rf(i,-146,t)},Q(i,t){re(i,"M-84 0 C-80 -44 -50 -58 0 -58 C50 -58 80 -44 84 0Z",t),re(i,"M-40 -56 C-20 -30 20 -30 40 -56 L30 -66 L-30 -66Z","#efe0bd"),Re(i,0,-36,7,"#e2b23c"),re(i,"M-16 -56 L-16 -80 L16 -80 L16 -56Z","#d99c5c");for(let e of[-1,1])re(i,`M${e*14} -128 C${e*30} -176 ${e*60} -196 ${e*78} -200 C${e*78} -164 ${e*60} -128 ${e*38} -110Z`,"#e0a868","#2a1a12"),re(i,`M${e*26} -130 C${e*38} -162 ${e*58} -180 ${e*70} -186 C${e*68} -158 ${e*54} -134 ${e*40} -120Z`,"#c98476");re(i,"M-44 -116 C-38 -146 38 -146 44 -116 C40 -96 20 -78 0 -70 C-20 -78 -40 -96 -44 -116Z","#e0a868","#2a1a12"),re(i,"M-40 -104 C-20 -110 -8 -100 0 -92 C8 -100 20 -110 40 -104 C30 -88 14 -76 0 -70 C-14 -76 -30 -88 -40 -104Z","#f6e8cc"),Re(i,0,-80,5,"#2a1a12");for(let e of[-1,1])re(i,`M${e*10} -112 C${e*16} -122 ${e*28} -122 ${e*36} -114 C${e*28} -106 ${e*16} -106 ${e*10} -112Z`,"#2a1a12"),Re(i,e*22,-114,2.6,"#f6e8cc"),re(i,`M${e*34} -114 L${e*44} -122`,null,"#2a1a12");i.save(),i.scale(.78,.8),Rf(i,-172,t,5),i.restore()},J(i){re(i,"M-86 0 C-82 -44 -52 -58 0 -58 L0 0Z","#1d1a1a"),re(i,"M86 0 C82 -44 52 -58 0 -58 L0 0Z","#2f8f63");for(let t=-3;t<=3;t++)Pr(i,[[t*24-13,-50+Math.abs(t)*5],[t*24+13,-50+Math.abs(t)*5],[t*24,-24+Math.abs(t)*5]],t%2?"#e8c14a":"#efe0bd");re(i,"M-40 -112 C-40 -140 40 -140 40 -112 C44 -88 26 -62 0 -62 C-26 -62 -44 -88 -40 -112Z","#b1946a","#1d1a1a"),re(i,"M-30 -90 C-20 -100 20 -100 30 -90 C30 -72 16 -64 0 -64 C-16 -64 -30 -72 -30 -90Z","#4a3a30"),re(i,"M-24 -84 C-10 -76 10 -76 24 -84 C18 -68 -18 -68 -24 -84Z","#f3e6c4");for(let t=-3;t<=3;t++)re(i,`M${t*6} -80 L${t*6} -72`,null,"#1d1a1a");re(i,"M-9 -99 L9 -99 L0 -90Z","#1d1a1a");for(let t of[-1,1])Re(i,t*18,-112,8,"#f3e6c4"),Re(i,t*17,-111,4,"#1d1a1a"),re(i,`M${t*6} -120 L${t*30} -128 L${t*30} -120Z`,"#1d1a1a");Re(i,30,-96,5,"#6a4a30"),Re(i,-33,-100,4,"#6a4a30"),re(i,"M-42 -120 C-60 -190 -96 -170 -92 -128 C-84 -146 -66 -146 -42 -120Z","#1d1a1a"),re(i,"M42 -120 C60 -190 96 -170 92 -128 C84 -146 66 -146 42 -120Z","#2f8f63"),re(i,"M-42 -120 C-30 -176 -10 -196 0 -200 C10 -196 30 -176 42 -120 C20 -134 -20 -134 -42 -120Z","#e8c14a","#1d1a1a");for(let[t,e]of[[-92,-122],[92,-122],[0,-204]])Re(i,t,e,9,"#c8382a"),Re(i,t-2,e-2,3,"#f3e6c4")}};function ho(i,t){i.save(),i.lineJoin="round",i.lineCap="round";let e=sx[t];if(t==="back"){i.fillStyle="#cdb98c",i.fillRect(0,0,256,364),i.fillStyle="#4c5636",i.fillRect(16,16,224,332),i.strokeStyle="#cdb98c",i.lineWidth=3,i.strokeRect(26,26,204,312),i.save(),i.beginPath(),i.rect(28,28,200,308),i.clip(),i.strokeStyle="#7d8655",i.lineWidth=3;for(let n=-364;n<620;n+=26)i.beginPath(),i.moveTo(n,0),i.lineTo(n+364,364),i.moveTo(n+364,0),i.lineTo(n,364),i.stroke();i.restore(),Re(i,256/2,364/2,62,"#cdb98c"),Re(i,256/2,364/2,55,"#4c5636"),i.translate(256/2,364/2),Pr(i,[[0,-46],[14,-14],[46,0],[14,14],[0,46],[-14,14],[-46,0],[-14,-14]],"#cdb98c"),re(i,"M-24 0 C-12 -14 12 -14 24 0 C12 14 -12 14 -24 0Z","#4c5636"),Re(i,0,0,7,"#cdb98c")}else{i.fillStyle="#eadcb8",i.fillRect(0,0,256,364);let n=i.createRadialGradient(256/2,364/2,90,256/2,364/2,230);n.addColorStop(0,"#fff3d020"),n.addColorStop(1,"#8a6a3a60"),i.fillStyle=n,i.fillRect(0,0,256,364),i.strokeStyle=e,i.lineWidth=4,i.strokeRect(56,34,144,296);for(let s of[0,1])i.save(),s&&(i.translate(256,364),i.rotate(Math.PI)),i.fillStyle=e,i.textAlign="center",i.textBaseline="middle",t==="J"?(i.font=Rr(30),[..."JOKER"].forEach((r,a)=>i.fillText(r,29,36+a*32))):(i.font=Rr(74),i.fillText(t,29,52),i.save(),i.translate(29,116),If(i,t,e,1),i.restore()),i.restore();if(t==="A")i.save(),i.translate(256/2,364/2),If(i,t,e,4.6),Re(i,0,-4,25,"#eadcb8"),re(i,"M-20 -4 C-10 -17 10 -17 20 -4 C10 9 -10 9 -20 -4Z","#1d1a1a"),Re(i,0,-4,8.5,"#f0b429"),Re(i,0,-4,3.6,"#1d1a1a"),i.restore();else for(let s of[0,1])i.save(),i.translate(256/2,364/2),s&&i.rotate(Math.PI),i.beginPath(),i.rect(-70,-146,140,146),i.clip(),i.lineWidth=2.6,i.scale(.76,.72),rx[t](i,e),i.restore();t!=="A"&&(i.fillStyle=e,i.fillRect(58,364/2-2,140,4))}i.restore()}function If(i,t,e,n){i.save(),i.scale(n,n),t==="K"?Pr(i,[[0,-17],[13,0],[0,17],[-13,0]],e):t==="Q"?re(i,"M0 15 C-20 0 -15 -15 -6 -14 C-2 -14 0 -9 0 -7 C0 -9 2 -14 6 -14 C15 -15 20 0 0 15Z",e):re(i,"M0 -17 C5 -8 16 -2 15 6 C14 13 5 12 2 7 C2 12 4 15 6 17 L-6 17 C-4 15 -2 12 -2 7 C-5 12 -14 13 -15 6 C-16 -2 -5 -8 0 -17Z",e),i.restore()}function Pf(){let i=Ir(1280,364),t=i.getContext("2d");return ix.forEach((e,n)=>{t.save(),t.translate(n*256,0),t.beginPath(),t.rect(0,0,256,364),t.clip(),ho(t,e),t.restore()}),i}var Lf={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[1,-1],[-1,1]],5:[[-1,-1],[1,1],[1,-1],[-1,1],[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]},Lr=(i,t="#f4ead2",e="#1b1412")=>`<svg viewBox="-50 -50 100 100"><rect x="-46" y="-46" width="92" height="92" rx="16" fill="${t}"/>${Lf[i].map(([n,s])=>`<circle cx="${n*24}" cy="${s*24}" r="10.5" fill="${e}"/>`).join("")}</svg>`;function Df(i,t,e,n,s,r,a){i.save(),i.translate(e,n),i.scale(s/100,s/100),r&&(i.beginPath(),i.roundRect(-47,-47,94,94,15),i.fillStyle=r,i.fill());for(let[o,l]of Lf[t])Re(i,o*25,l*25,11,a);i.restore()}function Uf(){let i=Ir(384,64),t=i.getContext("2d");t.fillStyle="#e2c692",t.fillRect(0,0,384,64);for(let e=1;e<7;e++){let n=e*64-32,s=t.createRadialGradient(n,32,14,n,32,46);s.addColorStop(0,"#0000"),s.addColorStop(1,"#6a431888"),t.fillStyle=s,t.fillRect(n-32,0,64,64),Df(t,e,n,32,60,0,"#24140d")}return i}function Nf(){let i=Ir(512,128),t=i.getContext("2d");t.fillStyle="#d9b64a",t.fillRect(0,0,512,128);for(let e of[0,256])t.strokeStyle="#3a2412",t.lineWidth=5,t.strokeRect(e+12,8,232,112),t.fillStyle="#3a2412",t.font=Rr(38),t.textAlign="center",t.textBaseline="middle",t.fillText("POISON",e+128,98),Re(t,e+128,42,25,"#3a2412"),t.fillRect(e+114,58,28,18),Re(t,e+118,42,7,"#d9b64a"),Re(t,e+138,42,7,"#d9b64a"),Pr(t,[[e+128,50],[e+124,58],[e+132,58]],"#d9b64a");return i}function uo(i=512,t=256){let e=Ir(i,t),n=e.getContext("2d"),s=(r,a,o)=>{n.font=Rr(a);let l=n.measureText(r).width;l>o&&(n.font=Rr(Math.floor(a*o/l)))};return{c:e,set(r){n.clearRect(0,0,i,t),n.textAlign="center",n.textBaseline="middle";for(let a of r){if(a.dice){a.dice.forEach((o,l)=>Df(n,o,a.x+l*a.gap,a.y,a.s,a.hot?.[l]?"#7dff9a":"#fff6e0","#1b1412"));continue}n.save(),n.translate(a.x??i/2,a.y),a.slant&&n.transform(1,0,-.18,1,0,0),s(a.t,a.s,a.max||i*.92),a.r&&(n.textAlign="right"),a.glow&&(n.shadowColor=a.glow,n.shadowBlur=18),n.fillStyle=a.c||"#fff3dc",n.fillText(a.t,0,0),a.glow&&n.fillText(a.t,0,0),n.restore()}}}}var Ff=i=>{let t=Ir(256,364),e=t.getContext("2d");return ho(e,i),t.toDataURL("image/png")};var he={card:3.4,deal:2.1,shake:2.7,play:1.7,bid:1.7,call:1.4,flip:.45,hold:3.4,cup:1.05,sum:2.6,take:1.5,wait:2.6,click:1.7,bang:3.6,grab:1,gulp:1.5,sip:1.4,poison:3.4};function Dr(i,t){switch(i.e){case"deal":return t==="deck"?(i.round===1?6.4:0)+he.card+he.deal:he.shake;case"play":return he.play;case"bid":return he.bid;case"call":return he.call;case"reveal":return i.cards?i.cards.length*he.flip+.5+he.hold:Object.keys(i.hands).length*he.cup+he.sum;case"shot":return he.take+he.wait+(i.dead?he.bang:he.click);case"drink":return he.grab+he.gulp+(i.dead?he.poison:he.sip);case"end":return 10;default:return 0}}var Ve=(i,t,e,n,s,r,a)=>[(i-2)/30,(t-.5)*2.053*n,(.5-e)*1.155*n,-n,...s,...r,...a],Ur={close:.35,turned:.6,open:.955,down:1.43,lay:.28,drop:1.5,hand:[Ve(2,.775,.99,.4,[-.45,.55,-.7],[-.35,-.75,-.55],[.55,.6,.7,.35]),Ve(5,.75,.92,.41,[-.46,.6,-.65],[-.5,-.55,-.67],[.52,.56,.62,.15]),Ve(8,.72,.84,.42,[-.48,.62,-.62],[-.55,-.42,-.72],[.45,.5,.56,.1]),Ve(11,.68,.76,.435,[-.56,.55,-.62],[-.42,-.48,-.77],[.48,.52,.58,.22]),Ve(14,.64,.62,.465,[-.68,.38,-.63],[-.28,-.62,-.73],[.72,.78,.86,.62]),Ve(18,.6,.43,.5,[-.85,.15,-.5],[-.08,-.9,-.42],[.85,.95,1.05,.72]),Ve(20,.625,.425,.505,[-.77,.33,-.55],[-.3,-.84,-.36],[.88,1.05,1.15,.7]),Ve(21,.665,.475,.5,[-.7,.45,-.55],[-.62,-.62,.25],[.88,1.15,1.25,.66]),Ve(22.5,.73,.61,.475,[-.8,.35,-.45],[-.46,-.44,.72],[.88,1.25,1.35,.62]),Ve(24,.775,.73,.455,[-.9,.18,-.36],[-.32,-.28,.88],[.86,1.32,1.4,.6]),Ve(27,.785,.81,.45,[-.97,.1,-.16],[-.12,-.04,.99],[.84,1.36,1.42,.58]),Ve(29,.755,.775,.465,[-.86,.2,-.45],[-.42,-.04,.88],[.8,1.36,1.42,.5]),Ve(30.5,.71,.7,.495,[-.66,.28,-.7],[-.68,.1,.72],[.64,1.22,1.32,.3]),Ve(32,.668,.62,.53,[-.44,.26,-.86],[-.86,.14,.48],[.52,.95,1.05,.1]),Ve(34,.645,.575,.575,[-.34,.22,-.92],[-.9,.18,.38],[.36,.44,.52,-.04]),Ve(39,.64,.555,.585,[-.32,.2,-.93],[-.92,.16,.36],[.3,.34,.42,-.06]),Ve(44,.645,.575,.57,[-.28,.24,-.93],[-.94,.06,.3],[.36,.42,.5,.04]),Ve(50,.72,.8,.46,[-.25,.28,-.93],[-.55,-.8,-.1],[.5,.6,.7,.25])],tilt:[[.6,0],[.7,.1],[.77,.45],[.85,.58],[.9,.5],[.955,.15]],head:[[0,0],[.2,-.012],[.3,-.05],[.43,-.1],[.55,-.112],[.66,-.108],[.74,-.045],[.8,0],[.9,0],[1.05,-.035],[1.2,-.04],[1.4,-.03],[1.6,0]]},$e={close:.44,side:.82,open:1,lay:1.36,drop:1.5,hand:[[0,-.17,.842,.34,.3,-.06,1,0,-1,0,.42,.5,.6,.3],[.14,-.165,.93,.36,.48,.25,.84,.08,-.95,.2,.34,.4,.5,.2],[.3,-.1,1.09,.345,.84,.2,.42,-.02,-.9,-.42,.3,.34,.42,.12],[.44,-.03,1.155,.33,.93,-.1,.26,-.1,-.86,-.5,.62,.66,.74,.62],[.58,-.07,1.2,.33,.86,.22,.22,-.06,-.7,-.7,.8,.95,1.05,.72],[.7,-.21,1.165,.29,.55,.68,.22,.4,-.2,-.88,.86,1.05,1.15,.7],[.82,-.32,1.075,.24,.12,.92,.34,.55,.22,-.8,.88,1.12,1.22,.66],[.92,-.31,.985,.32,.1,.42,.9,.7,.66,-.3,.74,1,1.1,.45],[1,-.25,.935,.47,.2,.18,.96,.5,.85,-.2,.42,.55,.66,.1],[1.1,-.19,.925,.58,.26,.12,.95,.3,.95,-.12,.12,.16,.26,-.08],[1.24,-.18,.93,.6,.22,.1,.97,.24,.97,-.1,.16,.22,.34,-.08],[1.4,-.18,.935,.575,.22,.1,.97,.3,.95,-.1,.24,.32,.44,0],[1.54,-.2,.93,.46,.28,.06,.95,.86,.2,-.2,.36,.44,.54,.18],[1.7,-.17,.85,.35,.3,-.06,1,0,-1,0,.42,.5,.6,.3]],body:[[0,.05,0,0],[.44,.08,.05,0],[.82,-.05,-.26,-.03],[1,.2,-.02,0],[1.14,.4,.16,.03],[1.4,.34,.13,.03],[1.7,.06,0,0]]};function Os(i,t){let e=i.length;if(t<=i[0][0])return i[0].slice(1);if(t>=i[e-1][0])return i[e-1].slice(1);let n=0;for(;i[n+1][0]<t;)n++;let s=i[n],r=i[n+1],a=r[0]-s[0],o=(t-s[0])/a,l=i[n-1],c=i[n+2],h=o*o,u=(f,d,g,v)=>{if(!f||!g)return 0;let m=(d[v]-f[v])/(d[0]-f[0]),p=(g[v]-d[v])/(g[0]-d[0]);return m*p<=0?0:(m*(g[0]-d[0])+p*(d[0]-f[0]))/(g[0]-f[0])};return s.slice(1).map((f,d)=>{let g=d+1,v=u(l,s,r,g)*a,m=u(s,r,c,g)*a;return s[g]*(1+2*o)*(1-o)**2+v*o*(1-o)**2+r[g]*h*(3-2*o)+m*h*(o-1)})}Ht.tonemapping_pars_fragment=Ht.tonemapping_pars_fragment.replace("color = AgXOutsetMatrix * color;",`color = pow(max(color, vec3(0.)), vec3(1.22)); float agl = dot(color, vec3(.2126, .7152, .0722)); color = agl + 1.06 * (color - agl);
	color = AgXOutsetMatrix * color;`);var ax=[[0,[1,.9,.7]],[.1,[.95,.84,.64]],[.19,[.66,.56,.42]],[.27,[.36,.295,.215]],[.335,[.12,.094,.066]],[.42,[.13,.1,.074]],[.6,[.27,.205,.15]],[.85,[.24,.18,.13]],[1,[0,0,0]]],ox=.1,lx=.75,Of=Symbol("snap"),$t=.8,Ft=(i=0,t=0,e=0,n="YXZ")=>new Nt().setFromEuler(new je(i,t,e,n)),Bf=E(0,1,0),De=Math.PI/2,cx={falcon:1.305,camel:1.39,hyena:1.325,fennec:1.285},Nr=[.145,.05,.028],jc=new Nt().setFromRotationMatrix(new Lt().makeBasis(E(0,0,1),E(0,1,0),E(-1,0,0))),hx={at:[.074,-.004,.0235],turn:.42,tilt:.08},ui=.088,He=ui*364/256,sn=(i=0,t=!1)=>Ft(0,i).multiply(Ft(t?-De:De)),ux=i=>i.players.map(t=>t.id),Ee=(i,t)=>i+Math.random()*(t-i),fx=(i,t,e,n=0)=>(i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float gl=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=mix(gl*vec3(1.42,.90,.44),outgoingLight,${t.toFixed(2)})*${e.toFixed(2)};outgoingLight/=1.+${n.toFixed(2)}*gl;
#include <opaque_fragment>`)},i),zf=i=>{let t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{t?.call(i,e,n),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",Ht.lights_fragment_begin.replace(/NUM_(DIR|HEMI)_LIGHTS/g,"0"))},i},th={falcon:{b:[.13,.015,.05,0],R:[[-.19,.842,.37],[.22,-.05,1],[0,-1,0],"flat"]},camel:{b:[-.13,.05,-.06,.05],R:[[-.25,.842,.27],[.12,-.05,1],[0,-1,0],"flat"]},hyena:{b:[.3,-.07,.06,-.07],R:[[-.155,1.065,.365],[.1,.92,-.36],[.62,-.2,-.76],[.95,1.05,1.15,.35,.35]],e:[.28,-1,.12]},fennec:{b:[.1,.03,-.07,.03],R:[[-.055,.858,.385],[.96,-.05,.2],[0,-1,.05],"flat"]}},Bs={K:0,Q:1,A:2,J:3,back:4},ih={K:"KINGS",Q:"QUEENS",A:"ACES"},fo=class{constructor(){this.p=E(0,0,0),this.q=new Nt,this.s=1,this.face=4,this.tint=[0,0,0,0],this.b=0,this.vis=!1,this.w=null,this.goal=null}set(t,e,n=1){return this.p.copy(t),this.q.copy(e),this.s=n,this.w=null,this.goal=null,this.vis=!0,this}to(t,e=.3,{arc:n=0,delay:s=0,ease:r="io",spin:a=0}={}){return this.w={p:null,q:null,s:this.s,t:-s,dur:e,arc:n,f:xn[r],spin:a},this.goal=t,this.vis=!0,this}step(t){if(!this.goal)return;let e=typeof this.goal=="function"?this.goal():this.goal,n=this.w;if(!e)return;if(!n){this.p.copy(e.p),this.q.copy(e.q),this.s=e.s??1;return}if(n.t+=t,n.t<0)return;n.p||(n.p=this.p.clone(),n.q=this.q.clone(),n.s=this.s);let s=Dt(n.t/n.dur,0,1),r=n.f(s);this.p.lerpVectors(n.p,e.p,r),this.p.y+=Math.sin(Math.PI*s)*n.arc,this.q.slerpQuaternions(n.q,e.q,r),n.spin&&this.q.multiply(Ft(0,0,n.spin*(1-r))),this.s=Un(n.s,e.s??1,r),s>=1&&(this.w=null,typeof this.goal!="function"&&(this.goal=null))}},kf={falcon:{lean:1.65,y:-.269,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3},camel:{lean:1.65,y:-.279,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3},hyena:{lean:1.65,y:-.227,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3},fennec:{lean:1.65,y:-.232,z:0,yaw:-1.2,pitch:.05,roll:-1.42,jaw:.3}};function dx(){let t=new Uint8Array(262144),e=[],n=[[2,.1,1.1],[3,.11,4],[5,.06,2.2],[7,.035,.4],[11,.018,3.1]],s=11,r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<26;o++){let l=-.5+(r()+r()-1)*1.3,c=.5+r()*.44;e.push([Math.cos(l)*c,Math.sin(l)*c,.008+r()**3*.03,l])}for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l+.5)/256*2-1,h=(o+.5)/256*2-1,u=Math.atan2(h,c),f=.66*(1+n.reduce((m,[p,_,w])=>m+_*Math.sin(u*p+w),0)),d=Dt(1-Math.hypot(c,h)/f,0,1),g=0;for(let[m,p,_,w]of e){let b=Math.cos(w),P=Math.sin(w),A=(c-m)*b+(h-p)*P,I=(h-p)*b-(c-m)*P;g=Math.max(g,1-Math.hypot(A/1.7,I)/(_*1.6))}let v=(o*256+l)*4;t[v]=d*255,t[v+1]=Dt(g,0,1)*255,t[v+3]=255}let a=new Ri(t,256,256);return a.magFilter=Qe,a.minFilter=Qe,a.needsUpdate=!0,a}function Vf(i){let t=new un({color:3539460,transparent:!0,depthWrite:!1,envMapIntensity:.6,roughness:.26,metalness:0});return t.k={value:1},t.defines={USE_UV:""},t.onBeforeCompile=e=>{e.uniforms.pool={value:i},e.uniforms.pk=t.k,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D pool;uniform float pk;float ph(vec2 u){vec2 t=texture2D(pool,u).rg;return max(clamp((t.r-(1.-pk))*7.,0.,1.),t.g*step(.13,pk));}`).replace("#include <map_fragment>","float b0=ph(vUv);diffuseColor.a*=smoothstep(.10,.34,b0)*.97;diffuseColor.rgb*=mix(1.1,.6,1.-smoothstep(.2,1.,b0));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.010,gx=ph(vUv+vec2(e,0.))-ph(vUv-vec2(e,0.)),gy=ph(vUv+vec2(0.,e))-ph(vUv-vec2(0.,e));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 ux=dFdx(vUv),uy=dFdy(vUv);float dt=ux.x*uy.y-ux.y*uy.x;vec3 tu=normalize((px*uy.y-py*ux.y)*sign(dt)),tv=normalize((py*ux.x-px*uy.x)*sign(dt));normal=normalize(normal-(tu*gx+tv*gy)*.38);}`).replace("#include <opaque_fragment>",`outgoingLight=totalDiffuse+min(totalSpecular*.09,vec3(.35,.30,.28));
#include <opaque_fragment>`)},t}var po=class{constructor(t,e,n){this.ui=e,this.snd=n;let s=this.r=new Oa({canvas:t,antialias:!0,powerPreference:"high-performance"});s.toneMapping=Uc,s.toneMappingExposure=1.7,s.shadowMap.enabled=!0,s.shadowMap.type=Lc,s.info.autoReset=!0,this.sc=new Ps,this.sc.background=new Bt(722694),this.sc.fog=new Ba(853254,4.2,11),this.cam=new ze(56,1,.04,30),this.dpr=this.full=Math.min(devicePixelRatio||1,2),this.cq={p:E(1.7,2,2.2),l:E(0,.7,0),f:50,r:0},this.base={p:E(1.7,2,2.2),q:new Nt},this.halfH=this.halfW=.47,this.ct=null,this.view="menu",this.drag={x:0,y:0,on:!1,man:0,keep:!1},this.hd={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0},this.hV={},this.head(),this.kick=0,this.time=0,this.rate=1,this.waits=[],this.epoch=0,this.seats={},this.cards=Array.from({length:48},()=>new fo),this.held={},this.pile=[],this.sel=new Set,this.lookOn=!1,this.queue=[],this.busy=null,this.fps=60,this.slow=0,this.data={},this.lobbyR={},this.v=null,this.me=null,this.peek=0}async load(t){let e=0,n=A=>t?.(e+=A),s=(A,I)=>Cf("assets/"+A+".webp",I,n),r={repeat:!0},[a,o,l,c,h,u,f,d,g,v,m,p,_,w,b]=await Promise.all([Cr("assets/room.bin",n),Cr("assets/props.bin",n),Cr("assets/gun.bin",n),s("gun",{flip:!0,aniso:8}),s("gunr",{srgb:!1}),s("brick",r),s("plank",r),s("plaster",r),s("paint",r),s("posters"),s("light",{aniso:1}),s("table",{aniso:8}),s("tablelight",{aniso:1}),s("setlight",{aniso:1}),Cr("assets/set.bin",n),document.fonts?.load("700 40px Oswald").catch(()=>0)]);m.channel=1;let P={brick:u,plank:f,wood:f,plaster:d,paint:g,poster:v};this.room=new Ge;for(let A in a){let I=A==="glow"?new We({vertexColors:!0}):new We({map:P[A],vertexColors:!0,lightMap:m,lightMapIntensity:6*Math.PI});A==="glow"?I.color.setScalar(2.6):fx(I,A==="plaster"?.5:.58,.95,1.2);let T=new se(a[A],I);T.matrixAutoUpdate=!1,this.room.add(T)}return this.sc.add(this.room),this.maps=P,this.P=o,this.gunK={...l,map:c,rough:h},this.lights(),w.channel=1,Object.assign(this.P,b),this.things(p,_,w),this.build(),this.data.oryx=await so(await ao("assets/oryx.bin",n)),this.band(),this.resize(),this}async people(t){let e=0,n=s=>t?.(e+=s);await Promise.all(["falcon","camel","hyena","fennec"].map(async s=>{this.data[s]||=await so(await ao("assets/"+s+".bin",n))})),this.warm(),this.frame(.001),this.ready=!0}lights(){let t=this.sc,e=this.spot=new Ka(16760444,1,9,1.06,.35,2),n=document.createElement("canvas").getContext("2d");n.canvas.width=n.canvas.height=256;let s=n.createRadialGradient(128,128,0,128,128,128);for(let[u,f]of ax)s.addColorStop(u,`rgb(${f.map(d=>Math.round(255*Math.pow(d,1/2.2))).join()})`);n.fillStyle=s,n.fillRect(0,0,256,256),this.pool=e.map=fn(n.canvas);let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=4,r.fillStyle="#9c8877",r.fillRect(0,0,4,4),this.even=fn(r.canvas),e.target.position.set(0,.7,0),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.camera.near=1,e.shadow.camera.far=4.6,e.shadow.bias=-6e-4,e.shadow.normalBias=.003,e.shadow.radius=2.4,t.add(e,e.target),this.lamp(!1);let a=this.teal=new Ki(7329476,.42);a.position.set(-3,1.8,-3.2);let o=this.red=new Ki(16734772,.46);o.position.set(3,1.9,-2.6),t.add(a,o,new xr(6967880,13658170,.46));let l=new Ps,c=(u,f,d,g,v,m,p)=>{let _=new se(new ve(m,p),new We({color:new Bt(u).multiplyScalar(f),side:2}));_.position.set(d,g,v),_.lookAt(0,0,0),l.add(_)};l.background=new Bt(1837832),c("#ffb070",9,0,4,0,3,3),c("#48c8c0",3,-4,1.5,-3,2,3),c("#ff3a28",3,4,1.2,-3,2,2),c("#ffa060",1.2,0,1,5,5,2);let h=new Is(this.r);this.sc.environment=h.fromScene(l,.03).texture,this.sc.environmentIntensity=.4,h.dispose()}std(t={}){return new un({vertexColors:!0,map:this.maps.paint,roughness:.72,...t})}things(t,e,n){let s=this.P,r=this.sc,a=(it,zt,D={})=>{let Te=new se(it,zt);return Te.castShadow=D.cast??!0,Te.receiveShadow=D.recv??!0,r.add(Te),Te};this.play=new Ge,r.add(this.play);let o=zf(new vr({vertexColors:!0,map:this.maps.wood,lightMap:n,lightMapIntensity:lx}));o.color.setRGB(.62,2.3,2.9),this.tbl=a(s["table.wood"],o);let l=new Za(.986,72);this.top=a(l,zf(new vr({map:t,color:new Bt(.5,.74,.72),lightMap:e,lightMapIntensity:ox})),{cast:!1}),this.top.rotation.x=-De,this.top.position.y=$t,this.chairs=new Vn(s["chair.wood"],o,4),this.chairs.castShadow=this.chairs.receiveShadow=!0,this.chairs.frustumCulled=!1,r.add(this.chairs);let c=this.blob=new Vn(new ve(.95,.95).rotateX(-De),new We({map:Wn([[0,"#000c"],[.45,"#0008"],[1,"#0000"]]),transparent:!0,depthWrite:!1,fog:!1}),4);c.frustumCulled=!1,r.add(c);let h=new We({map:Wn([[0,"#fff"],[.35,"#fffc"],[.68,"#fff4"],[1,"#fff0"]]),transparent:!0,depthWrite:!1,fog:!1});h.onBeforeCompile=it=>{it.fragmentShader=it.fragmentShader.replace("#include <opaque_fragment>","gl_FragColor=vec4(vec3(.012,.004,.002),texture2D(map,vMapUv).a*vColor.r);")},this.dk=new Bt;let u=this.shade=new Vn(new ve(1,1).rotateX(-De),h,40);u.setColorAt(0,this.dk),u.count=0,u.frustumCulled=!1,u.renderOrder=-1,r.add(u),this.G={gun:this.gunK["gun.metal"],grip:this.gunK["gun.wood"],bottle:wr([s["bottle.metal"],s["bottle.paint"]]),cup:s["cup.paint"],label:s["label.paint"],guitar:wr([s["guitar.wood"],s["guitar.paint"]])},this.M={gun:new un({map:this.gunK.map,roughnessMap:this.gunK.rough,metalness:.82,envMapIntensity:1.7}),grip:new un({map:this.gunK.map,roughnessMap:this.gunK.rough,envMapIntensity:.6}),bottle:this.std({map:null,roughness:.16,metalness:.1,envMapIntensity:1.6}),cup:this.std({roughness:.55}),label:null};let f=fn(Nf());f.wrapS=ai;let d=this.G.label,g=d.attributes.position,v=d.attributes.uv;for(let it=0;it<g.count;it++)v.setXY(it,0,0);this.G.label=new gr(.0327,.0327,.046,22,1,!0),this.G.label.translate(0,.037,0),this.M.label=new un({map:f,roughness:.8});let m=ui/2,p=He/2,_=.006,w=[0,4e-4,.0014,.0032,_];for(let it=1;it<8;it++)w.push(_+(He-2*_)*it/8);w.push(He-_,He-.0032,He-.0014,He-4e-4,He);let b=[],P=[],A=[-1,-.6,0,.6,1];w.forEach((it,zt)=>{let D=Math.max(0,_-Math.min(it,He-it)),Te=m-_+Math.sqrt(_*_-D*D);for(let kt of A)b.push(kt*Te,it-p,0);if(zt)for(let kt=0;kt<4;kt++){let Vt=(zt-1)*5+kt,Pt=zt*5+kt;P.push(Vt,Vt+1,Pt+1,Vt,Pt+1,Pt)}});let I=new de;I.setAttribute("position",new ge(b,3)),I.setAttribute("uv",new ge(new Array(b.length/3*2).fill(0),2)),I.setIndex(P),I.computeVertexNormals();let T=I.clone().rotateY(Math.PI),y=(it,zt)=>{let D=it.attributes.position,Te=it.attributes.uv,kt=new Float32Array(D.count).fill(zt);for(let Vt=0;Vt<D.count;Vt++)Te.setXY(Vt,(zt?-D.getX(Vt):D.getX(Vt))/ui+.5,D.getY(Vt)/He+.5),D.setZ(Vt,zt?-5e-4:5e-4);return it.setAttribute("side",new Qt(kt,1)),it},x=wr([y(I,0),y(T,1)]),C=this.cards.length;this.aF=new li(new Float32Array(C),1),this.aT=new li(new Float32Array(C*4),4),x.setAttribute("aFace",this.aF),x.setAttribute("aTint",this.aT),this.aB=new li(new Float32Array(C),1),x.setAttribute("aBend",this.aB);let k=new un({map:fn(Pf(),{aniso:8}),color:13616828,roughness:.8,envMapIntensity:.3});k.onBeforeCompile=it=>{it.vertexShader=it.vertexShader.replace("#include <common>",`#include <common>
attribute float side,aFace,aBend;attribute vec4 aTint;varying vec4 vT;`).replace("#include <beginnormal_vertex>",`vec3 objectNormal=normalize(vec3(0.,aBend*position.y*${(8/He/He).toFixed(1)},1.))*sign(normal.z);`).replace("#include <begin_vertex>",`vec3 transformed=position;transformed.z+=aBend*(1.-position.y*position.y*${(4/He/He).toFixed(1)});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.994+.003+(side<.5?aFace:4.))/5.,uv.y);vT=aTint;`),it.fragmentShader=it.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
float lu=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,vT.rgb*(lu*.9+.1),vT.a);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(vT.a*.42+.10*(1.-smoothstep(.95,1.5,length(vViewPosition))));`).replace("#include <opaque_fragment>",`float cl=dot(outgoingLight,vec3(.3,.55,.15))/max(.02,dot(diffuseColor.rgb,vec3(.3,.55,.15)));outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(1.16,1.07,.90)*cl,.86);
#include <opaque_fragment>`)},this.cardM=new Vn(x,k,C),this.cardM.castShadow=this.cardM.receiveShadow=!0,this.cardM.frustumCulled=!1,r.add(this.cardM);let L=new Zi(.021,.021,.021),U=L.attributes.uv,Z=[3,4,1,6,2,5];for(let it=0;it<6;it++)for(let zt=0;zt<4;zt++)U.setX(it*4+zt,(Z[it]-1+U.getX(it*4+zt))/6);this.dice=new Vn(L,new un({map:fn(Uf()),roughness:.5}),20),this.dice.castShadow=!0,this.dice.frustumCulled=!1,r.add(this.dice);let G=(it,zt)=>{let D=new se(it,new We({transparent:!0,depthWrite:!1,fog:!1,...zt}));return D.visible=!1,r.add(D),D},nt=Object.assign(document.createElement("canvas"),{width:512,height:512}),V=nt.getContext("2d");V.strokeStyle="#fff",V.lineWidth=7,V.shadowColor="#fff",V.shadowBlur=9,V.beginPath(),V.arc(256,256,232,0,7),V.stroke(),this.ring=G(new ve(.92,.92).rotateX(-De),{map:fn(nt)}),this.ring.position.y=$t+.0022;let Q=new de;Q.setAttribute("position",new ge([-.045,0,.425,.045,0,.425,0,0,.475],3)),Q.setAttribute("uv",new ge([0,0,0,0,0,0],2)),this.arrow=G(Q,{side:2}),this.arrow.position.y=$t+.0024,this.ringC=new Bt(16773336),this.txt=uo(512,256),this.txtM=G(new ve(.76,.38).rotateX(-De),{map:fn(this.txt.c),toneMapped:!1}),this.txtM.position.y=$t+.0026,this.big=uo(768,128),this.bigM=G(new ve(.66,.11),{map:fn(this.big.c),side:2,toneMapped:!1}),this.stainT=dx(),this.under=[0,1,2].map(()=>G(new ve(ui*1.5,He*1.4).rotateX(-De),{map:Wn([[0,"#000d"],[.45,"#0009"],[1,"#0000"]])})),this.shotFx=new lo(r);let ot=Wn([[0,"#ff6a4ac0"],[.25,"#ff3a2460"],[.6,"#ff20101c"],[1,"#ff000000"]]),vt=new We({map:ot,transparent:!0,depthWrite:!1,blending:zn,fog:!1}),qt=[[-1.75,2,-4.1,0,1.5],[1.62,2,-4.1,0,1.5],[3.55,2,-4.1,0,1.3],[-3.92,2,-1.2,1,1.4],[3.92,2,-1,-1,1.4],[3.92,2,1.4,-1,1.4],[-.95,2,3.72,2,1.5],[1.9,2,3.72,2,1.5]].map(([it,zt,D,Te,kt])=>new ve(kt,kt).rotateY(Te===2?Math.PI:Te*De).translate(it,zt,D));qt.push(new ve(2.6,.55).translate(.15,2.33,-4.2)),this.halo=new se(wr(qt),vt),r.add(this.halo);let J=new se(new gr(.24,1.25,1.35,28,1,!0).translate(0,1.4,0),new vn({transparent:!0,depthWrite:!1,side:2,blending:zn,vertexShader:"varying float h;varying vec3 n,e;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float h;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6);gl_FragColor=vec4(vec3(1.,.62,.34)*f*pow(h,1.7)*.115,1.);}"}));r.add(J),this.cone=J;let at=new se(new Ls(.064,20,14).scale(1,1.12,1),new We({color:16768164,toneMapped:!1,fog:!1}));at.position.set(0,2.118,0);let yt=new ka(new fr({map:Wn([[0,"#ffd9a0c0"],[.18,"#ffb06060"],[.55,"#ff804018"],[1,"#ff600000"]]),transparent:!0,depthWrite:!1,blending:zn,fog:!1}));yt.scale.setScalar(.72),yt.position.set(0,2.09,0),this.bulb=new Ge,this.bulb.add(at,yt),r.add(this.bulb);let H=70,Y=new Float32Array(H*3);for(let it=0;it<H;it++){let zt=Math.random()*6.3,D=Math.sqrt(Math.random())*1.1;Y.set([Math.cos(zt)*D,Ee(.9,2),Math.sin(zt)*D],it*3)}let st=new de;st.setAttribute("position",new Qt(Y,3)),this.dust=new Xa(st,new mr({map:Wn([[0,"#fff"],[1,"#fff0"]],32,32),color:16763024,size:.011,transparent:!0,opacity:.32,depthWrite:!1,blending:zn})),r.add(this.dust);let pt=new ve(14,14).rotateX(-De),At=pt.attributes.uv;for(let it=0;it<At.count;it++)At.setXY(it,At.getX(it)*9,At.getY(it)*9);this.floor=new se(pt,new un({map:this.maps.plank,color:12608586,roughness:.7,envMapIntensity:.2})),this.floor.position.y=-20,this.floor.receiveShadow=!0,r.add(this.floor)}build(){this.menuCards()}band(){let t=io({map:this.data.oryx.map,normalMap:this.data.oryx.nrm,roughness:.85,color:10128e3,envMapIntensity:.3}),e=this.oryx=new Gn(this.data.oryx,{mat:t});e.mesh.castShadow=!1,e.root.position.set(-1.42,0,-2.95),e.root.rotation.y=.42,this.sc.add(e.root),e.v.y=-.27,e.v.lean=.16,e.v.pitch=.42,e.v.yaw=.3;let n=new se(this.G.guitar,this.std({map:this.maps.wood,roughness:.45,color:11575440}));e.root.add(n),n.position.set(-.06,.93,.235),n.rotation.set(-.12,-.12,.32),this.gtr=n,e.move("L",()=>Ii(E(.42+Math.sin(this.time*.7)*.03,1.045,.25),E(-.35,.75,.45),E(-.55,.3,-.6),[1,1.05,1.1,.4]),0),e.move("R",()=>{let s=Math.sin(this.time*6.2)*(.5+.5*Math.sin(this.time*.8));return Ii(E(-.235,.965+s*.028,.315),E(.85,-.45+s*.16,.1),E(.3,.8,.3),[.8,.9,1,.6])},0)}mesh(t,e=!0){let n=new se(this.G[t],this.M[t]);if(n.castShadow=e,n.receiveShadow=!0,t==="bottle"&&n.add(new se(this.G.label,this.M.label)),t==="gun"){let s=new se(this.G.grip,this.M.grip);s.castShadow=e,s.receiveShadow=!0,n.add(s)}return n}menuCards(){if(this.free(),[[-.16,.22,.3,"Q"],[-.09,.235,.1,"K"],[-.02,.24,-.08,"A"],[.05,.235,-.26,"J"],[.12,.22,-.42,"K"],[.34,-.28,1.1,"back"],[.37,-.25,1.25,"back"],[-.4,-.3,2.2,"back"],[-.38,-.27,2.5,"A"]].forEach(([e,n,s,r],a)=>{let o=this.cards[a];o.face=Bs[r],o.set(E(e,$t+.002+a*.0012,n),sn(s,r!=="back"))}),!this.menuG){let e=this.menuG=new Ge,n=(s,r,a,o)=>{let l=this.mesh(s);l.position.set(r,$t+(s==="gun"?.025:0),a),s==="gun"&&l.quaternion.copy(Ft(0,o).multiply(Ft(0,0,De))),e.add(l)};n("gun",.28,.12,.8),n("cup",-.52,.1,0),n("cup",.1,-.55,0),n("bottle",-.44,-.02,.4),n("bottle",.5,-.18,0),this.sc.add(e)}}free(){for(let t of this.cards)t.vis=!1,t.goal=t.w=null,t.tint=[0,0,0,0],t.b=0,t.face=4,t.s=1;this.held={},this.pile=[],this.sel.clear(),this.used=0}take(){let t=this.cards.find(e=>!e.vis);return t&&(t.vis=!0,t.face=4,t.tint=[0,0,0,0],t.s=1),t||new fo}w(t){return new Promise((e,n)=>this.waits.push({t:this.time+t,ok:e,no:n}))}cut(){this.epoch++,this.cur=null,this.rate=1,this.ff=-1;let t=this.waits;this.waits=[];for(let e of t)e.no(Of)}get SEAT(){return this.port?1.27:1.44}kind(t){let e=t?.ch||"falcon",n=e+"-suit";return t?.fit&&this.data[n]?n:e}wear(t){let e=[...new Set([...t.seats,...t.wait].filter(n=>n.fit&&n.ch).map(n=>n.ch+"-suit"))].filter(n=>!this.data[n]&&!(this.torn?.[n]>Date.now()-15e3));return e.length?(this.sew||={},Promise.all(e.map(n=>this.sew[n]||=ao("assets/"+n+".bin").then(so).then(s=>{this.data[n]=s,this.warm([n])}).catch(s=>{console.warn(s),(this.torn||={})[n]=Date.now()}).finally(()=>{delete this.sew[n]})))):null}names(t){this.info={};for(let e of[...t.seats,...t.wait])this.info[e.id]=e}layout(){let t=this.ids||[],e=t.length,n=this.port,s=t.indexOf(this.me),r=s<0?e+(e<4?1:0):e,a=n?103:98,o={2:[180],3:[-a,a],4:[-a,180,a]},l=this.SEAT,c=this.view==="menu"?1:n?1.06:1.2;this.ring.scale.setScalar(n?1.12:1.2),this.arrow.scale.setScalar(n?1.12:1.2),this.tbl.scale.set(c,1,c),this.top.scale.set(c,c,1);let h={};t.forEach((g,v)=>{let m=s<0?e<4?v+1:v:(v-s+e)%e;h[g]=m===0?0:o[Math.max(2,r)][m-1]*Math.PI/180});let u=new Lt,f=new Lt().makeScale(0,0,0),d=0;for(let g of t){let v=this.seats[g];if(!v)continue;v.a=h[g],v.g.position.set(Math.sin(v.a)*l,0,Math.cos(v.a)*l),v.g.rotation.y=v.a+Math.PI,v.g.updateMatrixWorld(!0);let m=g===this.me&&this.view!=="win"&&this.view!=="spec";u.compose(v.g.localToWorld(E(0,0,-0)),Ft(0,v.a),E(1,1,1)),this.chairs.setMatrixAt(d,m?f:u),this.blob.setMatrixAt(d,m?f:u.clone().setPosition(v.g.position.x,.012,v.g.position.z)),d++}if(this.view==="menu")for(let[g,v]of[[.5,1.32],[2.3,1.25],[3.9,1.3],[5.35,1.5]])u.compose(E(Math.sin(g)*v,0,Math.cos(g)*v),Ft(0,g+(g>5?.5:0)),E(1,1,1)),this.chairs.setMatrixAt(d,u),this.blob.setMatrixAt(d,u.clone().setPosition(Math.sin(g)*v,.012,Math.cos(g)*v)),d++;else if(e<4)for(let g of e===2?[-1,1]:[2]){let v=g*De,m=l+.06;u.compose(E(Math.sin(v)*m,0,Math.cos(v)*m),Ft(0,v+(g===2?0:g*.12)),E(1,1,1)),this.chairs.setMatrixAt(d,u),this.blob.setMatrixAt(d,u.clone().setPosition(Math.sin(v)*m,.012,Math.cos(v)*m)),d++}for(;d<4;d++)this.chairs.setMatrixAt(d,f),this.blob.setMatrixAt(d,f);this.chairs.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0}at(t,e,n,s,r=E()){return this.seats[t].g.localToWorld(r.set(e,n,s))}clearSeats(){for(let t of Object.values(this.seats)){t.rig.mesh.skeleton.dispose(),t.fp?.mesh.skeleton.dispose(),t.strip?.m.material.map.dispose(),this.sc.remove(t.g,t.stain),t.strip&&this.sc.remove(t.strip.m);for(let e of t.own)this.sc.remove(e)}this.seats={},this.ids=[],this.shotFx?.clear()}mat(t){let e=this.data[t];if(e.mat)return e.mat;let n=e.mat=io({map:e.map,normalMap:e.nrm,roughness:.8,envMapIntensity:.45}),s=n.onBeforeCompile;return n.onBeforeCompile=r=>{s(r),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float rm=1.-saturate(dot(normal,normalize(vViewPosition)));rm*=rm*rm;outgoingLight+=rm*(diffuseColor.rgb+.03)*mix(vec3(.30,.95,.90),vec3(1.5,.55,.32),smoothstep(-.5,.4,normal.x))*(.5+.5*normal.y)*.9;
#include <opaque_fragment>`)},n}game(t,e,n){this.names(e),this.me=t.players.some(s=>s.id===n)?n:null,this.clearSeats(),this.free(),this.menuG&&(this.menuG.visible=!1),this.mode=t.mode,this.ids=ux(t),this.v=t,this.won=null;for(let s of t.players){let r=new Ge,a=this.kind(this.info[s.id]),o=this.seats[s.id]={id:s.id,g:r,own:[],alive:s.alive,bottles:[]};this.sc.add(r),o.rig=new Gn(this.data[a],{mat:this.mat(a)}),r.add(o.rig.root),s.id===this.me&&(o.fp=new Gn(this.data[a],{arms:!0,mat:this.mat(a)}),r.add(o.fp.root),o.rig.root.visible=!1);let l=c=>(o.own.push(c),this.sc.add(c),c);if(t.mode==="deck")o.gun=l(this.mesh("gun"));else{o.cup=l(this.mesh("cup")),o.cup.userData.k={x:0,y:0,z:0,r:0};for(let u=0;u<s.bottles;u++)o.bottles.push(l(this.mesh("bottle")));let c=uo(640,136),h=new se(new ve(.47,.1),new We({map:fn(c.c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));h.visible=!1,this.sc.add(h),o.strip={b:c,m:h}}}this.setView("play",0),this.head({}),Object.assign(this.hd,{yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0}),this.hV={},this.layout();for(let s of Object.values(this.seats))this.idle(s,0),this.rest(s),s.alive||(this.slump(s,0),s.gun&&this.stain(s))}near(t){return t.fp&&!this.port&&!this.third(t)?.1:0}R(t){return t.fp&&!this.third(t)?t.fp:t.rig}third(t){return!t.fp||this.view==="spec"||this.view==="win"}both(t,e){e(t.rig),t.fp&&e(t.fp)}gunAt(t,e=0){let n=Ft(0,Math.PI-(t.fp?.5:.45)).multiply(Ft(-.34*e)).multiply(Ft(0,0,De-.85*e));return{p:E(t.fp?-.33:-.34,this.gunFloor(n),t.fp?.56:.43),q:n}}gunFloor(t){let e=E();if(!this.gunPts){this.gunPts=[];for(let s of["gun","grip"]){let r=this.G[s].attributes.position;for(let a=0;a<r.count;a+=5)this.gunPts.push(E().fromBufferAttribute(r,a))}}let n=9;for(let s of this.gunPts)n=Math.min(n,e.copy(s).applyQuaternion(t).y);return $t+.001-n}grip(t,e,n=0,s=0){let r=t.q.clone().multiply(jc.clone().invert()),a=E(1,0,0).applyQuaternion(r),o=t.p.clone().sub(E(Nr[0],Nr[1],-Nr[2]).applyQuaternion(r));return o.y+=n,Ii(o.addScaledVector(a,-s),a,E(0,1,0).applyQuaternion(r),e)}gunSet(t,e,n){t.gun.position.copy(e),t.g.localToWorld(t.gun.position),t.gun.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(n)}gunRest(t){let e=this.gunAt(t);this.gunSet(t,e.p,e.q)}gunNow(t){this.sc.attach(t.gun);let e=new Nt().setFromRotationMatrix(t.g.matrixWorld).invert();return{p:t.g.worldToLocal(t.gun.position.clone()),q:e.multiply(t.gun.quaternion)}}gunTake(t,e,n){t.gunHeld=!0,e.B.handR.attach(t.gun);let s=t.gun,r=s.position.clone(),a=s.quaternion.clone(),o=e.spot("R",...Nr),l=e.S.R.sock.clone().multiply(jc),c=this.time,h=e.B.handR;this.eases.push(()=>{if(s.parent!==h)return!1;let u=xn.io(Dt((this.time-c)/n,0,1));return s.position.lerpVectors(r,o,u),s.quaternion.slerpQuaternions(a,l,u),u<1})}tipped(t,e,n){return()=>this.grip(this.gunAt(t,e.k),n)}gunPut(t,e){let n=this.gunNow(t),s=this.gunAt(t),r=this.time;this.eases.push(()=>{let a=Dt((this.time-r)/e,0,1),o=xn.in(a),l=n.q.clone().slerp(s.q,o),c=n.p.clone().lerp(s.p,o);return c.y=Math.max(c.y,this.gunFloor(l)),this.gunSet(t,c,l),a<1?!0:(t.gunHeld=!1,this.gunRest(t),!1)})}gunFall(t){let e=this.gunNow(t),n=this.gunAt(t),s=this.time,r=Math.sqrt(2*Math.max(.02,e.p.y-n.p.y)/9.8),a=r+.3,o=0;this.eases.push(()=>{let l=this.time-s,c=Dt(l/a,0,1),h=Dt(l/r,0,1),u=e.q.clone().slerp(n.q,h*.86+.14*xn.out(Dt((l-r)/.3,0,1))),f=e.p.clone().lerp(n.p,1-(1-c)**1.6),d=l-r;return f.y=Math.max(this.gunFloor(u),d<0?e.p.y-4.9*l*l:this.gunFloor(u)+Math.max(0,d<.18?.75*d-4.9*d*d*.85:0)),d>=0&&!o&&(o=1,this.snd.play("cup")),this.gunSet(t,f,u),c<1?!0:(t.gunHeld=!1,this.gunRest(t),!1)})}rest(t){t.gun&&!t.gunHeld&&(this.sc.add(t.gun),this.gunRest(t)),t.cup&&this.cup(t),t.bottles.forEach((e,n)=>{e!==t.sip&&(e.position.copy(this.at(t.id,-.37-(n?.085:0),$t,(t.fp?.5:.4)+(n?.055:0))),e.quaternion.copy(Ft(0,t.a+2.9+n)))})}cup(t){let e=t.cup.userData.k;t.cup.position.copy(this.at(t.id,e.x,$t+e.y,.43+this.near(t)+e.z)),t.cup.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(Ft(e.t||0)).multiply(Ft(0,0,e.r))}pose(t,e,n,s,r,a){let o=e==="L"?E().crossVectors(r,s):E().crossVectors(s,r);return Ii(n,s,o,a)}idle(t,e=.45,n=!1){let s=(d,...g)=>this.pose(t,d,...g),r=E(0,-1,0);if(!t.alive)return;let a=this.mode==="deck",o=a&&this.held[t.id]?.length,l=th[this.info[t.id]?.ch]||th.falcon,[c,h,u,f]=l.b;if(t.rig.elbow=l.e||null,t.rig.to({lean:c,side:h,twist:u,roll:f,jaw:0,lid:0,ear:0},e),t.rig.move("R",s("R",E(...l.R[0]),E(...l.R[1]),E(...l.R[2]),l.R[3]),e,{arc:.02}),a?this.leftHand(t,e):t.rig.on!=="cup"&&t.rig.move("L",this.cupHand(t),e,{arc:.02}),t.rig.on=a?null:"cup",t.fp){let d=t.fp;d.elbow=null;let g=this.near(t);d.move("R",s("R",E(-.17,.848,.33+g*1.35),E(.38,-.08,1),r,"rest"),e,{arc:.02}),!n&&(a||d.on!=="cup")&&d.move("L",a?o?()=>this.fanHand(t):s("L",E(.2,.845,.32+g),E(-.35,-.08,1),r,"flat"):this.cupHand(t),e,{arc:a&&o&&this.raise?0:.02}),d.on=a?null:"cup"}}cupHand(t){let e=t.fp?.012:0,n=E(.055,.118+e,-.095),s=E(-.42,-.42,.8),r=E(-.2,-1,-.45);return()=>{let a=t.cup.userData.k,o=Ft(a.t||0).multiply(Ft(0,0,a.r)),l=Math.abs(a.r)>1.6,c=n.clone().applyQuaternion(o).add(E(a.x,$t+a.y,.43+this.near(t)+a.z));return this.pose(t,"L",c,s.clone().applyQuaternion(o),r.clone().applyQuaternion(o),l?"claw":Math.abs(a.r)>.3?"tilt":"cup")}}lidHand(t){return()=>{let e=t.cup.userData.k,n=Ft(e.t||0).multiply(Ft(0,0,e.r)),s=E(0,1,0).applyQuaternion(n),r=E(.55,.3,.62);r.addScaledVector(s,-r.dot(s)).normalize();let a=E(0,-.012,0).applyQuaternion(n).add(E(e.x,$t+e.y,.43+this.near(t)+e.z)).addScaledVector(r,-.085).addScaledVector(s,-.02);return this.pose(t,"R",a,r,s,"lid")}}fan(t,e,n){let s=this.base,r=this.port;if(n){let l=r?.46:.45,c=Dt(this.halfW*2*l*.86/(ui*3.1),.8,r?1.06:1.18),h=(t-(e-1)/2)*-.285-.1,u=.112*c,f=this.sel.has(t)?.028:0,d=(u+f)*Math.cos(h)-u,g=E((u+f)*-Math.sin(h)+(r?-.004:-.05)+(this.fanX||0),d*Math.cos(.16)-this.halfH*l*.3,-l-d*Math.sin(.16)+t*.0016),v=s.q.clone().multiply(Ft(-.16)).multiply(Ft(0,0,h));return{p:g.applyQuaternion(s.q).add(s.p),q:v,s:c}}let a=this.seats[this.me],o=(t-(e-1)/2)*.2;return{p:this.at(this.me,.13-o*.13,$t+.004+t*.0011,.4+this.near(a)+.02*Math.cos(o*3)),q:Ft(0,a.a).multiply(sn(-.12+o)),s:1}}palm(){if(this.pm)return this.pm;let t=hx,e=Math.cos(t.tilt),n=Math.sin(t.tilt),s=Math.cos(t.turn),r=Math.sin(t.turn),a=[s*e,r,s*n],o=[-n,0,e];return this.pm={x:[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],y:a,z:o,o:t.at}}fanHand(t){let e=this.base,n=this.raise>.5,s=E(0,-1,0);if(!n)return this.pose(t,"L",E(.185,.85,.28+this.near(t)),E(-.33,-.05,1),s,"flat");let r=this.port,a=r?.46:.45,o=Dt(this.halfW*2*a*.86/(ui*3.1),.8,r?1.06:1.18),l=this.palm(),c=-He/2*o,h=-.1,u=e.q.clone().multiply(Ft(-.16)).multiply(Ft(0,0,h)),f=E(1,0,0).applyQuaternion(u),d=E(0,1,0).applyQuaternion(u),g=E(0,0,1).applyQuaternion(u),v=.112*o,m=v*Math.cos(h)-v,p=E(v*-Math.sin(h)+(r?-.004:-.05)+(this.fanX||0),m*Math.cos(.16)-this.halfH*a*.3,-a-m*Math.sin(.16)).applyQuaternion(e.q).add(e.p).addScaledVector(d,c),_=T=>E(0,0,0).addScaledVector(f,l.x[T]).addScaledVector(d,l.y[T]).addScaledVector(g,l.z[T]),w=_(0),b=_(1),P=_(2),A=p.addScaledVector(w,-l.o[0]).addScaledVector(b,-l.o[1]).addScaledVector(P,-l.o[2]),I=t.g.quaternion.clone().invert();return this.pose(t,"L",t.g.worldToLocal(A),w.applyQuaternion(I),P.applyQuaternion(I),"mine")}cardsUp(t,e=.45){if(this.mode==="deck")for(let n of Object.values(this.seats)){let s=n.id===t;!n.alive||!this.third(n)||!!n.up===s||(n.up=s,this.held[n.id]?.length&&(s?this.own(n.id,e,.02):this.layOther(n,e),this.leftHand(n,e),this.snd.card(s?"fan":"lay",{at:e*(s?.7:.92),pan:this.pan(n),gain:s?.4:.5})))}}pan(t){return!t||t.id===this.me?0:Math.sin(t.a)*.7}layOther(t,e){let n=this.held[t.id],s=n.length,r=this.time,a=t.rig.B.handL,o=new Nt,l=a.matrixWorld.clone().invert(),c=o.setFromRotationMatrix(a.matrixWorld).clone().invert();n.forEach((h,u)=>{let f=h.p.clone().applyMatrix4(l),d=c.clone().multiply(h.q),g=h.s;h.to(()=>{let v=Dt((this.time-r)/Math.max(e,.01),0,1),m=Dt((v-.35)/.65,0,1),p=m*m*(3-2*m),_=this.hold(t,Math.max(0,this.held[t.id]?.indexOf(h)??u),this.held[t.id]?.length||s);if(p>=1)return _;let w=f.clone().applyMatrix4(a.matrixWorld).lerp(_.p,p);return w.y=Math.max(w.y,$t+.004+u*.0011),{p:w,q:o.setFromRotationMatrix(a.matrixWorld).clone().multiply(d).slerp(_.q,p),s:Un(g,1,p)}},.01)})}leftHand(t,e){let n=t.up&&this.held[t.id]?.length,s=(...r)=>this.pose(t,"L",...r);t.rig.move("L",n?s(E(.15,.945,.27),E(.12,.92,.2),E(-.09,.22,-1),"fan"):s(E(.19,.848,.31),E(-.3,-.06,1),E(0,-1,0),"flat"),e,{arc:.02})}hold(t,e,n){if(!t.up){let v=(e-(n-1)/2)*.2;return{p:this.at(t.id,.13-v*.13,$t+.004+e*.0011,.42+.02*Math.cos(v*3)),q:Ft(0,t.a).multiply(sn(-.12+v)),s:1}}let s=t.rig.B.handL,r=t.rig.S.L,a=(e-(n-1)/2)*-.26,o=this.palm(),l=new Nt().setFromRotationMatrix(s.matrixWorld),c=v=>E(0,0,0).addScaledVector(r.hd,v[0]).addScaledVector(r.hs,v[1]).addScaledVector(r.hn,v[2]).applyQuaternion(l),h=new Nt().setFromRotationMatrix(new Lt().makeBasis(c(o.x),c(o.y),c(o.z))),u=t.rig.spot("L",...o.o).applyMatrix4(s.matrixWorld),f=1.04,d=.105*f,g=d-He/2*f;return{p:u.add(E(-Math.sin(a)*d,Math.cos(a)*d-g,e*.0012).applyQuaternion(h)),q:h.multiply(Ft(0,0,a)),s:f}}own(t,e=.35,n=.04){let s=this.held[t]||[],r=this.seats[t];s.forEach((a,o)=>{t===this.me&&!this.third(r)?a.to(()=>this.fan(this.held[t].indexOf(a),this.held[t].length,this.raise>.5),e,{arc:.02,delay:o*n}):a.to(()=>this.hold(r,this.held[t].indexOf(a),this.held[t].length),e,{arc:.03,delay:o*n})})}lift(t){if(t=t?1:0,this.raise===t||!this.me)return;t&&this.letGo(),this.raise=t;let e=this.seats[this.me];this.mode==="deck"?this.held[this.me]?.length&&(this.own(this.me,.32,.025),this.busyHand||e.fp.move("L",()=>this.fanHand(e),.3),this.snd.card(t?"fan":"lay",{at:t?.2:.28,gain:t?.75:.8})):this.peekDice(t)}async peekDice(t){let e=this.seats[this.me],n=e?.cup?.userData.k;!n||!e.alive||(this.ease(n,t?{x:.12,y:.036,z:-0,r:-1.05}:{x:0,y:0,z:0,r:0},t?.34:.24),this.snd.play(t?"slide":"cup"),this.showDice(e,this.v.hand,t))}ease(t,e,n,s="io"){let r={};for(let o in e)r[o]=t[o];let a=this.time;(this.eases||=[]).push(()=>{let o=Dt((this.time-a)/n,0,1),l=xn[s](o);for(let c in e)t[c]=Un(r[c],e[c],l);return o<1})}showDice(t,e,n,s){let r=t.strip;r.m.visible=!!n,n&&(r.b.set([{dice:e,x:68,y:68,gap:126,s:112,hot:s}]),r.m.material.map.needsUpdate=!0,r.t0=this.time)}setDice(t,e){this.dv||={},this.dv[t]=e}lamp(t){let e=this.spot;e.map=t?this.even:this.pool,e.position.set(t?.4:-.64,t?-16.6:2.76,t?1.5:-.5),e.target.position.set(t?0:.06,t?-19.6:.7,t?0:.2),e.shadow.camera.far=t?6:4.6,e.intensity=t?130:122}shot(t){let e=this.port,n=this.asp,s=this.SEAT,r=Dt(Math.atan(.6/n)*360/Math.PI,78,99);if(t==="menu")return e?{p:E(1.25,2.35,2.95),l:E(0,.98,0),f:50,r:0}:{p:E(1,2,2.5),l:E(-.42,.78,0),f:46,r:0};if(t==="lobby"&&e&&this.foot){let a=innerHeight,o=78,l=this.foot-40,c=Math.tan(20*Math.PI/180),h=Dt(2.2*a/(Math.max(90,l-o)*2*c),6.4,8.2),u=-18.6+h*Math.tan(Math.atan(-1.43/h)-Math.atan((1-2*l/a)*c));return this.sc.fog.near=h-2.4,this.sc.fog.far=h+4.1,{p:E(0,-18.6,h),l:E(0,u,0),f:40,r:0}}if(t==="lobby")return e?{p:E(0,-18.6,6.4),l:E(0,-19.86,0),f:40,r:0}:((a,o)=>({p:E(a,-18.75,o),l:E(a,-19.1,0),f:34,r:0}))(...(this.lob?.seats.length||1)>2?[1.28,5.5]:[.95,4.9]);if(t==="win"){let a=this.seats[this.won];if(a)return e?{p:this.at(a.id,-.05,1.38,1.65),l:this.at(a.id,-.03,.92,0),f:50,r:0}:{p:this.at(a.id,.05,1.36,1.35),l:this.at(a.id,-.38,1.12,0),f:44,r:0}}return t==="spec"?e?{p:E(0,2.2,2.75),l:E(0,.82,-.25),f:68,r:0}:{p:E(0,2,2.45),l:E(0,.78,-.2),f:54,r:0}:t==="up"?e?{p:E(0,1.55,s+.3),l:E(0,.88,s-1.33),f:r,r:0}:{p:E(0,1.46,s+.08),l:E(0,.93,s-1.38),f:63,r:0}:e?{p:E(0,1.53,s+.38),l:E(0,.93,s-1.33),f:r,r:0}:{p:E(0,1.42,s+.18),l:E(0,1,s-1.38),f:63,r:0}}head(t={},e=7){this.hT={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,...t},this.hW=e}yawTo(t,e=1){let n=this.seats[t];if(!n||t===this.me)return 0;let s=Math.sin(n.a)*this.SEAT,r=Math.cos(n.a)*this.SEAT;return-Math.atan2(s,this.cq.p.z-r)*e*(this.port?.62:.24)}face(t,e={},n){this.head({yaw:this.yawTo(t),...e},n)}spring(t,e,n,s){let r=this.hV;for(let a in e){let o=-n*n*(t[a]-e[a])-2*n*.86*(r[a]||0);r[a]=(r[a]||0)+o*s,t[a]+=r[a]*s}}cv(t,e,n){let s=this.base,r=Math.min(this.halfW,.62),a=E(t*r*n,e*this.halfH*n,-n).applyQuaternion(s.q).add(s.p);return this.seats[this.me].g.worldToLocal(a)}cl(t,e,n){return this.seats[this.me].g.worldToLocal(E(t,e,n).applyQuaternion(this.base.q).add(this.base.p))}cd(t,e,n){let s=this.seats[this.me].g.quaternion.clone().invert();return E(t,e,n).normalize().applyQuaternion(this.base.q).applyQuaternion(s)}setView(t,e=1.1){this.view=t,this.letGo(),this.calm=5;let n=this.shot(t),s=this.cq;this.ct=e?{a:{p:s.p.clone(),l:s.l.clone(),f:s.f,r:s.r},b:n,t:0,dur:e}:null,e||(s.p.copy(n.p),s.l.copy(n.l),s.f=n.f,s.r=n.r);let r=t==="lobby";this.room.visible=this.halo.visible=this.bulb.visible=this.cone.visible=this.dust.visible=this.tbl.visible=this.top.visible=this.chairs.visible=this.blob.visible=!r,this.oryx&&(this.oryx.root.visible=!r),this.floor.visible=r,this.menuG&&(this.menuG.visible=t==="menu"),this.sc.fog.near=r?4:4.2,this.sc.fog.far=r?10.5:11,this.sc.fog.color.set(r?328195:853254),this.sc.background.set(r?328195:722694),this.lamp(r);for(let a of Object.values(this.seats))if(a.fp){let o=this.third(a);a.fp.root.visible=!o,a.rig.root.visible=o}this.ids&&this.layout()}resize(t=innerWidth,e=innerHeight){this.asp=t/e;let n=this.port;if(this.port=this.asp<.95,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=this.asp,this.view){let s=this.shot(this.view);this.cq.p.copy(s.p),this.cq.l.copy(s.l),this.cq.f=s.f,this.ct=null}if(n!==this.port&&this.ids?.length){this.layout();for(let s of Object.values(this.seats))this.rest(s)}this.view==="lobby"&&this.stand()}lobby(t){if(this.names(t),this.view!=="lobby"&&(this.cut(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("lobby",0)),this.lob=t,!this.ct){let n=this.shot("lobby");this.cq.p.copy(n.p),this.cq.l.copy(n.l)}let e={};t.seats.forEach((n,s)=>{e[n.id+this.kind(n)]=[n,s]});for(let n in this.lobbyR)e[n]||(this.sc.remove(this.lobbyR[n].root),delete this.lobbyR[n]);for(let n in e)if(!this.lobbyR[n]){let[s]=e[n],r=this.lobbyR[n]=new Gn(this.data[this.kind(s)],{mat:this.mat(this.kind(s))});Object.assign(r.v,{y:0,legs:0,lean:0,pitch:.02}),r.id=s.id,this.sc.add(r.root);let a={falcon:1,fennec:1}[s.ch];r.elbow=[1.2,-.35,-.5],r.move("L",a?this.pose(null,"L",E(.215,1,.035),E(-.8,-.45,.5),E(-.45,-.1,-.6),"rest"):this.pose(null,"L",E(.29,.905,.05),E(.05,-1,.16),E(-1,0,.1),"rest"),0),r.move("R",s.ch==="camel"?this.pose(null,"R",E(-.21,1.02,.04),E(.8,-.4,.5),E(.45,-.1,-.6),"rest"):this.pose(null,"R",E(-.29,.9,.05),E(-.05,-1,.16),E(1,0,.1),s.ch==="hyena"?"fist":"rest"),0),r.pop=this.time}this.stand()}room4(t){if(Math.abs((this.foot||0)-t)<2||(this.foot=t,this.view!=="lobby"))return;let e=this.shot("lobby");this.cq.p.copy(e.p),this.cq.l.copy(e.l),this.cq.f=e.f,this.ct=null}stand(){let t=this.lob;if(!t)return;let e=t.seats.length,n=this.port?e>3?.53:.66:.8;t.seats.forEach((s,r)=>{let a=this.lobbyR[s.id+this.kind(s)];if(!a)return;let o=r-(e-1)/2;a.root.position.set(o*n,-20,this.port&&e>2?r%2?-.55:0:-Math.abs(o)*.25),a.root.rotation.y=-o*.16})}leaveLobby(){for(let t in this.lobbyR)this.sc.remove(this.lobbyR[t].root);this.lobbyR={},this.lob=null}menu(){this.cut(),this.leaveLobby(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("menu",0),this.menuCards(),this.menuG.visible=!0,this.layout()}portrait(t,e=132){let n=new Gn(this.data[t],{mat:this.mat(t)}),s=new En(e,e,{colorSpace:Ue,samples:4}),r=new ze(t==="fennec"?26:21,1,.1,5),a=new Ps;a.add(n.root,new xr(16767416,8007712,2.2));let o=new Ki(16763024,3.4),l=new Ki(6280908,2);o.position.set(1,1.5,2),l.position.set(-2,.6,-1),a.add(o,l),Object.assign(n.v,{y:0,legs:0,yaw:.38,pitch:0}),n.update(.01);let c={falcon:1.7,camel:1.77,hyena:1.73,fennec:1.79}[t];r.position.set(0,c,1.35),r.lookAt(0,c,0);let h=this.r,u=h.getClearAlpha();h.setRenderTarget(s),h.setClearColor(0,0),h.clear(),h.render(a,r);let f=new Uint8Array(e*e*4);h.readRenderTargetPixels(s,0,0,e,e,f),h.setRenderTarget(null),h.setClearColor(0,u),s.dispose();let d=Object.assign(document.createElement("canvas"),{width:e,height:e}),g=d.getContext("2d"),v=g.createImageData(e,e);for(let m=0;m<e;m++)v.data.set(f.subarray((e-1-m)*e*4,(e-m)*e*4),m*e*4);for(let m=0;m<v.data.length;m+=4)for(let p=0;p<3;p++)v.data[m+p]=255*Math.min(1,(v.data[m+p]/255)**(1/2.2)*1.05);return g.putImageData(v,0,0),d.toDataURL("image/png")}setRing(t){this.ring.visible=this.arrow.visible=t}turn(t){let e=t&&t===this.me;if(e&&this.letGo(),this.cardsUp(t),this.ringT=e?3538773:16771528,t){this.setRing(!0);let n=this.seats[t].a,s=this.arrow.rotation.y;n=s+Math.atan2(Math.sin(n-s),Math.cos(n-s)),this.ease(this.arrow.rotation,{y:n},.45)}this.now=t;for(let n of Object.values(this.seats))n.alive&&t&&this.gaze(n,t);this.mode==="dice"&&this.say(t?[{t:e?"YOUR":(this.nm(t)+"'S").toUpperCase(),y:88,s:62,slant:1},{t:"TURN",y:164,s:88,slant:1}]:null)}nm(t){return this.info[t]?.name||""}say(t){this.txtM.visible=!!t,t&&(this.txt.set(t),this.txtM.material.map.needsUpdate=!0)}gaze(t,e,n=1.3){let s=this.seats[e];if(!s||s===t){t.rig.look=this.mode==="deck"?[.12,.42]:[0,.4];return}let r=this.at(e,0,n,0);t.g.worldToLocal(r),t.rig.look=[Math.atan2(r.x,r.z),-Math.atan2(r.y-1.33,Math.hypot(r.x,r.z))+.04]}async run(t,e,n){let s=this.epoch;this.names(n);for(let r=0;r<t.length;r++){let a=t[r],o=this.time;this.cur={i:r,e:a,t0:o,end:o+Dr(a,e.mode)};try{await this["on_"+a.e]?.(a,e,t)}catch(c){if(c===Of)return!1;console.error(c)}if(s!==this.epoch)return!1;let l=Dr(a,e.mode)-(this.time-o);if(l>.01)try{await this.w(l)}catch{return!1}this.ff===r&&(this.rate=1,this.ff=-1)}return this.cur=null,this.rate=1,s!==this.epoch?!1:(this.settle(e),!0)}skip(t){this.cur?.i===t&&(this.ff=t,this.rate=9)}settle(t){this.v=t;for(let e of t.players){let n=this.seats[e.id];if(n){if(t.mode==="deck"){let s=this.held[e.id]||=[];for(;s.length>e.count;)s.pop().vis=!1;for(;s.length<e.count;){let r=this.take();s.push(r)}e.id===this.me&&s.forEach((r,a)=>r.face=Bs[t.hand[a]]),s.some(r=>!r.goal)&&this.own(e.id,.01,0)}else for(;n.bottles.length>e.bottles;)this.sc.remove(n.bottles.pop());!e.alive&&n.alive&&(this.slump(n,0),n.gun&&this.stain(n))}}t.phase==="turn"&&(this.turn(t.turn),this.lift(this.lookOn||t.turn===this.me))}snap(t,e,n){if(this.cut(),this.leaveLobby(),this.eases=[],this.rate=1,this.cur=null,this.raise=0,this.fanX=0,this.clipOn=!1,this.game(t,e,n),this.busyHand=!1,this.me&&!t.players.find(s=>s.id===this.me).alive&&this.setView("spec",0),this.me||this.setView("spec",0),t.mode==="deck"){if(t.last)for(let s=0;s<t.last.n;s++)this.toPile(this.take(),s,0)}else this.dv=this.me?{[this.me]:t.hand}:{};this.settle(t);for(let s of Object.values(this.seats))this.idle(s,0);t.phase==="turn"&&this.turn(t.turn)}toPile(t,e,n=.4,s=0){this.pile.push(t);let r=Ee(-.5,.5);t.to({p:E(Ee(-.02,.02)+e*.012,$t+.002+this.pile.length*.0011,Ee(-.02,.02)),q:sn(r),s:1},n,{arc:.06,delay:s,spin:1.5,ease:"out"})}async on_deal(t,e){this.v=e,this.sel.clear(),this.say(null),this.turn(null),this.setRing(!1),this.ui.table(null),this.raise=0,this.lookOn=!1;for(let h of Object.values(this.seats))h.strip&&(h.strip.m.visible=!1),h.alive&&(h.rig.look=[0,.35]);if(e.mode==="dice")return this.shake(t,e);for(let h of e.players)this.held[h.id]=[];for(let h of Object.values(this.seats))this.idle(h);let n=this.cards.slice(0,20);for(let h of this.cards)h.tint=[0,0,0,0];let s=h=>({p:E(0,$t+.002+h*.0011,0),q:sn(0),s:1});this.pile=[],this.cards.forEach((h,u)=>{u>19&&(h.vis=!1,h.goal=h.w=null)}),t.round!==1&&this.snd.card("shuffle",{gain:.8}),n.forEach((h,u)=>{h.vis||h.set(E(0,$t+.002+u*.0011,0),sn(0)),h.to(s(u),.35,{arc:.03}),h.fd=1}),t.round===1&&await this.intro(n,s),await this.w(.35);for(let h of n)h.face=4;let r=n[19];r.face=Bs[t.table];let a=this.port?.28:.24,o=this.time;r.to(()=>{let h=this.time-o,u=xn.io(Dt(h/.6,0,1))*(1-xn.io(Dt((h-2.45)/.4,0,1))),f=Math.max(0,2.35-h);return{p:E(0,$t+.03+a*u,0),q:Ft(0,f*f*2.4).multiply(Ft(De*(1-u))),s:1+.65*u}},.25),this.big.set([{t:Pi[t.table]+"'S TABLE",y:66,s:96,glow:{K:"#ff5a40",Q:"#ff50c0",A:"#ffc040"}[t.table]}]),this.bigM.material.map.needsUpdate=!0,this.bigM.visible=!0,this.bigT=()=>{let h=this.time-o,u=Dt((h-.35)/.4,0,1)*(1-Dt((h-2.3)/.3,0,1)),f=Math.max(0,2.35-h);this.bigM.position.set(0,$t+a+.235,0),this.bigM.rotation.y=f*f*2.4,this.bigM.material.opacity=u},this.snd.card("draw",{at:.1}),await this.w(2.35),this.snd.card("land",{at:.46,gain:.9}),await this.w(.6),this.bigM.visible=!1,this.bigT=null,r.to(s(19),.2),await this.w(.1),r.face=4,this.ui.table(t.table);let l=e.players.filter(h=>h.alive).map(h=>h.id),c=19;for(let h=0;h<5;h++)for(let u of l){let f=n[c--];if(!f)break;let d=this.seats[u];this.held[u].push(f),f.to({p:this.at(u,.05-h*.045,$t+.003+h*.001,.47),q:Ft(0,d.a).multiply(sn(0)),s:1},.34,{arc:.03,delay:h*.16+l.indexOf(u)*.05,ease:"out"}),this.snd.card("land",{at:h*.16+l.indexOf(u)*.05+.24,pan:this.pan(d),gain:u===this.me?.6:.42}),u===this.me&&(f.face=Bs[e.hand[h]])}for(await this.w(1.25);c>=0;)n[c--].vis=!1;for(let h of l)this.own(h,.35,.03),this.idle(this.seats[h],.4);await this.w(.5),this.setRing(!0)}async intro(t,e){let n=[..."KKKKKKQQQQQQAAAAAAJJ"],s=this.port?5:7,r=Math.ceil(20/s),a=this.port?.108:.118,o=.152;await this.w(.2),t.forEach((l,c)=>{c%2&&this.snd.card("land",{at:c*.025+.28,pan:(c%s/(s-1)-.5)*.5,gain:.42}),l.face=Bs[n[c]],l.to({p:E((c%s-(s-1)/2)*a,$t+.003,(Math.floor(c/s)-(r-1)/2)*o+.02),q:sn(0),s:1.1},.4,{arc:.05,delay:c*.025,ease:"out"})}),await this.w(1.15),t.forEach((l,c)=>{c%3===0&&this.snd.card("flip",{at:c*.02+.24,pan:(c%s/(s-1)-.5)*.5,gain:.5}),l.to({p:E((c%s-(s-1)/2)*a,$t+.004,(Math.floor(c/s)-(r-1)/2)*o+.02),q:sn(0,!0),s:1.1},.34,{arc:.08,delay:c*.02})}),this.ui.deck(!0),await this.w(3.9),this.ui.deck(!1),t.forEach((l,c)=>l.to(e(c),.4,{arc:.05,delay:c*.012})),this.snd.card("shuffle",{gain:.8}),await this.w(.65)}holdR(t,e,n){let s=this.R(t),r=s.B.handR,a=s.S.R,o=s.spot("R",.118+e*.006,-.004+e*.01,.02+e*.0016),l=new Nt().setFromRotationMatrix(r.matrixWorld),c=a.hd.clone().multiplyScalar(.8).addScaledVector(a.hs,.6).applyQuaternion(l),h=a.hn.clone().applyQuaternion(l).negate();h.addScaledVector(c,-h.dot(c)).normalize(),c.normalize();let u=E().crossVectors(c,h);return{p:o.applyMatrix4(r.matrixWorld),q:new Nt().setFromRotationMatrix(new Lt().makeBasis(u,c,h)).multiply(Ft(0,0,(e-(n-1)/2)*-.16)),s:1}}async on_play(t,e){let n=this.held[t.by],s=this.seats[t.by],r=t.by===this.me,a;r&&this.sent?.length===t.n&&(a=this.sent.map(h=>n[h]).filter(Boolean)),(!a||a.length!==t.n)&&(a=n.slice(-t.n)),this.sent=null;let o=(h,...u)=>this.pose(s,h,...u),l=this.R(s),c=r&&!this.third(s);return this.ui.claim(t.by,t.n,t.table),this.sel.clear(),this.speak(s,t.n,t.table),c?this.throwMine(s,l,n,a,t):this.throwOther(s,l,n,a,t)}async throwOther(t,e,n,s,r){e.elbow=null,t.up||(this.cardsUp(r.by,.16),await this.w(.16));let a=this.time,o=()=>this.time-a,l=e.S.R,c=s.length,h=E(),u=E(),f=E(),d=(T,y,x)=>{let C=Dt((T-y)/(x-y),0,1);return C*C*(3-2*C)},g=!0,v=!1,m=T=>{let y=Os($e.hand,T);return{p:E(y[0],y[1],y[2]),f:E(y[3],y[4],y[5]).normalize(),m:E(y[6],y[7],y[8]).normalize(),c:y.slice(9)}},p=T=>T.p.clone().addScaledVector(T.f,.118).addScaledVector(T.m,.04).addScaledVector(E().crossVectors(T.f,T.m).normalize(),.012),_=()=>{h.set(0,0,0);for(let T of s)h.add(u.set(0,.036,0).applyQuaternion(T.q).add(T.p));return t.g.worldToLocal(h.divideScalar(c)).clone()};e.move("R",()=>{let T=o(),y=m(T);return v||f.copy(_()).sub(p(m($e.close))).clampLength(0,.16),y.p.addScaledVector(f,d(T,.08,$e.close-.02)*(1-d(T,$e.close+.06,.74))),this.pose(t,"R",y.p,y.f,y.m,y.c)},.16),e.tw=e.tw.filter(T=>!["lean","twist","side"].includes(T.k));let w=[e.v.lean,e.v.twist,e.v.side];(this.eases||=[]).push(()=>{if(g){let T=o(),y=d(T,0,.3),x=Os($e.body,T);[e.v.lean,e.v.twist,e.v.side]=x.map((C,k)=>Un(w[k],C,y))}return g}),this.face(r.by,{z:-.04}),t.rig.look=[.16,.55];let b=this.w.bind(this);await b($e.close),v=!0,this.held[r.by]=n.filter(T=>!s.includes(T));for(let T=0;T<c;T++)this.snd.card("draw",{at:.02+T*.07,pan:this.pan(t),gain:(t.id===this.me?1:.7)*(T?.6:1)});let P=T=>{let y=e.B.handR,x=o(),C=T-(c-1)/2,k=new Nt().setFromRotationMatrix(y.matrixWorld),L=l.hd.clone().applyQuaternion(k),U=l.hs.clone().applyQuaternion(k).negate(),Z=E().crossVectors(L,U),G=new Nt().setFromRotationMatrix(new Lt().makeBasis(Z,L,U));return{p:e.spot("R",.118,.048-C*.0012,.046).applyMatrix4(y.matrixWorld),q:G.multiply(Ft(0,0,C*.16)),s:1.1}};s.forEach((T,y)=>T.to(()=>P(y),.16,{delay:y*.012})),this.held[r.by].length&&this.own(r.by,.34,.02);let A=null,I=E();this.eases.push(()=>{let T=P((c-1)/2).p,y=this.time-(A?.t??this.time);return A&&y>1e-4&&I.lerp(T.clone().sub(A.p).divideScalar(y),.6),A={p:T,t:this.time},g&&o()<$e.open}),await b($e.side-$e.close),t.rig.look=null,this.gaze(t,this.me&&this.seats[this.me].alive?this.me:t.id),await b($e.open-$e.side),s.forEach((T,y)=>{T.face=4,this.sail(T,y,c,I)}),await b(.2);for(let T=0;T<c;T++)this.snd.card("land",{at:.02+T*.055,pan:this.pan(t)*.4,gain:T?.85:1.25});this.kick=Math.max(this.kick,.1),await b($e.lay-$e.open-.2),this.cardsUp(null,.34),await b($e.drop-$e.lay),g=!1,this.idle(t,.32)}async throwMine(t,e,n,s,r){this.lookOn=!1,this.letGo();let a=this.time,o=e.S.R,l=s.length,c=this.port,h=Ur,u=E(),f=E(),d=E(),g=E(c?-.004:-.05,-this.halfH*(c?.46:.45)*.3,0).sub(E(-.03,-.083,0)),v=c?.7:1;this.clipOn=!0;let m=()=>this.time-a,p=(L,U,Z)=>{let G=Dt((L-U)/(Z-U),0,1);return G*G*(3-2*G)},_=L=>{let U=Os(h.hand,L),Z=this.base.q,G=t.g.quaternion.clone().invert(),nt=(vt,It,qt)=>E(vt,It,qt).normalize().applyQuaternion(Z).applyQuaternion(G),V=E(U[0]*v,U[1],U[2]).add(g).applyQuaternion(Z).add(this.base.p),Q=E(U[3],U[4],U[5]),ot=E(U[6],U[7],U[8]);return{p:t.g.worldToLocal(V),f:nt(...Q),m:nt(...ot),c:U.slice(9)}},w=()=>{u.set(0,0,0);for(let L of s)u.add(f.set(.012,.034,0).applyQuaternion(L.q).add(L.p));return t.g.worldToLocal(u.divideScalar(l)).clone()},b=w(),P=!1,A=L=>{let U=E().crossVectors(L.f,L.m).normalize();return L.p.clone().addScaledVector(L.f,.118).addScaledVector(L.m,.04).addScaledVector(U,.012)};d.copy(b).sub(A(_(h.close))).clampLength(0,.2),e.move("R",()=>{let L=m(),U=_(L);return!P&&L<h.close&&(b=w(),d.copy(b).sub(A(_(h.close))).clampLength(0,.2)),U.p.addScaledVector(d,p(L,.06,h.close-.02)*(1-p(L,h.close+.06,h.turned))),this.pose(t,"R",U.p,U.f,U.m,U.c)},.2);let I=this.w.bind(this);this.eases||=[];let T=!0;this.eases.push(()=>(T&&(this.hT.pitch=Os(h.head,m())[0],this.hW=16),T)),await I(h.close),P=!0,this.held[r.by]=n.filter(L=>!s.includes(L));for(let L=0;L<l;L++)this.snd.card("draw",{at:.02+L*.07,pan:this.pan(t),gain:(t.id===this.me?1:.7)*(L?.6:1)});let y=L=>{let U=e.B.handR,Z=m(),G=L-(l-1)/2,nt=1-p(Z,h.close+.03,h.turned),V=new Nt().setFromRotationMatrix(U.matrixWorld),Q=o.hd.clone().applyQuaternion(V),ot=o.hs.clone().applyQuaternion(V).negate(),vt=E().crossVectors(Q,ot),It=new Nt().setFromRotationMatrix(new Lt().makeBasis(vt,Q,ot)).multiply(Ft(0,Math.PI*nt+Os(h.tilt,Z)[0])).multiply(Ft(0,0,G*.16));return{p:e.spot("R",.118,.048-G*.0012,.046).applyMatrix4(U.matrixWorld),q:It,s:1}};s.forEach((L,U)=>{L.to(()=>y(U),.16,{delay:U*.012});let Z=this.time;this.eases.push(()=>{if(L.fly)return!1;let G=this.time-Z;return L.b=.004+.009*Math.sin(Dt(G/.3,0,1)*Math.PI),L.vis})}),this.held[r.by].length&&this.own(r.by,.34,.02);let x=null,C=E();this.eases.push(()=>{let L=y((l-1)/2).p,U=this.time-(x?.t??this.time);return x&&U>1e-4&&C.lerp(L.clone().sub(x.p).divideScalar(U),.6),x={p:L,t:this.time},T&&m()<h.open}),await I(h.open-h.close),s.forEach((L,U)=>{L.face=4,this.sail(L,U,l,C)}),await I(.2);for(let L=0;L<l;L++)this.snd.card("land",{at:.02+L*.055,pan:this.pan(t)*.4,gain:L?.85:1.25});this.kick=Math.max(this.kick,.1),await I(h.down-h.open-.2);let k=!this.lookOn&&this.held[r.by].length>0;k&&this.layFan(t,e),T=!1,this.clipOn=!1,this.head({},8),await I(h.drop-h.down),t.rig.look=null,this.gaze(t,t.id),this.idle(t,.32,k),k||this.lift(this.lookOn)}layFan(t,e){let n=this.held[this.me],s=n.length,r=this.time,a=e.B.handL,o=a.matrixWorld.clone().invert(),l=new Nt().setFromRotationMatrix(a.matrixWorld).invert(),c=E(),h=E(),u=new Nt;this.raise=0,n.forEach((f,d)=>{let g=f.p.clone().applyMatrix4(o),v=l.clone().multiply(f.q),m=f.s;f.to(()=>{let p=Dt((this.time-r-.06)/(Ur.lay-.06),0,1),_=p*p*(3-2*p),w=this.fan(d,s,!1),b=u.setFromRotationMatrix(a.matrixWorld).clone().multiply(v).slerp(w.q,_),P=g.clone().applyMatrix4(a.matrixWorld).lerp(w.p,_);return c.set(1,0,0).applyQuaternion(b),h.set(0,1,0).applyQuaternion(b),P.y=Math.max(P.y,$t+.003+d*.0011+Math.abs(c.y)*ui/2+Math.abs(h.y)*He/2),{p:P,q:b,s:Un(m,1,_)}},.01)}),e.move("L",()=>this.fanHand(t),Ur.lay),this.snd.card("lay",{at:Ur.lay-.03,gain:.8})}sail(t,e,n,s){let r=t.p.clone(),a=t.q.clone(),o=this.time+e*.014,l=.2+e*.012,c=.24,h=t.b,u=E(0,1,0).applyQuaternion(a),f=Math.atan2(u.x,u.z),d=-(.75+Ee(-.12,.12)+e*.1),g=E(Ee(-.015,.015)+(e-(n-1)/2)*.022,0,Ee(-.02,.015)),v=E(g.x-r.x,0,g.z-r.z).normalize(),m=$t+.002+this.pile.push(t)*.0011,p=g.clone().addScaledVector(v,-.034),_=s.clone();_.y=0;let w=_.lerp(v.clone().multiplyScalar(_.length()),.55).clampLength(.6,2.2),b=this.under[e];t.goal=t.w=null,t.fly=!0,(this.eases||=[]).push(()=>{let P=this.time-o;if(!t.vis||!this.pile.includes(t))return t.fly=!1,b.visible=!1,!1;if(P<0)return!0;let A=Dt(P/l,0,1),I=Dt((P-l)/c,0,1),T=A*A*(3-2*A),y=A*(1-A)*(1-A),x=A*A*(A-1),C=.28;if(A<1)t.p.set(Un(r.x,p.x,T)+(w.x*y+v.x*C*x)*l,0,Un(r.z,p.z,T)+(w.z*y+v.z*C*x)*l),t.p.y=Un(r.y,m,A*A*(1.6-.6*A))+.012*Math.sin(Math.PI*A);else{let G=1-(1-I)**2;t.p.copy(p).addScaledVector(v,.034*G),t.p.y=m}let k=Dt(P/(l+c),0,1),L=d*(1-(1-k)**2.2);t.q.copy(a).slerp(sn(f),1-(1-A)**2).premultiply(Ft(0,L)),t.b=h*(1-A)+.003*Math.sin(Math.PI*Math.min(1,I*1.6)),t.s=1;let U=t.p.y-$t,Z=b.material;return b.visible=!0,b.position.set(t.p.x,$t+.0016,t.p.z),b.rotation.y=f+L,b.scale.setScalar(1+U*2.4),Z.opacity=.62*Math.exp(-U*9)*(1-.55*I),I>=1&&(t.fly=!1,t.b=0),I<1})}async on_turn(t,e){this.turn(t.who)}async on_bid(t){let e=this.seats[t.by],n=this.R(e);this.ui.bid(t.by,t.n,t.face),t.by===this.me&&this.lift(!1),this.face(t.by);let s=(...r)=>this.pose(e,"R",...r);n.move("R",s(E(-.17,1.02,.4),E(.18,.45,.85),E(.35,-.9,.3),"point"),.24),n.arms||n.to({lean:.12,jaw:.55},.22),await this.w(.23),n.move("R",s(E(-.13,.885,.47),E(.15,-.3,1),E(.2,-1,-.2),"point"),.13,{ease:"in"}),await this.w(.13),this.snd.play("tap"),this.kick=Math.max(this.kick,.15),n.move("R",s(E(-.13,.92,.47),E(.15,-.12,1),E(.2,-1,-.1),"point"),.12),n.arms||n.to({jaw:.15},.16),await this.w(.12),n.move("R",s(E(-.13,.885,.48),E(.15,-.3,1),E(.2,-1,-.2),"point"),.1,{ease:"in"}),await this.w(.16),n.arms||n.to({jaw:0},.2),this.idle(e,.5)}speak(t,e,n){let s="KQA".indexOf(n)*3+e-1;if(s<0||e>3)return;let r=this.pan(t),a=this.time+.12,o=t.rig,l=e===1||n==="Q"?[.24,.38]:[.26,.42],c=!1;(this.eases||=[]).push(()=>{let h=this.time-a;if(h<0)return!0;c||(c=!0,this.snd.say("claim-"+(this.info[t.id]?.ch||"falcon"),r,1,s*1.4,1.38));let u=h<.9&&t.alive,f=(d,g)=>h>d&&h<d+g?Math.sin(Math.PI*(h-d)/g):0;return o.v.jaw=u?.62*f(0,l[0]+.04)+.75*f(l[0]+.06,l[1]):0,u})}shout(t){this.snd.say("liar-"+(this.info[t.id]?.ch||"falcon"),t.id===this.me?0:Math.sin(t.a)*.7)}async on_call(t){let e=this.seats[t.by],n=this.seats[t.on];if(t.auto||!e)return this.ui.liar(t.by,t.on,t.auto),this.snd.play("liar"),e&&this.shout(e),this.lift(!1),this.head({pitch:-.04,z:-.05}),this.cardsUp(null),this.w(he.call);this.cardsUp(null,.3);let s=this.R(e),r=s.arms,a=(h,...u)=>this.pose(e,h,...u),o=Object.values(this.seats).filter(h=>h.alive&&h!==e);if(r)return this.callMine(e,s,t,o);s.elbow=null,this.face(t.by,{z:-.05},9),s.move("R",a("R",E(-.27,1.3,.22),E(.1,.92,.3),E(.92,-.1,.25),"fist"),.24),s.to({lean:-.1,ear:1,twist:-.16,side:-.03,jaw:.35},.22),e.rig.look=null,this.gaze(e,t.on),await this.w(.2),this.ui.liar(t.by,t.on,t.auto),this.shout(e),s.move("R",a("R",E(-.13,.858,.46),E(.3,-.05,.95),E(1,-.06,-.3),"fist"),.11,{ease:"in"}),s.to({lean:.4,jaw:1,twist:.14,side:.02},.13),await this.w(.11),this.snd.play("cup"),this.kick=.75,s.move("R",a("R",E(-.13,.872,.455),E(.3,0,.95),E(1,-.06,-.3),"fist"),.09,{ease:"out"});for(let h of o)h.rig.to({lean:-.07,ear:.7},.14),this.gaze(h,t.by);await this.w(.1),s.move("R",a("R",E(-.13,.858,.46),E(.3,-.05,.95),E(1,-.06,-.3),"fist"),.1),await this.w(.24);for(let h of o)h.rig.to({lean:.05,ear:0},.5);let l=this.at(t.on,0,1.2,0);e.g.worldToLocal(l);let c=l.sub(E(-.2,1.15,.1)).normalize();s.move("R",a("R",E(-.19,1.1,.02).addScaledVector(c,.44),c,E(.35,-.94,0),"point"),.24,{arc:.03}),s.to({jaw:.3,lean:.3,twist:.18},.22),this.gaze(e,t.on),n?.rig&&n.rig.to({lean:-.08,ear:-1},.3);for(let h of o)h!==n&&this.gaze(h,t.on);t.on!==this.me?this.face(t.on,{},5):this.head({yaw:this.yawTo(t.by,.5)},5),await this.w(.46),s.to({jaw:0},.2),this.idle(e,.5)}async callMine(t,e,n,s){let r=(...d)=>this.pose(t,"R",...d),a=this.mode==="deck"&&this.raise>.5,o=this.port;this.lookOn=!1,this.letGo(),this.mode!=="deck"&&this.lift(!1),this.busyHand=!0;let l=o?E(-.165,.858,.44):E(-.225,.858,.43),c=E(.62,-.02,.78),h=E(.78,-.1,-.62);this.clipOn=a&&2,this.fanX=0,a&&this.ease(this,{fanX:o?-.03:-.115},.3),this.head({roll:-.06,pitch:.035,z:.02},9),e.move("R",r(this.cv(o?.62:.5,o?.02:.1,.42),this.cd(-.3,.86,-.42),this.cd(-.9,-.25,-.35),"fist"),.2),await this.w(.18),this.ui.liar(n.by,n.on,n.auto),this.shout(t),e.move("R",r(l,c,h,"fist"),.12,{ease:"in"}),this.head({roll:o?-.12:-.19,pitch:o?-.2:-.33,x:.04,y:-.1,z:o?-.24:-.17},14),await this.w(.12),this.snd.play("cup"),this.kick=1;let u=l.clone();u.y+=.016,e.move("R",r(u,c,h,"fist"),.07,{ease:"out"});for(let d of s)d.rig.to({lean:-.07,ear:.7},.14),this.gaze(d,n.by);await this.w(.07),e.move("R",r(l,c,h,"fist"),.1),await this.w(.37);for(let d of s)d.rig.to({lean:.05,ear:0},.5);this.clipOn=!1;let f=a&&this.held[this.me]?.length;f&&this.layFan(t,e),this.head({yaw:this.yawTo(n.on,.8),pitch:-.03,z:-.04},5),e.move("R",r(l.clone().add(E(-.02,.05,-.05)),E(.42,.02,1),E(.35,-.92,0),"rest"),.22),await this.w(.2),this.busyHand=!1,this.fanX=0,this.idle(t,.4,f),f||this.lift(!1)}async on_reveal(t,e){if(t.hands)return this.cups(t,e);let n=t.cards.length,s=this.pile.slice(-n),r=this.pile.slice(0,-n),a=this.port?2.15:1.75,o=ui*a*1.14;r.forEach((c,h)=>c.to({p:E(this.port?.27:.31,$t+.002+h*.0011,-.13),q:c.q.clone(),s:1},.35));let l=Ft(0,0);s.forEach((c,h)=>c.to({p:E((h-(n-1)/2)*o,$t+.012,.02),q:l.clone().multiply(sn(0)),s:a},.32,{arc:.05}));for(let c of Object.values(this.seats))c.alive&&(c.rig.look=[0,.5]);this.head({pitch:this.port?-.05:-.09,z:-.1,y:.02},4.5),this.snd.card("draw",{at:.12,gain:.7}),await this.w(.42);for(let c=0;c<n;c++){let h=s[c],u=t.cards[c]===e.table||t.cards[c]==="J";h.face=Bs[t.cards[c]],h.to({p:E((c-(n-1)/2)*o,$t+.006,.02),q:l.clone().multiply(sn(0,!0)),s:a},.34,{arc:.12}),this.snd.card("flip",{at:.27,gain:1.15}),await this.w(he.flip*.7),h.tint=u?[.05,.62,.16,.86]:[.86,.045,.03,.86],await this.w(he.flip*.3)}this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(he.hold-.4),[...s,...r].forEach((c,h)=>{c.tint=[0,0,0,0],c.to({p:E(Ee(-.02,.02),$t+.002+h*.0011,Ee(-.02,.02)),q:sn(Ee(-.4,.4)),s:1},.35,{arc:.04})}),this.ui.verdict(null),this.head({},4),this.snd.card("lay",{at:.3,gain:.55}),await this.w(.3);for(let c of s)c.face=4}aim(t){return t.fp&&!this.third(t)?this.pose(t,"R",this.cv(this.port?.72:1.06,this.port?-.64:-.86,.4),this.cd(-.46,.66,.6),this.cd(-.82,-.56,-.05),"grip"):this.pose(t,"R",E(-.475,cx[this.info[t.id]?.ch]||1.32,.045),E(1,.03,-.06),E(-.06,0,-1),"grip")}async on_shot(t,e){let n=this.seats[t.who],s=this.R(n),r=t.who===this.me,a=s.arms,o=(...h)=>this.pose(n,"R",...h);this.ui.trigger(t.who),this.snd.duck(!0);for(let h of Object.values(this.seats))h.alive&&h!==n&&this.gaze(h,t.who);n.rig.look=[-.45,.5],r&&(this.lift(!1),this.letGo()),this.cardsUp(null);let l=this.gunAt(n,0),c={k:0};if(s.elbow=[.9,-.7,-.2],a?this.head(this.port?{yaw:-.3,pitch:-.2,roll:-.13,x:.05,z:-.14,y:-.05}:{yaw:-.27,pitch:-.36,roll:-.17,x:.11,z:-.22,y:-.12},5.5):(this.face(t.who,{z:-.08},5),s.to({lean:.13,twist:-.1},.5)),s.move("R",this.grip(l,"claw",.06,.03),.32,{arc:.03}),await this.w(.31),s.move("R",this.grip(l,"reach",.004),.15),await this.w(.14),s.move("R",this.tipped(n,c,"hook"),.12),await this.w(.12),this.gunTake(n,s,.16),this.ease(c,{k:.5},.2,"in"),s.move("R",this.tipped(n,c,"grip"),.14),await this.w(.12),this.snd.play("spin"),s.move("R",a?o(this.cv(this.port?.72:.92,this.port?-.62:-.86,.43),this.cd(-.34,.34,-.88),this.cd(-.9,-.22,.32),"grip"):o(E(-.26,1.08,.38),E(.15,.45,.85),E(.95,-.1,.1),"grip"),.42),a?this.head({yaw:-.17,pitch:-.15,roll:-.03,z:-.06,x:.03},5):(s.to({lean:.02,twist:0},.5),n.rig.look=[-.32,.22]),await this.w(.5),s.move("R",this.aim(n),.55),this.snd.play("cock"),a&&this.head({yaw:.05,pitch:.03,roll:.17,x:-.03},3.6),n.rig.look=[0,.02],n.rig.to({lean:-.03,ear:-.8,side:.03},.5),await this.w(.5),this.snd.play("heart"),n.rig.shake=1,n.fp&&(n.fp.shake=.8),n.rig.to({lid:.55,jaw:.12},.9),a&&this.head({yaw:-.1,pitch:.01,roll:.13},1.3),await this.w(1.1),this.snd.play("heart"),n.rig.to({lid:1,side:.06,jaw:0,pitch:-.03},.3),a&&this.head({yaw:-.05,pitch:.035,roll:.19,y:-.02},3),await this.w(he.take+he.wait-2.74-.69),n.rig.shake=0,n.fp&&(n.fp.shake=0),!t.dead){this.snd.play("click"),this.kick=.25,this.ui.shots(t.who,t.shots),n.rig.to({lid:0,ear:.2,jaw:.5,lean:-.06,side:0},.12),a&&this.head({yaw:-.02,pitch:.02,roll:.05,y:.02},9),await this.w(.18),n.rig.to({lean:.2,jaw:.15,pitch:.3,lid:.45},.5),n.rig.look=null,a&&this.head({yaw:-.06,pitch:-.1,roll:.02,y:-.06,z:-.03},5),await this.w(.32),a&&this.head({yaw:-.2,pitch:-.24,roll:-.09,z:-.09},5),c.k=.6,s.move("R",this.tipped(n,c,"grip"),.46,{arc:.02}),await this.w(.4),this.ease(c,{k:0},.17),await this.w(.17),this.snd.play("cup"),this.gunPut(n,.07),s.move("R",this.grip(l,"reach",.004),.13),await this.w(.12),s.move("R",this.grip(l,"claw",.06,.04),.2),await this.w(.12),this.head({},4),this.gaze(n,n.id),this.idle(n,.45),this.snd.duck(!1);return}this.ui.shots(t.who,t.shots),n.g.updateWorldMatrix(!0,!0),this.snd.play("bang"),this.ui.bang(r),this.kick=1.9,this.shotFx.fireOff(n.gun,n.rig.bone("head",E()).add(E(0,.06,0)),this.room,this.red);for(let h of Object.values(this.seats))h.alive&&h!==n&&(h.rig.to({lean:-.08,ear:-.9,lid:.6},.09,"out"),this.w(.3+Math.random()*.2).then(()=>h.alive&&h.rig.to({lean:.05,ear:0,lid:0},.7),()=>0));{let h=s.h.R,u=E(0,0,1),f=h.f.clone().applyAxisAngle(u,.55),d=h.u.clone().applyAxisAngle(u,.55);s.move("R",{p:h.p.clone().add(E(-.075,.035,0)),f,u:d,c:h.c},.055,{ease:"out"})}await this.w(.06),this.gunFall(n),n.alive=!1,r&&(this.tilt(0,0),this.raise=0,this.free1(n),this.setView("spec",0)),this.free1(n),n.rig.look=null,n.rig.to({side:-.09,twist:.1,lean:.03,roll:-.42,yaw:-.22,pitch:.06,jaw:.55,lid:1,ear:-.5},.1,"out"),await this.w(.05),this.slump(n,.56),await this.w(.55),this.snd.play("fall"),this.kick=.45,this.stain(n,2.8),await this.w(.46),this.ui.dead(t.who),this.snd.duck(!1)}free1(t){for(let e of this.held[t.id]||[]){let n=E(Ee(-.12,.12),0,.42+Ee(-.03,.05));e.face=4,e.to({p:this.at(t.id,n.x,$t+.003+Math.random()*.004,n.z),q:Ft(0,Ee(0,6)).multiply(sn(0)),s:1},.4,{arc:.1})}this.held[t.id]=[]}stain(t,e=0){if(t.stain)return;let n=Vf(this.stainT),s=t.stain=new se(new ve(.54,.54).rotateX(-De),n);s.position.copy(this.at(t.id,-.12,$t+.0018,.59)),s.rotation.y=t.a+Math.random()*6,s.receiveShadow=!0,this.sc.add(s),e&&(n.k.value=.12,this.ease(n.k,{value:1},e,"out"))}slump(t,e){t.alive=!1;let n=t.rig,s=kf[this.info[t.id]?.ch]||kf.falcon,r=this.epoch,a=()=>this.epoch===r&&!t.alive;n.on=null,t.fp&&(t.fp.on=null),n.look=null,n.elbow=e?[.5,-1,-.35]:[1,-.2,-.3],n.life=0,n.shake=0;let o=c=>this.pose(t,"L",E(.33,.838,c),E(-.28,-.05,1),E(0,-1,0),"flat"),l=(c,h=.44)=>this.pose(t,"R",E(-.33,h,c),E(-.05,-1,.12+(c-.08)*2),E(.9,0,-.3),"rest");if(!e){n.to({lean:s.lean,y:s.y,z:s.z,side:0,twist:.06,yaw:s.yaw,pitch:s.pitch,roll:s.roll,lid:1,jaw:s.jaw,ear:-1.2},0),n.move("L",o(.56),0),n.move("R",l(.08),0);return}n.to({lean:s.lean,y:s.y,z:s.z},e,"fall"),n.to({side:0,twist:.06},e,"in"),n.to({lid:1,ear:-1.2},.3,"out"),n.to({jaw:.7},e,"in"),n.to({pitch:.34,roll:-.55,yaw:-.35},e*.52),this.w(e*.52).then(()=>{a()&&n.to({yaw:s.yaw,pitch:s.pitch,roll:s.roll},e*.48,"in")},()=>0),n.move("R",l(.16),e*.72,{ease:"in"}),n.move("L",this.pose(t,"L",E(.3,.9,.44),E(-.25,.1,1),E(0,-1,0),"rest"),e*.7),this.w(e*.72).then(()=>{a()&&(n.elbow=[1,-.2,-.3]),a()&&n.move("L",o(.535),e*.36,{ease:"in"})},()=>0),this.w(e*.82).then(()=>{if(!a())return;let c=this.time;return n.move("R",()=>{let h=this.time-c;return l(.08+.1*Math.cos(h*5.2)*Math.exp(-h*1.9))},.12),this.w(3).then(()=>a()&&n.move("R",l(.08),.3))}).catch(()=>0),this.w(e+.01).then(()=>{if(a())return n.to({lean:s.lean-.05,y:s.y+.03,jaw:s.jaw+.15},.08,"out"),n.to({roll:s.roll+.13},.08,"out"),n.move("L",o(.56),.22,{ease:"out"}),this.w(.09).then(()=>(n.to({lean:s.lean,y:s.y,roll:s.roll},.1,"in"),this.w(.11))).then(()=>(n.to({y:s.y+.007},.05,"out"),this.w(.06))).then(()=>{n.to({y:s.y},.06,"in"),n.to({jaw:s.jaw},.8)})}).catch(()=>0)}tilt(){}async shake(t,e){this.dv=this.me?{[this.me]:e.hand}:{};let n=Object.values(this.seats).filter(o=>o.alive),s=o=>n.forEach((l,c)=>o(l,l.cup.userData.k,c));this.setRing(!0),s((o,l)=>{o.cup.visible=!0,Object.assign(l,{x:0,y:0,z:0,r:0,t:0}),this.both(o,c=>{c.on="cup",c.move("L",this.cupHand(o),.3)})}),this.head({pitch:.03},5),await this.w(.3),this.diceHide=!0,s((o,l)=>{this.ease(l,{x:-.01,y:o.fp?.35:.3,z:o.fp?0:-.06,r:-2.45,t:.25},.34),this.both(o,c=>c.move("R",this.lidHand(o),.36,{arc:.05})),this.third(o)?o.rig.to({lean:-.04},.3):this.head({pitch:.07,y:.01},5),o.rig.look=[0,.3]}),await this.w(.34),this.snd.play("dice");let r=this.time,a=this.epoch;(this.eases||=[]).push(()=>{if(a!==this.epoch)return!1;let o=this.time-r,l=Math.min(1,o*7)*Dt((1.02-o)*7,0,1);return s((c,h,u)=>{let f=o*23+u*1.7;h.y=(c.fp?.35:.3)+Math.sin(f)*.042*l,h.x=-.01+Math.sin(f*.5+u)*.022*l,h.z=(c.fp?0:-.06)+Math.cos(f)*.012*l,h.r=-2.45+Math.sin(f+.8)*.16*l}),o<1.02}),await this.w(.52),this.snd.play("dice"),await this.w(.52),s((o,l)=>{this.ease(l,{x:.07,y:.33,z:.02,r:-1.35,t:0},.17),this.both(o,c=>c.move("R",this.pose(o,"R",E(-.26,1.06,.42),E(-.12,.55,.8),E(.75,-.2,.5),"open"),.2))}),await this.w(.15),s((o,l)=>this.ease(l,{x:0,y:0,z:0,r:0},.17,"in")),this.head({pitch:-.05,z:-.03},10),await this.w(.17),this.snd.play("cup"),this.kick=.7,this.diceHide=!1,s(o=>{o.rig.to({lean:.08},.12),this.idle(o,.5)}),await this.w(.3),this.head({},4),s(o=>o.rig.to({lean:.05},.4))}async cups(t,e){let n=Object.keys(t.hands).sort((l,c)=>this.ids.indexOf(l)-this.ids.indexOf(c));this.lift(!1);let s=0,r=l=>l===t.face||e.onesWild&&l===1,a=l=>({dice:[l],x:372,y:0,gap:0,s:62});for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);let o=(l,c)=>this.say([...l?[{t:`${l===this.me?"YOU SHOW":this.nm(l).toUpperCase()+" SHOWS"}:  ${c}x`,x:332,y:84,s:46,max:310,r:1},{...a(t.face),y:84}]:[{t:`BID:  ${t.n}x`,x:332,y:84,s:46,max:300,r:1},{...a(t.face),y:84}],{t:`TOTALING:  ${s}x`,x:332,y:164,s:58,max:310,r:1,c:s>=t.n?"#7dff9a":"#ffd0a0"},{...a(t.face),y:164}]);for(let l of n){let c=this.seats[l],h=t.hands[l],u=h.filter(r).length;this.dv[l]=h,this.face(l,{pitch:-.02},5);{let f=c.cup.userData.k;this.ease(f,{x:.09,y:.06,z:-.01,r:-.42},.16),this.w(.15).then(()=>this.ease(f,{x:.165,y:0,z:-.02,r:0},.16,"in"),()=>0)}this.snd.play("slide"),await this.w(.28),this.showDice(c,h,!0,h.map(r));for(let f of Object.values(this.seats))f.alive&&this.gaze(f,l,.9);for(let f=0;f<u;f++)s++,o(l,f+1),this.snd.play("tick"),await this.w(.1);u||o(l,0),await this.w(Math.max(.1,he.cup-.28-u*.1))}o(null,0),this.head({pitch:-.03,z:-.04},4),this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(he.sum-.35),this.ui.verdict(null);for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);for(let l of n)this.ease(this.seats[l].cup.userData.k,{x:0,y:0,z:0,r:0},.25)}async on_drink(t){let e=this.seats[t.who],n=this.R(e),s=t.who===this.me,r=e.bottles[e.bottles.length-1];if(!r)return;n.elbow=null,this.ui.trigger(t.who,!0),this.say(null),this.snd.duck(!0);for(let d of Object.values(this.seats))d.alive&&d!==e&&this.gaze(d,t.who);let a=r.position.clone();e.g.worldToLocal(a),e.rig.look=[-.4,.45],n.arms?this.head({yaw:-.22,pitch:-.18,roll:-.12,x:.04,z:-.08},5.5):(this.face(t.who,{},5),n.to({lean:.1,twist:-.1},.4)),n.move("R",this.pose(e,"R",E(a.x+.02,.872,a.z-.1),E(-.05,-.05,1),E(1,0,0),"open"),.45,{arc:.05}),await this.w(.45),n.move("R",this.pose(e,"R",E(a.x+.02,.872,a.z-.1),E(-.05,-.05,1),E(1,0,0),"cup"),.1),this.snd.play("glass"),e.sip=r,n.hold("R",r,[.078,-.045,.04],new Nt),await this.w(.1);let o=n.arms,l=1.29;o?this.head({yaw:-.06,pitch:-.04},5):(this.face(t.who,{z:-.08},5),n.to({lean:.02,twist:0},.4)),n.move("R",o?this.pose(e,"R",this.cv(.56,this.port?-.4:-.62,.4),this.cd(-.8,.18,-.56),this.cd(-.5,.05,.86),"cup"):this.pose(e,"R",E(-.2,l-.06,.27),E(.72,.15,-.1),E(.1,-.2,-1),"cup"),.42),e.rig.look=null,n.arms||n.to({yaw:0,pitch:.05,jaw:.3},.3),await this.w(he.grab-.55+.05),e.rig.to({pitch:-.42,jaw:.5,lid:.8,lean:-.08},.35),o&&this.head({pitch:.3,z:.05,roll:.04},5.5);let c=o?this.cd(.04,-.52,.85):E(.12,-.38,-.9).normalize(),h=o?this.cd(-.93,.3,.18):E(.85,.2,.03),u=o?this.cl(.115,-.085,-.235):E(-.155,l+.055,.255),f=this.time;n.move("R",()=>{let d=c.clone().addScaledVector(h,-c.dot(h)/h.lengthSq()),g=this.time-f,v=u.clone();return v.y+=Math.max(0,Math.sin((g-.4)*9))*.01*Dt(g*3-1.2,0,1),Ii(v,h,d,"cup")},.4),this.snd.play("drink"),await this.w(he.gulp-.12),o&&this.head({pitch:.02,yaw:-.05},6),n.move("R",this.pose(e,"R",o?E(-.42,1.12,.2):E(-.4,1.26,.06),E(-.35,.55,-.55),E(-.3,.5,-.8),"open"),.26),e.rig.to({twist:-.2},.25),await this.w(.12),this.sc.attach(r);{let d=r.position.clone(),g=this.at(e.id,-.62,0,-1.5).sub(this.at(e.id,0,0,0)),v=this.time;(this.eases||=[]).push(()=>{let m=this.time-v;return r.parent?(r.position.set(d.x+g.x*m,Math.max(.05,d.y+1.5*m-4.9*m*m),d.z+g.z*m),r.rotation.x+=.32,r.rotation.z+=.19,m<.62?!0:(this.sc.remove(r),this.snd.play("glass"),!1)):!1})}if(e.rig.to({twist:0},.5),e.bottles=e.bottles.filter(d=>d!==r),e.sip=null,this.ui.bottles(t.who,t.bottles),this.head({},4),!t.dead){n.arms||n.to({pitch:.3,lid:.4,jaw:.8,lean:.12},.25),e.rig.shake=1,this.idle(e,.4),await this.w(.6),e.rig.shake=0,this.gaze(e,e.id),this.idle(e,.3),this.snd.duck(!1);return}this.say([{t:s?"YOU ARE":this.nm(t.who).toUpperCase()+" IS",y:80,s:52,slant:1},{t:"POISONED!",y:158,s:92,slant:1,c:"#6bff8a"}]),this.ui.poison(t.who),e.rig.shake=2.2,e.fp&&(e.fp.shake=2),e.rig.to({pitch:.2,jaw:1,lid:.2,lean:.15},.3),this.kick=.4,await this.w(1.1),e.rig.shake=0,s&&(this.idle(e,.1),this.raise=0,this.setView("spec",1.4)),this.slump(e,.55),e.cup.visible=!1,await this.w(.42),this.snd.play("fall"),this.kick=.5,await this.w(.5),this.ui.dead(t.who),this.snd.duck(!1)}async on_left(t){let e=this.seats[t.who];e&&this.slump(e,.4)}async on_end(t,e){this.won=t.winner;let n=this.seats[t.winner];this.setRing(!1),this.say(null),await this.w(.35),this.setView("win",.01);for(let s of Object.values(this.seats))s!==n&&(s.g.visible=!1,s.stain&&(s.stain.visible=!1));if(n){n.rig.look=null;for(let r of this.held[n.id]||[])r.vis=!1;this.held[n.id]=[],this.idle(n,.01),n.rig.to({yaw:-.12,pitch:-.05,lean:-.08,jaw:.15},.8),n.rig.elbow=[1.1,-.6,-.2];let s=this.mode==="deck";if(n.rig.move("L",this.pose(n,"L",E(.17,.85,.37),E(-.5,-.05,1),E(0,-1,0),"rest"),.4),s)n.gunHeld=!0,n.rig.hold("R",n.gun,Nr,jc),n.rig.move("R",this.pose(n,"R",E(-.3,1.12,.2),E(.2,.95,.15),E(.8,-.1,-.3),"grip"),.6);else{n.cup.visible=!1;let r=n.bottles[0];r&&(n.sip=r,n.rig.hold("R",r,[.078,-.045,.04],new Nt)),n.rig.move("R",this.pose(n,"R",E(-.33,1.16,.26),E(.55,.1,.8),E(.8,0,-.55),"cup"),.6)}}this.snd.play("win"),this.ui.win(t.winner),await this.w(6)}hit(t,e){let n=this.held[this.me];if(!n||this.raise<.5||this.third(this.seats[this.me]))return-1;let s=E(),r=-1,a=1e9,o=this.r.domElement.clientWidth,l=this.r.domElement.clientHeight;for(let c=n.length-1;c>=0;c--){let h=n[c],u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,p])=>(s.set(m*ui/2*h.s,p*He/2*h.s,0).applyQuaternion(h.q).add(h.p).project(this.cam),[(s.x+1)/2*o,(1-s.y)/2*l])),f=!0;for(let m=0;m<4;m++){let[p,_]=u[m],[w,b]=u[(m+1)%4];(w-p)*(e-_)-(b-_)*(t-p)>6*Math.hypot(w-p,b-_)&&(f=!1)}if(f)return c;let d=(u[0][0]+u[2][0])/2,g=(u[0][1]+u[2][1])/2,v=Math.hypot(d-t,g-e);v<a&&(a=v,r=c)}return a<34?r:-1}pick(t){let e=this.held[this.me];e?.[t]&&(this.sel.has(t)?this.sel.delete(t):(this.sel.size>=3&&this.sel.delete([...this.sel][0]),this.sel.add(t)),e.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:[0,0,0,0]}),this.snd.card("draw",{at:.03,gain:.45}),this.own(this.me,.12,0))}hover(t){this.held[this.me]?.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:s===t?[1,.95,.8,.35]:[0,0,0,0]})}clearSel(){this.sel.clear(),(this.held[this.me]||[]).forEach(t=>t.tint=[0,0,0,0])}live(t){for(let e of Object.values(this.seats)){if(!e.alive)continue;let n=this.R(e),s=this.now===e.id;n.tap||={},e.fid=(e.fid??Ee(1.5,5))-t;let r=e.tapT>this.time?1:0;if(n.tap.R=(n.tap.R||0)+(r-(n.tap.R||0))*Math.min(1,t*6),e.fid>0)continue;e.fid=s?Ee(1.6,3.2):Ee(3,7);let a=Math.random();if(n.arms){a<.4&&(e.tapT=this.time+Ee(.9,1.8));continue}if(a<.45){this.habit(e,n),e.fid+=2;continue}let o=this.mode==="deck"&&this.held[e.id]?.length,l=c=>this.w(c).then(()=>{e.alive&&!this.cur&&(this.idle(e,.7),this.gaze(e,this.now||e.id))},()=>0);if(o&&e.up)n.look=[.16,.55],n.move("L",this.pose(e,"L",E(.1,.985,.27),E(-.24,.88,.28),E(-.08,.3,-1),"fan"),.6),n.to({lean:.11},.6),l(Ee(1.2,2));else if(a<.88){let c=this.ids.filter(h=>h!==e.id&&this.seats[h].alive);c.length&&this.gaze(e,c[Math.floor(Math.random()*c.length)]),l(Ee(1,1.8))}else n.to({side:Ee(-.07,.07),lean:Ee(-.05,.1),twist:Ee(-.08,.08)},.8),l(Ee(1.4,2.4))}}habit(t,e){let n=this.info[t.id]?.ch,s=this.time,r={falcon:1.5,camel:2.6,hyena:1.3,fennec:1.1}[n]||1.4;if(n==="falcon"){t.tapT=this.time+r;return}(this.eases||=[]).push(()=>{let a=this.time-s,o=a/r,l=o<1&&t.alive&&!this.cur,c=l?Math.sin(Math.PI*o)**.5:0;return n==="camel"?(e.v.jaw=.16*c*(.5-.5*Math.cos(a*7.5)),e.v.roll=th.camel.b[3]+.03*c*Math.sin(a*3.75)):n==="hyena"?(e.v.jaw=c*(.34+.16*Math.sin(a*27)),e.v.y=-.33+.007*c*Math.sin(a*27)):e.v.ear=c*.75*Math.sin(a*17),l})}frame(t){let e=t;if(t=Math.min(t,.3)*this.rate*(this.lite||1),document.hidden)return;for(let o=t;o>1e-6;o-=.034)this.step(Math.min(o,.034));let n=this.cam,s=this.cq,r=this.drag;if(!r.on&&!r.keep){let o=Math.exp(-e*4.5);r.x*=o,r.y*=o,r.man*=o}if(this.kick*=Math.exp(-e*7),this.camOnly(e),this.draw(),this.labels(),this.lite)return;let a=this.r.shadowMap;a.autoUpdate=!1,a.needsUpdate=!0,this.r.render(this.sc,n),this.pace(e)}grab(){let t=this.drag,e=1-t.man;t.x+=this.hd.yaw*e,t.y+=this.hd.pitch*e,t.man=1,t.on=t.keep=!0}letGo(){this.drag.keep=!1}camOnly(){let t=this.cam,e=this.cq;if(t.position.copy(e.p),this.view==="menu"){let a=Math.sin(this.time*.11)*.12;t.position.applyAxisAngle(Bf,a)}t.up.set(0,1,0),t.lookAt(e.l),this.halfH=Math.tan(e.f*Math.PI/360),this.halfW=this.halfH*this.asp;let n=this.kick*.012,s=this.time,r=this.hd;if(this.view==="play"){let a=this.shot("up"),o=this.base,l=new Nt().setFromRotationMatrix(new Lt().lookAt(a.p,a.l,Bf));o?(o.p.copy(a.p),o.q.copy(l)):this.base={p:a.p,q:l},this.clipOn&&this.base.q.multiply(Ft(r.pitch)),this.clipOn===2&&this.base.p.add(E(r.x,r.y,r.z));let c=Dt(r.up,-.1,1.1);t.position.lerp(a.p,c),t.quaternion.slerp(l,Dt(c,0,1)),t.position.add(E(r.x,r.y,r.z)),t.quaternion.premultiply(Ft(0,r.yaw*(1-this.drag.man))).multiply(Ft(r.pitch*(1-this.drag.man))).multiply(Ft(0,0,r.roll))}else this.base={p:t.position.clone(),q:t.quaternion.clone()};t.quaternion.premultiply(Ft(0,this.drag.x+Math.sin(s*61)*n)).multiply(Ft(this.drag.y+Math.sin(s*73)*n+Math.sin(s*.8)*.0022,Math.sin(s*.53)*.002)),t.fov!==e.f&&(t.fov=e.f),t.updateProjectionMatrix(),t.updateMatrixWorld()}step(t){this.time+=t;let e=this.waits.filter(s=>s.t<=this.time);if(e.length){this.waits=this.waits.filter(s=>s.t>this.time);for(let s of e)s.ok()}if(this.eases&&(this.eases=this.eases.filter(s=>s())),this.ct){let s=this.ct;s.t+=t;let r=xn.io(Dt(s.t/s.dur,0,1)),a=this.cq;a.p.lerpVectors(s.a.p,s.b.p,r),a.l.lerpVectors(s.a.l,s.b.l,r),a.f=Un(s.a.f,s.b.f,r),r>=1&&(this.ct=null)}if(this.view==="play"&&(this.cur||this.head(this.now&&this.now!==this.me?{yaw:this.yawTo(this.now)}:this.raise&&this.mode==="dice"?{roll:this.port?-.1:-.13,pitch:this.port?-.08:-.03,z:-.04}:{},4.5),this.live(t),this.spring(this.hd,{...this.hT,up:this.raise||this.lean||0},this.hW,t)),this.bigT?.(),this.oryx?.root.visible){let s=this.oryx;s.v.pitch=.36+Math.sin(this.time*3.1)*.07,s.v.side=Math.sin(this.time*1.55)*.05,s.update(t)}for(let s in this.lobbyR){let r=this.lobbyR[s];r.v.yaw=Math.sin(this.time*.5+r.root.position.x*3)*.18,r.update(t)}for(let s of Object.values(this.seats)){if(s.cup&&this.cup(s),s.fp&&s.fp.root.visible){let r=this.port?E(.2,1.02,-.4):E(.2,1.1,-.1);r.y-=.5*Dt((Math.abs(this.drag.x)-.12)/.5,0,1),s.fp.S.L.sh=r,s.fp.S.R.sh=E(-r.x,r.y,r.z),s.fp.update(t)}s.rig.root.visible&&s.rig.update(t),s.g.updateMatrixWorld(!0)}this.ringC.lerp(new Bt(this.ringT||16773336),1-Math.exp(-t*8)),this.ring.material.color.copy(this.ringC),this.arrow.material.color.copy(this.ringC);for(let s of this.cards)s.vis&&s.step(t);this.shotFx.update(t,this.cam);let n=this.dust.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-t*.012*(1+s%3);r<.85&&(r=2),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(this.time*.3+s)*t*.008)}n.needsUpdate=!0}contact(){let t=this.shade,e=new Lt,n=E(),s=new Nt,r=E(),a=0,o=(l,c,h,u,f,d,g)=>{a<40&&g>.02&&(t.setMatrixAt(a,e.compose(n.set(l,$t+.0012,h),Ft(0,d),E(u,1,f))),t.setColorAt(a++,this.dk.setScalar(g)))};if(this.view==="play"||this.view==="win"||this.view==="spec")for(let l of Object.values(this.seats)){let c=this.R(l);if(c.root.visible)for(let h of["handL","handR","foreL","foreR"]){let u=c.B[h],f=h[0]==="f";u.matrixWorld.decompose(n,s,r);let d=c.B[h.replace("fore","hand")];if(f){let v=E().setFromMatrixPosition(d.matrixWorld);n.lerp(v,.7),r.copy(v).sub(E().setFromMatrixPosition(u.matrixWorld))}else{let v=c.S[h[4]].hd;r.copy(v).applyQuaternion(s),n.addScaledVector(r,.07)}let g=n.y-$t;Math.hypot(n.x,n.z)<1.16&&o(n.x,g,n.z,f?.16:.2,f?.3:.31,Math.atan2(r.x,r.z),Dt(1-(g-.03)/.16,0,1)*.97)}if(!l.alive&&l.g.visible&&l.rig.root.visible&&(n.setFromMatrixPosition(l.rig.B.head.matrixWorld),o(n.x,0,n.z,.3,.34,l.a,Dt(1-(n.y-$t-.12)/.2,0,1)*.95)),l.gun&&!l.gunHeld){let h=l.gun.position;r.set(0,0,1).applyQuaternion(l.gun.quaternion),o(h.x,0,h.z,.15,.34,Math.atan2(r.x,r.z),.8)}l.cup&&o(l.cup.position.x,0,l.cup.position.z,.17,.17,0,Dt(1-(l.cup.position.y-$t)/.12,0,1)*.85);for(let h of l.bottles)o(h.position.x,0,h.position.z,.13,.13,0,Dt(1-(h.position.y-$t)/.1,0,1)*.8)}for(let l of[this.pile,...Object.values(this.held)])if(l?.length){let c=l[l.length>>1];c.vis&&c.p.y<$t+.05&&(r.set(0,1,0).applyQuaternion(c.q),o(c.p.x,0,c.p.z,.16,.19,Math.atan2(r.x,r.z),Dt(1-(c.p.y-$t-.01)/.04,0,1)*.8))}t.count=a,t.visible=a>0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}draw(){this.contact();let t=new Lt,e=E(),n=new Lt().makeScale(0,0,0),s=0;for(let a of this.cards)a.vis&&(this.cardM.setMatrixAt(s,t.compose(a.p,a.q,e.setScalar(a.s))),this.aF.setX(s,a.face),this.aT.setXYZW(s,...a.tint),this.aB.setX(s,a.b),s++);this.cardM.count=s,this.cardM.visible=s>0,this.cardM.instanceMatrix.needsUpdate=this.aF.needsUpdate=this.aT.needsUpdate=this.aB.needsUpdate=!0;let r=0;if(this.mode==="dice"&&!this.diceHide&&this.view!=="menu"&&this.view!=="lobby"){let a=[[0,0],[.025,.012],[-.022,.017],[.012,-.024],[-.017,-.018]],o={1:Ft(),6:Ft(Math.PI),2:Ft(-De),5:Ft(De),3:Ft(0,0,De),4:Ft(0,0,-De)};for(let l of Object.values(this.seats)){let c=this.dv?.[l.id],h=l.cup.userData.k;!c||!l.alive||Math.abs(h.r)+h.y+Math.abs(h.x)<.02||c.forEach((u,f)=>{this.dice.setMatrixAt(r++,t.compose(this.at(l.id,a[f][0],$t+.0108,.43+this.near(l)+a[f][1]),Ft(0,l.a+f*1.3).multiply(o[u]),E(1,1,1)))})}}this.dice.count=r,this.dice.visible=r>0,this.dice.instanceMatrix.needsUpdate=!0;for(let a of Object.values(this.seats))if(a.strip?.m.visible){let o=a.strip.m,l=xn.out(Dt((this.time-a.strip.t0)/.2,0,1));a.fp&&!this.third(a)?(o.position.copy(this.at(a.id,this.port?-.03:Dt(.27+(354+(innerWidth>2*innerHeight?50:0)-innerWidth/2)/innerHeight,.08,.36),$t+.004,this.port?.6:.76)),o.rotation.set(-De,0,0)):(o.position.copy(this.at(a.id,0,this.port&&Math.abs(Math.sin(a.a))<.1?1.09:.985,.46)),o.quaternion.copy(this.cam.quaternion));{let c=l*(this.port?this.third(a)?.9:.95:1.05);o.scale.set(c,c,1)}}}labels(){let t=[],e=this.r.domElement.clientWidth,n=this.r.domElement.clientHeight,s=E(),r=(a,o)=>{s.copy(o).project(this.cam),t.push({id:a,x:(s.x+1)/2*e,y:(1-s.y)/2*n,ok:s.z<1&&Math.abs(s.x)<(this.drag.man>.3?1.08:1.9)})};if(this.view==="lobby")for(let a in this.lobbyR){let o=this.lobbyR[a];r(o.id,E(o.root.position.x,-20.03,o.root.position.z+.15))}else if(this.view==="play"||this.view==="spec")for(let a of Object.values(this.seats))this.third(a)&&(r(a.id,this.at(a.id,0,a.alive?{fennec:1.8,camel:1.72}[this.info[a.id]?.ch]||1.68:1.12,a.alive?0:.5)),Math.abs(Math.sin(a.a))<.1&&(t.at(-1).mid=1));this.ui.labels(t)}pace(t){if(this.fixed||this.step2>1)return;if(this.calm>0){this.calm-=Math.min(t,.1),this.pn=this.pt=this.bad=0;return}if(t>.2||(this.pn=(this.pn||0)+1,this.pt=(this.pt||0)+t,this.pt<2))return;let e=this.fps=this.pn/this.pt;if(this.pn=this.pt=0,this.bad=e<48?(this.bad||0)+1:0,!(this.bad<3))if(this.bad=0,this.calm=4,this.step2=(this.step2||0)+1,this.step2===1){let n=this.spot.shadow;n.mapSize.set(1024,1024),n.map?.dispose(),n.map=null}else this.dpr>1.7&&(this.dpr=1.7,this.r.setPixelRatio(1.7),this.r.setSize(innerWidth,innerHeight,!1))}warm(t){let e=new Ge,n=this.sc,s=c=>(e.add(c),c),r=[],a=c=>{r.push([c,c.visible,c.frustumCulled]),c.visible=!0,c.frustumCulled=!1};for(let c of t||["falcon","camel","hyena","fennec"])s(new Gn(this.data[c],{mat:this.mat(c)}).root),s(new Gn(this.data[c],{arms:!0,mat:this.mat(c)}).root);for(let c of["gun","cup","bottle"])s(this.mesh(c));s(new se(new ve(.1,.1),Vf(this.stainT))),n.add(e),n.traverse(a);let o=[this.dice.count,this.cardM.count];this.dice.count=this.cardM.count=1;let l=new ze(60,1,.1,60);l.position.set(0,1.6,3.4),l.lookAt(0,.9,0),this.r.shadowMap.autoUpdate=!0,this.r.render(n,l),[this.dice.count,this.cardM.count]=o;for(let[c,h,u]of r)c.visible=h,c.frustumCulled=u;n.remove(e),e.traverse(c=>c.skeleton?.dispose())}};var go={tap:i=>i.noise(0,.025,2600,"bandpass",.25),select:i=>{i.noise(0,.05,3400,"bandpass",.3),i.tone(0,.05,620,760,.06,"triangle")},slide:i=>i.noise(0,.16,2400,"bandpass",.3,5200,.05),shuffle:i=>{for(let t=0;t<16;t++)i.noise(t*.045+i.r(.012),.035,3e3+i.r(1200),"bandpass",.22);i.thud(.8,.25)},deal:i=>{for(let t=0;t<5;t++)i.noise(t*.11,.08,2600,"bandpass",.3,4400),i.thud(t*.11+.07,.12)},slap:i=>{i.noise(0,.07,1800,"lowpass",.55),i.thud(0,.5)},flip:i=>{i.noise(0,.1,2800,"bandpass",.35,5200),i.thud(.1,.18)},dice:i=>{for(let t=0;t<13;t++)i.noise(t*.055+i.r(.025),.03,1500+i.r(1600),"bandpass",.5)},cup:i=>{i.thud(0,.7),i.noise(0,.06,900,"lowpass",.5)},turn:i=>{i.tone(0,.5,523,523,.12,"sine"),i.tone(.11,.6,784,784,.12,"sine")},tick:i=>i.noise(0,.02,4200,"bandpass",.45),liar:i=>{i.thud(0,.8),i.noise(0,.12,700,"lowpass",.3)},truth:i=>[523,659,784].forEach((t,e)=>i.tone(e*.09,.4,t,t,.13,"triangle")),lie:i=>[311,277,208].forEach((t,e)=>i.tone(e*.13,.42,t,t*.97,.16,"triangle")),spin:i=>{let t=0;for(let e=0;e<18;e++)i.noise(t,.018,3800,"bandpass",.4),t+=.028+e*.0035},cock:i=>{i.noise(0,.02,2600,"bandpass",.7),i.noise(.09,.03,1500,"bandpass",.8)},heart:i=>[0,.16,.9,1.06].forEach((t,e)=>i.tone(t,.16,62,44,e%2?.4:.6,"sine")),click:i=>{i.noise(0,.018,3200,"bandpass",.9),i.tone(0,.05,900,500,.1,"square",2200)},bang:i=>{i.noise(0,.5,5200,"lowpass",.7,220),i.noise(0,.05,7e3,"highpass",.3),i.tone(0,.4,130,34,.5,"sine"),i.noise(.08,1.3,900,"lowpass",.2,160)},drink:i=>{[0,.3,.62].forEach(t=>i.tone(t,.13,170,330,.3,"sine")),i.noise(0,.8,700,"lowpass",.08)},glass:i=>[2093,3136,4410].forEach((t,e)=>i.tone(e*.012,.45,t,t*.995,.09,"sine")),fall:i=>{i.thud(0,1),i.noise(0,.18,500,"lowpass",.6),i.thud(.14,.4)},win:i=>[392,494,587,784].forEach((t,e)=>{i.tone(e*.13,.7,t,t,.13,"triangle"),i.tone(e*.13,.7,t/2,t/2,.08,"sine")})},px={draw:[[.1,.17,.07],[.35,.21,.11],[.64,.18,.06],[.9,.19,.03]],land:[[1.17,.21,.05],[1.46,.2,.04],[1.74,.23,.05],[2.05,.2,.04],[2.33,.19,.03]],flip:[[2.6,.21,.07],[2.89,.18,.02],[3.15,.22,.06],[3.45,.19,.05]],fan:[[3.72,.46,.3],[4.26,.48,.32]],lay:[[4.82,.34,.04],[5.24,.33,.03],[5.65,.35,.05]],shuffle:[[6.08,.72,.166],[6.88,.824,.697]]},mx={draw:"slide",land:"slap",flip:"flip",fan:"slide",lay:"slide",shuffle:"shuffle"},u_=Object.keys(go);function zs(i,t,e){let n=i.sampleRate*2,s=zs.b?.sampleRate===i.sampleRate?zs.b:i.createBuffer(1,n,i.sampleRate);if(s!==zs.b){let c=s.getChannelData(0);for(let h=0;h<n;h++)c[h]=Math.random()*2-1;zs.b=s}let r=1+(Math.random()-.5)*.06,a=Math.max(e,i.currentTime),o=(c,h,u,f=.004)=>{let d=i.createGain();return d.gain.setValueAtTime(0,a+c),d.gain.linearRampToValueAtTime(u,a+c+f),d.gain.exponentialRampToValueAtTime(4e-4,a+c+Math.max(h,f+.01)),d.gain.linearRampToValueAtTime(0,a+c+Math.max(h,f+.01)+.01),d.connect(t),d},l={r:c=>Math.random()*c,noise(c,h,u,f,d,g,v){let m=i.createBufferSource(),p=i.createBiquadFilter();m.buffer=s,m.loop=!0,p.type=f,p.Q.value=f==="bandpass"?1.1:.7,p.frequency.setValueAtTime(u*r,a+c),g&&p.frequency.exponentialRampToValueAtTime(g,a+c+h),m.connect(p).connect(o(c,h,d,v)),m.start(a+c,Math.random()),m.stop(a+c+h+.1)},tone(c,h,u,f,d,g,v){let m=i.createOscillator();m.type=g,m.frequency.setValueAtTime(u*r,a+c),m.frequency.exponentialRampToValueAtTime(f*r,a+c+h);let p=m;if(v){let _=i.createBiquadFilter();_.type="lowpass",_.frequency.value=v,p=m.connect(_)}p.connect(o(c,h,d)),m.start(a+c),m.stop(a+c+h+.1)},thud:(c,h)=>l.tone(c,.13,150,55,h*.55,"sine")};return l}var gx=.1025,Hf=168.75556,sh=.26,mo=.08;function Gf({dir:i="assets/",ver:t="1",voices:e=[]}={}){let n,s,r,a,o=!1,l=!1,c=null,h=0,u=0,f=!1,d=null,g=0,v={},m=()=>{if(!n){n=new(globalThis.AudioContext||globalThis.webkitAudioContext),a=n.createGain(),a.gain.value=o?0:1;let P=n.createDynamicsCompressor();P.threshold.value=-8,P.ratio.value=12,a.connect(P).connect(n.destination),s=n.createGain(),s.connect(a),r=n.createGain(),r.gain.value=0,r.connect(a),l&&b();for(let A of e)w(A,44100);w("cards",44100).then(A=>{if(!A)return;let I=A.getChannelData(0),T=0;for(;T<I.length&&Math.abs(I[T])<.012;)T++;g=Math.min(.06,Math.max(0,T/A.sampleRate-gx)),d=A})}n.state!=="running"&&n.resume().catch(()=>{})},p=22050,_={},w=(P,A)=>_[P]||=fetch(`${i}${P}.mp3?v=${t}`).then(I=>{if(!I.ok)throw I.status;return I.arrayBuffer()}).then(I=>new Promise((T,y)=>new(globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext)(1,1,A).decodeAudioData(I,T,y))).catch(()=>(delete _[P],null)),b=async()=>{let P=await w("bar",p);if(!P||!l||c||!n)return;c=n.createBufferSource(),c.buffer=P,c.loop=!0,c.loopStart=.3,c.loopEnd=.3+Hf,c.connect(r);let A=r.gain;A.cancelScheduledValues(n.currentTime),A.setValueAtTime(0,n.currentTime),A.linearRampToValueAtTime(f?mo:sh,n.currentTime+2.5),c.start(0,.3+u),h=n.currentTime-u};return{wake:m,play(P,A=0){n?.state==="running"&&go[P]&&go[P](zs(n,s,n.currentTime+A))},card(P,{at:A=0,pan:I=0,gain:T=1}={}){if(n?.state!=="running")return;let y=d,x=px[P];if(!y){A<.3&&go[mx[P]](zs(n,s,n.currentTime+A));return}let C=Math.floor(Math.random()*x.length);x.length>1&&C===v[P]&&(C=(C+1)%x.length),v[P]=C;let[k,L,U]=x[C],Z=.95+Math.random()*.1,G=U/Z,nt=Math.max(0,G-A)*Z,V=n.currentTime+Math.max(0,A-G),Q=n.createBufferSource(),ot=n.createGain();if(Q.buffer=y,Q.playbackRate.value=Z,ot.gain.setValueAtTime(0,V),ot.gain.linearRampToValueAtTime(T*(.88+Math.random()*.24),V+.004),Q.connect(ot),I&&n.createStereoPanner){let vt=n.createStereoPanner();vt.pan.value=I,ot.connect(vt).connect(s)}else ot.connect(s);Q.start(V,g+k+nt,L-nt)},async say(P,A=0,I=1,T=0,y=0){if(n?.state!=="running")return;let x=await w(P,44100);if(!x)return;let C=n.createBufferSource(),k=n.createGain();if(C.buffer=x,k.gain.value=I,C.connect(k),n.createStereoPanner){let L=n.createStereoPanner();L.pan.value=A,k.connect(L).connect(s)}else k.connect(s);if(c){let L=r.gain,U=n.currentTime;L.setTargetAtTime(mo,U,.05),L.setTargetAtTime(f?mo:sh,U+(y||x.duration),.4)}return y?C.start(0,T,y):C.start(),y||x.duration},music(P){l=P,P?n&&b():c&&(u=(n.currentTime-h)%Hf,c.stop(),c=null)},duck(P){f=P,n&&c&&(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(P?mo:sh,n.currentTime,.25))},mute(P){o=P,n&&a.gain.setTargetAtTime(P?0:1,n.currentTime,.02)}}}var vx=["K","Q","A"],yx=(i,t)=>{for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i},vo=(i,t,e)=>{let n=i.order.length,s=i.order.indexOf(t);for(let r=1;r<=n;r++){let a=i.order[(s+r)%n];if(a!==t&&i.p[a].alive&&(!e||e(a)))return a}return null},Vs=i=>i.order.filter(t=>i.p[t].alive),xx=i=>t=>i.p[t].hand.length>0;function qf({mode:i="deck",players:t,rng:e=Math.random,onesWild:n=!1}){if(t.length<2||t.length>4||new Set(t).size!==t.length)throw Error("2 to 4 different players");let s={mode:i,onesWild:n,order:[...t],p:{},round:0,turn:null,last:null,table:null,phase:"show",winner:null,starter:t[Math.floor(e()*t.length)]};for(let r of t)s.p[r]={alive:!0,hand:[],shots:0,bullet:Math.floor(e()*6),bottles:2};return s}function yo(i,t=Math.random){if(i.phase!=="show")return null;if(i.round++,i.last=null,i.turn=i.starter,i.phase="turn",i.mode==="deck"){i.table=vx[Math.floor(t()*3)];let e=yx([..."KKKKKKQQQQQQAAAAAAJJ"],t);for(let n of i.order)i.p[n].hand=i.p[n].alive?e.splice(0,5):[]}else for(let e of i.order)i.p[e].hand=i.p[e].alive?Array.from({length:5},()=>1+Math.floor(t()*6)):[];return[{e:"deal",round:i.round,table:i.table,turn:i.turn}]}var rh=i=>i.phase==="turn"&&!!i.last&&(i.mode==="deck"?!Vs(i).some(t=>t!==i.turn&&i.p[t].hand.length):i.last.n>=Vs(i).length*5&&i.last.face===6),_x=(i,t,e)=>Number.isInteger(t)&&Number.isInteger(e)&&e>=1&&e<=6&&t>=1&&t<=Vs(i).length*5&&(!i.last||t>i.last.n||t===i.last.n&&e>i.last.face);function Wf(i,t,e){let n=i.last,s=[{e:"call",by:t,on:n.by,auto:!!e}],r;if(i.mode==="deck")r=n.cards.every(l=>l===i.table||l==="J"),s.push({e:"reveal",cards:[...n.cards],truth:r});else{let l={},c=0;for(let h of Vs(i))l[h]=[...i.p[h].hand],c+=l[h].filter(u=>u===n.face||i.onesWild&&u===1).length;r=c>=n.n,s.push({e:"reveal",hands:l,total:c,n:n.n,face:n.face,truth:r})}let a=r?t:n.by,o=i.p[a];if(i.mode==="deck"){let l=o.shots===o.bullet;o.shots++,o.alive=!l,s.push({e:"shot",who:a,shots:o.shots,dead:l})}else o.bottles--,o.alive=o.bottles>0,s.push({e:"drink",who:a,bottles:o.bottles,dead:!o.alive});return i.starter=o.alive?a:vo(i,a),Mx(i,s),s}function Mx(i,t){i.turn=null;let e=Vs(i);e.length<2?(i.phase="end",i.winner=e[0]??null,t.push({e:"end",winner:i.winner})):i.phase="show"}function ks(i,t,e){if(i.phase!=="turn"||i.turn!==t||!e||typeof e!="object")return null;if(e.t==="call")return i.last?Wf(i,t):null;if(rh(i))return null;let n=i.p[t];if(i.mode==="deck"&&e.t==="play"){let s=e.cards;if(!Array.isArray(s)||s.length<1||s.length>3||new Set(s).size!==s.length||!s.every(c=>Number.isInteger(c)&&c>=0&&c<n.hand.length))return null;let r=s.map(c=>n.hand[c]);n.hand=n.hand.filter((c,h)=>!s.includes(h)),i.last={by:t,cards:r,n:r.length};let a=[{e:"play",by:t,n:r.length,table:i.table,left:n.hand.length}],o=Vs(i).length===2,l=vo(i,t,xx(i));return!l||o&&!n.hand.length?a.concat(Wf(i,vo(i,t),!0)):(i.turn=l,a.push({e:"turn",who:l}),a)}return i.mode==="dice"&&e.t==="bid"&&_x(i,e.n,e.face)?(i.last={by:t,n:e.n,face:e.face},i.turn=vo(i,t),[{e:"bid",by:t,n:e.n,face:e.face},{e:"turn",who:i.turn}]):null}function ah(i){if(i.phase!=="turn")return null;if(rh(i))return ks(i,i.turn,{t:"call"});if(i.mode==="deck")return ks(i,i.turn,{t:"play",cards:[0]});let t=i.last;return ks(i,i.turn,t?t.face<6?{t:"bid",n:t.n,face:t.face+1}:{t:"bid",n:t.n+1,face:1}:{t:"bid",n:1,face:1})}function xo(i,t){return{mode:i.mode,onesWild:i.onesWild,round:i.round,phase:i.phase,turn:i.turn,table:i.table,winner:i.winner,last:i.last&&{by:i.last.by,n:i.last.n,...i.mode==="dice"&&{face:i.last.face}},hand:i.p[t]?[...i.p[t].hand]:[],mustCall:i.turn===t&&rh(i),players:i.order.map(e=>({id:e,alive:i.p[e].alive,count:i.p[e].hand.length,shots:i.p[e].shots,bottles:i.p[e].bottles}))}}function Xf(i,t=Math.random){if(i.mustCall)return{t:"call"};if(i.mode==="deck"){let o=i.hand.flatMap((c,h)=>c===i.table||c==="J"?[h]:[]),l=i.hand.flatMap((c,h)=>c===i.table||c==="J"?[]:[h]);return i.last&&t()<[0,.12,.3,.55][i.last.n]+o.length*.07?{t:"call"}:o.length&&t()<.7?{t:"play",cards:o.slice(0,1+Math.floor(t()*Math.min(3,o.length)))}:{t:"play",cards:(l.length?l:o).slice(0,t()<.75?1:2)}}let e=i.players.filter(o=>o.alive).length*5,n=o=>i.hand.filter(l=>l===o||i.onesWild&&l===1).length,s=o=>n(o)+(e-5)*(i.onesWild&&o!==1?1/3:1/6),r=i.last;if(r&&r.n>s(r.face)+.6+t()*1.4)return{t:"call"};let a=[];for(let o=1;o<=6;o++){let l=r?o>r.face?r.n:r.n+1:Math.max(1,Math.round(s(o))-1);l<=e&&a.push([s(o)-l+t()*.8,l,o])}return a.length?(a.sort((o,l)=>l[0]-o[0]),{t:"bid",n:a[0][1],face:a[0][2]}):{t:"call"}}var Hs=["falcon","camel","hyena","fennec"],ch=1,lh=["Rattle","Duke","Mirage","Sly","Copper","Velvet"],Fr=i=>(Array.from(String(i??"").normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu,"").replace(/\s+/g," ").trim()).slice(0,12).join("")||"Player").trim();function Zf({code:i,me:t,name:e,ch:n,fit:s=0,solo:r=!1,send:a,save:o=()=>{},now:l=()=>Date.now(),rng:c=Math.random,speed:h=1,saved:u=null}){let f=u||{code:i,me:t,solo:r,mode:"deck",ones:!1,seats:[],wait:[],s:null,seq:0,turnNo:0},d=null,g=null,v=null,m=0,p=new Set,_=!1,w=H=>f.seats.find(Y=>Y.id===H),b=()=>[...f.seats,...f.wait],P=()=>b().filter(H=>!H.bot&&H.on),A=H=>{let Y=f.seats.map(st=>st.ch);return Hs.includes(H)?H:Hs.find(st=>!Y.includes(st))||Hs[0]},I=()=>({code:f.code,host:f.me,mode:f.mode,ones:f.ones,solo:f.solo,playing:!!f.s,seats:f.seats.map(({id:H,name:Y,ch:st,fit:pt,bot:At,on:it})=>({id:H,name:Y,ch:st,fit:pt?1:0,bot:!!At,on:it})),wait:f.wait.map(({id:H,name:Y})=>({id:H,name:Y}))}),T=()=>o({...f,at:l()}),y=()=>Math.max(0,m-l())/h,x=H=>{for(let Y of P())a(Y.id,H(Y.id))},C=()=>{T(),x(H=>({t:"lobby",you:H,L:I()}))},k=H=>a(H,{t:"sync",you:H,L:I(),seq:f.seq,no:f.turnNo,v:f.s&&xo(f.s,H),left:d?30*1e3:y(),busy:!!d}),L=(H,Y)=>{clearTimeout(g),g=setTimeout(H,Math.max(0,Y))};function U(H){clearTimeout(v);let st=l();d=H.map(pt=>({e:pt,end:st+=Dr(pt,f.s.mode)*1e3*h})),p.clear(),f.seq++,f.s.phase==="turn"&&f.turnNo++,T(),x(pt=>({t:"ev",seq:f.seq,no:f.turnNo,ev:H,v:xo(f.s,pt),names:void 0})),Z()}let Z=()=>L(G,d[d.length-1].end-l());function G(){if(_)return;d=null,p.clear();let H=f.s;if(H){if(H.phase==="show")return U(yo(H,c));if(H.phase==="end")return Q();nt(30)}}function nt(H){m=l()+H*1e3*h,x(()=>({t:"clock",no:f.turnNo,left:H*1e3})),L(()=>{let Y=ah(f.s);Y&&U(Y)},H*1e3*h+400),V()}function V(){clearTimeout(v);let H=f.s;if(d||H?.phase!=="turn")return;let Y=w(H.turn),st=f.turnNo;if(!Y.bot&&Y.on)return;let pt=Y.bot?1500+c()*2300:Y.gone?2500:Math.max(1500,20*1e3-(l()-Y.off));v=setTimeout(()=>{if(_||f.turnNo!==st||d||!Y.bot&&Y.on)return;let At=ks(H,Y.id,Xf(xo(H,Y.id),c))||ah(H);At&&U(At)},pt*h)}function Q(){f.s=null,m=0;for(let H of f.wait){if(f.seats.length>=4){let Y=f.seats.findLastIndex(st=>st.bot);if(Y<0)break;f.seats.splice(Y,1)}f.seats.push({...H,ch:A(H.ch)}),H.in=1}f.wait=f.wait.filter(H=>!H.in),f.seats=f.seats.filter(H=>H.bot||H.on||H.id===f.me),C()}function ot(){f.s||f.seats.length<2||(f.s=qf({mode:f.mode,players:f.seats.map(H=>H.id),rng:c,onesWild:f.ones}),C(),U(yo(f.s,c)))}function vt(H,Y){if(Y.v!==ch)return"Refresh to update";let st=b().find(pt=>pt.id===H);if(st)st.on=!0,st.gone=0,Y.name&&!f.s&&(st.name=Fr(Y.name)),clearTimeout(st.id&&It.get(H));else if(st={id:H,name:Fr(Y.name),ch:Y.ch,fit:Y.fit?1:0,on:!0},f.s){if(f.seats.filter(pt=>!pt.bot).length+f.wait.length>=4)return"This table is full";f.wait.push(st)}else{if(f.seats.length>=4){let pt=f.seats.findLastIndex(At=>At.bot);if(pt<0)return"This table is full";f.seats.splice(pt,1)}st.ch=A(st.ch),f.seats.push(st)}}let It=new Map;function qt(H,Y){let st=b().find(pt=>pt.id===H);if(!(!st||!st.on&&!Y)){if(st.on=!1,st.off=l(),st.gone=Y?1:0,f.wait=f.wait.filter(pt=>pt.id!==H),f.s)V();else{let pt=()=>{!st.on&&!f.s&&(f.seats=f.seats.filter(At=>At!==st),C())};Y?pt():It.set(H,setTimeout(pt,20*1e3*h))}C(),J()}}function J(){if(!d)return;let H=l(),Y=d.findIndex(it=>it.end>H+150);if(Y<0)return;let st=P().filter(it=>p.has(it.id+":"+Y)).length,pt=P().length;if(!st||st<pt){st&&x(()=>({t:"votes",seq:f.seq,k:Y,h:st,n:pt}));return}let At=d[Y].end-H-250;if(At>0)for(let it=Y;it<d.length;it++)d[it].end-=At;x(()=>({t:"ff",seq:f.seq,k:Y})),Z()}function at(H,Y){if(_||!Y||typeof Y!="object")return;let st=b().find(At=>At.id===H),pt=H===f.me;if(st){if(Y.t==="hi"){k(H),C();return}if(Y.t==="sync")return k(H);if(Y.t==="act"){if(d||!f.s||Y.no!==f.turnNo)return;let At=ks(f.s,H,Y.a);At?U(At):k(H);return}if(Y.t==="skip"){d&&Y.seq===f.seq&&Number.isInteger(Y.k)&&(p.add(H+":"+Y.k),J());return}if(!f.s&&(Y.t==="ch"&&w(H)&&Hs.includes(Y.ch)&&(st.ch=Y.ch,C()),Y.t==="fit"&&w(H)&&(st.fit=Y.fit?1:0,C()),!!pt)){if(Y.t==="mode"&&["deck","dice"].includes(Y.mode)&&(f.mode=Y.mode,C()),Y.t==="ones"&&(f.ones=!!Y.on,C()),Y.t==="bot"&&f.seats.length<4){let At=f.seats.map(it=>it.name);f.seats.push({id:"b-"+Math.floor(c()*1e9).toString(36),name:lh.filter(it=>!At.includes(it))[Math.floor(c()*(lh.length-At.filter(it=>lh.includes(it)).length))],ch:A(),bot:!0,on:!0}),C()}if(Y.t==="kick"&&Y.id!==f.me){let At=w(Y.id);At&&(f.seats=f.seats.filter(it=>it!==At),At.bot||a(At.id,{t:"no",m:"The host removed you"}),C())}Y.t==="start"&&ot()}}}function yt(){for(let st of b())!st.bot&&st.id!==f.me&&(st.on=!1,st.off=l());let H=w(f.me);H&&(H.on=!0);let Y=f.s;if(!Y)return f.seats=f.seats.filter(st=>st.bot||st.on),C();if(f.seq++,Y.phase==="end")return Q();if(k(f.me),Y.phase==="show")return U(yo(Y,c));f.turnNo++,k(f.me),nt(30)}return u||f.seats.push({id:t,name:Fr(e),ch:A(n),fit:s?1:0,on:!0}),{hi:vt,drop:qt,msg:at,sync:k,resume:yt,pushLobby:C,back:Q,start:ot,get R(){return f},away:H=>x(()=>({t:"away",on:H})),stop(){_=!0,clearTimeout(g),clearTimeout(v);for(let H of It.values())clearTimeout(H)}}}var Jf=new URLSearchParams(location.search),_o=["localhost","127.0.0.1"].includes(location.hostname)?Jf.get("ps"):null,Kf="bluff-ksa-",Qf=()=>{if(!_o)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[i,t]=_o.split(":");return{host:i,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},$f=null,jf=()=>$f||=new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src="vendor/peerjs.min.js?v=1",e.onload=i,e.onerror=()=>{$f=null,t()},document.head.append(e)}),hh=i=>location.origin+location.pathname+"?r="+i+(_o?"&ps="+_o:""),fi=(Jf.get("r")||"").replace(/\D/g,"").slice(0,5),uh=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function td({room:i,onHi:t,onMsg:e,onDrop:n,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||jf().then(()=>{o||(a=new window.Peer(Kf+i,Qf()),a.on("open",()=>s("")),a.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let f=()=>{let d=r.get(u);r.delete(u),d?.id&&![...r.values()].some(g=>g.id===d.id)&&n(d.id)};u.on("data",d=>{let g=r.get(u);if(!(!g||!d||typeof d!="object")&&(g.at=Date.now(),d.t!=="p"))if(d.t==="hi"){let v=String(d.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(v))return;let m=uh(v);d.id=m;let p=t(m,d);if(p){u.send({t:"no",m:p});return}for(let[_,w]of[...r])_!==u&&w.id===m&&r.delete(_);g.id=m,e(m,d)}else if(d.t==="bye"){let v=g.id;g.id=null,v&&n(v,1)}else g.id&&e(g.id,d)}),u.on("close",f),u.on("error",f)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",u=>{if(u.type==="unavailable-id"){s("Setting up the table…");try{a.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("Weak connection, trying again…")}))}).catch(()=>{s("Weak connection, trying again…"),setTimeout(l,3e3)})};l();let c=(u,f)=>{try{u.open&&u.send(f)}catch{}},h=setInterval(()=>{for(let[u,f]of[...r])if(Date.now()-f.at>15e3){r.delete(u);try{u.close()}catch{}f.id&&![...r.values()].some(d=>d.id===f.id)&&n(f.id)}else c(u,{t:"p"})},4e3);return{to:(u,f)=>{for(let[d,g]of r)g.id===u&&c(d,f)},all:(u,f)=>{for(let[d,g]of r)g.id&&g.id!==f&&c(d,u)},close(){for(let u of r.keys())c(u,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function ed({room:i,hello:t,onMsg:e,onNet:n,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,u=(p=2500)=>{if(!c){if(l){if(p)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let _=a;a=null;try{_&&_.close()}catch{}if(h||!p)try{r&&r.destroy()}catch{}g()},p)}},f=()=>{h++,o=Date.now(),n(h>1?"Found the table but could not reach it. Try the same Wi-Fi as the host. Still trying…":"Slow connection, trying again…"),u()},d=p=>{if(!c){c=!0,clearInterval(v);try{r.destroy()}catch{}s(p)}},g=()=>{c||jf().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(Qf()),r.on("error",_=>{n(_.type==="peer-unavailable"?"Table not found yet. Check the code. Still trying…":"Weak connection, trying again…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let p=()=>{let _=r.connect(Kf+i,{reliable:!0,serialization:"json"});if(!_)return u();a=_,o=Date.now(),_.on("open",()=>{_.was=1,h=0,o=Date.now(),n(""),_.send({t:"hi",...t()})}),_.on("data",w=>{if(o=Date.now(),!(!w||w.t==="p")){if(w.t==="no")return d(w.m);if(w.t==="end")return d("The host closed this table.");e(w)}}),_.on("close",()=>{a===_&&!c&&!l&&(_.was&&n("Host is away…"),u())}),_.on("error",()=>{a===_&&!c&&!l&&!_.was&&f()})};r.open?p():r.once("open",p)}).catch(()=>{n("Weak connection, trying again…"),u()})},v=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return f();o&&Date.now()-o>14e3&&(o=Date.now(),n("Host is away…"),u())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&u(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),n("Joining the table…"),g(),{send:p=>{try{if(a?.open)return a.send(p),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>d(""),200)}}}var K=i=>document.querySelector(i),kr=["localhost","127.0.0.1"].includes(location.hostname),di=new URLSearchParams(location.search),Ie={get:(i,t)=>{try{return JSON.parse(localStorage.getItem("bluff-"+i))??t}catch{return t}},set:(i,t)=>{try{t===null?localStorage.removeItem("bluff-"+i):localStorage.setItem("bluff-"+i,JSON.stringify(t))}catch{}}},Sx=()=>"p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),i=>(i%36).toString(36)).join(""),Eo=Ie.get("id");/^p-[a-z0-9]{10,24}$/.test(Eo||"")||Ie.set("id",Eo=Sx());var ne=uh(Eo),Di={sound:!0,music:!0,buzz:!0,...Ie.get("opt",{})},rn=Gf({ver:Kc,voices:["falcon","camel","hyena","fennec"].flatMap(i=>["liar-"+i,"claim-"+i])}),bo=i=>{if(Di.buzz)try{navigator.vibrate?.(i)}catch{}},Se=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},O={L:null,v:null,seq:-1,no:-1,clock:null,q:[],run:!1,tableOf:null,ch:Ie.get("ch",Hs[Math.floor(Math.random()*4)]),fit:Ie.get("fit",0)?1:0,bid:{n:1,f:2},hov:-1},we=null,dn=null,ut=null,Oe="load",Or=null,zr=i=>{let t=[...O.L?.seats||[],...O.L?.wait||[]].find(e=>e.id===i);return t?t.name:""},Br=i=>i===ne?"You":zr(i);function pi(i){Oe=i,Xs(O.net||""),document.body.dataset.s=i;for(let t of document.querySelectorAll(".scr")){let e=t.id===i;t.hidden=!e}}var dd=null;function Co(i){let t=K("#"+i);dd=document.activeElement,t.showModal?t.showModal():t.setAttribute("open","")}var wo=()=>{for(let i of document.querySelectorAll("dialog[open]"))i.close();dd?.focus?.({preventScroll:!0})},nd;function qs(i,t=2600){let e=K("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(nd),nd=setTimeout(()=>e.classList.remove("on"),t)}var Xs=i=>{O.net=i,we&&Oe==="game"&&!(O.L?.seats||[]).some(e=>!e.bot&&e.id!==ne)&&(i=""),Oe==="waitS"&&(i="");let t=K("#net");t.textContent=i,t.hidden=!i};async function gh(){try{!Or&&navigator.wakeLock&&(Or=await navigator.wakeLock.request("screen"),Or.addEventListener("release",()=>Or=null))}catch{}}function fh({solo:i=!1,saved:t=null,name:e}){Ws(!0);let n=t?.code||String(1e4+crypto.getRandomValues(new Uint32Array(1))[0]%9e4),s=(r,a)=>{a=JSON.parse(JSON.stringify(a)),r===ne?queueMicrotask(()=>vh(a)):dn?.to(r,a)};if(we=Zf({code:n,me:ne,name:e,ch:O.ch,fit:O.fit,solo:i,saved:t,save:r=>Ie.set("host",r),send:s,speed:kr&&+di.get("speed")||1}),i||(dn=td({room:n,onHi:(r,a)=>we?.hi(r,a),onMsg:(r,a)=>{we?.msg(r,a)},onDrop:(r,a)=>we?.drop(r,a),onNet:Xs})),t)we.resume();else{if(i)for(let r=0;r<3;r++)we.msg(ne,{t:"bot"});we.pushLobby()}gh()}function pd(i,t){Ws(!0),O.code=i,Ie.set("join",{code:i,at:O.jAt=Date.now()});let e=!0;K("#wait").hidden=!1,K("#waitT").textContent="JOINING TABLE "+i,pi("waitS"),dn=ed({room:i,hello:()=>({id:Eo,name:t,ch:O.ch,fit:O.fit,v:ch}),onMsg:n=>{e=!1,vh(n)},onNet:n=>{Xs(n),e&&(K("#waitM").textContent=n||"Waiting for the host…")},onEnd:n=>{dn=null,Ie.set("join",null),Xs(""),md(),n&&(/update/i.test(n)&&(K("#upd").hidden=!1),qs(n,5e3))}}),gh()}var qn=i=>{we?we.msg(ne,i):dn&&!dn.send?.(i)&&qs("Not connected, one moment…")};function Ws(i){we&&(we.stop(),Ie.set("host",null)),we=null;let t=dn;dn=null;try{t?.close()}catch{}Gs=null,O.L=O.v=O.clock=null,O.seq=O.no=-1,O.q=[],O.run=!1,O.tableOf=null,Xs("");try{Or?.release()}catch{}i||(Ie.set("join",null),md())}function md(){pi("menu"),ut.menu(),an(),di.get("r")&&history.replaceState(null,"",location.pathname+(di.get("ps")?"?ps="+di.get("ps"):"")),di.delete("r")}var Gs=null,vh=i=>{if(Gs){Gs.push(i);return}let t=i.t!=="lobby"&&(i.L||O.L)&&ut.ready?ut.wear(i.L||O.L):null;if(!t)return id(i);Gs=[i];let e=()=>{let s=Gs;s&&(Gs=null,clearTimeout(n),s.forEach(id))},n=setTimeout(e,5e3);t.then(e)};function id(i){switch(i.L&&(O.L=i.L),dn&&O.code&&Date.now()-(O.jAt||0)>2e4&&Ie.set("join",{code:O.code,at:O.jAt=Date.now()}),kr&&(window.netlog||=[]).push(i),i.t){case"lobby":O.L.playing?Oe!=="game"?(pi("game"),O.v&&So()):(ut.names(O.L),Ui()):(O.run=!1,O.v&&(O.v=null,O.q=[],O.clock=null,O.seq=-1),ph());break;case"sync":if(O.seq=i.seq,O.no=i.no,!i.v){O.v=null,O.run=!1,O.q=[],ph();break}O.v=i.v,O.q=[],O.clock=i.busy||i.v.phase!=="turn"?null:{no:i.no,end:performance.now()+i.left},pi("game"),So();break;case"ev":if(O.seq>=0&&i.seq!==O.seq+1&&O.v){O.seq=i.seq,O.no=i.no,O.v=i.v,O.q=[],So();break}O.seq=i.seq,O.clock=null,O.q.push(i),Tx();break;case"clock":O.clock={no:i.no,end:performance.now()+i.left},an();break;case"ff":i.seq===O.seq&&ut.skip(i.k);break;case"votes":K("#skip span").textContent=`SKIP ${i.h}/${i.n}`;break;case"away":Xs(i.on?"Host is away…":"");break;case"no":{let t=dn;dn=null;try{t?.close()}catch{}Ws(),qs(i.m,5e3)}}}function So(){O.run=!1,ut.snap(O.v,O.L,ne),Ro(O.v.last?{by:O.v.last.by,n:O.v.last.n,face:O.v.last.face}:null),gd.table(O.v.table),K("#win").hidden=O.v.phase!=="end",Ui(),vd(),an()}async function Tx(){if(O.run){O.q.length&&(ut.rate=Math.max(ut.rate,5));return}for(O.run=!0;O.q.length;){if(O.q.length>2||document.hidden){let r=O.q[O.q.length-1];O.q=[],O.v=r.v,O.no=r.no,So(),O.run=!1;return}let i=O.q.shift(),t=ut.epoch;O.no=i.no,(i.ev[0].e==="deal"&&i.ev[0].round===1||!O.v||Oe!=="game")&&(ut.cut(),ut.leaveLobby(),ut.eases=[],pi("game"),K("#win").hidden=!0,ut.game(i.v,O.L,ne),O.shown=null,Ui(i.v));let n=ut.epoch;i.ev[0].e==="deal"&&Ro(null),O.v0=O.v,O.v=i.v,an();let s=await ut.run(i.ev,i.v,O.L);if(ut.epoch!==n)return;Ui(),vd()}O.run=!1,an()}var sd=0,rd=[40,40],ad=()=>{let i=performance.now();if(i-sd>500){sd=i;let t=K("#tab").getBoundingClientRect(),e=K("#gear").getBoundingClientRect();rd=[(t.width?t.right:20)+52,e.width?innerWidth-e.left+48:60]}return rd},gd={labels(i){let t=K("#labels");for(let s of t.children)s.dataset.ok=0;let e=innerWidth,n=Oe==="lobby";for(let s of i){let r=Qi[s.id];if(!r)continue;let a="-50%";if(!n){let o=e>innerHeight;if(o&&s.mid)s.x+=46,s.y=Math.max(74,s.y+44),a="0";else{let l=o?ad()[0]:40,c=o?ad()[1]:40;s.x=Math.max(l,Math.min(e-c,s.x)),s.y=Math.max(o?52:s.mid?K("#tab").hidden?142:176:s.x<e/2?150:172,s.y)}}r.dataset.ok=s.ok?1:0,r.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(${a},${Oe==="lobby"?"0":"-100%"})`}},table(i){O.tableOf=i,an()},deck(i){K("#deckis").hidden=!i,document.body.classList.toggle("dk",i)},claim(i,t,e){let n=K("#say");n.replaceChildren(Se("b","",Br(i)),Se("i","",i===ne?"CLAIM":"CLAIMS"),Se("strong","",`${t} x ${t>1?ih[e]:Pi[e]}`)),Mo(n,"fly"),setTimeout(()=>Ro({by:i,n:t}),900)},bid(i,t,e){let n=K("#say"),s=Se("strong","dice",t+" x ");s.insertAdjacentHTML("beforeend",Lr(e)),n.replaceChildren(Se("b","",i===ne?"Your bid":zr(i)+"’s bid"),s),Mo(n,"fly"),setTimeout(()=>Ro({by:i,n:t,face:e}),900)},liar(i,t,e){let n=K("#say");n.replaceChildren(Se("b","",e?"Last cards, automatic call":`${Br(i)} ${i===ne?"call":"calls"} ${t===ne?"you":zr(t)}`),Se("strong","liar","LIAR!")),n.style.setProperty("--sx",Math.sin(ut.seats[i]?.a||0)<-.5?"10%":"0%"),Mo(n,"slam"),bo([40,40,90])},verdict(i){let t=K("#verdict");if(i===null){t.hidden=!0;return}t.hidden=!1,t.textContent=i?"TRUTH":"LIE!",t.className=i?"ok":"no"},trigger(i,t){let e=K("#say");e.replaceChildren(Se("b","",t?`${Br(i)} ${i===ne?"drink":"drinks"}`:`${Br(i)} ${i===ne?"pull":"pulls"} the trigger`)),Mo(e,"low"),document.body.classList.toggle("danger",!0),setTimeout(()=>document.body.classList.remove("danger"),3600)},shots(i,t){(O.shown||={})[i]=t,Ui(),an()},bottles(i,t){(O.shownB||={})[i]=t,Ui()},poison(){bo([80,60,160])},bang(i){if(bo([160]),!i)return;let t=K("#flash");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},dead(i){Ui(),i===ne&&qs("You are out. Watch the rest from here.",3200)},win(i){K("#winN").textContent=zr(i),K("#winW").textContent=i===ne?"You are the last one standing":"Last one standing",K("#win").hidden=!1,K("#winI").textContent="",O.winAt=performance.now()+(10-.4)*1e3,an()}},Mo=(i,t)=>{i.className="",i.offsetWidth,i.className=t},Qi={};function Ui(i=O.v){let t=K("#labels"),e=Oe==="lobby",n=O.L;if(!n){t.replaceChildren(),Qi={};return}let s=n.seats.map(r=>r.id);for(let r in Qi)s.includes(r)||(Qi[r].remove(),delete Qi[r]);for(let r of n.seats){let a=Qi[r.id];a||(a=Qi[r.id]=Se("div","lab"),t.append(a));let o=i?.players.find(c=>c.id===r.id),l=Se("span","nm",r.name);if(a.replaceChildren(l),a.classList.toggle("off",!r.on&&!r.bot),a.classList.toggle("turn",!e&&i?.turn===r.id&&i.phase==="turn"),!r.on&&!r.bot&&l.append(Se("small",""," away")),e){if(a.classList.remove("dead"),r.id===n.host?l.prepend(Se("small","crown","HOST ")):r.bot&&l.append(Se("small",""," bot")),we&&r.id!==ne){let c=Se("button","kick","×");c.setAttribute("aria-label","Remove "+r.name),c.onclick=()=>qn({t:"kick",id:r.id}),a.prepend(c)}}else if(o){a.classList.toggle("dead",!o.alive&&!O.run||ut.seats[r.id]?.alive===!1);let c=Se("span","rv");if(i.mode==="deck"){let h=O.shown?.[r.id]??(O.run&&O.v0?O.v0.players.find(u=>u.id===r.id)?.shots??o.shots:o.shots);c.innerHTML=yh(h,20),c.append(`(${h}|6)`)}else{let h=O.shownB?.[r.id]??(O.run&&O.v0?O.v0.players.find(u=>u.id===r.id)?.bottles??o.bottles:o.bottles);c.innerHTML=Ax.repeat(h)}a.append(c)}}O.run||(O.shown=O.shownB=null)}var yh=(i,t)=>`<svg viewBox="-50 -50 100 100" width="${t}" height="${t}" aria-hidden="true"><circle r="46" fill="#e9dcc0"/><circle r="6" fill="#2a1a14"/>${[0,1,2,3,4,5].map(e=>{let n=e*Math.PI/3-Math.PI/2;return`<circle cx="${(Math.cos(n)*28).toFixed(1)}" cy="${(Math.sin(n)*28).toFixed(1)}" r="11.5" fill="${e<i?"#c8382a":"#2a1a14"}"/>`}).join("")}</svg>`,Ax='<svg viewBox="0 0 20 34" width="12" height="20" aria-hidden="true"><path d="M7 1h6v8c5 3 6 5 6 9v13c0 2-1 3-3 3H4c-2 0-3-1-3-3V18c0-4 1-6 6-9z" fill="#c9a62e"/><path d="M1 19h18v9H1z" fill="#2a1a14"/></svg>';function Ro(i){O.claim=i,an()}var Nn=()=>O.v?.phase==="turn"&&O.v.turn===ne&&!O.run&&O.clock?.no===O.no&&Oe==="game",Ex={},Cx=i=>Ex[i]||=Ff(i);function an(){if(Oe!=="game"||!O.v){document.body.classList.remove("my");return}let i=O.v,t=Nn(),e=i.mode==="deck",n=O.tableOf,s=i.players.find(l=>l.id===ne)?.alive;document.body.classList.toggle("my",t),document.body.classList.toggle("dice",!e);let r=K("#tab");r.hidden=K("#win").hidden===!1||(e?!n:!O.claim),e&&n?(K("#tabN").textContent=Pi[n]+"’S",K("#tabN").style.color={K:"#ff5b45",Q:"#ff5fd0",A:"#ffc23d"}[n],K("#tabT").hidden=!1,K("#tabI").src=Cx(n),K("#tabI").hidden=!1,K("#tabI").alt=Pi[n]):(K("#tabT").hidden=!0,K("#tabI").hidden=!0);let a=K("#tabC");if(!O.claim)a.replaceChildren(Se("span","","Waiting For"),Se("span","","First Claim"));else if(e)a.replaceChildren(Se("span","",Br(O.claim.by)),Se("i","",O.claim.by===ne?"CLAIM":"CLAIMS"),Se("b","",`${O.claim.n} x ${O.claim.n>1?ih[n]:Pi[n]}`));else{let l=Se("b","dice",O.claim.n+" x ");l.insertAdjacentHTML("beforeend",Lr(O.claim.face)),a.replaceChildren(Se("span","",O.claim.by===ne?"Your bid":zr(O.claim.by)+"’s bid"),l)}if(K("#act").hidden=!t||!e,K("#bid").hidden=!t||e,K("#mineR").hidden=!(e&&s)||!K("#win").hidden,e&&s){let l=i.players.find(c=>c.id===ne).shots;K("#mineR").innerHTML=yh(O.shown?.[ne]??(O.run&&O.v0?O.v0.players.find(c=>c.id===ne)?.shots??l:l),54)+"<span>YOU</span>"}let o=ut.sel.size;K("#throw").textContent=o?`THROW (${o})`:"PICK CARDS",K("#throw").disabled=!o||i.mustCall;for(let l of document.querySelectorAll(".liarB"))l.disabled=!i.last;K("#must").hidden=!(t&&i.mustCall),t&&!e&&yd(),K("#look").hidden=!(i.phase==="turn"&&s&&!O.run&&!t&&i.hand.length),K("#look").textContent=ut.lookOn||ut.raise&&!e?"HIDE":e?"LOOK AT CARDS":"LOOK AT DICE",K("#watch").hidden=!!s||i.phase==="end"||!!(O.run&&ut.seats[ne]?.alive),K("#watch").textContent=i.players.some(l=>l.id===ne)?"You are out, watching":"Watching. You join the next game"}var Po=()=>O.v.players.filter(i=>i.alive).length*5,dh=(i,t)=>i>=1&&i<=Po()&&t>=1&&t<=6&&(!O.v.last||i>O.v.last.n||i===O.v.last.n&&t>O.v.last.face);function vd(){let i=O.v;if(i?.mode!=="dice"||i.turn!==ne)return;let t=i.last;O.bid=t?t.face<6?{n:t.n,f:t.face+1}:{n:Math.min(Po(),t.n+1),f:6}:{n:1,f:i.hand[0]||2}}function yd(){let{n:i,f:t}=O.bid;K("#bn").textContent=i,K("#bf").innerHTML=Lr(t),K("#bf").setAttribute("aria-label","Face "+t),K("#place").disabled=!dh(i,t)||O.v.mustCall;let e=O.v.last?.n||1;K("#nUp").disabled=i>=Po(),K("#nDn").disabled=i<=e,K("#place").textContent=dh(i,t)?"PLACE BID":"BID HIGHER"}function Li(i,t){if(!Nn())return;let e=O.bid;e.n=Math.max(O.v.last?.n||1,Math.min(Po(),e.n+i)),e.f=(e.f-1+t+6)%6+1,rn.play("tap"),yd()}var Lo=i=>{Nn()&&(i.t==="play"&&(ut.sent=i.cards),O.clock=null,qn({t:"act",no:O.no,a:i}),an())},od=()=>{let i=[...ut.sel].sort((t,e)=>t-e);i.length&&Nn()&&Lo({t:"play",cards:i})},ld=()=>{O.v?.last&&Lo({t:"call"})},cd=()=>{dh(O.bid.n,O.bid.f)&&Lo({t:"bid",n:O.bid.n,face:O.bid.f})},hd=-1;function _n(){requestAnimationFrame(_n);let i=performance.now(),t=Math.min(.3,(i-_n.t)/1e3);if(_n.t=i,document.hidden)return;ut.frame(t);let e=K("#time"),n=O.clock;if(n&&Oe==="game"&&O.v?.phase==="turn"){let s=Math.max(0,Math.ceil((n.end-i)/1e3));e.hidden=!1,e.textContent!==String(s)&&(e.textContent=s,e.classList.toggle("low",s<=5),s<=5&&s!==hd&&O.v.turn===ne&&rn.play("tick"),hd=s)}else e.hidden=!0;if(K("#skip").hidden=!(ut.cur&&ut.cur.e.e!=="end"&&Oe==="game"&&ut.cur.end-ut.time>1&&ut.rate===1),ut.cur&&ut.cur.i+"/"+O.seq!==_n.k&&(_n.k=ut.cur.i+"/"+O.seq,K("#skip span").textContent="SKIP"),!K("#win").hidden){let s=Math.max(0,Math.ceil((O.winAt-i)/1e3))||0;K("#winI").textContent=s}Nn()!==_n.m&&(_n.m=Nn(),_n.m&&(rn.play("turn"),bo(30)),an())}_n.t=0;function ph(){let i=O.L;pi("lobby"),K("#win").hidden=!0,ut.lobby(i),Ui();let t=i.host===ne;for(let o of document.querySelectorAll("#modes button"))o.setAttribute("aria-pressed",o.dataset.m===i.mode),o.disabled=!t;K("#ones").hidden=i.mode!=="dice",K("#onesI").checked=i.ones,K("#onesI").disabled=!t,K("#start").hidden=!t,K("#start").disabled=i.seats.length<2,K("#start").textContent=i.seats.length<2?"NEED 1 MORE":"START",K("#hostw").hidden=t,K("#addbot").hidden=!t||i.seats.length>3,K("#inv").hidden=i.solo;let e=hh(i.code);K("#code").textContent=i.code,!i.solo&&K("#qr").dataset.u!==e&&(K("#qr").dataset.u=e,Ix(e));let n=i.seats.find(o=>o.id===ne)?.ch;for(let o of document.querySelectorAll("#cast button"))o.setAttribute("aria-pressed",o.dataset.c===n);n&&Ie.set("ch",O.ch=n);let s=()=>{Oe==="lobby"&&ut.room4(document.querySelector(".panel").getBoundingClientRect().top)};s(),requestAnimationFrame(s);let r=i.seats.find(o=>o.id===ne);r&&Ie.set("fit",O.fit=r.fit?1:0);let a=ut.wear(i);for(let o of document.querySelectorAll("#fit button")){let l=!!r&&+o.dataset.f==(r.fit?1:0);o.setAttribute("aria-pressed",l),o.toggleAttribute("aria-busy",!!(l&&r.fit&&a))}a?.then(()=>{Oe==="lobby"&&O.L&&ph()})}var Rx=i=>new Promise((t,e)=>{let n=Se("script");n.src=i,n.onload=t,n.onerror=e,document.head.append(n)});async function Ix(i){try{window.qrcode||await Rx("vendor/qrcode.js?v=1");let t=window.qrcode(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n=8,s=K("#qr"),r=s.getContext("2d");s.width=s.height=(e+6)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.fillStyle="#1a0f0c";for(let a=0;a<e;a++)for(let o=0;o<e;o++)t.isDark(a,o)&&r.fillRect((o+3)*n,(a+3)*n,n,n)}catch{K("#qr").hidden=!0}}async function Px(){let i=hh(O.L.code);try{navigator.share&&/iPhone|iPad|Android/i.test(navigator.userAgent)?await navigator.share({title:"Bluff Room",url:i}):(await navigator.clipboard.writeText(i),qs("Link copied"))}catch(t){t?.name!=="AbortError"&&qs(i,6e3)}}var mh=null;function To(i){mh=i,K("#askT").textContent={host:"Create a table",join:"Join a table",bots:"Play vs bots"}[i],K("#askC").hidden=i!=="join",K("#nameI").value=Ie.get("name",""),K("#codeI").value=fi||"",K("#askE").textContent="",K("#askGo").textContent={host:"CREATE",join:"TAKE A SEAT",bots:"DEAL ME IN"}[i];let t=matchMedia("(pointer:coarse)").matches;K("#askGo").autofocus=t,Co("ask"),t||K("#nameI").focus()}function Lx(i){i?.preventDefault();let t=K("#nameI").value.trim();if(!t){K("#askE").textContent="Type your name first.",K("#nameI").focus();return}let e=Fr(t),n=K("#codeI").value.replace(/[٠-٩]/g,r=>"٠١٢٣٤٥٦٧٨٩".indexOf(r)).replace(/\D/g,"");if(mh==="join"&&n.length!==5){K("#askE").textContent="The code has 5 numbers.",K("#codeI").focus();return}Ie.set("name",e),document.activeElement?.blur?.(),wo();let s=mh;Io(()=>{s==="host"&&fh({name:e}),s==="bots"&&fh({name:e,solo:!0}),s==="join"&&pd(n,e)})}function Dx(){addEventListener("pointerdown",()=>rn.wake(),{capture:!0}),addEventListener("touchend",()=>rn.wake(),{capture:!0,passive:!0}),document.addEventListener("visibilitychange",()=>{we&&!we.R.solo&&we.away(document.hidden),document.hidden||(rn.wake(),_n.t=performance.now(),(we||dn)&&(gh(),we?we.sync(ne):qn({t:"sync"})))}),addEventListener("pagehide",()=>{we&&!we.R.solo&&we.away(!0)});for(let s of["contextmenu","gesturestart","dblclick","selectstart","dragstart"])document.addEventListener(s,r=>{/^INPUT$/.test(r.target.tagName)||r.preventDefault()});document.addEventListener("click",s=>{let r=s.target.closest?.("[data-do]");if(!r||r.disabled)return;let a=r.dataset.do;["liar","throw","place"].includes(a)||rn.play("tap"),{host:()=>To("host"),join:()=>To("join"),bots:()=>To("bots"),how:()=>_d(O.L?.mode||"deck"),set:()=>{let o=!we?.R.solo&&O.L?.code;K("#setC").hidden=!o,K("#setN").textContent=o||"",Co("set")},shut:wo,leave:()=>{Oe==="game"||O.L?.seats.length>1?Co("bye"):Ws()},really:()=>{wo(),Ws()},copy:Px,bot:()=>qn({t:"bot"}),start:()=>qn({t:"start"}),throw:od,liar:ld,place:cd,look:()=>{ut.lookOn=!(ut.mode==="dice"?ut.raise:ut.lookOn),ut.lift(ut.lookOn),an()},skip:()=>{ut.cur&&qn({t:"skip",seq:O.seq,k:ut.cur.i}),r.blur()},reload:()=>location.replace(location.pathname+"?u="+Date.now()+(fi?"&r="+fi:"")),cancel:()=>Ws(),nUp:()=>Li(1,0),nDn:()=>Li(-1,0),fUp:()=>Li(0,1),fDn:()=>Li(0,-1)}[a]?.()});for(let s of document.querySelectorAll("#modes button"))s.onclick=()=>{rn.play("select"),qn({t:"mode",mode:s.dataset.m})};K("#onesI").onchange=s=>qn({t:"ones",on:s.target.checked}),K("#askF").onsubmit=Lx;for(let s of document.querySelectorAll("#cast button"))s.onclick=()=>{rn.play("select"),qn({t:"ch",ch:s.dataset.c})};for(let s of document.querySelectorAll("#fit button"))s.onclick=()=>{rn.play("select"),qn({t:"fit",fit:+s.dataset.f})};for(let s of["sound","music","buzz"]){let r=K("#o-"+s);r.checked=Di[s],r.onchange=()=>{Di[s]=r.checked,Ie.set("opt",Di),xd()}}navigator.vibrate||(K("#o-buzz").closest("label").hidden=!0);let i=K("#cv"),t=null;i.addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,dx:ut.drag.x,dy:ut.drag.y,m:0,id:s.pointerId};try{i.setPointerCapture(s.pointerId)}catch{}}),i.addEventListener("pointermove",s=>{if(!t){if(s.pointerType==="mouse"&&Nn()&&ut.mode==="deck"){let o=ut.hit(s.clientX,s.clientY);o!==O.hov&&(O.hov=o,ut.hover(o)),i.style.cursor=o>=0?"pointer":""}return}if(s.pointerId!==t.id)return;let r=s.clientX-t.x,a=s.clientY-t.y;if(t.m=Math.max(t.m,Math.hypot(r,a)),t.m>9&&Oe==="game"){let o=ut.drag;o.on||(ut.grab(),t.dx=o.x,t.dy=o.y);let l=(c,h)=>Math.max(-h,Math.min(h,c));o.x=l(t.dx-r*.0042,1.4),o.y=l(t.dy-a*.003,.42)}});let e=s=>{if(!t||s.pointerId!==t.id)return;let r=t;if(t=null,ut.drag.on=!1,r.m<=9&&s.type==="pointerup"&&Nn()&&ut.mode==="deck"&&!O.v.mustCall){let a=ut.hit(s.clientX,s.clientY);a>=0&&(ut.pick(a),an())}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),document.addEventListener("touchmove",s=>{s.target.closest?.(".scroll")||s.preventDefault()},{passive:!1}),addEventListener("keydown",s=>{if(document.querySelector("dialog[open]")||Oe!=="game"||s.repeat&&!/^(Arrow|Key[AD])/.test(s.code))return;let r=s.code,a=ut.mode==="deck",o=O.v?.hand.length||0;if(r==="Space"&&!(Nn()&&a)){s.preventDefault(),K("#look").hidden||K("#look").click();return}Nn()&&(a?r==="KeyA"||r==="ArrowLeft"?(O.hov=(Math.max(O.hov,0)-1+o)%o,ut.hover(O.hov)):r==="KeyD"||r==="ArrowRight"?(O.hov=(O.hov+1)%o,ut.hover(O.hov)):r==="Space"?(s.preventDefault(),O.hov>=0&&!O.v.mustCall&&(ut.pick(O.hov),an())):r==="KeyE"&&od():((r==="KeyW"||r==="ArrowUp")&&Li(1,0),(r==="KeyS"||r==="ArrowDown")&&Li(-1,0),(r==="KeyA"||r==="ArrowLeft")&&Li(0,-1),(r==="KeyD"||r==="ArrowRight")&&Li(0,1),r==="KeyE"&&cd()),r==="KeyQ"&&ld())});let n=()=>{ut.foot=0,ut.resize(innerWidth,innerHeight),Oe==="lobby"&&ut.room4(document.querySelector(".panel").getBoundingClientRect().top)};addEventListener("resize",n),addEventListener("orientationchange",()=>setTimeout(n,250));for(let s of document.querySelectorAll("dialog"))s.addEventListener("click",r=>{r.target===s&&wo()})}function xd(){rn.mute(!Di.sound),rn.music(Di.music&&Di.sound)}var ud=i=>i.classList.toggle("more",i.scrollHeight-i.scrollTop-i.clientHeight>6);function _d(i){for(let e of document.querySelectorAll(".howp"))e.hidden=e.dataset.m!==i;for(let e of document.querySelectorAll("#howT button"))e.setAttribute("aria-pressed",e.dataset.h===i),e.onclick=()=>_d(e.dataset.h);K("#how").open||Co("how");let t=K("#how .scroll");t.scrollTop=0,t.onscroll=()=>ud(t),ud(t)}function Ux(){for(let i of document.querySelectorAll("canvas[data-card]"))i.width=256,i.height=364,ho(i.getContext("2d"),i.dataset.card);for(let i of document.querySelectorAll("[data-die]"))i.innerHTML=Lr(+i.dataset.die);for(let i of document.querySelectorAll("[data-cyl]"))i.innerHTML=yh(+i.dataset.cyl,84);K("#deckis").replaceChildren(Se("b","","Deck Contains"),...["K","Q","A","J"].map((i,t)=>{let e=Se("span","",`${t<3?6:2} x ${Pi[i]}`);return e.style.color=i==="J"?"#8fe0b8":{K:"#ff7a62",Q:"#ff86da",A:"#ffcf5e"}[i],e.style.animationDelay=.25+t*.55+"s",e}))}var fd=null,Md=0,Ao=null,bd=3701623,wd=()=>fd||=ut.people(i=>{Md=i,Ao&&(K("#bar").style.transform=`scaleX(${Math.min(1,i/bd)})`)}).then(()=>{for(let i of document.querySelectorAll("#cast button"))i.querySelector("img").src=ut.portrait(i.dataset.c);ut.setView("menu",0),xd()}).catch(i=>{throw fd=null,i});async function Io(i){if(ut.ready)return i();Ao=i,K("#loadM").textContent="Waking the players…",K("#retry").hidden=!0,K("#bar").parentElement.hidden=!1,K("#bar").style.transform=`scaleX(${Math.min(1,Md/bd)})`,pi("load");try{await wd(),Ao===i&&(Ao=null,i())}catch(t){console.error(t),K("#loadM").textContent="Some files did not arrive. Check the connection and try again.",K("#bar").parentElement.hidden=!0,K("#retry").hidden=!1,K("#retry").onclick=()=>Io(i)}}async function Nx(){let i=K("#bar"),t=(r,a)=>{console.error(r),K("#loadM").textContent=a,K("#retry").hidden=!1,i.parentElement.hidden=!0};K("#retry").onclick=()=>location.reload(),Ux();try{ut=new po(K("#cv"),gd,rn)}catch(r){return t(r,"This browser could not start 3D graphics. Update it or try another one.")}kr&&di.get("dpr")&&(ut.dpr=+di.get("dpr"),ut.fixed=1),kr&&di.get("lite")&&(ut.lite=+di.get("lite")),K("#cv").addEventListener("webglcontextlost",r=>{r.preventDefault(),pi("load"),t(r,"The graphics stopped. Tap to come back to your seat.")});try{await ut.load(r=>{i.style.transform=`scaleX(${Math.min(1,r/152e4)})`})}catch(r){return t(r,"Some files did not arrive. Check the connection and try again.")}Dx(),rn.mute(!Di.sound),ut.menu(),ut.setView("menu",0),wd().catch(()=>{}),requestAnimationFrame(r=>{_n.t=r,_n()});let e=Ie.get("host"),n=Ie.get("join"),s=r=>r&&Date.now()-r.at<15*6e4;if(s(e)&&(!fi||fi===e.code)){Io(()=>fh({solo:e.solo,saved:e,name:Ie.get("name")}));return}Ie.set("host",null),pi("menu"),s(n)&&(!fi||n.code===fi)&&Ie.get("name")?Io(()=>pd(n.code,Ie.get("name"))):fi&&To("join")}kr&&(window.B={G:O,me:ne,act:Lo,got:vh,get H(){return we},get N(){return dn},get stage(){return ut},get screen(){return Oe},mine:Nn});Nx();
