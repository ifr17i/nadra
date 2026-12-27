var Df=0,Yc=1,Uf=2;var au=1,sc=2,Vn=3,mi=0,Je=1,Gn=2,di=0,ps=1,gi=2,Zc=3,$c=4,Nf=5,Di=100,Ff=101,Of=102,Bf=103,zf=104,kf=200,Vf=201,Hf=202,Gf=203,Go=204,Wo=205,Wf=206,qf=207,Xf=208,Yf=209,Zf=210,$f=211,Jf=212,Kf=213,Qf=214,qo=0,Xo=1,Yo=2,xs=3,Zo=4,$o=5,Jo=6,Ko=7,ou=0,jf=1,td=2,pi=0,ed=1,nd=2,id=3,sd=4,rd=5,rc=6,ad=7,Jc="attached",od="detached",lu=300,ys=301,_s=302,Qo=303,jo=304,Na=306,Oi=1e3,Ni=1001,tl=1002,sn=1003,ld=1004;var Cr=1005;var Rn=1006,lo=1007;var Fi=1008;var Yn=1009,cu=1010,hu=1011,Qs=1012,ac=1013,Bi=1014,_n=1015,lr=1016,oc=1017,lc=1018,Ms=1020,uu=35902,fu=1021,du=1022,ln=1023,pu=1024,mu=1025,ms=1026,bs=1027,cc=1028,hc=1029,gu=1030,uc=1031;var fc=1033,ia=33776,sa=33777,ra=33778,aa=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,vl=37817,xl=37818,yl=37819,_l=37820,Ml=37821,oa=36492,bl=36494,wl=36495,vu=36283,Sl=36284,Tl=36285,Al=36286;var la=2300,El=2301,co=2302,Kc=2400,Qc=2401,jc=2402;var cd=3200,hd=3201;var xu=0,ud=1,ui="",Re="srgb",Es="srgb-linear",Fa="linear",ce="srgb";var Zi=7680;var th=519,fd=512,dd=513,pd=514,yu=515,md=516,gd=517,vd=518,xd=519,Cl=35044;var eh="300 es",Wn=2e3,ca=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ho=Math.PI/180,ha=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function yd(i,t){return(i%t+t)%t}function uo(i,t,e){return(1-e)*i+e*t}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],M=s[1],S=s[4],b=s[7],L=s[2],E=s[5],I=s[8];return r[0]=a*v+o*M+l*L,r[3]=a*m+o*S+l*E,r[6]=a*d+o*b+l*I,r[1]=c*v+u*M+h*L,r[4]=c*m+u*S+h*E,r[7]=c*d+u*b+h*I,r[2]=f*v+p*M+g*L,r[5]=f*m+p*S+g*E,r[8]=f*d+p*b+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=e*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fo.makeScale(t,e)),this}rotate(t){return this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fo=new Wt;function _u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=ua("canvas");return i.style.display="block",i}var nh={};function $s(i){i in nh||(nh[i]=!0,console.warn(i))}function Md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?Fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ih=[.64,.33,.3,.6,.15,.06],sh=[.2126,.7152,.0722],rh=[.3127,.329],ah=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Es]:{primaries:ih,whitePoint:rh,transfer:Fa,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:sh,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:ih,whitePoint:rh,transfer:ce,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:sh,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});var $i,Rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=ua("canvas")),$i.width=t.width,$i.height=t.height;let n=$i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sd=0,fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Td=0,Ne=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Rn,a=Fi,o=ln,l=Yn,c=i.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=qn(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=lu;Ne.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(p+1)/2,L=(d+1)/2,E=(u+f)/4,I=(h+v)/4,C=(g+m)/4;return S>b&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=I/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=C/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=I/r,s=C/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},da=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==f||c!==p||u!==g){let m=1-o,d=l*f+c*p+u*g+h*v,M=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let L=Math.sqrt(S),E=Math.atan2(L,d*M);m=Math.sin(m*E)/L,o=Math.sin(o*E)/L}let b=o*M;if(l=l*m+f*b,c=c*m+p*b,u=u*m+g*b,h=h*m+v*b,m===1-o){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*p-c*f,t[e+1]=l*g+u*f+c*h-o*p,t[e+2]=c*g+u*p+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mo.copy(this).projectOnVector(t),this.sub(mo)}reflect(t){return this.sub(mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mo=new B,lh=new Xt,In=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Ir.subVectors(this.max,ks),Ji.subVectors(t.a,ks),Ki.subVectors(t.b,ks),Qi.subVectors(t.c,ks),ri.subVectors(Ki,Ji),ai.subVectors(Qi,Ki),Ai.subVectors(Ji,Qi);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Ai.z,Ai.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Ai.z,0,-Ai.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Ai.y,Ai.x,0];return!go(e,Ji,Ki,Qi,Ir)||(e=[1,0,0,0,1,0,0,0,1],!go(e,Ji,Ki,Qi,Ir))?!1:(Pr.crossVectors(ri,ai),e=[Pr.x,Pr.y,Pr.z],go(e,Ji,Ki,Qi,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new B,new B,new B,new B,new B,new B,new B,new B],vn=new B,Rr=new In,Ji=new B,Ki=new B,Qi=new B,ri=new B,ai=new B,Ai=new B,ks=new B,Ir=new B,Pr=new B,Ei=new B;function go(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ad=new In,Vs=new B,vo=new B,Pn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ad.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(vo)),this.expandByPoint(Vs.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new B,xo=new B,Lr=new B,oi=new B,yo=new B,Dr=new B,_o=new B,js=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(xo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=oi.dot(this.direction),l=-oi.dot(Lr),c=oi.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xo).addScaledVector(Lr,f),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){yo.subVectors(e,t),Dr.subVectors(n,t),_o.crossVectors(yo,Dr);let a=this.direction.dot(_o),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,t);let l=o*this.direction.dot(Dr.crossVectors(oi,Dr));if(l<0)return null;let c=o*this.direction.dot(yo.cross(oi));if(c<0||l+c>a)return null;let u=-o*oi.dot(_o);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class i{constructor(t,e,n,s,r,a,o,l,c,u,h,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,u,h,f,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,g=c*u,v=c*h;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,g=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=g*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+g,e[10]=f-v*h}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Cd)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),li.crossVectors(n,en),li.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),li.crossVectors(n,en)),li.normalize(),Ur.crossVectors(en,li),s[0]=li.x,s[4]=Ur.x,s[8]=en.x,s[1]=li.y,s[5]=Ur.y,s[9]=en.y,s[2]=li.z,s[6]=Ur.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],M=n[3],S=n[7],b=n[11],L=n[15],E=s[0],I=s[4],C=s[8],y=s[12],x=s[1],R=s[5],H=s[9],P=s[13],N=s[2],Z=s[6],G=s[10],nt=s[14],k=s[3],it=s[7],ct=s[11],xt=s[15];return r[0]=a*E+o*x+l*N+c*k,r[4]=a*I+o*R+l*Z+c*it,r[8]=a*C+o*H+l*G+c*ct,r[12]=a*y+o*P+l*nt+c*xt,r[1]=u*E+h*x+f*N+p*k,r[5]=u*I+h*R+f*Z+p*it,r[9]=u*C+h*H+f*G+p*ct,r[13]=u*y+h*P+f*nt+p*xt,r[2]=g*E+v*x+m*N+d*k,r[6]=g*I+v*R+m*Z+d*it,r[10]=g*C+v*H+m*G+d*ct,r[14]=g*y+v*P+m*nt+d*xt,r[3]=M*E+S*x+b*N+L*k,r[7]=M*I+S*R+b*Z+L*it,r[11]=M*C+S*H+b*G+L*ct,r[15]=M*y+S*P+b*nt+L*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*h-s*c*h-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+e*c*h-e*o*p-r*a*h+n*a*p+r*o*u-n*c*u)+d*(-s*o*u-e*l*h+e*o*f+s*a*h-n*a*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],M=h*m*c-v*f*c+v*l*p-o*m*p-h*l*d+o*f*d,S=g*f*c-u*m*c-g*l*p+a*m*p+u*l*d-a*f*d,b=u*v*c-g*h*c+g*o*p-a*v*p-u*o*d+a*h*d,L=g*h*l-u*v*l-g*o*f+a*v*f+u*o*m-a*h*m,E=e*M+n*S+s*b+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=M*I,t[1]=(v*f*r-h*m*r-v*s*p+n*m*p+h*s*d-n*f*d)*I,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*I,t[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*p-n*l*p)*I,t[4]=S*I,t[5]=(u*m*r-g*f*r+g*s*p-e*m*p-u*s*d+e*f*d)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*I,t[7]=(a*f*r-u*l*r+u*s*c-e*f*c-a*s*p+e*l*p)*I,t[8]=b*I,t[9]=(g*h*r-u*v*r-g*n*p+e*v*p+u*n*d-e*h*d)*I,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*d+e*o*d)*I,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*p-e*o*p)*I,t[12]=L*I,t[13]=(u*v*s-g*h*s+g*n*f-e*v*f-u*n*m+e*h*m)*I,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*I,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*f+e*o*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,g=r*h,v=a*u,m=a*h,d=o*h,M=l*c,S=l*u,b=l*h,L=n.x,E=n.y,I=n.z;return s[0]=(1-(v+d))*L,s[1]=(p+b)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(f+d))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+S)*I,s[9]=(m-M)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let c=1/r,u=1/a,h=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===Wn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ca)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),f=(e+t)*c,p=(n+s)*u,g,v;if(o===Wn)g=(a+r)*h,v=-2*h;else if(o===ca)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new B,xn=new Ut,Ed=new B(0,0,0),Cd=new B(1,1,1),li=new B,Ur=new B,en=new B,ch=new Ut,hh=new Xt,Ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hh.setFromEuler(this),this.setFromQuaternion(hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rd=0,uh=new B,ts=new Xt,Bn=new Ut,Nr=new B,Hs=new B,Id=new B,Pd=new Xt,fh=new B(1,0,0),dh=new B(0,1,0),ph=new B(0,0,1),mh={type:"added"},Ld={type:"removed"},es={type:"childadded",child:null},Mo={type:"childremoved",child:null},Ce=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Ke,n=new Xt,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Wt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return uh.copy(t).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Hs,Nr,this.up):Bn.lookAt(Nr,Hs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Bn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mh),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mh),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new B(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new B,zn=new B,bo=new B,kn=new B,ns=new B,is=new B,gh=new B,wo=new B,So=new B,To=new B,Ao=new ve,Eo=new ve,Co=new ve,fi=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),zn.subVectors(n,e),bo.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(zn),l=yn.dot(bo),c=zn.dot(zn),u=zn.dot(bo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(a,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ao.setScalar(0),Eo.setScalar(0),Co.setScalar(0),Ao.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),Co.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ao,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(Co,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),zn.subVectors(t,e),yn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),yn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),wo.subVectors(t,n);let l=ns.dot(wo),c=is.dot(wo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,s);let u=ns.dot(So),h=is.dot(So);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ns,a);To.subVectors(t,r);let p=ns.dot(To),g=is.dot(To);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(is,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return gh.subVectors(r,s),o=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(gh,o);let d=1/(m+v+f);return a=v*d,o=f*d,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=yd(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ro(a,r,t+1/3),this.g=Ro(a,r,t),this.b=Ro(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return jt.fromWorkingColorSpace(He.copy(this),t),Math.round(Ze(He.r*255,0,255))*65536+Math.round(Ze(He.g*255,0,255))*256+Math.round(Ze(He.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Re){jt.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Fr);let n=uo(ci.h,Fr.h,e),s=uo(ci.s,Fr.s,e),r=uo(ci.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Vt;Vt.NAMES=Mu;var Dd=0,Zn=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=qn(),this.name="",this.blending=ps,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends Zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new B,Or=new Yt,$t=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cl&&(t.usage=this.usage),t}};var ma=class extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ga=class extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ud=0,on=new Ut,Io=new Ce,ss=new B,nn=new In,Gs=new In,Ue=new B,be=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_u(t)?ga:ma)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(nn.min,Gs.min),nn.expandByPoint(Ue),Ue.addVectors(nn.max,Gs.max),nn.expandByPoint(Ue)):(nn.expandByPoint(Gs.min),nn.expandByPoint(Gs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ue.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(t,c),Ue.add(ss)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new B,l[C]=new B;let c=new B,u=new B,h=new B,f=new Yt,p=new Yt,g=new Yt,v=new B,m=new B;function d(C,y,x){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,x),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[C].add(v),o[y].add(v),o[x].add(v),l[C].add(m),l[y].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,y=M.length;C<y;++C){let x=M[C],R=x.start,H=x.count;for(let P=R,N=R+H;P<N;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new B,b=new B,L=new B,E=new B;function I(C){L.fromBufferAttribute(s,C),E.copy(L);let y=o[C];S.copy(y),S.sub(L.multiplyScalar(L.dot(y))).normalize(),b.crossVectors(E,y);let R=b.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,y=M.length;C<y;++C){let x=M[C],R=x.start,H=x.count;for(let P=R,N=R+H;P<N;P+=3)I(t.getX(P+0)),I(t.getX(P+1)),I(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new $t(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new Ut,Ci=new js,Br=new Pn,xh=new B,zr=new B,kr=new B,Vr=new B,Po=new B,Hr=new B,yh=new B,Gr=new B,ue=class extends Ce{constructor(t=new be,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Po.fromBufferAttribute(h,t),a?Hr.addScaledVector(Po,u):Hr.addScaledVector(Po.sub(e),u))}e.add(Hr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Br.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Br,xh)===null||Ci.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(vh.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,L=S;b<L;b+=3){let E=o.getX(b),I=o.getX(b+1),C=o.getX(b+2);s=Wr(this,d,t,n,c,u,h,E,I,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let M=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);s=Wr(this,a,t,n,c,u,h,M,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,L=S;b<L;b+=3){let E=b,I=b+1,C=b+2;s=Wr(this,d,t,n,c,u,h,E,I,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let M=m,S=m+1,b=m+2;s=Wr(this,a,t,n,c,u,h,M,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nd(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;Gr.copy(o),Gr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:i}}function Wr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,zr),i.getVertexPosition(l,kr),i.getVertexPosition(c,Vr);let u=Nd(i,t,e,n,zr,kr,Vr,yh);if(u){let h=new B;fi.getBarycoord(yh,zr,kr,Vr,h),s&&(u.uv=fi.getInterpolatedAttribute(s,o,l,c,h,new Yt)),r&&(u.uv1=fi.getInterpolatedAttribute(r,o,l,c,h,new Yt)),a&&(u.normal=fi.getInterpolatedAttribute(a,o,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};fi.getNormal(zr,kr,Vr,f.normal),u.face=f,u.barycoord=h}return u}var zi=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(h,2));function g(v,m,d,M,S,b,L,E,I,C,y){let x=b/I,R=L/C,H=b/2,P=L/2,N=E/2,Z=I+1,G=C+1,nt=0,k=0,it=new B;for(let ct=0;ct<G;ct++){let xt=ct*R-P;for(let Rt=0;Rt<Z;Rt++){let Bt=Rt*x-H;it[v]=Bt*M,it[m]=xt*S,it[d]=N,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[d]=E>0?1:-1,u.push(it.x,it.y,it.z),h.push(Rt/I),h.push(1-ct/C),nt+=1}}for(let ct=0;ct<C;ct++)for(let xt=0;xt<I;xt++){let Rt=f+xt+Z*ct,Bt=f+xt+Z*(ct+1),J=f+(xt+1)+Z*(ct+1),st=f+(xt+1)+Z*ct;l.push(Rt,Bt,st),l.push(Bt,J,st),k+=6}o.addGroup(p,k,y),p+=k,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Od={clone:ws,merge:Xe},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},va=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new B,_h=new Yt,Mh=new Yt,Oe=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,_h,Mh),e.subVectors(Mh,_h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,as=1,Ll=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(rs,as,t,e);s.layers=this.layers,this.add(s);let r=new Oe(rs,as,t,e);r.layers=this.layers,this.add(r);let a=new Oe(rs,as,t,e);a.layers=this.layers,this.add(a);let o=new Oe(rs,as,t,e);o.layers=this.layers,this.add(o);let l=new Oe(rs,as,t,e);l.layers=this.layers,this.add(l);let c=new Oe(rs,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xa=class extends Ne{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dl=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:di});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Rn),new Ll(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Lo=new B,kd=new B,Vd=new Wt,Hn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lo.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vd.getNormalMatrix(t),s=this.coplanarPoint(Lo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Pn,qr=new B,tr=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],M=s[13],S=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,m-p,b-d).normalize(),n[1].setComponents(l+r,f+c,m+p,b+d).normalize(),n[2].setComponents(l+a,f+u,m+g,b+M).normalize(),n[3].setComponents(l-a,f-u,m-g,b-M).normalize(),n[4].setComponents(l-o,f-h,m-v,b-S).normalize(),e===Wn)n[5].setComponents(l+o,f+h,m+v,b+S).normalize();else if(e===ca)n[5].setComponents(o,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hd(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Be=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let M=d*f-a;for(let S=0;S<c;S++){let b=S*h-r;g.push(b,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let S=M+c*d,b=M+c*(d+1),L=M+1+c*(d+1),E=M+1+c*d;p.push(S,b,E),p.push(b,L,E)}this.setIndex(p),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Vp=`struct PhysicalMaterial {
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
}`,Hp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Gd,alphahash_pars_fragment:Wd,alphamap_fragment:qd,alphamap_pars_fragment:Xd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:$d,aomap_pars_fragment:Jd,batching_pars_vertex:Kd,batching_vertex:Qd,begin_vertex:jd,beginnormal_vertex:tp,bsdfs:ep,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:fp,cube_uv_reflection_fragment:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:vp,emissivemap_pars_fragment:xp,colorspace_fragment:yp,colorspace_pars_fragment:_p,envmap_fragment:Mp,envmap_common_pars_fragment:bp,envmap_pars_fragment:wp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Np,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Ep,fog_fragment:Cp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Up,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:kp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Hp,lights_fragment_maps:Gp,lights_fragment_end:Wp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Zp,map_fragment:$p,map_pars_fragment:Jp,map_particle_fragment:Kp,map_particle_pars_fragment:Qp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:om,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:vm,premultiplied_alpha_fragment:xm,project_vertex:ym,dithering_fragment:_m,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Em,skinbase_vertex:Cm,skinning_pars_vertex:Rm,skinning_vertex:Im,skinnormal_vertex:Pm,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Um,tonemapping_pars_fragment:Nm,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:km,worldpos_vertex:Vm,background_vert:Hm,background_frag:Gm,backgroundCube_vert:Wm,backgroundCube_frag:qm,cube_vert:Xm,cube_frag:Ym,depth_vert:Zm,depth_frag:$m,distanceRGBA_vert:Jm,distanceRGBA_frag:Km,equirect_vert:Qm,equirect_frag:jm,linedashed_vert:t0,linedashed_frag:e0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:a0,meshmatcap_frag:o0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:f0,meshphysical_frag:d0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:v0,shadow_vert:x0,shadow_frag:y0,sprite_vert:_0,sprite_frag:M0},ut={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},En={basic:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Xe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Xe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Xe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Xe([ut.points,ut.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Xe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Xe([ut.common,ut.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Xe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Xe([ut.sprite,ut.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Xe([ut.common,ut.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Xe([ut.lights,ut.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};En.physical={uniforms:Xe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Xr={r:0,b:0,g:0},Ii=new Ke,b0=new Ut;function w0(i,t,e,n,s,r,a){let o=new Vt(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1,b=g(M);b===null?d(o,l):b&&b.isColor&&(d(b,1),S=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===Na)?(u===void 0&&(u=new ue(new zi(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ws(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ii.copy(S.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Ii)),u.material.toneMapped=jt.getTransfer(b.colorSpace)!==ce,(h!==b||f!==b.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,p=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ue(new Be(2,2),new cn({name:"BackgroundMaterial",uniforms:ws(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=jt.getTransfer(b.colorSpace)!==ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,S){M.getRGB(Xr,bu(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:v,addToRenderList:m}}function S0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(x,R,H,P,N){let Z=!1,G=h(P,H,R);r!==G&&(r=G,c(r.object)),Z=p(x,P,H,N),Z&&g(x,P,H,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(x,R,H,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,R,H){let P=H.wireframe===!0,N=n[x.id];N===void 0&&(N={},n[x.id]=N);let Z=N[R.id];Z===void 0&&(Z={},N[R.id]=Z);let G=Z[P];return G===void 0&&(G=f(l()),Z[P]=G),G}function f(x){let R=[],H=[],P=[];for(let N=0;N<e;N++)R[N]=0,H[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:P,object:x,attributes:{},index:null}}function p(x,R,H,P){let N=r.attributes,Z=R.attributes,G=0,nt=H.getAttributes();for(let k in nt)if(nt[k].location>=0){let ct=N[k],xt=Z[k];if(xt===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(xt=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(xt=x.instanceColor)),ct===void 0||ct.attribute!==xt||xt&&ct.data!==xt.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function g(x,R,H,P){let N={},Z=R.attributes,G=0,nt=H.getAttributes();for(let k in nt)if(nt[k].location>=0){let ct=Z[k];ct===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));let xt={};xt.attribute=ct,ct&&ct.data&&(xt.data=ct.data),N[k]=xt,G++}r.attributes=N,r.attributesNum=G,r.index=P}function v(){let x=r.newAttributes;for(let R=0,H=x.length;R<H;R++)x[R]=0}function m(x){d(x,0)}function d(x,R){let H=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;H[x]=1,P[x]===0&&(i.enableVertexAttribArray(x),P[x]=1),N[x]!==R&&(i.vertexAttribDivisor(x,R),N[x]=R)}function M(){let x=r.newAttributes,R=r.enabledAttributes;for(let H=0,P=R.length;H<P;H++)R[H]!==x[H]&&(i.disableVertexAttribArray(H),R[H]=0)}function S(x,R,H,P,N,Z,G){G===!0?i.vertexAttribIPointer(x,R,H,N,Z):i.vertexAttribPointer(x,R,H,P,N,Z)}function b(x,R,H,P){v();let N=P.attributes,Z=H.getAttributes(),G=R.defaultAttributeValues;for(let nt in Z){let k=Z[nt];if(k.location>=0){let it=N[nt];if(it===void 0&&(nt==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),nt==="instanceColor"&&x.instanceColor&&(it=x.instanceColor)),it!==void 0){let ct=it.normalized,xt=it.itemSize,Rt=t.get(it);if(Rt===void 0)continue;let Bt=Rt.buffer,J=Rt.type,st=Rt.bytesPerElement,q=J===i.INT||J===i.UNSIGNED_INT||it.gpuType===ac;if(it.isInterleavedBufferAttribute){let V=it.data,tt=V.stride,ht=it.offset;if(V.isInstancedInterleavedBuffer){for(let ft=0;ft<k.locationSize;ft++)d(k.location+ft,V.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ft=0;ft<k.locationSize;ft++)m(k.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let ft=0;ft<k.locationSize;ft++)S(k.location+ft,xt/k.locationSize,J,ct,tt*st,(ht+xt/k.locationSize*ft)*st,q)}else{if(it.isInstancedBufferAttribute){for(let V=0;V<k.locationSize;V++)d(k.location+V,it.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let V=0;V<k.locationSize;V++)m(k.location+V);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let V=0;V<k.locationSize;V++)S(k.location+V,xt/k.locationSize,J,ct,xt*st,xt/k.locationSize*V*st,q)}}else if(G!==void 0){let ct=G[nt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(k.location,ct);break;case 3:i.vertexAttrib3fv(k.location,ct);break;case 4:i.vertexAttrib4fv(k.location,ct);break;default:i.vertexAttrib1fv(k.location,ct)}}}}M()}function L(){C();for(let x in n){let R=n[x];for(let H in R){let P=R[H];for(let N in P)u(P[N].object),delete P[N];delete R[H]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let R=n[x.id];for(let H in R){let P=R[H];for(let N in P)u(P[N].object),delete P[N];delete R[H]}delete n[x.id]}function I(x){for(let R in n){let H=n[R];if(H[x.id]===void 0)continue;let P=H[x.id];for(let N in P)u(P[N].object),delete P[N];delete H[x.id]}}function C(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function T0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==ln&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let C=I===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==_n&&!C)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:L,maxSamples:E}}function E0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,S=M*4,b=d.clippingState||null;l.value=b,b=u(g,f,S,p);for(let L=0;L!==S;++L)b[L]=e[L];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,b=p;S!==v;++S,b+=4)a.copy(h[S]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function C0(i){let t=new WeakMap;function e(a,o){return o===Qo?a.mapping=ys:o===jo&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Qo||o===jo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Dl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ya=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ds=4,bh=[.125,.215,.35,.446,.526,.582],Ui=20,Do=new ya,wh=new Vt,Uo=null,No=0,Fo=0,Oo=!1,Li=(1+Math.sqrt(5))/2,os=1/Li,Sh=[new B(-Li,os,0),new B(Li,os,0),new B(-os,0,Li),new B(os,0,Li),new B(0,Li,-os),new B(0,Li,os),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ss=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uo,No,Fo),this._renderer.xr.enabled=Oo,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:lr,format:ln,colorSpace:Es,depthBuffer:!1},s=Th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(r)),this._blurMaterial=I0(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Do)}_sceneToCubeUV(t,e,n,s){let o=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(wh),u.toneMapping=pi,u.autoClear=!1;let p=new rn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new ue(new zi,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(wh),v=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):M===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;Yr(s,M*S,d>2?S:0,S,S),u.setRenderTarget(s),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ys||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Do)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sh[(s-r-1)%Sh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ue(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ui-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let d=[],M=0;for(let I=0;I<Ui;++I){let C=I/v,y=Math.exp(-C*C/2);d.push(y),I===0?M+=y:I<m&&(M+=2*y)}for(let I=0;I<d.length;I++)d[I]=d[I]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let b=this._sizeLods[s],L=3*b*(s>S-ds?s-S+ds:0),E=4*(this._cubeSize-b);Yr(e,L,E,3*b,2*b),l.setRenderTarget(e),l.render(h,Do)}};function R0(i){let t=[],e=[],n=[],s=i,r=i-ds+1+bh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ds?l=bh[a-i+ds-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,M=new Float32Array(v*g*p),S=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let E=0;E<p;E++){let I=E%3*2/3-1,C=E>2?0:-1,y=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];M.set(y,v*g*E),S.set(f,m*g*E);let x=[E,E,E,E,E,E];b.set(x,d*g*E)}let L=new be;L.setAttribute("position",new $t(M,v)),L.setAttribute("uv",new $t(S,m)),L.setAttribute("faceIndex",new $t(b,d)),t.push(L),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Th(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function I0(i,t,e){let n=new Float32Array(Ui),s=new B(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ah(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Eh(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function P0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Qo||l===jo,u=l===ys||l===_s;if(c||u){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ss(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Ss(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function L0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function D0(i,t,e,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let S=0,b=M.length;S<b;S+=3){let L=M[S+0],E=M[S+1],I=M[S+2];f.push(L,E,E,I,I,L)}}else if(g!==void 0){let M=g.array;v=g.version;for(let S=0,b=M.length/3-1;S<b;S+=3){let L=S+0,E=S+1,I=S+2;f.push(L,E,E,I,I,L)}}else return;let m=new(_u(f)?ga:ma)(f,1);m.version=v;let d=r.get(h);d&&t.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function U0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function h(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*v[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function N0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F0(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let y=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let b=o.attributes.position.count*S,L=1;b>t.maxTextureSize&&(L=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*L*4*h),I=new da(E,b,L,h);I.type=_n,I.needsUpdate=!0;let C=S*4;for(let x=0;x<h;x++){let R=m[x],H=d[x],P=M[x],N=b*L*4*x;for(let Z=0;Z<R.count;Z++){let G=Z*C;p===!0&&(s.fromBufferAttribute(R,Z),E[N+G+0]=s.x,E[N+G+1]=s.y,E[N+G+2]=s.z,E[N+G+3]=0),g===!0&&(s.fromBufferAttribute(H,Z),E[N+G+4]=s.x,E[N+G+5]=s.y,E[N+G+6]=s.z,E[N+G+7]=0),v===!0&&(s.fromBufferAttribute(P,Z),E[N+G+8]=s.x,E[N+G+9]=s.y,E[N+G+10]=s.z,E[N+G+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new Yt(b,L)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var _a=class extends Ne{constructor(t,e,n,s,r,a,o,l,c,u=ms){if(u!==ms&&u!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ms&&(n=Bi),n===void 0&&u===bs&&(n=Ms),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Su=new Ne,Ch=new _a(1,1),Tu=new da,Au=new Pl,Eu=new xa,Rh=[],Ih=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Pe(e,n)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Pe(e,n)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Pe(e,n)}}function q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=yu,r=Ch):r=Su,e.setTexture2D(t||r,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Eu,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function ig(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return V0;case 35674:return H0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return q0;case 35667:case 35671:return X0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return J0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,t){i.uniform1fv(this.addr,t)}function rg(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function ag(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function og(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function lg(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cg(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hg(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ug(i,t){i.uniform1iv(this.addr,t)}function fg(i,t){i.uniform2iv(this.addr,t)}function dg(i,t){i.uniform3iv(this.addr,t)}function pg(i,t){i.uniform4iv(this.addr,t)}function mg(i,t){i.uniform1uiv(this.addr,t)}function gg(i,t){i.uniform2uiv(this.addr,t)}function vg(i,t){i.uniform3uiv(this.addr,t)}function xg(i,t){i.uniform4uiv(this.addr,t)}function yg(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Su,r[a])}function _g(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function Mg(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Eu,r[a])}function bg(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function wg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ig(e.type)}},Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}},Fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bo=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function Sg(i,t,e){let n=i.name,s=n.length;for(Bo.lastIndex=0;;){let r=Bo.exec(n),a=Bo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uh(e,c===void 0?new Ul(o,i,t):new Nl(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Fl(o),Uh(e,h)),e=h}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Sg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tg=37297,Ag=0;function Eg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fh=new Wt;function Cg(i){jt._getMatrix(Fh,jt.workingColorSpace,i);let t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Eg(i.getShaderSource(t),a)}else return s}function Rg(i,t){let e=Cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,t){let e;switch(t){case ed:e="Linear";break;case nd:e="Reinhard";break;case id:e="Cineon";break;case sd:e="ACESFilmic";break;case rc:e="AgX";break;case ad:e="Neutral";break;case rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zr=new B;function Pg(){jt.getLuminanceCoefficients(Zr);let i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Js(i){return i!==""}function Bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(Ng,Og)}var Fg=new Map;function Og(i,t){let e=Ot[t];if(e===void 0){let n=Fg.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(Bg,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case _s:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Gg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case td:t="ENVMAP_BLENDING_ADD";break}return t}function Wg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kg(e),c=Vg(e),u=Hg(e),h=Gg(e),f=Wg(e),p=Lg(e),g=Dg(r),v=s.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),d.length>0&&(d+=`
`)):(m=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),d=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Ot.tonemapping_pars_fragment:"",e.toneMapping!==pi?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=Ol(a),a=Bh(a,e),a=zh(a,e),o=Ol(o),o=Bh(o,e),o=zh(o,e),a=kh(a),o=kh(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=M+m+a,b=M+d+o,L=Nh(s,s.VERTEX_SHADER,S),E=Nh(s,s.FRAGMENT_SHADER,b);s.attachShader(v,L),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(R){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(L).trim(),N=s.getShaderInfoLog(E).trim(),Z=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,E);else{let nt=Oh(s,L,"vertex"),k=Oh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+nt+`
`+k)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(P===""||N==="")&&(G=!1);G&&(R.diagnostics={runnable:Z,programLog:H,vertexShader:{log:P,prefix:m},fragmentShader:{log:N,prefix:d}})}s.deleteShader(L),s.deleteShader(E),C=new vs(s,v),y=Ug(s,v)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Tg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=E,this}var Xg=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zl(t),e.set(t,n)),n}},zl=class{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}};function Yg(i,t,e,n,s,r,a){let o=new pa,l=new Bl,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,R,H,P){let N=H.fog,Z=P.geometry,G=y.isMeshStandardMaterial?H.environment:null,nt=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),k=nt&&nt.mapping===Na?nt.image.height:null,it=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ct!==void 0?ct.length:0,Rt=0;Z.morphAttributes.position!==void 0&&(Rt=1),Z.morphAttributes.normal!==void 0&&(Rt=2),Z.morphAttributes.color!==void 0&&(Rt=3);let Bt,J,st,q;if(it){let oe=En[it];Bt=oe.vertexShader,J=oe.fragmentShader}else Bt=y.vertexShader,J=y.fragmentShader,l.update(y),st=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);let V=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ht=P.isInstancedMesh===!0,ft=P.isBatchedMesh===!0,at=!!y.map,wt=!!y.matcap,It=!!nt,D=!!y.aoMap,ye=!!y.lightMap,Nt=!!y.bumpMap,Zt=!!y.normalMap,Lt=!!y.displacementMap,pe=!!y.emissiveMap,Pt=!!y.metalnessMap,T=!!y.roughnessMap,_=y.anisotropy>0,W=y.clearcoat>0,Q=y.dispersion>0,rt=y.iridescence>0,K=y.sheen>0,Et=y.transmission>0,pt=_&&!!y.anisotropyMap,yt=W&&!!y.clearcoatMap,Qt=W&&!!y.clearcoatNormalMap,ot=W&&!!y.clearcoatRoughnessMap,Mt=rt&&!!y.iridescenceMap,Dt=rt&&!!y.iridescenceThicknessMap,Ft=K&&!!y.sheenColorMap,bt=K&&!!y.sheenRoughnessMap,Jt=!!y.specularMap,qt=!!y.specularColorMap,fe=!!y.specularIntensityMap,U=Et&&!!y.transmissionMap,dt=Et&&!!y.thicknessMap,$=!!y.gradientMap,j=!!y.alphaMap,vt=y.alphaTest>0,mt=!!y.alphaHash,Ht=!!y.extensions,Te=pi;y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Te=i.toneMapping);let ke={shaderID:it,shaderType:y.type,shaderName:y.name,vertexShader:Bt,fragmentShader:J,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ft,batchingColor:ft&&P._colorsTexture!==null,instancing:ht,instancingColor:ht&&P.instanceColor!==null,instancingMorph:ht&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Es,alphaToCoverage:!!y.alphaToCoverage,map:at,matcap:wt,envMap:It,envMapMode:It&&nt.mapping,envMapCubeUVHeight:k,aoMap:D,lightMap:ye,bumpMap:Nt,normalMap:Zt,displacementMap:f&&Lt,emissiveMap:pe,normalMapObjectSpace:Zt&&y.normalMapType===ud,normalMapTangentSpace:Zt&&y.normalMapType===xu,metalnessMap:Pt,roughnessMap:T,anisotropy:_,anisotropyMap:pt,clearcoat:W,clearcoatMap:yt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ot,dispersion:Q,iridescence:rt,iridescenceMap:Mt,iridescenceThicknessMap:Dt,sheen:K,sheenColorMap:Ft,sheenRoughnessMap:bt,specularMap:Jt,specularColorMap:qt,specularIntensityMap:fe,transmission:Et,transmissionMap:U,thicknessMap:dt,gradientMap:$,opaque:y.transparent===!1&&y.blending===ps&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:vt,alphaHash:mt,combine:y.combine,mapUv:at&&v(y.map.channel),aoMapUv:D&&v(y.aoMap.channel),lightMapUv:ye&&v(y.lightMap.channel),bumpMapUv:Nt&&v(y.bumpMap.channel),normalMapUv:Zt&&v(y.normalMap.channel),displacementMapUv:Lt&&v(y.displacementMap.channel),emissiveMapUv:pe&&v(y.emissiveMap.channel),metalnessMapUv:Pt&&v(y.metalnessMap.channel),roughnessMapUv:T&&v(y.roughnessMap.channel),anisotropyMapUv:pt&&v(y.anisotropyMap.channel),clearcoatMapUv:yt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(y.sheenRoughnessMap.channel),specularMapUv:Jt&&v(y.specularMap.channel),specularColorMapUv:qt&&v(y.specularColorMap.channel),specularIntensityMapUv:fe&&v(y.specularIntensityMap.channel),transmissionMapUv:U&&v(y.transmissionMap.channel),thicknessMapUv:dt&&v(y.thicknessMap.channel),alphaMapUv:j&&v(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Zt||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!Z.attributes.uv&&(at||j),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:tt,skinning:P.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Rt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:at&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===ce,decodeVideoTextureEmissive:pe&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gn,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function d(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)x.push(R),x.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(x,y),S(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function M(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function S(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function b(y){let x=g[y.type],R;if(x){let H=En[x];R=Od.clone(H.uniforms)}else R=y.uniforms;return R}function L(y,x){let R;for(let H=0,P=u.length;H<P;H++){let N=u[H];if(N.cacheKey===x){R=N,++R.usedTimes;break}}return R===void 0&&(R=new qg(i,x,y,r),u.push(R)),R}function E(y){if(--y.usedTimes===0){let x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function I(y){l.remove(y)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:L,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:C}}function Zg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),t++,d}function o(h,f,p,g,v,m){let d=a(h,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(h,f,p,g,v,m){let d=a(h,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,f){e.length>1&&e.sort(h||$g),n.length>1&&n.sort(f||Hh),s.length>1&&s.sort(f||Hh)}function u(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Jg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Vt};break;case"SpotLight":e={position:new B,direction:new B,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jg=0;function tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ev(i){let t=new Kg,e=Qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new Ut,a=new Ut;function o(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,M=0,S=0,b=0,L=0,E=0,I=0;c.sort(tv);for(let y=0,x=c.length;y<x;y++){let R=c[y],H=R.color,P=R.intensity,N=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=H.r*P,h+=H.g*P,f+=H.b*P;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],P);I++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let nt=R.shadow,k=e.get(R);k.shadowIntensity=nt.intensity,k.shadowBias=nt.bias,k.shadowNormalBias=nt.normalBias,k.shadowRadius=nt.radius,k.shadowMapSize=nt.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(H).multiplyScalar(P),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[v]=G;let nt=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,nt.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=nt.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=nt.intensity,k.shadowBias=nt.bias,k.shadowNormalBias=nt.normalBias,k.shadowRadius=nt.radius,k.shadowMapSize=nt.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Z,b++}v++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(H).multiplyScalar(P),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let nt=R.shadow,k=e.get(R);k.shadowIntensity=nt.intensity,k.shadowBias=nt.bias,k.shadowNormalBias=nt.normalBias,k.shadowRadius=nt.radius,k.shadowMapSize=nt.mapSize,k.shadowCameraNear=nt.camera.near,k.shadowCameraFar=nt.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(P),G.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==M||C.numPointShadows!==S||C.numSpotShadows!==b||C.numSpotMaps!==L||C.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=M,C.numPointShadows=S,C.numSpotShadows=b,C.numSpotMaps=L,C.numLightProbes=I,n.version=jg++)}function l(c,u){let h=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let S=c[d];if(S.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Wh(i){let t=new ev(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function nv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wh(i),t.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kl=class extends Zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends Zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`;function rv(i,t,e){let n=new tr,s=new Yt,r=new Yt,a=new ve,o=new kl({depthPacking:hd}),l=new Vl,c={},u=e.maxTextureSize,h={[mi]:Je,[Je]:mi,[Gn]:Gn},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let d=this.type;this.render=function(E,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),H=i.state;H.setBlending(di),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let P=d!==Vn&&this.type===Vn,N=d===Vn&&this.type!==Vn;for(let Z=0,G=E.length;Z<G;Z++){let nt=E[Z],k=nt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let it=k.getFrameExtents();if(s.multiply(it),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||P===!0||N===!0){let xt=this.type!==Vn?{minFilter:sn,magFilter:sn}:{};k.map!==null&&k.map.dispose(),k.map=new Mn(s.x,s.y,xt),k.map.texture.name=nt.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ct=k.getViewportCount();for(let xt=0;xt<ct;xt++){let Rt=k.getViewport(xt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),H.viewport(a),k.updateMatrices(nt,xt),n=k.getFrustum(),b(I,C,k.camera,nt,this.type)}k.isPointLightShadow!==!0&&this.type===Vn&&M(k,C),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,x,R)};function M(E,I){let C=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,C,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,C,p,v,null)}function S(E,I,C,y){let x=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let H=x.uuid,P=I.uuid,N=c[H];N===void 0&&(N={},c[H]=N);let Z=N[P];Z===void 0&&(Z=x.clone(),N[P]=Z,I.addEventListener("dispose",L)),x=Z}if(x.visible=I.visible,x.wireframe=I.wireframe,y===Vn?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:h[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let H=i.properties.get(x);H.light=C}return x}function b(E,I,C,y,x){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Vn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let P=t.update(E),N=E.material;if(Array.isArray(N)){let Z=P.groups;for(let G=0,nt=Z.length;G<nt;G++){let k=Z[G],it=N[k.materialIndex];if(it&&it.visible){let ct=S(E,it,y,x);E.onBeforeShadow(i,E,I,C,P,ct,k),i.renderBufferDirect(C,null,P,ct,E,k),E.onAfterShadow(i,E,I,C,P,ct,k)}}}else if(N.visible){let Z=S(E,N,y,x);E.onBeforeShadow(i,E,I,C,P,Z,null),i.renderBufferDirect(C,null,P,Z,E,null),E.onAfterShadow(i,E,I,C,P,Z,null)}}let H=E.children;for(let P=0,N=H.length;P<N;P++)b(H[P],I,C,y,x)}function L(E){E.target.removeEventListener("dispose",L);for(let C in c){let y=c[C],x=E.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}var av={[qo]:Xo,[Yo]:Jo,[Zo]:Ko,[xs]:$o,[Xo]:qo,[Jo]:Yo,[Ko]:Zo,[$o]:xs};function ov(i,t){function e(){let U=!1,dt=new ve,$=null,j=new ve(0,0,0,0);return{setMask:function(vt){$!==vt&&!U&&(i.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){U=vt},setClear:function(vt,mt,Ht,Te,ke){ke===!0&&(vt*=Te,mt*=Te,Ht*=Te),dt.set(vt,mt,Ht,Te),j.equals(dt)===!1&&(i.clearColor(vt,mt,Ht,Te),j.copy(dt))},reset:function(){U=!1,$=null,j.set(-1,0,0,0)}}}function n(){let U=!1,dt=!1,$=null,j=null,vt=null;return{setReversed:function(mt){if(dt!==mt){let Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let Te=vt;vt=null,this.setClear(Te)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?V(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(mt){$!==mt&&!U&&(i.depthMask(mt),$=mt)},setFunc:function(mt){if(dt&&(mt=av[mt]),j!==mt){switch(mt){case qo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=mt}},setLocked:function(mt){U=mt},setClear:function(mt){vt!==mt&&(dt&&(mt=1-mt),i.clearDepth(mt),vt=mt)},reset:function(){U=!1,$=null,j=null,vt=null,dt=!1}}}function s(){let U=!1,dt=null,$=null,j=null,vt=null,mt=null,Ht=null,Te=null,ke=null;return{setTest:function(oe){U||(oe?V(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(oe){dt!==oe&&!U&&(i.stencilMask(oe),dt=oe)},setFunc:function(oe,mn,Un){($!==oe||j!==mn||vt!==Un)&&(i.stencilFunc(oe,mn,Un),$=oe,j=mn,vt=Un)},setOp:function(oe,mn,Un){(mt!==oe||Ht!==mn||Te!==Un)&&(i.stencilOp(oe,mn,Un),mt=oe,Ht=mn,Te=Un)},setLocked:function(oe){U=oe},setClear:function(oe){ke!==oe&&(i.clearStencil(oe),ke=oe)},reset:function(){U=!1,dt=null,$=null,j=null,vt=null,mt=null,Ht=null,Te=null,ke=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,S=null,b=null,L=null,E=null,I=new Vt(0,0,0),C=0,y=!1,x=null,R=null,H=null,P=null,N=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=nt>=1):k.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=nt>=2);let it=null,ct={},xt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Bt=new ve().fromArray(xt),J=new ve().fromArray(Rt);function st(U,dt,$,j){let vt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(U,mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<$;Ht++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(dt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return mt}let q={};q[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(i.DEPTH_TEST),a.setFunc(xs),Nt(!1),Zt(Yc),V(i.CULL_FACE),D(di);function V(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function tt(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ht(U,dt){return h[U]!==dt?(i.bindFramebuffer(U,dt),h[U]=dt,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function ft(U,dt){let $=p,j=!1;if(U){$=f.get(dt),$===void 0&&($=[],f.set(dt,$));let vt=U.textures;if($.length!==vt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ht=vt.length;mt<Ht;mt++)$[mt]=i.COLOR_ATTACHMENT0+mt;$.length=vt.length,j=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,j=!0);j&&i.drawBuffers($)}function at(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let wt={[Di]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};wt[Bf]=i.MIN,wt[zf]=i.MAX;let It={[kf]:i.ZERO,[Vf]:i.ONE,[Hf]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[Xf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function D(U,dt,$,j,vt,mt,Ht,Te,ke,oe){if(U===di){v===!0&&(tt(i.BLEND),v=!1);return}if(v===!1&&(V(i.BLEND),v=!0),U!==Nf){if(U!==m||oe!==y){if((d!==Di||b!==Di)&&(i.blendEquation(i.FUNC_ADD),d=Di,b=Di),oe)switch(U){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,S=null,L=null,E=null,I.set(0,0,0),C=0,m=U,y=oe}return}vt=vt||dt,mt=mt||$,Ht=Ht||j,(dt!==d||vt!==b)&&(i.blendEquationSeparate(wt[dt],wt[vt]),d=dt,b=vt),($!==M||j!==S||mt!==L||Ht!==E)&&(i.blendFuncSeparate(It[$],It[j],It[mt],It[Ht]),M=$,S=j,L=mt,E=Ht),(Te.equals(I)===!1||ke!==C)&&(i.blendColor(Te.r,Te.g,Te.b,ke),I.copy(Te),C=ke),m=U,y=!1}function ye(U,dt){U.side===Gn?tt(i.CULL_FACE):V(i.CULL_FACE);let $=U.side===Je;dt&&($=!$),Nt($),U.blending===ps&&U.transparent===!1?D(di):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function Zt(U){U!==Df?(V(i.CULL_FACE),U!==R&&(U===Yc?i.cullFace(i.BACK):U===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),R=U}function Lt(U){U!==H&&(G&&i.lineWidth(U),H=U)}function pe(U,dt,$){U?(V(i.POLYGON_OFFSET_FILL),(P!==dt||N!==$)&&(i.polygonOffset(dt,$),P=dt,N=$)):tt(i.POLYGON_OFFSET_FILL)}function Pt(U){U?V(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+Z-1),it!==U&&(i.activeTexture(U),it=U)}function _(U,dt,$){$===void 0&&(it===null?$=i.TEXTURE0+Z-1:$=it);let j=ct[$];j===void 0&&(j={type:void 0,texture:void 0},ct[$]=j),(j.type!==U||j.texture!==dt)&&(it!==$&&(i.activeTexture($),it=$),i.bindTexture(U,dt||q[U]),j.type=U,j.texture=dt)}function W(){let U=ct[it];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){Bt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Bt.copy(U))}function bt(U){J.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Jt(U,dt){let $=c.get(dt);$===void 0&&($=new WeakMap,c.set(dt,$));let j=$.get(U);j===void 0&&(j=i.getUniformBlockIndex(dt,U.name),$.set(U,j))}function qt(U,dt){let j=c.get(dt).get(U);l.get(dt)!==j&&(i.uniformBlockBinding(dt,j,U.__bindingPointIndex),l.set(dt,j))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},it=null,ct={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,S=null,b=null,L=null,E=null,I=new Vt(0,0,0),C=0,y=!1,x=null,R=null,H=null,P=null,N=null,Bt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:V,disable:tt,bindFramebuffer:ht,drawBuffers:ft,useProgram:at,setBlending:D,setMaterial:ye,setFlipSided:Nt,setCullFace:Zt,setLineWidth:Lt,setPolygonOffset:pe,setScissorTest:Pt,activeTexture:T,bindTexture:_,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:rt,texImage2D:Mt,texImage3D:Dt,updateUBOMapping:Jt,uniformBlockBinding:qt,texStorage2D:Qt,texStorage3D:ot,texSubImage2D:K,texSubImage3D:Et,compressedTexSubImage2D:pt,compressedTexSubImage3D:yt,scissor:Ft,viewport:bt,reset:fe}}function qh(i,t,e,n){let s=lv(n);switch(e){case fu:return i*t;case pu:return i*t;case mu:return i*t*2;case cc:return i*t/s.components*s.byteLength;case hc:return i*t/s.components*s.byteLength;case gu:return i*t*2/s.components*s.byteLength;case uc:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oa:case bl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vu:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lv(i){switch(i){case Yn:case cu:return{byteLength:1,components:1};case Qs:case hu:case lr:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case Bi:case ac:case _n:return{byteLength:4,components:1};case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function cv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return p?new OffscreenCanvas(T,_):ua("canvas")}function v(T,_,W){let Q=1,rt=Pt(T);if((rt.width>W||rt.height>W)&&(Q=W/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(Q*rt.width),Et=Math.floor(Q*rt.height);h===void 0&&(h=g(K,Et));let pt=_?g(K,Et):h;return pt.width=K,pt.height=Et,pt.getContext("2d").drawImage(T,0,0,K,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+Et+")."),pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,_,W,Q,rt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=_;if(_===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),_===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),_===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),_===i.RGBA){let Et=rt?Fa:jt.getTransfer(Q);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=Et===ce?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function b(T,_){let W;return T?_===null||_===Bi||_===Ms?W=i.DEPTH24_STENCIL8:_===_n?W=i.DEPTH32F_STENCIL8:_===Qs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Bi||_===Ms?W=i.DEPTH_COMPONENT24:_===_n?W=i.DEPTH_COMPONENT32F:_===Qs&&(W=i.DEPTH_COMPONENT16),W}function L(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==sn&&T.minFilter!==Rn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),C(_),_.isVideoTexture&&u.delete(_)}function I(T){let _=T.target;_.removeEventListener("dispose",I),x(_)}function C(T){let _=n.get(T);if(_.__webglInit===void 0)return;let W=T.source,Q=f.get(W);if(Q){let rt=Q[_.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(T),Object.keys(Q).length===0&&f.delete(W)}n.remove(T)}function y(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let W=T.source,Q=f.get(W);delete Q[_.__cacheKey],a.memory.textures--}function x(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let rt=0;rt<_.__webglFramebuffer[Q].length;rt++)i.deleteFramebuffer(_.__webglFramebuffer[Q][rt]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let W=T.textures;for(let Q=0,rt=W.length;Q<rt;Q++){let K=n.get(W[Q]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(W[Q])}n.remove(T)}let R=0;function H(){R=0}function P(){let T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function N(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Z(T,_){let W=n.get(T);if(T.isVideoTexture&&Lt(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,T,_);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+_)}function G(T,_){let W=n.get(T);if(T.version>0&&W.__version!==T.version){J(W,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+_)}function nt(T,_){let W=n.get(T);if(T.version>0&&W.__version!==T.version){J(W,T,_);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+_)}function k(T,_){let W=n.get(T);if(T.version>0&&W.__version!==T.version){st(W,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+_)}let it={[Oi]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},ct={[sn]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},xt={[fd]:i.NEVER,[xd]:i.ALWAYS,[dd]:i.LESS,[yu]:i.LEQUAL,[pd]:i.EQUAL,[vd]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function Rt(T,_){if(_.type===_n&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Rn||_.magFilter===lo||_.magFilter===Cr||_.magFilter===Fi||_.minFilter===Rn||_.minFilter===lo||_.minFilter===Cr||_.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,it[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,it[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,it[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ct[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ct[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,xt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===sn||_.minFilter!==Cr&&_.minFilter!==Fi||_.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Bt(T,_){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let Q=_.source,rt=f.get(Q);rt===void 0&&(rt={},f.set(Q,rt));let K=N(_);if(K!==T.__cacheKey){rt[K]===void 0&&(rt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[K].usedTimes++;let Et=rt[T.__cacheKey];Et!==void 0&&(rt[T.__cacheKey].usedTimes--,Et.usedTimes===0&&y(_)),T.__cacheKey=K,T.__webglTexture=rt[K].texture}return W}function J(T,_,W){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);let rt=Bt(T,_),K=_.source;e.bindTexture(Q,T.__webglTexture,i.TEXTURE0+W);let Et=n.get(K);if(K.version!==Et.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let pt=jt.getPrimaries(jt.workingColorSpace),yt=_.colorSpace===ui?null:jt.getPrimaries(_.colorSpace),Qt=_.colorSpace===ui||pt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ot=v(_.image,!1,s.maxTextureSize);ot=pe(_,ot);let Mt=r.convert(_.format,_.colorSpace),Dt=r.convert(_.type),Ft=S(_.internalFormat,Mt,Dt,_.colorSpace,_.isVideoTexture);Rt(Q,_);let bt,Jt=_.mipmaps,qt=_.isVideoTexture!==!0,fe=Et.__version===void 0||rt===!0,U=K.dataReady,dt=L(_,ot);if(_.isDepthTexture)Ft=b(_.format===bs,_.type),fe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Ft,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ot.width,ot.height,0,Mt,Dt,null));else if(_.isDataTexture)if(Jt.length>0){qt&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,Jt[0].width,Jt[0].height);for(let $=0,j=Jt.length;$<j;$++)bt=Jt[$],qt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ft,bt.width,bt.height,0,Mt,Dt,bt.data);_.generateMipmaps=!1}else qt?(fe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,ot.width,ot.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Mt,Dt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,ot.width,ot.height,0,Mt,Dt,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){qt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ft,Jt[0].width,Jt[0].height,ot.depth);for(let $=0,j=Jt.length;$<j;$++)if(bt=Jt[$],_.format!==ln)if(Mt!==null)if(qt){if(U)if(_.layerUpdates.size>0){let vt=qh(bt.width,bt.height,_.format,_.type);for(let mt of _.layerUpdates){let Ht=bt.data.subarray(mt*vt/bt.data.BYTES_PER_ELEMENT,(mt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,mt,bt.width,bt.height,1,Mt,Ht)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,ot.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ft,bt.width,bt.height,ot.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,ot.depth,Mt,Dt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ft,bt.width,bt.height,ot.depth,0,Mt,Dt,bt.data)}else{qt&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,Jt[0].width,Jt[0].height);for(let $=0,j=Jt.length;$<j;$++)bt=Jt[$],_.format!==ln?Mt!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,Mt,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ft,bt.width,bt.height,0,Mt,Dt,bt.data)}else if(_.isDataArrayTexture)if(qt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ft,ot.width,ot.height,ot.depth),U)if(_.layerUpdates.size>0){let $=qh(ot.width,ot.height,_.format,_.type);for(let j of _.layerUpdates){let vt=ot.data.subarray(j*$/ot.data.BYTES_PER_ELEMENT,(j+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,Mt,Dt,vt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Dt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ot.width,ot.height,ot.depth,0,Mt,Dt,ot.data);else if(_.isData3DTexture)qt?(fe&&e.texStorage3D(i.TEXTURE_3D,dt,Ft,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Dt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ot.width,ot.height,ot.depth,0,Mt,Dt,ot.data);else if(_.isFramebufferTexture){if(fe)if(qt)e.texStorage2D(i.TEXTURE_2D,dt,Ft,ot.width,ot.height);else{let $=ot.width,j=ot.height;for(let vt=0;vt<dt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Ft,$,j,0,Mt,Dt,null),$>>=1,j>>=1}}else if(Jt.length>0){if(qt&&fe){let $=Pt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ft,$.width,$.height)}for(let $=0,j=Jt.length;$<j;$++)bt=Jt[$],qt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt,Dt,bt):e.texImage2D(i.TEXTURE_2D,$,Ft,Mt,Dt,bt);_.generateMipmaps=!1}else if(qt){if(fe){let $=Pt(ot);e.texStorage2D(i.TEXTURE_2D,dt,Ft,$.width,$.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Dt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Mt,Dt,ot);m(_)&&d(Q),Et.__version=K.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function st(T,_,W){if(_.image.length!==6)return;let Q=Bt(T,_),rt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+W);let K=n.get(rt);if(rt.version!==K.__version||Q===!0){e.activeTexture(i.TEXTURE0+W);let Et=jt.getPrimaries(jt.workingColorSpace),pt=_.colorSpace===ui?null:jt.getPrimaries(_.colorSpace),yt=_.colorSpace===ui||Et===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Qt=_.isCompressedTexture||_.image[0].isCompressedTexture,ot=_.image[0]&&_.image[0].isDataTexture,Mt=[];for(let j=0;j<6;j++)!Qt&&!ot?Mt[j]=v(_.image[j],!0,s.maxCubemapSize):Mt[j]=ot?_.image[j].image:_.image[j],Mt[j]=pe(_,Mt[j]);let Dt=Mt[0],Ft=r.convert(_.format,_.colorSpace),bt=r.convert(_.type),Jt=S(_.internalFormat,Ft,bt,_.colorSpace),qt=_.isVideoTexture!==!0,fe=K.__version===void 0||Q===!0,U=rt.dataReady,dt=L(_,Dt);Rt(i.TEXTURE_CUBE_MAP,_);let $;if(Qt){qt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Jt,Dt.width,Dt.height);for(let j=0;j<6;j++){$=Mt[j].mipmaps;for(let vt=0;vt<$.length;vt++){let mt=$[vt];_.format!==ln?Ft!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,mt.width,mt.height,Ft,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,mt.width,mt.height,Ft,bt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Jt,mt.width,mt.height,0,Ft,bt,mt.data)}}}else{if($=_.mipmaps,qt&&fe){$.length>0&&dt++;let j=Pt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Jt,j.width,j.height)}for(let j=0;j<6;j++)if(ot){qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Mt[j].width,Mt[j].height,Ft,bt,Mt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Mt[j].width,Mt[j].height,0,Ft,bt,Mt[j].data);for(let vt=0;vt<$.length;vt++){let Ht=$[vt].image[j].image;qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,Ht.width,Ht.height,Ft,bt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Jt,Ht.width,Ht.height,0,Ft,bt,Ht.data)}}else{qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ft,bt,Mt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Ft,bt,Mt[j]);for(let vt=0;vt<$.length;vt++){let mt=$[vt];qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,Ft,bt,mt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Jt,Ft,bt,mt.image[j])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),K.__version=rt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function q(T,_,W,Q,rt,K){let Et=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),yt=S(W.internalFormat,Et,pt,W.colorSpace),Qt=n.get(_),ot=n.get(W);if(ot.__renderTarget=_,!Qt.__hasExternalTextures){let Mt=Math.max(1,_.width>>K),Dt=Math.max(1,_.height>>K);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,yt,Mt,Dt,_.depth,0,Et,pt,null):e.texImage2D(rt,K,yt,Mt,Dt,0,Et,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,rt,ot.__webglTexture,0,Nt(_)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,rt,ot.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(T,_,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let Q=_.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,K=b(_.stencilBuffer,rt),Et=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Nt(_);Zt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,K,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,T)}else{let Q=_.textures;for(let rt=0;rt<Q.length;rt++){let K=Q[rt],Et=r.convert(K.format,K.colorSpace),pt=r.convert(K.type),yt=S(K.internalFormat,Et,pt,K.colorSpace),Qt=Nt(_);W&&Zt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,yt,_.width,_.height):Zt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,yt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,yt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let rt=Q.__webglTexture,K=Nt(_);if(_.depthTexture.format===ms)Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(_.depthTexture.format===bs)Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ht(T){let _=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let rt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),_.__depthDisposeCallback=rt}_.__boundDepthTexture=Q}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");tt(_.__webglFramebuffer,T)}else if(W){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),V(_.__webglDepthbuffer[Q],T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),V(_.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(T,_,W){let Q=n.get(T);_!==void 0&&q(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ht(T)}function at(T){let _=T.texture,W=n.get(T),Q=n.get(_);T.addEventListener("dispose",I);let rt=T.textures,K=T.isWebGLCubeRenderTarget===!0,Et=rt.length>1;if(Et||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,a.memory.textures++),K){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let yt=0;yt<_.mipmaps.length;yt++)W.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else W.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<_.mipmaps.length;pt++)W.__webglFramebuffer[pt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Et)for(let pt=0,yt=rt.length;pt<yt;pt++){let Qt=n.get(rt[pt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Zt(T)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let yt=rt[pt];W.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);let Qt=r.convert(yt.format,yt.colorSpace),ot=r.convert(yt.type),Mt=S(yt.internalFormat,Qt,ot,yt.colorSpace,T.isXRRenderTarget===!0),Dt=Nt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),V(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,_);for(let pt=0;pt<6;pt++)if(_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)q(W.__webglFramebuffer[pt][yt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else q(W.__webglFramebuffer[pt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let pt=0,yt=rt.length;pt<yt;pt++){let Qt=rt[pt],ot=n.get(Qt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Rt(i.TEXTURE_2D,Qt),q(W.__webglFramebuffer,T,Qt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(Qt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Q.__webglTexture),Rt(pt,_),_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)q(W.__webglFramebuffer[yt],T,_,i.COLOR_ATTACHMENT0,pt,yt);else q(W.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,pt,0);m(_)&&d(pt),e.unbindTexture()}T.depthBuffer&&ht(T)}function wt(T){let _=T.textures;for(let W=0,Q=_.length;W<Q;W++){let rt=_[W];if(m(rt)){let K=M(T),Et=n.get(rt).__webglTexture;e.bindTexture(K,Et),d(K),e.unbindTexture()}}}let It=[],D=[];function ye(T){if(T.samples>0){if(Zt(T)===!1){let _=T.textures,W=T.width,Q=T.height,rt=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(T),pt=_.length>1;if(pt)for(let yt=0;yt<_.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let yt=0;yt<_.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);let Qt=n.get(_[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,W,Q,0,0,W,Q,rt,i.NEAREST),l===!0&&(It.length=0,D.length=0,It.push(i.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(It.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<_.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);let Qt=n.get(_[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Nt(T){return Math.min(s.maxSamples,T.samples)}function Zt(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Lt(T){let _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function pe(T,_){let W=T.colorSpace,Q=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==Es&&W!==ui&&(jt.getTransfer(W)===ce?(Q!==ln||rt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),_}function Pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=nt,this.setTextureCube=k,this.rebindTextures=ft,this.setupRenderTarget=at,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Zt}function hv(i,t){function e(n,s=ui){let r,a=jt.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===ln)return i.RGBA;if(n===pu)return i.LUMINANCE;if(n===mu)return i.LUMINANCE_ALPHA;if(n===ms)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===gu)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl||n===_l||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===bl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vu||n===Sl||n===Tl||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hl=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$e=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},uv={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:fv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,v=new Gl,m=e.getContextAttributes(),d=null,M=null,S=[],b=[],L=new Yt,E=null,I=new Oe;I.viewport=new ve;let C=new Oe;C.viewport=new ve;let y=[I,C],x=new Hl,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=S[J];return st===void 0&&(st=new Ks,S[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=S[J];return st===void 0&&(st=new Ks,S[J]=st),st.getGripSpace()},this.getHand=function(J){let st=S[J];return st===void 0&&(st=new Ks,S[J]=st),st.getHandSpace()};function P(J){let st=b.indexOf(J.inputSource);if(st===-1)return;let q=S[st];q!==void 0&&(q.update(J.inputSource,J.frame,c||a),q.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<S.length;J++){let st=b[J];st!==null&&(b[J]=null,S[J].disconnect(st))}R=null,H=null,v.reset(),t.setRenderTarget(d),p=null,f=null,h=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Mn(p.framebufferWidth,p.framebufferHeight,{format:ln,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,q=null,V=null;m.depth&&(V=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?bs:ms,q=m.stencil?Ms:Bi);let tt={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Mn(f.textureWidth,f.textureHeight,{format:ln,type:Yn,depthTexture:new _a(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(J){for(let st=0;st<J.removed.length;st++){let q=J.removed[st],V=b.indexOf(q);V>=0&&(b[V]=null,S[V].disconnect(q))}for(let st=0;st<J.added.length;st++){let q=J.added[st],V=b.indexOf(q);if(V===-1){for(let ht=0;ht<S.length;ht++)if(ht>=b.length){b.push(q),V=ht;break}else if(b[ht]===null){b[ht]=q,V=ht;break}if(V===-1)break}let tt=S[V];tt&&tt.connect(q)}}let G=new B,nt=new B;function k(J,st,q){G.setFromMatrixPosition(st.matrixWorld),nt.setFromMatrixPosition(q.matrixWorld);let V=G.distanceTo(nt),tt=st.projectionMatrix.elements,ht=q.projectionMatrix.elements,ft=tt[14]/(tt[10]-1),at=tt[14]/(tt[10]+1),wt=(tt[9]+1)/tt[5],It=(tt[9]-1)/tt[5],D=(tt[8]-1)/tt[0],ye=(ht[8]+1)/ht[0],Nt=ft*D,Zt=ft*ye,Lt=V/(-D+ye),pe=Lt*-D;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(pe),J.translateZ(Lt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),tt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Pt=ft+Lt,T=at+Lt,_=Nt-pe,W=Zt+(V-pe),Q=wt*at/T*Pt,rt=It*at/T*Pt;J.projectionMatrix.makePerspective(_,W,Q,rt,Pt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function it(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let st=J.near,q=J.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(q=v.depthFar)),x.near=C.near=I.near=st,x.far=C.far=I.far=q,(R!==x.near||H!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,H=x.far),I.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,x.layers.mask=I.layers.mask|C.layers.mask;let V=J.parent,tt=x.cameras;it(x,V);for(let ht=0;ht<tt.length;ht++)it(tt[ht],V);tt.length===2?k(x,I,C):x.projectionMatrix.copy(I.projectionMatrix),ct(J,x,V)};function ct(J,st,q){q===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(q.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ha*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let xt=null;function Rt(J,st){if(u=st.getViewerPose(c||a),g=st,u!==null){let q=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let V=!1;q.length!==x.cameras.length&&(x.cameras.length=0,V=!0);for(let ht=0;ht<q.length;ht++){let ft=q[ht],at=null;if(p!==null)at=p.getViewport(ft);else{let It=h.getViewSubImage(f,ft);at=It.viewport,ht===0&&(t.setRenderTargetTextures(M,It.colorTexture,f.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(M))}let wt=y[ht];wt===void 0&&(wt=new Oe,wt.layers.enable(ht),wt.viewport=new ve,y[ht]=wt),wt.matrix.fromArray(ft.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ft.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(at.x,at.y,at.width,at.height),ht===0&&(x.matrix.copy(wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),V===!0&&x.cameras.push(wt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")){let ht=h.getDepthInformation(q[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let q=0;q<S.length;q++){let V=b[q],tt=S[q];V!==null&&tt!==void 0&&tt.update(V,st,c||a)}xt&&xt(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Bt=new wu;Bt.setAnimationLoop(Rt),this.setAnimationLoop=function(J){xt=J},this.dispose=function(){}}},Pi=new Ke,pv=new Ut;function mv(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,bu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,S,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Je&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Je&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),S=M.envMap,b=M.envMapRotation;S&&(m.envMap.value=S,Pi.copy(b),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(Pi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Je&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let b=S.program;n.uniformBlockBinding(M,b)}function c(M,S){let b=s[M.id];b===void 0&&(g(M),b=u(M),s[M.id]=b,M.addEventListener("dispose",m));let L=S.program;n.updateUBOMapping(M,L);let E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function u(M){let S=h();M.__bindingPointIndex=S;let b=i.createBuffer(),L=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=s[M.id],b=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,I=b.length;E<I;E++){let C=Array.isArray(b[E])?b[E]:[b[E]];for(let y=0,x=C.length;y<x;y++){let R=C[y];if(p(R,E,y,L)===!0){let H=R.__offset,P=Array.isArray(R.value)?R.value:[R.value],N=0;for(let Z=0;Z<P.length;Z++){let G=P[Z],nt=v(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,H+N,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,N),N+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,b,L){let E=M.value,I=S+"_"+b;if(L[I]===void 0)return typeof E=="number"||typeof E=="boolean"?L[I]=E:L[I]=E.clone(),!0;{let C=L[I];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return L[I]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(M){let S=M.uniforms,b=0,L=16;for(let I=0,C=S.length;I<C;I++){let y=Array.isArray(S[I])?S[I]:[S[I]];for(let x=0,R=y.length;x<R;x++){let H=y[x],P=Array.isArray(H.value)?H.value:[H.value];for(let N=0,Z=P.length;N<Z;N++){let G=P[N],nt=v(G),k=b%L,it=k%nt.boundary,ct=k+it;b+=it,ct!==0&&L-ct<nt.storage&&(b+=L-ct),H.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=nt.storage}}}let E=b%L;return E>0&&(b+=L-E),M.__size=b,M.__cache={},this}function v(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ma=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=pi,this.toneMappingExposure=1;let b=this,L=!1,E=0,I=0,C=null,y=-1,x=null,R=new ve,H=new ve,P=null,N=new Vt(0),Z=0,G=e.width,nt=e.height,k=1,it=null,ct=null,xt=new ve(0,0,G,nt),Rt=new ve(0,0,G,nt),Bt=!1,J=new tr,st=!1,q=!1,V=new Ut,tt=new Ut,ht=new B,ft=new ve,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function It(){return C===null?k:1}let D=n;function ye(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){let F="webgl2";if(D=ye(F,w),D===null)throw ye(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Nt,Zt,Lt,pe,Pt,T,_,W,Q,rt,K,Et,pt,yt,Qt,ot,Mt,Dt,Ft,bt,Jt,qt,fe,U;function dt(){Nt=new L0(D),Nt.init(),qt=new hv(D,Nt),Zt=new A0(D,Nt,t,qt),Lt=new ov(D,Nt),Zt.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),pe=new N0(D),Pt=new Zg,T=new cv(D,Nt,Lt,Pt,Zt,qt,pe),_=new C0(b),W=new P0(b),Q=new Hd(D),fe=new S0(D,Q),rt=new D0(D,Q,pe,fe),K=new O0(D,rt,Q,pe),Ft=new F0(D,Zt,T),ot=new E0(Pt),Et=new Yg(b,_,W,Nt,Zt,fe,ot),pt=new mv(b,Pt),yt=new Jg,Qt=new nv(Nt),Dt=new w0(b,_,W,Lt,K,p,l),Mt=new rv(b,K,Zt),U=new gv(D,pe,Zt,Lt),bt=new T0(D,Nt,pe),Jt=new U0(D,Nt,pe),pe.programs=Et.programs,b.capabilities=Zt,b.extensions=Nt,b.properties=Pt,b.renderLists=yt,b.shadowMap=Mt,b.state=Lt,b.info=pe}dt();let $=new Wl(b,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(G,nt,!1))},this.getSize=function(w){return w.set(G,nt)},this.setSize=function(w,F,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,nt=F,e.width=Math.floor(w*k),e.height=Math.floor(F*k),X===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(G*k,nt*k).floor()},this.setDrawingBufferSize=function(w,F,X){G=w,nt=F,k=X,e.width=Math.floor(w*X),e.height=Math.floor(F*X),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,F,X,Y){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,F,X,Y),Lt.viewport(R.copy(xt).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Rt)},this.setScissor=function(w,F,X,Y){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,F,X,Y),Lt.scissor(H.copy(Rt).multiplyScalar(k).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(w){Lt.setScissorTest(Bt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(w=!0,F=!0,X=!0){let Y=0;if(w){let O=!1;if(C!==null){let lt=C.texture.format;O=lt===fc||lt===uc||lt===hc}if(O){let lt=C.texture.type,gt=lt===Yn||lt===Bi||lt===Qs||lt===Ms||lt===oc||lt===lc,St=Dt.getClearColor(),Tt=Dt.getClearAlpha(),zt=St.r,Gt=St.g,At=St.b;gt?(g[0]=zt,g[1]=Gt,g[2]=At,g[3]=Tt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=zt,v[1]=Gt,v[2]=At,v[3]=Tt,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}F&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),yt.dispose(),Qt.dispose(),Pt.dispose(),_.dispose(),W.dispose(),K.dispose(),fe.dispose(),U.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",zc),$.removeEventListener("sessionend",kc),Ti.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=pe.autoReset,F=Mt.enabled,X=Mt.autoUpdate,Y=Mt.needsUpdate,O=Mt.type;dt(),pe.autoReset=w,Mt.enabled=F,Mt.autoUpdate=X,Mt.needsUpdate=Y,Mt.type=O}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ht(w){let F=w.target;F.removeEventListener("dispose",Ht),Te(F)}function Te(w){ke(w),Pt.remove(w)}function ke(w){let F=Pt.get(w).programs;F!==void 0&&(F.forEach(function(X){Et.releaseProgram(X)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,Y,O,lt){F===null&&(F=at);let gt=O.isMesh&&O.matrixWorld.determinant()<0,St=If(w,F,X,Y,O);Lt.setMaterial(Y,gt);let Tt=X.index,zt=1;if(Y.wireframe===!0){if(Tt=rt.getWireframeAttribute(X),Tt===void 0)return;zt=2}let Gt=X.drawRange,At=X.attributes.position,ne=Gt.start*zt,de=(Gt.start+Gt.count)*zt;lt!==null&&(ne=Math.max(ne,lt.start*zt),de=Math.min(de,(lt.start+lt.count)*zt)),Tt!==null?(ne=Math.max(ne,0),de=Math.min(de,Tt.count)):At!=null&&(ne=Math.max(ne,0),de=Math.min(de,At.count));let me=de-ne;if(me<0||me===1/0)return;fe.setup(O,Y,St,X,Tt);let Ye,re=bt;if(Tt!==null&&(Ye=Q.get(Tt),re=Jt,re.setIndex(Ye)),O.isMesh)Y.wireframe===!0?(Lt.setLineWidth(Y.wireframeLinewidth*It()),re.setMode(D.LINES)):re.setMode(D.TRIANGLES);else if(O.isLine){let Ct=Y.linewidth;Ct===void 0&&(Ct=1),Lt.setLineWidth(Ct*It()),O.isLineSegments?re.setMode(D.LINES):O.isLineLoop?re.setMode(D.LINE_LOOP):re.setMode(D.LINE_STRIP)}else O.isPoints?re.setMode(D.POINTS):O.isSprite&&re.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ct=O._multiDrawStarts,Nn=O._multiDrawCounts,ae=O._multiDrawCount,gn=Tt?Q.get(Tt).bytesPerElement:1,Yi=Pt.get(Y).currentProgram.getUniforms();for(let tn=0;tn<ae;tn++)Yi.setValue(D,"_gl_DrawID",tn),re.render(Ct[tn]/gn,Nn[tn])}else if(O.isInstancedMesh)re.renderInstances(ne,me,O.count);else if(X.isInstancedBufferGeometry){let Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Nn=Math.min(X.instanceCount,Ct);re.renderInstances(ne,me,Nn)}else re.render(ne,me)};function oe(w,F,X){w.transparent===!0&&w.side===Gn&&w.forceSinglePass===!1?(w.side=Je,w.needsUpdate=!0,Er(w,F,X),w.side=mi,w.needsUpdate=!0,Er(w,F,X),w.side=Gn):Er(w,F,X)}this.compile=function(w,F,X=null){X===null&&(X=w),d=Qt.get(X),d.init(F),S.push(d),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),w!==X&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let Y=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let gt=0;gt<lt.length;gt++){let St=lt[gt];oe(St,X,O),Y.add(St)}else oe(lt,X,O),Y.add(lt)}),S.pop(),d=null,Y},this.compileAsync=function(w,F,X=null){let Y=this.compile(w,F,X);return new Promise(O=>{function lt(){if(Y.forEach(function(gt){Pt.get(gt).currentProgram.isReady()&&Y.delete(gt)}),Y.size===0){O(w);return}setTimeout(lt,10)}Nt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let mn=null;function Un(w){mn&&mn(w)}function zc(){Ti.stop()}function kc(){Ti.start()}let Ti=new wu;Ti.setAnimationLoop(Un),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(w){mn=w,$.setAnimationLoop(w),w===null?Ti.stop():Ti.start()},$.addEventListener("sessionstart",zc),$.addEventListener("sessionend",kc),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,F,C),d=Qt.get(w,S.length),d.init(F),S.push(d),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(tt),q=this.localClippingEnabled,st=ot.init(this.clippingPlanes,q),m=yt.get(w,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){let lt=b.xr.getDepthSensingMesh();lt!==null&&oo(lt,F,-1/0,b.sortObjects)}oo(w,F,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(it,ct),wt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,wt&&Dt.addToRenderList(m,w),this.info.render.frame++,st===!0&&ot.beginShadows();let X=d.state.shadowsArray;Mt.render(X,w,F),st===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){let lt=F.cameras;if(O.length>0)for(let gt=0,St=lt.length;gt<St;gt++){let Tt=lt[gt];Hc(Y,O,w,Tt)}wt&&Dt.render(w);for(let gt=0,St=lt.length;gt<St;gt++){let Tt=lt[gt];Vc(m,w,Tt,Tt.viewport)}}else O.length>0&&Hc(Y,O,w,F),wt&&Dt.render(w),Vc(m,w,F);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(b,w,F),fe.resetDefaultState(),y=-1,x=null,S.pop(),S.length>0?(d=S[S.length-1],st===!0&&ot.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function oo(w,F,X,Y){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){Y&&ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);let gt=K.update(w),St=w.material;St.visible&&m.push(w,gt,St,X,ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let gt=K.update(w),St=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ft.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),ft.copy(gt.boundingSphere.center)),ft.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(St)){let Tt=gt.groups;for(let zt=0,Gt=Tt.length;zt<Gt;zt++){let At=Tt[zt],ne=St[At.materialIndex];ne&&ne.visible&&m.push(w,gt,ne,X,ft.z,At)}}else St.visible&&m.push(w,gt,St,X,ft.z,null)}}let lt=w.children;for(let gt=0,St=lt.length;gt<St;gt++)oo(lt[gt],F,X,Y)}function Vc(w,F,X,Y){let O=w.opaque,lt=w.transmissive,gt=w.transparent;d.setupLightsView(X),st===!0&&ot.setGlobalState(b.clippingPlanes,X),Y&&Lt.viewport(R.copy(Y)),O.length>0&&Ar(O,F,X),lt.length>0&&Ar(lt,F,X),gt.length>0&&Ar(gt,F,X),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Hc(w,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Mn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?lr:Yn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let lt=d.state.transmissionRenderTarget[Y.id],gt=Y.viewport||R;lt.setSize(gt.z,gt.w);let St=b.getRenderTarget();b.setRenderTarget(lt),b.getClearColor(N),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),wt&&Dt.render(X);let Tt=b.toneMapping;b.toneMapping=pi;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),st===!0&&ot.setGlobalState(b.clippingPlanes,Y),Ar(w,X,Y),T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let At=0,ne=F.length;At<ne;At++){let de=F[At],me=de.object,Ye=de.geometry,re=de.material,Ct=de.group;if(re.side===Gn&&me.layers.test(Y.layers)){let Nn=re.side;re.side=Je,re.needsUpdate=!0,Gc(me,X,Y,Ye,re,Ct),re.side=Nn,re.needsUpdate=!0,Gt=!0}}Gt===!0&&(T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt))}b.setRenderTarget(St),b.setClearColor(N,Z),zt!==void 0&&(Y.viewport=zt),b.toneMapping=Tt}function Ar(w,F,X){let Y=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=w.length;O<lt;O++){let gt=w[O],St=gt.object,Tt=gt.geometry,zt=Y===null?gt.material:Y,Gt=gt.group;St.layers.test(X.layers)&&Gc(St,F,X,Tt,zt,Gt)}}function Gc(w,F,X,Y,O,lt){w.onBeforeRender(b,F,X,Y,O,lt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(b,F,X,Y,w,lt),O.transparent===!0&&O.side===Gn&&O.forceSinglePass===!1?(O.side=Je,O.needsUpdate=!0,b.renderBufferDirect(X,F,Y,O,w,lt),O.side=mi,O.needsUpdate=!0,b.renderBufferDirect(X,F,Y,O,w,lt),O.side=Gn):b.renderBufferDirect(X,F,Y,O,w,lt),w.onAfterRender(b,F,X,Y,O,lt)}function Er(w,F,X){F.isScene!==!0&&(F=at);let Y=Pt.get(w),O=d.state.lights,lt=d.state.shadowsArray,gt=O.state.version,St=Et.getParameters(w,O.state,lt,F,X),Tt=Et.getProgramCacheKey(St),zt=Y.programs;Y.environment=w.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(w.isMeshStandardMaterial?W:_).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",Ht),zt=new Map,Y.programs=zt);let Gt=zt.get(Tt);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===gt)return qc(w,St),Gt}else St.uniforms=Et.getUniforms(w),w.onBeforeCompile(St,b),Gt=Et.acquireProgram(St,Tt),zt.set(Tt,Gt),Y.uniforms=St.uniforms;let At=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=ot.uniform),qc(w,St),Y.needsLights=Lf(w),Y.lightsStateVersion=gt,Y.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function Wc(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=vs.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function qc(w,F){let X=Pt.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function If(w,F,X,Y,O){F.isScene!==!0&&(F=at),T.resetTextureUnits();let lt=F.fog,gt=Y.isMeshStandardMaterial?F.environment:null,St=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Es,Tt=(Y.isMeshStandardMaterial?W:_).get(Y.envMap||gt),zt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,de=!!X.morphAttributes.color,me=pi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=b.toneMapping);let Ye=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,re=Ye!==void 0?Ye.length:0,Ct=Pt.get(Y),Nn=d.state.lights;if(st===!0&&(q===!0||w!==x)){let an=w===x&&Y.id===y;ot.setState(Y,w,an)}let ae=!1;Y.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Nn.state.version||Ct.outputColorSpace!==St||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==Tt||Y.fog===!0&&Ct.fog!==lt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ot.numPlanes||Ct.numIntersection!==ot.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==Gt||Ct.morphTargets!==At||Ct.morphNormals!==ne||Ct.morphColors!==de||Ct.toneMapping!==me||Ct.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Ct.__version=Y.version);let gn=Ct.currentProgram;ae===!0&&(gn=Er(Y,F,O));let Yi=!1,tn=!1,Bs=!1,ge=gn.getUniforms(),An=Ct.uniforms;if(Lt.useProgram(gn.program)&&(Yi=!0,tn=!0,Bs=!0),Y.id!==y&&(y=Y.id,tn=!0),Yi||x!==w){Lt.buffers.depth.getReversed()?(V.copy(w.projectionMatrix),bd(V),wd(V),ge.setValue(D,"projectionMatrix",V)):ge.setValue(D,"projectionMatrix",w.projectionMatrix),ge.setValue(D,"viewMatrix",w.matrixWorldInverse);let ii=ge.map.cameraPosition;ii!==void 0&&ii.setValue(D,ht.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,tn=!0,Bs=!0)}if(O.isSkinnedMesh){ge.setOptional(D,O,"bindMatrix"),ge.setOptional(D,O,"bindMatrixInverse");let an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ge.setValue(D,"boneTexture",an.boneTexture,T))}O.isBatchedMesh&&(ge.setOptional(D,O,"batchingTexture"),ge.setValue(D,"batchingTexture",O._matricesTexture,T),ge.setOptional(D,O,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",O._indirectTexture,T),ge.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",O._colorsTexture,T));let zs=X.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&Ft.update(O,X,gn),(tn||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,ge.setValue(D,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(An.envMap.value=Tt,An.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),tn&&(ge.setValue(D,"toneMappingExposure",b.toneMappingExposure),Ct.needsLights&&Pf(An,Bs),lt&&Y.fog===!0&&pt.refreshFogUniforms(An,lt),pt.refreshMaterialUniforms(An,Y,k,nt,d.state.transmissionRenderTarget[w.id]),vs.upload(D,Wc(Ct),An,T)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(vs.upload(D,Wc(Ct),An,T),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(D,"center",O.center),ge.setValue(D,"modelViewMatrix",O.modelViewMatrix),ge.setValue(D,"normalMatrix",O.normalMatrix),ge.setValue(D,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let an=Y.uniformsGroups;for(let ii=0,si=an.length;ii<si;ii++){let Xc=an[ii];U.update(Xc,gn),U.bind(Xc,gn)}}return gn}function Pf(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Lf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,F,X){Pt.get(w.texture).__webglTexture=F,Pt.get(w.depthTexture).__webglTexture=X;let Y=Pt.get(w);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let X=Pt.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,X=0){C=w,E=F,I=X;let Y=!0,O=null,lt=!1,gt=!1;if(w){let Tt=Pt.get(w);if(Tt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(Tt.__hasExternalTextures)T.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let At=w.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Pt.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(gt=!0);let Gt=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?O=Gt[F][X]:O=Gt[F],lt=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?O=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[X]:O=Gt,R.copy(w.viewport),H.copy(w.scissor),P=w.scissorTest}else R.copy(xt).multiplyScalar(k).floor(),H.copy(Rt).multiplyScalar(k).floor(),P=Bt;if(Lt.bindFramebuffer(D.FRAMEBUFFER,O)&&Y&&Lt.drawBuffers(w,O),Lt.viewport(R),Lt.scissor(H),Lt.setScissorTest(P),lt){let Tt=Pt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,X)}else if(gt){let Tt=Pt.get(w.texture),zt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.__webglTexture,X||0,zt)}y=-1},this.readRenderTargetPixels=function(w,F,X,Y,O,lt,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){Lt.bindFramebuffer(D.FRAMEBUFFER,St);try{let Tt=w.texture,zt=Tt.format,Gt=Tt.type;if(!Zt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-Y&&X>=0&&X<=w.height-O&&D.readPixels(F,X,Y,O,qt.convert(zt),qt.convert(Gt),lt)}finally{let Tt=C!==null?Pt.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(D.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,Y,O,lt,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){let Tt=w.texture,zt=Tt.format,Gt=Tt.type;if(!Zt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-Y&&X>=0&&X<=w.height-O){Lt.bindFramebuffer(D.FRAMEBUFFER,St);let At=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),D.readPixels(F,X,Y,O,qt.convert(zt),qt.convert(Gt),0);let ne=C!==null?Pt.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(D.FRAMEBUFFER,ne);let de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Md(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(At),D.deleteSync(de),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,X=0){w.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let Y=Math.pow(2,-X),O=Math.floor(w.image.width*Y),lt=Math.floor(w.image.height*Y),gt=F!==null?F.x:0,St=F!==null?F.y:0;T.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,gt,St,O,lt),Lt.unbindTexture()},this.copyTextureToTexture=function(w,F,X=null,Y=null,O=0){w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let lt,gt,St,Tt,zt,Gt,At,ne,de,me=w.isCompressedTexture?w.mipmaps[O]:w.image;X!==null?(lt=X.max.x-X.min.x,gt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,zt=X.min.y,Gt=X.isBox3?X.min.z:0):(lt=me.width,gt=me.height,St=me.depth||1,Tt=0,zt=0,Gt=0),Y!==null?(At=Y.x,ne=Y.y,de=Y.z):(At=0,ne=0,de=0);let Ye=qt.convert(F.format),re=qt.convert(F.type),Ct;F.isData3DTexture?(T.setTexture3D(F,0),Ct=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Ct=D.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Nn=D.getParameter(D.UNPACK_ROW_LENGTH),ae=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gn=D.getParameter(D.UNPACK_SKIP_PIXELS),Yi=D.getParameter(D.UNPACK_SKIP_ROWS),tn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Tt),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gt);let Bs=w.isDataArrayTexture||w.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let An=Pt.get(w),zs=Pt.get(F),an=Pt.get(An.__renderTarget),ii=Pt.get(zs.__renderTarget);Lt.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),Lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<St;si++)Bs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,O,Gt+si),w.isDepthTexture?(ge&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(F).__webglTexture,O,de+si),D.blitFramebuffer(Tt,zt,lt,gt,At,ne,lt,gt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ge?D.copyTexSubImage3D(Ct,O,At,ne,de+si,Tt,zt,lt,gt):D.copyTexSubImage2D(Ct,O,At,ne,de+si,Tt,zt,lt,gt);Lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ge?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Ct,O,At,ne,de,lt,gt,St,Ye,re,me.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,O,At,ne,de,lt,gt,St,Ye,me.data):D.texSubImage3D(Ct,O,At,ne,de,lt,gt,St,Ye,re,me):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,At,ne,lt,gt,Ye,re,me.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,At,ne,me.width,me.height,Ye,me.data):D.texSubImage2D(D.TEXTURE_2D,O,At,ne,lt,gt,Ye,re,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,Nn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,tn),O===0&&F.generateMipmaps&&D.generateMipmap(Ct),Lt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,X=null,Y=null,O=0){return w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,X,Y,O)},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){E=0,I=0,C=null,Lt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new B,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $t(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nr=class extends Zn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ls,Ws=new B,cs=new B,hs=new B,us=new Yt,qs=new Yt,Cu=new Ut,$r=new B,Xs=new B,Jr=new B,Xh=new Yt,zo=new Yt,Yh=new Yt,Sa=class extends Ce{constructor(t=new nr){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wa(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new er(n,3,0,!1)),ls.setAttribute("uv",new er(n,2,3,!1))}this.geometry=ls,this.material=t,this.center=new Yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Kr($r.set(-.5,-.5,0),hs,a,cs,s,r),Kr(Xs.set(.5,-.5,0),hs,a,cs,s,r),Kr(Jr.set(.5,.5,0),hs,a,cs,s,r),Xh.set(0,0),zo.set(1,0),Yh.set(1,1);let o=t.ray.intersectTriangle($r,Xs,Jr,!1,Ws);if(o===null&&(Kr(Xs.set(-.5,.5,0),hs,a,cs,s,r),zo.set(0,1),o=t.ray.intersectTriangle($r,Jr,Xs,!1,Ws),o===null))return;let l=t.ray.origin.distanceTo(Ws);l<t.near||l>t.far||e.push({distance:l,point:Ws.clone(),uv:fi.getInterpolation(Ws,$r,Xs,Jr,Xh,zo,Yh,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Kr(i,t,e,n,s,r){us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qs.x=r*us.x-s*us.y,qs.y=s*us.x+r*us.y):qs.copy(us),i.copy(t),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4(Cu)}var Zh=new B,$h=new ve,Jh=new ve,vv=new B,Kh=new Ut,Qr=new B,ko=new Pn,Qh=new Ut,Vo=new js,Ta=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jc,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(s),t.ray.intersectsSphere(ko)!==!1&&(Qh.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(Qh),!(this.boundingBox!==null&&Vo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===od?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$h.fromBufferAttribute(s.attributes.skinIndex,t),Jh.fromBufferAttribute(s.attributes.skinWeight,t),Zh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Jh.getComponent(r);if(a!==0){let o=$h.getComponent(r);Kh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(vv.copy(Zh).applyMatrix4(Kh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},ir=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},Aa=class extends Ne{constructor(t=null,e=1,n=1,s,r,a,o,l,c=sn,u=sn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jh=new Ut,xv=new Ut,Ea=class i{constructor(t=[],e=[]){this.uuid=qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:xv;jh.multiplyMatrices(o,e[r]),jh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Aa(e,t,t,ln,_n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ir),this.bones.push(a),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},$n=class extends $t{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new Ut,tu=new Ut,jr=[],eu=new In,yv=new Ut,Ys=new ue,Zs=new Pn,ki=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),eu.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Zs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),tu.multiplyMatrices(n,fs),Ys.matrixWorld=tu,Ys.raycast(t,jr);for(let a=0,o=jr.length;a<o;a++){let l=jr[a];l.instanceId=r,l.object=this,e.push(l)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(s*this.count),s,this.count,cc,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var sr=class extends Zn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nu=new Ut,ql=new js,ta=new Pn,ea=new B,Ca=class extends Ce{constructor(t=new be,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;nu.copy(s).invert(),ql.copy(t.ray).applyMatrix4(nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,v=p;g<v;g++){let m=c.getX(g);ea.fromBufferAttribute(h,m),iu(ea,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,v=p;g<v;g++)ea.fromBufferAttribute(h,g),iu(ea,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function iu(i,t,e,n,s,r,a){let o=ql.distanceSqToPoint(i);if(o<e){let l=new B;ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends Ne{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ia=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,u=new Yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rr=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,v=[],m=n/2,d=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(p,2));function M(){let b=new B,L=new B,E=0,I=(e-t)/n;for(let C=0;C<=r;C++){let y=[],x=C/r,R=x*(e-t)+t;for(let H=0;H<=s;H++){let P=H/s,N=P*l+o,Z=Math.sin(N),G=Math.cos(N);L.x=R*Z,L.y=-x*n+m,L.z=R*G,h.push(L.x,L.y,L.z),b.set(Z,I,G).normalize(),f.push(b.x,b.y,b.z),p.push(P,1-x),y.push(g++)}v.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let x=v[y][C],R=v[y+1][C],H=v[y+1][C+1],P=v[y][C+1];(t>0||y!==0)&&(u.push(x,R,P),E+=3),(e>0||y!==r-1)&&(u.push(R,H,P),E+=3)}c.addGroup(d,E,0),d+=E}function S(b){let L=g,E=new Yt,I=new B,C=0,y=b===!0?t:e,x=b===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;let R=g;for(let H=0;H<=s;H++){let N=H/s*l+o,Z=Math.cos(N),G=Math.sin(N);I.x=y*G,I.y=m*x,I.z=y*Z,h.push(I.x,I.y,I.z),f.push(0,x,0),E.x=Z*.5+.5,E.y=G*.5*x+.5,p.push(E.x,E.y),g++}for(let H=0;H<s;H++){let P=L+H,N=R+H;b===!0?u.push(N,N+1,P):u.push(N+1,N,P),C+=3}c.addGroup(d,C,b===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pa=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new B,f=new B,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let M=[],S=d/n,b=0;d===0&&a===0?b=.5/e:d===n&&l===Math.PI&&(b=-.5/e);for(let L=0;L<=e;L++){let E=L/e;h.x=-t*Math.cos(s+E*r)*Math.sin(a+S*o),h.y=t*Math.cos(a+S*o),h.z=t*Math.sin(s+E*r)*Math.sin(a+S*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+b,1-S),M.push(c++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let S=u[d][M+1],b=u[d][M],L=u[d+1][M],E=u[d+1][M+1];(d!==0||a>0)&&p.push(S,b,E),(d!==n-1||l<Math.PI)&&p.push(b,L,E)}this.setIndex(p),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hn=class extends Zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function na(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _v(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=t,o=2*e-n;break;case jc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=t,l=2*n-e;break;case jc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,M=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let L=0;L!==o;++L)r[L]=d*a[u+L]+M*a[c+L]+S*a[l+L]+b*a[h+L];return r}},Yl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Zl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=na(e,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:na(t.times,Array),values:na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_v(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let v=e[h+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=El;var Vi=class extends bn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=la;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends bn{};$l.prototype.ValueTypeName="color";var Jl=class extends bn{};Jl.prototype.ValueTypeName="number";var Kl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Xt.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends bn{InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends bn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=la;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends bn{};Ql.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Mv=new jl,tc=class{constructor(t){this.manager=t!==void 0?t:Mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},or=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ho=new Ut,su=new B,ru=new B,Da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ec=class extends Da{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=ha*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ua=class extends ar{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ec}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nc=class extends Da{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var pc="\\[\\]\\.:\\/",bv=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",wv="[^"+pc.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",mc),Tv=/(WCOD+)?/.source.replace("WCOD",wv),Av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Cv=new RegExp("^"+Sv+Tv+Av+Ev+"$"),Rv=["material","materials","bones","map"],ic=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bv,"")}static parseTrackName(t){let e=Cv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=ic;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Rs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Ru(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let v=0;v<a[u].length;++v)p.push(a[u][v][f]);let g=Ru(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Ru(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new $t(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<e;g++){let v=u.getComponent(f,g);o.setComponent(f+h,g,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var un=Uint8Array,Is=Uint16Array,Iv=Int32Array,Iu=new un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Pu=new un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Pv=new un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Lu=function(i,t){for(var e=new Is(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Iv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Du=Lu(Iu,2),Uu=Du.b,Lv=Du.r;Uu[28]=258,Lv[258]=28;var Nu=Lu(Pu,0),Dv=Nu.b,Rx=Nu.r,xc=new Is(32768);for(se=0;se<32768;++se)Jn=(se&43690)>>1|(se&21845)<<1,Jn=(Jn&52428)>>2|(Jn&13107)<<2,Jn=(Jn&61680)>>4|(Jn&3855)<<4,xc[se]=((Jn&65280)>>8|(Jn&255)<<8)>>1;var Jn,se,cr=(function(i,t,e){for(var n=i.length,s=0,r=new Is(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Is(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Is(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],h=a[i[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[xc[h]>>l]=c}else for(o=new Is(n),s=0;s<n;++s)i[s]&&(o[s]=xc[a[i[s]-1]++]>>15-i[s]);return o}),hr=new un(288);for(se=0;se<144;++se)hr[se]=8;var se;for(se=144;se<256;++se)hr[se]=9;var se;for(se=256;se<280;++se)hr[se]=7;var se;for(se=280;se<288;++se)hr[se]=8;var se,Fu=new un(32);for(se=0;se<32;++se)Fu[se]=5;var se;var Uv=cr(hr,9,1);var Nv=cr(Fu,5,1),gc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},wn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},vc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Fv=function(i){return(i+7)/8|0},Ov=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new un(i.subarray(t,e))};var Bv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Sn=function(i,t,e){var n=new Error(t||Bv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Sn),!e)throw n;return n},zv=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new un(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new un(s*3));var c=function(at){var wt=e.length;if(at>wt){var It=new un(Math.max(wt*2,at));It.set(e),e=It}},u=t.f||0,h=t.p||0,f=t.b||0,p=t.l,g=t.d,v=t.m,m=t.n,d=s*8;do{if(!p){u=wn(i,h,1);var M=wn(i,h+1,3);if(h+=3,M)if(M==1)p=Uv,g=Nv,v=9,m=5;else if(M==2){var E=wn(i,h,31)+257,I=wn(i,h+10,15)+4,C=E+wn(i,h+5,31)+1;h+=14;for(var y=new un(C),x=new un(19),R=0;R<I;++R)x[Pv[R]]=wn(i,h+R*3,7);h+=I*3;for(var H=gc(x),P=(1<<H)-1,N=cr(x,H,1),R=0;R<C;){var Z=N[wn(i,h,P)];h+=Z&15;var S=Z>>4;if(S<16)y[R++]=S;else{var G=0,nt=0;for(S==16?(nt=3+wn(i,h,3),h+=2,G=y[R-1]):S==17?(nt=3+wn(i,h,7),h+=3):S==18&&(nt=11+wn(i,h,127),h+=7);nt--;)y[R++]=G}}var k=y.subarray(0,E),it=y.subarray(E);v=gc(k),m=gc(it),p=cr(k,v,1),g=cr(it,m,1)}else Sn(1);else{var S=Fv(h)+4,b=i[S-4]|i[S-3]<<8,L=S+b;if(L>s){l&&Sn(0);break}o&&c(f+b),e.set(i.subarray(S,L),f),t.b=f+=b,t.p=h=L*8,t.f=u;continue}if(h>d){l&&Sn(0);break}}o&&c(f+131072);for(var ct=(1<<v)-1,xt=(1<<m)-1,Rt=h;;Rt=h){var G=p[vc(i,h)&ct],Bt=G>>4;if(h+=G&15,h>d){l&&Sn(0);break}if(G||Sn(2),Bt<256)e[f++]=Bt;else if(Bt==256){Rt=h,p=null;break}else{var J=Bt-254;if(Bt>264){var R=Bt-257,st=Iu[R];J=wn(i,h,(1<<st)-1)+Uu[R],h+=st}var q=g[vc(i,h)&xt],V=q>>4;q||Sn(3),h+=q&15;var it=Dv[V];if(V>3){var st=Pu[V];it+=vc(i,h)&(1<<st)-1,h+=st}if(h>d){l&&Sn(0);break}o&&c(f+131072);var tt=f+J;if(f<it){var ht=r-it,ft=Math.min(it,tt);for(ht+f<0&&Sn(3);f<ft;++f)e[f]=n[ht+f]}for(;f<tt;++f)e[f]=e[f-it]}}t.l=p,t.p=Rt,t.b=f,t.f=u,p&&(u=1,t.m=v,t.d=g,t.n=m)}while(!u);return f!=e.length&&a?Ov(e,0,f):e.subarray(0,f)};var kv=new un(0);var Vv=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Sn(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&Sn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function za(i,t){return zv(i.subarray(Vv(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Hv=typeof TextDecoder<"u"&&new TextDecoder,Gv=0;try{Hv.decode(kv,{stream:!0}),Gv=1}catch{}var Ou=async(i,t)=>{let e=await createImageBitmap(new Blob([i],{type:"image/webp"}),{colorSpaceConversion:"none"}),n=new Ne(e);return n.flipY=!1,n.anisotropy=8,t&&(n.colorSpace=Re),n.needsUpdate=!0,n};function ka(i){let t=new hn({metalness:0,...i});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",Ot.normal_fragment_maps.replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;","vec3 mapN;mapN.xy=vec2(texture2D(normalMap,vNormalMapUv*vec2(1.,.5)).g,texture2D(normalMap,vNormalMapUv*vec2(1.,.5)+vec2(0.,.5)).g)*2.-1.;mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));"))},t}async function Bu(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=e.off,s=4+t,r=e.nv,a=(f,p,g,v)=>{let m=za(new Uint8Array(i,s+n[p*2],n[p*2+1])),d=new Uint8Array(m.length),M=m.length/v;for(let S=0,b=0;S<v;S++)for(let L=S,E=0;E<M;E++,L+=v)d[L]=m[b++];return new f(d.buffer,0,g)},o=new be,l=a(Int16Array,0,r*4,8),c=new Float32Array(r*3);for(let f=0;f<r;f++)for(let p=0;p<3;p++)c[f*3+p]=l[f*4+p]*e.sc+e.mid[p];o.setAttribute("position",new $t(c,3)),o.setAttribute("normal",new $t(a(Int8Array,1,r*4,4),4,!0)),o.setAttribute("uv",new $t(a(Uint16Array,2,r*2,4),2,!0)),o.setAttribute("skinIndex",new $t(a(Uint8Array,3,r*4,4),4)),o.setAttribute("skinWeight",new $t(a(Uint8Array,4,r*4,4),4,!0)),o.setIndex(new $t(a(Uint16Array,5,e.nf*3,6),1));let[u,h]=await Promise.all([Ou(new Uint8Array(i,s+n[12],n[13]),1),Ou(new Uint8Array(i,s+n[14],n[15]))]);return o.computeTangents(),Wv(o,e.bones),{g:o,map:u,nrm:h,bones:e.bones}}function Wv(i,t){let e=l=>t.findIndex(c=>c[0]===l),n=l=>new B(...t[e(l)].slice(2)),s=i.attributes.position,r=i.attributes.skinIndex,a=i.attributes.skinWeight,o=new B;for(let l of["L","R"]){let c=n("hand"+l),u=c.clone().sub(n("fore"+l)).normalize(),h=e("fore"+l),f=e("hand"+l);for(let p=0;p<s.count;p++){let g=0;for(let M=0;M<4;M++)[h,f].includes(r.getComponent(p,M))&&(g+=a.getComponent(p,M));if(g<.95)continue;let v=o.fromBufferAttribute(s,p).sub(c).dot(u);if(v>.028)continue;let m=Math.max(0,(v+.05)/.078),d=m*m*(3-2*m);r.setXYZW(p,h,f,0,0),a.setXYZW(p,1-d,d,0,0)}}}function zu(i,t){let e={},n=i.bones.map(([r,a,o,l,c])=>{let u=new ir;if(u.name=r,u.userData.rest=new B(o,l,c),a>=0){let h=i.bones[a];u.position.set(o-h[2],l-h[3],c-h[4])}else u.position.set(o,l,c);return u.userData.pos=u.position.clone(),e[r]=u});i.bones.forEach(([,r],a)=>{r>=0&&n[r].add(n[a])});let s=new Ta(i.g,t||ka({map:i.map,normalMap:i.nrm,roughness:.78}));return s.add(n[0]),s.updateMatrixWorld(!0),s.bind(new Ea(n)),s.frustumCulled=!1,{m:s,B:e,list:n}}var A=(i,t,e)=>new B(i,t,e),Kt=(i,t,e)=>Math.min(e,Math.max(t,i)),jn=(i,t,e)=>i+(t-i)*e,Qn={io:i=>i<.5?4*i*i*i:1-(2-2*i)**3/2,out:i=>1-(1-i)**3,in:i=>i*i,lin:i=>i,back:i=>1+2.4*(i-1)**3+1.4*(i-1)**2},yc=i=>1-i*i*i*(10-i*(15-6*i)),ku=i=>i-i*i*i*(6-i*(8-3*i)),Vu=(i,t)=>{let e=Math.hypot(i.x,i.y,i.z),n=e<1e-6?2:2*Math.atan2(e,i.w)/e;return t.set(i.x*n,i.y*n,i.z*n)},qv=(i,t)=>{let e=i.length();return e<1e-6?t.identity():t.setFromAxisAngle(Xv.copy(i).divideScalar(e),e)},Xv=new B,Va=new Xt,ze=new Xt,Yv=new Ut,Hu=new Xt,Zv=new Xt,fr=A(),$v=A(),Jv=A(),_c=A(),ur=A(),Ln=new Ke,Kn=(i,t,e)=>{let n=fr.copy(i).normalize(),s=$v.crossVectors(n,t).normalize(),r=Jv.crossVectors(s,n);return e.setFromRotationMatrix(Yv.makeBasis(n,r,s))},Kv={flat:[.12,.1,.16,.1],rest:[.42,.5,.6,.3],fan:[.35,.45,.6,.95],mine:[.8,.85,.95,.45],grip:[.55,1.35,1.4,.8],cup:[.75,.8,.9,.7],tilt:[.6,.65,.75,.9],lid:[.18,.2,.3,.25],claw:[.62,.62,.66,.55],point:[0,1.5,1.55,.9],fist:[1.45,1.5,1.55,1],pinch:[.75,.85,1.1,.8],open:[0,0,.05,0]},Gi=(i,t,e,n="rest")=>({p:i,f:t.clone().normalize(),u:e.clone().normalize(),c:Kv[n]||n});function Qv(i){if(i.fpg)return{...i,g:i.fpg};let t=i.g.attributes,e=t.skinIndex,n=t.skinWeight,s=i.g.index.array,r=t.position.count,a=A(),o=C=>i.bones.findIndex(y=>y[0]===C),l=C=>A(...i.bones[o(C)].slice(2)),c=i.bones.map(([C])=>/^(arm|fore|hand|f\d|t[abc])/.test(C)?C.at(-1):""),u={};for(let C of["L","R"]){let y=l("arm"+C),x=l("fore"+C).sub(y),R=x.length();u[C]={o:y,x:x.divideScalar(R),l:R,k:o("arm"+C)}}let h=new Array(r).fill(""),f={},p=C=>{let y=u[h[C]];return a.fromBufferAttribute(t.position,C).sub(y.o).dot(y.x)/y.l};for(let C=0;C<r;C++){let y={L:0,R:0};for(let R=0;R<4;R++){let H=c[e.getComponent(C,R)];H&&(y[H]+=n.getComponent(C,R))}let x=y.L>y.R?"L":"R";y[x]>.6&&(h[C]=x,f[C]=y[x],p(C)<.22&&(h[C]=""))}let g=[],v=C=>[0,1,2].map(y=>Math.round(t.position.getComponent(C,y)*2e4)).join(),m=new Map;for(let C=0;C<s.length;C+=3){let y=[s[C],s[C+1],s[C+2]];if(y.every(x=>h[x])){g.push(...y);for(let x=0;x<3;x++){let R=y[x],H=y[(x+1)%3],P=v(R),N=v(H),Z=P<N?P+"|"+N:N+"|"+P;m.set(Z,m.has(Z)?null:[R,H])}}}let d=[...m.values()].filter(C=>C&&p(C[0])<.5&&p(C[1])<.5),M=new Map;for(let[C,y]of d)for(let x of[C,y])M.has(x)||M.set(x,r+M.size);for(let[C,y]of d)g.push(y,C,M.get(C),y,M.get(C),M.get(y));let S=new be,b=r+M.size;for(let C in t){let y=t[C],x=y.itemSize,R=new y.array.constructor(b*x);R.set(y.array.subarray(0,r*x));for(let[H,P]of M)for(let N=0;N<x;N++)R[P*x+N]=R[H*x+N];S.setAttribute(C,new $t(R,x,y.normalized))}let L=S.attributes.skinIndex,E=S.attributes.skinWeight,I=S.attributes.position;for(let C=0;C<r;C++)if(h[C])for(let y=0;y<4;y++)E.setComponent(C,y,c[L.getComponent(C,y)]===h[C]?E.getComponent(C,y)/f[C]:0);for(let[C,y]of M)for(let x of[C,y]){let R=u[h[C]];L.setXYZW(x,R.k,0,0,0),E.setXYZW(x,1,0,0,0),x===y&&(a.fromBufferAttribute(I,C).addScaledVector(R.x,-.5),I.setXYZ(y,a.x,a.y,a.z))}return S.setIndex(g),i.fpg=S,{...i,g:S}}var yi=class{constructor(t,{arms:e=!1,mat:n}={}){let s=e?Qv(t):t,{m:r,B:a}=zu(s,n);this.root=new $e,this.root.add(r),this.mesh=r,this.B=a,this.arms=e,r.castShadow=!0;let o=l=>a[l].userData.rest;this.rest=o,this.S={};for(let l of["L","R"]){let c=A().subVectors(o("hand"+l),o("fore"+l)).normalize(),u=A().subVectors(o("fore"+l),o("arm"+l)).normalize(),h=A(0,0,1),f=h.clone().addScaledVector(c,-c.z).normalize(),p=A().crossVectors(c,f);l==="R"&&p.negate();let g=c.clone().multiplyScalar(.78).addScaledVector(f,.62);this.S[l]={l1:o("arm"+l).distanceTo(o("fore"+l)),l2:o("fore"+l).distanceTo(o("hand"+l)),Q1:Kn(u,h,new Xt).invert(),Q2:Kn(c,f,new Xt).invert(),curl:A().crossVectors(c,p).normalize(),th:A().crossVectors(g,p.clone().addScaledVector(f,-.55)).normalize(),hd:c,hs:f,hn:p,sock:Kn(c,f,new Xt),sh:null}}this.vv={},this.fol={t:0,l:0},this.v={y:-.33,z:0,lean:.04,twist:0,side:0,yaw:0,pitch:.12,roll:0,jaw:0,lid:0,ear:0,legs:1},this.tw=[],this.h={L:Gi(A(.2,.835,.36),A(-.35,-.05,1),A(-1,0,-.3),"flat"),R:Gi(A(-.2,.835,.36),A(.35,-.05,1),A(1,0,-.3),"flat")},this.ht={},this.t=Math.random()*9,this.blink=1+Math.random()*3,this.look=null,this.life=1,this.shake=0,this.update(0)}to(t,e=.4,n="io"){for(let s in t)this.tw=this.tw.filter(r=>r.k!==s),e<=0?(this.v[s]=t[s],this.vv[s]=0):this.tw.push({k:s,a:this.v[s],b:t[s],v:n==="io"?Kt(this.vv[s]||0,-5,5):0,t:0,dur:e,f:n==="io"?null:Qn[n]});return this}move(t,e,n=.4,{arc:s=0,ease:r="io"}={}){let a=this.h[t],o=typeof e=="function"?e():e;a.q||=Kn(a.f,a.u,new Xt),Kn(o.f,o.u,Va),ze.copy(Va).invert().premultiply(a.q),ze.w<0&&ze.set(-ze.x,-ze.y,-ze.z,-ze.w);let l=r==="io",c=l&&a.vp;return this.ht[t]={to:e,t:0,dur:n,arc:s,f:l?null:Qn[r],dp:a.p.clone().sub(o.p),dr:Vu(ze,A()),dc:a.c.map((u,h)=>u-o.c[h]),vp:c?a.vp.clone().clampLength(0,2.6):A(),vr:c?a.vr.clone().clampLength(0,11):A()},this}bone(t,e){return e.setFromMatrixPosition(this.B[t].matrixWorld)}spot(t,e,n,s,r=A()){let a=this.S[t];return r.copy(this.rest("hand"+t)).addScaledVector(a.hd,e).addScaledVector(a.hs,n).addScaledVector(a.hn,s).sub(this.rest("hand"+t))}hold(t,e,n,s){let r=this.S[t];this.B["hand"+t].add(e),e.position.copy(this.spot(t,...n)),e.quaternion.copy(r.sock).multiply(s)}update(t){this.t+=t;let e=this.v,n=this.B,s=this.t,r=this.life;for(let u of this.tw){u.t+=t;let h=Kt(u.t/u.dur,0,1),f=e[u.k];e[u.k]=u.f?jn(u.a,u.b,u.f(h)):u.b+(u.a-u.b)*yc(h)+u.v*u.dur*ku(h),t>0&&(this.vv[u.k]=h<1?(e[u.k]-f)/t:0)}if(this.tw=this.tw.filter(u=>u.t<u.dur),this.look&&r){let u=1-Math.exp(-t*5);e.yaw+=(Kt(this.look[0],-1.15,1.15)-e.yaw)*u,e.pitch+=(Kt(this.look[1],-.5,.6)-e.pitch)*u}this.blink-=t,this.blink<0&&(this.blink=2+Math.random()*4);let a=Math.max(this.blink<.16?Math.sin(this.blink/.16*Math.PI):0,e.lid)*1.05,o=Math.sin(s*1.7)*r,l=Math.sin(s*.63)*r,c=this.shake*Math.sin(s*47);if(this.arms)n.hips.position.y=.95+e.y,this.chestQ=new Xt,this.chestP=n.chest.userData.rest.clone().add(A(0,e.y,0));else{let u=this.h.L.p,h=this.h.R.p,f=this.fol,p=1-Math.exp(-t*9),g=e.legs*r;f.t+=(Kt((h.z-u.z)*.75,-.34,.34)*g-f.t)*p,f.l+=(Kt((Math.max(h.z,u.z)-.4)*.85,0,.22)*g-f.l)*p;let v=e.lean+f.l,m=e.twist+f.t;n.hips.position.y=.95+e.y+o*.002,n.hips.position.z=e.z,n.hips.quaternion.setFromEuler(Ln.set(v*.3,0,e.side*.4));let d=n.spine.quaternion.setFromEuler(Ln.set(v*.4+o*.012,m*.4+l*.012,e.side*.3)),M=n.chest.quaternion.setFromEuler(Ln.set(v*.3+o*.016,m*.6+e.yaw*.14,e.side*.3+l*.01)),S=Hu.copy(n.hips.quaternion).multiply(d).multiply(M),b=Zv.setFromEuler(Ln.set(e.pitch+o*.012+c*.01,e.yaw+l*.03,e.roll+c*.012,"YXZ")),L=new Xt().copy(S).slerp(b,.45);n.neck.quaternion.copy(S).invert().multiply(L),n.head.quaternion.copy(L.invert()).multiply(b),n.jaw.quaternion.setFromEuler(Ln.set(e.jaw*.5,0,0));let E=Math.max(0,Math.sin(s*.9+2)-.93)*4*r;for(let y of["L","R"]){let x=y==="L"?1:-1;n["lid"+y].quaternion.setFromEuler(Ln.set(a,0,0)),n["ear"+y].quaternion.setFromEuler(Ln.set(e.ear*.4+E*.12,0,x*(e.ear*.35+E*(y==="L"?.22:-.1)))),e.legs?(n["thigh"+y].quaternion.setFromEuler(Ln.set(-1.5*e.legs,x*.16,0)),n["shin"+y].quaternion.setFromEuler(Ln.set(1.42*e.legs,0,0))):(n["thigh"+y].quaternion.setFromEuler(Ln.set(0,0,x*.045)),n["shin"+y].quaternion.identity())}this.chestQ=S.clone();let I=_c.copy(n.hips.position);I.add(fr.copy(n.spine.userData.pos).applyQuaternion(n.hips.quaternion));let C=new Xt().copy(n.hips.quaternion).multiply(d);I.add(fr.copy(n.chest.userData.pos).applyQuaternion(C)),this.chestP=I.clone()}for(let u of["L","R"])this.arm(u,t,o)}arm(t,e,n){let s=this.h[t],r=this.ht[t],a=this.B,o=this.S[t],l=t==="L"?1:-1;if(s.q||=Kn(s.f,s.u,new Xt),r){r.t+=e;let k=r.dur?Kt(r.t/r.dur,0,1):1,it=typeof r.to=="function"?r.to():r.to,ct=r.f?1-r.f(k):yc(k),xt=r.f?0:ku(k)*r.dur,Rt=Math.sin(Math.PI*k),Bt=fr.copy(s.p),J=Hu.copy(s.q),st=Bt.clone(),q=J.clone();s.p.copy(it.p).addScaledVector(r.dp,ct).addScaledVector(r.vp,xt),s.p.y+=Rt*Rt*r.arc,Kn(it.f,it.u,Va),s.q.copy(qv(_c.copy(r.dr).multiplyScalar(ct).addScaledVector(r.vr,xt),ze)).multiply(Va),s.f=A(1,0,0).applyQuaternion(s.q),s.u=A(0,1,0).applyQuaternion(s.q),s.c=it.c.map((V,tt)=>{let ht=Kt(k*1.24-[0,.06,.12,.03][tt],0,1);return V+r.dc[tt]*(r.f?ct:yc(ht))}),e>0&&(s.vp=(s.vp||A()).lerp(st.subVectors(s.p,st).divideScalar(e),.7),ze.copy(q).invert().premultiply(s.q),ze.w<0&&ze.set(-ze.x,-ze.y,-ze.z,-ze.w),s.vr=(s.vr||A()).lerp(Vu(ze,_c).divideScalar(e),.7)),k>=1&&typeof r.to!="function"&&(delete this.ht[t],s.vp=s.vr=null)}let c=A().copy(s.p);this.shake&&c.add(fr.set(Math.sin(this.t*41+l),Math.sin(this.t*53),0).multiplyScalar(this.shake*.004)),c.y+=n*.0015;let u=this.t*1.1+l;this.life&&(c.x+=Math.sin(u)*.0012,c.z+=Math.sin(u*.73)*.0014);let h=this.tap?.[t]||0,f=o.sh?o.sh.clone():A().copy(a["arm"+t].userData.pos).applyQuaternion(this.chestQ).add(this.chestP),p=A().subVectors(c,f),g=p.length(),v=(o.l1+o.l2)*.985,m=Kt((g/v-.74)/.26,0,1);!o.sh&&m&&(f.addScaledVector(p,.13*m*m),f.y+=.012*m,p.subVectors(c,f),g=p.length()),g>v&&(f.addScaledVector(p.normalize(),g-v),p.subVectors(c,f),g=v),p.normalize();let d=Kt((o.l1*o.l1-o.l2*o.l2+g*g)/(2*g),-o.l1,o.l1),M=Math.sqrt(Math.max(1e-6,o.l1*o.l1-d*d)),S=A(l*(this.elbow?.[0]??.75),this.elbow?.[1]??-1,this.elbow?.[2]??-.25);S.addScaledVector(p,-S.dot(p)).normalize();let b=A().copy(f).addScaledVector(p,d).addScaledVector(S,M),L=A().subVectors(b,f).normalize(),E=A().subVectors(c,b).normalize();ur.crossVectors(L,E),ur.lengthSq()<1e-6&&ur.set(-1,0,0),ur.normalize();let I=a["arm"+t],C=a["fore"+t],y=a["hand"+t],x=this.chestQ.clone().invert(),R=ur.clone(),H=Kn(L,A().crossVectors(R,L),new Xt).multiply(o.Q1),P=A().crossVectors(R,E),N=A().copy(s.u).addScaledVector(E,-s.u.dot(E)),Z=N.lengthSq()>.02?Math.atan2(A().crossVectors(P,N).dot(E),P.dot(N)):0;l*Z>2.6&&(Z-=l*Math.PI*2),P.applyAxisAngle(E,Z*(this.arms?.86:.62));let G=Kn(E,P,new Xt).multiply(o.Q2),nt=s.q.clone().multiply(o.Q2);I.position.copy(f).sub(this.chestP).applyQuaternion(x),I.quaternion.copy(x).multiply(H),C.quaternion.copy(H).invert().multiply(G),y.quaternion.copy(G).invert().multiply(nt);for(let k=0;k<4;k++){let it=(k===2?s.c[1]*.45+s.c[2]*.55:s.c[k&&k-(k>2)])+(this.life?Math.sin(this.t*1.3+k*1.3+l)*.022:0)-(h?Math.max(0,Math.sin(this.t*11-k*.9))*.34*h:0);a[`f${k}a${t}`].quaternion.setFromAxisAngle(o.curl,it*.94),a[`f${k}b${t}`].quaternion.setFromAxisAngle(o.curl,it*1.02),a[`f${k}c${t}`].quaternion.setFromAxisAngle(o.curl,Math.max(-.1,it*.62))}a["ta"+t].quaternion.setFromAxisAngle(o.th,s.c[3]*.72),a["tb"+t].quaternion.setFromAxisAngle(o.th,s.c[3]*.5),a["tc"+t].quaternion.setFromAxisAngle(o.th,s.c[3]*.42)}};var jv="4",Mc=async(i,t)=>{let e=await fetch(i+"?v="+jv);if(!e.ok)throw Error(i+" "+e.status);let n=await e.arrayBuffer();return t?.(n.byteLength),n},Gu=Mc;async function bc(i,t){let e=await Mc(i,t),n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n,a={},o=(l,c,u,h)=>{let f=za(new Uint8Array(e,r+c[u*2],c[u*2+1])),p=new Uint8Array(f.length),g=f.length/h;for(let v=0,m=0;v<h;v++)for(let d=v,M=0;M<g;M++,d+=h)p[d]=f[m++];return new l(p.buffer)};for(let l of s){let c=new be,u=o(Int16Array,l.off,0,8),h=l.nv,f=new Float32Array(h*3),p=o(Uint16Array,l.off,2,4),g=new Float32Array(h*2);for(let d=0;d<h;d++){for(let M=0;M<3;M++)f[d*3+M]=u[d*4+M]*l.sc+l.mid[M];for(let M=0;M<2;M++)g[d*2+M]=p[d*2+M]/65535*l.uv[2]+l.uv[M]}c.setAttribute("position",new $t(f,3)),c.setAttribute("normal",new $t(o(Int8Array,l.off,1,4),4,!0)),c.setAttribute("uv",new $t(g,2));let v=o(Uint8Array,l.off,3,4),m=new Float32Array(h*3);for(let d=0;d<h;d++)for(let M=0;M<3;M++)m[d*3+M]=(v[d*4+M]/255)**2.2;c.setAttribute("color",new $t(m,3)),c.setIndex(new $t(o(Uint16Array,l.off,4,2),1)),l.off.length>10&&c.setAttribute("uv1",new $t(o(Uint16Array,l.off,5,4),2,!0)),a[l.n]=c}return a}var Wu=async(i,{srgb:t=!0,repeat:e=!1,flip:n=!0,aniso:s=4}={},r)=>{let a=await Mc(i,r),o=await createImageBitmap(new Blob([a],{type:"image/webp"}),{imageOrientation:n?"flipY":"none",colorSpaceConversion:"none"}),l=new Ne(o);return l.flipY=!1,t&&(l.colorSpace=Re),e&&(l.wrapS=l.wrapT=Oi),l.anisotropy=s,l.needsUpdate=!0,l},Dn=(i,t={})=>{let e=new Ra(i);return e.colorSpace=Re,e.anisotropy=t.aniso??4,e},Wi=(i,t=128,e=128)=>{let n=Object.assign(document.createElement("canvas"),{width:t,height:e}),s=n.getContext("2d"),r=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);return i.forEach(([a,o])=>r.addColorStop(a,o)),s.fillStyle=r,s.fillRect(0,0,t,e),Dn(n)};var tx=["K","Q","A","J","back"],ex={K:"#a3261c",Q:"#97206f",A:"#b0780c",J:"#1d1a1a"},_i={K:"KING",Q:"QUEEN",A:"ACE",J:"JOKER"},pr=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),dr=(i,t=700)=>`${t} ${i}px Oswald, sans-serif`,mr=(i,t,e)=>{i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fillStyle=e,i.fill()},ie=(i,t,e,n)=>{let s=new Path2D(t);e&&(i.fillStyle=e,i.fill(s)),n&&(i.strokeStyle=n,i.stroke(s))},Ae=(i,t,e,n,s)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fillStyle=s,i.fill()},qu=(i,t,e,n=5)=>{let s=[[-46,t]];for(let r=0;r<n;r++){let a=-46+92*r/(n-1);s.push([a,t-(r%2?26:40)]),r<n-1&&s.push([a+46/(n-1),t-12])}s.push([46,t]),mr(i,s,e);for(let r=0;r<n;r++)Ae(i,-46+92*r/(n-1),t-(r%2?29:43),5,e)},nx={K(i,t){ie(i,"M-92 0 C-88 -46 -52 -62 0 -62 C52 -62 88 -46 92 0Z",t),ie(i,"M-26 -60 L0 -4 L26 -60Z","#efe0bd");for(let e of[-1,1])for(let n=0;n<4;n++)Ae(i,e*(44+n*13),-44+n*13,4,"#efe0bd");ie(i,"M-24 -50 C-28 -84 -30 -100 -32 -118 L32 -118 C30 -100 28 -84 24 -50Z","#c99a5b","#2a1a12"),ie(i,"M-34 -112 C-40 -140 -26 -152 0 -152 C26 -152 40 -140 34 -112 C40 -92 28 -74 0 -74 C-28 -74 -40 -92 -34 -112Z","#d8ae72","#2a1a12");for(let e of[-1,1])ie(i,`M${e*34} -138 L${e*62} -150 L${e*40} -124Z`,"#c99a5b","#2a1a12"),ie(i,`M${e*10} -124 L${e*30} -124 L${e*26} -116 L${e*13} -116Z`,"#2a1a12"),ie(i,`M${e*7} -131 L${e*33} -127 L${e*32} -121 L${e*9} -123Z`,"#8a5a34"),Ae(i,e*9,-92,3,"#2a1a12");ie(i,"M0 -94 L0 -84 M-16 -83 C-8 -78 8 -78 16 -83",null,"#2a1a12"),qu(i,-146,t)},Q(i,t){ie(i,"M-84 0 C-80 -44 -50 -58 0 -58 C50 -58 80 -44 84 0Z",t),ie(i,"M-40 -56 C-20 -30 20 -30 40 -56 L30 -66 L-30 -66Z","#efe0bd"),Ae(i,0,-36,7,"#e2b23c"),ie(i,"M-16 -56 L-16 -80 L16 -80 L16 -56Z","#d99c5c");for(let e of[-1,1])ie(i,`M${e*14} -128 C${e*30} -176 ${e*60} -196 ${e*78} -200 C${e*78} -164 ${e*60} -128 ${e*38} -110Z`,"#e0a868","#2a1a12"),ie(i,`M${e*26} -130 C${e*38} -162 ${e*58} -180 ${e*70} -186 C${e*68} -158 ${e*54} -134 ${e*40} -120Z`,"#c98476");ie(i,"M-44 -116 C-38 -146 38 -146 44 -116 C40 -96 20 -78 0 -70 C-20 -78 -40 -96 -44 -116Z","#e0a868","#2a1a12"),ie(i,"M-40 -104 C-20 -110 -8 -100 0 -92 C8 -100 20 -110 40 -104 C30 -88 14 -76 0 -70 C-14 -76 -30 -88 -40 -104Z","#f6e8cc"),Ae(i,0,-80,5,"#2a1a12");for(let e of[-1,1])ie(i,`M${e*10} -112 C${e*16} -122 ${e*28} -122 ${e*36} -114 C${e*28} -106 ${e*16} -106 ${e*10} -112Z`,"#2a1a12"),Ae(i,e*22,-114,2.6,"#f6e8cc"),ie(i,`M${e*34} -114 L${e*44} -122`,null,"#2a1a12");i.save(),i.scale(.78,.8),qu(i,-172,t,5),i.restore()},J(i){ie(i,"M-86 0 C-82 -44 -52 -58 0 -58 L0 0Z","#1d1a1a"),ie(i,"M86 0 C82 -44 52 -58 0 -58 L0 0Z","#2f8f63");for(let t=-3;t<=3;t++)mr(i,[[t*24-13,-50+Math.abs(t)*5],[t*24+13,-50+Math.abs(t)*5],[t*24,-24+Math.abs(t)*5]],t%2?"#e8c14a":"#efe0bd");ie(i,"M-40 -112 C-40 -140 40 -140 40 -112 C44 -88 26 -62 0 -62 C-26 -62 -44 -88 -40 -112Z","#b1946a","#1d1a1a"),ie(i,"M-30 -90 C-20 -100 20 -100 30 -90 C30 -72 16 -64 0 -64 C-16 -64 -30 -72 -30 -90Z","#4a3a30"),ie(i,"M-24 -84 C-10 -76 10 -76 24 -84 C18 -68 -18 -68 -24 -84Z","#f3e6c4");for(let t=-3;t<=3;t++)ie(i,`M${t*6} -80 L${t*6} -72`,null,"#1d1a1a");ie(i,"M-9 -99 L9 -99 L0 -90Z","#1d1a1a");for(let t of[-1,1])Ae(i,t*18,-112,8,"#f3e6c4"),Ae(i,t*17,-111,4,"#1d1a1a"),ie(i,`M${t*6} -120 L${t*30} -128 L${t*30} -120Z`,"#1d1a1a");Ae(i,30,-96,5,"#6a4a30"),Ae(i,-33,-100,4,"#6a4a30"),ie(i,"M-42 -120 C-60 -190 -96 -170 -92 -128 C-84 -146 -66 -146 -42 -120Z","#1d1a1a"),ie(i,"M42 -120 C60 -190 96 -170 92 -128 C84 -146 66 -146 42 -120Z","#2f8f63"),ie(i,"M-42 -120 C-30 -176 -10 -196 0 -200 C10 -196 30 -176 42 -120 C20 -134 -20 -134 -42 -120Z","#e8c14a","#1d1a1a");for(let[t,e]of[[-92,-122],[92,-122],[0,-204]])Ae(i,t,e,9,"#c8382a"),Ae(i,t-2,e-2,3,"#f3e6c4")}};function Ha(i,t){i.save(),i.lineJoin="round",i.lineCap="round";let e=ex[t];if(t==="back"){i.fillStyle="#cdb98c",i.fillRect(0,0,256,364),i.fillStyle="#4c5636",i.fillRect(16,16,224,332),i.strokeStyle="#cdb98c",i.lineWidth=3,i.strokeRect(26,26,204,312),i.save(),i.beginPath(),i.rect(28,28,200,308),i.clip(),i.strokeStyle="#7d8655",i.lineWidth=3;for(let n=-364;n<620;n+=26)i.beginPath(),i.moveTo(n,0),i.lineTo(n+364,364),i.moveTo(n+364,0),i.lineTo(n,364),i.stroke();i.restore(),Ae(i,256/2,364/2,62,"#cdb98c"),Ae(i,256/2,364/2,55,"#4c5636"),i.translate(256/2,364/2),mr(i,[[0,-46],[14,-14],[46,0],[14,14],[0,46],[-14,14],[-46,0],[-14,-14]],"#cdb98c"),ie(i,"M-24 0 C-12 -14 12 -14 24 0 C12 14 -12 14 -24 0Z","#4c5636"),Ae(i,0,0,7,"#cdb98c")}else{i.fillStyle="#eadcb8",i.fillRect(0,0,256,364);let n=i.createRadialGradient(256/2,364/2,90,256/2,364/2,230);n.addColorStop(0,"#fff3d020"),n.addColorStop(1,"#8a6a3a60"),i.fillStyle=n,i.fillRect(0,0,256,364),i.strokeStyle=e,i.lineWidth=4,i.strokeRect(56,34,144,296);for(let s of[0,1])i.save(),s&&(i.translate(256,364),i.rotate(Math.PI)),i.fillStyle=e,i.textAlign="center",i.textBaseline="middle",t==="J"?(i.font=dr(30),[..."JOKER"].forEach((r,a)=>i.fillText(r,29,36+a*32))):(i.font=dr(74),i.fillText(t,29,52),i.save(),i.translate(29,116),Xu(i,t,e,1),i.restore()),i.restore();if(t==="A")i.save(),i.translate(256/2,364/2),Xu(i,t,e,4.6),Ae(i,0,-4,25,"#eadcb8"),ie(i,"M-20 -4 C-10 -17 10 -17 20 -4 C10 9 -10 9 -20 -4Z","#1d1a1a"),Ae(i,0,-4,8.5,"#f0b429"),Ae(i,0,-4,3.6,"#1d1a1a"),i.restore();else for(let s of[0,1])i.save(),i.translate(256/2,364/2),s&&i.rotate(Math.PI),i.beginPath(),i.rect(-70,-146,140,146),i.clip(),i.lineWidth=2.6,i.scale(.76,.72),nx[t](i,e),i.restore();t!=="A"&&(i.fillStyle=e,i.fillRect(58,364/2-2,140,4))}i.restore()}function Xu(i,t,e,n){i.save(),i.scale(n,n),t==="K"?mr(i,[[0,-17],[13,0],[0,17],[-13,0]],e):t==="Q"?ie(i,"M0 15 C-20 0 -15 -15 -6 -14 C-2 -14 0 -9 0 -7 C0 -9 2 -14 6 -14 C15 -15 20 0 0 15Z",e):ie(i,"M0 -17 C5 -8 16 -2 15 6 C14 13 5 12 2 7 C2 12 4 15 6 17 L-6 17 C-4 15 -2 12 -2 7 C-5 12 -14 13 -15 6 C-16 -2 -5 -8 0 -17Z",e),i.restore()}function Yu(){let i=pr(1280,364),t=i.getContext("2d");return tx.forEach((e,n)=>{t.save(),t.translate(n*256,0),t.beginPath(),t.rect(0,0,256,364),t.clip(),Ha(t,e),t.restore()}),i}var Zu={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[1,-1],[-1,1]],5:[[-1,-1],[1,1],[1,-1],[-1,1],[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]},gr=(i,t="#f4ead2",e="#1b1412")=>`<svg viewBox="-50 -50 100 100"><rect x="-46" y="-46" width="92" height="92" rx="16" fill="${t}"/>${Zu[i].map(([n,s])=>`<circle cx="${n*24}" cy="${s*24}" r="10.5" fill="${e}"/>`).join("")}</svg>`;function $u(i,t,e,n,s,r,a){i.save(),i.translate(e,n),i.scale(s/100,s/100),r&&(i.beginPath(),i.roundRect(-47,-47,94,94,15),i.fillStyle=r,i.fill());for(let[o,l]of Zu[t])Ae(i,o*25,l*25,11,a);i.restore()}function Ju(){let i=pr(384,64),t=i.getContext("2d");t.fillStyle="#e2c692",t.fillRect(0,0,384,64);for(let e=1;e<7;e++){let n=e*64-32,s=t.createRadialGradient(n,32,14,n,32,46);s.addColorStop(0,"#0000"),s.addColorStop(1,"#6a431888"),t.fillStyle=s,t.fillRect(n-32,0,64,64),$u(t,e,n,32,60,0,"#24140d")}return i}function Ku(){let i=pr(512,128),t=i.getContext("2d");t.fillStyle="#d9b64a",t.fillRect(0,0,512,128);for(let e of[0,256])t.strokeStyle="#3a2412",t.lineWidth=5,t.strokeRect(e+12,8,232,112),t.fillStyle="#3a2412",t.font=dr(38),t.textAlign="center",t.textBaseline="middle",t.fillText("POISON",e+128,98),Ae(t,e+128,42,25,"#3a2412"),t.fillRect(e+114,58,28,18),Ae(t,e+118,42,7,"#d9b64a"),Ae(t,e+138,42,7,"#d9b64a"),mr(t,[[e+128,50],[e+124,58],[e+132,58]],"#d9b64a");return i}function Ga(i=512,t=256){let e=pr(i,t),n=e.getContext("2d"),s=(r,a,o)=>{n.font=dr(a);let l=n.measureText(r).width;l>o&&(n.font=dr(Math.floor(a*o/l)))};return{c:e,set(r){n.clearRect(0,0,i,t),n.textAlign="center",n.textBaseline="middle";for(let a of r){if(a.dice){a.dice.forEach((o,l)=>$u(n,o,a.x+l*a.gap,a.y,a.s,a.hot?.[l]?"#7dff9a":"#fff6e0","#1b1412"));continue}n.save(),n.translate(a.x??i/2,a.y),a.slant&&n.transform(1,0,-.18,1,0,0),s(a.t,a.s,a.max||i*.92),a.r&&(n.textAlign="right"),a.glow&&(n.shadowColor=a.glow,n.shadowBlur=18),n.fillStyle=a.c||"#fff3dc",n.fillText(a.t,0,0),a.glow&&n.fillText(a.t,0,0),n.restore()}}}}var Qu=i=>{let t=pr(256,364),e=t.getContext("2d");return Ha(e,i),t.toDataURL("image/png")};var le={card:3.4,deal:2.1,shake:2.7,play:1.7,bid:1.7,call:1.4,flip:.45,hold:3.4,cup:1.05,sum:2.6,take:1.5,wait:2.6,click:1.7,bang:3.6,grab:1,gulp:1.5,sip:1.4,poison:3.4};function vr(i,t){switch(i.e){case"deal":return t==="deck"?(i.round===1?6.4:0)+le.card+le.deal:le.shake;case"play":return le.play;case"bid":return le.bid;case"call":return le.call;case"reveal":return i.cards?i.cards.length*le.flip+.5+le.hold:Object.keys(i.hands).length*le.cup+le.sum;case"shot":return le.take+le.wait+(i.dead?le.bang:le.click);case"drink":return le.grab+le.gulp+(i.dead?le.poison:le.sip);case"end":return 10;default:return 0}}var Fe=(i,t,e,n,s,r,a)=>[(i-2)/30,(t-.5)*2.053*n,(.5-e)*1.155*n,-n,...s,...r,...a],xr={close:.35,turned:.6,open:.955,down:1.43,lay:.28,drop:1.5,hand:[Fe(2,.775,.99,.4,[-.45,.55,-.7],[-.35,-.75,-.55],[.55,.6,.7,.35]),Fe(5,.75,.92,.41,[-.46,.6,-.65],[-.5,-.55,-.67],[.52,.56,.62,.15]),Fe(8,.72,.84,.42,[-.48,.62,-.62],[-.55,-.42,-.72],[.45,.5,.56,.1]),Fe(11,.68,.76,.435,[-.56,.55,-.62],[-.42,-.48,-.77],[.48,.52,.58,.22]),Fe(14,.64,.62,.465,[-.68,.38,-.63],[-.28,-.62,-.73],[.72,.78,.86,.62]),Fe(18,.6,.43,.5,[-.85,.15,-.5],[-.08,-.9,-.42],[.85,.95,1.05,.72]),Fe(20,.625,.425,.505,[-.77,.33,-.55],[-.3,-.84,-.36],[.88,1.05,1.15,.7]),Fe(21,.665,.475,.5,[-.7,.45,-.55],[-.62,-.62,.25],[.88,1.15,1.25,.66]),Fe(22.5,.73,.61,.475,[-.8,.35,-.45],[-.46,-.44,.72],[.88,1.25,1.35,.62]),Fe(24,.775,.73,.455,[-.9,.18,-.36],[-.32,-.28,.88],[.86,1.32,1.4,.6]),Fe(27,.785,.81,.45,[-.97,.1,-.16],[-.12,-.04,.99],[.84,1.36,1.42,.58]),Fe(29,.755,.775,.465,[-.86,.2,-.45],[-.42,-.04,.88],[.8,1.36,1.42,.5]),Fe(30.5,.71,.7,.495,[-.66,.28,-.7],[-.68,.1,.72],[.64,1.22,1.32,.3]),Fe(32,.668,.62,.53,[-.44,.26,-.86],[-.86,.14,.48],[.52,.95,1.05,.1]),Fe(34,.645,.575,.575,[-.34,.22,-.92],[-.9,.18,.38],[.36,.44,.52,-.04]),Fe(39,.64,.555,.585,[-.32,.2,-.93],[-.92,.16,.36],[.3,.34,.42,-.06]),Fe(44,.645,.575,.57,[-.28,.24,-.93],[-.94,.06,.3],[.36,.42,.5,.04]),Fe(50,.72,.8,.46,[-.25,.28,-.93],[-.55,-.8,-.1],[.5,.6,.7,.25])],tilt:[[.6,0],[.7,.1],[.77,.45],[.85,.58],[.9,.5],[.955,.15]],head:[[0,0],[.2,-.012],[.3,-.05],[.43,-.1],[.55,-.112],[.66,-.108],[.74,-.045],[.8,0],[.9,0],[1.05,-.035],[1.2,-.04],[1.4,-.03],[1.6,0]]};function Wa(i,t){let e=i.length;if(t<=i[0][0])return i[0].slice(1);if(t>=i[e-1][0])return i[e-1].slice(1);let n=0;for(;i[n+1][0]<t;)n++;let s=i[n],r=i[n+1],a=r[0]-s[0],o=(t-s[0])/a,l=i[n-1],c=i[n+2],u=o*o,h=(f,p,g,v)=>{if(!f||!g)return 0;let m=(p[v]-f[v])/(p[0]-f[0]),d=(g[v]-p[v])/(g[0]-p[0]);return m*d<=0?0:(m*(g[0]-p[0])+d*(p[0]-f[0]))/(g[0]-f[0])};return s.slice(1).map((f,p)=>{let g=p+1,v=h(l,s,r,g)*a,m=h(s,r,c,g)*a;return s[g]*(1+2*o)*(1-o)**2+v*o*(1-o)**2+r[g]*u*(3-2*o)+m*u*(o-1)})}Ot.tonemapping_pars_fragment=Ot.tonemapping_pars_fragment.replace("color = AgXOutsetMatrix * color;",`color = pow(max(color, vec3(0.)), vec3(1.22)); float agl = dot(color, vec3(.2126, .7152, .0722)); color = agl + 1.06 * (color - agl);
	color = AgXOutsetMatrix * color;`);var ju=Symbol("snap"),te=.8,kt=(i=0,t=0,e=0,n="YXZ")=>new Xt().setFromEuler(new Ke(i,t,e,n)),tf=A(0,1,0),Le=Math.PI/2,ti=.088,Ge=ti*364/256,Qe=(i=0,t=!1)=>kt(0,i).multiply(kt(t?-Le:Le)),ix=i=>i.players.map(t=>t.id),Se=(i,t)=>i+Math.random()*(t-i),ef=(i,t,e,n=0)=>(i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float gl=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=mix(gl*vec3(1.45,.90,.46),outgoingLight,${t.toFixed(2)})*${e.toFixed(2)};outgoingLight/=1.+${n.toFixed(2)}*gl;
#include <opaque_fragment>`)},i),Ps={K:0,Q:1,A:2,J:3,back:4},Tc={K:"KINGS",Q:"QUEENS",A:"ACES"},qa=class{constructor(){this.p=A(0,0,0),this.q=new Xt,this.s=1,this.face=4,this.tint=[0,0,0,0],this.b=0,this.vis=!1,this.w=null,this.goal=null}set(t,e,n=1){return this.p.copy(t),this.q.copy(e),this.s=n,this.w=null,this.goal=null,this.vis=!0,this}to(t,e=.3,{arc:n=0,delay:s=0,ease:r="io",spin:a=0}={}){return this.w={p:null,q:null,s:this.s,t:-s,dur:e,arc:n,f:Qn[r],spin:a},this.goal=t,this.vis=!0,this}step(t){if(!this.goal)return;let e=typeof this.goal=="function"?this.goal():this.goal,n=this.w;if(!e)return;if(!n){this.p.copy(e.p),this.q.copy(e.q),this.s=e.s??1;return}if(n.t+=t,n.t<0)return;n.p||(n.p=this.p.clone(),n.q=this.q.clone(),n.s=this.s);let s=Kt(n.t/n.dur,0,1),r=n.f(s);this.p.lerpVectors(n.p,e.p,r),this.p.y+=Math.sin(Math.PI*s)*n.arc,this.q.slerpQuaternions(n.q,e.q,r),n.spin&&this.q.multiply(kt(0,0,n.spin*(1-r))),this.s=jn(n.s,e.s??1,r),s>=1&&(this.w=null,typeof this.goal!="function"&&(this.goal=null))}},Xa=class{constructor(t,e,n){this.ui=e,this.snd=n;let s=this.r=new Ma({canvas:t,antialias:!0,powerPreference:"high-performance"});s.toneMapping=rc,s.toneMappingExposure=1.7,s.shadowMap.enabled=!0,s.shadowMap.type=sc,s.info.autoReset=!0,this.sc=new Ts,this.sc.background=new Vt(722694),this.sc.fog=new ba(853254,4.2,11),this.cam=new Oe(56,1,.04,30),this.dpr=this.full=Math.min(devicePixelRatio||1,2.5),this.cq={p:A(1.7,2,2.2),l:A(0,.7,0),f:50,r:0},this.ct=null,this.view="menu",this.drag={x:0,y:0,on:!1,man:0,keep:!1},this.hd={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0},this.hV={},this.head(),this.kick=0,this.time=0,this.rate=1,this.waits=[],this.epoch=0,this.seats={},this.cards=Array.from({length:48},()=>new qa),this.held={},this.pile=[],this.sel=new Set,this.lookOn=!1,this.queue=[],this.busy=null,this.fps=60,this.slow=0,this.data={},this.lobbyR={},this.v=null,this.me=null,this.peek=0}async load(t){let e=0,n=m=>t?.(e+=m),s=(m,d)=>Wu("assets/"+m+".webp",d,n),r={repeat:!0},[a,o,l,c,u,h,f,p,g]=await Promise.all([bc("assets/room.bin",n),bc("assets/props.bin",n),s("brick",r),s("plank",r),s("plaster",r),s("paint",r),s("posters"),s("light",{aniso:1}),s("table",{aniso:8}),document.fonts?.load("700 40px Oswald").catch(()=>0)]);p.channel=1;let v={brick:l,plank:c,wood:c,plaster:u,paint:h,poster:f};this.room=new $e;for(let m in a){let d=m==="glow"?new rn({vertexColors:!0}):new rn({map:v[m],vertexColors:!0,lightMap:p,lightMapIntensity:6*Math.PI});m==="glow"?d.color.setScalar(2.6):ef(d,m==="plaster"?.85:.55,1.05,1.6);let M=new ue(a[m],d);M.matrixAutoUpdate=!1,this.room.add(M)}return this.sc.add(this.room),this.maps=v,this.P=o,this.lights(),this.things(g),this.build(),await Promise.all(["falcon","camel","hyena","fennec","oryx"].map(async m=>{this.data[m]=await Bu(await Gu("assets/"+m+".bin",n))})),this.band(),this.resize(),this}lights(){let t=this.sc,e=this.spot=new Ua(16756848,11,6.5,.98,.75,1.6);e.position.set(.12,2.55,-.12),e.target.position.set(0,.7,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.6,e.shadow.camera.far=3.4,e.shadow.bias=-.0012,e.shadow.normalBias=.012,e.shadow.radius=4,t.add(e,e.target);let n=this.teal=new xi(6280908,1.1);n.position.set(-3,1.8,-3.2);let s=this.red=new xi(16730676,.95);s.position.set(3,1.9,-2.6);let r=this.key=new xi(16757891,.5);r.position.set(.4,2.2,3),t.add(n,s,r,new or(16758928,5905428,.62));let a=new Ts,o=(c,u,h,f,p,g,v)=>{let m=new ue(new Be(g,v),new rn({color:new Vt(c).multiplyScalar(u),side:2}));m.position.set(h,f,p),m.lookAt(0,0,0),a.add(m)};a.background=new Vt(1837832),o("#ffb070",9,0,4,0,3,3),o("#48c8c0",3,-4,1.5,-3,2,3),o("#ff3a28",3,4,1.2,-3,2,2),o("#ffa060",1.2,0,1,5,5,2);let l=new Ss(this.r);this.sc.environment=l.fromScene(a,.03).texture,this.sc.environmentIntensity=.5,l.dispose()}std(t={}){return new hn({vertexColors:!0,map:this.maps.paint,roughness:.72,...t})}things(t){let e=this.P,n=this.sc,s=(at,wt,It={})=>{let D=new ue(at,wt);return D.castShadow=It.cast??!0,D.receiveShadow=It.recv??!0,n.add(D),D};this.play=new $e,n.add(this.play);let r=this.std({map:this.maps.wood,roughness:.6,envMapIntensity:.6});this.tbl=s(e["table.wood"],r);let a=new Ia(.986,72);this.top=s(a,ef(new hn({map:t,roughness:.92,envMapIntensity:.1,color:9199672}),.98,1),{cast:!1}),this.top.rotation.x=-Le,this.top.position.y=te,this.chairs=new ki(e["chair.wood"],r,4),this.chairs.castShadow=this.chairs.receiveShadow=!0,this.chairs.frustumCulled=!1,n.add(this.chairs);let o=this.blob=new ki(new Be(.95,.95).rotateX(-Le),new rn({map:Wi([[0,"#000c"],[.45,"#0008"],[1,"#0000"]]),transparent:!0,depthWrite:!1,fog:!1}),4);o.frustumCulled=!1,n.add(o);let l=this.std({roughness:.4,metalness:.6,map:null,envMapIntensity:1.5});this.G={gun:Rs([e["gun.metal"],e["frame.metal"],e["grip.wood"]]),bottle:Rs([e["bottle.metal"],e["bottle.paint"]]),cup:e["cup.paint"],label:e["label.paint"],guitar:Rs([e["guitar.wood"],e["guitar.paint"]])},this.M={gun:l,bottle:this.std({map:null,roughness:.16,metalness:.1,envMapIntensity:1.6}),cup:this.std({roughness:.55}),label:null};let c=Dn(Ku());c.wrapS=Oi;let u=this.G.label,h=u.attributes.position,f=u.attributes.uv;for(let at=0;at<h.count;at++)f.setXY(at,0,0);this.G.label=new rr(.0327,.0327,.046,22,1,!0),this.G.label.translate(0,.037,0),this.M.label=new hn({map:c,roughness:.8});let p=ti/2,g=Ge/2,v=.006,m=[0,4e-4,.0014,.0032,v];for(let at=1;at<8;at++)m.push(v+(Ge-2*v)*at/8);m.push(Ge-v,Ge-.0032,Ge-.0014,Ge-4e-4,Ge);let d=[],M=[],S=[-1,-.6,0,.6,1];m.forEach((at,wt)=>{let It=Math.max(0,v-Math.min(at,Ge-at)),D=p-v+Math.sqrt(v*v-It*It);for(let ye of S)d.push(ye*D,at-g,0);if(wt)for(let ye=0;ye<4;ye++){let Nt=(wt-1)*5+ye,Zt=wt*5+ye;M.push(Nt,Nt+1,Zt+1,Nt,Zt+1,Zt)}});let b=new be;b.setAttribute("position",new Me(d,3)),b.setAttribute("uv",new Me(new Array(d.length/3*2).fill(0),2)),b.setIndex(M),b.computeVertexNormals();let L=b.clone().rotateY(Math.PI),E=(at,wt)=>{let It=at.attributes.position,D=at.attributes.uv,ye=new Float32Array(It.count).fill(wt);for(let Nt=0;Nt<It.count;Nt++)D.setXY(Nt,(wt?-It.getX(Nt):It.getX(Nt))/ti+.5,It.getY(Nt)/Ge+.5),It.setZ(Nt,wt?-5e-4:5e-4);return at.setAttribute("side",new $t(ye,1)),at},I=Rs([E(b,0),E(L,1)]),C=this.cards.length;this.aF=new $n(new Float32Array(C),1),this.aT=new $n(new Float32Array(C*4),4),I.setAttribute("aFace",this.aF),I.setAttribute("aTint",this.aT),this.aB=new $n(new Float32Array(C),1),I.setAttribute("aBend",this.aB);let y=new hn({map:Dn(Yu(),{aniso:8}),color:13616828,roughness:.8,envMapIntensity:.3});y.onBeforeCompile=at=>{at.vertexShader=at.vertexShader.replace("#include <common>",`#include <common>
attribute float side,aFace,aBend;attribute vec4 aTint;varying vec4 vT;`).replace("#include <beginnormal_vertex>",`vec3 objectNormal=normalize(vec3(0.,aBend*position.y*${(8/Ge/Ge).toFixed(1)},1.))*sign(normal.z);`).replace("#include <begin_vertex>",`vec3 transformed=position;transformed.z+=aBend*(1.-position.y*position.y*${(4/Ge/Ge).toFixed(1)});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.994+.003+(side<.5?aFace:4.))/5.,uv.y);vT=aTint;`),at.fragmentShader=at.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
float lu=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,vT.rgb*(lu*.9+.1),vT.a);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(vT.a*.42+.10*(1.-smoothstep(.95,1.5,length(vViewPosition))));`).replace("#include <opaque_fragment>",`float cl=dot(outgoingLight,vec3(.3,.55,.15))/max(.02,dot(diffuseColor.rgb,vec3(.3,.55,.15)));outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(1.16,1.07,.90)*cl,.86);
#include <opaque_fragment>`)},this.cardM=new ki(I,y,C),this.cardM.castShadow=this.cardM.receiveShadow=!0,this.cardM.frustumCulled=!1,n.add(this.cardM);let x=new zi(.021,.021,.021),R=x.attributes.uv,H=[3,4,1,6,2,5];for(let at=0;at<6;at++)for(let wt=0;wt<4;wt++)R.setX(at*4+wt,(H[at]-1+R.getX(at*4+wt))/6);this.dice=new ki(x,new hn({map:Dn(Ju()),roughness:.5}),20),this.dice.castShadow=!0,this.dice.frustumCulled=!1,n.add(this.dice);let P=(at,wt)=>{let It=new ue(at,new rn({transparent:!0,depthWrite:!1,fog:!1,...wt}));return It.visible=!1,n.add(It),It},N=Object.assign(document.createElement("canvas"),{width:512,height:512}),Z=N.getContext("2d");Z.strokeStyle="#fff",Z.lineWidth=7,Z.shadowColor="#fff",Z.shadowBlur=9,Z.beginPath(),Z.arc(256,256,232,0,7),Z.stroke(),this.ring=P(new Be(.92,.92).rotateX(-Le),{map:Dn(N)}),this.ring.position.y=te+.0022;let G=new be;G.setAttribute("position",new Me([-.045,0,.425,.045,0,.425,0,0,.475],3)),G.setAttribute("uv",new Me([0,0,0,0,0,0],2)),this.arrow=P(G,{side:2}),this.arrow.position.y=te+.0024,this.ringC=new Vt(16773336),this.txt=Ga(512,256),this.txtM=P(new Be(.76,.38).rotateX(-Le),{map:Dn(this.txt.c),toneMapped:!1}),this.txtM.position.y=te+.0026,this.big=Ga(768,128),this.bigM=P(new Be(.66,.11),{map:Dn(this.big.c),side:2,toneMapped:!1});let nt=Object.assign(document.createElement("canvas"),{width:256,height:256}),k=nt.getContext("2d");k.fillStyle="#5a0d12";for(let at=0;at<26;at++){let wt=Math.random()*6.3,It=Math.random()**1.6*100,D=26*(1-It/120)+4;k.beginPath(),k.arc(128+Math.cos(wt)*It,128+Math.sin(wt)*It,D,0,7),k.fill()}k.beginPath(),k.arc(128,128,52,0,7),k.fill(),this.stainT=Dn(nt),this.under=[0,1,2].map(()=>P(new Be(ti*1.5,Ge*1.4).rotateX(-Le),{map:Wi([[0,"#000d"],[.45,"#0009"],[1,"#0000"]])})),this.flash=P(new Be(.5,.5),{map:Wi([[0,"#fff"],[.2,"#ffe9a8"],[.5,"#ff9a30a0"],[1,"#ff600000"]]),blending:gi,toneMapped:!1}),this.flash.material.depthTest=!1;let it=Wi([[0,"#ff6a4ac0"],[.25,"#ff3a2460"],[.6,"#ff20101c"],[1,"#ff000000"]]),ct=new rn({map:it,transparent:!0,depthWrite:!1,blending:gi,fog:!1}),Rt=[[-1.75,2,-4.1,0,1.5],[1.62,2,-4.1,0,1.5],[3.55,2,-4.1,0,1.3],[-3.92,2,-1.2,1,1.4],[3.92,2,-1,-1,1.4],[3.92,2,1.4,-1,1.4],[-.95,2,3.72,2,1.5],[1.9,2,3.72,2,1.5]].map(([at,wt,It,D,ye])=>new Be(ye,ye).rotateY(D===2?Math.PI:D*Le).translate(at,wt,It));Rt.push(new Be(2.6,.55).translate(.15,2.33,-4.2)),this.halo=new ue(Rs(Rt),ct),n.add(this.halo);let Bt=new ue(new rr(.24,1.25,1.35,28,1,!0).translate(0,1.4,0),new cn({transparent:!0,depthWrite:!1,side:2,blending:gi,vertexShader:"varying float h;varying vec3 n,e;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float h;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6);gl_FragColor=vec4(vec3(1.,.62,.34)*f*pow(h,1.7)*.115,1.);}"}));n.add(Bt),this.cone=Bt;let J=new ue(new Pa(.064,20,14).scale(1,1.12,1),new rn({color:16768164,toneMapped:!1,fog:!1}));J.position.set(0,2.118,0);let st=new Sa(new nr({map:Wi([[0,"#ffd9a0c0"],[.18,"#ffb06060"],[.55,"#ff804018"],[1,"#ff600000"]]),transparent:!0,depthWrite:!1,blending:gi,fog:!1}));st.scale.setScalar(.72),st.position.set(0,2.09,0),this.bulb=new $e,this.bulb.add(J,st),n.add(this.bulb);let q=70,V=new Float32Array(q*3);for(let at=0;at<q;at++){let wt=Math.random()*6.3,It=Math.sqrt(Math.random())*1.1;V.set([Math.cos(wt)*It,Se(.9,2),Math.sin(wt)*It],at*3)}let tt=new be;tt.setAttribute("position",new $t(V,3)),this.dust=new Ca(tt,new sr({map:Wi([[0,"#fff"],[1,"#fff0"]],32,32),color:16763024,size:.011,transparent:!0,opacity:.32,depthWrite:!1,blending:gi})),n.add(this.dust);let ht=new Be(14,14).rotateX(-Le),ft=ht.attributes.uv;for(let at=0;at<ft.count;at++)ft.setXY(at,ft.getX(at)*9,ft.getY(at)*9);this.floor=new ue(ht,new hn({map:this.maps.plank,color:12608586,roughness:.7,envMapIntensity:.2})),this.floor.position.y=-20,this.floor.receiveShadow=!0,n.add(this.floor)}build(){this.menuCards()}band(){let t=ka({map:this.data.oryx.map,normalMap:this.data.oryx.nrm,roughness:.85,color:10128e3,envMapIntensity:.3}),e=this.oryx=new yi(this.data.oryx,{mat:t});e.mesh.castShadow=!1,e.root.position.set(-1.42,0,-2.95),e.root.rotation.y=.42,this.sc.add(e.root),e.v.y=-.27,e.v.lean=.16,e.v.pitch=.42,e.v.yaw=.3;let n=new ue(this.G.guitar,this.std({map:this.maps.wood,roughness:.45,color:11575440}));e.root.add(n),n.position.set(-.06,.93,.235),n.rotation.set(-.12,-.12,.32),this.gtr=n,e.move("L",()=>Gi(A(.42+Math.sin(this.time*.7)*.03,1.045,.25),A(-.35,.75,.45),A(-.55,.3,-.6),[1,1.05,1.1,.4]),0),e.move("R",()=>{let s=Math.sin(this.time*6.2)*(.5+.5*Math.sin(this.time*.8));return Gi(A(-.235,.965+s*.028,.315),A(.85,-.45+s*.16,.1),A(.3,.8,.3),[.8,.9,1,.6])},0)}mesh(t,e=!0){let n=new ue(this.G[t],this.M[t]);return n.castShadow=e,n.receiveShadow=!0,t==="bottle"&&n.add(new ue(this.G.label,this.M.label)),n}menuCards(){if(this.free(),[[-.16,.22,.3,"Q"],[-.09,.235,.1,"K"],[-.02,.24,-.08,"A"],[.05,.235,-.26,"J"],[.12,.22,-.42,"K"],[.34,-.28,1.1,"back"],[.37,-.25,1.25,"back"],[-.4,-.3,2.2,"back"],[-.38,-.27,2.5,"A"]].forEach(([e,n,s,r],a)=>{let o=this.cards[a];o.face=Ps[r],o.set(A(e,te+.002+a*.0012,n),Qe(s,r!=="back"))}),!this.menuG){let e=this.menuG=new $e,n=(s,r,a,o)=>{let l=this.mesh(s);l.position.set(r,te+(s==="gun"?.025:0),a),s==="gun"&&l.quaternion.copy(kt(0,o).multiply(kt(0,0,Le))),e.add(l)};n("gun",.28,.12,.8),n("cup",-.52,.1,0),n("cup",.1,-.55,0),n("bottle",-.44,-.02,.4),n("bottle",.5,-.18,0),this.sc.add(e)}}free(){for(let t of this.cards)t.vis=!1,t.goal=t.w=null,t.tint=[0,0,0,0],t.b=0,t.face=4,t.s=1;this.held={},this.pile=[],this.sel.clear(),this.used=0}take(){let t=this.cards.find(e=>!e.vis);return t&&(t.vis=!0,t.face=4,t.tint=[0,0,0,0],t.s=1),t||new qa}w(t){return new Promise((e,n)=>this.waits.push({t:this.time+t,ok:e,no:n}))}cut(){this.epoch++,this.cur=null,this.rate=1,this.ff=-1;let t=this.waits;this.waits=[];for(let e of t)e.no(ju)}get SEAT(){return this.port?1.27:1.44}names(t){this.info={};for(let e of[...t.seats,...t.wait])this.info[e.id]=e}layout(){let t=this.ids||[],e=t.length,n=this.port,s=t.indexOf(this.me),r=s<0?e+(e<4?1:0):e,a=n?103:98,o={2:[180],3:[-a,a],4:[-a,180,a]},l=this.SEAT,c=this.view==="menu"?1:n?1.06:1.2;this.ring.scale.setScalar(n?1.12:1.2),this.arrow.scale.setScalar(n?1.12:1.2),this.tbl.scale.set(c,1,c),this.top.scale.set(c,c,1);let u={};t.forEach((g,v)=>{let m=s<0?e<4?v+1:v:(v-s+e)%e;u[g]=m===0?0:o[Math.max(2,r)][m-1]*Math.PI/180});let h=new Ut,f=new Ut().makeScale(0,0,0),p=0;for(let g of t){let v=this.seats[g];if(!v)continue;v.a=u[g],v.g.position.set(Math.sin(v.a)*l,0,Math.cos(v.a)*l),v.g.rotation.y=v.a+Math.PI,v.g.updateMatrixWorld(!0);let m=g===this.me&&this.view!=="win"&&this.view!=="spec";h.compose(v.g.localToWorld(A(0,0,-0)),kt(0,v.a),A(1,1,1)),this.chairs.setMatrixAt(p,m?f:h),this.blob.setMatrixAt(p,m?f:h.clone().setPosition(v.g.position.x,.012,v.g.position.z)),p++}if(this.view==="menu")for(let[g,v]of[[.5,1.32],[2.3,1.25],[3.9,1.3],[5.35,1.5]])h.compose(A(Math.sin(g)*v,0,Math.cos(g)*v),kt(0,g+(g>5?.5:0)),A(1,1,1)),this.chairs.setMatrixAt(p,h),this.blob.setMatrixAt(p,h.clone().setPosition(Math.sin(g)*v,.012,Math.cos(g)*v)),p++;else if(e<4)for(let g of e===2?[-1,1]:[2]){let v=g*Le,m=l+.06;h.compose(A(Math.sin(v)*m,0,Math.cos(v)*m),kt(0,v+(g===2?0:g*.12)),A(1,1,1)),this.chairs.setMatrixAt(p,h),this.blob.setMatrixAt(p,h.clone().setPosition(Math.sin(v)*m,.012,Math.cos(v)*m)),p++}for(;p<4;p++)this.chairs.setMatrixAt(p,f),this.blob.setMatrixAt(p,f);this.chairs.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0}at(t,e,n,s,r=A()){return this.seats[t].g.localToWorld(r.set(e,n,s))}clearSeats(){for(let t of Object.values(this.seats)){this.sc.remove(t.g,t.stain),t.strip&&this.sc.remove(t.strip.m);for(let e of t.own)this.sc.remove(e)}this.seats={},this.ids=[]}mat(t){let e=this.data[t];if(e.mat)return e.mat;let n=e.mat=ka({map:e.map,normalMap:e.nrm,roughness:.8,envMapIntensity:.45}),s=n.onBeforeCompile;return n.onBeforeCompile=r=>{s(r),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float rm=1.-saturate(dot(normal,normalize(vViewPosition)));rm*=rm*rm;outgoingLight+=rm*(diffuseColor.rgb+.03)*mix(vec3(.30,.95,.90),vec3(1.5,.55,.32),smoothstep(-.5,.4,normal.x))*(.5+.5*normal.y)*.9;
#include <opaque_fragment>`)},n}game(t,e,n){this.names(e),this.me=t.players.some(s=>s.id===n)?n:null,this.clearSeats(),this.free(),this.menuG&&(this.menuG.visible=!1),this.mode=t.mode,this.ids=ix(t),this.v=t,this.won=null;for(let s of t.players){let r=new $e,a=this.info[s.id]?.ch||"falcon",o=this.seats[s.id]={id:s.id,g:r,own:[],alive:s.alive,bottles:[]};this.sc.add(r),o.rig=new yi(this.data[a],{mat:this.mat(a)}),r.add(o.rig.root),s.id===this.me&&(o.fp=new yi(this.data[a],{arms:!0,mat:this.mat(a)}),r.add(o.fp.root),o.rig.root.visible=!1);let l=c=>(o.own.push(c),this.sc.add(c),c);if(t.mode==="deck")o.gun=l(this.mesh("gun"));else{o.cup=l(this.mesh("cup")),o.cup.userData.k={x:0,y:0,z:0,r:0};for(let h=0;h<s.bottles;h++)o.bottles.push(l(this.mesh("bottle")));let c=Ga(640,136),u=new ue(new Be(.47,.1),new rn({map:Dn(c.c),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));u.visible=!1,this.sc.add(u),o.strip={b:c,m:u}}}this.setView("play",0),this.head({}),Object.assign(this.hd,{yaw:0,pitch:0,roll:0,x:0,y:0,z:0,up:0}),this.hV={},this.layout();for(let s of Object.values(this.seats))this.idle(s,0),this.rest(s),s.alive||this.slump(s,0)}R(t){return t.fp&&!this.third(t)?t.fp:t.rig}third(t){return!t.fp||this.view==="spec"||this.view==="win"}both(t,e){e(t.rig),t.fp&&e(t.fp)}gunRest(t){let e=t.gun,n=t.fp;e.position.copy(this.at(t.id,n?-.33:-.34,te+.0255,n?.5:.43)),e.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(kt(0,Math.PI+(n?-.5:-.45))).multiply(kt(0,0,-Le))}rest(t){t.gun&&!t.gunHeld&&(this.sc.add(t.gun),this.gunRest(t)),t.cup&&this.cup(t),t.bottles.forEach((e,n)=>{e!==t.sip&&(e.position.copy(this.at(t.id,-.37-(n?.085:0),te,(t.fp?.5:.4)+(n?.055:0))),e.quaternion.copy(kt(0,t.a+2.9+n)))})}cup(t){let e=t.cup.userData.k;t.cup.position.copy(this.at(t.id,e.x,te+e.y,.43+e.z)),t.cup.quaternion.setFromRotationMatrix(t.g.matrixWorld).multiply(kt(e.t||0)).multiply(kt(0,0,e.r))}pose(t,e,n,s,r,a){let o=e==="L"?A().crossVectors(r,s):A().crossVectors(s,r);return Gi(n,s,o,a)}idle(t,e=.45,n=!1){let s=(l,...c)=>this.pose(t,l,...c),r=A(0,-1,0);if(!t.alive)return;let a=this.mode==="deck",o=a&&this.held[t.id]?.length;if(t.rig.elbow=null,t.rig.to({lean:.05,side:0,twist:0,jaw:0,roll:0,lid:0,ear:0},e),t.rig.move("R",s("R",A(-.17,.842,.34),A(.3,-.06,1),r,"rest"),e,{arc:.02}),a?this.leftHand(t,e):t.rig.on!=="cup"&&t.rig.move("L",this.cupHand(t),e,{arc:.02}),t.rig.on=a?null:"cup",t.fp){let l=t.fp;l.elbow=null,l.move("R",s("R",A(-.17,.845,.33),A(.38,-.08,1),r,"rest"),e,{arc:.02}),!n&&(a||l.on!=="cup")&&l.move("L",a?o?()=>this.fanHand(t):s("L",A(.2,.845,.32),A(-.35,-.08,1),r,"flat"):this.cupHand(t),e,{arc:a&&o&&this.raise?0:.02}),l.on=a?null:"cup"}}cupHand(t){let e=t.fp?.012:0,n=A(.055,.118+e,-.095),s=A(-.42,-.42,.8),r=A(-.2,-1,-.45);return()=>{let a=t.cup.userData.k,o=kt(a.t||0).multiply(kt(0,0,a.r)),l=Math.abs(a.r)>1.6,c=n.clone().applyQuaternion(o).add(A(a.x,te+a.y,.43+a.z));return this.pose(t,"L",c,s.clone().applyQuaternion(o),r.clone().applyQuaternion(o),l?"claw":Math.abs(a.r)>.3?"tilt":"cup")}}lidHand(t){return()=>{let e=t.cup.userData.k,n=kt(e.t||0).multiply(kt(0,0,e.r)),s=A(0,1,0).applyQuaternion(n),r=A(.55,.3,.62);r.addScaledVector(s,-r.dot(s)).normalize();let a=A(0,-.012,0).applyQuaternion(n).add(A(e.x,te+e.y,.43+e.z)).addScaledVector(r,-.085).addScaledVector(s,-.02);return this.pose(t,"R",a,r,s,"lid")}}fan(t,e,n){let s=this.base,r=this.port;if(n){let l=r?.46:.45,c=Kt(this.halfW*2*l*.86/(ti*3.1),.8,r?1.06:1.18),u=(t-(e-1)/2)*-.285-.1,h=.112*c,f=this.sel.has(t)?.028:0,p=(h+f)*Math.cos(u)-h,g=A((h+f)*-Math.sin(u)+(r?-.004:-.05),p*Math.cos(.16)-this.halfH*l*.3,-l-p*Math.sin(.16)+t*.0016),v=s.q.clone().multiply(kt(-.16)).multiply(kt(0,0,u));return{p:g.applyQuaternion(s.q).add(s.p),q:v,s:c}}let a=this.seats[this.me],o=(t-(e-1)/2)*.2;return{p:this.at(this.me,.13-o*.13,te+.004+t*.0011,.4+.02*Math.cos(o*3)),q:kt(0,a.a).multiply(Qe(-.12+o)),s:1}}fanHand(t){let e=this.base,n=this.raise>.5,s=A(0,-1,0);if(!n)return this.pose(t,"L",A(.185,.85,.28),A(-.33,-.05,1),s,"flat");let r=this.port,a=r?.46:.45,o=Kt(this.halfW*2*a*.86/(ti*3.1),.8,r?1.06:1.18),l=[-.045,-.062,.03],c=A((r?-.004:-.05)+l[0]*o,-this.halfH*a*.3-.112*o+.052+l[1]*o,-a+l[2]).applyQuaternion(e.q).add(e.p);return this.pose(t,"L",t.g.worldToLocal(c),this.cd(.05,.68,-.73),this.cd(.95,.02,.3),"mine")}cardsUp(t,e=.45){if(this.mode==="deck")for(let n of Object.values(this.seats)){let s=n.id===t;!n.alive||!this.third(n)||!!n.up===s||(n.up=s,this.held[n.id]?.length&&(this.own(n.id,e,.02),this.leftHand(n,e),s&&this.snd.play("slide")))}}leftHand(t,e){let n=t.up&&this.held[t.id]?.length,s=(...r)=>this.pose(t,"L",...r);t.rig.move("L",n?s(A(.12,.965,.27),A(-.26,.84,.3),A(-.09,.29,-1),"fan"):s(A(.19,.848,.31),A(-.3,-.06,1),A(0,-1,0),"flat"),e,{arc:.02})}hold(t,e,n){if(!t.up){let m=(e-(n-1)/2)*.2;return{p:this.at(t.id,.13-m*.13,te+.004+e*.0011,.42+.02*Math.cos(m*3)),q:kt(0,t.a).multiply(Qe(-.12+m)),s:1}}let s=t.rig.B.handL,r=t.rig.S.L,a=(e-(n-1)/2)*-.3,o=t.rig.spot("L",.098,-.004,.028+e*.0014),l=new Xt().setFromRotationMatrix(s.matrixWorld),c=r.hd.clone().applyQuaternion(l),u=r.hn.clone().applyQuaternion(l),h=A().crossVectors(c,u),f=new Ut().makeBasis(h,c,u),p=new Xt().setFromRotationMatrix(f).multiply(kt(0,0,a)),g=o.applyMatrix4(s.matrixWorld),v=.05;return g.add(A(-Math.sin(a)*v,Math.cos(a)*v,0).applyQuaternion(new Xt().setFromRotationMatrix(f))),{p:g,q:p,s:1.16}}own(t,e=.35,n=.04){let s=this.held[t]||[],r=this.seats[t];s.forEach((a,o)=>{t===this.me&&!this.third(r)?a.to(()=>this.fan(this.held[t].indexOf(a),this.held[t].length,this.raise>.5),e,{arc:.02,delay:o*n}):a.to(()=>this.hold(r,this.held[t].indexOf(a),this.held[t].length),e,{arc:.03,delay:o*n})})}lift(t){if(t=t?1:0,this.raise===t||!this.me)return;t&&this.letGo(),this.raise=t;let e=this.seats[this.me];this.mode==="deck"?this.held[this.me]?.length&&(this.own(this.me,.32,.025),this.busyHand||e.fp.move("L",()=>this.fanHand(e),.3),this.snd.play("slide")):this.peekDice(t)}async peekDice(t){let e=this.seats[this.me],n=e?.cup?.userData.k;!n||!e.alive||(this.ease(n,t?{x:.12,y:.036,z:-0,r:-1.05}:{x:0,y:0,z:0,r:0},t?.34:.24),this.snd.play(t?"slide":"cup"),this.showDice(e,this.v.hand,t))}ease(t,e,n,s="io"){let r={};for(let o in e)r[o]=t[o];let a=this.time;(this.eases||=[]).push(()=>{let o=Kt((this.time-a)/n,0,1),l=Qn[s](o);for(let c in e)t[c]=jn(r[c],e[c],l);return o<1})}showDice(t,e,n,s){let r=t.strip;r.m.visible=!!n,n&&(r.b.set([{dice:e,x:68,y:68,gap:126,s:112,hot:s}]),r.m.material.map.needsUpdate=!0,r.t0=this.time)}setDice(t,e){this.dv||={},this.dv[t]=e}shot(t){let e=this.port,n=this.asp,s=this.SEAT,r=Kt(Math.atan(.6/n)*360/Math.PI,78,99);if(t==="menu")return e?{p:A(1.25,2.35,2.95),l:A(0,.98,0),f:50,r:0}:{p:A(1,2,2.5),l:A(-.42,.78,0),f:46,r:0};if(t==="lobby")return e?{p:A(0,-18.6,6.4),l:A(0,-19.86,0),f:40,r:0}:((a,o)=>({p:A(a,-18.75,o),l:A(a,-19.1,0),f:34,r:0}))(...(this.lob?.seats.length||1)>2?[1.28,5.5]:[.95,4.9]);if(t==="win"){let a=this.seats[this.won];if(a)return e?{p:this.at(a.id,-.05,1.38,1.65),l:this.at(a.id,-.03,.92,0),f:50,r:0}:{p:this.at(a.id,.05,1.36,1.35),l:this.at(a.id,-.38,1.12,0),f:44,r:0}}return t==="spec"?e?{p:A(0,2.2,2.75),l:A(0,.82,-.25),f:68,r:0}:{p:A(0,2,2.45),l:A(0,.78,-.2),f:54,r:0}:t==="up"?e?{p:A(0,1.55,s+.3),l:A(0,.88,s-1.33),f:r,r:0}:{p:A(0,1.46,s+.08),l:A(0,.93,s-1.38),f:63,r:0}:e?{p:A(0,1.53,s+.38),l:A(0,.93,s-1.33),f:r,r:0}:{p:A(0,1.42,s+.18),l:A(0,1,s-1.38),f:63,r:0}}head(t={},e=7){this.hT={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,...t},this.hW=e}yawTo(t,e=1){let n=this.seats[t];if(!n||t===this.me)return 0;let s=Math.sin(n.a)*this.SEAT,r=Math.cos(n.a)*this.SEAT;return-Math.atan2(s,this.cq.p.z-r)*e*(this.port?.62:.24)}face(t,e={},n){this.head({yaw:this.yawTo(t),...e},n)}spring(t,e,n,s){let r=this.hV;for(let a in e){let o=-n*n*(t[a]-e[a])-2*n*.86*(r[a]||0);r[a]=(r[a]||0)+o*s,t[a]+=r[a]*s}}cv(t,e,n){let s=this.base,r=Math.min(this.halfW,.62),a=A(t*r*n,e*this.halfH*n,-n).applyQuaternion(s.q).add(s.p);return this.seats[this.me].g.worldToLocal(a)}cd(t,e,n){let s=this.seats[this.me].g.quaternion.clone().invert();return A(t,e,n).normalize().applyQuaternion(this.base.q).applyQuaternion(s)}setView(t,e=1.1){this.view=t,this.letGo(),this.calm=5;let n=this.shot(t),s=this.cq;this.ct=e?{a:{p:s.p.clone(),l:s.l.clone(),f:s.f,r:s.r},b:n,t:0,dur:e}:null,e||(s.p.copy(n.p),s.l.copy(n.l),s.f=n.f,s.r=n.r);let r=t==="lobby";this.room.visible=this.halo.visible=this.bulb.visible=this.cone.visible=this.dust.visible=this.tbl.visible=this.top.visible=this.chairs.visible=this.blob.visible=!r,this.oryx&&(this.oryx.root.visible=!r),this.floor.visible=r,this.menuG&&(this.menuG.visible=t==="menu"),this.sc.fog.near=r?4:4.2,this.sc.fog.far=r?10.5:11,this.sc.fog.color.set(r?328195:853254),this.sc.background.set(r?328195:722694),this.spot.position.set(r?.4:.12,r?-16.6:2.55,r?1.5:-.12),this.spot.target.position.set(0,r?-19.6:.7,0),this.spot.shadow.camera.far=r?6:3.4,this.spot.distance=r?9:6.5,this.spot.intensity=r?60:11;for(let a of Object.values(this.seats))if(a.fp){let o=this.third(a);a.fp.root.visible=!o,a.rig.root.visible=o}this.ids&&this.layout()}resize(t=innerWidth,e=innerHeight){this.asp=t/e;let n=this.port;if(this.port=this.asp<.95,this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=this.asp,this.view){let s=this.shot(this.view);this.cq.p.copy(s.p),this.cq.l.copy(s.l),this.cq.f=s.f,this.ct=null}if(n!==this.port&&this.ids?.length){this.layout();for(let s of Object.values(this.seats))this.rest(s)}this.view==="lobby"&&this.stand()}lobby(t){if(this.names(t),this.view!=="lobby"&&(this.cut(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("lobby",0)),this.lob=t,!this.ct){let n=this.shot("lobby");this.cq.p.copy(n.p),this.cq.l.copy(n.l)}let e={};t.seats.forEach((n,s)=>{e[n.id+n.ch]=[n,s]});for(let n in this.lobbyR)e[n]||(this.sc.remove(this.lobbyR[n].root),delete this.lobbyR[n]);for(let n in e)if(!this.lobbyR[n]){let[s]=e[n],r=this.lobbyR[n]=new yi(this.data[s.ch],{mat:this.mat(s.ch)});Object.assign(r.v,{y:0,legs:0,lean:0,pitch:.02}),r.id=s.id,this.sc.add(r.root);let a={falcon:1,fennec:1}[s.ch];r.elbow=[1.2,-.35,-.5],r.move("L",a?this.pose(null,"L",A(.215,1,.035),A(-.8,-.45,.5),A(-.45,-.1,-.6),"rest"):this.pose(null,"L",A(.29,.905,.05),A(.05,-1,.16),A(-1,0,.1),"rest"),0),r.move("R",s.ch==="camel"?this.pose(null,"R",A(-.21,1.02,.04),A(.8,-.4,.5),A(.45,-.1,-.6),"rest"):this.pose(null,"R",A(-.29,.9,.05),A(-.05,-1,.16),A(1,0,.1),s.ch==="hyena"?"fist":"rest"),0),r.pop=this.time}this.stand()}stand(){let t=this.lob;if(!t)return;let e=t.seats.length,n=this.port?e>3?.53:.66:.8;t.seats.forEach((s,r)=>{let a=this.lobbyR[s.id+s.ch];if(!a)return;let o=r-(e-1)/2;a.root.position.set(o*n,-20,this.port&&e>2?r%2?-.55:0:-Math.abs(o)*.25),a.root.rotation.y=-o*.16})}leaveLobby(){for(let t in this.lobbyR)this.sc.remove(this.lobbyR[t].root);this.lobbyR={},this.lob=null}menu(){this.cut(),this.leaveLobby(),this.clearSeats(),this.free(),this.ring.visible=this.arrow.visible=this.txtM.visible=this.bigM.visible=!1,this.setView("menu",0),this.menuCards(),this.menuG.visible=!0,this.layout()}portrait(t,e=132){let n=new yi(this.data[t],{mat:this.mat(t)}),s=new Mn(e,e,{colorSpace:Re,samples:4}),r=new Oe(t==="fennec"?26:21,1,.1,5),a=new Ts;a.add(n.root,new or(16767416,8007712,2.2));let o=new xi(16763024,3.4),l=new xi(6280908,2);o.position.set(1,1.5,2),l.position.set(-2,.6,-1),a.add(o,l),Object.assign(n.v,{y:0,legs:0,yaw:.38,pitch:0}),n.update(.01);let c={falcon:1.7,camel:1.77,hyena:1.73,fennec:1.79}[t];r.position.set(0,c,1.35),r.lookAt(0,c,0);let u=this.r,h=u.getClearAlpha();u.setRenderTarget(s),u.setClearColor(0,0),u.clear(),u.render(a,r);let f=new Uint8Array(e*e*4);u.readRenderTargetPixels(s,0,0,e,e,f),u.setRenderTarget(null),u.setClearColor(0,h),s.dispose();let p=Object.assign(document.createElement("canvas"),{width:e,height:e}),g=p.getContext("2d"),v=g.createImageData(e,e);for(let m=0;m<e;m++)v.data.set(f.subarray((e-1-m)*e*4,(e-m)*e*4),m*e*4);for(let m=0;m<v.data.length;m+=4)for(let d=0;d<3;d++)v.data[m+d]=255*Math.min(1,(v.data[m+d]/255)**(1/2.2)*1.05);return g.putImageData(v,0,0),p.toDataURL("image/png")}setRing(t){this.ring.visible=this.arrow.visible=t}turn(t){let e=t&&t===this.me;if(e&&this.letGo(),this.cardsUp(t),this.ringT=e?3538773:16771528,t){this.setRing(!0);let n=this.seats[t].a,s=this.arrow.rotation.y;n=s+Math.atan2(Math.sin(n-s),Math.cos(n-s)),this.ease(this.arrow.rotation,{y:n},.45)}this.now=t;for(let n of Object.values(this.seats))n.alive&&t&&this.gaze(n,t);this.mode==="dice"&&this.say(t?[{t:e?"YOUR":(this.nm(t)+"'S").toUpperCase(),y:88,s:62,slant:1},{t:"TURN",y:164,s:88,slant:1}]:null)}nm(t){return this.info[t]?.name||""}say(t){this.txtM.visible=!!t,t&&(this.txt.set(t),this.txtM.material.map.needsUpdate=!0)}gaze(t,e,n=1.3){let s=this.seats[e];if(!s||s===t){t.rig.look=this.mode==="deck"?[.12,.42]:[0,.4];return}let r=this.at(e,0,n,0);t.g.worldToLocal(r),t.rig.look=[Math.atan2(r.x,r.z),-Math.atan2(r.y-1.33,Math.hypot(r.x,r.z))+.04]}async run(t,e,n){let s=this.epoch;this.names(n);for(let r=0;r<t.length;r++){let a=t[r],o=this.time;this.cur={i:r,e:a,t0:o,end:o+vr(a,e.mode)};try{await this["on_"+a.e]?.(a,e,t)}catch(c){if(c===ju)return!1;console.error(c)}if(s!==this.epoch)return!1;let l=vr(a,e.mode)-(this.time-o);if(l>.01)try{await this.w(l)}catch{return!1}this.ff===r&&(this.rate=1,this.ff=-1)}return this.cur=null,this.rate=1,s!==this.epoch?!1:(this.settle(e),!0)}skip(t){this.cur?.i===t&&(this.ff=t,this.rate=9)}settle(t){this.v=t;for(let e of t.players){let n=this.seats[e.id];if(n){if(t.mode==="deck"){let s=this.held[e.id]||=[];for(;s.length>e.count;)s.pop().vis=!1;for(;s.length<e.count;){let r=this.take();s.push(r)}e.id===this.me&&s.forEach((r,a)=>r.face=Ps[t.hand[a]]),s.some(r=>!r.goal)&&this.own(e.id,.01,0)}else for(;n.bottles.length>e.bottles;)this.sc.remove(n.bottles.pop());!e.alive&&n.alive&&this.slump(n,0)}}t.phase==="turn"&&(this.turn(t.turn),this.lift(this.lookOn||t.turn===this.me))}snap(t,e,n){if(this.cut(),this.leaveLobby(),this.eases=[],this.rate=1,this.cur=null,this.raise=0,this.game(t,e,n),this.busyHand=!1,this.me&&!t.players.find(s=>s.id===this.me).alive&&this.setView("spec",0),this.me||this.setView("spec",0),t.mode==="deck"){if(t.last)for(let s=0;s<t.last.n;s++)this.toPile(this.take(),s,0)}else this.dv=this.me?{[this.me]:t.hand}:{};this.settle(t);for(let s of Object.values(this.seats))this.idle(s,0);t.phase==="turn"&&this.turn(t.turn)}toPile(t,e,n=.4,s=0){this.pile.push(t);let r=Se(-.5,.5);t.to({p:A(Se(-.02,.02)+e*.012,te+.002+this.pile.length*.0011,Se(-.02,.02)),q:Qe(r),s:1},n,{arc:.06,delay:s,spin:1.5,ease:"out"})}async on_deal(t,e){this.v=e,this.sel.clear(),this.say(null),this.turn(null),this.setRing(!1),this.ui.table(null),this.raise=0,this.lookOn=!1;for(let u of Object.values(this.seats))u.strip&&(u.strip.m.visible=!1),u.alive&&(u.rig.look=[0,.35]);if(e.mode==="dice")return this.shake(t,e);for(let u of e.players)this.held[u.id]=[];for(let u of Object.values(this.seats))this.idle(u);let n=this.cards.slice(0,20);for(let u of this.cards)u.tint=[0,0,0,0];let s=u=>({p:A(0,te+.002+u*.0011,0),q:Qe(0),s:1});this.pile=[],this.cards.forEach((u,h)=>{h>19&&(u.vis=!1,u.goal=u.w=null)}),this.snd.play("shuffle"),n.forEach((u,h)=>{u.vis||u.set(A(0,te+.002+h*.0011,0),Qe(0)),u.to(s(h),.35,{arc:.03}),u.fd=1}),t.round===1&&await this.intro(n,s),await this.w(.35);for(let u of n)u.face=4;let r=n[19];r.face=Ps[t.table];let a=this.port?.28:.24,o=this.time;r.to(()=>{let u=this.time-o,h=Qn.io(Kt(u/.6,0,1))*(1-Qn.io(Kt((u-2.45)/.4,0,1))),f=Math.max(0,2.35-u);return{p:A(0,te+.03+a*h,0),q:kt(0,f*f*2.4).multiply(kt(Le*(1-h))),s:1+.65*h}},.25),this.big.set([{t:_i[t.table]+"'S TABLE",y:66,s:96,glow:{K:"#ff5a40",Q:"#ff50c0",A:"#ffc040"}[t.table]}]),this.bigM.material.map.needsUpdate=!0,this.bigM.visible=!0,this.bigT=()=>{let u=this.time-o,h=Kt((u-.35)/.4,0,1)*(1-Kt((u-2.3)/.3,0,1)),f=Math.max(0,2.35-u);this.bigM.position.set(0,te+a+.235,0),this.bigM.rotation.y=f*f*2.4,this.bigM.material.opacity=h},this.snd.play("slide"),await this.w(2.35),this.snd.play("flip"),await this.w(.6),this.bigM.visible=!1,this.bigT=null,r.to(s(19),.2),await this.w(.1),r.face=4,this.ui.table(t.table);let l=e.players.filter(u=>u.alive).map(u=>u.id),c=19;for(let u=0;u<5;u++)for(let h of l){let f=n[c--];if(!f)break;let p=this.seats[h];this.held[h].push(f),f.to({p:this.at(h,.05-u*.045,te+.003+u*.001,.47),q:kt(0,p.a).multiply(Qe(0)),s:1},.34,{arc:.03,delay:u*.16+l.indexOf(h)*.05,ease:"out"}),h===this.me&&(f.face=Ps[e.hand[u]])}for(this.snd.play("deal"),await this.w(1.25);c>=0;)n[c--].vis=!1;for(let u of l)this.own(u,.35,.03),this.idle(this.seats[u],.4);await this.w(.5),this.setRing(!0)}async intro(t,e){let n=[..."KKKKKKQQQQQQAAAAAAJJ"],s=this.port?5:7,r=Math.ceil(20/s),a=this.port?.108:.118,o=.152;await this.w(.2),this.snd.play("deal"),t.forEach((l,c)=>{l.face=Ps[n[c]],l.to({p:A((c%s-(s-1)/2)*a,te+.003,(Math.floor(c/s)-(r-1)/2)*o+.02),q:Qe(0),s:1.1},.4,{arc:.05,delay:c*.025,ease:"out"})}),await this.w(1.15),t.forEach((l,c)=>{l.to({p:A((c%s-(s-1)/2)*a,te+.004,(Math.floor(c/s)-(r-1)/2)*o+.02),q:Qe(0,!0),s:1.1},.34,{arc:.08,delay:c*.02})}),this.snd.play("flip"),this.ui.deck(!0),await this.w(3.9),this.ui.deck(!1),t.forEach((l,c)=>l.to(e(c),.4,{arc:.05,delay:c*.012})),this.snd.play("shuffle"),await this.w(.65)}holdR(t,e,n){let s=this.R(t),r=s.B.handR,a=s.S.R,o=s.spot("R",.118+e*.006,-.004+e*.01,.02+e*.0016),l=new Xt().setFromRotationMatrix(r.matrixWorld),c=a.hd.clone().multiplyScalar(.8).addScaledVector(a.hs,.6).applyQuaternion(l),u=a.hn.clone().applyQuaternion(l).negate();u.addScaledVector(c,-u.dot(c)).normalize(),c.normalize();let h=A().crossVectors(c,u);return{p:o.applyMatrix4(r.matrixWorld),q:new Xt().setFromRotationMatrix(new Ut().makeBasis(h,c,u)).multiply(kt(0,0,(e-(n-1)/2)*-.16)),s:1}}async on_play(t,e){let n=this.held[t.by],s=this.seats[t.by],r=t.by===this.me,a;r&&this.sent?.length===t.n&&(a=this.sent.map(m=>n[m]).filter(Boolean)),(!a||a.length!==t.n)&&(a=n.slice(-t.n)),this.sent=null;let o=(m,...d)=>this.pose(s,m,...d),l=this.R(s),c=r&&!this.third(s);if(this.ui.claim(t.by,t.n,t.table),this.sel.clear(),c)return this.throwMine(s,l,n,a,t);s.up||(this.cardsUp(t.by,.14),await this.w(.16));let u=A();for(let m of a)u.add(m.p);u.divideScalar(a.length),s.g.worldToLocal(u);let h=c?(m,d,M)=>this.cd(m,d,M):(m,d,M)=>A(m,d,M).normalize(),f=c?h(-.8,.42,-.3):h(.86,.1,.28),p=c?h(-.3,-.42,-.85):h(-.1,-.8,-.58),g=c?h(0,1,.1):A(0,1,0),v=u.clone().addScaledVector(f,-.125).addScaledVector(p,-.022).addScaledVector(g,.035);c?this.head({pitch:-.02,z:-.03},6):(this.face(t.by,{z:-.04}),s.rig.look=[.18,.5]),l.move("R",o("R",v.clone().addScaledVector(f,-.05).addScaledVector(g,.03),f,p,"claw"),.24,{arc:.04}),await this.w(.19),l.move("R",o("R",v,f,p,"pinch"),.13),await this.w(.12),this.held[t.by]=n.filter(m=>!a.includes(m)),a.forEach((m,d)=>m.to(()=>this.holdR(s,d,a.length),.12)),this.snd.play("slide"),this.held[t.by].length&&this.own(t.by,.3,.02),l.move("R",c?o("R",this.cv(.42,.02,.43),h(-.55,.55,-.6),h(-.75,-.1,-.65),"pinch"):o("R",A(-.2,1.06,.33),A(.55,.55,.45),A(.6,-.3,-.7),"pinch"),.24),await this.w(.17),l.move("R",c?o("R",this.cv(.5,-.2,.4),h(-.3,.45,-.84),h(-.5,.62,.6),"pinch"):o("R",A(-.31,1.1,.22),A(.3,.55,.75),A(.65,.62,-.35),"pinch"),.24),c||(l.to({lean:-.02,twist:-.16},.24),s.rig.look=[0,.25]),await this.w(.26),l.move("R",o("R",c?A(-.235,1,.5):A(-.09,.955,.64),A(.22,.02,1),A(.8,-.58,.1),"open"),.21,{arc:.02}),c||l.to({lean:.16,twist:.12},.2),c&&this.head({pitch:-.05,z:-.07,yaw:.02},9),await this.w(.12),a.forEach((m,d)=>{m.face=4,this.toPile(m,d,.27,d*.035)}),await this.w(.24),this.snd.play("slap"),this.kick=Math.max(this.kick,.18),await this.w(.13),c||l.to({twist:0},.4),s.rig.look=null,this.gaze(s,this.me&&!r?this.me:s.id),this.idle(s,.52),r||this.cardsUp(null,.5),r&&(this.lift(this.lookOn),this.head({},5))}async throwMine(t,e,n,s,r){this.lookOn=!1,this.letGo();let a=this.time,o=e.S.R,l=s.length,c=this.port,u=xr,h=A(),f=A(),p=A(),g=A(c?-.004:-.05,-this.halfH*(c?.46:.45)*.3,0).sub(A(-.03,-.083,0)),v=c?.7:1;this.clipOn=!0;let m=()=>this.time-a,d=(P,N,Z)=>{let G=Kt((P-N)/(Z-N),0,1);return G*G*(3-2*G)},M=P=>{let N=Wa(u.hand,P),Z=this.base.q,G=t.g.quaternion.clone().invert(),nt=(xt,Rt,Bt)=>A(xt,Rt,Bt).normalize().applyQuaternion(Z).applyQuaternion(G),k=A(N[0]*v,N[1],N[2]).add(g).applyQuaternion(Z).add(this.base.p),it=A(N[3],N[4],N[5]),ct=A(N[6],N[7],N[8]);return{p:t.g.worldToLocal(k),f:nt(...it),m:nt(...ct),c:N.slice(9)}},S=()=>{h.set(0,0,0);for(let P of s)h.add(f.set(.012,.034,0).applyQuaternion(P.q).add(P.p));return t.g.worldToLocal(h.divideScalar(l)).clone()},b=S(),L=!1,E=P=>{let N=A().crossVectors(P.f,P.m).normalize();return P.p.clone().addScaledVector(P.f,.118).addScaledVector(P.m,.04).addScaledVector(N,.012)};p.copy(b).sub(E(M(u.close))).clampLength(0,.2),e.move("R",()=>{let P=m(),N=M(P);return!L&&P<u.close&&(b=S(),p.copy(b).sub(E(M(u.close))).clampLength(0,.2)),N.p.addScaledVector(p,d(P,.06,u.close-.02)*(1-d(P,u.close+.06,u.turned))),this.pose(t,"R",N.p,N.f,N.m,N.c)},.2);let I=this.w.bind(this);this.eases||=[];let C=!0;this.eases.push(()=>(C&&(this.hT.pitch=Wa(u.head,m())[0],this.hW=16),C)),await I(u.close),L=!0,this.held[r.by]=n.filter(P=>!s.includes(P)),this.snd.play("slide");let y=P=>{let N=e.B.handR,Z=m(),G=P-(l-1)/2,nt=1-d(Z,u.close+.03,u.turned),k=new Xt().setFromRotationMatrix(N.matrixWorld),it=o.hd.clone().applyQuaternion(k),ct=o.hs.clone().applyQuaternion(k).negate(),xt=A().crossVectors(it,ct),Rt=new Xt().setFromRotationMatrix(new Ut().makeBasis(xt,it,ct)).multiply(kt(0,Math.PI*nt+Wa(u.tilt,Z)[0])).multiply(kt(0,0,G*.16));return{p:e.spot("R",.118,.048-G*.0012,.046).applyMatrix4(N.matrixWorld),q:Rt,s:1}};s.forEach((P,N)=>{P.to(()=>y(N),.16,{delay:N*.012});let Z=this.time;this.eases.push(()=>{if(P.fly)return!1;let G=this.time-Z;return P.b=.004+.009*Math.sin(Kt(G/.3,0,1)*Math.PI),P.vis})}),this.held[r.by].length&&this.own(r.by,.34,.02);let x=null,R=A();this.eases.push(()=>{let P=y((l-1)/2).p,N=this.time-(x?.t??this.time);return x&&N>1e-4&&R.lerp(P.clone().sub(x.p).divideScalar(N),.6),x={p:P,t:this.time},C&&m()<u.open}),await I(u.open-u.close),s.forEach((P,N)=>{P.face=4,this.sail(P,N,l,R)}),await I(.2),this.snd.play("slap"),this.kick=Math.max(this.kick,.1),await I(u.down-u.open-.2);let H=!this.lookOn&&this.held[r.by].length>0;H&&this.layFan(t,e),C=!1,this.clipOn=!1,this.head({},8),await I(u.drop-u.down),t.rig.look=null,this.gaze(t,t.id),this.idle(t,.32,H),H||this.lift(this.lookOn)}layFan(t,e){let n=this.held[this.me],s=n.length,r=this.time,a=e.B.handL,o=a.matrixWorld.clone().invert(),l=new Xt().setFromRotationMatrix(a.matrixWorld).invert(),c=A(),u=A(),h=new Xt;this.raise=0,n.forEach((f,p)=>{let g=f.p.clone().applyMatrix4(o),v=l.clone().multiply(f.q),m=f.s;f.to(()=>{let d=Kt((this.time-r-.06)/(xr.lay-.06),0,1),M=d*d*(3-2*d),S=this.fan(p,s,!1),b=h.setFromRotationMatrix(a.matrixWorld).clone().multiply(v).slerp(S.q,M),L=g.clone().applyMatrix4(a.matrixWorld).lerp(S.p,M);return c.set(1,0,0).applyQuaternion(b),u.set(0,1,0).applyQuaternion(b),L.y=Math.max(L.y,te+.003+p*.0011+Math.abs(c.y)*ti/2+Math.abs(u.y)*Ge/2),{p:L,q:b,s:jn(m,1,M)}},.01)}),e.move("L",()=>this.fanHand(t),xr.lay),this.w(xr.lay-.03).then(()=>this.snd.play("slide"),()=>0)}sail(t,e,n,s){let r=t.p.clone(),a=t.q.clone(),o=this.time+e*.014,l=.2+e*.012,c=.24,u=t.b,h=A(0,1,0).applyQuaternion(a),f=Math.atan2(h.x,h.z),p=-(.75+Se(-.12,.12)+e*.1),g=A(Se(-.015,.015)+(e-(n-1)/2)*.022,0,Se(-.02,.015)),v=A(g.x-r.x,0,g.z-r.z).normalize(),m=te+.002+this.pile.push(t)*.0011,d=g.clone().addScaledVector(v,-.034),M=s.clone();M.y=0;let S=M.lerp(v.clone().multiplyScalar(M.length()),.55).clampLength(.6,2.2),b=this.under[e];t.goal=t.w=null,t.fly=!0,(this.eases||=[]).push(()=>{let L=this.time-o;if(!t.vis||!this.pile.includes(t))return t.fly=!1,b.visible=!1,!1;if(L<0)return!0;let E=Kt(L/l,0,1),I=Kt((L-l)/c,0,1),C=E*E*(3-2*E),y=E*(1-E)*(1-E),x=E*E*(E-1),R=.28;if(E<1)t.p.set(jn(r.x,d.x,C)+(S.x*y+v.x*R*x)*l,0,jn(r.z,d.z,C)+(S.z*y+v.z*R*x)*l),t.p.y=jn(r.y,m,E*E*(1.6-.6*E))+.012*Math.sin(Math.PI*E);else{let G=1-(1-I)**2;t.p.copy(d).addScaledVector(v,.034*G),t.p.y=m}let H=Kt(L/(l+c),0,1),P=p*(1-(1-H)**2.2);t.q.copy(a).slerp(Qe(f),1-(1-E)**2).premultiply(kt(0,P)),t.b=u*(1-E)+.003*Math.sin(Math.PI*Math.min(1,I*1.6)),t.s=1;let N=t.p.y-te,Z=b.material;return b.visible=!0,b.position.set(t.p.x,te+.0016,t.p.z),b.rotation.y=f+P,b.scale.setScalar(1+N*2.4),Z.opacity=.62*Math.exp(-N*9)*(1-.55*I),I>=1&&(t.fly=!1,t.b=0),I<1})}async on_turn(t,e){this.turn(t.who)}async on_bid(t){let e=this.seats[t.by],n=this.R(e);this.ui.bid(t.by,t.n,t.face),t.by===this.me&&this.lift(!1),this.face(t.by);let s=(...r)=>this.pose(e,"R",...r);n.move("R",s(A(-.17,1.02,.4),A(.18,.45,.85),A(.35,-.9,.3),"point"),.24),n.arms||n.to({lean:.12,jaw:.55},.22),await this.w(.23),n.move("R",s(A(-.13,.885,.47),A(.15,-.3,1),A(.2,-1,-.2),"point"),.13,{ease:"in"}),await this.w(.13),this.snd.play("tap"),this.kick=Math.max(this.kick,.15),n.move("R",s(A(-.13,.92,.47),A(.15,-.12,1),A(.2,-1,-.1),"point"),.12),n.arms||n.to({jaw:.15},.16),await this.w(.12),n.move("R",s(A(-.13,.885,.48),A(.15,-.3,1),A(.2,-1,-.2),"point"),.1,{ease:"in"}),await this.w(.16),n.arms||n.to({jaw:0},.2),this.idle(e,.5)}async on_call(t){let e=this.seats[t.by],n=this.seats[t.on];if(t.auto||!e)return this.ui.liar(t.by,t.on,t.auto),this.snd.play("liar"),this.lift(!1),this.head({pitch:-.04,z:-.05}),this.cardsUp(null),this.w(le.call);this.cardsUp(null,.3);let s=this.R(e),r=s.arms,a=(u,...h)=>this.pose(e,u,...h),o=Object.values(this.seats).filter(u=>u.alive&&u!==e);r?(this.mode!=="deck"&&this.lift(!1),this.head({roll:-.05,pitch:.03,z:.02},8),s.move("R",a("R",this.cv(.46,.12,.4),this.cd(-.12,.75,-.62),this.cd(-.95,-.15,-.2),"fist"),.22)):(this.face(t.by,{z:-.05},9),s.move("R",a("R",A(-.24,1.26,.26),A(.15,.85,.45),A(.9,-.1,.1),"fist"),.24),s.to({lean:-.06,ear:1,twist:-.12},.22)),await this.w(.2),this.ui.liar(t.by,t.on,t.auto),this.snd.play("liar"),s.move("R",a("R",r?A(-.215,.862,.5):A(-.13,.865,.44),A(.34,-.06,.94),A(1,-.1,-.3),"fist"),.12,{ease:"in"}),r?this.head({roll:-.2,pitch:-.09,x:.03,y:-.03,z:-.13},13):s.to({lean:.2,jaw:1,twist:.1},.13),await this.w(.12),this.snd.play("cup"),this.kick=r?1:.75;for(let u of o)u.rig.to({lean:-.07,ear:.7},.14),this.gaze(u,t.by);await this.w(.34);for(let u of o)u.rig.to({lean:.05,ear:0},.5);if(r){this.lift(!1),await this.w(.24),this.head({yaw:this.yawTo(t.on,.8),pitch:-.02,z:-.04},5),this.idle(e,.45);return}let l=this.at(t.on,0,1.2,0);e.g.worldToLocal(l);let c=l.sub(A(-.2,1.15,.1)).normalize();s.move("R",a("R",A(-.17,1.13,.02).addScaledVector(c,.37),c,A(.25,-1,0),"point"),.22),s.to({jaw:.3},.2),this.gaze(e,t.on),n?.rig&&n.rig.to({lean:-.08,ear:-1},.3);for(let u of o)u!==n&&this.gaze(u,t.on);t.on!==this.me?this.face(t.on,{},5):this.head({yaw:this.yawTo(t.by,.5)},5),await this.w(.46),s.to({jaw:0},.2),this.idle(e,.5)}async on_reveal(t,e){if(t.hands)return this.cups(t,e);let n=t.cards.length,s=this.pile.slice(-n),r=this.pile.slice(0,-n),a=this.port?2.15:1.75,o=ti*a*1.14;r.forEach((c,u)=>c.to({p:A(this.port?.27:.31,te+.002+u*.0011,-.13),q:c.q.clone(),s:1},.35));let l=kt(0,0);s.forEach((c,u)=>c.to({p:A((u-(n-1)/2)*o,te+.012,.02),q:l.clone().multiply(Qe(0)),s:a},.32,{arc:.05}));for(let c of Object.values(this.seats))c.alive&&(c.rig.look=[0,.5]);this.head({pitch:this.port?-.05:-.09,z:-.1,y:.02},4.5),await this.w(.42);for(let c=0;c<n;c++){let u=s[c],h=t.cards[c]===e.table||t.cards[c]==="J";u.face=Ps[t.cards[c]],u.to({p:A((c-(n-1)/2)*o,te+.006,.02),q:l.clone().multiply(Qe(0,!0)),s:a},.34,{arc:.12}),this.snd.play("flip"),await this.w(le.flip*.7),u.tint=h?[.05,.62,.16,.86]:[.86,.045,.03,.86],await this.w(le.flip*.3)}this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(le.hold-.4),[...s,...r].forEach((c,u)=>{c.tint=[0,0,0,0],c.to({p:A(Se(-.02,.02),te+.002+u*.0011,Se(-.02,.02)),q:Qe(Se(-.4,.4)),s:1},.35,{arc:.04})}),this.ui.verdict(null),this.head({},4),await this.w(.3);for(let c of s)c.face=4}aim(t){return t.fp&&!this.third(t)?this.pose(t,"R",this.cv(this.port?1:1.06,this.port?-.66:-1.08,.4),this.cd(-.46,.66,.6),this.cd(-.82,-.56,-.05),"grip"):this.pose(t,"R",A(-.475,1.4,.045),A(1,.03,-.06),A(-.06,0,-1),"grip")}async on_shot(t,e){let n=this.seats[t.who],s=this.R(n),r=t.who===this.me,a=s.arms,o=(...f)=>this.pose(n,"R",...f);this.ui.trigger(t.who),this.snd.duck(!0);for(let f of Object.values(this.seats))f.alive&&f!==n&&this.gaze(f,t.who);n.rig.look=[-.45,.5],r&&(this.lift(!1),this.letGo()),this.cardsUp(null);let l=a?A(-.315,.905,.37):A(-.315,.895,.3),c=A(-.16,-.42,.9),u=A(.72,-.72,0);if(s.elbow=[.9,-.7,-.2],a?this.head({yaw:-.26,pitch:-.24,roll:-.15,x:.05,z:-.1,y:-.03},5.5):(this.face(t.who,{z:-.08},5),s.to({lean:.13,twist:-.1},.5)),s.move("R",o(l.clone().add(A(.02,.085,-.01)),A(-.12,-.3,.95),A(.35,-.93,0),"claw"),.36,{arc:.04}),await this.w(.36),s.move("R",o(l,c,u,"open"),.16),await this.w(.14),s.move("R",o(l,c,u,"grip"),.13),await this.w(.12),n.gunHeld=!0,s.hold("R",n.gun,[.145,.05,.028],new Xt().setFromRotationMatrix(new Ut().makeBasis(A(0,0,1),A(0,1,0),A(-1,0,0)))),this.snd.play("spin"),s.move("R",a?o(this.cv(.62,-.34,.42),this.cd(.05,.3,-.95),this.cd(-1,.05,.1),"grip"):o(A(-.26,1.08,.38),A(.15,.45,.85),A(.95,-.1,.1),"grip"),.42),a?this.head({yaw:-.16,pitch:-.1,roll:-.05,z:-.05},5):(s.to({lean:.02,twist:0},.5),n.rig.look=[-.32,.22]),await this.w(.5),s.move("R",this.aim(n),.55),this.snd.play("cock"),a&&this.head({yaw:.05,pitch:.03,roll:.17,x:-.03},3.6),n.rig.look=[0,.02],n.rig.to({lean:-.03,ear:-.8,side:.03},.5),await this.w(.5),this.snd.play("heart"),n.rig.shake=1,n.fp&&(n.fp.shake=.8),n.rig.to({lid:.75},1.6),a&&this.head({yaw:-.1,pitch:.01,roll:.13},1.3),await this.w(1.1),this.snd.play("heart"),await this.w(le.take+le.wait-2.74-.62),n.rig.shake=0,n.fp&&(n.fp.shake=0),!t.dead){this.snd.play("click"),this.kick=.25,this.ui.shots(t.who,t.shots),n.rig.to({lid:0,lean:.1,ear:.3,jaw:.4},.3),await this.w(.45),a&&this.head({yaw:-.14,pitch:-.12,roll:-.04},5),s.move("R",o(l,c,u,"grip"),.46,{arc:.02}),await this.w(.45),this.drop(n),this.snd.play("cup"),s.move("R",o(l.clone().add(A(.02,.05,-.03)),c,u,"open"),.16),await this.w(.1),this.head({},4),this.idle(n,.45),this.snd.duck(!1);return}this.snd.play("bang"),this.ui.flash(),this.ui.shots(t.who,t.shots),this.kick=1.6;let h=this.flash;h.position.setFromMatrixPosition(n.gun.matrixWorld),h.visible=!0,h.material.opacity=1,this.ease(h.material,{opacity:0},.16),this.drop(n),n.alive=!1,n.gun&&(n.gun.visible=!0),r&&(this.tilt(0,0),this.raise=0,this.free1(n),this.setView("spec",0)),this.free1(n),this.slump(n,.55),this.stain(n),await this.w(.4),this.snd.play("fall"),await this.w(.7),this.ui.dead(t.who),this.snd.duck(!1)}drop(t){t.gunHeld=!1,this.sc.add(t.gun),this.gunRest(t)}free1(t){for(let e of this.held[t.id]||[]){let n=A(Se(-.12,.12),0,.42+Se(-.03,.05));e.face=4,e.to({p:this.at(t.id,n.x,te+.003+Math.random()*.004,n.z),q:kt(0,Se(0,6)).multiply(Qe(0)),s:1},.4,{arc:.1})}this.held[t.id]=[]}stain(t){if(t.stain)return;let e=t.stain=new ue(new Be(.42,.42).rotateX(-Le),new hn({map:this.stainT,transparent:!0,opacity:.8,depthWrite:!1,roughness:.35}));e.position.copy(this.at(t.id,-.06,te+.0016,.5)),e.rotation.y=Math.random()*6,this.sc.add(e)}slump(t,e){t.alive=!1;let n=t.rig;n.on=null,t.fp&&(t.fp.on=null),n.look=null,n.elbow=[1,-.2,-.3],n.life=0;let s=n.rest("head").y-.95>.72;n.to({lean:s?1.02:1.13,z:-.05,side:.06,yaw:-.55,pitch:s?.95:1.05,roll:-1.12,lid:1,jaw:.35,ear:-1.2,twist:.1},e,"in");let r=A(0,-1,0);n.move("L",this.pose(t,"L",A(.36,.845,.4),A(.25,-.02,1),r,"rest"),e*1.1),n.move("R",this.pose(t,"R",A(-.4,.845,.34),A(-.3,-.02,1),r,"rest"),e*1.1)}tilt(){}async shake(t,e){this.dv=this.me?{[this.me]:e.hand}:{};let n=Object.values(this.seats).filter(o=>o.alive),s=o=>n.forEach((l,c)=>o(l,l.cup.userData.k,c));this.setRing(!0),s((o,l)=>{o.cup.visible=!0,Object.assign(l,{x:0,y:0,z:0,r:0,t:0}),this.both(o,c=>{c.on="cup",c.move("L",this.cupHand(o),.3)})}),this.head({pitch:.03},5),await this.w(.3),this.diceHide=!0,s((o,l)=>{this.ease(l,{x:-.01,y:.3,z:o.fp?-.02:-.06,r:-2.45,t:.25},.34),this.both(o,c=>c.move("R",this.lidHand(o),.36,{arc:.05})),this.third(o)?o.rig.to({lean:-.04},.3):this.head({pitch:.07,y:.01},5),o.rig.look=[0,.3]}),await this.w(.34),this.snd.play("dice");let r=this.time,a=this.epoch;(this.eases||=[]).push(()=>{if(a!==this.epoch)return!1;let o=this.time-r,l=Math.min(1,o*7)*Kt((1.02-o)*7,0,1);return s((c,u,h)=>{let f=o*23+h*1.7;u.y=.3+Math.sin(f)*.042*l,u.x=-.01+Math.sin(f*.5+h)*.022*l,u.z=(c.fp?-.02:-.06)+Math.cos(f)*.012*l,u.r=-2.45+Math.sin(f+.8)*.16*l}),o<1.02}),await this.w(.52),this.snd.play("dice"),await this.w(.52),s((o,l)=>{this.ease(l,{x:.07,y:.33,z:.02,r:-1.35,t:0},.17),this.both(o,c=>c.move("R",this.pose(o,"R",A(-.26,1.06,.42),A(-.12,.55,.8),A(.75,-.2,.5),"open"),.2))}),await this.w(.15),s((o,l)=>this.ease(l,{x:0,y:0,z:0,r:0},.17,"in")),this.head({pitch:-.05,z:-.03},10),await this.w(.17),this.snd.play("cup"),this.kick=.7,this.diceHide=!1,s(o=>{o.rig.to({lean:.08},.12),this.idle(o,.5)}),await this.w(.3),this.head({},4),s(o=>o.rig.to({lean:.05},.4))}async cups(t,e){let n=Object.keys(t.hands).sort((l,c)=>this.ids.indexOf(l)-this.ids.indexOf(c));this.lift(!1);let s=0,r=l=>l===t.face||e.onesWild&&l===1,a=l=>({dice:[l],x:372,y:0,gap:0,s:62});for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);let o=(l,c)=>this.say([...l?[{t:`${l===this.me?"YOU SHOW":this.nm(l).toUpperCase()+" SHOWS"}:  ${c}x`,x:332,y:84,s:46,max:310,r:1},{...a(t.face),y:84}]:[{t:`BID:  ${t.n}x`,x:332,y:84,s:46,max:300,r:1},{...a(t.face),y:84}],{t:`TOTALING:  ${s}x`,x:332,y:164,s:58,max:310,r:1,c:s>=t.n?"#7dff9a":"#ffd0a0"},{...a(t.face),y:164}]);for(let l of n){let c=this.seats[l],u=t.hands[l],h=u.filter(r).length;this.dv[l]=u,this.face(l,{pitch:-.02},5);{let f=c.cup.userData.k;this.ease(f,{x:.09,y:.06,z:-.01,r:-.42},.16),this.w(.15).then(()=>this.ease(f,{x:.165,y:0,z:-.02,r:0},.16,"in"),()=>0)}this.snd.play("slide"),await this.w(.28),this.showDice(c,u,!0,u.map(r));for(let f of Object.values(this.seats))f.alive&&this.gaze(f,l,.9);for(let f=0;f<h;f++)s++,o(l,f+1),this.snd.play("tick"),await this.w(.1);h||o(l,0),await this.w(Math.max(.1,le.cup-.28-h*.1))}o(null,0),this.head({pitch:-.03,z:-.04},4),this.snd.play(t.truth?"truth":"lie"),this.ui.verdict(t.truth),await this.w(le.sum-.35),this.ui.verdict(null);for(let l of Object.values(this.seats))l.strip&&(l.strip.m.visible=!1);for(let l of n)this.ease(this.seats[l].cup.userData.k,{x:0,y:0,z:0,r:0},.25)}async on_drink(t){let e=this.seats[t.who],n=this.R(e),s=t.who===this.me,r=e.bottles[e.bottles.length-1];if(!r)return;this.ui.trigger(t.who,!0),this.say(null),this.snd.duck(!0);for(let p of Object.values(this.seats))p.alive&&p!==e&&this.gaze(p,t.who);let a=r.position.clone();e.g.worldToLocal(a),e.rig.look=[-.4,.45],n.arms?this.head({yaw:-.22,pitch:-.18,roll:-.12,x:.04,z:-.08},5.5):(this.face(t.who,{},5),n.to({lean:.1,twist:-.1},.4)),n.move("R",this.pose(e,"R",A(a.x+.02,.872,a.z-.1),A(-.05,-.05,1),A(1,0,0),"open"),.45,{arc:.05}),await this.w(.45),n.move("R",this.pose(e,"R",A(a.x+.02,.872,a.z-.1),A(-.05,-.05,1),A(1,0,0),"cup"),.1),this.snd.play("glass"),e.sip=r,n.hold("R",r,[.078,-.045,.04],new Xt),await this.w(.1);let o=n.arms,l=1.29;o?this.head({yaw:-.06,pitch:-.04},5):(this.face(t.who,{z:-.08},5),n.to({lean:.02,twist:0},.4)),n.move("R",o?this.pose(e,"R",this.cv(.42,this.port?-.34:-.55,.42),this.cd(-.35,.3,-.88),this.cd(-.92,.08,.38),"cup"):this.pose(e,"R",A(-.2,l-.06,.27),A(.72,.15,-.1),A(.1,-.2,-1),"cup"),.42),e.rig.look=null,n.arms||n.to({yaw:0,pitch:.05,jaw:.3},.3),await this.w(le.grab-.55+.05),e.rig.to({pitch:-.42,jaw:.5,lid:.8,lean:-.08},.35),o&&this.head({pitch:.3,z:.05,roll:.04},5.5);let c=o?this.cd(-.1,-.3,.95):A(.12,-.38,-.9).normalize(),u=o?this.cd(-.22,.93,.28):A(.85,.2,.03),h=o?this.cv(this.port?.4:.26,this.port?-.22:-.3,.33):A(-.155,l+.055,.255),f=this.time;n.move("R",()=>{let p=c.clone().addScaledVector(u,-c.dot(u)/u.lengthSq()),g=this.time-f,v=h.clone();return v.y+=Math.max(0,Math.sin((g-.4)*9))*.01*Kt(g*3-1.2,0,1),Gi(v,u,p,"cup")},.4),this.snd.play("drink"),await this.w(le.gulp-.12),o&&this.head({pitch:.02,yaw:-.05},6),n.move("R",this.pose(e,"R",o?A(-.42,1.12,.2):A(-.4,1.26,.06),A(-.35,.55,-.55),A(-.3,.5,-.8),"open"),.26),e.rig.to({twist:-.2},.25),await this.w(.12),this.sc.attach(r);{let p=r.position.clone(),g=this.at(e.id,-.62,0,-1.5).sub(this.at(e.id,0,0,0)),v=this.time;(this.eases||=[]).push(()=>{let m=this.time-v;return r.parent?(r.position.set(p.x+g.x*m,Math.max(.05,p.y+1.5*m-4.9*m*m),p.z+g.z*m),r.rotation.x+=.32,r.rotation.z+=.19,m<.62?!0:(this.sc.remove(r),this.snd.play("glass"),!1)):!1})}if(e.rig.to({twist:0},.5),e.bottles=e.bottles.filter(p=>p!==r),e.sip=null,this.ui.bottles(t.who,t.bottles),this.head({},4),!t.dead){n.arms||n.to({pitch:.3,lid:.4,jaw:.8,lean:.12},.25),e.rig.shake=1,this.idle(e,.4),await this.w(.6),e.rig.shake=0,this.gaze(e,e.id),this.idle(e,.3),this.snd.duck(!1);return}this.say([{t:s?"YOU ARE":this.nm(t.who).toUpperCase()+" IS",y:80,s:52,slant:1},{t:"POISONED!",y:158,s:92,slant:1,c:"#6bff8a"}]),this.ui.poison(t.who),e.rig.shake=2.2,e.fp&&(e.fp.shake=2),e.rig.to({pitch:.2,jaw:1,lid:.2,lean:.15},.3),this.kick=.4,await this.w(1.1),e.rig.shake=0,s&&(this.idle(e,.1),this.raise=0,this.setView("spec",1.4)),this.slump(e,.55),e.cup.visible=!1,await this.w(.42),this.snd.play("fall"),this.kick=.5,await this.w(.5),this.ui.dead(t.who),this.snd.duck(!1)}async on_left(t){let e=this.seats[t.who];e&&this.slump(e,.4)}async on_end(t,e){this.won=t.winner;let n=this.seats[t.winner];this.setRing(!1),this.say(null),await this.w(.35),this.setView("win",.01);for(let s of Object.values(this.seats))s!==n&&(s.g.visible=!1);if(n){n.rig.look=null;for(let r of this.held[n.id]||[])r.vis=!1;this.held[n.id]=[],this.idle(n,.01),n.rig.to({yaw:-.12,pitch:-.05,lean:-.08,jaw:.15},.8),n.rig.elbow=[1.1,-.6,-.2];let s=this.mode==="deck";if(n.rig.move("L",this.pose(n,"L",A(.17,.85,.37),A(-.5,-.05,1),A(0,-1,0),"rest"),.4),s)n.gunHeld=!0,n.rig.hold("R",n.gun,[.145,.05,.028],new Xt().setFromRotationMatrix(new Ut().makeBasis(A(0,0,1),A(0,1,0),A(-1,0,0)))),n.rig.move("R",this.pose(n,"R",A(-.3,1.12,.2),A(.2,.95,.15),A(.8,-.1,-.3),"grip"),.6);else{n.cup.visible=!1;let r=n.bottles[0];r&&(n.sip=r,n.rig.hold("R",r,[.078,-.045,.04],new Xt)),n.rig.move("R",this.pose(n,"R",A(-.33,1.16,.26),A(.55,.1,.8),A(.8,0,-.55),"cup"),.6)}}this.snd.play("win"),this.ui.win(t.winner),await this.w(6)}hit(t,e){let n=this.held[this.me];if(!n||this.raise<.5||this.third(this.seats[this.me]))return-1;let s=A(),r=-1,a=1e9,o=this.r.domElement.clientWidth,l=this.r.domElement.clientHeight;for(let c=n.length-1;c>=0;c--){let u=n[c],h=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,d])=>(s.set(m*ti/2*u.s,d*Ge/2*u.s,0).applyQuaternion(u.q).add(u.p).project(this.cam),[(s.x+1)/2*o,(1-s.y)/2*l])),f=!0;for(let m=0;m<4;m++){let[d,M]=h[m],[S,b]=h[(m+1)%4];(S-d)*(e-M)-(b-M)*(t-d)>6*Math.hypot(S-d,b-M)&&(f=!1)}if(f)return c;let p=(h[0][0]+h[2][0])/2,g=(h[0][1]+h[2][1])/2,v=Math.hypot(p-t,g-e);v<a&&(a=v,r=c)}return a<34?r:-1}pick(t){let e=this.held[this.me];e?.[t]&&(this.sel.has(t)?this.sel.delete(t):(this.sel.size>=3&&this.sel.delete([...this.sel][0]),this.sel.add(t)),e.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:[0,0,0,0]}),this.snd.play("select"),this.own(this.me,.12,0))}hover(t){this.held[this.me]?.forEach((n,s)=>{n.tint=this.sel.has(s)?[1,.8,.12,.85]:s===t?[1,.95,.8,.35]:[0,0,0,0]})}clearSel(){this.sel.clear(),(this.held[this.me]||[]).forEach(t=>t.tint=[0,0,0,0])}live(t){for(let e of Object.values(this.seats)){if(!e.alive)continue;let n=this.R(e),s=this.now===e.id;n.tap||={},e.fid=(e.fid??Se(1.5,5))-t;let r=e.tapT>this.time?1:0;if(n.tap.R=(n.tap.R||0)+(r-(n.tap.R||0))*Math.min(1,t*6),e.fid>0)continue;e.fid=s?Se(1.6,3.2):Se(3,7);let a=Math.random();if(a<.4){e.tapT=this.time+Se(.9,1.8);continue}if(n.arms)continue;let o=this.mode==="deck"&&this.held[e.id]?.length,l=c=>this.w(c).then(()=>{e.alive&&!this.cur&&(this.idle(e,.7),this.gaze(e,this.now||e.id))},()=>0);if(o&&e.up)n.look=[.16,.55],n.move("L",this.pose(e,"L",A(.1,.985,.27),A(-.24,.88,.28),A(-.08,.3,-1),"fan"),.6),n.to({lean:.11},.6),l(Se(1.2,2));else if(a<.88){let c=this.ids.filter(u=>u!==e.id&&this.seats[u].alive);c.length&&this.gaze(e,c[Math.floor(Math.random()*c.length)]),l(Se(1,1.8))}else n.to({side:Se(-.07,.07),lean:Se(-.05,.1),twist:Se(-.08,.08)},.8),l(Se(1.4,2.4))}}frame(t){let e=t;if(t=Math.min(t,.3)*this.rate*(this.lite||1),document.hidden)return;for(let o=t;o>1e-6;o-=.034)this.step(Math.min(o,.034));let n=this.cam,s=this.cq,r=this.drag;if(!r.on&&!r.keep){let o=Math.exp(-e*4.5);r.x*=o,r.y*=o,r.man*=o}if(this.kick*=Math.exp(-e*7),this.camOnly(e),this.draw(),this.labels(),this.lite)return;let a=this.r.shadowMap;a.autoUpdate=!1,a.needsUpdate=!this.half||(this.odd=!this.odd),this.r.render(this.sc,n),this.pace(e)}grab(){let t=this.drag,e=1-t.man;t.x+=this.hd.yaw*e,t.y+=this.hd.pitch*e,t.man=1,t.on=t.keep=!0}letGo(){this.drag.keep=!1}camOnly(){let t=this.cam,e=this.cq;if(t.position.copy(e.p),this.view==="menu"){let a=Math.sin(this.time*.11)*.12;t.position.applyAxisAngle(tf,a)}t.up.set(0,1,0),t.lookAt(e.l),this.halfH=Math.tan(e.f*Math.PI/360),this.halfW=this.halfH*this.asp;let n=this.kick*.012,s=this.time,r=this.hd;if(this.view==="play"){let a=this.shot("up"),o=this.base,l=new Xt().setFromRotationMatrix(new Ut().lookAt(a.p,a.l,tf));o?(o.p.copy(a.p),o.q.copy(l)):this.base={p:a.p,q:l},this.clipOn&&this.base.q.multiply(kt(r.pitch));let c=Kt(r.up,-.1,1.1);t.position.lerp(a.p,c),t.quaternion.slerp(l,Kt(c,0,1)),t.position.add(A(r.x,r.y,r.z)),t.quaternion.premultiply(kt(0,r.yaw*(1-this.drag.man))).multiply(kt(r.pitch*(1-this.drag.man))).multiply(kt(0,0,r.roll))}else this.base={p:t.position.clone(),q:t.quaternion.clone()};t.quaternion.premultiply(kt(0,this.drag.x+Math.sin(s*61)*n)).multiply(kt(this.drag.y+Math.sin(s*73)*n+Math.sin(s*.8)*.0022,Math.sin(s*.53)*.002)),t.fov!==e.f&&(t.fov=e.f),t.updateProjectionMatrix(),t.updateMatrixWorld()}step(t){this.time+=t;let e=this.waits.filter(s=>s.t<=this.time);if(e.length){this.waits=this.waits.filter(s=>s.t>this.time);for(let s of e)s.ok()}if(this.eases&&(this.eases=this.eases.filter(s=>s())),this.ct){let s=this.ct;s.t+=t;let r=Qn.io(Kt(s.t/s.dur,0,1)),a=this.cq;a.p.lerpVectors(s.a.p,s.b.p,r),a.l.lerpVectors(s.a.l,s.b.l,r),a.f=jn(s.a.f,s.b.f,r),r>=1&&(this.ct=null)}if(this.view==="play"&&(this.cur||this.head(this.now&&this.now!==this.me?{yaw:this.yawTo(this.now)}:this.raise&&this.mode==="dice"?{roll:this.port?-.1:-.13,pitch:this.port?-.08:-.03,z:-.04}:{},4.5),this.live(t),this.spring(this.hd,{...this.hT,up:this.raise||this.lean||0},this.hW,t)),this.bigT?.(),this.oryx?.root.visible){let s=this.oryx;s.v.pitch=.36+Math.sin(this.time*3.1)*.07,s.v.side=Math.sin(this.time*1.55)*.05,s.update(t)}for(let s in this.lobbyR){let r=this.lobbyR[s];r.v.yaw=Math.sin(this.time*.5+r.root.position.x*3)*.18,r.update(t)}for(let s of Object.values(this.seats)){if(s.cup&&this.cup(s),s.fp&&s.fp.root.visible){let r=this.port?A(.2,1.02,-.4):A(.2,1.1,-.1);r.y-=.5*Kt((Math.abs(this.drag.x)-.12)/.5,0,1),s.fp.S.L.sh=r,s.fp.S.R.sh=A(-r.x,r.y,r.z),s.fp.update(t)}s.rig.root.visible&&s.rig.update(t),s.g.updateMatrixWorld(!0)}this.ringC.lerp(new Vt(this.ringT||16773336),1-Math.exp(-t*8)),this.ring.material.color.copy(this.ringC),this.arrow.material.color.copy(this.ringC);for(let s of this.cards)s.vis&&s.step(t);let n=this.dust.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-t*.012*(1+s%3);r<.85&&(r=2),n.setY(s,r),n.setX(s,n.getX(s)+Math.sin(this.time*.3+s)*t*.008)}n.needsUpdate=!0}draw(){let t=new Ut,e=A(),n=new Ut().makeScale(0,0,0),s=0;for(let a of this.cards)a.vis&&(this.cardM.setMatrixAt(s,t.compose(a.p,a.q,e.setScalar(a.s))),this.aF.setX(s,a.face),this.aT.setXYZW(s,...a.tint),this.aB.setX(s,a.b),s++);this.cardM.count=s,this.cardM.visible=s>0,this.cardM.instanceMatrix.needsUpdate=this.aF.needsUpdate=this.aT.needsUpdate=this.aB.needsUpdate=!0;let r=0;if(this.mode==="dice"&&!this.diceHide&&this.view!=="menu"&&this.view!=="lobby"){let a=[[0,0],[.025,.012],[-.022,.017],[.012,-.024],[-.017,-.018]],o={1:kt(),6:kt(Math.PI),2:kt(-Le),5:kt(Le),3:kt(0,0,Le),4:kt(0,0,-Le)};for(let l of Object.values(this.seats)){let c=this.dv?.[l.id],u=l.cup.userData.k;!c||!l.alive||Math.abs(u.r)+u.y+Math.abs(u.x)<.02||c.forEach((h,f)=>{this.dice.setMatrixAt(r++,t.compose(this.at(l.id,a[f][0],te+.0108,.43+a[f][1]),kt(0,l.a+f*1.3).multiply(o[h]),A(1,1,1)))})}}this.dice.count=r,this.dice.visible=r>0,this.dice.instanceMatrix.needsUpdate=!0;for(let a of Object.values(this.seats))if(a.strip?.m.visible){let o=a.strip.m,l=Qn.out(Kt((this.time-a.strip.t0)/.2,0,1));a.fp&&!this.third(a)?(o.position.copy(this.at(a.id,this.port?-.03:Kt(.27+(354+(innerWidth>2*innerHeight?50:0)-innerWidth/2)/innerHeight,.08,.36),te+.004,this.port?.6:.62)),o.rotation.set(-Le,0,0)):(o.position.copy(this.at(a.id,0,this.port&&Math.abs(Math.sin(a.a))<.1?1.09:.985,.46)),o.quaternion.copy(this.cam.quaternion));{let c=l*(this.port?this.third(a)?.9:.95:1.05);o.scale.set(c,c,1)}}this.flash.visible&&(this.flash.quaternion.copy(this.cam.quaternion),this.flash.material.opacity<=.01&&(this.flash.visible=!1))}labels(){let t=[],e=this.r.domElement.clientWidth,n=this.r.domElement.clientHeight,s=A(),r=(a,o)=>{s.copy(o).project(this.cam),t.push({id:a,x:(s.x+1)/2*e,y:(1-s.y)/2*n,ok:s.z<1&&Math.abs(s.x)<(this.drag.man>.3?1.08:1.9)})};if(this.view==="lobby")for(let a in this.lobbyR){let o=this.lobbyR[a];r(o.id,A(o.root.position.x,-20.03,o.root.position.z+.15))}else if(this.view==="play"||this.view==="spec")for(let a of Object.values(this.seats))this.third(a)&&(r(a.id,this.at(a.id,0,a.alive?{fennec:1.8,camel:1.72}[this.info[a.id]?.ch]||1.68:1.12,a.alive?0:.5)),Math.abs(Math.sin(a.a))<.1&&(t.at(-1).mid=1));this.ui.labels(t)}pace(t){if(this.fixed)return;if(this.calm>0){this.calm-=Math.min(t,.1),this.pn=this.pt=this.bad=0;return}if(t>.2||(this.pn=(this.pn||0)+1,this.pt=(this.pt||0)+t,this.pt<2))return;let e=this.fps=this.pn/this.pt,n=Math.min(this.full,2),s=this.tried,r=a=>{this.dpr=a,this.r.setPixelRatio(a),this.r.setSize(innerWidth,innerHeight,!1)};if(this.pn=this.pt=0,this.tried=null,s){e<s.f*1.12&&(s.undo(),this.calm=25);return}if(this.bad=e<42?(this.bad||0)+1:0,this.good=e>56?(this.good||0)+1:0,this.bad>=2){this.bad=0;let a=this.dpr;this.half?a>n&&(r(n),this.tried={f:e,undo:()=>r(a)}):(this.half=!0,this.tried={f:e,undo:()=>{this.half=!1,a>n&&(r(n),this.tried={f:e,undo:()=>r(a)})}})}else this.good>=8&&this.dpr<this.full&&(this.good=0,r(this.full))}};var Ac={tap:i=>i.noise(0,.025,2600,"bandpass",.25),select:i=>{i.noise(0,.05,3400,"bandpass",.3),i.tone(0,.05,620,760,.06,"triangle")},slide:i=>i.noise(0,.16,2400,"bandpass",.3,5200,.05),shuffle:i=>{for(let t=0;t<16;t++)i.noise(t*.045+i.r(.012),.035,3e3+i.r(1200),"bandpass",.22);i.thud(.8,.25)},deal:i=>{for(let t=0;t<5;t++)i.noise(t*.11,.08,2600,"bandpass",.3,4400),i.thud(t*.11+.07,.12)},slap:i=>{i.noise(0,.07,1800,"lowpass",.55),i.thud(0,.5)},flip:i=>{i.noise(0,.1,2800,"bandpass",.35,5200),i.thud(.1,.18)},dice:i=>{for(let t=0;t<13;t++)i.noise(t*.055+i.r(.025),.03,1500+i.r(1600),"bandpass",.5)},cup:i=>{i.thud(0,.7),i.noise(0,.06,900,"lowpass",.5)},turn:i=>{i.tone(0,.5,523,523,.12,"sine"),i.tone(.11,.6,784,784,.12,"sine")},tick:i=>i.noise(0,.02,4200,"bandpass",.45),liar:i=>{i.tone(0,.55,196,92,.28,"sawtooth",900),i.tone(0,.55,233,110,.2,"sawtooth",900),i.thud(0,.8)},truth:i=>[523,659,784].forEach((t,e)=>i.tone(e*.09,.4,t,t,.13,"triangle")),lie:i=>[311,277,208].forEach((t,e)=>i.tone(e*.13,.42,t,t*.97,.16,"triangle")),spin:i=>{let t=0;for(let e=0;e<18;e++)i.noise(t,.018,3800,"bandpass",.4),t+=.028+e*.0035},cock:i=>{i.noise(0,.02,2600,"bandpass",.7),i.noise(.09,.03,1500,"bandpass",.8)},heart:i=>[0,.16,.9,1.06].forEach((t,e)=>i.tone(t,.16,62,44,e%2?.4:.6,"sine")),click:i=>{i.noise(0,.018,3200,"bandpass",.9),i.tone(0,.05,900,500,.1,"square",2200)},bang:i=>{i.noise(0,.5,5200,"lowpass",.7,220),i.noise(0,.05,7e3,"highpass",.3),i.tone(0,.4,130,34,.5,"sine"),i.noise(.08,1.3,900,"lowpass",.2,160)},drink:i=>{[0,.3,.62].forEach(t=>i.tone(t,.13,170,330,.3,"sine")),i.noise(0,.8,700,"lowpass",.08)},glass:i=>[2093,3136,4410].forEach((t,e)=>i.tone(e*.012,.45,t,t*.995,.09,"sine")),fall:i=>{i.thud(0,1),i.noise(0,.18,500,"lowpass",.6),i.thud(.14,.4)},win:i=>[392,494,587,784].forEach((t,e)=>{i.tone(e*.13,.7,t,t,.13,"triangle"),i.tone(e*.13,.7,t/2,t/2,.08,"sine")})},$x=Object.keys(Ac);function Ls(i,t,e){let n=i.sampleRate*2,s=Ls.b?.sampleRate===i.sampleRate?Ls.b:i.createBuffer(1,n,i.sampleRate);if(s!==Ls.b){let c=s.getChannelData(0);for(let u=0;u<n;u++)c[u]=Math.random()*2-1;Ls.b=s}let r=1+(Math.random()-.5)*.06,a=Math.max(e,i.currentTime),o=(c,u,h,f=.004)=>{let p=i.createGain();return p.gain.setValueAtTime(0,a+c),p.gain.linearRampToValueAtTime(h,a+c+f),p.gain.exponentialRampToValueAtTime(4e-4,a+c+Math.max(u,f+.01)),p.gain.linearRampToValueAtTime(0,a+c+Math.max(u,f+.01)+.01),p.connect(t),p},l={r:c=>Math.random()*c,noise(c,u,h,f,p,g,v){let m=i.createBufferSource(),d=i.createBiquadFilter();m.buffer=s,m.loop=!0,d.type=f,d.Q.value=f==="bandpass"?1.1:.7,d.frequency.setValueAtTime(h*r,a+c),g&&d.frequency.exponentialRampToValueAtTime(g,a+c+u),m.connect(d).connect(o(c,u,p,v)),m.start(a+c,Math.random()),m.stop(a+c+u+.1)},tone(c,u,h,f,p,g,v){let m=i.createOscillator();m.type=g,m.frequency.setValueAtTime(h*r,a+c),m.frequency.exponentialRampToValueAtTime(f*r,a+c+u);let d=m;if(v){let M=i.createBiquadFilter();M.type="lowpass",M.frequency.value=v,d=m.connect(M)}d.connect(o(c,u,p)),m.start(a+c),m.stop(a+c+u+.1)},thud:(c,u)=>l.tone(c,.13,150,55,u*.55,"sine")};return l}function nf(){let i,t,e,n,s=!1,r=null,a=0,o=0,l=()=>{if(!i){i=new(globalThis.AudioContext||globalThis.webkitAudioContext),n=i.createGain(),n.gain.value=s?0:1;let h=i.createDynamicsCompressor();h.threshold.value=-8,h.ratio.value=12,n.connect(h).connect(i.destination),t=i.createGain(),t.connect(n),e=i.createGain(),e.gain.value=.32,e.connect(n)}i.state!=="running"&&i.resume().catch(()=>{})},c=[[110,220,262,330],[110,196,262,330],[147,220,294,349],[165,208,247,330]],u=()=>{if(!(!i||i.state!=="running"))for(o<i.currentTime&&(o=i.currentTime+.08);o<i.currentTime+.5;){let h=c[(a>>3)%4],f=a%8,p=Ls(i,e,o),g=f%2?.07:0;f%4===0&&p.tone(0,.55,h[0]/(f?1.335:1)/(f?.75:1),h[0],.3,"triangle",420),f!==4&&p.tone(g,.7,h[1+(f*5+(a>>3))%3],h[1+(f*5+(a>>3))%3],.13,"triangle",1700),f%4===2&&p.noise(0,.09,5200,"bandpass",.07),o+=.3,a++}};return{wake:l,play(h,f=0){i?.state==="running"&&Ac[h]&&Ac[h](Ls(i,t,i.currentTime+f))},music(h){clearInterval(r),r=h?setInterval(u,120):null},duck(h){i&&e.gain.setTargetAtTime(h?.06:.32,i.currentTime,.25)},mute(h){s=h,i&&n.gain.setTargetAtTime(h?0:1,i.currentTime,.02)}}}var sx=["K","Q","A"],rx=(i,t)=>{for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[i[e],i[n]]=[i[n],i[e]]}return i},Ya=(i,t,e)=>{let n=i.order.length,s=i.order.indexOf(t);for(let r=1;r<=n;r++){let a=i.order[(s+r)%n];if(a!==t&&i.p[a].alive&&(!e||e(a)))return a}return null},Us=i=>i.order.filter(t=>i.p[t].alive),ax=i=>t=>i.p[t].hand.length>0;function rf({mode:i="deck",players:t,rng:e=Math.random,onesWild:n=!1}){if(t.length<2||t.length>4||new Set(t).size!==t.length)throw Error("2 to 4 different players");let s={mode:i,onesWild:n,order:[...t],p:{},round:0,turn:null,last:null,table:null,phase:"show",winner:null,starter:t[Math.floor(e()*t.length)]};for(let r of t)s.p[r]={alive:!0,hand:[],shots:0,bullet:Math.floor(e()*6),bottles:2};return s}function Za(i,t=Math.random){if(i.phase!=="show")return null;if(i.round++,i.last=null,i.turn=i.starter,i.phase="turn",i.mode==="deck"){i.table=sx[Math.floor(t()*3)];let e=rx([..."KKKKKKQQQQQQAAAAAAJJ"],t);for(let n of i.order)i.p[n].hand=i.p[n].alive?e.splice(0,5):[]}else for(let e of i.order)i.p[e].hand=i.p[e].alive?Array.from({length:5},()=>1+Math.floor(t()*6)):[];return[{e:"deal",round:i.round,table:i.table,turn:i.turn}]}var Ec=i=>i.phase==="turn"&&!!i.last&&(i.mode==="deck"?!Us(i).some(t=>t!==i.turn&&i.p[t].hand.length):i.last.n>=Us(i).length*5&&i.last.face===6),ox=(i,t,e)=>Number.isInteger(t)&&Number.isInteger(e)&&e>=1&&e<=6&&t>=1&&t<=Us(i).length*5&&(!i.last||t>i.last.n||t===i.last.n&&e>i.last.face);function sf(i,t,e){let n=i.last,s=[{e:"call",by:t,on:n.by,auto:!!e}],r;if(i.mode==="deck")r=n.cards.every(l=>l===i.table||l==="J"),s.push({e:"reveal",cards:[...n.cards],truth:r});else{let l={},c=0;for(let u of Us(i))l[u]=[...i.p[u].hand],c+=l[u].filter(h=>h===n.face||i.onesWild&&h===1).length;r=c>=n.n,s.push({e:"reveal",hands:l,total:c,n:n.n,face:n.face,truth:r})}let a=r?t:n.by,o=i.p[a];if(i.mode==="deck"){let l=o.shots===o.bullet;o.shots++,o.alive=!l,s.push({e:"shot",who:a,shots:o.shots,dead:l})}else o.bottles--,o.alive=o.bottles>0,s.push({e:"drink",who:a,bottles:o.bottles,dead:!o.alive});return i.starter=o.alive?a:Ya(i,a),lx(i,s),s}function lx(i,t){i.turn=null;let e=Us(i);e.length<2?(i.phase="end",i.winner=e[0]??null,t.push({e:"end",winner:i.winner})):i.phase="show"}function Ds(i,t,e){if(i.phase!=="turn"||i.turn!==t||!e||typeof e!="object")return null;if(e.t==="call")return i.last?sf(i,t):null;if(Ec(i))return null;let n=i.p[t];if(i.mode==="deck"&&e.t==="play"){let s=e.cards;if(!Array.isArray(s)||s.length<1||s.length>3||new Set(s).size!==s.length||!s.every(c=>Number.isInteger(c)&&c>=0&&c<n.hand.length))return null;let r=s.map(c=>n.hand[c]);n.hand=n.hand.filter((c,u)=>!s.includes(u)),i.last={by:t,cards:r,n:r.length};let a=[{e:"play",by:t,n:r.length,table:i.table,left:n.hand.length}],o=Us(i).length===2,l=Ya(i,t,ax(i));return!l||o&&!n.hand.length?a.concat(sf(i,Ya(i,t),!0)):(i.turn=l,a.push({e:"turn",who:l}),a)}return i.mode==="dice"&&e.t==="bid"&&ox(i,e.n,e.face)?(i.last={by:t,n:e.n,face:e.face},i.turn=Ya(i,t),[{e:"bid",by:t,n:e.n,face:e.face},{e:"turn",who:i.turn}]):null}function Cc(i){if(i.phase!=="turn")return null;if(Ec(i))return Ds(i,i.turn,{t:"call"});if(i.mode==="deck")return Ds(i,i.turn,{t:"play",cards:[0]});let t=i.last;return Ds(i,i.turn,t?t.face<6?{t:"bid",n:t.n,face:t.face+1}:{t:"bid",n:t.n+1,face:1}:{t:"bid",n:1,face:1})}function $a(i,t){return{mode:i.mode,onesWild:i.onesWild,round:i.round,phase:i.phase,turn:i.turn,table:i.table,winner:i.winner,last:i.last&&{by:i.last.by,n:i.last.n,...i.mode==="dice"&&{face:i.last.face}},hand:i.p[t]?[...i.p[t].hand]:[],mustCall:i.turn===t&&Ec(i),players:i.order.map(e=>({id:e,alive:i.p[e].alive,count:i.p[e].hand.length,shots:i.p[e].shots,bottles:i.p[e].bottles}))}}function af(i,t=Math.random){if(i.mustCall)return{t:"call"};if(i.mode==="deck"){let o=i.hand.flatMap((c,u)=>c===i.table||c==="J"?[u]:[]),l=i.hand.flatMap((c,u)=>c===i.table||c==="J"?[]:[u]);return i.last&&t()<[0,.12,.3,.55][i.last.n]+o.length*.07?{t:"call"}:o.length&&t()<.7?{t:"play",cards:o.slice(0,1+Math.floor(t()*Math.min(3,o.length)))}:{t:"play",cards:(l.length?l:o).slice(0,t()<.75?1:2)}}let e=i.players.filter(o=>o.alive).length*5,n=o=>i.hand.filter(l=>l===o||i.onesWild&&l===1).length,s=o=>n(o)+(e-5)*(i.onesWild&&o!==1?1/3:1/6),r=i.last;if(r&&r.n>s(r.face)+.6+t()*1.4)return{t:"call"};let a=[];for(let o=1;o<=6;o++){let l=r?o>r.face?r.n:r.n+1:Math.max(1,Math.round(s(o))-1);l<=e&&a.push([s(o)-l+t()*.8,l,o])}return a.length?(a.sort((o,l)=>l[0]-o[0]),{t:"bid",n:a[0][1],face:a[0][2]}):{t:"call"}}var yr=["falcon","camel","hyena","fennec"],Pc=1,Ic=["Rattle","Duke","Mirage","Sly","Copper","Velvet"],_r=i=>(Array.from(String(i??"").normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu,"").replace(/\s+/g," ").trim()).slice(0,12).join("")||"Player").trim();function lf({code:i,me:t,name:e,ch:n,solo:s=!1,send:r,save:a=()=>{},now:o=()=>Date.now(),rng:l=Math.random,speed:c=1,saved:u=null}){let h=u||{code:i,me:t,solo:s,mode:"deck",ones:!1,seats:[],wait:[],s:null,seq:0,turnNo:0},f=null,p=null,g=null,v=0,m=new Set,d=!1,M=q=>h.seats.find(V=>V.id===q),S=()=>[...h.seats,...h.wait],b=()=>S().filter(q=>!q.bot&&q.on),L=q=>{let V=h.seats.map(tt=>tt.ch);return yr.includes(q)&&!V.includes(q)?q:yr.find(tt=>!V.includes(tt))},E=()=>({code:h.code,host:h.me,mode:h.mode,ones:h.ones,solo:h.solo,playing:!!h.s,seats:h.seats.map(({id:q,name:V,ch:tt,bot:ht,on:ft})=>({id:q,name:V,ch:tt,bot:!!ht,on:ft})),wait:h.wait.map(({id:q,name:V})=>({id:q,name:V}))}),I=()=>a({...h,at:o()}),C=()=>Math.max(0,v-o())/c,y=q=>{for(let V of b())r(V.id,q(V.id))},x=()=>{I(),y(q=>({t:"lobby",you:q,L:E()}))},R=q=>r(q,{t:"sync",you:q,L:E(),seq:h.seq,no:h.turnNo,v:h.s&&$a(h.s,q),left:f?30*1e3:C(),busy:!!f}),H=(q,V)=>{clearTimeout(p),p=setTimeout(q,Math.max(0,V))};function P(q){clearTimeout(g);let tt=o();f=q.map(ht=>({e:ht,end:tt+=vr(ht,h.s.mode)*1e3*c})),m.clear(),h.seq++,h.s.phase==="turn"&&h.turnNo++,I(),y(ht=>({t:"ev",seq:h.seq,no:h.turnNo,ev:q,v:$a(h.s,ht),names:void 0})),N()}let N=()=>H(Z,f[f.length-1].end-o());function Z(){if(d)return;f=null,m.clear();let q=h.s;if(q){if(q.phase==="show")return P(Za(q,l));if(q.phase==="end")return k();G(30)}}function G(q){v=o()+q*1e3*c,y(()=>({t:"clock",no:h.turnNo,left:q*1e3})),H(()=>{let V=Cc(h.s);V&&P(V)},q*1e3*c+400),nt()}function nt(){clearTimeout(g);let q=h.s;if(f||q?.phase!=="turn")return;let V=M(q.turn),tt=h.turnNo;if(!V.bot&&V.on)return;let ht=V.bot?1500+l()*2300:V.gone?2500:Math.max(1500,20*1e3-(o()-V.off));g=setTimeout(()=>{if(d||h.turnNo!==tt||f||!V.bot&&V.on)return;let ft=Ds(q,V.id,af($a(q,V.id),l))||Cc(q);ft&&P(ft)},ht*c)}function k(){h.s=null,v=0;for(let q of h.wait){if(h.seats.length>=4){let V=h.seats.findLastIndex(tt=>tt.bot);if(V<0)break;h.seats.splice(V,1)}h.seats.push({...q,ch:L(q.ch)}),q.in=1}h.wait=h.wait.filter(q=>!q.in),h.seats=h.seats.filter(q=>q.bot||q.on||q.id===h.me),x()}function it(){h.s||h.seats.length<2||(h.s=rf({mode:h.mode,players:h.seats.map(q=>q.id),rng:l,onesWild:h.ones}),x(),P(Za(h.s,l)))}function ct(q,V){if(V.v!==Pc)return"Refresh to update";let tt=S().find(ht=>ht.id===q);if(tt)tt.on=!0,tt.gone=0,V.name&&!h.s&&(tt.name=_r(V.name)),clearTimeout(tt.id&&xt.get(q));else if(tt={id:q,name:_r(V.name),ch:V.ch,on:!0},h.s){if(h.seats.filter(ht=>!ht.bot).length+h.wait.length>=4)return"This table is full";h.wait.push(tt)}else{if(h.seats.length>=4){let ht=h.seats.findLastIndex(ft=>ft.bot);if(ht<0)return"This table is full";h.seats.splice(ht,1)}tt.ch=L(tt.ch),h.seats.push(tt)}}let xt=new Map;function Rt(q,V){let tt=S().find(ht=>ht.id===q);if(!(!tt||!tt.on&&!V)){if(tt.on=!1,tt.off=o(),tt.gone=V?1:0,h.wait=h.wait.filter(ht=>ht.id!==q),h.s)nt();else{let ht=()=>{!tt.on&&!h.s&&(h.seats=h.seats.filter(ft=>ft!==tt),x())};V?ht():xt.set(q,setTimeout(ht,20*1e3*c))}x(),Bt()}}function Bt(){if(!f)return;let q=o(),V=f.findIndex(at=>at.end>q+150);if(V<0)return;let tt=b().filter(at=>m.has(at.id+":"+V)).length,ht=b().length;if(!tt||tt<ht){tt&&y(()=>({t:"votes",seq:h.seq,k:V,h:tt,n:ht}));return}let ft=f[V].end-q-250;if(ft>0)for(let at=V;at<f.length;at++)f[at].end-=ft;y(()=>({t:"ff",seq:h.seq,k:V})),N()}function J(q,V){if(d||!V||typeof V!="object")return;let tt=S().find(ft=>ft.id===q),ht=q===h.me;if(tt){if(V.t==="hi"){R(q),x();return}if(V.t==="sync")return R(q);if(V.t==="act"){if(f||!h.s||V.no!==h.turnNo)return;let ft=Ds(h.s,q,V.a);ft?P(ft):R(q);return}if(V.t==="skip"){f&&V.seq===h.seq&&Number.isInteger(V.k)&&(m.add(q+":"+V.k),Bt());return}if(!h.s){if(V.t==="ch"&&M(q)&&yr.includes(V.ch)){let ft=h.seats.find(at=>at.ch===V.ch);if(ft&&ft!==tt){if(!ft.bot)return;ft.ch=tt.ch}tt.ch=V.ch,x()}if(ht){if(V.t==="mode"&&["deck","dice"].includes(V.mode)&&(h.mode=V.mode,x()),V.t==="ones"&&(h.ones=!!V.on,x()),V.t==="bot"&&h.seats.length<4){let ft=h.seats.map(at=>at.name);h.seats.push({id:"b-"+Math.floor(l()*1e9).toString(36),name:Ic.filter(at=>!ft.includes(at))[Math.floor(l()*(Ic.length-ft.filter(at=>Ic.includes(at)).length))],ch:L(),bot:!0,on:!0}),x()}if(V.t==="kick"&&V.id!==h.me){let ft=M(V.id);ft&&(h.seats=h.seats.filter(at=>at!==ft),ft.bot||r(ft.id,{t:"no",m:"The host removed you"}),x())}V.t==="start"&&it()}}}}function st(){for(let tt of S())!tt.bot&&tt.id!==h.me&&(tt.on=!1,tt.off=o());let q=M(h.me);q&&(q.on=!0);let V=h.s;if(!V)return h.seats=h.seats.filter(tt=>tt.bot||tt.on),x();if(h.seq++,V.phase==="end")return k();if(R(h.me),V.phase==="show")return P(Za(V,l));h.turnNo++,R(h.me),G(30)}return u||h.seats.push({id:t,name:_r(e),ch:L(n),on:!0}),{hi:ct,drop:Rt,msg:J,sync:R,resume:st,pushLobby:x,back:k,start:it,get R(){return h},away:q=>y(()=>({t:"away",on:q})),stop(){d=!0,clearTimeout(p),clearTimeout(g);for(let q of xt.values())clearTimeout(q)}}}var hf=new URLSearchParams(location.search),Ja=["localhost","127.0.0.1"].includes(location.hostname)?hf.get("ps"):null,uf="bluff-ksa-",ff=()=>{if(!Ja)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[i,t]=Ja.split(":");return{host:i,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},cf=null,df=()=>cf||=new Promise((i,t)=>{if(window.Peer)return i();let e=document.createElement("script");e.src="vendor/peerjs.min.js?v=1",e.onload=i,e.onerror=()=>{cf=null,t()},document.head.append(e)}),Lc=i=>location.origin+location.pathname+"?r="+i+(Ja?"&ps="+Ja:""),Mi=(hf.get("r")||"").replace(/\D/g,"").slice(0,5),Dc=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function pf({room:i,onHi:t,onMsg:e,onDrop:n,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||df().then(()=>{o||(a=new window.Peer(uf+i,ff()),a.on("open",()=>s("")),a.on("connection",h=>{r.set(h,{id:null,at:Date.now()});let f=()=>{let p=r.get(h);r.delete(h),p?.id&&![...r.values()].some(g=>g.id===p.id)&&n(p.id)};h.on("data",p=>{let g=r.get(h);if(!(!g||!p||typeof p!="object")&&(g.at=Date.now(),p.t!=="p"))if(p.t==="hi"){let v=String(p.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(v))return;let m=Dc(v);p.id=m;let d=t(m,p);if(d){h.send({t:"no",m:d});return}for(let[M,S]of[...r])M!==h&&S.id===m&&r.delete(M);g.id=m,e(m,p)}else if(p.t==="bye"){let v=g.id;g.id=null,v&&n(v,1)}else g.id&&e(g.id,p)}),h.on("close",f),h.on("error",f)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",h=>{if(h.type==="unavailable-id"){s("Setting up the table…");try{a.destroy()}catch{}setTimeout(l,3e3)}else h.type!=="peer-unavailable"&&s("Weak connection, trying again…")}))}).catch(()=>{s("Weak connection, trying again…"),setTimeout(l,3e3)})};l();let c=(h,f)=>{try{h.open&&h.send(f)}catch{}},u=setInterval(()=>{for(let[h,f]of[...r])if(Date.now()-f.at>15e3){r.delete(h);try{h.close()}catch{}f.id&&![...r.values()].some(p=>p.id===f.id)&&n(f.id)}else c(h,{t:"p"})},4e3);return{to:(h,f)=>{for(let[p,g]of r)g.id===h&&c(p,f)},all:(h,f)=>{for(let[p,g]of r)g.id&&g.id!==f&&c(p,h)},close(){for(let h of r.keys())c(h,{t:"end"});o=!0,clearInterval(u),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function mf({room:i,hello:t,onMsg:e,onNet:n,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,u=0,h=(d=2500)=>{if(!c){if(l){if(d)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let M=a;a=null;try{M&&M.close()}catch{}if(u||!d)try{r&&r.destroy()}catch{}g()},d)}},f=()=>{u++,o=Date.now(),n(u>1?"Found the table but could not reach it. Try the same Wi-Fi as the host. Still trying…":"Slow connection, trying again…"),h()},p=d=>{if(!c){c=!0,clearInterval(v);try{r.destroy()}catch{}s(d)}},g=()=>{c||df().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(ff()),r.on("error",M=>{n(M.type==="peer-unavailable"?"Table not found yet. Check the code. Still trying…":"Weak connection, trying again…"),h()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let d=()=>{let M=r.connect(uf+i,{reliable:!0,serialization:"json"});if(!M)return h();a=M,o=Date.now(),M.on("open",()=>{M.was=1,u=0,o=Date.now(),n(""),M.send({t:"hi",...t()})}),M.on("data",S=>{if(o=Date.now(),!(!S||S.t==="p")){if(S.t==="no")return p(S.m);if(S.t==="end")return p("The host closed this table.");e(S)}}),M.on("close",()=>{a===M&&!c&&!l&&(M.was&&n("Host is away…"),h())}),M.on("error",()=>{a===M&&!c&&!l&&!M.was&&f()})};r.open?d():r.once("open",d)}).catch(()=>{n("Weak connection, trying again…"),h()})},v=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return f();o&&Date.now()-o>14e3&&(o=Date.now(),n("Host is away…"),h())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&h(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),n("Joining the table…"),g(),{send:d=>{try{if(a?.open)return a.send(d),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>p(""),200)}}}var et=i=>document.querySelector(i),Tr=["localhost","127.0.0.1"].includes(location.hostname),ni=new URLSearchParams(location.search),De={get:(i,t)=>{try{return JSON.parse(localStorage.getItem("bluff-"+i))??t}catch{return t}},set:(i,t)=>{try{t===null?localStorage.removeItem("bluff-"+i):localStorage.setItem("bluff-"+i,JSON.stringify(t))}catch{}}},ux=()=>"p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),i=>(i%36).toString(36)).join(""),no=De.get("id");/^p-[a-z0-9]{10,24}$/.test(no||"")||De.set("id",no=ux());var ee=Dc(no),Xi={sound:!0,music:!0,buzz:!0,...De.get("opt",{})},dn=nf(),Qa=i=>{if(Xi.buzz)try{navigator.vibrate?.(i)}catch{}},xe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},z={L:null,v:null,seq:-1,no:-1,clock:null,q:[],run:!1,tableOf:null,ch:De.get("ch",yr[Math.floor(Math.random()*4)]),bid:{n:1,f:2},hov:-1},we=null,pn=null,_t=null,We="load",Mr=null,Sr=i=>{let t=[...z.L?.seats||[],...z.L?.wait||[]].find(e=>e.id===i);return t?t.name:""},br=i=>i===ee?"You":Sr(i);function Si(i){We=i,Os(z.net||""),document.body.dataset.s=i;for(let t of document.querySelectorAll(".scr")){let e=t.id===i;t.hidden=!e}}var bf=null;function io(i){let t=et("#"+i);bf=document.activeElement,t.showModal?t.showModal():t.setAttribute("open","")}var ja=()=>{for(let i of document.querySelectorAll("dialog[open]"))i.close();bf?.focus?.({preventScroll:!0})},gf;function Fs(i,t=2600){let e=et("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(gf),gf=setTimeout(()=>e.classList.remove("on"),t)}var Os=i=>{z.net=i,we&&We==="game"&&!(z.L?.seats||[]).some(e=>!e.bot&&e.id!==ee)&&(i=""),We==="waitS"&&(i="");let t=et("#net");t.textContent=i,t.hidden=!i};async function Fc(){try{!Mr&&navigator.wakeLock&&(Mr=await navigator.wakeLock.request("screen"),Mr.addEventListener("release",()=>Mr=null))}catch{}}function Uc({solo:i=!1,saved:t=null,name:e}){Ns(!0);let n=t?.code||String(1e4+crypto.getRandomValues(new Uint32Array(1))[0]%9e4),s=(r,a)=>{a=JSON.parse(JSON.stringify(a)),r===ee?queueMicrotask(()=>Oc(a)):pn?.to(r,a)};if(we=lf({code:n,me:ee,name:e,ch:z.ch,solo:i,saved:t,save:r=>De.set("host",r),send:s,speed:Tr&&+ni.get("speed")||1}),i||(pn=pf({room:n,onHi:(r,a)=>we?.hi(r,a),onMsg:(r,a)=>{we?.msg(r,a)},onDrop:(r,a)=>we?.drop(r,a),onNet:Os})),t)we.resume();else{if(i)for(let r=0;r<3;r++)we.msg(ee,{t:"bot"});we.pushLobby()}Fc()}function wf(i,t){Ns(!0),z.code=i,De.set("join",{code:i,at:Date.now()});let e=!0;et("#wait").hidden=!1,et("#waitT").textContent="JOINING TABLE "+i,Si("waitS"),pn=mf({room:i,hello:()=>({id:no,name:t,ch:z.ch,v:Pc}),onMsg:n=>{e=!1,Oc(n)},onNet:n=>{Os(n),e&&(et("#waitM").textContent=n||"Waiting for the host…")},onEnd:n=>{pn=null,De.set("join",null),Os(""),Sf(),n&&(/update/i.test(n)&&(et("#upd").hidden=!1),Fs(n,5e3))}}),Fc()}var ei=i=>{we?we.msg(ee,i):pn&&!pn.send?.(i)&&Fs("Not connected, one moment…")};function Ns(i){we&&(we.stop(),De.set("host",null)),we=null;let t=pn;pn=null;try{t?.close()}catch{}z.L=z.v=z.clock=null,z.seq=z.no=-1,z.q=[],z.run=!1,z.tableOf=null,Os("");try{Mr?.release()}catch{}i||(De.set("join",null),Sf())}function Sf(){Si("menu"),_t.menu(),je(),ni.get("r")&&history.replaceState(null,"",location.pathname+(ni.get("ps")?"?ps="+ni.get("ps"):"")),ni.delete("r")}function Oc(i){switch(i.L&&(z.L=i.L),Tr&&(window.netlog||=[]).push(i),i.t){case"lobby":z.L.playing?We!=="game"?(Si("game"),z.v&&to()):(_t.names(z.L),wi()):(z.run=!1,z.v&&(z.v=null,z.q=[],z.clock=null,z.seq=-1),Mf());break;case"sync":if(z.seq=i.seq,z.no=i.no,!i.v){z.v=null,z.run=!1,z.q=[],Mf();break}z.v=i.v,z.q=[],z.clock=i.busy||i.v.phase!=="turn"?null:{no:i.no,end:performance.now()+i.left},Si("game"),to();break;case"ev":if(z.seq>=0&&i.seq!==z.seq+1&&z.v){z.seq=i.seq,z.no=i.no,z.v=i.v,z.q=[],to();break}z.seq=i.seq,z.clock=null,z.q.push(i),fx();break;case"clock":z.clock={no:i.no,end:performance.now()+i.left},je();break;case"ff":i.seq===z.seq&&_t.skip(i.k);break;case"votes":et("#skip span").textContent=`SKIP ${i.h}/${i.n}`;break;case"away":Os(i.on?"Host is away…":"");break;case"no":{let t=pn;pn=null;try{t?.close()}catch{}Ns(),Fs(i.m,5e3)}}}function to(){z.run=!1,_t.snap(z.v,z.L,ee),so(z.v.last?{by:z.v.last.by,n:z.v.last.n,face:z.v.last.face}:null),Tf.table(z.v.table),et("#win").hidden=z.v.phase!=="end",wi(),Af(),je()}async function fx(){if(z.run){z.q.length&&(_t.rate=Math.max(_t.rate,5));return}for(z.run=!0;z.q.length;){if(z.q.length>2||document.hidden){let r=z.q[z.q.length-1];z.q=[],z.v=r.v,z.no=r.no,to(),z.run=!1;return}let i=z.q.shift(),t=_t.epoch;z.no=i.no,(i.ev[0].e==="deal"&&i.ev[0].round===1||!z.v||We!=="game")&&(_t.cut(),_t.leaveLobby(),_t.eases=[],Si("game"),et("#win").hidden=!0,_t.game(i.v,z.L,ee),z.shown=null,wi(i.v));let n=_t.epoch;i.ev[0].e==="deal"&&so(null),z.v0=z.v,z.v=i.v,je();let s=await _t.run(i.ev,i.v,z.L);if(_t.epoch!==n)return;wi(),Af()}z.run=!1,je()}var Tf={labels(i){let t=et("#labels");for(let s of t.children)s.dataset.ok=0;let e=innerWidth,n=We==="lobby";for(let s of i){let r=qi[s.id];if(!r)continue;let a="-50%";if(!n){let o=e>innerHeight;if(o&&s.mid)s.x+=46,s.y=Math.max(74,s.y+44),a="0";else{let l=o&&!et("#tab").hidden?176:40,c=o?146:40;s.x=Math.max(l,Math.min(e-c,s.x)),s.y=Math.max(o?52:s.mid?et("#tab").hidden?142:176:s.x<e/2?150:172,s.y)}}r.dataset.ok=s.ok?1:0,r.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px) translate(${a},${We==="lobby"?"0":"-100%"})`}},table(i){z.tableOf=i,je()},deck(i){et("#deckis").hidden=!i,document.body.classList.toggle("dk",i)},claim(i,t,e){let n=et("#say");n.replaceChildren(xe("b","",br(i)),xe("i","",i===ee?"CLAIM":"CLAIMS"),xe("strong","",`${t} x ${t>1?Tc[e]:_i[e]}`)),Ka(n,"fly"),setTimeout(()=>so({by:i,n:t}),900)},bid(i,t,e){let n=et("#say"),s=xe("strong","dice",t+" x ");s.insertAdjacentHTML("beforeend",gr(e)),n.replaceChildren(xe("b","",i===ee?"Your bid":Sr(i)+"’s bid"),s),Ka(n,"fly"),setTimeout(()=>so({by:i,n:t,face:e}),900)},liar(i,t,e){let n=et("#say");n.replaceChildren(xe("b","",e?"Last cards, automatic call":`${br(i)} ${i===ee?"call":"calls"} ${t===ee?"you":Sr(t)}`),xe("strong","liar","LIAR!")),Ka(n,"slam"),Qa([40,40,90])},verdict(i){let t=et("#verdict");if(i===null){t.hidden=!0;return}t.hidden=!1,t.textContent=i?"TRUTH":"LIE!",t.className=i?"ok":"no"},trigger(i,t){let e=et("#say");e.replaceChildren(xe("b","",t?`${br(i)} ${i===ee?"drink":"drinks"}`:`${br(i)} ${i===ee?"pull":"pulls"} the trigger`)),Ka(e,"low"),document.body.classList.toggle("danger",!0),setTimeout(()=>document.body.classList.remove("danger"),3600)},shots(i,t){(z.shown||={})[i]=t,wi(),je()},bottles(i,t){(z.shownB||={})[i]=t,wi()},poison(){Qa([80,60,160])},flash(){let i=et("#flash");i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),Qa([160])},dead(i){wi(),i===ee&&Fs("You are out. Watch the rest from here.",3200)},win(i){et("#winN").textContent=Sr(i),et("#winW").textContent=i===ee?"You are the last one standing":"Last one standing",et("#win").hidden=!1,et("#winI").textContent="",z.winAt=performance.now()+(10-.4)*1e3,je()}},Ka=(i,t)=>{i.className="",i.offsetWidth,i.className=t},qi={};function wi(i=z.v){let t=et("#labels"),e=We==="lobby",n=z.L;if(!n){t.replaceChildren(),qi={};return}let s=n.seats.map(r=>r.id);for(let r in qi)s.includes(r)||(qi[r].remove(),delete qi[r]);for(let r of n.seats){let a=qi[r.id];a||(a=qi[r.id]=xe("div","lab"),t.append(a));let o=i?.players.find(c=>c.id===r.id),l=xe("span","nm",r.name);if(a.replaceChildren(l),a.classList.toggle("off",!r.on&&!r.bot),a.classList.toggle("turn",!e&&i?.turn===r.id&&i.phase==="turn"),!r.on&&!r.bot&&l.append(xe("small",""," away")),e){if(a.classList.remove("dead"),r.id===n.host?l.prepend(xe("small","crown","HOST ")):r.bot&&l.append(xe("small",""," bot")),we&&r.id!==ee){let c=xe("button","kick","×");c.setAttribute("aria-label","Remove "+r.name),c.onclick=()=>ei({t:"kick",id:r.id}),a.prepend(c)}}else if(o){a.classList.toggle("dead",!o.alive&&!z.run||_t.seats[r.id]?.alive===!1);let c=xe("span","rv");if(i.mode==="deck"){let u=z.shown?.[r.id]??(z.run&&z.v0?z.v0.players.find(h=>h.id===r.id)?.shots??o.shots:o.shots);c.innerHTML=Bc(u,20),c.append(`(${u}|6)`)}else{let u=z.shownB?.[r.id]??(z.run&&z.v0?z.v0.players.find(h=>h.id===r.id)?.bottles??o.bottles:o.bottles);c.innerHTML=dx.repeat(u)}a.append(c)}}z.run||(z.shown=z.shownB=null)}var Bc=(i,t)=>`<svg viewBox="-50 -50 100 100" width="${t}" height="${t}" aria-hidden="true"><circle r="46" fill="#e9dcc0"/><circle r="6" fill="#2a1a14"/>${[0,1,2,3,4,5].map(e=>{let n=e*Math.PI/3-Math.PI/2;return`<circle cx="${(Math.cos(n)*28).toFixed(1)}" cy="${(Math.sin(n)*28).toFixed(1)}" r="11.5" fill="${e<i?"#c8382a":"#2a1a14"}"/>`}).join("")}</svg>`,dx='<svg viewBox="0 0 20 34" width="12" height="20" aria-hidden="true"><path d="M7 1h6v8c5 3 6 5 6 9v13c0 2-1 3-3 3H4c-2 0-3-1-3-3V18c0-4 1-6 6-9z" fill="#c9a62e"/><path d="M1 19h18v9H1z" fill="#2a1a14"/></svg>';function so(i){z.claim=i,je()}var Tn=()=>z.v?.phase==="turn"&&z.v.turn===ee&&!z.run&&z.clock?.no===z.no&&We==="game",px={},mx=i=>px[i]||=Qu(i);function je(){if(We!=="game"||!z.v){document.body.classList.remove("my");return}let i=z.v,t=Tn(),e=i.mode==="deck",n=z.tableOf,s=i.players.find(l=>l.id===ee)?.alive;document.body.classList.toggle("my",t),document.body.classList.toggle("dice",!e);let r=et("#tab");r.hidden=et("#win").hidden===!1||(e?!n:!z.claim),e&&n?(et("#tabN").textContent=_i[n]+"’S",et("#tabN").style.color={K:"#ff5b45",Q:"#ff5fd0",A:"#ffc23d"}[n],et("#tabT").hidden=!1,et("#tabI").src=mx(n),et("#tabI").hidden=!1,et("#tabI").alt=_i[n]):(et("#tabT").hidden=!0,et("#tabI").hidden=!0);let a=et("#tabC");if(!z.claim)a.replaceChildren(xe("span","","Waiting For"),xe("span","","First Claim"));else if(e)a.replaceChildren(xe("span","",br(z.claim.by)),xe("i","",z.claim.by===ee?"CLAIM":"CLAIMS"),xe("b","",`${z.claim.n} x ${z.claim.n>1?Tc[n]:_i[n]}`));else{let l=xe("b","dice",z.claim.n+" x ");l.insertAdjacentHTML("beforeend",gr(z.claim.face)),a.replaceChildren(xe("span","",z.claim.by===ee?"Your bid":Sr(z.claim.by)+"’s bid"),l)}if(et("#act").hidden=!t||!e,et("#bid").hidden=!t||e,et("#mineR").hidden=!(e&&s)||!et("#win").hidden,e&&s){let l=i.players.find(c=>c.id===ee).shots;et("#mineR").innerHTML=Bc(z.shown?.[ee]??(z.run&&z.v0?z.v0.players.find(c=>c.id===ee)?.shots??l:l),54)+"<span>YOU</span>"}let o=_t.sel.size;et("#throw").textContent=o?`THROW (${o})`:"PICK CARDS",et("#throw").disabled=!o||i.mustCall;for(let l of document.querySelectorAll(".liarB"))l.disabled=!i.last;et("#must").hidden=!(t&&i.mustCall),t&&!e&&Ef(),et("#look").hidden=!(i.phase==="turn"&&s&&!z.run&&!t&&i.hand.length),et("#look").textContent=_t.lookOn||_t.raise&&!e?"HIDE":e?"LOOK AT CARDS":"LOOK AT DICE",et("#watch").hidden=!!s||i.phase==="end"||!!(z.run&&_t.seats[ee]?.alive),et("#watch").textContent=i.players.some(l=>l.id===ee)?"You are out, watching":"Watching. You join the next game"}var ro=()=>z.v.players.filter(i=>i.alive).length*5,Nc=(i,t)=>i>=1&&i<=ro()&&t>=1&&t<=6&&(!z.v.last||i>z.v.last.n||i===z.v.last.n&&t>z.v.last.face);function Af(){let i=z.v;if(i?.mode!=="dice"||i.turn!==ee)return;let t=i.last;z.bid=t?t.face<6?{n:t.n,f:t.face+1}:{n:Math.min(ro(),t.n+1),f:6}:{n:1,f:i.hand[0]||2}}function Ef(){let{n:i,f:t}=z.bid;et("#bn").textContent=i,et("#bf").innerHTML=gr(t),et("#bf").setAttribute("aria-label","Face "+t),et("#place").disabled=!Nc(i,t)||z.v.mustCall;let e=z.v.last?.n||1;et("#nUp").disabled=i>=ro(),et("#nDn").disabled=i<=e,et("#place").textContent=Nc(i,t)?"PLACE BID":"BID HIGHER"}function bi(i,t){if(!Tn())return;let e=z.bid;e.n=Math.max(z.v.last?.n||1,Math.min(ro(),e.n+i)),e.f=(e.f-1+t+6)%6+1,dn.play("tap"),Ef()}var ao=i=>{Tn()&&(i.t==="play"&&(_t.sent=i.cards),z.clock=null,ei({t:"act",no:z.no,a:i}),je())},vf=()=>{let i=[..._t.sel].sort((t,e)=>t-e);i.length&&Tn()&&ao({t:"play",cards:i})},xf=()=>{z.v?.last&&ao({t:"call"})},yf=()=>{Nc(z.bid.n,z.bid.f)&&ao({t:"bid",n:z.bid.n,face:z.bid.f})},_f=-1;function fn(){requestAnimationFrame(fn);let i=performance.now(),t=Math.min(.3,(i-fn.t)/1e3);if(fn.t=i,document.hidden)return;_t.frame(t);let e=et("#time"),n=z.clock;if(n&&We==="game"&&z.v?.phase==="turn"){let s=Math.max(0,Math.ceil((n.end-i)/1e3));e.hidden=!1,e.textContent!==String(s)&&(e.textContent=s,e.classList.toggle("low",s<=5),s<=5&&s!==_f&&z.v.turn===ee&&dn.play("tick"),_f=s)}else e.hidden=!0;if(et("#skip").hidden=!(_t.cur&&_t.cur.e.e!=="end"&&We==="game"&&_t.cur.end-_t.time>1&&_t.rate===1),_t.cur&&_t.cur.i+"/"+z.seq!==fn.k&&(fn.k=_t.cur.i+"/"+z.seq,et("#skip span").textContent="SKIP"),!et("#win").hidden){let s=Math.max(0,Math.ceil((z.winAt-i)/1e3))||0;et("#winI").textContent=s}Tn()!==fn.m&&(fn.m=Tn(),fn.m&&(dn.play("turn"),Qa(30)),je())}fn.t=0;function Mf(){let i=z.L;Si("lobby"),et("#win").hidden=!0,_t.lobby(i),wi();let t=i.host===ee;for(let r of document.querySelectorAll("#modes button"))r.setAttribute("aria-pressed",r.dataset.m===i.mode),r.disabled=!t;et("#ones").hidden=i.mode!=="dice",et("#onesI").checked=i.ones,et("#onesI").disabled=!t,et("#start").hidden=!t,et("#start").disabled=i.seats.length<2,et("#start").textContent=i.seats.length<2?"NEED 1 MORE":"START",et("#hostw").hidden=t,et("#addbot").hidden=!t||i.seats.length>3,et("#inv").hidden=i.solo;let e=Lc(i.code);et("#code").textContent=i.code,!i.solo&&et("#qr").dataset.u!==e&&(et("#qr").dataset.u=e,vx(e));let n=i.seats.find(r=>r.id===ee)?.ch,s=Object.fromEntries(i.seats.filter(r=>!r.bot).map(r=>[r.ch,r.id]));for(let r of document.querySelectorAll("#cast button"))r.setAttribute("aria-pressed",r.dataset.c===n),r.disabled=!!s[r.dataset.c]&&s[r.dataset.c]!==ee;n&&De.set("ch",z.ch=n)}var gx=i=>new Promise((t,e)=>{let n=xe("script");n.src=i,n.onload=t,n.onerror=e,document.head.append(n)});async function vx(i){try{window.qrcode||await gx("vendor/qrcode.js?v=1");let t=window.qrcode(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n=8,s=et("#qr"),r=s.getContext("2d");s.width=s.height=(e+6)*n,r.fillStyle="#fff",r.fillRect(0,0,s.width,s.height),r.fillStyle="#1a0f0c";for(let a=0;a<e;a++)for(let o=0;o<e;o++)t.isDark(a,o)&&r.fillRect((o+3)*n,(a+3)*n,n,n)}catch{et("#qr").hidden=!0}}async function xx(){let i=Lc(z.L.code);try{navigator.share&&/iPhone|iPad|Android/i.test(navigator.userAgent)?await navigator.share({title:"Bluff Room",url:i}):(await navigator.clipboard.writeText(i),Fs("Link copied"))}catch(t){t?.name!=="AbortError"&&Fs(i,6e3)}}var wr=null;function eo(i){wr=i,et("#askT").textContent={host:"Create a table",join:"Join a table",bots:"Play vs bots"}[i],et("#askC").hidden=i!=="join",et("#nameI").value=De.get("name",""),et("#codeI").value=Mi||"",et("#askE").textContent="",et("#askGo").textContent={host:"CREATE",join:"TAKE A SEAT",bots:"DEAL ME IN"}[i],io("ask"),matchMedia("(pointer:coarse)").matches||et("#nameI").focus()}function yx(i){i?.preventDefault();let t=et("#nameI").value.trim();if(!t){et("#askE").textContent="Type your name first.",et("#nameI").focus();return}let e=_r(t),n=et("#codeI").value.replace(/[٠-٩]/g,s=>"٠١٢٣٤٥٦٧٨٩".indexOf(s)).replace(/\D/g,"");if(wr==="join"&&n.length!==5){et("#askE").textContent="The code has 5 numbers.",et("#codeI").focus();return}De.set("name",e),document.activeElement?.blur?.(),ja(),wr==="host"&&Uc({name:e}),wr==="bots"&&Uc({name:e,solo:!0}),wr==="join"&&wf(n,e)}function _x(){addEventListener("pointerdown",()=>dn.wake(),{capture:!0}),addEventListener("touchend",()=>dn.wake(),{capture:!0,passive:!0}),document.addEventListener("visibilitychange",()=>{we&&!we.R.solo&&we.away(document.hidden),document.hidden||(dn.wake(),fn.t=performance.now(),(we||pn)&&(Fc(),we?we.sync(ee):ei({t:"sync"})))}),addEventListener("pagehide",()=>{we&&!we.R.solo&&we.away(!0)});for(let s of["contextmenu","gesturestart","dblclick","selectstart","dragstart"])document.addEventListener(s,r=>{/^INPUT$/.test(r.target.tagName)||r.preventDefault()});document.addEventListener("click",s=>{let r=s.target.closest?.("[data-do]");if(!r||r.disabled)return;let a=r.dataset.do;["liar","throw","place"].includes(a)||dn.play("tap"),{host:()=>eo("host"),join:()=>eo("join"),bots:()=>eo("bots"),how:()=>Rf(z.L?.mode||"deck"),set:()=>io("set"),shut:ja,leave:()=>{We==="game"||z.L?.seats.length>1?io("bye"):Ns()},really:()=>{ja(),Ns()},copy:xx,bot:()=>ei({t:"bot"}),start:()=>ei({t:"start"}),throw:vf,liar:xf,place:yf,look:()=>{_t.lookOn=!(_t.mode==="dice"?_t.raise:_t.lookOn),_t.lift(_t.lookOn),je()},skip:()=>{_t.cur&&ei({t:"skip",seq:z.seq,k:_t.cur.i}),r.blur()},reload:()=>location.replace(location.pathname+"?u="+Date.now()+(Mi?"&r="+Mi:"")),cancel:()=>Ns(),nUp:()=>bi(1,0),nDn:()=>bi(-1,0),fUp:()=>bi(0,1),fDn:()=>bi(0,-1)}[a]?.()});for(let s of document.querySelectorAll("#modes button"))s.onclick=()=>{dn.play("select"),ei({t:"mode",mode:s.dataset.m})};et("#onesI").onchange=s=>ei({t:"ones",on:s.target.checked}),et("#askF").onsubmit=yx;for(let s of document.querySelectorAll("#cast button"))s.onclick=()=>{dn.play("select"),ei({t:"ch",ch:s.dataset.c})};for(let s of["sound","music","buzz"]){let r=et("#o-"+s);r.checked=Xi[s],r.onchange=()=>{Xi[s]=r.checked,De.set("opt",Xi),Cf()}}navigator.vibrate||(et("#o-buzz").closest("label").hidden=!0);let i=et("#cv"),t=null;i.addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,dx:_t.drag.x,dy:_t.drag.y,m:0,id:s.pointerId};try{i.setPointerCapture(s.pointerId)}catch{}}),i.addEventListener("pointermove",s=>{if(!t){if(s.pointerType==="mouse"&&Tn()&&_t.mode==="deck"){let o=_t.hit(s.clientX,s.clientY);o!==z.hov&&(z.hov=o,_t.hover(o)),i.style.cursor=o>=0?"pointer":""}return}if(s.pointerId!==t.id)return;let r=s.clientX-t.x,a=s.clientY-t.y;if(t.m=Math.max(t.m,Math.hypot(r,a)),t.m>9&&We==="game"){let o=_t.drag;o.on||(_t.grab(),t.dx=o.x,t.dy=o.y);let l=(c,u)=>Math.max(-u,Math.min(u,c));o.x=l(t.dx-r*.0042,1.4),o.y=l(t.dy-a*.003,.42)}});let e=s=>{if(!t||s.pointerId!==t.id)return;let r=t;if(t=null,_t.drag.on=!1,r.m<=9&&s.type==="pointerup"&&Tn()&&_t.mode==="deck"&&!z.v.mustCall){let a=_t.hit(s.clientX,s.clientY);a>=0&&(_t.pick(a),je())}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),document.addEventListener("touchmove",s=>{s.target.closest?.(".scroll")||s.preventDefault()},{passive:!1}),addEventListener("keydown",s=>{if(document.querySelector("dialog[open]")||We!=="game"||s.repeat&&!/^(Arrow|Key[AD])/.test(s.code))return;let r=s.code,a=_t.mode==="deck",o=z.v?.hand.length||0;if(r==="Space"&&!(Tn()&&a)){s.preventDefault(),et("#look").hidden||et("#look").click();return}Tn()&&(a?r==="KeyA"||r==="ArrowLeft"?(z.hov=(Math.max(z.hov,0)-1+o)%o,_t.hover(z.hov)):r==="KeyD"||r==="ArrowRight"?(z.hov=(z.hov+1)%o,_t.hover(z.hov)):r==="Space"?(s.preventDefault(),z.hov>=0&&!z.v.mustCall&&(_t.pick(z.hov),je())):r==="KeyE"&&vf():((r==="KeyW"||r==="ArrowUp")&&bi(1,0),(r==="KeyS"||r==="ArrowDown")&&bi(-1,0),(r==="KeyA"||r==="ArrowLeft")&&bi(0,-1),(r==="KeyD"||r==="ArrowRight")&&bi(0,1),r==="KeyE"&&yf()),r==="KeyQ"&&xf())});let n=()=>_t.resize(innerWidth,innerHeight);addEventListener("resize",n),addEventListener("orientationchange",()=>setTimeout(n,250));for(let s of document.querySelectorAll("dialog"))s.addEventListener("click",r=>{r.target===s&&ja()})}function Cf(){dn.mute(!Xi.sound),dn.music(Xi.music&&Xi.sound)}function Rf(i){for(let t of document.querySelectorAll(".howp"))t.hidden=t.dataset.m!==i;for(let t of document.querySelectorAll("#howT button"))t.setAttribute("aria-pressed",t.dataset.h===i),t.onclick=()=>Rf(t.dataset.h);et("#how").open||io("how")}function Mx(){for(let i of document.querySelectorAll("canvas[data-card]"))i.width=256,i.height=364,Ha(i.getContext("2d"),i.dataset.card);for(let i of document.querySelectorAll("[data-die]"))i.innerHTML=gr(+i.dataset.die);for(let i of document.querySelectorAll("[data-cyl]"))i.innerHTML=Bc(+i.dataset.cyl,84);et("#deckis").replaceChildren(xe("b","","Deck Contains"),...["K","Q","A","J"].map((i,t)=>{let e=xe("span","",`${t<3?6:2} x ${_i[i]}`);return e.style.color=i==="J"?"#8fe0b8":{K:"#ff7a62",Q:"#ff86da",A:"#ffcf5e"}[i],e.style.animationDelay=.25+t*.55+"s",e}))}async function bx(){let i=et("#bar"),t=(r,a)=>{console.error(r),et("#loadM").textContent=a,et("#retry").hidden=!1,i.parentElement.hidden=!0};et("#retry").onclick=()=>location.reload(),Mx();try{_t=new Xa(et("#cv"),Tf,dn)}catch(r){return t(r,"This browser could not start 3D graphics. Update it or try another one.")}Tr&&ni.get("dpr")&&(_t.dpr=+ni.get("dpr"),_t.fixed=1),Tr&&ni.get("lite")&&(_t.lite=+ni.get("lite")),et("#cv").addEventListener("webglcontextlost",r=>{r.preventDefault(),Si("load"),t(r,"The graphics stopped. Tap to come back to your seat.")});try{await _t.load(r=>{i.style.transform=`scaleX(${Math.min(1,r/43e5)})`})}catch(r){return t(r,"Some files did not arrive. Check the connection and try again.")}_x(),Cf(),_t.menu();for(let r of document.querySelectorAll("#cast button"))r.querySelector("img").src=_t.portrait(r.dataset.c);_t.setView("menu",0),requestAnimationFrame(r=>{fn.t=r,fn()});let e=De.get("host"),n=De.get("join"),s=r=>r&&Date.now()-r.at<15*6e4;if(s(e)&&(!Mi||Mi===e.code)){Uc({solo:e.solo,saved:e,name:De.get("name")});return}De.set("host",null),Si("menu"),Mi&&(s(n)&&n.code===Mi&&De.get("name")?wf(n.code,De.get("name")):eo("join"))}Tr&&(window.B={G:z,me:ee,act:ao,got:Oc,get H(){return we},get N(){return pn},get stage(){return _t},get screen(){return We},mine:Tn});bx();
