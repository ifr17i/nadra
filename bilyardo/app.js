{let n=r=>r&&r.nodeType===3?r.parentElement:r,t=r=>!!n(r)?.closest?.("input,textarea"),e=r=>!!n(r)?.closest?.("a,button,label,select,summary,[role=button],[onclick]"),i=document.createElement("style");i.textContent="*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}",document.head.append(i);for(let r of["selectstart","contextmenu","dragstart"])document.addEventListener(r,a=>{t(a.target)||a.preventDefault()},!0);document.addEventListener("selectionchange",()=>{let r=getSelection();r&&!r.isCollapsed&&!t(document.activeElement)&&!t(r.anchorNode)&&r.removeAllRanges()});let s=0;document.addEventListener("touchend",r=>{let a=r.timeStamp-s;s=r.timeStamp,a<400&&r.cancelable&&!t(r.target)&&!e(r.target)&&getComputedStyle(n(r.target)).cursor!=="pointer"&&r.preventDefault()},{passive:!1})}var k0=0,mf=1,V0=2;var zp=1,H0=2,Wi=3,ms=0,Bn=1,pn=2,fs=0,Ur=1,Ml=2,gf=3,xf=4,G0=5,Vs=100,W0=101,X0=102,q0=103,$0=104,Y0=200,Z0=201,J0=202,K0=203,Th=204,Eh=205,j0=206,Q0=207,tg=208,eg=209,ng=210,ig=211,sg=212,rg=213,ag=214,Ah=0,Rh=1,Ch=2,Or=3,Ih=4,Ph=5,Lh=6,Dh=7,Fp=0,og=1,lg=2,Ri=0,cg=1,hg=2,ug=3,dg=4,fg=5,pg=6,mg=7,vf="attached",gg="detached",Op=300,Br=301,kr=302,Ba=303,Uh=304,jl=306,In=1e3,Gs=1001,Nh=1002,$n=1003,xg=1004;var Oo=1005;var dn=1006,Hc=1007;var Xi=1008;var Yi=1009,Bp=1010,kp=1011,ka=1012,Ju=1013,Zi=1014,qn=1015,Qs=1016,Ku=1017,ju=1018,Vr=1020,Vp=35902,Hp=1021,Gp=1022,On=1023,Wp=1024,Xp=1025,Nr=1026,Hr=1027,Qu=1028,td=1029,qp=1030,ed=1031;var nd=1033,gl=33776,xl=33777,vl=33778,_l=33779,zh=35840,Fh=35841,Oh=35842,Bh=35843,kh=36196,Vh=37492,Hh=37496,Gh=37808,Wh=37809,Xh=37810,qh=37811,$h=37812,Yh=37813,Zh=37814,Jh=37815,Kh=37816,jh=37817,Qh=37818,tu=37819,eu=37820,nu=37821,yl=36492,iu=36494,su=36495,$p=36283,ru=36284,au=36285,ou=36286;var bl=2300,lu=2301,Gc=2302,_f=2400,yf=2401,Mf=2402;var vg=3200,_g=3201;var Yp=0,yg=1,pi="",an="srgb",Pi="srgb-linear",Ql="linear",Ne="srgb";var fr=7680;var bf=519,Mg=512,bg=513,Sg=514,Zp=515,wg=516,Tg=517,Eg=518,Ag=519,cu=35044;var Sf="300 es",qi=2e3,Sl=2001,gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,Ua=Math.PI/180,Va=180/Math.PI;function gi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function on(n,t,e){return Math.max(t,Math.min(e,n))}function id(n,t){return(n%t+t)%t}function Rg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Cg(n,t,e){return n!==t?(e-n)/(t-n):0}function Na(n,t,e){return(1-e)*n+e*t}function Ig(n,t,e,i){return Na(n,t,1-Math.exp(-e*i))}function Pg(n,t=1){return t-Math.abs(id(n,t*2)-t)}function Lg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Dg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ug(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ng(n,t){return n+Math.random()*(t-n)}function zg(n){return n*(.5-Math.random())}function Fg(n){n!==void 0&&(wf=n);let t=wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Og(n){return n*Ua}function Bg(n){return n*Va}function kg(n){return(n&n-1)===0&&n!==0}function Vg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jp={DEG2RAD:Ua,RAD2DEG:Va,generateUUID:gi,clamp:on,euclideanModulo:id,mapLinear:Rg,inverseLerp:Cg,lerp:Na,damp:Ig,pingpong:Pg,smoothstep:Lg,smootherstep:Dg,randInt:Ug,randFloat:Ng,randFloatSpread:zg,seededRandom:Fg,degToRad:Og,radToDeg:Bg,isPowerOfTwo:kg,ceilPowerOfTwo:Vg,floorPowerOfTwo:Hg,setQuaternionFromProperEuler:Gg,normalize:Le,denormalize:mi},yt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],b=s[1],w=s[4],S=s[7],N=s[2],C=s[5],D=s[8];return r[0]=a*x+o*b+l*N,r[3]=a*m+o*w+l*C,r[6]=a*p+o*S+l*D,r[1]=c*x+h*b+u*N,r[4]=c*m+h*w+u*C,r[7]=c*p+h*S+u*D,r[2]=f*x+d*b+g*N,r[5]=f*m+d*w+g*C,r[8]=f*p+d*S+g*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new de;function Kp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wg(){let n=wl("canvas");return n.style.display="block",n}var Tf={};function La(n){n in Tf||(Tf[n]=!0,console.warn(n))}function Xg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function qg(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $g(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ee={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(n.r=zr(n.r),n.g=zr(n.g),n.b=zr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===pi?Ql:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ef=[.64,.33,.3,.6,.15,.06],Af=[.2126,.7152,.0722],Rf=[.3127,.329],Cf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Pi]:{primaries:Ef,whitePoint:Rf,transfer:Ql,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:Af,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Ef,whitePoint:Rf,transfer:Ne,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:Af,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var pr,hu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pr===void 0&&(pr=wl("canvas")),pr.width=t.width,pr.height=t.height;let i=pr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yg=0,Tl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zg=0,fn=class n extends gs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Gs,s=Gs,r=dn,a=Xi,o=On,l=Yi,c=n.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=gi(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Op)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Gs:t.x=t.x<0?0:1;break;case Nh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Gs:t.y=t.y<0?0:1;break;case Nh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Op;fn.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(d+1)/2,N=(p+1)/2,C=(h+f)/4,D=(u+x)/4,F=(g+m)/4;return w>S&&w>N?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=C/i,r=D/i):S>N?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=F/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=D/r,s=F/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uu=class extends gs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Tl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends uu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},El=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var du=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let N=Math.sqrt(w),C=Math.atan2(N,p*b);m=Math.sin(m*C)/N,o=Math.sin(o*C)/N}let S=o*b;if(l=l*m+f*S,c=c*m+d*S,h=h*m+g*S,u=u*m+x*S,m===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new B,Pf=new Pn,Ci=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),ko.subVectors(this.max,Ma),mr.subVectors(t.a,Ma),gr.subVectors(t.b,Ma),xr.subVectors(t.c,Ma),as.subVectors(gr,mr),os.subVectors(xr,gr),Us.subVectors(mr,xr);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Us.z,Us.y,as.z,0,-as.x,os.z,0,-os.x,Us.z,0,-Us.x,-as.y,as.x,0,-os.y,os.x,0,-Us.y,Us.x,0];return!$c(e,mr,gr,xr,ko)||(e=[1,0,0,0,1,0,0,0,1],!$c(e,mr,gr,xr,ko))?!1:(Vo.crossVectors(as,os),e=[Vo.x,Vo.y,Vo.z],$c(e,mr,gr,xr,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bi=[new B,new B,new B,new B,new B,new B,new B,new B],hi=new B,Bo=new Ci,mr=new B,gr=new B,xr=new B,as=new B,os=new B,Us=new B,Ma=new B,ko=new B,Vo=new B,Ns=new B;function $c(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ns.fromArray(n,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),h=i.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jg=new Ci,ba=new B,Yc=new B,kn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Yc)),this.expandByPoint(ba.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ki=new B,Zc=new B,Ho=new B,ls=new B,Jc=new B,Go=new B,Kc=new B,Gr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zc.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=ls.dot(this.direction),l=-ls.dot(Ho),c=ls.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zc).addScaledVector(Ho,f),d}intersectSphere(t,e){ki.subVectors(t.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,i,s,r){Jc.subVectors(e,t),Go.subVectors(i,t),Kc.crossVectors(Jc,Go);let a=this.direction.dot(Kc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ls.subVectors(this.origin,t);let l=o*this.direction.dot(Go.crossVectors(ls,Go));if(l<0)return null;let c=o*this.direction.dot(Jc.cross(ls));if(c<0||l+c>a)return null;let h=-o*ls.dot(Kc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kg,t,jg)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),cs.crossVectors(i,Wn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),cs.crossVectors(i,Wn)),cs.normalize(),Wo.crossVectors(Wn,cs),s[0]=cs.x,s[4]=Wo.x,s[8]=Wn.x,s[1]=cs.y,s[5]=Wo.y,s[9]=Wn.y,s[2]=cs.z,s[6]=Wo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],w=i[7],S=i[11],N=i[15],C=s[0],D=s[4],F=s[8],E=s[12],M=s[1],P=s[5],$=s[9],V=s[13],Z=s[2],rt=s[6],j=s[10],ct=s[14],G=s[3],_t=s[7],Lt=s[11],Nt=s[15];return r[0]=a*C+o*M+l*Z+c*G,r[4]=a*D+o*P+l*rt+c*_t,r[8]=a*F+o*$+l*j+c*Lt,r[12]=a*E+o*V+l*ct+c*Nt,r[1]=h*C+u*M+f*Z+d*G,r[5]=h*D+u*P+f*rt+d*_t,r[9]=h*F+u*$+f*j+d*Lt,r[13]=h*E+u*V+f*ct+d*Nt,r[2]=g*C+x*M+m*Z+p*G,r[6]=g*D+x*P+m*rt+p*_t,r[10]=g*F+x*$+m*j+p*Lt,r[14]=g*E+x*V+m*ct+p*Nt,r[3]=b*C+w*M+S*Z+N*G,r[7]=b*D+w*P+S*rt+N*_t,r[11]=b*F+w*$+S*j+N*Lt,r[15]=b*E+w*V+S*ct+N*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,w=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,S=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,N=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,C=e*b+i*w+s*S+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=b*D,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*D,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*D,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*D,t[4]=w*D,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*D,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*D,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*D,t[8]=S*D,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*D,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*D,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*D,t[12]=N*D,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*D,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*D,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,b=l*c,w=l*h,S=l*u,N=i.x,C=i.y,D=i.z;return s[0]=(1-(x+p))*N,s[1]=(d+S)*N,s[2]=(g-w)*N,s[3]=0,s[4]=(d-S)*C,s[5]=(1-(f+p))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(g+w)*D,s[9]=(m-b)*D,s[10]=(1-(f+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),o=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);let c=1/r,h=1/a,u=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=qi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(o===qi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Sl)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,d=(i+s)*h,g,x;if(o===qi)g=(a+r)*u,x=-2*u;else if(o===Sl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vr=new B,ui=new ae,Kg=new B(0,0,0),jg=new B(1,1,1),cs=new B,Wo=new B,Wn=new B,Lf=new ae,Df=new Pn,Yn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Df.setFromEuler(this),this.setFromQuaternion(Df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qg=0,Uf=new B,_r=new Pn,Vi=new ae,Xo=new B,Sa=new B,tx=new B,ex=new Pn,Nf=new B(1,0,0),zf=new B(0,1,0),Ff=new B(0,0,1),Of={type:"added"},nx={type:"removed"},yr={type:"childadded",child:null},jc={type:"childremoved",child:null},Ln=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Yn,i=new Pn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new de}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xo.copy(t):Xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Sa,Xo,this.up):Vi.lookAt(Xo,Sa,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Vi),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nx),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,ex,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ln.DEFAULT_UP=new B(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new B,Hi=new B,Qc=new B,Gi=new B,Mr=new B,br=new B,Bf=new B,th=new B,eh=new B,nh=new B,ih=new _e,sh=new _e,rh=new _e,ds=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Hi.subVectors(i,e),Qc.subVectors(t,e);let a=di.dot(di),o=di.dot(Hi),l=di.dot(Qc),c=Hi.dot(Hi),h=Hi.dot(Qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,i),rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Hi.subVectors(t,e),di.cross(Hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),di.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,i),br.subVectors(r,i),th.subVectors(t,i);let l=Mr.dot(th),c=br.dot(th);if(l<=0&&c<=0)return e.copy(i);eh.subVectors(t,s);let h=Mr.dot(eh),u=br.dot(eh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Mr,a);nh.subVectors(t,r);let d=Mr.dot(nh),g=br.dot(nh);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(br,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Bf.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Bf,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(Mr,a).addScaledVector(br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},qo={h:0,s:0,l:0};function ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ie=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=id(t,1),e=on(e,0,1),i=on(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ah(a,r,t+1/3),this.g=ah(a,r,t),this.b=ah(a,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=jp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Ee.fromWorkingColorSpace(yn.copy(this),t),Math.round(on(yn.r*255,0,255))*65536+Math.round(on(yn.g*255,0,255))*256+Math.round(on(yn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=an){Ee.fromWorkingColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(qo);let i=Na(hs.h,qo.h,e),s=Na(hs.s,qo.s,e),r=Na(hs.l,qo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ie;ie.NAMES=jp;var ix=0,Ji=class extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=gi(),this.name="",this.blending=Ur,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=Eh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Th&&(i.blendSrc=this.blendSrc),this.blendDst!==Eh&&(i.blendDst=this.blendDst),this.blendEquation!==Vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dn=class extends Ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new B,$o=new yt,ze=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cu&&(t.usage=this.usage),t}};var Al=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Rl=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},sx=0,Qn=new ae,oh=new Ln,Sr=new B,Xn=new Ci,wa=new Ci,un=new B,Fe=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kp(t)?Rl:Al)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return oh.lookAt(t),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Xn.min,wa.min),Xn.expandByPoint(un),un.addVectors(Xn.max,wa.max),Xn.expandByPoint(un)):(Xn.expandByPoint(wa.min),Xn.expandByPoint(wa.max))}Xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(t,c),un.add(Sr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new B,l[F]=new B;let c=new B,h=new B,u=new B,f=new yt,d=new yt,g=new yt,x=new B,m=new B;function p(F,E,M){c.fromBufferAttribute(i,F),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[F].add(x),o[E].add(x),o[M].add(x),l[F].add(m),l[E].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,E=b.length;F<E;++F){let M=b[F],P=M.start,$=M.count;for(let V=P,Z=P+$;V<Z;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let w=new B,S=new B,N=new B,C=new B;function D(F){N.fromBufferAttribute(s,F),C.copy(N);let E=o[F];w.copy(E),w.sub(N.multiplyScalar(N.dot(E))).normalize(),S.crossVectors(C,E);let P=S.dot(l[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,P)}for(let F=0,E=b.length;F<E;++F){let M=b[F],P=M.start,$=M.count;for(let V=P,Z=P+$;V<Z;V+=3)D(t.getX(V+0)),D(t.getX(V+1)),D(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new ae,zs=new Gr,Yo=new kn,Vf=new B,Zo=new B,Jo=new B,Ko=new B,lh=new B,jo=new B,Hf=new B,Qo=new B,ce=class extends Ln{constructor(t=new Fe,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(lh.fromBufferAttribute(u,t),a?jo.addScaledVector(lh,h):jo.addScaledVector(lh.sub(e),h))}e.add(jo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(Yo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Yo,Vf)===null||zs.origin.distanceToSquared(Vf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),zs.copy(t.ray).applyMatrix4(kf),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,N=w;S<N;S+=3){let C=o.getX(S),D=o.getX(S+1),F=o.getX(S+2);s=tl(this,p,t,i,c,h,u,C,D,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=tl(this,a,t,i,c,h,u,b,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,N=w;S<N;S+=3){let C=S,D=S+1,F=S+2;s=tl(this,p,t,i,c,h,u,C,D,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,w=m+1,S=m+2;s=tl(this,a,t,i,c,h,u,b,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function rx(n,t,e,i,s,r,a,o){let l;if(t.side===Bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ms,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Qo);return c<e.near||c>e.far?null:{distance:c,point:Qo.clone(),object:n}}function tl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Zo),n.getVertexPosition(l,Jo),n.getVertexPosition(c,Ko);let h=rx(n,t,e,i,Zo,Jo,Ko,Hf);if(h){let u=new B;ds.getBarycoord(Hf,Zo,Jo,Ko,u),s&&(h.uv=ds.getInterpolatedAttribute(s,o,l,c,u,new yt)),r&&(h.uv1=ds.getInterpolatedAttribute(r,o,l,c,u,new yt)),a&&(h.normal=ds.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};ds.getNormal(Zo,Jo,Ko,f.normal),h.face=f,h.barycoord=u}return h}var xs=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(x,m,p,b,w,S,N,C,D,F,E){let M=S/D,P=N/F,$=S/2,V=N/2,Z=C/2,rt=D+1,j=F+1,ct=0,G=0,_t=new B;for(let Lt=0;Lt<j;Lt++){let Nt=Lt*P-V;for(let Zt=0;Zt<rt;Zt++){let Vt=Zt*M-$;_t[x]=Vt*b,_t[m]=Nt*w,_t[p]=Z,c.push(_t.x,_t.y,_t.z),_t[x]=0,_t[m]=0,_t[p]=C>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(Zt/D),u.push(1-Lt/F),ct+=1}}for(let Lt=0;Lt<F;Lt++)for(let Nt=0;Nt<D;Nt++){let Zt=f+Nt+rt*Lt,Vt=f+Nt+rt*(Lt+1),et=f+(Nt+1)+rt*(Lt+1),pt=f+(Nt+1)+rt*Lt;l.push(Zt,Vt,pt),l.push(Vt,et,pt),G+=6}o.addGroup(d,G,E),d+=G,f+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Cn(n){let t={};for(let e=0;e<n.length;e++){let i=Wr(n[e]);for(let s in i)t[s]=i[s]}return t}function ax(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var ox={clone:Wr,merge:Cn},lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lx,this.fragmentShader=cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=ax(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Cl=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new B,Gf=new yt,Wf=new yt,Mn=class extends Cl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Wf),e.subVectors(Wf,Gf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wr=-90,Tr=1,fu=class extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(wr,Tr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(wr,Tr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(wr,Tr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(wr,Tr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(wr,Tr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(wr,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Il=class extends fn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Br,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pu=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Il(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:fs});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===Xi&&(e.minFilter=dn),new fu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ch=new B,hx=new B,ux=new de,fi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ch.subVectors(i,e).cross(hx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ux.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new kn,el=new B,Ga=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],w=s[14],S=s[15];if(i[0].setComponents(l-r,f-c,m-d,S-p).normalize(),i[1].setComponents(l+r,f+c,m+d,S+p).normalize(),i[2].setComponents(l+a,f+h,m+g,S+b).normalize(),i[3].setComponents(l-a,f-h,m-g,S-b).normalize(),i[4].setComponents(l-o,f-u,m-x,S-w).normalize(),e===qi)i[5].setComponents(l+o,f+u,m+x,S+w).normalize();else if(e===Sl)i[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(el.x=s.normal.x>0?t.max.x:t.min.x,el.y=s.normal.y>0?t.max.y:t.min.y,el.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tm(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dx(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ii=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let w=0;w<c;w++){let S=w*u-r;g.push(S,-b,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let w=b+c*p,S=b+c*(p+1),N=b+1+c*(p+1),C=b+1+c*p;d.push(w,S,C),d.push(S,N,C)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tv=`#ifdef USE_GRADIENTMAP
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
}`,ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sv=`uniform bool receiveShadow;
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
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hv=`PhysicalMaterial material;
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
#endif`,uv=`struct PhysicalMaterial {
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
}`,dv=`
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,Sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ev=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rv=`#ifdef USE_MORPHTARGETS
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
#endif`,Cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$v=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kv=`float getShadowMask() {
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
}`,jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qv=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,T_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,I_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,U_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,B_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,V_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,G_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:fx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:xx,alphatest_pars_fragment:vx,aomap_fragment:_x,aomap_pars_fragment:yx,batching_pars_vertex:Mx,batching_vertex:bx,begin_vertex:Sx,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ex,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Px,color_fragment:Lx,color_pars_fragment:Dx,color_pars_vertex:Ux,color_vertex:Nx,common:zx,cube_uv_reflection_fragment:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:kx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Hx,colorspace_fragment:Gx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:$x,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:rv,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:Kx,fog_fragment:jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:tv,lightmap_pars_fragment:ev,lights_lambert_fragment:nv,lights_lambert_pars_fragment:iv,lights_pars_begin:sv,lights_toon_fragment:av,lights_toon_pars_fragment:ov,lights_phong_fragment:lv,lights_phong_pars_fragment:cv,lights_physical_fragment:hv,lights_physical_pars_fragment:uv,lights_fragment_begin:dv,lights_fragment_maps:fv,lights_fragment_end:pv,logdepthbuf_fragment:mv,logdepthbuf_pars_fragment:gv,logdepthbuf_pars_vertex:xv,logdepthbuf_vertex:vv,map_fragment:_v,map_pars_fragment:yv,map_particle_fragment:Mv,map_particle_pars_fragment:bv,metalnessmap_fragment:Sv,metalnessmap_pars_fragment:wv,morphinstance_vertex:Tv,morphcolor_vertex:Ev,morphnormal_vertex:Av,morphtarget_pars_vertex:Rv,morphtarget_vertex:Cv,normal_fragment_begin:Iv,normal_fragment_maps:Pv,normal_pars_fragment:Lv,normal_pars_vertex:Dv,normal_vertex:Uv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:Fv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:Bv,opaque_fragment:kv,packing:Vv,premultiplied_alpha_fragment:Hv,project_vertex:Gv,dithering_fragment:Wv,dithering_pars_fragment:Xv,roughnessmap_fragment:qv,roughnessmap_pars_fragment:$v,shadowmap_pars_fragment:Yv,shadowmap_pars_vertex:Zv,shadowmap_vertex:Jv,shadowmask_pars_fragment:Kv,skinbase_vertex:jv,skinning_pars_vertex:Qv,skinning_vertex:t_,skinnormal_vertex:e_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:a_,transmission_pars_fragment:o_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:u_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:x_,depth_vert:v_,depth_frag:__,distanceRGBA_vert:y_,distanceRGBA_frag:M_,equirect_vert:b_,equirect_frag:S_,linedashed_vert:w_,linedashed_frag:T_,meshbasic_vert:E_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:I_,meshmatcap_frag:P_,meshnormal_vert:L_,meshnormal_frag:D_,meshphong_vert:U_,meshphong_frag:N_,meshphysical_vert:z_,meshphysical_frag:F_,meshtoon_vert:O_,meshtoon_frag:B_,points_vert:k_,points_frag:V_,shadow_vert:H_,shadow_frag:G_,sprite_vert:W_,sprite_frag:X_},Ft={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ai={basic:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Cn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Cn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Cn([Ft.points,Ft.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Cn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Cn([Ft.common,Ft.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Cn([Ft.sprite,Ft.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Cn([Ft.common,Ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Cn([Ft.lights,Ft.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ai.physical={uniforms:Cn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var nl={r:0,b:0,g:0},Os=new Yn,q_=new ae;function $_(n,t,e,i,s,r,a){let o=new ie(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?e:t).get(w)),w}function x(b){let w=!1,S=g(b);S===null?p(o,l):S&&S.isColor&&(p(S,1),w=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,w){let S=g(w);S&&(S.isCubeTexture||S.mapping===jl)?(h===void 0&&(h=new ce(new xs(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Wr(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(w.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(Os)),h.material.toneMapped=Ee.getTransfer(S.colorSpace)!==Ne,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ce(new Ii(2,2),new Zn({name:"BackgroundMaterial",uniforms:Wr(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(S.colorSpace)!==Ne,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,w){b.getRGB(nl,Qp(n)),i.buffers.color.setClear(nl.r,nl.g,nl.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:x,addToRenderList:m}}function Y_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(M,P,$,V,Z){let rt=!1,j=u(V,$,P);r!==j&&(r=j,c(r.object)),rt=d(M,V,$,Z),rt&&g(M,V,$,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,S(M,P,$,V),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,$){let V=$.wireframe===!0,Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let rt=Z[P.id];rt===void 0&&(rt={},Z[P.id]=rt);let j=rt[V];return j===void 0&&(j=f(l()),rt[V]=j),j}function f(M){let P=[],$=[],V=[];for(let Z=0;Z<e;Z++)P[Z]=0,$[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:$,attributeDivisors:V,object:M,attributes:{},index:null}}function d(M,P,$,V){let Z=r.attributes,rt=P.attributes,j=0,ct=$.getAttributes();for(let G in ct)if(ct[G].location>=0){let Lt=Z[G],Nt=rt[G];if(Nt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Nt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Nt=M.instanceColor)),Lt===void 0||Lt.attribute!==Nt||Nt&&Lt.data!==Nt.data)return!0;j++}return r.attributesNum!==j||r.index!==V}function g(M,P,$,V){let Z={},rt=P.attributes,j=0,ct=$.getAttributes();for(let G in ct)if(ct[G].location>=0){let Lt=rt[G];Lt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Lt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Lt=M.instanceColor));let Nt={};Nt.attribute=Lt,Lt&&Lt.data&&(Nt.data=Lt.data),Z[G]=Nt,j++}r.attributes=Z,r.attributesNum=j,r.index=V}function x(){let M=r.newAttributes;for(let P=0,$=M.length;P<$;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let $=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;$[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),Z[M]!==P&&(n.vertexAttribDivisor(M,P),Z[M]=P)}function b(){let M=r.newAttributes,P=r.enabledAttributes;for(let $=0,V=P.length;$<V;$++)P[$]!==M[$]&&(n.disableVertexAttribArray($),P[$]=0)}function w(M,P,$,V,Z,rt,j){j===!0?n.vertexAttribIPointer(M,P,$,Z,rt):n.vertexAttribPointer(M,P,$,V,Z,rt)}function S(M,P,$,V){x();let Z=V.attributes,rt=$.getAttributes(),j=P.defaultAttributeValues;for(let ct in rt){let G=rt[ct];if(G.location>=0){let _t=Z[ct];if(_t===void 0&&(ct==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),ct==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),_t!==void 0){let Lt=_t.normalized,Nt=_t.itemSize,Zt=t.get(_t);if(Zt===void 0)continue;let Vt=Zt.buffer,et=Zt.type,pt=Zt.bytesPerElement,At=et===n.INT||et===n.UNSIGNED_INT||_t.gpuType===Ju;if(_t.isInterleavedBufferAttribute){let wt=_t.data,Gt=wt.stride,te=_t.offset;if(wt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<G.locationSize;Wt++)p(G.location+Wt,wt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Wt=0;Wt<G.locationSize;Wt++)m(G.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let Wt=0;Wt<G.locationSize;Wt++)w(G.location+Wt,Nt/G.locationSize,et,Lt,Gt*pt,(te+Nt/G.locationSize*Wt)*pt,At)}else{if(_t.isInstancedBufferAttribute){for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt,_t.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let wt=0;wt<G.locationSize;wt++)m(G.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let wt=0;wt<G.locationSize;wt++)w(G.location+wt,Nt/G.locationSize,et,Lt,Nt*pt,Nt/G.locationSize*wt*pt,At)}}else if(j!==void 0){let Lt=j[ct];if(Lt!==void 0)switch(Lt.length){case 2:n.vertexAttrib2fv(G.location,Lt);break;case 3:n.vertexAttrib3fv(G.location,Lt);break;case 4:n.vertexAttrib4fv(G.location,Lt);break;default:n.vertexAttrib1fv(G.location,Lt)}}}}b()}function N(){F();for(let M in i){let P=i[M];for(let $ in P){let V=P[$];for(let Z in V)h(V[Z].object),delete V[Z];delete P[$]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let $ in P){let V=P[$];for(let Z in V)h(V[Z].object),delete V[Z];delete P[$]}delete i[M.id]}function D(M){for(let P in i){let $=i[P];if($[M.id]===void 0)continue;let V=$[M.id];for(let Z in V)h(V[Z].object),delete V[Z];delete $[M.id]}}function F(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:E,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Z_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function J_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==On&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let F=D===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Yi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==qn&&!F)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:N,maxSamples:C}}function K_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new fi,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,w=b*4,S=p.clippingState||null;l.value=S,S=h(g,f,w,d);for(let N=0;N!==w;++N)S[N]=e[N];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,S=d;w!==x;++w,S+=4)a.copy(u[w]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function j_(n){let t=new WeakMap;function e(a,o){return o===Ba?a.mapping=Br:o===Uh&&(a.mapping=kr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ba||o===Uh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pu(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Wa=class extends Cl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lr=4,Xf=[.125,.215,.35,.446,.526,.582],Hs=20,hh=new Wa,qf=new ie,uh=null,dh=0,fh=0,ph=!1,ks=(1+Math.sqrt(5))/2,Er=1/ks,$f=[new B(-ks,Er,0),new B(ks,Er,0),new B(-Er,0,ks),new B(Er,0,ks),new B(0,ks,-Er),new B(0,ks,Er),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Xr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uh,dh,fh),this._renderer.xr.enabled=ph,t.scissorTest=!1,il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Qs,format:On,colorSpace:Pi,depthBuffer:!1},s=Yf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q_(r)),this._blurMaterial=ty(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,hh)}_sceneToCubeUV(t,e,i,s){let o=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(qf),h.toneMapping=Ri,h.autoClear=!1;let d=new Dn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new ce(new xs,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(qf),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;il(s,b*w,p>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Br||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;il(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,hh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$f[(s-r-1)%$f.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Hs;m>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],b=0;for(let D=0;D<Hs;++D){let F=D/x,E=Math.exp(-F*F/2);p.push(E),D===0?b+=E:D<m&&(b+=2*E)}for(let D=0;D<p.length;D++)p[D]=p[D]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-i;let S=this._sizeLods[s],N=3*S*(s>w-Lr?s-w+Lr:0),C=4*(this._cubeSize-S);il(e,N,C,3*S,2*S),l.setRenderTarget(e),l.render(u,hh)}};function Q_(n){let t=[],e=[],i=[],s=n,r=n-Lr+1+Xf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Lr?l=Xf[a-n+Lr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),w=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let C=0;C<d;C++){let D=C%3*2/3-1,F=C>2?0:-1,E=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];b.set(E,x*g*C),w.set(f,m*g*C);let M=[C,C,C,C,C,C];S.set(M,p*g*C)}let N=new Fe;N.setAttribute("position",new ze(b,x)),N.setAttribute("uv",new ze(w,m)),N.setAttribute("faceIndex",new ze(S,p)),t.push(N),s>Lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yf(n,t,e){let i=new xi(n,t,e);return i.texture.mapping=jl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function il(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ty(n,t,e){let i=new Float32Array(Hs),s=new B(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sd(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Zf(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Jf(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function sd(){return`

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
	`}function ey(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ba||l===Uh,h=l===Br||l===kr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Xr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Xr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ny(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&La("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function iy(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let w=0,S=b.length;w<S;w+=3){let N=b[w+0],C=b[w+1],D=b[w+2];f.push(N,C,C,D,D,N)}}else if(g!==void 0){let b=g.array;x=g.version;for(let w=0,S=b.length/3-1;w<S;w+=3){let N=w+0,C=w+1,D=w+2;f.push(N,C,C,D,D,N)}}else return;let m=new(Kp(f)?Rl:Al)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function sy(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ry(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ay(n,t,e){let i=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let E=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let S=o.attributes.position.count*w,N=1;S>t.maxTextureSize&&(N=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let C=new Float32Array(S*N*4*u),D=new El(C,S,N,u);D.type=qn,D.needsUpdate=!0;let F=w*4;for(let M=0;M<u;M++){let P=m[M],$=p[M],V=b[M],Z=S*N*4*M;for(let rt=0;rt<P.count;rt++){let j=rt*F;d===!0&&(s.fromBufferAttribute(P,rt),C[Z+j+0]=s.x,C[Z+j+1]=s.y,C[Z+j+2]=s.z,C[Z+j+3]=0),g===!0&&(s.fromBufferAttribute($,rt),C[Z+j+4]=s.x,C[Z+j+5]=s.y,C[Z+j+6]=s.z,C[Z+j+7]=0),x===!0&&(s.fromBufferAttribute(V,rt),C[Z+j+8]=s.x,C[Z+j+9]=s.y,C[Z+j+10]=s.z,C[Z+j+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new yt(S,N)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function oy(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var qr=class extends fn{constructor(t,e,i,s,r,a,o,l,c,h=Nr){if(h!==Nr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Nr&&(i=Zi),i===void 0&&h===Hr&&(i=Vr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},em=new fn,Kf=new qr(1,1),nm=new El,im=new du,sm=new Il,jf=[],Qf=[],tp=new Float32Array(16),ep=new Float32Array(9),np=new Float32Array(4);function Zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tc(n,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ly(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function dy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),cn(e,i)}}function fy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),cn(e,i)}}function py(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;tp.set(i),n.uniformMatrix4fv(this.addr,!1,tp),cn(e,i)}}function my(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function _y(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function Sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kf.compareFunction=Zp,r=Kf):r=em,e.setTexture2D(t||r,s)}function wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||im,s)}function Ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||sm,s)}function Ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nm,s)}function Ay(n){switch(n){case 5126:return ly;case 35664:return cy;case 35665:return hy;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return _y;case 36294:return yy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ry(n,t){n.uniform1fv(this.addr,t)}function Cy(n,t){let e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function Iy(n,t){let e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function Py(n,t){let e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ly(n,t){let e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Dy(n,t){let e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Uy(n,t){let e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ny(n,t){n.uniform1iv(this.addr,t)}function zy(n,t){n.uniform2iv(this.addr,t)}function Fy(n,t){n.uniform3iv(this.addr,t)}function Oy(n,t){n.uniform4iv(this.addr,t)}function By(n,t){n.uniform1uiv(this.addr,t)}function ky(n,t){n.uniform2uiv(this.addr,t)}function Vy(n,t){n.uniform3uiv(this.addr,t)}function Hy(n,t){n.uniform4uiv(this.addr,t)}function Gy(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||em,r[a])}function Wy(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||im,r[a])}function Xy(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sm,r[a])}function qy(n,t,e){let i=this.cache,s=t.length,r=tc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nm,r[a])}function $y(n){switch(n){case 5126:return Ry;case 35664:return Cy;case 35665:return Iy;case 35666:return Py;case 35674:return Ly;case 35675:return Dy;case 35676:return Uy;case 5124:case 35670:return Ny;case 35667:case 35671:return zy;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return ky;case 36295:return Vy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ay(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$y(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},mh=/(\w+)(\])?(\[|\.)?/g;function ip(n,t){n.seq.push(t),n.map[t.id]=t}function Yy(n,t,e){let i=n.name,s=i.length;for(mh.lastIndex=0;;){let r=mh.exec(i),a=mh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ip(e,c===void 0?new mu(o,n,t):new gu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new xu(o),ip(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Yy(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function sp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Zy=37297,Jy=0;function Ky(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rp=new de;function jy(n){Ee._getMatrix(rp,Ee.workingColorSpace,n);let t=`mat3( ${rp.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Ql:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ap(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ky(n.getShaderSource(t),a)}else return s}function Qy(n,t){let e=jy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tM(n,t){let e;switch(t){case cg:e="Linear";break;case hg:e="Reinhard";break;case ug:e="Cineon";break;case dg:e="ACESFilmic";break;case pg:e="AgX";break;case mg:e="Neutral";break;case fg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sl=new B;function eM(){Ee.getLuminanceCoefficients(sl);let n=sl.x.toFixed(4),t=sl.y.toFixed(4),e=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function iM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Da(n){return n!==""}function op(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(rM,oM)}var aM=new Map;function oM(n,t){let e=he[t];if(e===void 0){let i=aM.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vu(e)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(n){return n.replace(lM,cM)}function cM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function hM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===H0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function uM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case kr:t="ENVMAP_TYPE_CUBE";break;case jl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===kr&&(t="ENVMAP_MODE_REFRACTION"),t}function fM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fp:t="ENVMAP_BLENDING_MULTIPLY";break;case og:t="ENVMAP_BLENDING_MIX";break;case lg:t="ENVMAP_BLENDING_ADD";break}return t}function pM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function mM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hM(e),c=uM(e),h=dM(e),u=fM(e),f=pM(e),d=nM(e),g=iM(r),x=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(m=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?he.tonemapping_pars_fragment:"",e.toneMapping!==Ri?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=vu(a),a=op(a,e),a=lp(a,e),o=vu(o),o=op(o,e),o=lp(o,e),a=cp(a),o=cp(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=b+m+a,S=b+p+o,N=sp(s,s.VERTEX_SHADER,w),C=sp(s,s.FRAGMENT_SHADER,S);s.attachShader(x,N),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(P){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(N).trim(),Z=s.getShaderInfoLog(C).trim(),rt=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(rt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,N,C);else{let ct=ap(s,N,"vertex"),G=ap(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+ct+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(V===""||Z==="")&&(j=!1);j&&(P.diagnostics={runnable:rt,programLog:$,vertexShader:{log:V,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(N),s.deleteShader(C),F=new Fr(s,x),E=sM(s,x)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Zy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=C,this}var gM=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yu(t),e.set(t,i)),i}},yu=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function xM(n,t,e,i,s,r,a){let o=new Ha,l=new _u,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,P,$,V){let Z=$.fog,rt=V.geometry,j=E.isMeshStandardMaterial?$.environment:null,ct=(E.isMeshStandardMaterial?e:t).get(E.envMap||j),G=ct&&ct.mapping===jl?ct.image.height:null,_t=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Lt=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Nt=Lt!==void 0?Lt.length:0,Zt=0;rt.morphAttributes.position!==void 0&&(Zt=1),rt.morphAttributes.normal!==void 0&&(Zt=2),rt.morphAttributes.color!==void 0&&(Zt=3);let Vt,et,pt,At;if(_t){let oe=Ai[_t];Vt=oe.vertexShader,et=oe.fragmentShader}else Vt=E.vertexShader,et=E.fragmentShader,l.update(E),pt=l.getVertexShaderID(E),At=l.getFragmentShaderID(E);let wt=n.getRenderTarget(),Gt=n.state.buffers.depth.getReversed(),te=V.isInstancedMesh===!0,Wt=V.isBatchedMesh===!0,se=!!E.map,lt=!!E.matcap,vt=!!ct,I=!!E.aoMap,kt=!!E.lightMap,xt=!!E.bumpMap,Dt=!!E.normalMap,Rt=!!E.displacementMap,Et=!!E.emissiveMap,Pt=!!E.metalnessMap,y=!!E.roughnessMap,_=E.anisotropy>0,v=E.clearcoat>0,T=E.dispersion>0,L=E.iridescence>0,U=E.sheen>0,H=E.transmission>0,W=_&&!!E.anisotropyMap,R=v&&!!E.clearcoatMap,at=v&&!!E.clearcoatNormalMap,Y=v&&!!E.clearcoatRoughnessMap,J=L&&!!E.iridescenceMap,st=L&&!!E.iridescenceThicknessMap,ot=U&&!!E.sheenColorMap,k=U&&!!E.sheenRoughnessMap,gt=!!E.specularMap,mt=!!E.specularColorMap,Ut=!!E.specularIntensityMap,O=H&&!!E.transmissionMap,bt=H&&!!E.thicknessMap,Q=!!E.gradientMap,tt=!!E.alphaMap,St=E.alphaTest>0,dt=!!E.alphaHash,qt=!!E.extensions,me=Ri;E.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(me=n.toneMapping);let Ue={shaderID:_t,shaderType:E.type,shaderName:E.name,vertexShader:Vt,fragmentShader:et,defines:E.defines,customVertexShaderID:pt,customFragmentShaderID:At,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&V._colorsTexture!==null,instancing:te,instancingColor:te&&V.instanceColor!==null,instancingMorph:te&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Pi,alphaToCoverage:!!E.alphaToCoverage,map:se,matcap:lt,envMap:vt,envMapMode:vt&&ct.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:kt,bumpMap:xt,normalMap:Dt,displacementMap:f&&Rt,emissiveMap:Et,normalMapObjectSpace:Dt&&E.normalMapType===yg,normalMapTangentSpace:Dt&&E.normalMapType===Yp,metalnessMap:Pt,roughnessMap:y,anisotropy:_,anisotropyMap:W,clearcoat:v,clearcoatMap:R,clearcoatNormalMap:at,clearcoatRoughnessMap:Y,dispersion:T,iridescence:L,iridescenceMap:J,iridescenceThicknessMap:st,sheen:U,sheenColorMap:ot,sheenRoughnessMap:k,specularMap:gt,specularColorMap:mt,specularIntensityMap:Ut,transmission:H,transmissionMap:O,thicknessMap:bt,gradientMap:Q,opaque:E.transparent===!1&&E.blending===Ur&&E.alphaToCoverage===!1,alphaMap:tt,alphaTest:St,alphaHash:dt,combine:E.combine,mapUv:se&&x(E.map.channel),aoMapUv:I&&x(E.aoMap.channel),lightMapUv:kt&&x(E.lightMap.channel),bumpMapUv:xt&&x(E.bumpMap.channel),normalMapUv:Dt&&x(E.normalMap.channel),displacementMapUv:Rt&&x(E.displacementMap.channel),emissiveMapUv:Et&&x(E.emissiveMap.channel),metalnessMapUv:Pt&&x(E.metalnessMap.channel),roughnessMapUv:y&&x(E.roughnessMap.channel),anisotropyMapUv:W&&x(E.anisotropyMap.channel),clearcoatMapUv:R&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:k&&x(E.sheenRoughnessMap.channel),specularMapUv:gt&&x(E.specularMap.channel),specularColorMapUv:mt&&x(E.specularColorMap.channel),specularIntensityMapUv:Ut&&x(E.specularIntensityMap.channel),transmissionMapUv:O&&x(E.transmissionMap.channel),thicknessMapUv:bt&&x(E.thicknessMap.channel),alphaMapUv:tt&&x(E.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Dt||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!rt.attributes.uv&&(se||tt),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Gt,skinning:V.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:se&&E.map.isVideoTexture===!0&&Ee.getTransfer(E.map.colorSpace)===Ne,decodeVideoTextureEmissive:Et&&E.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(E.emissiveMap.colorSpace)===Ne,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===pn,flipSided:E.side===Bn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&E.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(b(M,E),w(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function b(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function w(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){let M=g[E.type],P;if(M){let $=Ai[M];P=ox.clone($.uniforms)}else P=E.uniforms;return P}function N(E,M){let P;for(let $=0,V=h.length;$<V;$++){let Z=h[$];if(Z.cacheKey===M){P=Z,++P.usedTimes;break}}return P===void 0&&(P=new mM(n,M,E,r),h.push(P)),P}function C(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function D(E){l.remove(E)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:N,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:F}}function vM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function _M(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function up(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||_M),i.length>1&&i.sort(f||up),s.length>1&&s.sort(f||up)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function yM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new dp,n.set(i,[a])):s>=r.length?(a=new dp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function MM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ie};break;case"SpotLight":e={position:new B,direction:new B,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function bM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var SM=0;function wM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function TM(n){let t=new MM,e=bM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new ae,a=new ae;function o(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,w=0,S=0,N=0,C=0,D=0;c.sort(wM);for(let E=0,M=c.length;E<M;E++){let P=c[E],$=P.color,V=P.intensity,Z=P.distance,rt=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=$.r*V,u+=$.g*V,f+=$.b*V;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],V);D++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ct=P.shadow,G=e.get(P);G.shadowIntensity=ct.intensity,G.shadowBias=ct.bias,G.shadowNormalBias=ct.normalBias,G.shadowRadius=ct.radius,G.shadowMapSize=ct.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=rt,i.directionalShadowMatrix[d]=P.shadow.matrix,b++}i.directional[d]=j,d++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy($).multiplyScalar(V),j.distance=Z,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[x]=j;let ct=P.shadow;if(P.map&&(i.spotLightMap[N]=P.map,N++,ct.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=ct.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=ct.intensity,G.shadowBias=ct.bias,G.shadowNormalBias=ct.normalBias,G.shadowRadius=ct.radius,G.shadowMapSize=ct.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=rt,S++}x++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy($).multiplyScalar(V),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=j,m++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let ct=P.shadow,G=e.get(P);G.shadowIntensity=ct.intensity,G.shadowBias=ct.bias,G.shadowNormalBias=ct.normalBias,G.shadowRadius=ct.radius,G.shadowMapSize=ct.mapSize,G.shadowCameraNear=ct.camera.near,G.shadowCameraFar=ct.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=rt,i.pointShadowMatrix[g]=P.shadow.matrix,w++}i.point[g]=j,g++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(V),j.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[p]=j,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let F=i.hash;(F.directionalLength!==d||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==b||F.numPointShadows!==w||F.numSpotShadows!==S||F.numSpotMaps!==N||F.numLightProbes!==D)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+N-C,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,F.directionalLength=d,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=b,F.numPointShadows=w,F.numSpotShadows=S,F.numSpotMaps=N,F.numLightProbes=D,i.version=SM++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let w=c[p];if(w.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(w.isSpotLight){let S=i.spot[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function fp(n){let t=new TM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function EM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fp(n),t.set(s,[o])):r>=a.length?(o=new fp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Mu=class extends Ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bu=class extends Ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`;function CM(n,t,e){let i=new Ga,s=new yt,r=new yt,a=new _e,o=new Mu({depthPacking:_g}),l=new bu,c={},h=e.maxTextureSize,u={[ms]:Bn,[Bn]:ms,[pn]:pn},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zp;let p=this.type;this.render=function(C,D,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let E=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),$=n.state;$.setBlending(fs),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let V=p!==Wi&&this.type===Wi,Z=p===Wi&&this.type!==Wi;for(let rt=0,j=C.length;rt<j;rt++){let ct=C[rt],G=ct.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let _t=G.getFrameExtents();if(s.multiply(_t),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_t.x),s.x=r.x*_t.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_t.y),s.y=r.y*_t.y,G.mapSize.y=r.y)),G.map===null||V===!0||Z===!0){let Nt=this.type!==Wi?{minFilter:$n,magFilter:$n}:{};G.map!==null&&G.map.dispose(),G.map=new xi(s.x,s.y,Nt),G.map.texture.name=ct.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let Lt=G.getViewportCount();for(let Nt=0;Nt<Lt;Nt++){let Zt=G.getViewport(Nt);a.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),$.viewport(a),G.updateMatrices(ct,Nt),i=G.getFrustum(),S(D,F,G.camera,ct,this.type)}G.isPointLightShadow!==!0&&this.type===Wi&&b(G,F),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,M,P)};function b(C,D){let F=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new xi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(D,null,F,f,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(D,null,F,d,x,null)}function w(C,D,F,E){let M=null,P=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=F.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let $=M.uuid,V=D.uuid,Z=c[$];Z===void 0&&(Z={},c[$]=Z);let rt=Z[V];rt===void 0&&(rt=M.clone(),Z[V]=rt,D.addEventListener("dispose",N)),M=rt}if(M.visible=D.visible,M.wireframe=D.wireframe,E===Wi?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:u[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let $=n.properties.get(M);$.light=F}return M}function S(C,D,F,E,M){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Wi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let V=t.update(C),Z=C.material;if(Array.isArray(Z)){let rt=V.groups;for(let j=0,ct=rt.length;j<ct;j++){let G=rt[j],_t=Z[G.materialIndex];if(_t&&_t.visible){let Lt=w(C,_t,E,M);C.onBeforeShadow(n,C,D,F,V,Lt,G),n.renderBufferDirect(F,null,V,Lt,C,G),C.onAfterShadow(n,C,D,F,V,Lt,G)}}}else if(Z.visible){let rt=w(C,Z,E,M);C.onBeforeShadow(n,C,D,F,V,rt,null),n.renderBufferDirect(F,null,V,rt,C,null),C.onAfterShadow(n,C,D,F,V,rt,null)}}let $=C.children;for(let V=0,Z=$.length;V<Z;V++)S($[V],D,F,E,M)}function N(C){C.target.removeEventListener("dispose",N);for(let F in c){let E=c[F],M=C.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var IM={[Ah]:Rh,[Ch]:Lh,[Ih]:Dh,[Or]:Ph,[Rh]:Ah,[Lh]:Ch,[Dh]:Ih,[Ph]:Or};function PM(n,t){function e(){let O=!1,bt=new _e,Q=null,tt=new _e(0,0,0,0);return{setMask:function(St){Q!==St&&!O&&(n.colorMask(St,St,St,St),Q=St)},setLocked:function(St){O=St},setClear:function(St,dt,qt,me,Ue){Ue===!0&&(St*=me,dt*=me,qt*=me),bt.set(St,dt,qt,me),tt.equals(bt)===!1&&(n.clearColor(St,dt,qt,me),tt.copy(bt))},reset:function(){O=!1,Q=null,tt.set(-1,0,0,0)}}}function i(){let O=!1,bt=!1,Q=null,tt=null,St=null;return{setReversed:function(dt){if(bt!==dt){let qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let me=St;St=null,this.setClear(me)}bt=dt},getReversed:function(){return bt},setTest:function(dt){dt?wt(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(dt){Q!==dt&&!O&&(n.depthMask(dt),Q=dt)},setFunc:function(dt){if(bt&&(dt=IM[dt]),tt!==dt){switch(dt){case Ah:n.depthFunc(n.NEVER);break;case Rh:n.depthFunc(n.ALWAYS);break;case Ch:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case Ih:n.depthFunc(n.EQUAL);break;case Ph:n.depthFunc(n.GEQUAL);break;case Lh:n.depthFunc(n.GREATER);break;case Dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=dt}},setLocked:function(dt){O=dt},setClear:function(dt){St!==dt&&(bt&&(dt=1-dt),n.clearDepth(dt),St=dt)},reset:function(){O=!1,Q=null,tt=null,St=null,bt=!1}}}function s(){let O=!1,bt=null,Q=null,tt=null,St=null,dt=null,qt=null,me=null,Ue=null;return{setTest:function(oe){O||(oe?wt(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(oe){bt!==oe&&!O&&(n.stencilMask(oe),bt=oe)},setFunc:function(oe,Ke,Pe){(Q!==oe||tt!==Ke||St!==Pe)&&(n.stencilFunc(oe,Ke,Pe),Q=oe,tt=Ke,St=Pe)},setOp:function(oe,Ke,Pe){(dt!==oe||qt!==Ke||me!==Pe)&&(n.stencilOp(oe,Ke,Pe),dt=oe,qt=Ke,me=Pe)},setLocked:function(oe){O=oe},setClear:function(oe){Ue!==oe&&(n.clearStencil(oe),Ue=oe)},reset:function(){O=!1,bt=null,Q=null,tt=null,St=null,dt=null,qt=null,me=null,Ue=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,w=null,S=null,N=null,C=null,D=new ie(0,0,0),F=0,E=!1,M=null,P=null,$=null,V=null,Z=null,rt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ct=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(G)[1]),j=ct>=1):G.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),j=ct>=2);let _t=null,Lt={},Nt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),Vt=new _e().fromArray(Nt),et=new _e().fromArray(Zt);function pt(O,bt,Q,tt){let St=new Uint8Array(4),dt=n.createTexture();n.bindTexture(O,dt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<Q;qt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(bt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return dt}let At={};At[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(n.DEPTH_TEST),a.setFunc(Or),xt(!1),Dt(mf),wt(n.CULL_FACE),I(fs);function wt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Gt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function te(O,bt){return u[O]!==bt?(n.bindFramebuffer(O,bt),u[O]=bt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=bt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function Wt(O,bt){let Q=d,tt=!1;if(O){Q=f.get(bt),Q===void 0&&(Q=[],f.set(bt,Q));let St=O.textures;if(Q.length!==St.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,qt=St.length;dt<qt;dt++)Q[dt]=n.COLOR_ATTACHMENT0+dt;Q.length=St.length,tt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Q)}function se(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let lt={[Vs]:n.FUNC_ADD,[W0]:n.FUNC_SUBTRACT,[X0]:n.FUNC_REVERSE_SUBTRACT};lt[q0]=n.MIN,lt[$0]=n.MAX;let vt={[Y0]:n.ZERO,[Z0]:n.ONE,[J0]:n.SRC_COLOR,[Th]:n.SRC_ALPHA,[ng]:n.SRC_ALPHA_SATURATE,[tg]:n.DST_COLOR,[j0]:n.DST_ALPHA,[K0]:n.ONE_MINUS_SRC_COLOR,[Eh]:n.ONE_MINUS_SRC_ALPHA,[eg]:n.ONE_MINUS_DST_COLOR,[Q0]:n.ONE_MINUS_DST_ALPHA,[ig]:n.CONSTANT_COLOR,[sg]:n.ONE_MINUS_CONSTANT_COLOR,[rg]:n.CONSTANT_ALPHA,[ag]:n.ONE_MINUS_CONSTANT_ALPHA};function I(O,bt,Q,tt,St,dt,qt,me,Ue,oe){if(O===fs){x===!0&&(Gt(n.BLEND),x=!1);return}if(x===!1&&(wt(n.BLEND),x=!0),O!==G0){if(O!==m||oe!==E){if((p!==Vs||S!==Vs)&&(n.blendEquation(n.FUNC_ADD),p=Vs,S=Vs),oe)switch(O){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFunc(n.ONE,n.ONE);break;case gf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,w=null,N=null,C=null,D.set(0,0,0),F=0,m=O,E=oe}return}St=St||bt,dt=dt||Q,qt=qt||tt,(bt!==p||St!==S)&&(n.blendEquationSeparate(lt[bt],lt[St]),p=bt,S=St),(Q!==b||tt!==w||dt!==N||qt!==C)&&(n.blendFuncSeparate(vt[Q],vt[tt],vt[dt],vt[qt]),b=Q,w=tt,N=dt,C=qt),(me.equals(D)===!1||Ue!==F)&&(n.blendColor(me.r,me.g,me.b,Ue),D.copy(me),F=Ue),m=O,E=!1}function kt(O,bt){O.side===pn?Gt(n.CULL_FACE):wt(n.CULL_FACE);let Q=O.side===Bn;bt&&(Q=!Q),xt(Q),O.blending===Ur&&O.transparent===!1?I(fs):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let tt=O.stencilWrite;o.setTest(tt),tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Et(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function Dt(O){O!==k0?(wt(n.CULL_FACE),O!==P&&(O===mf?n.cullFace(n.BACK):O===V0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),P=O}function Rt(O){O!==$&&(j&&n.lineWidth(O),$=O)}function Et(O,bt,Q){O?(wt(n.POLYGON_OFFSET_FILL),(V!==bt||Z!==Q)&&(n.polygonOffset(bt,Q),V=bt,Z=Q)):Gt(n.POLYGON_OFFSET_FILL)}function Pt(O){O?wt(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function y(O){O===void 0&&(O=n.TEXTURE0+rt-1),_t!==O&&(n.activeTexture(O),_t=O)}function _(O,bt,Q){Q===void 0&&(_t===null?Q=n.TEXTURE0+rt-1:Q=_t);let tt=Lt[Q];tt===void 0&&(tt={type:void 0,texture:void 0},Lt[Q]=tt),(tt.type!==O||tt.texture!==bt)&&(_t!==Q&&(n.activeTexture(Q),_t=Q),n.bindTexture(O,bt||At[O]),tt.type=O,tt.texture=bt)}function v(){let O=Lt[_t];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function L(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function R(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(O){Vt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Vt.copy(O))}function k(O){et.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),et.copy(O))}function gt(O,bt){let Q=c.get(bt);Q===void 0&&(Q=new WeakMap,c.set(bt,Q));let tt=Q.get(O);tt===void 0&&(tt=n.getUniformBlockIndex(bt,O.name),Q.set(O,tt))}function mt(O,bt){let tt=c.get(bt).get(O);l.get(bt)!==tt&&(n.uniformBlockBinding(bt,tt,O.__bindingPointIndex),l.set(bt,tt))}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},_t=null,Lt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,w=null,S=null,N=null,C=null,D=new ie(0,0,0),F=0,E=!1,M=null,P=null,$=null,V=null,Z=null,Vt.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Gt,bindFramebuffer:te,drawBuffers:Wt,useProgram:se,setBlending:I,setMaterial:kt,setFlipSided:xt,setCullFace:Dt,setLineWidth:Rt,setPolygonOffset:Et,setScissorTest:Pt,activeTexture:y,bindTexture:_,unbindTexture:v,compressedTexImage2D:T,compressedTexImage3D:L,texImage2D:J,texImage3D:st,updateUBOMapping:gt,uniformBlockBinding:mt,texStorage2D:at,texStorage3D:Y,texSubImage2D:U,texSubImage3D:H,compressedTexSubImage2D:W,compressedTexSubImage3D:R,scissor:ot,viewport:k,reset:Ut}}function pp(n,t,e,i){let s=LM(i);switch(e){case Hp:return n*t;case Wp:return n*t;case Xp:return n*t*2;case Qu:return n*t/s.components*s.byteLength;case td:return n*t/s.components*s.byteLength;case qp:return n*t*2/s.components*s.byteLength;case ed:return n*t*2/s.components*s.byteLength;case Gp:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case nd:return n*t*4/s.components*s.byteLength;case gl:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vl:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fh:case Bh:return Math.max(n,16)*Math.max(t,8)/4;case zh:case Oh:return Math.max(n,8)*Math.max(t,8)/2;case kh:case Vh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yl:case iu:case su:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $p:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*8;case au:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function LM(n){switch(n){case Yi:case Bp:return{byteLength:1,components:1};case ka:case kp:case Qs:return{byteLength:2,components:1};case Ku:case ju:return{byteLength:2,components:4};case Zi:case Ju:case qn:return{byteLength:4,components:1};case Vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function DM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return d?new OffscreenCanvas(y,_):wl("canvas")}function x(y,_,v){let T=1,L=Pt(y);if((L.width>v||L.height>v)&&(T=v/Math.max(L.width,L.height)),T<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let U=Math.floor(T*L.width),H=Math.floor(T*L.height);u===void 0&&(u=g(U,H));let W=_?g(U,H):u;return W.width=U,W.height=H,W.getContext("2d").drawImage(y,0,0,U,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+U+"x"+H+")."),W}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){n.generateMipmap(y)}function b(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(y,_,v,T,L=!1){if(y!==null){if(n[y]!==void 0)return n[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let U=_;if(_===n.RED&&(v===n.FLOAT&&(U=n.R32F),v===n.HALF_FLOAT&&(U=n.R16F),v===n.UNSIGNED_BYTE&&(U=n.R8)),_===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.R8UI),v===n.UNSIGNED_SHORT&&(U=n.R16UI),v===n.UNSIGNED_INT&&(U=n.R32UI),v===n.BYTE&&(U=n.R8I),v===n.SHORT&&(U=n.R16I),v===n.INT&&(U=n.R32I)),_===n.RG&&(v===n.FLOAT&&(U=n.RG32F),v===n.HALF_FLOAT&&(U=n.RG16F),v===n.UNSIGNED_BYTE&&(U=n.RG8)),_===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RG8UI),v===n.UNSIGNED_SHORT&&(U=n.RG16UI),v===n.UNSIGNED_INT&&(U=n.RG32UI),v===n.BYTE&&(U=n.RG8I),v===n.SHORT&&(U=n.RG16I),v===n.INT&&(U=n.RG32I)),_===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGB8UI),v===n.UNSIGNED_SHORT&&(U=n.RGB16UI),v===n.UNSIGNED_INT&&(U=n.RGB32UI),v===n.BYTE&&(U=n.RGB8I),v===n.SHORT&&(U=n.RGB16I),v===n.INT&&(U=n.RGB32I)),_===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),v===n.UNSIGNED_INT&&(U=n.RGBA32UI),v===n.BYTE&&(U=n.RGBA8I),v===n.SHORT&&(U=n.RGBA16I),v===n.INT&&(U=n.RGBA32I)),_===n.RGB&&v===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),_===n.RGBA){let H=L?Ql:Ee.getTransfer(T);v===n.FLOAT&&(U=n.RGBA32F),v===n.HALF_FLOAT&&(U=n.RGBA16F),v===n.UNSIGNED_BYTE&&(U=H===Ne?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function S(y,_){let v;return y?_===null||_===Zi||_===Vr?v=n.DEPTH24_STENCIL8:_===qn?v=n.DEPTH32F_STENCIL8:_===ka&&(v=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Zi||_===Vr?v=n.DEPTH_COMPONENT24:_===qn?v=n.DEPTH_COMPONENT32F:_===ka&&(v=n.DEPTH_COMPONENT16),v}function N(y,_){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==$n&&y.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function C(y){let _=y.target;_.removeEventListener("dispose",C),F(_),_.isVideoTexture&&h.delete(_)}function D(y){let _=y.target;_.removeEventListener("dispose",D),M(_)}function F(y){let _=i.get(y);if(_.__webglInit===void 0)return;let v=y.source,T=f.get(v);if(T){let L=T[_.__cacheKey];L.usedTimes--,L.usedTimes===0&&E(y),Object.keys(T).length===0&&f.delete(v)}i.remove(y)}function E(y){let _=i.get(y);n.deleteTexture(_.__webglTexture);let v=y.source,T=f.get(v);delete T[_.__cacheKey],a.memory.textures--}function M(y){let _=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(_.__webglFramebuffer[T]))for(let L=0;L<_.__webglFramebuffer[T].length;L++)n.deleteFramebuffer(_.__webglFramebuffer[T][L]);else n.deleteFramebuffer(_.__webglFramebuffer[T]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[T])}else{if(Array.isArray(_.__webglFramebuffer))for(let T=0;T<_.__webglFramebuffer.length;T++)n.deleteFramebuffer(_.__webglFramebuffer[T]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let T=0;T<_.__webglColorRenderbuffer.length;T++)_.__webglColorRenderbuffer[T]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[T]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let v=y.textures;for(let T=0,L=v.length;T<L;T++){let U=i.get(v[T]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),a.memory.textures--),i.remove(v[T])}i.remove(y)}let P=0;function $(){P=0}function V(){let y=P;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),P+=1,y}function Z(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function rt(y,_){let v=i.get(y);if(y.isVideoTexture&&Rt(y),y.isRenderTargetTexture===!1&&y.version>0&&v.__version!==y.version){let T=y.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(v,y,_);return}}e.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+_)}function j(y,_){let v=i.get(y);if(y.version>0&&v.__version!==y.version){et(v,y,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+_)}function ct(y,_){let v=i.get(y);if(y.version>0&&v.__version!==y.version){et(v,y,_);return}e.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+_)}function G(y,_){let v=i.get(y);if(y.version>0&&v.__version!==y.version){pt(v,y,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+_)}let _t={[In]:n.REPEAT,[Gs]:n.CLAMP_TO_EDGE,[Nh]:n.MIRRORED_REPEAT},Lt={[$n]:n.NEAREST,[xg]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Hc]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Nt={[Mg]:n.NEVER,[Ag]:n.ALWAYS,[bg]:n.LESS,[Zp]:n.LEQUAL,[Sg]:n.EQUAL,[Eg]:n.GEQUAL,[wg]:n.GREATER,[Tg]:n.NOTEQUAL};function Zt(y,_){if(_.type===qn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===dn||_.magFilter===Hc||_.magFilter===Oo||_.magFilter===Xi||_.minFilter===dn||_.minFilter===Hc||_.minFilter===Oo||_.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,_t[_.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,_t[_.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,_t[_.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,Lt[_.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,Lt[_.minFilter]),_.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,Nt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$n||_.minFilter!==Oo&&_.minFilter!==Xi||_.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");n.texParameterf(y,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Vt(y,_){let v=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",C));let T=_.source,L=f.get(T);L===void 0&&(L={},f.set(T,L));let U=Z(_);if(U!==y.__cacheKey){L[U]===void 0&&(L[U]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,v=!0),L[U].usedTimes++;let H=L[y.__cacheKey];H!==void 0&&(L[y.__cacheKey].usedTimes--,H.usedTimes===0&&E(_)),y.__cacheKey=U,y.__webglTexture=L[U].texture}return v}function et(y,_,v){let T=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(T=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(T=n.TEXTURE_3D);let L=Vt(y,_),U=_.source;e.bindTexture(T,y.__webglTexture,n.TEXTURE0+v);let H=i.get(U);if(U.version!==H.__version||L===!0){e.activeTexture(n.TEXTURE0+v);let W=Ee.getPrimaries(Ee.workingColorSpace),R=_.colorSpace===pi?null:Ee.getPrimaries(_.colorSpace),at=_.colorSpace===pi||W===R?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Y=x(_.image,!1,s.maxTextureSize);Y=Et(_,Y);let J=r.convert(_.format,_.colorSpace),st=r.convert(_.type),ot=w(_.internalFormat,J,st,_.colorSpace,_.isVideoTexture);Zt(T,_);let k,gt=_.mipmaps,mt=_.isVideoTexture!==!0,Ut=H.__version===void 0||L===!0,O=U.dataReady,bt=N(_,Y);if(_.isDepthTexture)ot=S(_.format===Hr,_.type),Ut&&(mt?e.texStorage2D(n.TEXTURE_2D,1,ot,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,ot,Y.width,Y.height,0,J,st,null));else if(_.isDataTexture)if(gt.length>0){mt&&Ut&&e.texStorage2D(n.TEXTURE_2D,bt,ot,gt[0].width,gt[0].height);for(let Q=0,tt=gt.length;Q<tt;Q++)k=gt[Q],mt?O&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,k.width,k.height,J,st,k.data):e.texImage2D(n.TEXTURE_2D,Q,ot,k.width,k.height,0,J,st,k.data);_.generateMipmaps=!1}else mt?(Ut&&e.texStorage2D(n.TEXTURE_2D,bt,ot,Y.width,Y.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Y.width,Y.height,J,st,Y.data)):e.texImage2D(n.TEXTURE_2D,0,ot,Y.width,Y.height,0,J,st,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){mt&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,ot,gt[0].width,gt[0].height,Y.depth);for(let Q=0,tt=gt.length;Q<tt;Q++)if(k=gt[Q],_.format!==On)if(J!==null)if(mt){if(O)if(_.layerUpdates.size>0){let St=pp(k.width,k.height,_.format,_.type);for(let dt of _.layerUpdates){let qt=k.data.subarray(dt*St/k.data.BYTES_PER_ELEMENT,(dt+1)*St/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,dt,k.width,k.height,1,J,qt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,k.width,k.height,Y.depth,J,k.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,ot,k.width,k.height,Y.depth,0,k.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,k.width,k.height,Y.depth,J,st,k.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,ot,k.width,k.height,Y.depth,0,J,st,k.data)}else{mt&&Ut&&e.texStorage2D(n.TEXTURE_2D,bt,ot,gt[0].width,gt[0].height);for(let Q=0,tt=gt.length;Q<tt;Q++)k=gt[Q],_.format!==On?J!==null?mt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,k.width,k.height,J,k.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,ot,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?O&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,k.width,k.height,J,st,k.data):e.texImage2D(n.TEXTURE_2D,Q,ot,k.width,k.height,0,J,st,k.data)}else if(_.isDataArrayTexture)if(mt){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,ot,Y.width,Y.height,Y.depth),O)if(_.layerUpdates.size>0){let Q=pp(Y.width,Y.height,_.format,_.type);for(let tt of _.layerUpdates){let St=Y.data.subarray(tt*Q/Y.data.BYTES_PER_ELEMENT,(tt+1)*Q/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,Y.width,Y.height,1,J,st,St)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,J,st,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ot,Y.width,Y.height,Y.depth,0,J,st,Y.data);else if(_.isData3DTexture)mt?(Ut&&e.texStorage3D(n.TEXTURE_3D,bt,ot,Y.width,Y.height,Y.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,J,st,Y.data)):e.texImage3D(n.TEXTURE_3D,0,ot,Y.width,Y.height,Y.depth,0,J,st,Y.data);else if(_.isFramebufferTexture){if(Ut)if(mt)e.texStorage2D(n.TEXTURE_2D,bt,ot,Y.width,Y.height);else{let Q=Y.width,tt=Y.height;for(let St=0;St<bt;St++)e.texImage2D(n.TEXTURE_2D,St,ot,Q,tt,0,J,st,null),Q>>=1,tt>>=1}}else if(gt.length>0){if(mt&&Ut){let Q=Pt(gt[0]);e.texStorage2D(n.TEXTURE_2D,bt,ot,Q.width,Q.height)}for(let Q=0,tt=gt.length;Q<tt;Q++)k=gt[Q],mt?O&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,J,st,k):e.texImage2D(n.TEXTURE_2D,Q,ot,J,st,k);_.generateMipmaps=!1}else if(mt){if(Ut){let Q=Pt(Y);e.texStorage2D(n.TEXTURE_2D,bt,ot,Q.width,Q.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,J,st,Y)}else e.texImage2D(n.TEXTURE_2D,0,ot,J,st,Y);m(_)&&p(T),H.__version=U.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function pt(y,_,v){if(_.image.length!==6)return;let T=Vt(y,_),L=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+v);let U=i.get(L);if(L.version!==U.__version||T===!0){e.activeTexture(n.TEXTURE0+v);let H=Ee.getPrimaries(Ee.workingColorSpace),W=_.colorSpace===pi?null:Ee.getPrimaries(_.colorSpace),R=_.colorSpace===pi||H===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let at=_.isCompressedTexture||_.image[0].isCompressedTexture,Y=_.image[0]&&_.image[0].isDataTexture,J=[];for(let tt=0;tt<6;tt++)!at&&!Y?J[tt]=x(_.image[tt],!0,s.maxCubemapSize):J[tt]=Y?_.image[tt].image:_.image[tt],J[tt]=Et(_,J[tt]);let st=J[0],ot=r.convert(_.format,_.colorSpace),k=r.convert(_.type),gt=w(_.internalFormat,ot,k,_.colorSpace),mt=_.isVideoTexture!==!0,Ut=U.__version===void 0||T===!0,O=L.dataReady,bt=N(_,st);Zt(n.TEXTURE_CUBE_MAP,_);let Q;if(at){mt&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,gt,st.width,st.height);for(let tt=0;tt<6;tt++){Q=J[tt].mipmaps;for(let St=0;St<Q.length;St++){let dt=Q[St];_.format!==On?ot!==null?mt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,dt.width,dt.height,ot,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,gt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,dt.width,dt.height,ot,k,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,gt,dt.width,dt.height,0,ot,k,dt.data)}}}else{if(Q=_.mipmaps,mt&&Ut){Q.length>0&&bt++;let tt=Pt(J[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,gt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Y){mt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,J[tt].width,J[tt].height,ot,k,J[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,gt,J[tt].width,J[tt].height,0,ot,k,J[tt].data);for(let St=0;St<Q.length;St++){let qt=Q[St].image[tt].image;mt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,qt.width,qt.height,ot,k,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,gt,qt.width,qt.height,0,ot,k,qt.data)}}else{mt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ot,k,J[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,gt,ot,k,J[tt]);for(let St=0;St<Q.length;St++){let dt=Q[St];mt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,ot,k,dt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,gt,ot,k,dt.image[tt])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),U.__version=L.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function At(y,_,v,T,L,U){let H=r.convert(v.format,v.colorSpace),W=r.convert(v.type),R=w(v.internalFormat,H,W,v.colorSpace),at=i.get(_),Y=i.get(v);if(Y.__renderTarget=_,!at.__hasExternalTextures){let J=Math.max(1,_.width>>U),st=Math.max(1,_.height>>U);L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?e.texImage3D(L,U,R,J,st,_.depth,0,H,W,null):e.texImage2D(L,U,R,J,st,0,H,W,null)}e.bindFramebuffer(n.FRAMEBUFFER,y),Dt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,L,Y.__webglTexture,0,xt(_)):(L===n.TEXTURE_2D||L>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,T,L,Y.__webglTexture,U),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(y,_,v){if(n.bindRenderbuffer(n.RENDERBUFFER,y),_.depthBuffer){let T=_.depthTexture,L=T&&T.isDepthTexture?T.type:null,U=S(_.stencilBuffer,L),H=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=xt(_);Dt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,U,_.width,_.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,U,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,U,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,y)}else{let T=_.textures;for(let L=0;L<T.length;L++){let U=T[L],H=r.convert(U.format,U.colorSpace),W=r.convert(U.type),R=w(U.internalFormat,H,W,U.colorSpace),at=xt(_);v&&Dt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,R,_.width,_.height):Dt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,R,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,R,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let T=i.get(_.depthTexture);T.__renderTarget=_,(!T.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),rt(_.depthTexture,0);let L=T.__webglTexture,U=xt(_);if(_.depthTexture.format===Nr)Dt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0);else if(_.depthTexture.format===Hr)Dt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function te(y){let _=i.get(y),v=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let T=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),T){let L=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,T.removeEventListener("dispose",L)};T.addEventListener("dispose",L),_.__depthDisposeCallback=L}_.__boundDepthTexture=T}if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(v)throw new Error("target.depthTexture not supported in Cube render targets");Gt(_.__webglFramebuffer,y)}else if(v){_.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[T]),_.__webglDepthbuffer[T]===void 0)_.__webglDepthbuffer[T]=n.createRenderbuffer(),wt(_.__webglDepthbuffer[T],y,!1);else{let L=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=_.__webglDepthbuffer[T];n.bindRenderbuffer(n.RENDERBUFFER,U),n.framebufferRenderbuffer(n.FRAMEBUFFER,L,n.RENDERBUFFER,U)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),wt(_.__webglDepthbuffer,y,!1);else{let T=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,L)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(y,_,v){let T=i.get(y);_!==void 0&&At(T.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&te(y)}function se(y){let _=y.texture,v=i.get(y),T=i.get(_);y.addEventListener("dispose",D);let L=y.textures,U=y.isWebGLCubeRenderTarget===!0,H=L.length>1;if(H||(T.__webglTexture===void 0&&(T.__webglTexture=n.createTexture()),T.__version=_.version,a.memory.textures++),U){v.__webglFramebuffer=[];for(let W=0;W<6;W++)if(_.mipmaps&&_.mipmaps.length>0){v.__webglFramebuffer[W]=[];for(let R=0;R<_.mipmaps.length;R++)v.__webglFramebuffer[W][R]=n.createFramebuffer()}else v.__webglFramebuffer[W]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){v.__webglFramebuffer=[];for(let W=0;W<_.mipmaps.length;W++)v.__webglFramebuffer[W]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(H)for(let W=0,R=L.length;W<R;W++){let at=i.get(L[W]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(y.samples>0&&Dt(y)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let W=0;W<L.length;W++){let R=L[W];v.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[W]);let at=r.convert(R.format,R.colorSpace),Y=r.convert(R.type),J=w(R.internalFormat,at,Y,R.colorSpace,y.isXRRenderTarget===!0),st=xt(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,J,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,v.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(v.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,_);for(let W=0;W<6;W++)if(_.mipmaps&&_.mipmaps.length>0)for(let R=0;R<_.mipmaps.length;R++)At(v.__webglFramebuffer[W][R],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,R);else At(v.__webglFramebuffer[W],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(_)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(H){for(let W=0,R=L.length;W<R;W++){let at=L[W],Y=i.get(at);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture),Zt(n.TEXTURE_2D,at),At(v.__webglFramebuffer,y,at,n.COLOR_ATTACHMENT0+W,n.TEXTURE_2D,0),m(at)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let W=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(W=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(W,T.__webglTexture),Zt(W,_),_.mipmaps&&_.mipmaps.length>0)for(let R=0;R<_.mipmaps.length;R++)At(v.__webglFramebuffer[R],y,_,n.COLOR_ATTACHMENT0,W,R);else At(v.__webglFramebuffer,y,_,n.COLOR_ATTACHMENT0,W,0);m(_)&&p(W),e.unbindTexture()}y.depthBuffer&&te(y)}function lt(y){let _=y.textures;for(let v=0,T=_.length;v<T;v++){let L=_[v];if(m(L)){let U=b(y),H=i.get(L).__webglTexture;e.bindTexture(U,H),p(U),e.unbindTexture()}}}let vt=[],I=[];function kt(y){if(y.samples>0){if(Dt(y)===!1){let _=y.textures,v=y.width,T=y.height,L=n.COLOR_BUFFER_BIT,U=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=i.get(y),W=_.length>1;if(W)for(let R=0;R<_.length;R++)e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let R=0;R<_.length;R++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(L|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(L|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,H.__webglColorRenderbuffer[R]);let at=i.get(_[R]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,v,T,0,0,v,T,L,n.NEAREST),l===!0&&(vt.length=0,I.length=0,vt.push(n.COLOR_ATTACHMENT0+R),y.depthBuffer&&y.resolveDepthBuffer===!1&&(vt.push(U),I.push(U),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let R=0;R<_.length;R++){e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,H.__webglColorRenderbuffer[R]);let at=i.get(_[R]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let _=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function xt(y){return Math.min(s.maxSamples,y.samples)}function Dt(y){let _=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Rt(y){let _=a.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function Et(y,_){let v=y.colorSpace,T=y.format,L=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||v!==Pi&&v!==pi&&(Ee.getTransfer(v)===Ne?(T!==On||L!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",v)),_}function Pt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=$,this.setTexture2D=rt,this.setTexture2DArray=j,this.setTexture3D=ct,this.setTextureCube=G,this.rebindTextures=Wt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Dt}function UM(n,t){function e(i,s=pi){let r,a=Ee.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Ku)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bp)return n.BYTE;if(i===kp)return n.SHORT;if(i===ka)return n.UNSIGNED_SHORT;if(i===Ju)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Qs)return n.HALF_FLOAT;if(i===Hp)return n.ALPHA;if(i===Gp)return n.RGB;if(i===On)return n.RGBA;if(i===Wp)return n.LUMINANCE;if(i===Xp)return n.LUMINANCE_ALPHA;if(i===Nr)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===Qu)return n.RED;if(i===td)return n.RED_INTEGER;if(i===qp)return n.RG;if(i===ed)return n.RG_INTEGER;if(i===nd)return n.RGBA_INTEGER;if(i===gl||i===xl||i===vl||i===_l)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zh||i===Fh||i===Oh||i===Bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Vh||i===Hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kh||i===Vh)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Wh||i===Xh||i===qh||i===$h||i===Yh||i===Zh||i===Jh||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$h)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===iu||i===su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yl)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$p||i===ru||i===au||i===ou)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Su=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},bn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},NM={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(NM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:zM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends gs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new wu,m=e.getContextAttributes(),p=null,b=null,w=[],S=[],N=new yt,C=null,D=new Mn;D.viewport=new _e;let F=new Mn;F.viewport=new _e;let E=[D,F],M=new Su,P=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=w[et];return pt===void 0&&(pt=new za,w[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=w[et];return pt===void 0&&(pt=new za,w[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=w[et];return pt===void 0&&(pt=new za,w[et]=pt),pt.getHandSpace()};function V(et){let pt=S.indexOf(et.inputSource);if(pt===-1)return;let At=w[pt];At!==void 0&&(At.update(et.inputSource,et.frame,c||a),At.dispatchEvent({type:et.type,data:et.inputSource}))}function Z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",rt);for(let et=0;et<w.length;et++){let pt=S[et];pt!==null&&(S[et]=null,w[et].disconnect(pt))}P=null,$=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",rt),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new xi(d.framebufferWidth,d.framebufferHeight,{format:On,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let pt=null,At=null,wt=null;m.depth&&(wt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?Hr:Nr,At=m.stencil?Vr:Zi);let Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new xi(f.textureWidth,f.textureHeight,{format:On,type:Yi,depthTexture:new qr(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function rt(et){for(let pt=0;pt<et.removed.length;pt++){let At=et.removed[pt],wt=S.indexOf(At);wt>=0&&(S[wt]=null,w[wt].disconnect(At))}for(let pt=0;pt<et.added.length;pt++){let At=et.added[pt],wt=S.indexOf(At);if(wt===-1){for(let te=0;te<w.length;te++)if(te>=S.length){S.push(At),wt=te;break}else if(S[te]===null){S[te]=At,wt=te;break}if(wt===-1)break}let Gt=w[wt];Gt&&Gt.connect(At)}}let j=new B,ct=new B;function G(et,pt,At){j.setFromMatrixPosition(pt.matrixWorld),ct.setFromMatrixPosition(At.matrixWorld);let wt=j.distanceTo(ct),Gt=pt.projectionMatrix.elements,te=At.projectionMatrix.elements,Wt=Gt[14]/(Gt[10]-1),se=Gt[14]/(Gt[10]+1),lt=(Gt[9]+1)/Gt[5],vt=(Gt[9]-1)/Gt[5],I=(Gt[8]-1)/Gt[0],kt=(te[8]+1)/te[0],xt=Wt*I,Dt=Wt*kt,Rt=wt/(-I+kt),Et=Rt*-I;if(pt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Et),et.translateZ(Rt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Gt[10]===-1)et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let Pt=Wt+Rt,y=se+Rt,_=xt-Et,v=Dt+(wt-Et),T=lt*se/y*Pt,L=vt*se/y*Pt;et.projectionMatrix.makePerspective(_,v,T,L,Pt,y),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function _t(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let pt=et.near,At=et.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(At=x.depthFar)),M.near=F.near=D.near=pt,M.far=F.far=D.far=At,(P!==M.near||$!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,$=M.far),D.layers.mask=et.layers.mask|2,F.layers.mask=et.layers.mask|4,M.layers.mask=D.layers.mask|F.layers.mask;let wt=et.parent,Gt=M.cameras;_t(M,wt);for(let te=0;te<Gt.length;te++)_t(Gt[te],wt);Gt.length===2?G(M,D,F):M.projectionMatrix.copy(D.projectionMatrix),Lt(et,M,wt)};function Lt(et,pt,At){At===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(At.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Va*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Nt=null;function Zt(et,pt){if(h=pt.getViewerPose(c||a),g=pt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let wt=!1;At.length!==M.cameras.length&&(M.cameras.length=0,wt=!0);for(let te=0;te<At.length;te++){let Wt=At[te],se=null;if(d!==null)se=d.getViewport(Wt);else{let vt=u.getViewSubImage(f,Wt);se=vt.viewport,te===0&&(t.setRenderTargetTextures(b,vt.colorTexture,f.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(b))}let lt=E[te];lt===void 0&&(lt=new Mn,lt.layers.enable(te),lt.viewport=new _e,E[te]=lt),lt.matrix.fromArray(Wt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Wt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(se.x,se.y,se.width,se.height),te===0&&(M.matrix.copy(lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),wt===!0&&M.cameras.push(lt)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let te=u.getDepthInformation(At[0]);te&&te.isValid&&te.texture&&x.init(t,te,s.renderState)}}for(let At=0;At<w.length;At++){let wt=S[At],Gt=w[At];wt!==null&&Gt!==void 0&&Gt.update(wt,pt,c||a)}Nt&&Nt(et,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Vt=new tm;Vt.setAnimationLoop(Zt),this.setAnimationLoop=function(et){Nt=et},this.dispose=function(){}}},Bs=new Yn,OM=new ae;function BM(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Qp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,w,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),w=b.envMap,S=b.envMapRotation;w&&(m.envMap.value=w,Bs.copy(S),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(Bs)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let S=w.program;i.uniformBlockBinding(b,S)}function c(b,w){let S=s[b.id];S===void 0&&(g(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let N=w.program;i.updateUBOMapping(b,N);let C=t.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let w=u();b.__bindingPointIndex=w;let S=n.createBuffer(),N=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,N,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let w=s[b.id],S=b.uniforms,N=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let C=0,D=S.length;C<D;C++){let F=Array.isArray(S[C])?S[C]:[S[C]];for(let E=0,M=F.length;E<M;E++){let P=F[E];if(d(P,C,E,N)===!0){let $=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],Z=0;for(let rt=0;rt<V.length;rt++){let j=V[rt],ct=x(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,$+Z,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,Z),Z+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,w,S,N){let C=b.value,D=w+"_"+S;if(N[D]===void 0)return typeof C=="number"||typeof C=="boolean"?N[D]=C:N[D]=C.clone(),!0;{let F=N[D];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return N[D]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function g(b){let w=b.uniforms,S=0,N=16;for(let D=0,F=w.length;D<F;D++){let E=Array.isArray(w[D])?w[D]:[w[D]];for(let M=0,P=E.length;M<P;M++){let $=E[M],V=Array.isArray($.value)?$.value:[$.value];for(let Z=0,rt=V.length;Z<rt;Z++){let j=V[Z],ct=x(j),G=S%N,_t=G%ct.boundary,Lt=G+_t;S+=_t,Lt!==0&&N-Lt<ct.storage&&(S+=N-Lt),$.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=S,S+=ct.storage}}}let C=S%N;return C>0&&(S+=N-C),b.__size=S,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Pl=class{constructor(t={}){let{canvas:e=Wg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Ri,this.toneMappingExposure=1;let S=this,N=!1,C=0,D=0,F=null,E=-1,M=null,P=new _e,$=new _e,V=null,Z=new ie(0),rt=0,j=e.width,ct=e.height,G=1,_t=null,Lt=null,Nt=new _e(0,0,j,ct),Zt=new _e(0,0,j,ct),Vt=!1,et=new Ga,pt=!1,At=!1,wt=new ae,Gt=new ae,te=new B,Wt=new _e,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function vt(){return F===null?G:1}let I=i;function kt(A,X){return e.getContext(A,X)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){let X="webgl2";if(I=kt(X,A),I===null)throw kt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let xt,Dt,Rt,Et,Pt,y,_,v,T,L,U,H,W,R,at,Y,J,st,ot,k,gt,mt,Ut,O;function bt(){xt=new ny(I),xt.init(),mt=new UM(I,xt),Dt=new J_(I,xt,t,mt),Rt=new PM(I,xt),Dt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),Et=new ry(I),Pt=new vM,y=new DM(I,xt,Rt,Pt,Dt,mt,Et),_=new j_(S),v=new ey(S),T=new dx(I),Ut=new Y_(I,T),L=new iy(I,T,Et,Ut),U=new oy(I,L,T,Et),ot=new ay(I,Dt,y),Y=new K_(Pt),H=new xM(S,_,v,xt,Dt,Ut,Y),W=new BM(S,Pt),R=new yM,at=new EM(xt),st=new $_(S,_,v,Rt,U,d,l),J=new CM(S,U,Dt),O=new kM(I,Et,Dt,Rt),k=new Z_(I,xt,Et),gt=new sy(I,xt,Et),Et.programs=H.programs,S.capabilities=Dt,S.extensions=xt,S.properties=Pt,S.renderLists=R,S.shadowMap=J,S.state=Rt,S.info=Et}bt();let Q=new Tu(S,I);this.xr=Q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(j,ct,!1))},this.getSize=function(A){return A.set(j,ct)},this.setSize=function(A,X,nt=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,ct=X,e.width=Math.floor(A*G),e.height=Math.floor(X*G),nt===!0&&(e.style.width=A+"px",e.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(j*G,ct*G).floor()},this.setDrawingBufferSize=function(A,X,nt){j=A,ct=X,G=nt,e.width=Math.floor(A*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,X,nt,it){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,X,nt,it),Rt.viewport(P.copy(Nt).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,X,nt,it){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,X,nt,it),Rt.scissor($.copy(Zt).multiplyScalar(G).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(A){Rt.setScissorTest(Vt=A)},this.setOpaqueSort=function(A){_t=A},this.setTransparentSort=function(A){Lt=A},this.getClearColor=function(A){return A.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(A=!0,X=!0,nt=!0){let it=0;if(A){let q=!1;if(F!==null){let K=F.texture.format;q=K===nd||K===ed||K===td}if(q){let K=F.texture.type,Mt=K===Yi||K===Zi||K===ka||K===Vr||K===Ku||K===ju,Ct=st.getClearColor(),Tt=st.getClearAlpha(),Ot=Ct.r,Bt=Ct.g,zt=Ct.b;Mt?(g[0]=Ot,g[1]=Bt,g[2]=zt,g[3]=Tt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ot,x[1]=Bt,x[2]=zt,x[3]=Tt,I.clearBufferiv(I.COLOR,0,x))}else it|=I.COLOR_BUFFER_BIT}X&&(it|=I.DEPTH_BUFFER_BIT),nt&&(it|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),R.dispose(),at.dispose(),Pt.dispose(),_.dispose(),v.dispose(),U.dispose(),Ut.dispose(),O.dispose(),H.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",We),Q.removeEventListener("sessionend",ge),Se.stop()};function tt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let A=Et.autoReset,X=J.enabled,nt=J.autoUpdate,it=J.needsUpdate,q=J.type;bt(),Et.autoReset=A,J.enabled=X,J.autoUpdate=nt,J.needsUpdate=it,J.type=q}function dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){let X=A.target;X.removeEventListener("dispose",qt),me(X)}function me(A){Ue(A),Pt.remove(A)}function Ue(A){let X=Pt.get(A).programs;X!==void 0&&(X.forEach(function(nt){H.releaseProgram(nt)}),A.isShaderMaterial&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,nt,it,q,K){X===null&&(X=se);let Mt=q.isMesh&&q.matrixWorld.determinant()<0,Ct=Vc(A,X,nt,it,q);Rt.setMaterial(it,Mt);let Tt=nt.index,Ot=1;if(it.wireframe===!0){if(Tt=L.getWireframeAttribute(nt),Tt===void 0)return;Ot=2}let Bt=nt.drawRange,zt=nt.attributes.position,Ht=Bt.start*Ot,re=(Bt.start+Bt.count)*Ot;K!==null&&(Ht=Math.max(Ht,K.start*Ot),re=Math.min(re,(K.start+K.count)*Ot)),Tt!==null?(Ht=Math.max(Ht,0),re=Math.min(re,Tt.count)):zt!=null&&(Ht=Math.max(Ht,0),re=Math.min(re,zt.count));let Te=re-Ht;if(Te<0||Te===1/0)return;Ut.setup(q,it,Ct,nt,Tt);let je,Ce=k;if(Tt!==null&&(je=T.get(Tt),Ce=gt,Ce.setIndex(je)),q.isMesh)it.wireframe===!0?(Rt.setLineWidth(it.wireframeLinewidth*vt()),Ce.setMode(I.LINES)):Ce.setMode(I.TRIANGLES);else if(q.isLine){let jt=it.linewidth;jt===void 0&&(jt=1),Rt.setLineWidth(jt*vt()),q.isLineSegments?Ce.setMode(I.LINES):q.isLineLoop?Ce.setMode(I.LINE_LOOP):Ce.setMode(I.LINE_STRIP)}else q.isPoints?Ce.setMode(I.POINTS):q.isSprite&&Ce.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ce.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let jt=q._multiDrawStarts,Oi=q._multiDrawCounts,Ie=q._multiDrawCount,ci=Tt?T.get(Tt).bytesPerElement:1,dr=Pt.get(it).currentProgram.getUniforms();for(let Gn=0;Gn<Ie;Gn++)dr.setValue(I,"_gl_DrawID",Gn),Ce.render(jt[Gn]/ci,Oi[Gn])}else if(q.isInstancedMesh)Ce.renderInstances(Ht,Te,q.count);else if(nt.isInstancedBufferGeometry){let jt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Oi=Math.min(nt.instanceCount,jt);Ce.renderInstances(Ht,Te,Oi)}else Ce.render(Ht,Te)};function oe(A,X,nt){A.transparent===!0&&A.side===pn&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,ga(A,X,nt),A.side=ms,A.needsUpdate=!0,ga(A,X,nt),A.side=pn):ga(A,X,nt)}this.compile=function(A,X,nt=null){nt===null&&(nt=A),p=at.get(nt),p.init(X),w.push(p),nt.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),A!==nt&&A.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let it=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let K=q.material;if(K)if(Array.isArray(K))for(let Mt=0;Mt<K.length;Mt++){let Ct=K[Mt];oe(Ct,nt,q),it.add(Ct)}else oe(K,nt,q),it.add(K)}),w.pop(),p=null,it},this.compileAsync=function(A,X,nt=null){let it=this.compile(A,X,nt);return new Promise(q=>{function K(){if(it.forEach(function(Mt){Pt.get(Mt).currentProgram.isReady()&&it.delete(Mt)}),it.size===0){q(A);return}setTimeout(K,10)}xt.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let Ke=null;function Pe(A){Ke&&Ke(A)}function We(){Se.stop()}function ge(){Se.start()}let Se=new tm;Se.setAnimationLoop(Pe),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(A){Ke=A,Q.setAnimationLoop(A),A===null?Se.stop():Se.start()},Q.addEventListener("sessionstart",We),Q.addEventListener("sessionend",ge),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(X),X=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,X,F),p=at.get(A,w.length),p.init(X),w.push(p),Gt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),et.setFromProjectionMatrix(Gt),At=this.localClippingEnabled,pt=Y.init(this.clippingPlanes,At),m=R.get(A,b.length),m.init(),b.push(m),Q.enabled===!0&&Q.isPresenting===!0){let K=S.xr.getDepthSensingMesh();K!==null&&ue(K,X,-1/0,S.sortObjects)}ue(A,X,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(_t,Lt),lt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,lt&&st.addToRenderList(m,A),this.info.render.frame++,pt===!0&&Y.beginShadows();let nt=p.state.shadowsArray;J.render(nt,A,X),pt===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let K=X.cameras;if(q.length>0)for(let Mt=0,Ct=K.length;Mt<Ct;Mt++){let Tt=K[Mt];xn(it,q,A,Tt)}lt&&st.render(A);for(let Mt=0,Ct=K.length;Mt<Ct;Mt++){let Tt=K[Mt];Ae(m,A,Tt,Tt.viewport)}}else q.length>0&&xn(it,q,A,X),lt&&st.render(A),Ae(m,A,X);F!==null&&(y.updateMultisampleRenderTarget(F),y.updateRenderTargetMipmap(F)),A.isScene===!0&&A.onAfterRender(S,A,X),Ut.resetDefaultState(),E=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],pt===!0&&Y.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ue(A,X,nt,it){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||et.intersectsSprite(A)){it&&Wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Gt);let Mt=U.update(A),Ct=A.material;Ct.visible&&m.push(A,Mt,Ct,nt,Wt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||et.intersectsObject(A))){let Mt=U.update(A),Ct=A.material;if(it&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Wt.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Wt.copy(Mt.boundingSphere.center)),Wt.applyMatrix4(A.matrixWorld).applyMatrix4(Gt)),Array.isArray(Ct)){let Tt=Mt.groups;for(let Ot=0,Bt=Tt.length;Ot<Bt;Ot++){let zt=Tt[Ot],Ht=Ct[zt.materialIndex];Ht&&Ht.visible&&m.push(A,Mt,Ht,nt,Wt.z,zt)}}else Ct.visible&&m.push(A,Mt,Ct,nt,Wt.z,null)}}let K=A.children;for(let Mt=0,Ct=K.length;Mt<Ct;Mt++)ue(K[Mt],X,nt,it)}function Ae(A,X,nt,it){let q=A.opaque,K=A.transmissive,Mt=A.transparent;p.setupLightsView(nt),pt===!0&&Y.setGlobalState(S.clippingPlanes,nt),it&&Rt.viewport(P.copy(it)),q.length>0&&vn(q,X,nt),K.length>0&&vn(K,X,nt),Mt.length>0&&vn(Mt,X,nt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function xn(A,X,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new xi(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Qs:Yi,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let K=p.state.transmissionRenderTarget[it.id],Mt=it.viewport||P;K.setSize(Mt.z,Mt.w);let Ct=S.getRenderTarget();S.setRenderTarget(K),S.getClearColor(Z),rt=S.getClearAlpha(),rt<1&&S.setClearColor(16777215,.5),S.clear(),lt&&st.render(nt);let Tt=S.toneMapping;S.toneMapping=Ri;let Ot=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),pt===!0&&Y.setGlobalState(S.clippingPlanes,it),vn(A,nt,it),y.updateMultisampleRenderTarget(K),y.updateRenderTargetMipmap(K),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let zt=0,Ht=X.length;zt<Ht;zt++){let re=X[zt],Te=re.object,je=re.geometry,Ce=re.material,jt=re.group;if(Ce.side===pn&&Te.layers.test(it.layers)){let Oi=Ce.side;Ce.side=Bn,Ce.needsUpdate=!0,Ds(Te,nt,it,je,Ce,jt),Ce.side=Oi,Ce.needsUpdate=!0,Bt=!0}}Bt===!0&&(y.updateMultisampleRenderTarget(K),y.updateRenderTargetMipmap(K))}S.setRenderTarget(Ct),S.setClearColor(Z,rt),Ot!==void 0&&(it.viewport=Ot),S.toneMapping=Tt}function vn(A,X,nt){let it=X.isScene===!0?X.overrideMaterial:null;for(let q=0,K=A.length;q<K;q++){let Mt=A[q],Ct=Mt.object,Tt=Mt.geometry,Ot=it===null?Mt.material:it,Bt=Mt.group;Ct.layers.test(nt.layers)&&Ds(Ct,X,nt,Tt,Ot,Bt)}}function Ds(A,X,nt,it,q,K){A.onBeforeRender(S,X,nt,it,q,K),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(S,X,nt,it,A,K),q.transparent===!0&&q.side===pn&&q.forceSinglePass===!1?(q.side=Bn,q.needsUpdate=!0,S.renderBufferDirect(nt,X,it,q,A,K),q.side=ms,q.needsUpdate=!0,S.renderBufferDirect(nt,X,it,q,A,K),q.side=pn):S.renderBufferDirect(nt,X,it,q,A,K),A.onAfterRender(S,X,nt,it,q,K)}function ga(A,X,nt){X.isScene!==!0&&(X=se);let it=Pt.get(A),q=p.state.lights,K=p.state.shadowsArray,Mt=q.state.version,Ct=H.getParameters(A,q.state,K,X,nt),Tt=H.getProgramCacheKey(Ct),Ot=it.programs;it.environment=A.isMeshStandardMaterial?X.environment:null,it.fog=X.fog,it.envMap=(A.isMeshStandardMaterial?v:_).get(A.envMap||it.environment),it.envMapRotation=it.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",qt),Ot=new Map,it.programs=Ot);let Bt=Ot.get(Tt);if(Bt!==void 0){if(it.currentProgram===Bt&&it.lightsStateVersion===Mt)return zo(A,Ct),Bt}else Ct.uniforms=H.getUniforms(A),A.onBeforeCompile(Ct,S),Bt=H.acquireProgram(Ct,Tt),Ot.set(Tt,Bt),it.uniforms=Ct.uniforms;let zt=it.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=Y.uniform),zo(A,Ct),it.needsLights=va(A),it.lightsStateVersion=Mt,it.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=Bt,it.uniformsList=null,Bt}function xa(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Fr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function zo(A,X){let nt=Pt.get(A);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Vc(A,X,nt,it,q){X.isScene!==!0&&(X=se),y.resetTextureUnits();let K=X.fog,Mt=it.isMeshStandardMaterial?X.environment:null,Ct=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Pi,Tt=(it.isMeshStandardMaterial?v:_).get(it.envMap||Mt),Ot=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Bt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),zt=!!nt.morphAttributes.position,Ht=!!nt.morphAttributes.normal,re=!!nt.morphAttributes.color,Te=Ri;it.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Te=S.toneMapping);let je=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ce=je!==void 0?je.length:0,jt=Pt.get(it),Oi=p.state.lights;if(pt===!0&&(At===!0||A!==M)){let jn=A===M&&it.id===E;Y.setState(it,A,jn)}let Ie=!1;it.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Oi.state.version||jt.outputColorSpace!==Ct||q.isBatchedMesh&&jt.batching===!1||!q.isBatchedMesh&&jt.batching===!0||q.isBatchedMesh&&jt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&jt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&jt.instancing===!1||!q.isInstancedMesh&&jt.instancing===!0||q.isSkinnedMesh&&jt.skinning===!1||!q.isSkinnedMesh&&jt.skinning===!0||q.isInstancedMesh&&jt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&jt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&jt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&jt.instancingMorph===!1&&q.morphTexture!==null||jt.envMap!==Tt||it.fog===!0&&jt.fog!==K||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Y.numPlanes||jt.numIntersection!==Y.numIntersection)||jt.vertexAlphas!==Ot||jt.vertexTangents!==Bt||jt.morphTargets!==zt||jt.morphNormals!==Ht||jt.morphColors!==re||jt.toneMapping!==Te||jt.morphTargetsCount!==Ce)&&(Ie=!0):(Ie=!0,jt.__version=it.version);let ci=jt.currentProgram;Ie===!0&&(ci=ga(it,X,q));let dr=!1,Gn=!1,_a=!1,ke=ci.getUniforms(),Ei=jt.uniforms;if(Rt.useProgram(ci.program)&&(dr=!0,Gn=!0,_a=!0),it.id!==E&&(E=it.id,Gn=!0),dr||M!==A){Rt.buffers.depth.getReversed()?(wt.copy(A.projectionMatrix),qg(wt),$g(wt),ke.setValue(I,"projectionMatrix",wt)):ke.setValue(I,"projectionMatrix",A.projectionMatrix),ke.setValue(I,"viewMatrix",A.matrixWorldInverse);let ss=ke.map.cameraPosition;ss!==void 0&&ss.setValue(I,te.setFromMatrixPosition(A.matrixWorld)),Dt.logarithmicDepthBuffer&&ke.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ke.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Gn=!0,_a=!0)}if(q.isSkinnedMesh){ke.setOptional(I,q,"bindMatrix"),ke.setOptional(I,q,"bindMatrixInverse");let jn=q.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),ke.setValue(I,"boneTexture",jn.boneTexture,y))}q.isBatchedMesh&&(ke.setOptional(I,q,"batchingTexture"),ke.setValue(I,"batchingTexture",q._matricesTexture,y),ke.setOptional(I,q,"batchingIdTexture"),ke.setValue(I,"batchingIdTexture",q._indirectTexture,y),ke.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&ke.setValue(I,"batchingColorTexture",q._colorsTexture,y));let ya=nt.morphAttributes;if((ya.position!==void 0||ya.normal!==void 0||ya.color!==void 0)&&ot.update(q,nt,ci),(Gn||jt.receiveShadow!==q.receiveShadow)&&(jt.receiveShadow=q.receiveShadow,ke.setValue(I,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Ei.envMap.value=Tt,Ei.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&X.environment!==null&&(Ei.envMapIntensity.value=X.environmentIntensity),Gn&&(ke.setValue(I,"toneMappingExposure",S.toneMappingExposure),jt.needsLights&&Fo(Ei,_a),K&&it.fog===!0&&W.refreshFogUniforms(Ei,K),W.refreshMaterialUniforms(Ei,it,G,ct,p.state.transmissionRenderTarget[A.id]),Fr.upload(I,xa(jt),Ei,y)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Fr.upload(I,xa(jt),Ei,y),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ke.setValue(I,"center",q.center),ke.setValue(I,"modelViewMatrix",q.modelViewMatrix),ke.setValue(I,"normalMatrix",q.normalMatrix),ke.setValue(I,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let jn=it.uniformsGroups;for(let ss=0,rs=jn.length;ss<rs;ss++){let pf=jn[ss];O.update(pf,ci),O.bind(pf,ci)}}return ci}function Fo(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function va(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,X,nt){Pt.get(A.texture).__webglTexture=X,Pt.get(A.depthTexture).__webglTexture=nt;let it=Pt.get(A);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){let nt=Pt.get(A);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,nt=0){F=A,C=X,D=nt;let it=!0,q=null,K=!1,Mt=!1;if(A){let Tt=Pt.get(A);if(Tt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(I.FRAMEBUFFER,null),it=!1;else if(Tt.__webglFramebuffer===void 0)y.setupRenderTarget(A);else if(Tt.__hasExternalTextures)y.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let zt=A.depthTexture;if(Tt.__boundDepthTexture!==zt){if(zt!==null&&Pt.has(zt)&&(A.width!==zt.image.width||A.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(A)}}let Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Mt=!0);let Bt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[X])?q=Bt[X][nt]:q=Bt[X],K=!0):A.samples>0&&y.useMultisampledRTT(A)===!1?q=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?q=Bt[nt]:q=Bt,P.copy(A.viewport),$.copy(A.scissor),V=A.scissorTest}else P.copy(Nt).multiplyScalar(G).floor(),$.copy(Zt).multiplyScalar(G).floor(),V=Vt;if(Rt.bindFramebuffer(I.FRAMEBUFFER,q)&&it&&Rt.drawBuffers(A,q),Rt.viewport(P),Rt.scissor($),Rt.setScissorTest(V),K){let Tt=Pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Tt.__webglTexture,nt)}else if(Mt){let Tt=Pt.get(A.texture),Ot=X||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.__webglTexture,nt||0,Ot)}E=-1},this.readRenderTargetPixels=function(A,X,nt,it,q,K,Mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){Rt.bindFramebuffer(I.FRAMEBUFFER,Ct);try{let Tt=A.texture,Ot=Tt.format,Bt=Tt.type;if(!Dt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-it&&nt>=0&&nt<=A.height-q&&I.readPixels(X,nt,it,q,mt.convert(Ot),mt.convert(Bt),K)}finally{let Tt=F!==null?Pt.get(F).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(A,X,nt,it,q,K,Mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){let Tt=A.texture,Ot=Tt.format,Bt=Tt.type;if(!Dt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-it&&nt>=0&&nt<=A.height-q){Rt.bindFramebuffer(I.FRAMEBUFFER,Ct);let zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.bufferData(I.PIXEL_PACK_BUFFER,K.byteLength,I.STREAM_READ),I.readPixels(X,nt,it,q,mt.convert(Ot),mt.convert(Bt),0);let Ht=F!==null?Pt.get(F).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,Ht);let re=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xg(I,re,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,K),I.deleteBuffer(zt),I.deleteSync(re),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,nt=0){A.isTexture!==!0&&(La("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);let it=Math.pow(2,-nt),q=Math.floor(A.image.width*it),K=Math.floor(A.image.height*it),Mt=X!==null?X.x:0,Ct=X!==null?X.y:0;y.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,nt,0,0,Mt,Ct,q,K),Rt.unbindTexture()},this.copyTextureToTexture=function(A,X,nt=null,it=null,q=0){A.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,A=arguments[1],X=arguments[2],q=arguments[3]||0,nt=null);let K,Mt,Ct,Tt,Ot,Bt,zt,Ht,re,Te=A.isCompressedTexture?A.mipmaps[q]:A.image;nt!==null?(K=nt.max.x-nt.min.x,Mt=nt.max.y-nt.min.y,Ct=nt.isBox3?nt.max.z-nt.min.z:1,Tt=nt.min.x,Ot=nt.min.y,Bt=nt.isBox3?nt.min.z:0):(K=Te.width,Mt=Te.height,Ct=Te.depth||1,Tt=0,Ot=0,Bt=0),it!==null?(zt=it.x,Ht=it.y,re=it.z):(zt=0,Ht=0,re=0);let je=mt.convert(X.format),Ce=mt.convert(X.type),jt;X.isData3DTexture?(y.setTexture3D(X,0),jt=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(y.setTexture2DArray(X,0),jt=I.TEXTURE_2D_ARRAY):(y.setTexture2D(X,0),jt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let Oi=I.getParameter(I.UNPACK_ROW_LENGTH),Ie=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ci=I.getParameter(I.UNPACK_SKIP_PIXELS),dr=I.getParameter(I.UNPACK_SKIP_ROWS),Gn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Te.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Te.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Tt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ot),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bt);let _a=A.isDataArrayTexture||A.isData3DTexture,ke=X.isDataArrayTexture||X.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Ei=Pt.get(A),ya=Pt.get(X),jn=Pt.get(Ei.__renderTarget),ss=Pt.get(ya.__renderTarget);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,jn.__webglFramebuffer),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ss.__webglFramebuffer);for(let rs=0;rs<Ct;rs++)_a&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,q,Bt+rs),A.isDepthTexture?(ke&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(X).__webglTexture,q,re+rs),I.blitFramebuffer(Tt,Ot,K,Mt,zt,Ht,K,Mt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ke?I.copyTexSubImage3D(jt,q,zt,Ht,re+rs,Tt,Ot,K,Mt):I.copyTexSubImage2D(jt,q,zt,Ht,re+rs,Tt,Ot,K,Mt);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ke?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(jt,q,zt,Ht,re,K,Mt,Ct,je,Ce,Te.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(jt,q,zt,Ht,re,K,Mt,Ct,je,Te.data):I.texSubImage3D(jt,q,zt,Ht,re,K,Mt,Ct,je,Ce,Te):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,q,zt,Ht,K,Mt,je,Ce,Te.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,q,zt,Ht,Te.width,Te.height,je,Te.data):I.texSubImage2D(I.TEXTURE_2D,q,zt,Ht,K,Mt,je,Ce,Te);I.pixelStorei(I.UNPACK_ROW_LENGTH,Oi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ie),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ci),I.pixelStorei(I.UNPACK_SKIP_ROWS,dr),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gn),q===0&&X.generateMipmaps&&I.generateMipmap(jt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(A,X,nt=null,it=null,q=0){return A.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,A=arguments[2],X=arguments[3],q=arguments[4]||0),La('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,nt,it,q)},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?y.setTextureCube(A,0):A.isData3DTexture?y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?y.setTexture2DArray(A,0):y.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){C=0,D=0,F=null,Rt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var $r=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Eu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new B,Ll=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xa=class extends Ji{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,Ta=new B,Rr=new B,Cr=new B,Ir=new yt,Ea=new yt,rm=new ae,rl=new B,Aa=new B,al=new B,mp=new yt,gh=new yt,gp=new yt,Dl=class extends Ln{constructor(t=new Xa){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eu(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Ll(i,3,0,!1)),Ar.setAttribute("uv",new Ll(i,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),rm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ol(rl.set(-.5,-.5,0),Cr,a,Rr,s,r),ol(Aa.set(.5,-.5,0),Cr,a,Rr,s,r),ol(al.set(.5,.5,0),Cr,a,Rr,s,r),mp.set(0,0),gh.set(1,0),gp.set(1,1);let o=t.ray.intersectTriangle(rl,Aa,al,!1,Ta);if(o===null&&(ol(Aa.set(-.5,.5,0),Cr,a,Rr,s,r),gh.set(0,1),o=t.ray.intersectTriangle(rl,al,Aa,!1,Ta),o===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:ds.getInterpolation(Ta,rl,Aa,al,mp,gh,gp,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ol(n,t,e,i,s,r){Ir.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ea.x=r*Ir.x-s*Ir.y,Ea.y=s*Ir.x+r*Ir.y):Ea.copy(Ir),n.copy(t),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(rm)}var xp=new B,vp=new _e,_p=new _e,VM=new B,yp=new ae,ll=new B,xh=new kn,Mp=new ae,vh=new Gr,Ul=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vf,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ll),this.boundingSphere.expandByPoint(ll)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),t.ray.intersectsSphere(xh)!==!1&&(Mp.copy(s).invert(),vh.copy(t.ray).applyMatrix4(Mp),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;vp.fromBufferAttribute(s.attributes.skinIndex,t),_p.fromBufferAttribute(s.attributes.skinWeight,t),xp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=_p.getComponent(r);if(a!==0){let o=vp.getComponent(r);yp.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(VM.copy(xp).applyMatrix4(yp),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},qa=class extends Ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},vs=class extends fn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=$n,h=$n,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bp=new ae,HM=new ae,Nl=class n{constructor(t=[],e=[]){this.uuid=gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ae;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:HM;bp.multiplyMatrices(o,e[r]),bp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new vs(e,t,t,On,qn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new qa),this.bones.push(a),this.boneInverses.push(new ae().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},zl=class extends ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new ae,Sp=new ae,cl=[],wp=new Ci,GM=new ae,Ra=new ce,Ca=new kn,Fl=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,GM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),wp.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),Ca.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),t.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Sp.multiplyMatrices(i,Pr),Ra.matrixWorld=Sp,Ra.raycast(t,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=r,l.object=this,e.push(l)}cl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,Qu,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $a=class extends Ji{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ol=new B,Bl=new B,Tp=new ae,Ia=new Gr,hl=new kn,_h=new B,Ep=new B,kl=class extends Ln{constructor(t=new Fe,e=new $a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ol.fromBufferAttribute(e,s-1),Bl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ol.distanceTo(Bl);t.setAttribute("lineDistance",new ye(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;Tp.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(Tp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),b=h.getX(x+1),w=ul(this,t,Ia,l,p,b);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=ul(this,t,Ia,l,x,m);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=ul(this,t,Ia,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ul(this,t,Ia,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ul(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ol.fromBufferAttribute(a,s),Bl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ol,Bl,_h,Ep)>i)return;_h.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_h);if(!(l<t.near||l>t.far))return{distance:l,point:Ep.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Ws=class extends fn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new B,s=[],r=[],a=[],o=new B,l=new ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(on(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(on(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ya=class extends ti{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Au=class extends Ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rd(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var dl=new B,yh=new rd,Mh=new rd,bh=new rd,Ru=class extends ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(dl.subVectors(s[0],s[1]).add(s[0]),c=dl);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),yh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Mh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),bh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Mh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(yh.calc(l),Mh.calc(l),bh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ap(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function WM(n,t){let e=1-n;return e*e*t}function XM(n,t){return 2*(1-n)*n*t}function qM(n,t){return n*n*t}function Fa(n,t,e,i){return WM(n,t)+XM(n,e)+qM(n,i)}function $M(n,t){let e=1-n;return e*e*e*t}function YM(n,t){let e=1-n;return 3*e*e*n*t}function ZM(n,t){return 3*(1-n)*n*n*t}function JM(n,t){return n*n*n*t}function Oa(n,t,e,i,s){return $M(n,t)+YM(n,e)+ZM(n,i)+JM(n,s)}var Vl=class extends ti{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cu=class extends ti{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y),Oa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends ti{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Iu=class extends ti{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends ti{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Fa(t,s.x,r.x,a.x),Fa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pu=class extends ti{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Fa(t,s.x,r.x,a.x),Fa(t,s.y,r.y,a.y),Fa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Ap(o,l.x,c.x,h.x,u.x),Ap(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:Au,CatmullRomCurve3:Ru,CubicBezierCurve:Vl,CubicBezierCurve3:Cu,EllipseCurve:Ya,LineCurve:Hl,LineCurve3:Iu,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:Pu,SplineCurve:Wl}),Du=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Lu[s.type]().fromJSON(s))}return this}},Xs=class extends Du{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Hl(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Gl(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Vl(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Wl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ya(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Za=class n extends Fe{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,f=new yt,d=new B,g=new B,x=new B,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let b=0;b<=e;b++){let w=i+b*h*s,S=Math.sin(w),N=Math.cos(w);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*S,u.y=t[C].y,u.z=t[C].x*N,a.push(u.x,u.y,u.z),f.x=b/e,f.y=C/(t.length-1),o.push(f.x,f.y);let D=l[3*C+0]*S,F=l[3*C+1],E=l[3*C+0]*N;c.push(D,F,E)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let S=w+b*t.length,N=S,C=S+t.length,D=S+t.length+1,F=S+1;r.push(N,C,F),r.push(D,F,C)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var qs=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xl=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;b(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(d,2));function b(){let S=new B,N=new B,C=0,D=(e-t)/i;for(let F=0;F<=r;F++){let E=[],M=F/r,P=M*(e-t)+t;for(let $=0;$<=s;$++){let V=$/s,Z=V*l+o,rt=Math.sin(Z),j=Math.cos(Z);N.x=P*rt,N.y=-M*i+m,N.z=P*j,u.push(N.x,N.y,N.z),S.set(rt,D,j).normalize(),f.push(S.x,S.y,S.z),d.push(V,1-M),E.push(g++)}x.push(E)}for(let F=0;F<s;F++)for(let E=0;E<r;E++){let M=x[E][F],P=x[E+1][F],$=x[E+1][F+1],V=x[E][F+1];(t>0||E!==0)&&(h.push(M,P,V),C+=3),(e>0||E!==r-1)&&(h.push(P,$,V),C+=3)}c.addGroup(p,C,0),p+=C}function w(S){let N=g,C=new yt,D=new B,F=0,E=S===!0?t:e,M=S===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let $=0;$<=s;$++){let Z=$/s*l+o,rt=Math.cos(Z),j=Math.sin(Z);D.x=E*j,D.y=m*M,D.z=E*rt,u.push(D.x,D.y,D.z),f.push(0,M,0),C.x=rt*.5+.5,C.y=j*.5*M+.5,d.push(C.x,C.y),g++}for(let $=0;$<s;$++){let V=N+$,Z=P+$;S===!0?h.push(Z,Z+1,V):h.push(Z+1,Z,V),F+=3}c.addGroup(p,F,S===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $s=class extends Xs{constructor(t){super(t),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Xs().fromJSON(s))}return this}},KM={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=am(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(i&&(r=n1(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ja(r,a,e,o,l,d,0),a}};function am(n,t,e,i,s){let r,a;if(s===f1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Rp(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Rp(r,n[r],n[r+1],a);return a&&ec(a,a.next)&&(ja(a),a=a.next),a}function Ys(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ec(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ja(n,t,e,i,s,r,a){if(!n)return;!a&&r&&o1(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?QM(n,i,s,r):jM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ja(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=t1(Ys(n),t,e),Ja(n,t,e,i,s,r,2)):a===2&&e1(n,t,e,i,s,r):Ja(Ys(n),t,e,i,s,r,1);break}}}function jM(n){let t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Dr(s,o,r,l,a,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function QM(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Uu(d,g,t,e,i),b=Uu(x,m,t,e,i),w=n.prevZ,S=n.nextZ;for(;w&&w.z>=p&&S&&S.z<=b;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Dr(o,h,l,u,c,f,w.x,w.y)&&Xe(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Dr(o,h,l,u,c,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Dr(o,h,l,u,c,f,w.x,w.y)&&Xe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=b;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Dr(o,h,l,u,c,f,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function t1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ec(s,r)&&om(s,i,i.next,r)&&Ka(s,r)&&Ka(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ja(i),ja(i.next),i=n=r),i=i.next}while(i!==n);return Ys(i)}function e1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&h1(a,o)){let l=lm(a,o);a=Ys(a,a.next),l=Ys(l,l.next),Ja(a,t,e,i,s,r,0),Ja(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function n1(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=am(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(c1(c));for(s.sort(i1),r=0;r<s.length;r++)e=s1(s[r],e);return e}function i1(n,t){return n.x-t.x}function s1(n,t){let e=r1(n,t);if(!e)return t;let i=lm(e,n);return Ys(i,i.next),Ys(e,e.next)}function r1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Dr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Ka(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&a1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function a1(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function o1(n,t,e,i){let s=n;do s.z===0&&(s.z=Uu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,l1(s)}function l1(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function Uu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function c1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Dr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function h1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!u1(n,t)&&(Ka(n,t)&&Ka(t,n)&&d1(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||ec(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ec(n,t){return n.x===t.x&&n.y===t.y}function om(n,t,e,i){let s=pl(Xe(n,t,e)),r=pl(Xe(n,t,i)),a=pl(Xe(e,i,n)),o=pl(Xe(e,i,t));return!!(s!==r&&a!==o||s===0&&fl(n,e,t)||r===0&&fl(n,i,t)||a===0&&fl(e,n,i)||o===0&&fl(e,t,i))}function fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pl(n){return n>0?1:n<0?-1:0}function u1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&om(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ka(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function d1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function lm(n,t){let e=new Nu(n.i,n.x,n.y),i=new Nu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Rp(n,t,e,i){let s=new Nu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function f1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ps=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Cp(t),Ip(i,t);let a=t.length;e.forEach(Cp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ip(i,e[l]);let o=KM.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ip(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ql=class n extends Fe{constructor(t=new $s([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:p1,w,S=!1,N,C,D,F;p&&(w=p.getSpacedPoints(h),S=!0,f=!1,N=p.computeFrenetFrames(h,!1),C=new B,D=new B,F=new B),f||(m=0,d=0,g=0,x=0);let E=o.extractPoints(c),M=E.shape,P=E.holes;if(!ps.isClockWise(M)){M=M.reverse();for(let lt=0,vt=P.length;lt<vt;lt++){let I=P[lt];ps.isClockWise(I)&&(P[lt]=I.reverse())}}let V=ps.triangulateShape(M,P),Z=M;for(let lt=0,vt=P.length;lt<vt;lt++){let I=P[lt];M=M.concat(I)}function rt(lt,vt,I){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(vt,I)}let j=M.length,ct=V.length;function G(lt,vt,I){let kt,xt,Dt,Rt=lt.x-vt.x,Et=lt.y-vt.y,Pt=I.x-lt.x,y=I.y-lt.y,_=Rt*Rt+Et*Et,v=Rt*y-Et*Pt;if(Math.abs(v)>Number.EPSILON){let T=Math.sqrt(_),L=Math.sqrt(Pt*Pt+y*y),U=vt.x-Et/T,H=vt.y+Rt/T,W=I.x-y/L,R=I.y+Pt/L,at=((W-U)*y-(R-H)*Pt)/(Rt*y-Et*Pt);kt=U+Rt*at-lt.x,xt=H+Et*at-lt.y;let Y=kt*kt+xt*xt;if(Y<=2)return new yt(kt,xt);Dt=Math.sqrt(Y/2)}else{let T=!1;Rt>Number.EPSILON?Pt>Number.EPSILON&&(T=!0):Rt<-Number.EPSILON?Pt<-Number.EPSILON&&(T=!0):Math.sign(Et)===Math.sign(y)&&(T=!0),T?(kt=-Et,xt=Rt,Dt=Math.sqrt(_)):(kt=Rt,xt=Et,Dt=Math.sqrt(_/2))}return new yt(kt/Dt,xt/Dt)}let _t=[];for(let lt=0,vt=Z.length,I=vt-1,kt=lt+1;lt<vt;lt++,I++,kt++)I===vt&&(I=0),kt===vt&&(kt=0),_t[lt]=G(Z[lt],Z[I],Z[kt]);let Lt=[],Nt,Zt=_t.concat();for(let lt=0,vt=P.length;lt<vt;lt++){let I=P[lt];Nt=[];for(let kt=0,xt=I.length,Dt=xt-1,Rt=kt+1;kt<xt;kt++,Dt++,Rt++)Dt===xt&&(Dt=0),Rt===xt&&(Rt=0),Nt[kt]=G(I[kt],I[Dt],I[Rt]);Lt.push(Nt),Zt=Zt.concat(Nt)}for(let lt=0;lt<m;lt++){let vt=lt/m,I=d*Math.cos(vt*Math.PI/2),kt=g*Math.sin(vt*Math.PI/2)+x;for(let xt=0,Dt=Z.length;xt<Dt;xt++){let Rt=rt(Z[xt],_t[xt],kt);wt(Rt.x,Rt.y,-I)}for(let xt=0,Dt=P.length;xt<Dt;xt++){let Rt=P[xt];Nt=Lt[xt];for(let Et=0,Pt=Rt.length;Et<Pt;Et++){let y=rt(Rt[Et],Nt[Et],kt);wt(y.x,y.y,-I)}}}let Vt=g+x;for(let lt=0;lt<j;lt++){let vt=f?rt(M[lt],Zt[lt],Vt):M[lt];S?(D.copy(N.normals[0]).multiplyScalar(vt.x),C.copy(N.binormals[0]).multiplyScalar(vt.y),F.copy(w[0]).add(D).add(C),wt(F.x,F.y,F.z)):wt(vt.x,vt.y,0)}for(let lt=1;lt<=h;lt++)for(let vt=0;vt<j;vt++){let I=f?rt(M[vt],Zt[vt],Vt):M[vt];S?(D.copy(N.normals[lt]).multiplyScalar(I.x),C.copy(N.binormals[lt]).multiplyScalar(I.y),F.copy(w[lt]).add(D).add(C),wt(F.x,F.y,F.z)):wt(I.x,I.y,u/h*lt)}for(let lt=m-1;lt>=0;lt--){let vt=lt/m,I=d*Math.cos(vt*Math.PI/2),kt=g*Math.sin(vt*Math.PI/2)+x;for(let xt=0,Dt=Z.length;xt<Dt;xt++){let Rt=rt(Z[xt],_t[xt],kt);wt(Rt.x,Rt.y,u+I)}for(let xt=0,Dt=P.length;xt<Dt;xt++){let Rt=P[xt];Nt=Lt[xt];for(let Et=0,Pt=Rt.length;Et<Pt;Et++){let y=rt(Rt[Et],Nt[Et],kt);S?wt(y.x,y.y+w[h-1].y,w[h-1].x+I):wt(y.x,y.y,u+I)}}}et(),pt();function et(){let lt=s.length/3;if(f){let vt=0,I=j*vt;for(let kt=0;kt<ct;kt++){let xt=V[kt];Gt(xt[2]+I,xt[1]+I,xt[0]+I)}vt=h+m*2,I=j*vt;for(let kt=0;kt<ct;kt++){let xt=V[kt];Gt(xt[0]+I,xt[1]+I,xt[2]+I)}}else{for(let vt=0;vt<ct;vt++){let I=V[vt];Gt(I[2],I[1],I[0])}for(let vt=0;vt<ct;vt++){let I=V[vt];Gt(I[0]+j*h,I[1]+j*h,I[2]+j*h)}}i.addGroup(lt,s.length/3-lt,0)}function pt(){let lt=s.length/3,vt=0;At(Z,vt),vt+=Z.length;for(let I=0,kt=P.length;I<kt;I++){let xt=P[I];At(xt,vt),vt+=xt.length}i.addGroup(lt,s.length/3-lt,1)}function At(lt,vt){let I=lt.length;for(;--I>=0;){let kt=I,xt=I-1;xt<0&&(xt=lt.length-1);for(let Dt=0,Rt=h+m*2;Dt<Rt;Dt++){let Et=j*Dt,Pt=j*(Dt+1),y=vt+kt+Et,_=vt+xt+Et,v=vt+xt+Pt,T=vt+kt+Pt;te(y,_,v,T)}}}function wt(lt,vt,I){l.push(lt),l.push(vt),l.push(I)}function Gt(lt,vt,I){Wt(lt),Wt(vt),Wt(I);let kt=s.length/3,xt=b.generateTopUV(i,s,kt-3,kt-2,kt-1);se(xt[0]),se(xt[1]),se(xt[2])}function te(lt,vt,I,kt){Wt(lt),Wt(vt),Wt(kt),Wt(vt),Wt(I),Wt(kt);let xt=s.length/3,Dt=b.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);se(Dt[0]),se(Dt[1]),se(Dt[3]),se(Dt[1]),se(Dt[2]),se(Dt[3])}function Wt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function se(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return m1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lu[s.type]().fromJSON(s)),new n(i,t.options)}},p1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-u),new yt(f,1-g),new yt(x,1-p)]:[new yt(o,1-l),new yt(h,1-u),new yt(d,1-g),new yt(m,1-p)]}};function m1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zs=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new B,g=new yt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let b=p+m,w=b,S=b+i+1,N=b+i+2,C=b+1;o.push(w,S,C),o.push(S,N,C)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$l=class n extends Fe{constructor(t=new $s([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;ps.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];ps.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=ps.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],w=b[0]+u,S=b[1]+u,N=b[2]+u;i.push(w,S,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return g1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function g1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Qa=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,f=new B,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],w=p/i,S=0;p===0&&a===0?S=.5/e:p===i&&l===Math.PI&&(S=-.5/e);for(let N=0;N<=e;N++){let C=N/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+S,1-w),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let w=h[p][b+1],S=h[p][b],N=h[p+1][b],C=h[p+1][b+1];(p!==0||a>0)&&d.push(w,S,C),(p!==i-1||l<Math.PI)&&d.push(S,N,C)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yl=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;a.push(x,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var to=class extends Ji{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yp,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Js=class extends to{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ml(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function x1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zu=class extends Yr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_f,endingEnd:_f}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yf:r=t,o=2*e-i;break;case Mf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yf:a=t,l=2*i-e;break;case Mf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,S=d*m-d*x;for(let N=0;N!==o;++N)r[N]=p*a[h+N]+b*a[c+N]+w*a[l+N]+S*a[u+N];return r}},Fu=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ou=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ml(e,this.TimeBufferType),this.values=ml(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ml(t.times,Array),values:ml(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bl:e=this.InterpolantFactoryMethodDiscrete;break;case lu:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return lu;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&x1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=lu;var Ks=class extends vi{constructor(t,e,i){super(t,e,i)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=bl;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Bu=class extends vi{};Bu.prototype.ValueTypeName="color";var ku=class extends vi{};ku.prototype.ValueTypeName="number";var Vu=class extends Yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zl=class extends vi{InterpolantFactoryMethodLinear(t){return new Vu(this.times,this.values,this.getValueSize(),t)}};Zl.prototype.ValueTypeName="quaternion";Zl.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends vi{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=bl;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Hu=class extends vi{};Hu.prototype.ValueTypeName="vector";var Gu=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},v1=new Gu,Wu=class{constructor(t){this.manager=t!==void 0?t:v1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xu=class extends Ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Sh=new ae,Pp=new B,Lp=new B,qu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Pp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pp),Lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lp),e.updateMatrixWorld(),Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dp=new ae,Pa=new B,wh=new B,$u=class extends qu{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Pa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Pa),wh.copy(i.position),wh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(wh),i.updateMatrixWorld(),s.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Dp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dp)}},Jl=class extends Xu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var ad="\\[\\]\\.:\\/",_1=new RegExp("["+ad+"]","g"),od="[^"+ad+"]",y1="[^"+ad.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",od),b1=/(WCOD+)?/.source.replace("WCOD",y1),S1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),w1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),T1=new RegExp("^"+M1+b1+S1+w1+"$"),E1=["material","materials","bones","map"],Yu=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(t){let e=T1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);E1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Yu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $b=new Float32Array(1);var Up=new ae,Kl=class{constructor(t,e,i=0,s=1/0){this.ray=new Gr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Up.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Up),this}intersectObject(t,e=!0,i=[]){return Zu(t,this,i,e),i.sort(Np),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zu(t[s],this,i,e);return i.sort(Np),i}};function Np(n,t){return n.distance-t.distance}function Zu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Zu(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var A1=n=>{let t=1-1.088*Math.min(n,8)/64;for(let e=0;e<6;e++)t*=t;return .009951+.108*t},ic={wide:{corner:.13,side:.142},normal:{corner:.115,side:.128},tight:{corner:.107,side:.12}},Li=(n,t,e=0,i=0)=>Math.sqrt(n*n+t*t+e*e+i*i),nc=n=>Math.round(n*1e6)/1e6,ld={};function Ki(n="normal"){if(ld[n])return ld[n];let t=ic[n]||ic.normal,e=t.corner/Math.SQRT2,i=t.side/2,s=[],r=[],a=.06,o=38*Math.PI/180,l=74*Math.PI/180,c=nc(Math.cos(o)*a),h=nc(Math.sin(o)*a),u=nc(Math.cos(l)*.05),f=nc(Math.sin(l)*.05),d=b=>{r.push(b);for(let w=0;w<3;w++)s.push([...b[w],...b[w+1]])};for(let b of[-1,1])for(let w of[-1,1])d([[w*(i-u),b*(.56+f)],[w*i,b*.56],[w*(1.12-e),b*.56],[w*(1.12-e+c),b*(.56+h)]]);for(let b of[-1,1])d([[b*(1.12+h),-(.56-e+c)],[b*1.12,-(.56-e)],[b*1.12,.56-e],[b*(1.12+h),.56-e+c]]);let g=.0555,x=t.side*.45,m=(.042+g)/Math.SQRT2-e/2,p=[];for(let b of[-1,0,1])for(let w of[-1,1])p.push(b?{x:b*(1.12+m),z:w*(.56+m),r:g,mx:b*(1.12-e/2),mz:w*(.56-e/2)}:{x:0,z:w*(.56+x+.005),r:x,mx:0,mz:w*.56});return ld[n]={segs:s,cush:r,pockets:p,size:n,m:e,s:i}}var Qe=(n,t,e,i=0)=>({id:n,x:t,z:e,out:i});function tr(n,t,e=0,i=0,s=0){let r=Math.cos(n),a=Math.sin(n),o=Math.cos(s),l=Math.sin(s),c=[r*o,-l,a*o],h=[-a,0,r],u=[r*l,o,a*l],f=Math.sqrt(Math.max(0,1-e*e-i*i)),d=[0,1,2].map(x=>e*h[x]+i*u[x]-f*c[x]),g=5*t/(2*.028575);return{vx:r*t*o,vz:a*t*o,wx:g*(d[1]*c[2]-d[2]*c[1]),wy:g*(d[2]*c[0]-d[0]*c[2]),wz:g*(d[0]*c[1]-d[1]*c[0])}}var R1=([n,t,e])=>n===e?n>0?"X+":"X-":t>0?"Z+":"Z-",no=8;function _i(n,t,e,i={}){let s=Ki(e),r=n.length,a=!i.fast,o=n.map(N=>({id:N.id,x:N.x,z:N.z,y:0,out:N.out,vx:0,vz:0,wx:0,wy:0,wz:0,q:N.q?[...N.q]:[0,0,0,1],fall:0,live:!1})),l=o.find(N=>N.id===0),c=[],h=[],u=[],f=new Set,d=null,g=0,x=null,m=!1;Object.assign(l,t.s||tr(t.ang,t.v,t.a,t.b,t.el)),l.live=!0;let p=()=>{let N=new Float32Array(r*no);o.forEach((C,D)=>{N.set([C.x,C.y,C.z,...C.q,C.out&&!C.fall?1:0],D*no)}),h.push(N)};a&&p();let b=0,w=1/60,S=i.max||60;for(;b<S;){let N=0,C=!1;for(let E of o)if(E.live){C=!0;let M=E.vx*E.vx+E.vz*E.vz;M>N&&(N=M)}if(!C&&!o.some(E=>E.fall))break;let D=N>9?3:1,F=.001/D;for(let E=0;E<D;E++){for(let M of o)M.live&&C1(M,F);for(let M of o){if(!M.live||M.out)continue;if(Math.abs(M.x)>1.12-.028575||Math.abs(M.z)>.56-.028575){let $=null;for(let V of s.pockets)(M.x-V.x)**2+(M.z-V.z)**2<V.r*V.r&&($=V);if(!$&&(Math.abs(M.x)>1.12+.07||Math.abs(M.z)>.56+.09)&&($=s.pockets.reduce((V,Z)=>Li(M.x-V.x,M.z-V.z)<Li(M.x-Z.x,M.z-Z.z)?V:Z)),$){M.out=1,M.fall=1e-6,M.px=$.x,M.pz=$.z,u.push({id:M.id,p:s.pockets.indexOf($),t:b}),c.push({t:b,k:"pot",v:Li(M.vx,M.vz)});continue}for(let V=0;V<s.segs.length;V++){let Z=I1(M,s.segs[V]);Z>0&&(Z>.03&&c.push({t:b,k:"rail",v:Z,id:M.id,w:R1(s.segs[V-V%3+1])}),f.add(M.id),d&&(m=!0))}}}for(let M=0;M<r;M++){let P=o[M];if(!P.out)for(let $=M+1;$<r;$++){let V=o[$];if(V.out||!P.live&&!V.live)continue;let Z=V.x-P.x,rt=V.z-P.z,j=Z*Z+rt*rt;if(j>=4*.028575*.028575||j===0)continue;let ct=U1(P,V,Z,rt,Math.sqrt(j),F,o);if(ct>0&&(ct>.02&&c.push({t:b,k:"ball",v:ct,a:P.id,b:V.id}),!d&&(P===l||V===l))){d=P===l?V.id:P.id,g=b;let G=P===l?V:P;if((G.vx||G.vz)&&(x=Math.atan2(G.vz,G.vx)),i.stop)return{dir:x}}}}for(let M of o)M.fall&&(M.fall+=F,M.x+=M.vx*F,M.z+=M.vz*F,M.vx+=((M.px-M.x)*60-M.vx*9)*F,M.vz+=((M.pz-M.z)*60-M.vz*9)*F,M.y=-Math.min(.17,4.9*M.fall*M.fall),cm(M,F),M.fall>.3&&(M.fall=0,M.live=!1,M.vx=M.vz=0));b+=F}if(a)for(;b>=w;)p(),w+=1/60}return a&&p(),{balls:o.map(N=>({id:N.id,x:N.x,z:N.z,out:N.out,q:N.q})),frames:h,ev:c,first:d,firstT:g,dir:x,potted:u,rails:[...f],railAfter:m,t:b}}function cm(n,t){let[e,i,s,r]=n.q,a=t/2,o=n.wx*a,l=n.wy*a,c=n.wz*a,h=e+o*r+l*s-c*i,u=i+l*r+c*e-o*s,f=s+c*r+o*i-l*e,d=r-o*e-l*i-c*s,g=1/Li(h,u,f,d);n.q[0]=h*g,n.q[1]=u*g,n.q[2]=f*g,n.q[3]=d*g}function C1(n,t){if(n.out)return;let e=n.vx+n.wz*.028575,i=n.vz-n.wx*.028575,s=Li(e,i);if(s>1e-4){let a=Math.min(1.9620000000000002*t,s*2/7),o=-e/s*a,l=-i/s*a;n.vx+=o,n.vz+=l,n.wz+=5*o/(2*.028575),n.wx-=5*l/(2*.028575)}if(s<.01){let a=Li(n.vx,n.vz),o=.013*9.81*t;if(a<=o)n.vx=n.vz=n.wx=n.wz=0;else{let l=1-o/a;n.vx*=l,n.vz*=l,n.wz=-n.vx/.028575,n.wx=n.vz/.028575}}let r=11*t;n.wy=Math.abs(n.wy)<=r?0:n.wy-Math.sign(n.wy)*r,n.x+=n.vx*t,n.z+=n.vz*t,cm(n,t),!n.vx&&!n.vz&&!n.wx&&!n.wz&&!n.wy&&(n.live=!1)}function I1(n,[t,e,i,s]){let r=i-t,a=s-e,o=Math.max(0,Math.min(1,((n.x-t)*r+(n.z-e)*a)/(r*r+a*a))),l=n.x-t-o*r,c=n.z-e-o*a,h=Li(l,c);if(h>=.028575||h===0)return 0;let u=l/h,f=c/h;n.x+=u*(.028575-h),n.z+=f*(.028575-h);let d=n.vx*u+n.vz*f;if(d>=0)return 0;let g=n.vx*f-n.vz*u,x=-d,m=n.wx*f-n.wz*u,p=-(n.wx*u+n.wz*f),b=n.wy,w=2*.635-1,S=Math.sqrt(1-w*w),N=x/90,C=5/(2*.028575),D=.8-.02*Math.max(0,x-2.5),F=0,E=-1;for(let M=0;M<1200;M++){let P=g+p*.028575*w-b*.028575*S,$=-x*w+m*.028575,V=Math.sqrt(P*P+$*$)||1,Z=g-p*.028575,rt=x+m*.028575,j=Math.sqrt(Z*Z+rt*rt)||1,ct=.14*P/V,G=.14*$/V,_t=Math.max(0,w+G*S),Lt=.2*Z/j*_t,Nt=.2*rt/j*_t,Zt=x;if(g-=(ct+Lt)*N,x-=(S-w*G+Nt)*N,m-=C*(G+Nt)*N,p-=C*(ct*w-Lt)*N,b+=C*ct*S*N,F+=Math.abs(Zt+x)/2*S*N,E<0&&x<=0)E=F*D*D,F=0;else if(E>=0&&F>=E)break}return n.vx=g*f-x*u,n.vz=-g*u-x*f,n.wx=m*f-p*u,n.wz=-m*u-p*f,n.wy=b,-d}var P1=3e9,cd=4e-6,L1=.115;function D1(n,t,e){let i=[t,e];for(let l=0;l<i.length;l++)for(let c of n)!c.out&&!i.includes(c)&&(c.x-i[l].x)**2+(c.z-i[l].z)**2<(2*.028575+7e-4)**2&&i.push(c);if(i.length<3)return!1;let s=i.length,r=[],a=L1/Math.max(.15,Li(t.vx-e.vx,t.vz-e.vz));for(let l=0;l<s;l++)for(let c=l+1;c<s;c++)(i[l].x-i[c].x)**2+(i[l].z-i[c].z)**2<(2*.028575+.012)**2&&r.push([i[l],i[c]]);let o=0;for(let l=0;l<1500&&o<60;l++){let c=!1;for(let[h,u]of r){let f=u.x-h.x,d=u.z-h.z,g=f*f+d*d;if(g>=4*.028575*.028575)continue;c=!0;let x=Math.sqrt(g),m=2*.028575-x,p=f/x,b=d/x,w=(h.vx-u.vx)*p+(h.vz-u.vz)*b,S=Math.max(0,P1*m*Math.sqrt(m)*(1+a*w))*cd;h.vx-=p*S,h.vz-=b*S,u.vx+=p*S,u.vz+=b*S}for(let h of i)h.x+=h.vx*cd,h.z+=h.vz*cd;o=c?0:o+1}for(let l of i)(l.vx||l.vz)&&(l.live=!0);return!0}function U1(n,t,e,i,s,r,a){let o=t.vx-n.vx,l=t.vz-n.vz,c=o*o+l*l,h=e*o+i*l,u=0;h<0&&c>1e-8&&(u=Math.min(r,(-h-Math.sqrt(Math.max(0,h*h-c*(s*s-4*.028575*.028575))))/-c),u>0||(u=0),n.x-=n.vx*u,n.z-=n.vz*u,t.x-=t.vx*u,t.z-=t.vz*u,e=t.x-n.x,i=t.z-n.z,s=Math.sqrt(e*e+i*i));let f=e/s,d=i/s,g=Math.max(0,2*.028575-s)/2+1e-7;n.x-=f*g,n.z-=d*g,t.x+=f*g,t.z+=d*g;let x=(n.vx-t.vx)*f+(n.vz-t.vz)*d;if(x<=0)return 0;if(x>.15&&D1(a,n,t))return x;let m=(1+.93)/2*x,p=-d,b=f,w=(n.vx-t.vx)*p+(n.vz-t.vz)*b-.028575*(n.wy+t.wy),S=.028575*((n.wz+t.wz)*f-(n.wx+t.wx)*d),N=Li(w,S);if(n.vx-=f*m,n.vz-=d*m,t.vx+=f*m,t.vz+=d*m,N>1e-6){let C=Math.min(A1(N)*m,N/7),D=w/N*C,F=S/N*C,E=5/(2*.028575);n.vx-=p*D,n.vz-=b*D,t.vx+=p*D,t.vz+=b*D,n.wy+=E*D,t.wy+=E*D;let M=-E*F;n.wz+=M*f,n.wx-=M*d,t.wz+=M*f,t.wx-=M*d}return n.x+=n.vx*u,n.z+=n.vz*u,t.x+=t.vx*u,t.z+=t.vz*u,n.live=t.live=!0,x}function _s(n,t,e,i,s){let r=Math.cos(i),a=Math.sin(i),o=9,l=null;for(let u of n){if(u.out||!u.id)continue;let f=u.x-t,d=u.z-e,g=f*r+d*a;if(g<=0)continue;let x=f*f+d*d-g*g,m=4*.028575*.028575;if(x>=m)continue;let p=g-Math.sqrt(m-x);p<o&&(o=p,l=u.id)}let c=(u,f,d)=>d>0?(u-.028575-f)/d:d<0?(-u+.028575-f)/d:9,h=Math.min(c(1.12,t,r),c(.56,e,a));return l===null||h<o?{d:Math.max(0,h),id:null,x:t+r*h,z:e+a*h}:{d:o,id:l,x:t+r*o,z:e+a*o}}var sc=(n,t,e)=>Math.abs(t)<=1.12-.028575-1e-6&&Math.abs(e)<=.56-.028575-1e-6&&!n.some(i=>i.id&&!i.out&&(i.x-t)**2+(i.z-e)**2<4.04*.028575*.028575),hd=80/57.3;function ud(n,t,e,i=0,s=0){let r=-Math.cos(e),a=-Math.sin(e),o=t.x-a*-i*.028575,l=t.z+r*-i*.028575,c=.028575+s*.028575,h=.03,u=d=>.0066+.0057*Math.min(1.45,d),f=Math.min(r>0?(1.12-o)/r:r<0?(-1.12-o)/r:9,a>0?(.56-l)/a:a<0?(-.56-l)/a:9);for(let[d,g]of[[0,.0365],[.011,.0435],[.05,.0475]]){let x=Math.max(.012,f+d);x<1.45&&(h=Math.max(h,Math.atan2(g+.002+u(x)-c,x)))}for(let d of n){if(d.out||d.id===t.id)continue;let g=d.x-o,x=d.z-l,m=g*r+x*a,p=g*a-x*r;if(m<=0||m>1.5)continue;let b=(.028575+u(m)+.0015)**2-p*p;if(b<=0)continue;let w=Li(m,c-.028575);h=Math.max(h,Math.atan2(.028575-c,m)+Math.asin(Math.min(1,Math.sqrt(b)/w)))}return Math.min(hd,h)}var Jt=(n=0,t=0,e=0)=>new B(n,t,e),He=()=>new Pn,Jr=Jt(0,1,0),um=2,dd=new Map,dm=(n,t)=>{let e=dd.get(n);return e||(e=t(),dd.set(n,e),e.catch(()=>dd.delete(n))),e},md=["hips","sp1","sp2","chest","neck","head","clL","uaL","faL","twL","haL","i1","i2","m1","m2","r1","r2","p1","p2","t1","t2","clR","uaR","faR","twR","haR","thL","shL","ftL","toL","thR","shR","ftR","toR"],$t=Object.fromEntries(md.map((n,t)=>[n,t])),so=md.length,N1=md.map(n=>{let t=n.slice(-1),e=n.slice(0,2);return n==="hips"?-1:$t[{sp1:"hips",sp2:"sp1",chest:"sp2",neck:"chest",head:"neck"}[n]||{cl:"chest",ua:"cl"+t,fa:"ua"+t,tw:"fa"+t,ha:"tw"+t,th:"hips",sh:"th"+t,ft:"sh"+t,to:"ft"+t}[e]||(t==="2"?n[0]+"1":"haL")]}),gd=n=>dm("b"+n,async()=>{let t="DecompressionStream"in window,e=`img/man-${n}.bin${t?".gz":""}?v=${um}`,i=await fetch(e);if(!i.ok)throw 0;let s=await(t?new Response(i.body.pipeThrough(new DecompressionStream("gzip"))):i).arrayBuffer(),r=new Uint32Array(s,0,1)[0],a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r))),o={},l=4+r,c=()=>l+=-l&3;for(let[h,u,f]of a.parts){let d=new Fe,g=(x,m,p,b=!0)=>{d.setAttribute(x,new ze(new m(s,l,u*p),p,b)),l+=u*p*m.BYTES_PER_ELEMENT};g("position",Int16Array,3),c(),g("normal",Int8Array,3),c(),g("uv",Uint16Array,2),g("skinIndex",Uint8Array,4,!1),g("skinWeight",Uint8Array,4),g("ex",Uint8Array,4),c(),d.setIndex(new ze(new Uint16Array(s,l,f),1)),l+=f*2,c(),o[h]=d}return{...a,geo:o}}),xd=(n,t=!0)=>dm("t"+n,()=>new Promise((e,i)=>{let s=new Image;s.onload=()=>{let r=new fn(s);t&&(r.colorSpace=an),r.anisotropy=4,r.needsUpdate=!0,e(r)},s.onerror=i,s.src=`img/man-${n}.webp?v=${um}`})),yi=null,z1=()=>{if(yi)return yi;let n=128,t=new Uint8Array(n*n*4),e=(i,s)=>{i=(i+n)%n,s=(s+n)%n;let r=Math.floor(i/32),a=r%2?i%32:31-i%32;return .5+.5*Math.sin((s+a)/8*Math.PI*2)-(i%32<1?.5:0)+.25*Math.sin(i*2.4)*Math.sin(s*2.2)};for(let i=0;i<n;i++)for(let s=0;s<n;s++)t.set([e(s,i)*200+27,128+(e(s-1,i)-e(s+1,i))*60,128+(e(s,i-1)-e(s,i+1))*60,255],(i*n+s)*4);return yi=new vs(t,n,n),yi.wrapS=yi.wrapT=In,yi.magFilter=dn,yi.minFilter=Xi,yi.generateMipmaps=!0,yi.anisotropy=8,yi.needsUpdate=!0,yi},ro=(n,{tint:t=16777215,ws:e=26,sheen:i=0}={})=>{let s=new to({roughness:.9,envMapIntensity:1.25,...n}),r={uTint:{value:new ie(t)},uWv:{value:z1()},uWs:{value:e},uSh:{value:i}};return s.userData.u=r,s.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ex;varying vec4 vEx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEx=ex;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vEx;uniform vec3 uTint;uniform sampler2D uWv;uniform float uWs,uSh;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 wv_=texture2D(uWv,vMapUv*uWs).rgb;diffuseColor.rgb*=mix(vec3(1.),uTint,vEx.y)*(1.+(wv_.r-.5)*.62*vEx.w);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.2,vEx.z);`).replace("#include <normal_fragment_maps>",he.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy=mapN.xy*normalScale+(wv_.gb-.502)*.5*vEx.w;")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{float ao_=vEx.x;reflectedLight.indirectDiffuse*=ao_;reflectedLight.indirectSpecular*=ao_;reflectedLight.directDiffuse*=mix(.45,1.,ao_);reflectedLight.directSpecular*=ao_;float f_=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=(reflectedLight.indirectDiffuse*2.+vec3(.004))*f_*uSh;}`)},s.customProgramCacheKey=()=>"man",s},F1=new ae,ys=He(),Mi=He(),rc=Jt(),fd=Jt(),O1=Jt(),io=Jt(),pd=Jt(),hm=Jt(),Di=(n,t,e)=>(io.copy(t).normalize(),pd.copy(e).addScaledVector(io,-e.dot(io)).normalize(),hm.crossVectors(pd,io),n.setFromRotationMatrix(F1.makeBasis(io,hm,pd))),ac=class{constructor(t,e=[]){this.J=[...t,...e.map(s=>s.j)].map(s=>Jt(...s)),this.pa=[...N1,...e.map(s=>s.p)];let i=this.J.length;this.off=this.J.map((s,r)=>this.pa[r]<0?Jt():s.clone().sub(this.J[this.pa[r]])),this.P=this.J.map(()=>Jt()),this.R=this.J.map(()=>He()),this.bones=this.J.map(()=>{let s=new qa;return s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1,s}),this.sk=new Nl(this.bones,this.J.map(s=>new ae().makeTranslation(-s.x,-s.y,-s.z))),this.n=i,this.len=(s,r)=>this.J[$t[s]].distanceTo(this.J[$t[r]]),this.rest={};for(let s of"LR"){let r=this.off[$t["fa"+s]].clone(),a=this.J[$t["ha"+s]].clone().sub(this.J[$t["fa"+s]]),o=r.clone().cross(a).normalize();this.rest["a"+s]=[Di(He(),r,o).invert(),Di(He(),a,o).invert(),r.length(),a.length(),a.clone().normalize()];let l=this.off[$t["sh"+s]].clone(),c=this.off[$t["ft"+s]].clone(),h=Jt(1,0,0);this.rest["l"+s]=[Di(He(),l,h).invert(),Di(He(),c,h).invert(),l.length(),c.length()]}}at(t){let e=this.pa[t];return this.P[t].copy(this.off[t]).applyQuaternion(this.R[e]).add(this.P[e])}reach(t,e,i,s){let r=t==="a",a=$t[(r?"ua":"th")+e],o=$t[(r?"fa":"sh")+e],[l,c,h,u]=this.rest[t+e],f=this.at(a),d=rc.subVectors(i,f),g=d.length(),x=Math.min(g,(h+u)*.9985);d.divideScalar(g||1);let m=(h*h-u*u+x*x)/(2*x),p=Math.sqrt(Math.max(0,h*h-m*m)),b=fd.copy(s).addScaledVector(d,-s.dot(d)).normalize(),w=O1.crossVectors(b,d).normalize(),S=this.P[o].copy(f).addScaledVector(d,m).addScaledVector(b,p);return rc.multiplyScalar(x).add(f),fd.subVectors(S,f),rc.sub(S),this.R[a].copy(Di(ys,fd,w)).multiply(l),this.R[o].copy(Di(ys,rc,w)).multiply(c),g-x}twist(t){let e=this.R[$t["fa"+t]],i=$t["tw"+t],s=this.rest["a"+t][4];ys.copy(e).invert().multiply(this.R[$t["ha"+t]]);let r=ys.x*s.x+ys.y*s.y+ys.z*s.z;Mi.set(s.x*r,s.y*r,s.z*r,ys.w),Mi.length()<1e-4?Mi.identity():(Mi.normalize(),Mi.w<0&&Mi.set(-Mi.x,-Mi.y,-Mi.z,-Mi.w)),this.R[i].copy(e).multiply(ys.identity().slerp(Mi,.6)),this.at(i),this.at($t["ha"+t])}flush(){for(let t=0;t<this.n;t++)this.bones[t].matrixWorld.compose(this.P[t],this.R[t],B1)}},B1=Jt(1,1,1);var Sn=1.12+.17,wn=.56+.17,Si=-.8,k1=.047,bi=(n,t)=>{let e=Math.abs(n)-Sn,i=Math.abs(t)-wn;return e>0&&i>0?Math.hypot(e,i):Math.max(e,i)},Ms=(n,t)=>{let e=Math.abs(n[0])-Sn,i=Math.abs(n[1])-wn,s=bi(n[0],n[1]);if(s>=t)return n;if(e>0&&i>0){let r=t/(s||1);return[Math.sign(n[0])*(Sn+e*r),Math.sign(n[1])*(wn+i*r)]}return e>i?[Math.sign(n[0])*(Sn+t),n[1]]:[n[0],Math.sign(n[1])*(wn+t)]},V1=(n,t)=>Math.atan2(n,t),oc=.19,lc=.466,ao=.075,Kr=(n,t)=>Math.max(Math.abs(n)-1.12,Math.abs(t)-.56)+.012;function gm(n,t,e,i,s){let r=Math.cos(t),a=Math.sin(t),o=a,l=-r,c=(Vt,et)=>[n.x-r*Vt+o*et,n.z-a*Vt+l*et],h=c(.78,.16),u=o*.8+r*.6,f=l*.8+a*.6,d=null,g=1e9;for(let Vt=.5;Vt<1.56;Vt+=.06)for(let et=-.72;et<.94;et+=.06){if(et<.2&&et>-.46)continue;let[pt,At]=c(Vt,et),wt=bi(pt,At);if(wt<.17||wt>.9||Math.abs(pt)>2.75||Math.abs(At)>2.25)continue;let Gt=h[0]-pt,te=h[1]-At,Wt=Math.hypot(Gt,te)||1e-6,se=Math.min(1,.43/Wt),lt=pt+Gt*se,vt=At+te*se,I=Wt*(1-se),kt=lt+u*oc,xt=vt+f*oc,Dt=(lt-u*oc-n.x)*o+(vt-f*oc-n.z)*l,Rt=ao+Math.sqrt(Math.max(0,lc*lc-Wt*Wt*se*se)),Et=.17;for(;Et<.76;Et+=.02){let[L,U]=c(Et+.12,.05);if(Math.hypot(kt-L,xt-U,Rt-.06)<.472)break}let Pt=(lt-n.x)*o+(vt-n.z)*l,y=Pt>0!=et>0||Math.abs(Pt)<.02?Math.abs(et)/(Math.abs(et)+Math.abs(Pt)):1,_=ao+y*(Rt-ao)-.05-Math.tan(e)*Math.max(0,Vt+(.78-Vt)*y),v=Math.max(0,.15-_),T=(et<0?v*v*30:0)+I*I*1.6+5*(Et-.19)**2+(Math.abs(Dt)>.12?(Math.abs(Dt)-.12)**2*5:0)+.2*(1-(Gt*r+te*a)/Wt)+(et<0?.12:0)+(Wt<.42?(.42-Wt)**2*2.5:0)+.12*(et-.27)**2+.05*(wt-.16)**2+(s?.05*Math.min(1,Math.hypot(pt-s.H.x,At-s.H.z)):0);T<g&&(g=T,d=[pt,At,lt,vt,Et,et,Wt*se])}if(!d)return null;let[x,m,p,b,w,S,N]=d,C=w,D=1e9,F=0;for(let Vt=Math.min(w,.13);Vt<w+.2;Vt+=.01){let et=0,pt=(Vt-Math.max(w,.2))**2*(Vt<w?250:4),[At,wt]=c(Vt+.05,.03),[Gt,te]=c(Vt-.01,.02),[Wt,se]=c(Vt+.14,.07);for(let I of i){let kt=.105-Math.min(Math.hypot(I.x-At,I.z-wt),Math.hypot(I.x-Gt,I.z-te),Math.hypot(I.x-Wt,I.z-se));kt>0&&(pt+=kt*14,et=Math.max(et,kt-.01))}let lt=Kr(...c(Vt-.05,0)),vt=Kr(...c(Vt+.15,.06));lt<0&&vt>-.01&&(pt+=Math.min(-lt,vt+.01)*14),pt<D&&(D=pt,C=Vt,F=et)}let E=Math.max(Kr(...c(C-.05,0)),Kr(...c(C+.05,.09)),Kr(...c(C+.05,-.05)),Kr(...c(C+.14,.06)))>0?k1:0,M=F>.012?.04:0,P=Math.min(.62,Math.max(e,Math.atan2(E+M+.047-.0286,C))),$=Jt(x,ao,m),V=Jt(p,ao+Math.sqrt(lc*lc-N*N),b),Z=V1(p-x+r*.3,b-m+a*.3)-.4*(S>0?1:.2),rt=[Math.sin(Z),Math.cos(Z)],j=[rt[1],-rt[0]],ct=Ms([x+rt[0]*.14+j[0]*.13,m+rt[1]*.14+j[1]*.13],.13),G=Ms([x-rt[0]*.24-j[0]*.15,m-rt[1]*.24-j[1]*.15],.11),_t=Math.hypot(ct[0]-G[0],ct[1]-G[1]);if(_t<.3){let Vt=.3-_t,et=(G[0]-ct[0])/(_t||1),pt=(G[1]-ct[1])/(_t||1);G=Ms([G[0]+et*Vt,G[1]+pt*Vt],.11)}let Lt=(Vt,et)=>{for(let pt=0;pt<24;pt++){let At=(pt%2?-1:1)*Math.ceil(pt/2)*.13;if(bi(Vt[0]+Math.sin(et+At)*.2,Vt[1]+Math.cos(et+At)*.2)>.015)return et+At}return et},Nt=Lt(ct,Z+.12),Zt=Lt(G,Z-.5);return{c:{x:n.x,z:n.z},ang:t,el:e,H:$,C:V,br:C,a:Z,side:S,left:Jt(u,-.2,f).normalize(),hf:rt,feet:[[ct[0],ct[1],Nt],[G[0],G[1],Zt]],x:(ct[0]+G[0])/2,z:(ct[1]+G[1])/2,f:Jt(r,0,a),l:Jt(o,0,l),by:E,up:M,elv:P,qh:He(),qc:He(),rig:null}}var H1=new ae,vd=Jt(),fm=Jt(),Qb=Jt(),cc=Jt(),tS=He(),eS=He(),pm=Jt(),mm=(n,t,e)=>(vd.copy(t).addScaledVector(e,-t.dot(e)).normalize(),fm.crossVectors(vd,e),n.setFromRotationMatrix(H1.makeBasis(vd,e,fm))),_d=(n,t,e,i)=>{let s=n.R;n.P[0].copy(t),s[0].copy(e),s[$t.sp1].copy(e).slerp(i,.4),n.at($t.sp1),s[$t.sp2].copy(e).slerp(i,.78),n.at($t.sp2),s[$t.chest].copy(i),n.at($t.chest)},xm=(n,t)=>{if(n.rig===t)return;n.rig=t,cc.copy(n.C).sub(n.H).normalize();let e=Jt(n.hf[1],0,-n.hf[0]),i=Jt(),s=t.J[$t.uaL].clone().sub(t.J[$t.chest]).setX(0);for(let r=0;r<6;r++)i.set(0,1,0).multiplyScalar(.75).add(cc).normalize(),mm(n.qh,e,i),mm(n.qc,n.left,cc),_d(t,n.H,n.qh,n.qc),pm.copy(s).applyQuaternion(n.qc).add(t.P[$t.chest]).sub(n.C),cc.addScaledVector(pm,-1.6).normalize()};var qe=Jp.clamp,ei=n=>(n=qe(n,0,1),n*n*(3-2*n)),er=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),jr={tee:{n:"تيشيرت",c:[15921386,2237739,11740714,2052008,2059077,14260764]},shirt:{n:"قميص",c:[3885675,15921386,2500654,7021104,4151877,10122832]},stripe:{n:"مقلّم",c:[16777215,16758944,10469631]},jacket:{n:"جاكيت",c:[16777215,16767400,10335456]},suit:{n:"بدلة",c:[8224905,4479375,9071180]},thobe:{n:"ثوب وشماغ",c:[11736605,16052198],cn:["شماغ أحمر","غترة بيضا"]}},Md={short02:"قصير",short01:"كثيف",short04:"مرجّع"},Tm=[16771544,14726284,12158048,8213048],Em=[15713184,13605488,10447944,6701096];var vm=(n,t,e)=>t.includes(n)?n:e,_m=(n,t)=>Number.isInteger(n)&&n>=0&&n<t?n:0,nr=(n,t=0)=>{n=n&&typeof n=="object"?n:{o:["tee","shirt","jacket","stripe"][t%4],c:[3,0,0,0][t%4],h:["short02","short04","short01","short02"][t%4],b:t%2?0:1,s:1};let e=vm(n.o,Object.keys(jr),"tee");return{o:e,c:_m(n.c,jr[e].c.length),h:vm(n.h,Object.keys(Md),"short02"),b:n.b?1:0,s:_m(n.s,Tm.length)}},G1=n=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");if(e.fillStyle="#f4efe6",e.fillRect(0,0,128,128),n!==16052198){e.fillStyle="#b3161d";for(let s=0;s<4;s++)for(let r=0;r<4;r++)(r+s)%2&&(e.fillRect(r*32+3,s*32+3,26,26),e.fillRect(r*32-4,s*32+12,40,8),e.fillRect(r*32+12,s*32-4,8,40))}let i=new Ws(t);return i.colorSpace=an,i.anisotropy=4,i.wrapS=i.wrapT=In,i.repeat.set(17,13),i},W1=new yt(1,1),ym=null,X1=()=>{ym||=(()=>{let e=document.createElement("canvas");e.width=e.height=64;let i=e.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,"rgba(0,0,0,.62)"),s.addColorStop(.45,"rgba(0,0,0,.34)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new Ws(e)})();let n=new Fe;n.setAttribute("position",new ze(new Float32Array(36),3)),n.setAttribute("uv",new ze(new Float32Array([0,0,1,0,0,1,1,1,0,0,1,0,0,1,1,1,0,0,1,0,0,1,1,1]),2)),n.setIndex([0,2,1,1,2,3,4,6,5,5,6,7,8,10,9,9,10,11]);let t=new ce(n,new Dn({map:ym,transparent:!0,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=-1,t};async function q1(n,t){let e=n.o==="thobe",i=!e,s=[n.b?"beard":"skin",n.o,...e?[]:[n.h]],[r,a,...o]=await Promise.all([gd("head"),gd(n.o),...s.map(E=>xd(E)),...i?[xd(n.o+"-n",!1)]:[]]),l=i?o.pop():null,c=jr[n.o],h=[...(a.hem||[]).map(E=>({j:E,p:$t.hips})),...(a.skirt||[]).map((E,M)=>({j:E,p:M%3?so+M-1:$t.hips})),...(a.gh||[]).map(E=>({j:E,p:$t.chest}))],u=new ac(r.J,h),f=new bn,d=[],g=new kn(Jt(),1.35),x=new ae().makeScale(2.2,2.2,2.2),m=(E,M)=>{if(!E)return;let P=new Ul(E,M);return P.boundingSphere=g,P.bind(u.sk,x),P.matrixAutoUpdate=!1,f.add(P),d.push(M),P},p=n.o==="suit",b=m(r.geo.skin,ro({map:o[0],color:Tm[n.s],roughness:.6},{sheen:.12}));if(a.geo.arms&&m(a.geo.arms,b.material),m(a.geo.cloth,ro({map:o[1],normalMap:l,normalScale:p?new yt(1.5,1.5):W1,side:pn,roughness:p?.82:.92},{tint:e?16777215:c.c[n.c],ws:e?1:15,sheen:p?.9:.35})),e){let E=G1(c.c[n.c]);d.push(E),m(a.geo.ghutra,ro({map:E,side:pn},{sheen:.3}))}else m(r.geo[n.h],ro({map:o[2],color:7234138,alphaTest:.35,side:pn,roughness:.7}));let w=t.clone();w.visible=!0,w.scale.setScalar(1),f.add(w);let S=X1();f.add(S);let N=Jt(...r.f),C=Jt(...r.n),D=Jt(...r.fl),F=Jt(...r.nl);return{g:f,rig:u,cue:w,sd:S,sph:g,hr:{f:N,n:C,a:N.clone().cross(C).normalize(),inv:Di(He(),N,C).invert()},hl:{f:D,n:F,a:D.clone().cross(F).normalize(),inv:Di(He(),D,F).invert()},cl:{hem:a.hem?so:-1,sk:a.skirt?so:-1,gh:a.gh?so+24:-1,tip:(a.tip||[]).map(E=>Jt(...E))},free(){d.forEach(E=>E.dispose()),u.sk.dispose(),S.geometry.dispose(),S.material.dispose()}}}var Jn=.38,bs=Jn*Math.PI/2,ni=2*wn,hc=2*Sn,Tn=2*(ni+hc)+4*bs,yd=[0,0],$1=n=>{n=(n%Tn+Tn)%Tn;let t=n>=Tn/2;t&&(n-=Tn/2);let e,i;if(n<ni)e=Sn+Jn,i=-wn+n;else if(n<ni+bs){let s=(n-ni)/Jn;e=Sn+Math.cos(s)*Jn,i=wn+Math.sin(s)*Jn}else if(n<ni+bs+hc)e=Sn-(n-ni-bs),i=wn+Jn;else{let s=Math.PI/2+(n-ni-bs-hc)/Jn;e=-Sn+Math.cos(s)*Jn,i=wn+Math.sin(s)*Jn}return yd[0]=t?-e:e,yd[1]=t?-i:i,yd},Mm=(n,t)=>{let e=qe(n,-Sn,Sn),i=qe(t,-wn,wn),s=n-e,r=t-i;if(s&&r){let l=Math.atan2(Math.abs(r),Math.abs(s));return s>0&&r>0?ni+l*Jn:s<0&&r>0?ni+bs+hc+(Math.PI/2-l)*Jn:s<0?Tn/2+ni+l*Jn:Tn-l*Jn}let a=Sn-Math.abs(e),o=wn-Math.abs(i);return s||!r&&a<o?n>0?i+wn:Tn/2+wn-i:t>0?ni+bs+Sn-e:Tn/2+ni+bs+e+Sn},Y1=(n,t,e,i)=>{for(let s=1;s<10;s++){let r=s/10,a=n+(e-n)*r,o=t+(i-t)*r;if(Math.hypot(e-a,i-o)>.3&&Math.hypot(n-a,t-o)>.3&&bi(a,o)<.27)return!1}return!0},bm=.8805,Sm=.073,Z1=.15,wm=1.459;function Am(n,t,e,i,s,r,a){let o=new Map,l=JSON.stringify,c=null,h=[],u=v=>{v.m&&(n.remove(v.m.g),v.m.free(),v.m=null)},f=(v,T)=>{let L=l(T);v.k!==L&&(v.k=L,q1(T,e()).then(U=>{if(v.k!==L||!o.has(v.id))return U.free();u(v),v.m=U,U.g.visible=!1,n.add(U.g),v.wake=1,r()}).catch(()=>{v.k="",setTimeout(()=>o.get(v.id)===v&&!v.k&&f(v,T),5e3)}))},d=(v,T,L=v.r)=>{let U=T?-1:1;return[v.x+Math.cos(L)*U*.098,v.z-Math.sin(L)*U*.098,L+U*.13]},g=v=>{v.ft=[0,1].map(T=>{let[L,U,H]=d(v,T);return{x:L,z:U,y:H,fx:L,fz:U,fy:H,tx:L,tz:U,ty:H,u:1,h:0,p:0,p0:0}})},x=Jt(),m=Jt(),p=Jt(),b=Jt(),w=Jt(),S=Jt(),N=Jt(),C=Jt(),D=Jt(),F=Jt(),E=Jt(),M=Jt(),P=Jt(),$=Jt(),V=Jt(),Z=Jt(),rt=He(),j=He(),ct=He(),G=He(),_t=He(),Lt=new ae,Nt=(v,T)=>v.setFromAxisAngle(Jr,T),Zt=Jt(1,0,0),Vt=Jt(0,0,1),et=(v,T,L,U,H)=>{let W=L-v.x,R=U-v.z,at=Math.hypot(W,R),Y=at<.45,J=H,st=0,ot=0,k=0;if(at>.006){let O=at;if(Y||Y1(v.x,v.z,L,U))ot=W/at,k=R/at;else{let tt=Mm(v.x,v.z),dt=((Mm(L,U)-tt)%Tn+Tn)%Tn;dt>Tn/2&&(dt-=Tn),v.way&&Math.abs(Math.abs(dt)-Tn/2)<.6&&Math.sign(dt)!==v.way&&(dt+=v.way*Tn),v.way=Math.sign(dt),O=Math.abs(dt);let qt=$1(tt+v.way*Math.min(O,.42));ot=qt[0]-v.x,k=qt[1]-v.z;let me=Math.hypot(ot,k)||1;ot/=me,k/=me}for(let tt of o.values())if(tt!==v&&!Y){let St=v.x-tt.x,dt=v.z-tt.z,qt=Math.hypot(St,dt);if(qt<.8&&St*ot+dt*k<0){let me=Math.sign(St*k-dt*ot)||1,Ue=(.8-qt)*1.6*me,oe=k*Ue,Ke=-ot*Ue;ot+=oe,k+=Ke;let Pe=Math.hypot(ot,k);ot/=Pe,k/=Pe}}let bt=Math.atan2(ot,k);Y||(J=bt);let Q=Math.abs(er(v.r,bt));if(st=Y?Math.min(.62,.05+at*3):Math.min(O>2?1.75:1.5,Math.sqrt(2.4*O)+.1)*qe(1.25-Q*.9,0,1),!Y){ot=Math.sin(v.r)*.7+ot*.3,k=Math.cos(v.r)*.7+k*.3;let tt=Math.hypot(ot,k);ot/=tt,k/=tt}}v.v+=qe(st-v.v,-3.2*T,2.1*T);let gt=Math.min(v.v*T,at);if(v.x+=ot*gt,v.z+=k*gt,v.mx=ot,v.mz=k,v.far=at,at<=.006&&(v.v=0),!Y){let O=bi(v.x,v.z);if(O<.24){let[bt,Q]=Ms([v.x,v.z],O+Math.min(.24-O,T));v.x=bt,v.z=Q}}let mt=er(v.r,J),Ut=Y?2.6:3.4;return v.r+=qe(mt*6,-Ut,Ut)*T,Math.abs(er(v.r,J))<.002&&(v.r=J),at>.006||Math.abs(mt)>.002},pt=(v,T,L,U)=>{let H=qe(.22+.36*v.v,.22,v.m?.cl.sk>=0?.6:.75),W=Math.max(v.v/(H*.84),1/.46),R=qe(v.v/1.3,0,1),at=v.ft,Y=!1,J=v.v>.1&&v.far>.02,st=k=>U&&L?L.feet[k]:d(v,k),ot=at.findIndex(k=>k.u<1);if(v.d+=v.v*T,ot<0){let k=-1,gt=at.map((mt,Ut)=>{let O=st(Ut);return Math.hypot(O[0]-mt.x,O[1]-mt.z)+Math.abs(er(mt.y,O[2]))*.16});if(J?v.d>H*.16&&(k=v.last<0?(()=>{let mt=at.map(Ut=>(Ut.x-v.x)*v.mx+(Ut.z-v.z)*v.mz);return mt[0]<mt[1]?0:1})():1-v.last):Math.max(...gt)>.045&&(k=gt[0]>gt[1]?0:1),!J&&k<0&&(v.last=-1),k>=0){let mt=at[k];ot=k,v.last=k,mt.u=0,mt.fx=mt.x,mt.fz=mt.z,mt.fy=mt.y,mt.p0=mt.p}}if(ot>=0){let k=at[ot],gt=st(ot);k.u=Math.min(1,k.u+W*T);let mt=J?Math.min((1-k.u)/W*v.v+H*.56,v.far):0;if(k.tx=gt[0]+v.mx*mt,k.tz=gt[1]+v.mz*mt,k.ty=gt[2],!(U&&L)&&bi(k.tx,k.tz)<.12){let bt=Ms([k.tx,k.tz],.12);k.tx=bt[0],k.tz=bt[1]}let Ut=ei(k.u);k.x=k.fx+(k.tx-k.fx)*Ut,k.z=k.fz+(k.tz-k.fz)*Ut,k.y=k.fy+er(k.fy,k.ty)*Ut,k.h=Math.sin(Math.PI*Math.min(1,k.u*1.04))*(.035+.045*R),k.p=k.p0*(1-ei(k.u*1.5))-.3*R*ei((k.u-.35)/.5),k.u>=1&&(k.h=0,v.d=0),Y=!0}return at.forEach((k,gt)=>{if(k.u<1)return;let mt=(v.x-k.x)*Math.sin(k.y)+(v.z-k.z)*Math.cos(k.y),Ut=U?0:mt>.12?qe((mt-.12)/.32,0,1)*.8:mt<-.1?-.3*R*qe((-mt-.1)/.18,0,1):0;k.p+=(Ut-k.p)*(1-Math.exp(-T*22))}),Y},At=(v,T)=>w.copy(v.J[T]).sub(v.J[T-1]).normalize().multiplyScalar(.034).applyQuaternion(v.R[T]).y+v.P[T].y,wt=(v,T)=>{let L=Math.sin(T.y),U=Math.cos(T.y),H=T.p>0?Z1:-.05,W=T.p>0?Sm-.03:Sm,R=Math.cos(T.p),at=Math.sin(T.p),Y=-H*R+W*at,J=H*at+W*R,st=H+Y;return v.set(T.x+L*st,Si+J+(T.p>0?.03:0)+T.h,T.z+U*st)},Gt=(v,T)=>{let L=v.m,U=L.rig,H=U.R,W=U.P,R=v.st,at=ei(v.b),Y=v.ft,J=v.w,st=e();R&&xm(R,U),S.set(Math.sin(v.r),0,Math.cos(v.r)),N.set(S.z,0,-S.x);let ot=qe(((Y[0].x-Y[1].x)*S.x+(Y[0].z-Y[1].z)*S.z)/.62,-1,1)*J,k=Math.sin(T*1.5)*(1-J),gt=Math.sin(T*.43+v.ph)*.014*(1-J)*(1-at),mt=Y[0].u<1?-1:Y[1].u<1?1:0;v.sw+=(mt*.024*J-v.sw)*.18,C.set(v.x,0,v.z).addScaledVector(N,gt+v.sw).addScaledVector(S,.012*J),R&&C.lerp(x.set(R.H.x,0,R.H.z),at);let Ut=Si+.946+k*.0015;R&&(Ut+=(R.H.y-Ut)*at);for(let ge of Y){wt(x,ge);let Se=ge===Y[0]?1:-1,ue=x.x-C.x-N.x*.105*Se,Ae=x.z-C.z-N.z*.105*Se,xn=bm*bm-ue*ue-Ae*Ae,vn=x.y+Math.sqrt(Math.max(.2,xn))+(ge.u<1?.05:0);vn<Ut&&(Ut=vn)}v.hy=v.hy==null||Math.abs(Ut-v.hy)>.3?Ut:Math.min(v.hy+(Ut-v.hy)*.3,Ut+.004),C.y=v.hy,Nt(j,v.r-ot*.16),G.setFromAxisAngle(Vt,v.sw*1.6+gt),j.multiply(G),G.setFromAxisAngle(Zt,.03*J),j.multiply(G),Nt(ct,v.r+ot*.11),G.setFromAxisAngle(Zt,.02+.045*J+k*.009),ct.multiply(G),G.setFromAxisAngle(Vt,-gt*1.4),ct.multiply(G),R&&(j.slerp(R.qh,at),ct.slerp(R.qc,ei(v.b*1.12))),_d(U,C,j,ct);let O=ge=>U.at(ge);H[$t.neck].copy(ct),O($t.neck),x.copy(Z),R&&v.b>.5?x.set(R.c.x,.03,R.c.z).addScaledVector(R.f,Math.sin(T*1.9)>.1?.9:.12):v.look&&x.copy(v.look),v.lk||(v.lk=x.clone()),v.lk.lerp(x,.09),m.copy(v.lk).sub(W[$t.neck]).normalize(),v.face!=null&&m.copy(S),p.set(0,0,1).applyQuaternion(R?_t.copy(j).slerp(Nt(G,Math.atan2(R.f.x,R.f.z)),at):Nt(_t,v.r+ot*.05)),p.y*=.3,p.normalize();let bt=m.angleTo(p),Q=.95;bt>Q&&m.lerp(p,qe(1-Q/bt,0,1)).normalize(),m.y=qe(m.y,-.55,.3),m.normalize(),b.set(0,1,0),R&&b.addScaledVector(w.set(0,1,0).applyQuaternion(ct),.35*at),w.crossVectors(b,m).normalize(),b.crossVectors(m,w),rt.setFromRotationMatrix(Lt.makeBasis(w,b,m)),H[$t.head].copy(rt),H[$t.neck].copy(ct).slerp(rt,.5),O($t.neck),O($t.head),v.hq||(v.hq=He().copy(rt));for(let ge of["L","R"]){let Se=$t["cl"+ge];H[Se].copy(ct),R&&(G.setFromAxisAngle(Vt,(ge==="L"?.1:.16)*at),H[Se].multiply(G),ge==="L"&&(G.setFromAxisAngle(Jr,-.2*at),H[Se].multiply(G))),O(Se)}let tt=J,St=.375+(.6-.375)*tt;F.set(0,1,0).addScaledVector(S,.02+.2*tt).addScaledVector(N,.05-.02*tt).normalize(),D.set(v.x,0,v.z).addScaledVector(N,-.285-.01*tt).addScaledVector(S,.2-.05*tt+ot*.07),D.y=tt>0?(Si+(wm-.375)*F.y)*(1-tt)+(Si+1+(v.hy-Si-.94)*.6)*tt:Si+(wm-.375)*F.y;let dt=!1;M.copy(F);let qt=St;if(R&&v.b>0&&(v.hold==null&&st.visible&&(v.cq.copy(st.quaternion),v.cp.copy(st.position),v.has=1),v.has)){if(dt=!0,E.set(0,1,0).applyQuaternion(v.cq),x.copy(v.cp),R.elv>.09){let ue=Math.hypot(E.x,E.z)||1,Ae=((R.c.x-v.cp.x)*R.f.x+(R.c.z-v.cp.z)*R.f.z)/ue,xn=Math.max(R.elv,Math.asin(-E.y));x.addScaledVector(E,Ae),E.multiplyScalar(Math.cos(xn)/ue).setY(-Math.sin(xn)),x.addScaledVector(E,-Ae)}P.copy(x);let ge=ei((v.b-.12)/.8),Se=v.da;qt=St+(Se-St)*ei(v.b/.7),x.copy(P).addScaledVector(E,-Se),D.lerp(x,ge).addScaledVector(N,-.1*Math.sin(Math.PI*ge)),G.setFromUnitVectors(Jr,F),_t.setFromUnitVectors(Jr,E),G.slerp(_t,ge),M.set(0,1,0).applyQuaternion(G)}L.cue.quaternion.setFromUnitVectors(Jr,M),L.cue.position.copy(D).addScaledVector(M,qt);let me=(ge,Se,ue,Ae,xn,vn)=>{Di(G,Ae,xn),G.multiply(Se.inv),w.copy(ue);let Ds=U.reach("a",ge,w,vn);return H[$t["ha"+ge]].copy(G),U.twist(ge),Ds};$.copy(S).addScaledVector(N,.3-.1*tt).setY(-.12-.25*tt),dt&&$.lerp(x.set(0,-1,0).addScaledVector(R.f,.12),ei(v.b*1.2)),$.addScaledVector(M,-$.dot(M)).normalize(),V.crossVectors(M,$),m.copy(D).addScaledVector($,-.078).addScaledVector(V,-.028),p.copy(S).multiplyScalar(-.8).addScaledVector(N,-.55),p.y=-.5,dt&&p.lerp(b.set(0,1,0).addScaledVector(R.l,-.18-R.el*1.1).addScaledVector(R.f,-.55),at);let Ue=me("R",L.hr,m,$,V,p);v.miss=Ue,dt&&Ue>.004&&(v.da=qe(v.da-Ue*.5,.6,1.36)),m.copy(W[$t.clL]).addScaledVector(N,.215),m.y=W[$t.clL].y-.5+Math.abs(ot)*.02,m.addScaledVector(S,.05-ot*.21),$.set(0,-1,0).addScaledVector(S,.22-ot*.3),V.copy(N).multiplyScalar(-1).addScaledVector(S,-.35),p.copy(S).multiplyScalar(-1).addScaledVector(N,.45);let oe=0,Ke=Si;if(dt){oe=ei(v.b*1.1-.1);{let ge=Math.hypot(E.x,E.z)||1,Se=(R.c.x-P.x)*R.f.x+(R.c.z-P.z)*R.f.z;x.copy(P).addScaledVector(E,-(R.br-Se)/ge)}Ke=Math.max(R.by,x.y-.047),x.addScaledVector(R.l,.052).addScaledVector(R.f,-.115),x.y=Ke+.046,Ke=R.by,m.lerp(x,oe),m.y+=Math.sin(Math.PI*oe)*.13,oe<1&&bi(m.x,m.z)<.2&&(m.y=Math.max(m.y,x.y+(.24-x.y)*(1-ei((oe-.72)/.28))*ei((.2-bi(m.x,m.z))/.14))),b.copy(R.f).addScaledVector(R.l,-.4).setY(-.16-R.up*9).normalize(),$.lerp(b,oe).normalize(),V.lerp(b.set(0,-1,0).addScaledVector(R.l,-.18),oe),p.lerp(b.copy(R.l).setY(.4),oe)}v.missL=me("L",L.hl,m,$.normalize(),V,p),dt&&oe===1&&v.missL>.003&&R.br<.85&&(R.br+=v.missL*.4);let Pe=(ge,Se,ue)=>{let Ae=$t[ge];if(G.setFromAxisAngle(L.hl.a,Se),ue&&(_t.setFromAxisAngle(L.hl.n,ue),G.premultiply(_t)),H[Ae].copy(H[U.pa[Ae]]).multiply(G),U.at(Ae),oe>.6&&ge[1]==="2"){let xn=Ae-1,vn=At(U,Ae);if(vn<Ke+.021){let Ds=ge[0]==="t"?.06:.085;w.copy(L.hl.a).applyQuaternion(H[xn]),_t.setFromAxisAngle(w,-Math.min(.9,(Ke+.021-vn)/Ds)),H[xn].premultiply(_t),H[Ae].premultiply(_t),U.at(Ae)}}},We=(ge,Se)=>ge+(Se-ge)*oe;return Pe("i1",We(.22,-.16),We(0,.2)),Pe("i2",We(.4,.42)),Pe("m1",We(.28,-.1),0),Pe("m2",We(.45,.4)),Pe("r1",We(.32,-.12),We(0,-.16)),Pe("r2",We(.48,.42)),Pe("p1",We(.36,-.12),We(0,-.34)),Pe("p2",We(.5,.45)),Pe("t1",We(.1,-.35),We(0,.1)),Pe("t2",We(.15,-.25)),Y.forEach((ge,Se)=>{let ue=Se?"R":"L";U.at($t["th"+ue]),wt(b,ge),p.set(Math.sin(ge.y),.15,Math.cos(ge.y)).add(S);let Ae=U.reach("l",ue,b,p);Nt(G,ge.y),H[$t["to"+ue]].copy(G),_t.setFromAxisAngle(Zt,ge.p+(Ae>.002&&ge.u>=1?Math.min(.7,Ae*7):0)),H[$t["ft"+ue]].copy(G).multiply(_t),ge.p<=0&&H[$t["to"+ue]].copy(H[$t["ft"+ue]]),U.at($t["ft"+ue]),U.at($t["to"+ue])}),dt},te=v=>{let T=v.m.sd.geometry.attributes.position.array,L=0,U=(H,W,R,at,Y)=>{let J=Math.sin(R),st=Math.cos(R);for(let[ot,k]of Wt)T[L++]=H+st*at*ot+J*Y*k,T[L++]=Si+.006,T[L++]=W-J*at*ot+st*Y*k};for(let H of v.ft){let W=1-Math.min(.4,H.h*5);U(H.x+Math.sin(H.y)*.05,H.z+Math.cos(H.y)*.05,H.y,.105*W,.215*W)}U((v.ft[0].x+v.ft[1].x)/2,(v.ft[0].z+v.ft[1].z)/2,v.r,.42,.42),v.m.sd.geometry.attributes.position.needsUpdate=!0},Wt=[[-1,-1],[1,-1],[-1,1],[1,1]],se={men:o,person(v,T,L,U,H,W){let R=o.get(v);return R||(R={id:v,x:T,z:L,r:Math.atan2(-T,-L),b:0,k:"",v:0,mx:0,mz:1,w:0,d:0,last:-1,far:0,sw:0,ph:o.size*2.1,dg:0,cq:He(),cp:Jt(),da:.95,st:null},g(R),o.set(v,R)),Object.assign(R,{tx:T,tz:L,n:U,face:W}),f(R,H),R},shooter(v,T){c=v&&o.has(v)?{id:v,...T}:null},ready(v){let T=o.get(v);return!T||!T.m||T.b>=1},step(v,T){v=Math.min(v,.05);let L=0,U=a();h=U;let H=U.find(R=>!R.id);Z.set(H?H.x:0,.03,H?H.z:0);let W=e();for(let R of o.values()){let at=c?.id===R.id,Y=!1;if(R.t=(R.t||0)+v,at){let k=c.c,gt=c.el||.08;if(!R.st||Math.abs(er(R.st.ang,c.ang))>.004||Math.hypot(R.st.c.x-k.x,R.st.c.z-k.z)>.004){let mt=gm(k,c.ang,gt,U.filter(Ut=>Ut.id),R.st);mt&&(R.st=mt,R.da=qe((k.x-mt.C.x)*mt.f.x+(k.z-mt.C.z)*mt.f.z+.19*.6+.1,.72,1.3))}R.hold=null}else R.st&&R.b<=0?(R.st=null,R.has=0):R.st&&(R.hold??=1);let J=at?R.st:null;if(R.face!=null)(R.r!==R.face||R.x!==R.tx)&&(R.r=R.face,R.x=R.tx,R.z=R.tz,g(R),Y=!0);else{let k=J?J.x:R.tx,gt=J?J.z:R.tz;if(!J){let St=0;for(let dt of o.values())dt!==R&&dt.v>.4&&Math.hypot(dt.x-R.x,dt.z-R.z)<1.15&&(St=1);if(R.dg+=qe(St-R.dg,-v*.6,v*1.6),R.dg>.02){let dt=bi(k,gt),qt=Ms([k,gt],dt+.42*R.dg);k=qe(qt[0],-2.6,2.6),gt=qe(qt[1],-2.15,2.15)}}let mt=Math.hypot(k-R.x,gt-R.z);R.b>.12&&(!J||mt>.3)&&(k=R.x,gt=R.z);let Ut=J?J.a:Math.atan2(-R.x*(wn/Sn),-R.z);Y=et(R,v,k,gt,R.b>.12&&!J?R.r:Ut);let O=!!J&&mt<.05&&Math.abs(er(R.r,J.a))<.25,bt=!!J&&mt<.3;pt(R,v,J,bt||R.b>0&&!!R.st)&&(Y=!0);let Q=qe(R.b+v/(O?1.05:-.8),0,1);(O||!bt||R.b<1&&!O)&&Q!==R.b&&(O||R.b>0)&&(R.b=Q,Y=!0);let tt=qe(R.v/.7,0,1);R.w+=qe(tt-R.w,-v*3.2,v*3.2),R.w>.001&&(Y=!0)}let st=R.m;if(!st)continue;if(st.g.visible=Math.hypot(t.position.x-R.x,t.position.z-R.z)>(t.position.y>1.3?.25:.6)&&(t.near<.1||x.set(R.x,.9-.32*R.b,R.z).sub(t.position).dot(t.getWorldDirection(m))>t.near+.1),st.sph.center.set(R.x,.1,R.z),st.sph.radius=1.6,at&&W.visible&&(Y=!0),Y?L=2:T&&!L&&st.g.visible&&(L=1),!st.g.visible){R.wake=1,at&&R.b<.9&&(W.visible=!1);continue}if(!Y&&!T&&!R.wake)continue;R.wake=0;let ot=Gt(R,R.t);_(R,v),te(R),st.rig.flush(),at&&(W.visible=!1)}return L},tags(){let v=[];for(let[T,L]of o){if(!L.m?.g.visible||!L.n)continue;let U=x.copy(L.m.rig.P[$t.head]);U.y+=.24,U.project(t),U.z<1&&Math.abs(U.x)<1.1&&Math.abs(U.y)<1.1&&v.push({id:T,n:L.n,x:(U.x+1)/2,y:(1-U.y)/2})}return v},leave(v){for(let[T,L]of o)(!v||T===v)&&(o.delete(T),u(L));(!v||c?.id===v)&&(c=null)}},lt=Jt(),vt=Jt(),I=Jt(),kt=Jt(),xt=He(),Dt=He(),Rt=[["thL","shL",.1,.075],["shL","ftL",.075,.07],["thR","shR",.1,.075],["shR","ftR",.075,.07]],Et=[["L",$t.thL,$t.shL],["R",$t.thR,$t.shR]],Pt=(v,T)=>{let L=-9,U=(v[$t.ftL].x+v[$t.ftR].x+v[0].x*2)/4,H=(v[$t.ftL].z+v[$t.ftR].z+v[0].z*2)/4;for(let[R,at,Y,J]of Rt){let st=v[$t[R]],ot=v[$t[at]],k=(T.y-st.y)/(ot.y-st.y||1);if(k<-.05||k>(R[0]==="s"?1.6:1.02))continue;let gt=qe(k,0,1),mt=(st.x+(ot.x-st.x)*gt-U)*vt.x+(st.z+(ot.z-st.z)*gt-H)*vt.z+Y+(J-Y)*gt+.02;mt>L&&(L=mt)}let W=(T.x-U)*vt.x+(T.z-H)*vt.z;W<L&&(T.x+=vt.x*(L-W),T.z+=vt.z*(L-W))},y=(v,T,L,U)=>{let H=T.rig,W=H.P,R=T.cl,at=R.sk;Nt(xt,Math.atan2(I.set(0,0,1).applyQuaternion(H.R[0]).x,I.z)),T.sim||(T.sim=Array.from({length:24},()=>({x:Jt(),o:Jt()})));let Y=T.sim,J=(ot,k)=>k<3?H.J[at+ot*3+k]:R.tip[ot],st=U?1:Math.max(1,Math.min(3,Math.round(L*60)));for(let ot=0;ot<8;ot++)if(H.R[at+ot*3].copy(H.R[0]),H.at(at+ot*3),U)for(let k=0;k<3;k++){let gt=Y[ot*3+k];gt.x.subVectors(J(ot,k+1),J(ot,0)).applyQuaternion(xt).add(W[at+ot*3]),gt.o.copy(gt.x)}for(let ot=0;ot<st;ot++){for(let k=0;k<8;k++)for(let gt=0;gt<3;gt++){let mt=Y[k*3+gt];I.copy(mt.x),kt.subVectors(J(k,gt+1),J(k,0)).applyQuaternion(xt).add(W[at+k*3]),mt.x.addScaledVector(lt.subVectors(mt.x,mt.o),.9).addScaledVector(kt.sub(mt.x),.035),mt.x.y-=.0018,mt.o.copy(I)}for(let k=0;k<2;k++)for(let gt=0;gt<8;gt++)for(let mt=0;mt<3;mt++){let Ut=Y[gt*3+mt],O=mt?Y[gt*3+mt-1].x:W[at+gt*3],bt=J(gt,mt+1).distanceTo(J(gt,mt)),Q=Y[(gt+1)%8*3+mt].x,tt=J(gt,mt+1).distanceTo(J((gt+1)%8,mt+1)),St=lt.subVectors(Q,Ut.x).length();if(St>tt*1.25&&(lt.multiplyScalar((St-tt*1.25)/St/2),Ut.x.add(lt),Q.sub(lt)),lt.subVectors(Ut.x,O),Ut.x.copy(O).addScaledVector(lt,bt/(lt.length()||1)),vt.subVectors(J(gt,2),H.J[0]).setY(0).normalize().applyQuaternion(xt),Ut.x.y<W[0].y&&Pt(W,Ut.x),Ut.x.y<Si+.05&&(Ut.x.y=Si+.05),bi(Ut.x.x,Ut.x.z)<.02&&Ut.x.y<.05){let dt=Ms([Ut.x.x,Ut.x.z],.02);Ut.x.x=dt[0],Ut.x.z=dt[1]}}}for(let ot=0;ot<8;ot++)for(let k=0;k<3;k++){let gt=at+ot*3+k;k&&H.at(gt),I.subVectors(J(ot,k+1),J(ot,k)).applyQuaternion(xt).normalize(),kt.copy(Y[ot*3+k].x).sub(W[gt]).normalize(),H.R[gt].setFromUnitVectors(I,kt).multiply(xt)}},_=(v,T)=>{let L=v.m,U=L.rig,H=L.cl,W=ei(v.b),R=!L.cz;L.cz||={a:[0,0,0,0,0],v:[0,0,0,0,0],x:v.x,z:v.z};let at=L.cz,Y=Math.hypot(v.x-at.x,v.z-at.z)>.4;at.x=v.x,at.z=v.z;let J=(st,ot,k=90,gt=11)=>((R||Y)&&(at.a[st]=ot,at.v[st]=0),at.v[st]+=((ot-at.a[st])*k-at.v[st]*gt)*T,at.a[st]+=at.v[st]*T);if(H.sk>=0&&y(v,L,T,R||Y),H.hem>=0)for(let st=0;st<2;st++){let ot=H.hem+st,[,k,gt]=Et[st];I.subVectors(U.P[gt],U.P[k]).normalize().applyQuaternion(xt.copy(U.R[0]).invert());let mt=Math.atan2(I.z,-I.y);Dt.setFromAxisAngle(Zt,J(st,-qe(mt,-.25,1.3)*.5+.03)),U.R[ot].copy(U.R[0]).multiply(Dt),U.at(ot)}if(H.gh>=0)for(let st=0;st<3;st++){let ot=H.gh+st,k=st?-1:1;st<2?(Dt.setFromAxisAngle(Vt,J(st+2,k*(W*.8+.03*v.w))),xt.setFromAxisAngle(Zt,W*1.05-.06*v.w*Math.sin(v.t*6)),Dt.multiply(xt)):Dt.setFromAxisAngle(Zt,J(4,.1*v.w+.05*W)),U.R[ot].copy(U.R[$t.chest]).multiply(Dt),U.at(ot)}};return se}var bd=()=>({value:Array.from({length:16},()=>new _e)}),sn={uRf:{value:1},uC:bd(),uY:bd(),uZ:bd(),uB:{value:Array.from({length:16},()=>new _e)},uN:{value:16},uLp:{value:[new B,new B,new B]},uLc:{value:new ie},uAm:{value:new ie},uSoft:{value:9},uCl:{value:new ie},uFelt:{value:null},uLm:{value:null},uCo:{value:new yt(0,1)}},Sd=`
uniform vec4 uB[16];uniform vec3 uLp[3];uniform vec3 uLc,uAm,uCl;uniform float uSoft;uniform vec2 uCo;
// بركة نور اللمبات: كم باقي من الضوء بهالمكان بعد ما تقصه حافة اللمبة. نفس الأرقام بـ tools/light.py
float pool(vec3 p){vec3 a=uLp[0]-p,b=uLp[1]-p,c=uLp[2]-p,d=1./vec3(dot(a,a),dot(b,b),dot(c,c));return dot(smoothstep(vec3(uCo.x),vec3(uCo.y),vec3(a.y,b.y,c.y)*sqrt(d)),d)/(d.x+d.y+d.z);}
float ballAO(vec3 p,vec3 n){float a=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05||l2<b.w*b.w*1.03&&dot(n,d)<0.)continue;float l=sqrt(l2);a*=1.-clamp(dot(n,d)/l,0.,1.)*min(1.,b.w*b.w/l2)*.96;}return a;}
// نفس نتيجة ballAO و ballSh للمبات الثلاث، بدورة وحدة. الكور الموجودة أول القائمة
vec4 ballAll(vec3 p,vec3 n){vec3 r0=normalize(uLp[0]-p),r1=normalize(uLp[1]-p),r2=normalize(uLp[2]-p);vec4 o=vec4(1.);for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05)continue;float w2=b.w*b.w;
 if(!(l2<w2*1.03&&dot(n,d)<0.))o.w*=1.-clamp(dot(n,d)/sqrt(l2),0.,1.)*min(1.,w2/l2)*.96;
 if(l2<=.045){vec3 q=-vec3(dot(d,r0),dot(d,r1),dot(d,r2)),h=q*q-(l2-w2),e=-b.w+sqrt(max(vec3(0.),w2-h)),t=-q-sqrt(max(vec3(0.),h));o.xyz*=mix(vec3(1.),smoothstep(vec3(-.12),vec3(1.),1.4*uSoft*e/max(t,vec3(.02))+.25),step(vec3(1e-5),t));}}return o;}
float ballSh(vec3 p,vec3 lp){vec3 rd=normalize(lp-p);float s=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 oc=p-b.xyz;float c2=dot(oc,oc);if(c2>.045)continue;float q=dot(oc,rd),c=c2-b.w*b.w,h=q*q-c;float d=-b.w+sqrt(max(0.,b.w*b.w-h)),t=-q-sqrt(max(0.,h));if(t>0.)s*=smoothstep(-.12,1.,1.4*uSoft*d/t+.25);}return s;}
`,J1="varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",Rm=()=>new Zn({uniforms:{...sn},vertexShader:J1,fragmentShader:Sd+`
uniform sampler2D uFelt,uLm;varying vec3 vW,vN;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float bed=step(vW.y,.0008)*step(.9,n.y);
 vec2 uv=abs(n.y)>.5?vW.xz:(abs(n.x)>abs(n.z)?vW.zy:vW.xy);float dist=distance(cameraPosition,vW);
 // r ارتفاع الشعيرات، وg وb ميلها (مطبوعة وقت التحميل). القراءة الثانية أوسع وملفوفة، عشان ما يبان التكرار
 vec3 t1=texture2D(uFelt,uv*4.2).rgb,t2=texture2D(uFelt,mat2(.8,.6,-.6,.8)*uv*.95+.31).rgb;
 float a1=clamp(1.75-dist*.62,.2,1.),a2=clamp(1.5-dist*.3,.25,.8);
 float fib=(1.+max(t1.r-.47,-.3)*.85*a1)*(1.+(t2.r-.47)*.5*a2);
 vec2 gr=(t1.gb-.502)*a1*.75+(t2.gb-.502)*a2*.12;
 vec3 gn=normalize(n-vec3(gr.x,0.,gr.y)*1.2);float nap=1.+dot(gr,vec2(.82,.57))*1.3;
 // على القماش: ضوء كل لمبة وظل المطاط والجيوب والضوء المرتد مخبوزة ببلندر. ظل الكور حي فوقها
 vec3 k=vec3(1.);float ind=0.;vec4 ba=ballAll(vW,n);
 if(bed>.5){vec2 q=vW.xz/vec2(2.8,1.54)+.5;vec3 m=texture2D(uLm,q).rgb;k=vec3(m.rg,texture2D(uLm,vec2(1.-q.x,q.y)).r);k*=k*.75;ind=m.b*m.b*.06;}
 vec3 dif=vec3(0.),sh=vec3(0.);
 for(int i=0;i<3;i++){vec3 l=uLp[i]-vW;float d2=dot(l,l);l/=sqrt(d2);float s=i==0?ba.x:i==1?ba.y:ba.z,w=max(0.,dot(gn,l)),e=bed>.5?(i==0?k.x:i==1?k.y:k.z)/max(l.y,.3):smoothstep(uCo.x,uCo.y,l.y)/d2;dif+=uLc*(w*e*s);sh+=uLc*(e*s);}
 float ao=ba.w,rail=bed>.5?smoothstep(-.02,.09,min(L_-abs(vW.x),W_-abs(vW.z)))*.5+.5:mix(.22,1.,smoothstep(.004,.036,vW.y)),re=mix(rail,1.,bed*.35);
 float fr=pow(1.-max(0.,dot(n,v)),3.);
 vec3 c=uCl*fib*(dif*re+uLc*ind*ao+(uAm*ao+uLc*.03*mix(.35,1.,ao))*rail)+mix(uCl,vec3(dot(uCl,vec3(.33))),.3)*fr*.62*fib*(sh*re+uAm*ao);
 c*=mix(.72,1.,ao)*clamp(nap,.6,1.6);
 gl_FragColor=vec4(c,1.);}`.replace(/L_/g,1.12.toFixed(4)).replace(/W_/g,.56.toFixed(4))}),K1=`uniform float uRf;uniform vec4 uC[16],uY[16],uZ[16];
vec4 ballRef(vec3 p,vec3 r,float px,out float ao){ao=1.;float tm=1e5,cv=0.;int id=-1;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float q=dot(d,r);if(q<=0.)continue;float l2=dot(d,d),w2=b.w*b.w,h2=l2-q*q;
 if(l2<.05)ao*=1.-q/sqrt(l2)*min(1.,w2/l2)*.96;if(h2>=w2||q>=tm)continue;tm=q;id=i;cv=smoothstep(0.,clamp(q*px,.0004,b.w*.6),b.w-sqrt(h2));}
 if(id<0)return vec4(0.);vec4 b=uB[id],k=uC[id];vec3 o=p-b.xyz;float q=dot(o,r);vec3 h=p+r*(-q-sqrt(max(0.,q*q-dot(o,o)+b.w*b.w))),n=(h-b.xyz)/b.w;
 float ny=abs(dot(n,uY[id].xyz)),nz=abs(dot(n,uZ[id].xyz)),e=clamp(tm*px/b.w,.02,.5);vec3 wh=vec3(.93,.875,.74),c=k.rgb;if(k.w>.5)c=mix(c,wh,smoothstep(.689-e,.689+e,ny));if(k.w>-.5)c=mix(c,wh,smoothstep(.857-e*.5,.857+e*.5,nz));
 float g=smoothstep(-1.,.35,n.y);vec3 li=uAm*3.,gl=vec3(0.),m=reflect(r,n);for(int i=0;i<3;i++){vec3 l=uLp[i]-h;float d2=dot(l,l);l/=sqrt(d2);li+=uLc*.92*max(0.,dot(n,l))/d2;gl+=uLc*smoothstep(.985,.998,dot(m,l));}
 return vec4(c*(li*mix(.22,1.,g)+uCl*uLc*.16*(1.-g))+gl*1.5,cv);}
`;function Cm(n){let t=new Js({map:n,roughness:.16,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:1,ior:1.52});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,sn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`+Sd+K1).replace("#include <opaque_fragment>",`
 {vec3 n=normalize(vBn),v=normalize(cameraPosition-vBw),r=reflect(-v,n);float ao=ballAO(vBw,n);float g=smoothstep(-1.,.35,n.y),pl=mix(1.,pool(vBw),.8);float gao=mix(.22,1.,g)*mix(.45,1.,ao);
 float up=smoothstep(-.75,.12,r.y);vec3 df0=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse,dfl=df0-reflectedLight.directDiffuse*(1.-pl);
 float cr,nv=max(.08,dot(n,v));vec4 rf=vec4(0.);if(uRf>.5)rf=ballRef(vBw,r,distance(cameraPosition,vBw)*.085/nv,cr);else cr=ballAO(vBw,r);
 vec3 bounce=uCl*diffuseColor.rgb*uLc*.16*(1.-g)*ao;
 outgoingLight=dfl*gao+bounce+(outgoingLight-df0)*mix(.3,1.,up)*mix(.35,1.,cr)*(1.-rf.w)+rf.rgb*rf.w*(.115+.86*pow(1.-nv,5.));}
#include <opaque_fragment>`)},t}function wd(n,t={}){n&&(n.wrapS=n.wrapT=In);let e=new Js({map:n,roughness:.42,clearcoat:.85,clearcoatRoughness:.09,...t});return e.onBeforeCompile=i=>{Object.assign(i.uniforms,sn),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;`).replace("#include <project_vertex>",`#include <project_vertex>
vBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBw,vBn;
`+Sd).replace("#include <opaque_fragment>",`{vec3 d0=reflectedLight.directDiffuse,dd=d0*pool(vBw),df=dd+reflectedLight.indirectDiffuse,sp=max(vec3(0.),outgoingLight-d0-reflectedLight.indirectDiffuse);float side=smoothstep(.75,.2,vBn.y);
 df=mix(df,dd+diffuseColor.rgb*vec3(.2,.15,.1),side);sp=mix(sp,vec3(dot(sp,vec3(.33)))*.25,side);sp=sp/(1.+max(sp.r,max(sp.g,sp.b))*1.1);outgoingLight=df+sp;}
#include <opaque_fragment>`),n&&(i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`{float ax=abs(vBw.x)-${1.12.toFixed(3)},az=abs(vBw.z)-${.56.toFixed(3)};bool lng=az>ax;vec2 q=lng?vec2(vBw.x*.62+(vBw.z>0.?.37:0.),(vBw.z+vBw.y*sign(vBw.z)*-1.)*2.4):vec2(vBw.z*.62+(vBw.x>0.?.61:.13),(vBw.x+vBw.y*sign(vBw.x)*-1.)*2.4);vec4 t=texture2D(map,q);diffuseColor*=t;float mt=abs(ax-az);if(vBn.y>.5)diffuseColor.rgb*=mix(.45,1.,smoothstep(0.,.0016,mt));float un=smoothstep(-.02,-.2,vBw.y);diffuseColor.rgb*=1.-.6*un;}`))},e}var j1="varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",uc=class{constructor(t){this.gl=t;let e=(r,a)=>{let o=new xi(4,4,{type:Qs,samples:a||0,depthBuffer:!!r,minFilter:dn,magFilter:dn});return r&&(o.depthTexture=new qr(4,4,Zi)),o};this.main=e(1,4),this.a=e(),this.b=e(),this.g1=e(),this.g2=e(),this.g3=e(),this.g4=e(),this.cam=new Wa(-1,1,1,-1,0,1),this.quad=new ce(new Ii(2,2)),this.sc=new $r,this.sc.add(this.quad),this.quad.frustumCulled=!1;let i=(r,a)=>new Zn({uniforms:Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{value:l}])),vertexShader:j1,fragmentShader:"varying vec2 vU;"+a,depthTest:!1,depthWrite:!1}),s="uniform sampler2D tD;uniform float n,f,zf,zr;float vz(vec2 u){float d=texture2D(tD,u).r;return n*f/(f-d*(f-n));}float coc(vec2 u){return clamp((vz(u)-zf)/zr,0.,1.);}";this.down=i({t:null,tD:null,n:0,f:0,zf:0,zr:1},s+"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;gl_FragColor=vec4(min(c,vec3(9.)),coc(vU));}"),this.blur=i({t:null,px:new yt,r:9},"uniform sampler2D t;uniform vec2 px;uniform float r;void main(){vec4 c=texture2D(t,vU);float R=c.a*r;vec3 s=c.rgb;float w=1.;if(R>.4)for(int i=1;i<20;i++){float k=float(i),q=sqrt(k/20.)*R,a=k*2.39996;vec4 e=texture2D(t,vU+vec2(cos(a),sin(a))*q*px);float g=smoothstep(q-1.5,q+.5,e.a*r);s+=e.rgb*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}"),this.bright=i({t:null},"uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l)*min(1.,5./max(l,.01)),1.);}"),this.gauss=i({t:null,d:new yt},"uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+d*1.41).rgb+texture2D(t,vU-d*1.41).rgb)*.297;s+=(texture2D(t,vU+d*3.29).rgb+texture2D(t,vU-d*3.29).rgb)*.0945;s+=(texture2D(t,vU+d*5.2).rgb+texture2D(t,vU-d*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}"),this.fin=i({t:null,tB:null,tG:null,tH:null,tD:null,n:0,f:0,zf:0,zr:1,ex:1,tm:0,sat:1},s+`uniform sampler2D t,tB,tG,tH;uniform float ex,tm,sat;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(t,vU).rgb;vec4 b=texture2D(tB,vU);vec2 e=vec2(dFdx(vU.x),dFdy(vU.y))*.9;float k=0.;for(int i=0;i<4;i++){k+=smoothstep(.02,.2,coc(vU+(i==1?vec2(-1.,.4)*e:i==2?vec2(.4,1.)*e:i==0?vec2(-.4,-1.)*e:vec2(1.,-.4)*e)));}c=mix(c,b.rgb,k*.25);c+=texture2D(tG,vU).rgb*.1+texture2D(tH,vU).rgb*.16;
 vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));c=aces(c);c=pow(c,vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`)}size(t,e,i){let s=Math.round(t*i),r=Math.round(e*i);this.w=s,this.h=r,this.main.setSize(s,r);let a=o=>[Math.max(2,s>>o),Math.max(2,r>>o)];this.a.setSize(...a(1)),this.b.setSize(...a(1)),this.g1.setSize(...a(2)),this.g2.setSize(...a(2)),this.g3.setSize(...a(4)),this.g4.setSize(...a(4))}pass(t,e){this.quad.material=t,this.gl.setRenderTarget(e),this.gl.render(this.sc,this.cam)}render(t,e,i,s,r,a){let o=this.gl,l=(d,g)=>{for(let x in g)d.uniforms[x].value=g[x];return d},c={tD:this.main.depthTexture,n:e.near,f:e.far,zf:i,zr:s},h=this.a.height;o.setRenderTarget(this.main),o.render(t,e),this.pass(l(this.down,{t:this.main.texture,...c}),this.a),this.blur.uniforms.px.value.set(1/this.a.width,1/h),this.pass(l(this.blur,{t:this.a.texture,r:h*.0135}),this.b),this.pass(l(this.blur,{t:this.b.texture,r:h*.0045}),this.a);let u=(d,g,x)=>{this.pass(l(this.bright,{t:x}),d)};this.pass(l(this.bright,{t:this.a.texture}),this.g1);let f=(d,g,x)=>{this.gauss.uniforms.d.value.set(x/d.width,0),this.pass(l(this.gauss,{t:d.texture}),g),this.gauss.uniforms.d.value.set(0,x/d.height),this.pass(l(this.gauss,{t:g.texture}),d)};f(this.g1,this.g2,1.4),this.gauss.uniforms.d.value.set(1/this.g3.width,0),this.pass(l(this.gauss,{t:this.g1.texture}),this.g3),f(this.g3,this.g4,1.3),f(this.g3,this.g4,2.2),this.pass(l(this.fin,{t:this.main.texture,tB:this.a.texture,tG:this.g1.texture,tH:this.g3.texture,...c,ex:r,tm:a%10}),null)}};function Im(n,t,e,i){let s=t.width,r=t.height,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0);let l=o.getImageData(0,0,s,r).data,c=new Float32Array(s*r*4),h=Float32Array.from({length:256},(g,x)=>x?Math.pow(2,x/255*16-9):0);for(let g=0;g<r;g++){let x=(.5-(g+.5)/r)*Math.PI,m=Math.sin(x),p=Math.cos(x);for(let b=0;b<s;b++){let w=(g*s+b)*4,S=((r-1-g)*s+b)*4,N=h[l[w]],C=h[l[w+1]],D=h[l[w+2]];if(m<0){let F=((b+.5)/s-.5)*2*Math.PI,E=.147/-m,M=Math.cos(F)*p*E,P=Math.sin(F)*p*E;Math.abs(M)<1.12&&Math.abs(P)<.56&&(N*=e.r*4,C*=e.g*4,D*=e.b*4)}c[S]=N*i[0],c[S+1]=C*i[1],c[S+2]=D*i[2],c[S+3]=1}}let u=new vs(c,s,r,On,qn);u.mapping=Ba,u.colorSpace=Pi,u.minFilter=u.magFilter=dn,u.needsUpdate=!0;let f=new Xr(n),d=f.fromEquirectangular(u);return f.dispose(),u.dispose(),d}var Pm=n=>{let t=n.width,e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t,t),r=s.data,a=new Uint8Array(t*t),o=4;for(let l=0;l<t*t;l++)a[l]=r[l*4];for(let l=0,c=0;l<t;l++)for(let h=0;h<t;h++,c++)r[c*4+1]=128+a[l*t+(h+o)%t]-a[c],r[c*4+2]=128+a[(l-o+t)%t*t+h]-a[c];return i.putImageData(s,0,0),e};var dc=.05,Ze=(n,t,e)=>new B(n,t,e),ta={green:4158265,blue:2906774,wine:7875643,camel:10187074},ir=[16249312,15904e3,737198,13834002,5053324,15882752,27448,7997976,657932],Q1="٠١٢٣٤٥٦٧٨٩",Ge=n=>String(n).replace(/\d/g,t=>Q1[t]),ji=n=>"#"+n.toString(16).padStart(6,"0"),fc=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},pc=(n,t=0,e=t)=>{let i=new Ws(n);return i.colorSpace=an,i.anisotropy=4,t&&(i.wrapS=i.wrapT=In,i.repeat.set(t,e)),i};function Lm(n){return pc(fc(1024,512,(t,e,i)=>{if(t.scale(2,2),e/=2,i/=2,n>15){t.fillStyle=ji(ir[8]),t.fillRect(0,0,e,i);return}let s=ji(ir[n>8?n-8:n]);if(t.fillStyle=n>8||!n?ji(ir[0]):s,t.fillRect(0,0,e,i),n>8&&(t.fillStyle=s,t.fillRect(0,66,e,124)),!n){t.fillStyle="#c9302c";for(let[r,a]of[[128,128],[384,128],[0,128],[512,128],[256,128]])t.beginPath(),t.arc(r,a,9,0,7),t.fill();return}for(let r of[128,384])t.fillStyle="#f8f3e6",t.beginPath(),t.arc(r,128,44,0,7),t.fill(),t.fillStyle="#17171b",t.font=`700 ${n>9?52:64}px Marhey, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(Ge(n),r,132)}))}var Vn=Math.PI,Td={yard:{p:[[-.72,1.16,0],[0,1.16,0],[.72,1.16,0]],c:[1,.87,.7],wb:[.8,.98,1.25],k:1.24,soft:5,co:[.72,1],am:[.05,.036,.024],ex:1.12,e:1.25},hall:{p:[[-.75,1.24,0],[0,1.24,0],[.75,1.24,0]],c:[.92,.96,1],wb:[1.05,1,.92],k:1.14,soft:3.8,co:[.7,1],am:[.03,.045,.08],ex:1.1,e:1.25}},Nm="?v=1",Dm={felt:2,"yard-floor":2,"hall-floor":2},Ed=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>i.decode().catch(()=>{}).then(()=>t(i)),i.onerror=e,i.src=n+(Dm[n.slice(4,-5)]?"?v="+Dm[n.slice(4,-5)]:Nm)}),Qr=(n,t={})=>{let e=new fn(n);return e.colorSpace=an,e.anisotropy=8,e.needsUpdate=!0,Object.assign(e,t)},Um=Array.from({length:16},(n,t)=>{let e=new ie(ir[t>8?t-8:t]);return new _e(e.r,e.g,e.b,t?+(t>8):-1)});function zm(n){let t=new Pl({canvas:n,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.toneMapping=Ri,t.outputColorSpace=Pi;let e=new $r,i=new Mn(46,1,.03,14),s=new uc(t),r=Math.min(1.5,devicePixelRatio||1),a=0,o=0;e.background=new ie(328450);let l=null,c=null,h=null,u=Rm(),f=Td.yard,d=[2.6,1.8],g=new Map,x={},m={},p=(y,_=16777215)=>{let v=new Js({color:_,...y});return v.envMap=h,v},b=y=>{e.remove(y),y.traverse(_=>_.geometry?.dispose())},w=async y=>x[y]||=await Ed("img/"+y+".webp");function S(y){l&&b(l),l=new bn;let _=Ki(y.pocket),v=y.place==="hall",T=K=>(l.add(K),K);Et.pk=_.pockets,sn.uCl.value.set(ta[y.cloth]||ta.green);let L=new $s,U=1.12+.11,H=.56+.125;L.moveTo(-U,-H),L.lineTo(U,-H),L.lineTo(U,H),L.lineTo(-U,H),L.closePath();for(let K of _.pockets){let Mt=new Xs;Mt.absarc(K.x,K.z,K.r,0,Vn*2),L.holes.push(Mt)}let W=new $l(L,48);W.rotateX(-Vn/2),T(new ce(W,u));let R=K=>new Dn({color:16777215,transparent:!0,opacity:K,depthWrite:!1}),at=T(new ce(new Ii(.0028,.56*2-.004),R(.16)));at.rotation.x=-Vn/2,at.position.set(-1.12/2,6e-4,0);let Y=T(new ce(new qs(.0075,24),R(.4)));Y.rotation.x=-Vn/2,Y.position.set(1.12/2,6e-4,0);let J=[],st=Ze(0,0,0),ot=(...K)=>{for(let Mt=0;Mt<K.length;Mt+=3){let[Ct,Tt,Ot]=K.slice(Mt,Mt+3),Bt=Ze(...Tt).sub(Ze(...Ct)).cross(Ze(...Ot).sub(Ze(...Ct))),zt=Ze(...Ct).add(Ze(...Tt)).add(Ze(...Ot)).divideScalar(3).sub(st);Bt.dot(zt)<0&&([Tt,Ot]=[Ot,Tt]),J.push(...Ct,...Tt,...Ot)}},k=[[.017,0],[.004,.024],[8e-4,.029],[0,.0325],[.0012,.036],[.0045,.0385],[.011,.0402]],gt=k.length-1;for(let K of _.cush){let Mt=Math.abs(Math.abs(K[1][1])-.56)<1e-6&&Math.abs(Math.abs(K[2][1])-.56)<1e-6,Ct=Math.sign(Mt?K[1][1]:K[1][0]),Tt=(K[1][0]+K[2][0])/2,Ot=(K[1][1]+K[2][1])/2,Bt=(Ht,re)=>Mt?[Ht[0],k[re][1],Ht[1]+Ct*k[re][0]]:[Ht[0]+Ct*k[re][0],k[re][1],Ht[1]],zt=Ht=>Mt?[Ht[0],.0435,Ct*(.56+dc+.004)]:[Ct*(1.12+dc+.004),.0435,Ht[1]];for(let Ht=0;Ht<3;Ht++){st=Ht===1?Mt?Ze(Tt,.012,Ot+Ct*.03):Ze(Tt+Ct*.03,.012,Ot):Ze(...Mt?[K[1+(Ht>0)][0]*.6+Tt*.4,.012,Ct*(.56+.045)]:[Ct*(1.12+.045),.012,K[1+(Ht>0)][1]*.6+Ot*.4]);for(let re=0;re<gt;re++)ot(Bt(K[Ht],re),Bt(K[Ht+1],re),Bt(K[Ht+1],re+1),Bt(K[Ht],re),Bt(K[Ht+1],re+1),Bt(K[Ht],re+1));ot(Bt(K[Ht],gt),Bt(K[Ht+1],gt),zt(K[Ht+1]),Bt(K[Ht],gt),zt(K[Ht+1]),zt(K[Ht]))}}let mt=new Fe;mt.setAttribute("position",new ye(J,3)),mt.computeVertexNormals();{let K=mt.attributes.normal,Mt=new Map,Ct=Ot=>[0,1,2].map(Bt=>Math.round(J[Ot*3+Bt]*5e4)).join();for(let Ot=0;Ot<K.count;Ot++){let Bt=Ct(Ot);(Mt.get(Bt)||Mt.set(Bt,[]).get(Bt)).push(Ot)}let Tt=K.array.slice();for(let Ot of Mt.values())for(let Bt of Ot){let zt=0,Ht=0,re=0;for(let je of Ot)Tt[Bt*3]*Tt[je*3]+Tt[Bt*3+1]*Tt[je*3+1]+Tt[Bt*3+2]*Tt[je*3+2]>.55&&(zt+=Tt[je*3],Ht+=Tt[je*3+1],re+=Tt[je*3+2]);let Te=Math.hypot(zt,Ht,re)||1;K.setXYZ(Bt,zt/Te,Ht/Te,re/Te)}}T(new ce(mt,u));let Ut=1.12+dc,O=.56+dc,bt=1.12+.172,Q=.56+.172,tt=.1,St=new $s;St.moveTo(-bt+tt,-Q),St.lineTo(bt-tt,-Q),St.absarc(bt-tt,-Q+tt,tt,-Vn/2,0),St.lineTo(bt,Q-tt),St.absarc(bt-tt,Q-tt,tt,0,Vn/2),St.lineTo(-bt+tt,Q),St.absarc(-bt+tt,Q-tt,tt,Vn/2,Vn),St.lineTo(-bt,-Q+tt),St.absarc(-bt+tt,-Q+tt,tt,Vn,1.5*Vn);let dt=_.pockets[5],qt=_.pockets[3],me=dt.r+.003,Ue=qt.r+.003,oe=dt.z-Math.sqrt(me*me-(Ut-dt.x)**2),Ke=dt.x-Math.sqrt(me*me-(O-dt.z)**2),Pe=Math.atan2(oe-dt.z,Ut-dt.x),We=Math.atan2(O-dt.z,Ke-dt.x),ge=Math.sqrt(Ue*Ue-(O-qt.z)**2),Se=Math.atan2(O-qt.z,ge),ue=Vn,Ae=new Xs;Ae.moveTo(Ut,-oe),Ae.lineTo(Ut,oe),Ae.absarc(dt.x,dt.z,me,Pe,We),Ae.absarc(0,qt.z,Ue,Se,ue-Se),Ae.absarc(-dt.x,dt.z,me,ue-We,ue-Pe),Ae.absarc(-dt.x,-dt.z,me,ue+Pe,ue+We),Ae.absarc(0,-qt.z,Ue,ue+Se,2*ue-Se),Ae.absarc(dt.x,-dt.z,me,2*ue-We,2*ue-Pe),Ae.closePath(),St.holes.push(Ae);let xn=v?m.lac||=wd(null,{color:1053466,roughness:.4,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:.6}):m.wood,vn=new ql(St,{depth:.186,bevelEnabled:!0,bevelThickness:.011,bevelSize:.01,bevelOffset:-.01,bevelSegments:5,curveSegments:24});vn.rotateX(-ue/2),vn.translate(0,-.15,0);let Ds=T(new ce(vn,xn));((K,Mt,Ct,Tt,Ot,Bt)=>{let zt=T(new ce(new xs(K,Mt,Ct),xn));return zt.position.set(Tt,Ot,Bt),zt})(bt*2-.14,.1,Q*2-.14,0,-.2,0);for(let K of[-1,1])for(let Mt of[-1,1])T(new ce(new Za([[.055,-.8],[.062,-.76],[.045,-.73],[.05,-.6],[.072,-.42],[.07,-.34],[.052,-.31],[.08,-.28],[.085,-.24]].map(Tt=>new yt(...Tt)),24),xn)).position.set(K*(1.12-.12),0,Mt*(.56-.05));let xa=new Dn({color:131586,side:pn}),zo=p(v?{roughness:.22,metalness:1}:{roughness:.48,clearcoat:.35,clearcoatRoughness:.4,map:m.leather,bumpMap:m.leather,bumpScale:1.6},v?10135224:6962204),Vc=p({roughness:.2,metalness:1},v?13161702:14263361);for(let K of _.pockets){T(new ce(new Xl(K.r+.0015,K.r*.85,.2,36,1,!0),xa)).position.set(K.x,-.1005,K.z);let Ct=T(new ce(new qs(K.r,24),xa));Ct.rotation.x=-ue/2,Ct.position.set(K.x,-.14,K.z);let Tt=K.x?Math.atan2(K.z,K.x)*0+Math.atan2(Math.sign(K.z),Math.sign(K.x)):Math.sign(K.z)*ue/2,Ot=K.x?(We-Pe)/2+.02:ue/2-Se+.04,Bt=new Yl(K.r+.0125,.0135,14,44,Ot*2);Bt.scale(1,1,.95);let zt=T(new ce(Bt,zo));zt.rotation.set(ue/2,0,0),zt.position.set(K.x,.0435,K.z),Bt.rotateZ(Tt-Ot);for(let Ht of[-1,1]){let re=Tt+Ht*Ot*.985,Te=T(new ce(new Qa(.0145,20,14),Vc));Te.scale.set(1,.95,1),Te.position.set(K.x+Math.cos(re)*(K.r+.0125),.0435,K.z+Math.sin(re)*(K.r+.0125))}}let Fo=new qs(.0068,4);Fo.scale(.72,1,1);let va=new Fl(Fo,p({roughness:.2,clearcoat:1,clearcoatRoughness:.05},15985366),18),A=new ae,X=new Pn().setFromEuler(new Yn(-ue/2,0,0)),nt=new Pn().setFromEuler(new Yn(-ue/2,0,ue/2)),it=0,q=.0474;for(let K of[-1,1])for(let Mt of[-.75,-.5,-.25,.25,.5,.75])va.setMatrixAt(it++,A.compose(Ze(Mt*1.12,q,K*(.56+.112)),X,Ze(1,1,1)));for(let K of[-1,1])for(let Mt of[-.5,0,.5])va.setMatrixAt(it++,A.compose(Ze(K*(1.12+.112),q,Mt*.56),nt,Ze(1,1,1)));if(T(va),v){let K=new Dn({color:new ie(.35,.72,1.5).multiplyScalar(2.4)}),Mt=(Tt,Ot,Bt,zt,Ht,re)=>{T(new ce(new xs(Tt,Ot,Bt),K)).position.set(zt,Ht,re)},Ct=1.12-_.s-.13;for(let Tt of[-1,1])for(let Ot of[-1,1])Mt(Ct,.003,.004,Ot*(_.s+.04+Ct/2),.0465,Tt*(.56+.066));for(let Tt of[-1,1])Mt(.004,.003,.56*2-.22,Tt*(1.12+.066),.0465,0)}e.add(l)}let N=async(y,_)=>{let v=`img/${_}-${y}.bin`,T="DecompressionStream"in window,L=await fetch((T?v+".gz":v)+Nm);if(!L.ok)throw 0;let U=await(T?new Response(L.body.pipeThrough(new DecompressionStream("gzip"))):L).arrayBuffer(),[H,W]=new Uint32Array(U,0,2),R=new Fe;R.setAttribute("position",new ze(new Int16Array(U,8,H*3),3,!0));let at=8+H*6;return y==="glow"?R.setAttribute("color",new ze(new Uint16Array(U,at,H*3),3,!0)):R.setAttribute("uv",new ze(new Uint16Array(U,at,H*2),2,!0)),R.setIndex(new ze(new Uint32Array(U,Math.ceil((at+H*(y==="glow"?6:4))/4)*4,W),1)),R.boundingSphere=new kn(Ze(0,0,0),1.4),R},C={value:0},D=y=>{y.uniforms.uCut=C,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCw;`).replace("#include <project_vertex>",`#include <project_vertex>
vCw=(modelMatrix*vec4(transformed,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCw;uniform float uCut;`).replace("#include <map_fragment>",`if(uCut>.5&&vCw.y>.8&&abs(vCw.x)<1.6&&abs(vCw.z)<.75)discard;
#include <map_fragment>`)};async function F(y){let _=!c,[v,T,L,U,H]=await Promise.all([Ed(`img/${y}-floor.webp`),Ed(`img/${y}-walls.webp`),N("floor",y),N("walls",y),N("glow",y)]);if(Et.pl!==y)return;let W=new bn,R=()=>{c&&(c.traverse(Y=>{Y.geometry?.dispose(),Y.material?.map?.dispose(),Y.material?.dispose()}),e.remove(c)),c=W,e.add(W)};W.scale.setScalar(4.5);for(let[Y,J]of[[L,v],[U,T]]){let st=new ce(Y,new Dn({map:Qr(J,{anisotropy:4}),color:new ie(2,2,2).multiplyScalar(y==="yard"?1.9:2.1),side:pn}));st.material.onBeforeCompile=D,st.frustumCulled=!1,W.add(st)}let at=new ce(H,new Dn({vertexColors:!0,color:new ie(13,13,13)}));if(at.material.onBeforeCompile=D,at.frustumCulled=!1,W.add(at),y==="hall"){let Y=fc(1024,384,(st,ot,k)=>{st.font="700 230px Marhey, sans-serif",st.textAlign="center",st.textBaseline="middle",st.direction="rtl",st.lineJoin="round",st.fillStyle="#000",st.fillRect(0,0,ot,k);for(let[gt,mt,Ut]of[[50,"#123c7a",16],[18,"#4a90ff",11],[0,"#f2f8ff",6]])st.shadowBlur=gt,st.shadowColor="#2f7dff",st.strokeStyle=mt,st.lineWidth=Ut,st.strokeText("بلياردو",ot/2,k/2)}),J=new Dn({map:pc(Y),blending:Ml,transparent:!0,depthWrite:!1,color:new ie(1.7,2,2.6)});for(let st of[-1,1]){let ot=new ce(new Ii(2.1,.79),J);ot.scale.setScalar(1/4.5),ot.position.set(st*3.5/4.5,.6/4.5,0),ot.rotation.y=-st*Vn/2,W.add(ot)}}if(_){for(let Y of W.children)Y.material.map&&(await new Promise(J=>setTimeout(J,30)),t.initTexture(Y.material.map));if(await t.compileAsync(W,i,e),Et.pl!==y||c)return}if(R(),_&&!matchMedia("(prefers-reduced-motion:reduce)").matches){E=performance.now();for(let Y of W.children)Y.userData.c=Y.material.color.clone()}Et.placed=y,Et.dirty?.()}let E=0,M=()=>{let y=Math.min(1,(performance.now()-E)/1100),_=y*y*(3-2*y);for(let v of c.children)v.material.color.copy(v.userData.c).multiplyScalar(_);y<1?Et.dirty?.():E=0},P=[0,1,2].map(()=>{let y=new Jl(16777215,1,0,2);return e.add(y),y}),$=y=>{f=Td[y.place]||Td.yard,f.p.forEach((v,T)=>sn.uLp.value[T].set(...v)),sn.uLc.value.setRGB(...f.c).multiplyScalar(f.k),sn.uAm.value.setRGB(...f.am),sn.uSoft.value=f.soft,sn.uCo.value.set(...f.co),P.forEach((v,T)=>{v.position.set(...f.p[T]),v.color.setRGB(...f.c),v.intensity=f.k*2.4});let _=h;h=Im(t,Et.pan,new ie(ta[y.cloth]||ta.green),f.wb),e.environment=h.texture,e.environmentIntensity=f.e,_?.dispose(),h=h},V=new Qa(.028575,56,40),Z=y=>{let _=g.get(y);return _||(_=new ce(V,Cm(Lm(y))),_.userData.id=y,e.add(_),g.set(y,_)),_};for(let y=0;y<16;y++)Z(y).visible=!1;let rt=new bn,j=()=>{let y=(T,L)=>{let U=new Za(T.map(([W,R])=>new yt(W,-R)).reverse(),32),H=new ce(U,L);rt.add(H)},_=pc(fc(1024,2048,(T,L,U)=>{T.drawImage(x.wood,0,0,2048,512,0,0,L,U),T.save(),T.translate(L/2,U/2),T.rotate(Vn/2),T.filter="none",T.drawImage(x.wood,-U/2,-L/2,U,L),T.restore(),T.fillStyle="rgba(26,6,2,.35)",T.fillRect(0,0,L,U);let H=(W,R,at,Y,J)=>{T.fillStyle=J,T.beginPath(),T.moveTo(W-Y,R),T.lineTo(W+Y,R),T.lineTo(W,at),T.fill()};for(let W=0;W<4;W++){let R=(W+.5)*L/4;H(R,0,820,118,"#efe2c4"),H(R,0,770,106,"#0f0b0a"),H(R,0,560,74,"#a3231c"),H(R,0,500,62,"#0f0b0a")}T.fillStyle="#0c0a0a",T.fillRect(0,960,L,560);for(let W=0;W<2600;W++)T.fillStyle=`rgba(${Math.random()<.5?"235,225,205":"60,50,48"},${Math.random()*.5})`,T.fillRect(Math.random()*L,960+Math.random()*560,5,2);T.fillStyle="#efe2c4";for(let W of[940,952,1520,1532])T.fillRect(0,W,L,6);for(let W=0;W<8;W++){let R=(W+.5)*L/8;T.fillStyle="#efe2c4",T.beginPath(),T.moveTo(R-52,1860),T.lineTo(R+52,1860),T.lineTo(R,1660),T.fill(),T.fillStyle="#a3231c",T.beginPath(),T.moveTo(R-32,1850),T.lineTo(R+32,1850),T.lineTo(R,1722),T.fill()}T.fillStyle="#efe2c4",T.fillRect(0,1870,L,8),T.fillStyle="#0c0a0a",T.fillRect(0,1930,L,118)})),v=Qr(x.maple,{wrapS:In,wrapT:In,rotation:Vn/2});v.repeat.set(1.4,.45),_.anisotropy=8,y([[0,-.0022],[.003,-.002],[.0052,-8e-4],[.0062,.001],[.0063,.008]],p({roughness:1},3112900)),y([[.0063,.008],[.0064,.011]],p({roughness:.8},4860440)),y([[.0064,.011],[.0065,.034]],p({roughness:.28,clearcoat:1,clearcoatRoughness:.1},16051416)),y([[.0065,.034],[.0068,.3],[.0085,.6],[.0104,.78]],p({map:v,roughness:.38,clearcoat:.8,clearcoatRoughness:.12})),y([[.0104,.78],[.0109,.782],[.0109,.8],[.0106,.802]],p({roughness:.18,metalness:1},14462546)),y([[.0106,.802],[.0125,1.1],[.0147,1.42],[.0147,1.43]],p({map:_,roughness:.32,clearcoat:1,clearcoatRoughness:.05})),y([[.0147,1.43],[.0142,1.45],[.01,1.458],[0,1.459]],p({roughness:.9},1118481))};e.add(rt),rt.visible=!1;let ct=(y,_=16777215)=>new Dn({color:_,transparent:!0,opacity:y,depthWrite:!1}),G=y=>{let _=new ce(new Ii(1,.0042).translate(.5,0,0).rotateX(-Math.PI/2),ct(y));return _.renderOrder=2,e.add(_),_},_t=new ce(new Zs(.028575*.9,.028575,36).rotateX(-Math.PI/2),ct(.85));e.add(_t);let Lt=G(.75),Nt=G(.9),Zt=G(.62),Vt=new ce(new Zs(.028575*1.45,.028575*1.7,40).rotateX(-Math.PI/2),ct(.9,9425151));e.add(Vt);let et=(y,_,v,T,L)=>{y.visible=L>.002,y.position.set(_,.0025,v),y.rotation.y=-T,y.scale.x=Math.max(L,1e-4)},pt=new bn;e.add(pt);let At=new bn,wt=new bn;e.add(At,wt);let Gt=(y,_)=>{let v=y.length,T=new Float32Array(v*6),L=[];for(let H=0;H<v;H++){let W=y[Math.max(0,H-1)],R=y[H],at=y[Math.min(v-1,H+1)],Y=Math.hypot(R[0]-W[0],R[1]-W[1])||1,J=Math.hypot(at[0]-R[0],at[1]-R[1])||1,st=(R[0]-W[0])/Y+(at[0]-R[0])/J,ot=(R[1]-W[1])/Y+(at[1]-R[1])/J,k=Math.hypot(st,ot)||1;if(st*=_/2/k,ot*=_/2/k,T.set([R[0]-ot,.0022,R[1]+st,R[0]+ot,.0022,R[1]-st],H*6),H){let gt=H*2;L.push(gt-2,gt,gt-1,gt-1,gt,gt+1)}}let U=new Fe;return U.setAttribute("position",new ze(T,3)),U.setIndex(L),U},te={},Wt=(y,_)=>te[y+""+_]||=new Xa({alphaTest:.5,map:pc(fc(96,96,(v,T)=>{v.fillStyle=_?"#ffc21a":"#0c231c",v.beginPath(),v.arc(T/2,T/2,45,0,7),v.fill(),v.lineWidth=6,v.strokeStyle=_?"#0c231c":"#f6f1e4",v.beginPath(),v.arc(T/2,T/2,40,0,7),v.stroke(),v.fillStyle=_?"#0c231c":"#f6f1e4",v.font="700 54px Marhey, sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText(Ge(y),T/2,T/2+4)}))}),se=new bn;for(let y=0;y<6;y++){let _=new ce(new Zs(.86,1.08,44).rotateX(-Math.PI/2),ct(.6));_.renderOrder=3,se.add(_)}se.visible=!1,e.add(se);let lt=new ce(new qs(1,32).rotateX(-Math.PI/2),ct(.55,2794751));lt.renderOrder=3,se.add(lt);let vt=new Zs(.028575*1.4,.028575*1.72,40).rotateX(-Math.PI/2),I=ct(.95,16761370),kt=async()=>{try{let[y,,_,v]=await Promise.all([w("wood"),w("maple"),w("felt"),w("leather"),document.fonts.load("700 60px Marhey","٨ب").catch(()=>{})]),T={wrapS:In,wrapT:In};m.woodT=Qr(y,T),m.wood=wd(m.woodT),m.leather=Qr(v,T),m.leather.repeat.set(9,1),sn.uFelt.value=Qr(Pm(_),{...T,colorSpace:pi,anisotropy:8});for(let[L,U]of g)U.material.map.dispose(),U.material.map=Lm(L);j()}catch(y){throw Et.base=null,y}},xt={},Dt=y=>`lm-${y.place==="hall"?"hall":"yard"}-${ic[y.pocket]?y.pocket:"normal"}`,Rt=async y=>{let _=Dt(y);xt[_]||=Qr(await w(_),{colorSpace:pi,generateMipmaps:!1,minFilter:dn,anisotropy:1})},Et={gl:t,scene:e,cam:i,balls:g,async setup(y){let _=y.place+y.cloth+y.pocket;if(Et.k===_)return!0;Et.k=_;try{let[T]=await Promise.all([w(y.place+"-pano"),Et.base||=kt(),Rt(y)]);if(Et.pl!==y.place&&(Et.pl=y.place,Et.room=F(y.place),!c)){let L=()=>{Et.room=F(y.place),Et.room.catch(U)},U=()=>setTimeout(()=>{Et.pl===y.place&&!c&&L()},4e3);Et.room.catch(U)}c&&await Et.room,Et.k===_&&(Et.pan=T)}catch(T){throw Et.k=Et.pl="",T}if(Et.k!==_)return!1;$(y),sn.uLm.value=xt[Dt(y)],S(y),e.traverse(T=>{T.material?.envMap&&(T.material.envMap=null,T.material.needsUpdate=!0)}),Et.ready=!0;let v=[];return e.traverse(T=>{T.visible||(v.push(T),T.visible=!0)}),Et.render(),v.forEach(T=>T.visible=!1),!0},set(y){let _=new Set;for(let v of y){_.add(v.id);let T=Z(v.id);T.visible=!v.out,T.position.set(v.x,.028575,v.z),v.q&&T.quaternion.set(...v.q)}for(let[v,T]of g)_.has(v)||(T.visible=!1)},frame(y,_){let v=y.frames.length-1,T=Math.min(v,Math.max(0,_*60)),L=Math.floor(T),U=T-L,H=y.frames[L],W=y.frames[Math.min(v,L+1)],R=new Pn;y.ids.forEach((at,Y)=>{let J=Y*no,st=Z(at);st.visible=!H[J+7],st.visible&&(st.position.set(H[J]+(W[J]-H[J])*U,.028575+H[J+1]+(W[J+1]-H[J+1])*U,H[J+2]+(W[J+2]-H[J+2])*U),st.quaternion.set(H[J+3],H[J+4],H[J+5],H[J+6]).slerp(R.set(W[J+3],W[J+4],W[J+5],W[J+6]),U))})},cue(y,_,v,T=0,L=0,U=0,H=0){if(rt.visible=!!y,!y)return;let W=Math.max(.03,H),R=Math.cos(v),at=Math.sin(v),Y=.028575+.008+T,J=-at*L*.028575,st=R*L*.028575;rt.position.set(_.x-R*Y*Math.cos(W)+J,.028575+U*.028575+Y*Math.sin(W),_.z-at*Y*Math.cos(W)+st),rt.quaternion.setFromUnitVectors(Ze(0,1,0),Ze(R*Math.cos(W),-Math.sin(W),at*Math.cos(W)))},aim(y,_,v,T,L,U,H=9){let W=!!y&&L!=="none";if(_t.visible=W,Lt.visible=Nt.visible=Zt.visible=!1,!W)return;let R=L==="long"?1:.3;if(et(Lt,y.x+Math.cos(_)*.028575,y.z+Math.sin(_)*.028575,_,v.d-2*.028575),_t.position.set(v.x,.003,v.z),T){let at=U&&U.o!==null?U.o:Math.atan2(T.z-v.z,T.x-v.x),Y=Math.cos(at-_),J=Math.sin(_-at)>=0?at+Math.PI/2:at-Math.PI/2,st=R*Math.max(.15,Y);if(L==="long"){let ot=Math.cos(at),k=Math.sin(at),gt=(mt,Ut,O)=>O?((O>0?mt-.028575:-mt+.028575)-Ut)/O:9;st=Math.max(0,Math.min(gt(1.12,T.x,ot),gt(.56,T.z,k)))}st=Math.min(st,Math.max(0,U?.far??H)),et(Nt,T.x+Math.cos(at)*.028575,T.z+Math.sin(at)*.028575,at,st),U?et(Zt,v.x,v.z,U.a,U.d>.03?U.d:0):et(Zt,v.x,v.z,J,.16*Math.abs(Math.sin(_-at)))}},ringColor(y){_t.material.color.set(y?16777215:16747130)},calls(y,_,v=0){if(se.visible=!!y,!y)return;se.children.forEach((L,U)=>{if(L===lt)return;let H=Et.pk[U],W=U===_;L.position.set(H.x,.062,H.z),L.scale.setScalar((H.r+.016)*(W?1.12:1)),L.visible=W||_==null,L.material.color.set(W?2794751:16183780),L.material.opacity=W?1:.45+.35*Math.sin(v/260)});let T=Et.pk[_];lt.visible=!!T,T&&(lt.position.set(T.x,.02,T.z),lt.scale.setScalar(T.r*.8))},halo(y,_=!0){Vt.visible=!!y,y&&(Vt.position.set(y.x,.003,y.z),Vt.material.color.set(_?9425151:16743018))},trail(y){if(!y){pt.children.forEach(L=>L.geometry.dispose()),pt.clear();return}for(;pt.children.length>5;){let L=pt.children[0];L.geometry.dispose(),pt.remove(L)}pt.children.forEach(L=>L.material.opacity*=.55);let _=y.ids.indexOf(0)*no,v=[];for(let L of y.frames)L[_+7]||v.push(L[_],.004,L[_+2]);let T=new Fe;T.setAttribute("position",new ye(v,3)),pt.add(new kl(T,new $a({color:12575999,transparent:!0,opacity:.9})))},tryLine(y){if(!y){At.children.forEach(v=>{v.geometry.dispose(),v.material.dispose()}),At.clear();return}if(At.children.length>59){let v=At.children[0];v.geometry.dispose(),v.material.dispose(),At.remove(v)}for(let v of At.children)v.material.opacity=.2;y.length<2&&(y=[y[0],y[0]]);let _=new ce(Gt(y,.007),new Dn({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,side:pn}));_.renderOrder=1,_.frustumCulled=!1,_.userData.p=y,At.add(_)},tryDrop(){let y=At.children.at(-1);y&&(y.geometry.dispose(),y.material.dispose(),At.remove(y))},tryGo(y){let _=At.children.at(-1);_&&_.geometry.setDrawRange(0,Math.max(0,Math.floor(y))*6)},tryEnd(y){let _=At.children.at(-1);_&&(_.geometry.setDrawRange(0,1/0),y&&(_.geometry.dispose(),_.geometry=Gt(_.userData.p,.012)),_.material.color.set(y?16761370:16767428),_.material.opacity=y?1:.5,_.renderOrder=y?2:1)},goals(y,_=0){if(wt.clear(),!y)return;let v={},T={};y.rails.forEach(L=>v[L]=(v[L]||0)+1),y.rails.forEach((L,U)=>{let H=T[L]=(T[L]||0)+1,W=new Dl(Wt(U+1,U<_)),R=L[1]==="+"?1:-1,at=(H-(v[L]+1)/2)*.62+(L[0]==="Z"?.28:0);W.position.set(L[0]==="X"?R*(1.12+.07):at,.085,L[0]==="Z"?R*(.56+.07):at),W.scale.setScalar(.1),wt.add(W)}),y.target.forEach(([L,U])=>{let H=new ce(vt,I);H.position.set(L,.0026,U),H.renderOrder=2,wt.add(H)})},size(y,_){a=y,o=_,t.setPixelRatio(r),t.setSize(y,_,!1),s.size(y,_,r),i.aspect=y/_,i.fov=y<_?60:42,i.updateProjectionMatrix()},slower(y){let _=y?1:1.2;return r<=_?sn.uRf.value?(sn.uRf.value=0,!0):!1:(r=Math.max(_,r-.3),Et.size(a,o),!0)},mirror(y){sn.uRf.value=y?1:0},focus(y,_){d[0]+=(y-d[0])*.12,d[1]+=(_-d[1])*.12},render(y=0){E&&M(),C.value=i.near>.1?1:0;let _=0;if(Et.ready){for(let v of g.values())if(v.visible&&_<16){let T=v.quaternion;sn.uB.value[_].set(v.position.x,v.position.y,v.position.z,.028575),sn.uC.value[_].copy(Um[v.userData.id]||Um[8]),sn.uY.value[_].set(2*(T.x*T.y-T.w*T.z),1-2*(T.x*T.x+T.z*T.z),2*(T.y*T.z+T.w*T.x),0),sn.uZ.value[_++].set(2*(T.x*T.z+T.w*T.y),2*(T.y*T.z-T.w*T.x),1-2*(T.x*T.x+T.y*T.y),0)}}for(;_<16;)sn.uB.value[_++].w=0;s.render(e,i,d[0],d[1],f.ex,y)},pick(y,_){let v=new Kl;v.setFromCamera(new yt(y,_),i);let T=Ze();return v.ray.intersectPlane(new fi(Ze(0,1,0),-.028575),T)?{x:T.x,z:T.z}:null},fitLight(y){f.p.forEach((_,v)=>{P[v].position.set(...y&&v<2?[v?2.35:1.1,.95,-.1]:_),P[v].intensity=y?1.5:f.k*2.4})},screen(y,_){let v=Ze(y,.028575,_).project(i);return{x:(v.x+1)/2,y:(1-v.y)/2}},view(y,_,v,T){let L=new ae().lookAt(y,_,v),U=new Pn().setFromRotationMatrix(L);T>=1?(i.position.copy(y),i.quaternion.copy(U)):(i.position.lerp(y,T),i.quaternion.slerp(U,T))},V:Ze},Pt=Am(e,i,()=>rt,1.12,.56,()=>Et.dirty?.(),()=>{let y=[];for(let[_,v]of g)v.visible&&y.push({id:_,x:v.position.x,z:v.position.z});return y});return Object.assign(Et,{person:Pt.person,shooter:Pt.shooter,ready4:Pt.ready,people:Pt.step,tags:Pt.tags,leave:Pt.leave,men:Pt.men}),Et}var Hn=-1.12/2,Om=1.12/2,oo=n=>n===8?2:n<8?0:1,Fm=["السادة","المخطط"];function Ad(n=Math.random){let t=[1,2,3,4,5,6,7],e=[9,10,11,12,13,14,15],i=c=>{for(let h=c.length-1;h>0;h--){let u=Math.floor(n()*(h+1));[c[h],c[u]]=[c[u],c[h]]}return c};i(t),i(e);let s=Array(15);s[4]=8;let r=n()<.5;s[10]=r?t.pop():e.pop(),s[14]=r?e.pop():t.pop();let a=i([...t,...e]);for(let c=0;c<15;c++)s[c]??=a.pop();let o=[Qe(0,Hn-.1,0)],l=0;for(let c=0;c<5;c++)for(let h=0;h<=c;h++){let u=Math.PI*n(),f=n()*6;o.push({...Qe(s[l++],Om+c*(.028575*Math.sqrt(3)+1e-4)+(n()-.5)*1e-4,(h-c/2)*(2*.028575+1e-4)+(n()-.5)*1e-4),q:[Math.sin(u/2)*Math.cos(f),0,Math.sin(u/2)*Math.sin(f),Math.cos(u/2)]})}return o}var sr=(n,t,e=0,i=[0,0])=>({cfg:n,teams:t,score:i,team:e,start:e,who:[0,0],grp:null,brk:!0,hand:2,over:null,b:Ad(),n:0}),si=n=>n.teams[n.team][n.who[n.team]%n.teams[n.team].length],lo=(n,t=n.team)=>n.grp===null?null:t===0?n.grp:1-n.grp,co=(n,t)=>{let e=lo(n,t);return e===null?null:n.b.filter(i=>i.id&&!i.out&&oo(i.id)===e).length},Ss=(n,t)=>{if(!t)return!1;let e=lo(n);return e===null?n.brk||oo(t)!==2:co(n,n.team)?oo(t)===e:t===8},Qi=(n,t,e)=>sc(n.b,t,e)&&(n.hand!==2||t<=Hn+1e-6),tb=(n,t,e)=>{let i=n.find(a=>a.id===t);i.out=0,i.q=[0,0,0,1],i.z=0;let s=a=>n.every(o=>o===i||o.out||(o.x-a)**2+o.z**2>=4.02*.028575*.028575),r=e;for(;!s(r)&&r<1.12-.028575;)r+=.002;if(!s(r))for(r=e;!s(r)&&r>-1.12+.028575;)r-=.002;i.x=r},mc=n=>!n.brk&&n.grp!==null&&co(n,n.team)===0;function ho(n,t,e){let i=structuredClone(n),s={left:co(n,n.team),g:lo(n)},r=t.potted.map(f=>f.id),a=[];i.n++,i.b=t.balls.map(f=>({...f})),i.hand=0;let o=r.includes(0),l=r.includes(8),c=r.filter(f=>f&&f!==8),h="";o?h="طاحت البيضا":t.first===null?h="البيضا ما لمست أي كورة":Ss(n,t.first)||(h=s.g===null?"ضرب السودا أول":s.left?`ضرب كورة مو من ${Fm[s.g]}`:"لازم يضرب السودا أول");let u=!1;if(n.brk)i.brk=!1,l&&(tb(i.b,8,Om),a.push("السودا طاحت بالكسرة ورجعت مكانها")),u=!h&&r.length>0,h&&(i.hand=2);else{if(l){let f=s.g!==null&&s.left===0,d=t.potted.find(x=>x.id===8).p===e,g=!h&&f&&d;return i.over=g?n.team:1-n.team,i.why=g?"نزّل السودا بالجيب اللي اختاره":f?h?`السودا طاحت مع فاول: ${h}`:"السودا طاحت بجيب غير اللي اختاره":"السودا طاحت قبل وقتها",i.score[i.over]++,i.foul="",{S:i,foul:"",msg:a,pot:r}}if(!h&&s.g===null&&c.length){let f=oo(c[0]);i.grp=n.team===0?f:1-f,a.push(`${Fm[f]} له`),u=!0,i.set=!0}else!h&&s.g!==null&&(u=c.some(f=>oo(f)===s.g));h&&(i.hand=1)}if(o){let f=i.b.find(d=>d.id===0);f.out=0,f.q=[0,0,0,1],eb(i)}return u||(i.who[n.team]++,i.team=1-n.team),i.foul=h,{S:i,foul:h,msg:a,pot:r,keep:u}}function eb(n){let t=n.b.find(e=>e.id===0);for(let e=Hn-.1;e>-1.12+.028575;e-=.03)for(let i of[0,.1,-.1,.25,-.25])if(Qi(n,e,i)){t.x=e,t.z=i;return}}var Rd=n=>{let t=structuredClone(n);return t.n++,t.who[n.team]++,t.team=1-n.team,t.hand=n.brk?2:1,t.foul="خلص وقته",t};var Cd={easy:.036,mid:.0095,hard:.0022},nb={easy:8,mid:22,hard:60},Bm=(n,t,e,i,s,r)=>{let a=i-t,o=s-e,l=a*a+o*o;return n.every(c=>{if(c.out||r.includes(c.id))return!0;let h=Math.max(0,Math.min(1,((c.x-t)*a+(c.z-e)*o)/l));return Math.hypot(c.x-t-h*a,c.z-e-h*o)>2*.028575*.99})},Id=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());function gc(n,t,e){let i=Ki(n.cfg.pocket),s=[];for(let r of n.b)if(!(r.out||!Ss(n,r.id)))for(let a of i.pockets){let o=a.mx-r.x,l=a.mz-r.z,c=Math.hypot(o,l)||1e-6,h=r.x-o/c*2*.028575,u=r.z-l/c*2*.028575;if(Math.abs(h)>1.12-.028575||Math.abs(u)>.56-.028575)continue;let f=h-t,d=u-e,g=Math.hypot(f,d)||1e-6,x=Math.acos(Math.max(-1,Math.min(1,(f*o+d*l)/(g*c))));if(x>1.25)continue;let m=a.x===0?Math.abs(l)/c:1;m<.55||!Bm(n.b,r.x,r.z,a.mx,a.mz,[r.id,0])||!Bm(n.b,t,e,h,u,[r.id,0])||s.push({ang:Math.atan2(d,f),id:r.id,k:i.pockets.indexOf(a),px:o,pz:l,pd:c,cd:g,cut:x,ease:Math.cos(x)*m/((.35+c)*(.45+g))})}return s.sort((r,a)=>a.ease-r.ease)}var ib=(n,t,e,i,s)=>{let r=Math.atan2(e.pz,e.px),a=e.ang;for(let o=0;o<2;o++){let l=_i([Qe(0,n.x,n.z),Qe(1,t.x,t.z)],{s:tr(a,i,0,s)},"normal",{fast:1,stop:1,max:3});if(l.dir===null||l.dir===void 0)return e.ang;r-=Math.atan2(Math.sin(l.dir-Math.atan2(e.pz,e.px)),Math.cos(l.dir-Math.atan2(e.pz,e.px))),a=Math.atan2(t.z-Math.sin(r)*2*.028575-n.z,t.x-Math.cos(r)*2*.028575-n.x)}return a},sb=n=>Math.min(5.5,1.05+1.15*Math.sqrt(n.cd*.5+n.pd)/Math.max(.35,Math.cos(n.cut)));async function Pd(n,t){let e=()=>new Promise(x=>setTimeout(x,0)),i=n.b.find(x=>x.id===0),s=null;if(n.brk){let x=(Math.random()-.5)*.3;Qi(n,Hn-.06,x)&&(s={x:Hn-.06,z:x});let m=s||i,p=n.b.filter(b=>b.id).reduce((b,w)=>w.x<b.x?w:b);return{place:s,shot:{ang:Math.atan2(p.z-m.z,p.x-m.x)+Id()*Cd[t]*.3,v:t==="easy"?7.4:10+Math.random()*.9,a:0,b:0,el:0}}}if(n.hand){let x=-1,m=Ki(n.cfg.pocket);for(let p of n.b)if(!p.out&&Ss(n,p.id))for(let b of m.pockets)for(let w of[.2,.32,.5])for(let S of[0,.3,-.3]){let N=Math.atan2(b.mz-p.z,b.mx-p.x)+S,C=p.x-Math.cos(N)*w,D=p.z-Math.sin(N)*w;if(!Qi(n,C,D))continue;let F=gc(n,C,D)[0];F&&F.ease>x&&(x=F.ease,s={x:C,z:D})}s&&(n=structuredClone(n),Object.assign(n.b.find(p=>p.id===0),s))}let r=n.b.find(x=>x.id===0),a=gc(n,r.x,r.z).slice(0,t==="hard"?9:t==="mid"?5:3),o=n.b.map(({id:x,x:m,z:p,out:b})=>({id:x,x:m,z:p,out:b})),l=()=>{let x=n.b.find(p=>p.id===8),m=Ki(n.cfg.pocket).pockets;return m.reduce((p,b,w)=>Math.hypot(b.x-x.x,b.z-x.z)<Math.hypot(m[p].x-x.x,m[p].z-x.z)?w:p,0)},c=null,h=0,u=mc(n),f=async(x,m)=>{let p=_i(o,x,n.cfg.pocket,{fast:1,max:16});u&&x.k==null&&(x.k=p.potted.find(S=>S.id===8)?.p??l());let b=ho({...n,hand:0},p,x.k),w=0;if(b.S.over!==null)w=b.S.over===n.team?1e3:-1e3;else if(b.foul)w=-60;else if(b.keep){let S=b.S.b.find(C=>C.id===0),N=gc(b.S,S.x,S.z)[0];w=60+m*14+(N?Math.min(3,N.ease)*(t==="hard"?16:5):-10)}else{let S=b.S.b.find(C=>C.id===0),N=gc(b.S,S.x,S.z)[0];w=N?-Math.min(3,N.ease)*8:8}(!c||w>c.v)&&(c={v:w,shot:x}),++h%2===0&&await e()},d=nb[t];for(let x of a)for(let m of[1,1.35,.85])for(let p of t==="easy"?[0]:[0,.35,-.35])if(h<d){let b=sb(x)*m;await f({ang:ib(r,n.b.find(w=>w.id===x.id),x,b,p),v:b,a:0,b:p,el:0,k:x.k},x.ease)}if(!c||c.v<0){h=0;let x=n.b.filter(m=>!m.out&&Ss(n,m.id));for(let m of x)await f({ang:Math.atan2(m.z-r.z,m.x-r.x)+(Math.random()-.5)*.04,v:1.8,a:0,b:0,el:0},0);for(let m=0;m<70&&(c.v<0||m<12);m++)await f({ang:Math.random()*6.2832,v:1.6+Math.random()*2,a:0,b:0,el:0},0)}let g={...c.shot};return g.ang+=Id()*Cd[t],g.v*=1+Id()*Cd[t]*3,{place:s,shot:g}}var xc=[3,1],Vm=20,ts=(n,t,e,i,s)=>Array.from({length:s},(r,a)=>[n+(e-n)*a/(s-1),t+(i-t)*a/(s-1)]),mn=[{id:"one",name:"جدار واحد",lv:"سهل",goal:"اضرب الجدار، وبعده نزّل الحمرا.",tip:"اضرب وسط البيضا، واسحب لين يطلع لك قوية. صوّب على الجدار بعد جيب الوسط بشوي.",cue:[-.5,.1],target:[[1.05,.49]],block:ts(.3,.2,.3,.46,5),rails:["Z-"],solution:{ang:5.48475,v:5.1071,a:0,b:0,el:0}},{id:"two",name:"ثنتين بضربة",lv:"سهل",goal:"نزّل الحمرا والصفرا بضربة وحدة، بدون جدران.",tip:"اضرب الحمرا هادية، والبيضا فوق الوسط عشان تكمل للصفرا.",cue:[-.55,.12],target:[[0,.515],[1.045,.485]],block:[],rails:[],solution:{ang:.58423,v:2.3687,a:.0543,b:.2656,el:0}},{id:"tour",name:"لفة الطاولة",lv:"وسط",goal:"لف على ثلاث جدران بالترتيب، ونزّل الحمرا.",tip:"اضرب البيضا يمين وفوق الوسط شوي، وصوّب على الجدار بعد نص الطاولة.",cue:[-.55,.05],target:[[-1.05,-.49]],block:[...ts(-.24,.22,-.24,.48,5),[.25,0]],rails:["Z-","X+","Z+"],solution:{ang:5.58188,v:4.4837,a:.2425,b:.134,el:0}},{id:"zig",name:"رايح جاي",lv:"صعب",goal:"ثلاث جدران بالترتيب، ومن بين الصفين، ونزّل الحمرا.",tip:"اضرب البيضا تحت ويسار الوسط شوي. صوّب على الجدار قبل جيب الوسط.",cue:[-.7,.2],target:[[1.05,.49]],block:[...ts(-.1,.32,-.1,.5,4),...ts(.72,.311,.72,.5,4)],rails:["Z-","Z+","Z-"],solution:{ang:5.3256,v:6.1942,a:-.1338,b:-.3089,el:0}},{id:"curl",name:"من ورا الساتر",lv:"صعب",goal:"لف حول السودا ونزّل الحمرا، بدون جدران.",tip:"ارفع العصا فوق ٦٠ درجة، واضرب البيضا يمين، وصوّب يسار الساتر.",cue:[-.45,-.05],target:[[1.045,.485]],block:ts(-.06,.02,-.14,.24,4),rails:[],solution:{ang:6.1795,v:3.6634,a:.2858,b:-.0769,el:62/57.3}},{id:"wall",name:"ورا السور",lv:"صعب جدًا",goal:"اضرب الجدار، ولف من طرف السور، ونزّل الحمرا.",tip:"ارفع العصا قريب من ٧٥ درجة، واضرب أعلى البيضا، وقوية.",cue:[-.55,-.2],target:[[1.045,-.485]],block:ts(.35,-.27,.35,.45,13),rails:["Z+"],solution:{ang:1.15601,v:6.9112,a:.1003,b:.487,el:74/57.3}},{id:"long",name:"على طول",lv:"سهل",goal:"نزّل الحمرا على طول، ولا تخلي البيضا تلحقها.",tip:"اضرب وسط البيضا، وصوّب على نص الحمرا بالضبط.",cue:[.139,.074],target:[[.717,.36]],block:[],rails:[],solution:{ang:.46,v:3.2,a:0,b:0,el:0}},{id:"side1",name:"جدار لجيب الوسط",lv:"سهل",goal:"اضرب الجدار، وارجع نزّل الحمرا بجيب الوسط.",tip:"اضرب وسط البيضا، وصوّب على الجدار المقابل قبل نصه بشوي.",cue:[-.55,-.06],target:[[0,.52]],block:ts(-.375,.18,-.275,.32,3),rails:["Z-"],solution:{ang:5.0975,v:5.3461,a:0,b:0,el:0}},{id:"side2",name:"جدارين لجيب الوسط",lv:"وسط",goal:"جدارين بالترتيب، ونزّل الحمرا بجيب الوسط.",tip:"اضرب البيضا فوق الوسط شوي، وهادية.",cue:[-.15,.11],target:[[0,.52]],block:ts(-.165,.315,.015,.315,4),rails:["Z-","X+"],solution:{ang:5.6187,v:2.6,a:0,b:.15,el:0}},{id:"draw",name:"ارجع لها",lv:"وسط",goal:"نزّل الحمرا، وارجع بالبيضا للصفرا اللي وراك.",tip:"النقطة تحت مرة، وصوّب على نص الحمرا.",cue:[0,.39],target:[[0,.4726],[0,-.52]],block:[],rails:[],solution:{ang:1.5677,v:2.3964,a:0,b:-.4697,el:0}},{id:"long1",name:"راجع من آخر الطاولة",lv:"صعب",goal:"اضرب آخر الطاولة، وارجع نزّل الحمرا.",tip:"النقطة يسار الوسط، وقوية. صوّب على الجدار البعيد.",cue:[-.35,-.05],target:[[-1.045,.485]],block:ts(-.55,.025,-.45,.35,4),rails:["X+"],solution:{ang:.2988,v:5.9128,a:-.2782,b:-.0283,el:0}},{id:"spin",name:"من زاوية لزاوية",lv:"صعب",goal:"نزّل الحمرا والصفرا بضربة وحدة.",tip:"النقطة يسار. البيضا تنزّل الحمرا، وبعد الجدار تطلع يسار للصفرا.",cue:[.51,.245],target:[[1.045,.485],[1.045,-.485]],block:[],rails:[],solution:{ang:.369,v:5.1331,a:-.4272,b:-.1891,el:0}}],vc=n=>[Qe(0,...n.cue),...n.target.map((t,e)=>Qe(xc[e],...t)),...n.block.map((t,e)=>Qe(Vm+e,...t))],Hm=(n,t=99)=>{let e=[];for(let i of n.ev){if(i.t>t||i.k==="ball"&&(i.a===0||i.b===0))break;i.k==="rail"&&i.id===0&&i.w!==e.at(-1)&&e.push(i.w)}return e},Ld=(n,t,e)=>{let i=Hm(t,e),s=0;for(;s<n.rails.length&&i[s]===n.rails[s];)s++;return i.length>s?-1:s},km=n=>n===1?"جدار واحد":n===2?"جدارين":`${n} جدران`;function Gm(n,t){let e=n.rails.length,i=Ld(n,t),s=t.potted.map(a=>a.id);if(t.first>=Vm)return"لمست كورة سودا.";if(i<0)return e?Hm(t).length>e?"ضربت جدار زيادة قبل الهدف.":"الجدران مو بالترتيب.":"لمست جدار قبل الهدف.";if(t.first==null)return i<e?`وقفت البيضا بعد ${i?km(i):"الضربة"}.`:"الجدران صح، بس ما لمست الهدف.";if(i<e)return i?`ضربت ${km(i)} بس من ${e}.`:"لازم تمر على الجدار أول.";if(s.includes(0))return"طاحت البيضا.";let r=n.target.filter((a,o)=>!s.includes(xc[o])).length;return r?n.target.length>1&&r===1?"طاحت وحدة، وباقي الثانية.":"لمست الهدف وما طاح.":""}var En=n=>(n*100).toFixed(1),ea=n=>n.map(([t,e],i)=>`${i?"L":"M"}${En(e)} ${En(-t)}`).join(""),uo=(n,t,e,i="")=>`<circle class="${i}" cx="${En(t)}" cy="${En(-n)}" r="${En(.028575)}" fill="${e}"/>`,na=(n,t,e,i)=>{let s=n.balls.findIndex(a=>a.id===t)*8,r=[];for(let a=Math.max(0,Math.round(e*60));a<n.frames.length&&a<=i*60&&!n.frames[a][s+7];a++)r.push([n.frames[a][s],n.frames[a][s+2]]);return r},Dd=(n,t)=>{let e=0,i=1;for(;i<n.length&&e<t;i++)e+=Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]);return n.slice(0,i)},rb={},Ud=(n,t)=>rb[n]||=t(),Nd=(n,t)=>{let[e,i]=n.at(-1),s=n[Math.max(0,n.length-5)],r=Math.atan2(-(e-s[0]),i-s[1])*57.2958;return`<path class="tip" fill="${t}" d="M3 0L-3 -3L-3 3Z" transform="translate(${En(i)} ${En(-e)}) rotate(${r.toFixed(0)})"/>`},zd=(n,t,e)=>`<rect x="${En(-e)}" y="${En(-t)}" width="${En(2*e)}" height="${En(t-n)}" fill="#0f6b3c"/>`,Fd=(n,t,e,i,s)=>`<svg class="fig" viewBox="${En(-e)} ${En(-t)} ${En(2*e)} ${En(t-n)}" role="img" aria-label="${i}">${s}</svg>`,ws=["#ffd24a","#ffffff","#8cc8f0"],Od=(n,t,e,i,s)=>`<text x="${(n.at(-1)[1]*100+i).toFixed(1)}" y="${(-n.at(-1)[0]*100+s).toFixed(1)}" fill="${e}">${t}</text>`,Wm=()=>Ud("roll",()=>{let n=[-.4,.16],t=[0,.16],e=-Math.asin(.7*.028575/.4),i=[.5,0,-.5],s=["فوق","وسط","تحت"],r=[[-1,-4],[-13,1],[-1,11]],a=i.map(c=>{let h=_i([Qe(0,...n),Qe(1,...t)],{ang:e,v:2.4,a:0,b:c,el:0},"normal");return[h,h.ev.find(u=>u.k==="ball").t]}),[o,l]=a[0];return Fd(-.55,.5,.42,"مسار البيضا بعد الضربة: النقطة فوق تكمل قدام، وتحت ترجع ورا",zd(-.55,.5,.42)+`<path class="dim" d="${ea(na(o,0,0,l))}"/><path class="dim dash" d="${ea(na(o,1,l,l+.4))}"/>`+a.map(([c,h],u)=>{let f=Dd(na(c,0,h,h+3),[.42,.26,.36][u]);return`<path stroke="${ws[u]}" d="${ea(f)}"/>${Nd(f,ws[u])}${Od(f,s[u],ws[u],...r[u])}`}).join("")+uo(...n,"#f6f1e4")+uo(...t,"#c9302c"))}),Xm=()=>Ud("side",()=>{let n=1.12-.7,t=[-.5,0,.5],e=["يسار","وسط","يمين"],i=[ws[0],ws[1],ws[2]],s=t.map(r=>{let a=_i([Qe(0,n,0)],{ang:0,v:2.2,a:r,b:0,el:0},"normal"),o=a.ev.find(l=>l.k==="rail").t;return[a,o]});return Fd(1.12-.85,1.12+.08,.37,"مسار البيضا بعد الجدار: النقطة يمين تطلعها يمين، ويسار تطلعها يسار",zd(1.12-.85,1.12,.37)+`<rect x="-37" y="${En(-1.12-.08)}" width="74" height="8" fill="#4a2616"/><path class="dim" d="${ea(na(s[1][0],0,0,s[1][1]))}"/>`+s.map(([r,a],o)=>{let l=Dd(na(r,0,a,a+2),o===1?.52:.36);return`<path stroke="${i[o]}" d="${ea(l)}"/>${Nd(l,i[o])}${Od(l,e[o],i[o],[-4,-13,4][o],o===1?3:9)}`}).join("")+uo(n,0,"#f6f1e4"))}),qm=()=>Ud("lift",()=>{let n=[[0,ws[1],"نايمة"],[55,ws[2],"مرفوعة"]].map(([t,e,i])=>{let s=_i([Qe(0,-.4,0)],{ang:-.16,v:2.6,a:.4,b:0,el:t/57.3},"normal");return[Dd(na(s,0,0,3),t?.72:.76),e,i]});return Fd(-.5,.55,.42,"مسار البيضا مع رفع العصا ودوران يمين: تلف حول الكورة",zd(-.5,.55,.42)+n.map(([t,e,i],s)=>`<path stroke="${e}" d="${ea(t)}"/>${Nd(t,e)}${Od(t,i,e,s?0:-4,-4)}`).join("")+uo(-.4,0,"#f6f1e4")+uo(-.05,.05,"#17171b","blk"))});var tn=null,_c=null,ri={off:!1},rr=()=>{try{if(tn||=new(window.AudioContext||window.webkitAudioContext),tn.state!=="running"&&tn.resume(),!_c){_c=tn.createBuffer(1,tn.sampleRate*.4,tn.sampleRate);let n=_c.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{tn=null}},fo=(n,t,e,i,s="bandpass")=>{let r=tn.createBufferSource(),a=tn.createBiquadFilter(),o=tn.createGain(),l=tn.currentTime;r.buffer=_c,a.type=s,a.frequency.value=n,a.Q.value=t,o.gain.setValueAtTime(i,l),o.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(a).connect(o).connect(tn.destination),r.start(l,Math.random()*.1,e+.02)},ia=(n,t,e,i=n)=>{let s=tn.createOscillator(),r=tn.createGain(),a=tn.currentTime;s.frequency.setValueAtTime(n,a),s.frequency.exponentialRampToValueAtTime(i,a+t),r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(1e-4,a+t),s.connect(r).connect(tn.destination),s.start(a),s.stop(a+t+.02)},$m=0,Ym=0;function ai(n,t=1){if(ri.off||!tn||tn.state!=="running")return;let e=tn.currentTime;if(e-$m>.02&&($m=e,Ym=0),!(++Ym>4))if(n==="ball"){let i=Math.min(1,t/4)**.7;fo(2600+900*i,3,.035,.9*i),ia(1900,.03,.22*i,1500)}else if(n==="rail"){let i=Math.min(1,t/5);fo(260,.8,.11,.9*i,"lowpass")}else if(n==="pot")fo(420,1,.2,.7),ia(150,.16,.35,70),setTimeout(()=>tn&&!ri.off&&fo(900,2,.06,.3),170);else if(n==="cue"){let i=.25+Math.min(1,t/7)*.7;fo(1300,1.5,.045,i),ia(320,.05,.3*i,180)}else n==="turn"?ia(520,.09,.09):n==="tick"?ia(880,.05,.08):n==="win"&&[523,659,784].forEach((i,s)=>setTimeout(()=>tn&&!ri.off&&ia(i,.3,.12),s*130))}var Jm=new URLSearchParams(location.search),yc=["localhost","127.0.0.1"].includes(location.hostname)?Jm.get("ps"):null,Km="bilyardo-ksa-",jm=()=>{if(!yc)return{debug:0,config:{iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"}};let[n,t]=yc.split(":");return{host:n,port:+t,path:"/",secure:!1,key:"peerjs",debug:0}},Zm=null,Qm=()=>Zm||=new Promise((n,t)=>{if(window.Peer)return n();let e=document.createElement("script");e.src="vendor/peerjs.min.js",e.onload=n,e.onerror=()=>{Zm=null,t()},document.head.append(e)}),Bd=n=>location.origin+location.pathname+"?r="+n+(yc?"&ps="+yc:""),po=(Jm.get("r")||"").replace(/\D/g,"").slice(0,5),Mc=n=>{let t=3735928559,e=1103547991;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),"q-"+(4294967296*(2097151&e)+(t>>>0)).toString(36)};function t0({room:n,onHi:t,onMsg:e,onDrop:i,onNet:s}){let r=new Map,a=null,o=!1,l=()=>{o||Qm().then(()=>{o||(a=new window.Peer(Km+n,jm()),a.on("open",()=>s("")),a.on("connection",u=>{r.set(u,{id:null,at:Date.now()});let f=()=>{let d=r.get(u);r.delete(u),d?.id&&![...r.values()].some(g=>g.id===d.id)&&i(d.id)};u.on("data",d=>{let g=r.get(u);if(!(!g||!d||typeof d!="object")&&(g.at=Date.now(),d.t!=="p"))if(d.t==="hi"){let x=String(d.id||"");if(!/^p-[a-z0-9]{10,24}$/.test(x))return;let m=Mc(x);d.id=m;let p=t(m,d);if(p){u.send({t:"no",m:p});return}for(let[b,w]of[...r])b!==u&&w.id===m&&r.delete(b);g.id=m,e(m,d)}else if(d.t==="bye"){let x=g.id;g.id=null,x&&i(x,1)}else g.id&&e(g.id,d)}),u.on("close",f),u.on("error",f)}),a.on("disconnected",()=>setTimeout(()=>{try{a.destroyed||a.reconnect()}catch{}},1500)),a.on("error",u=>{if(u.type==="unavailable-id"){s("نجهز الغرفة…");try{a.destroy()}catch{}setTimeout(l,3e3)}else u.type!=="peer-unavailable"&&s("النت ضعيف، نحاول نرجع…")}))}).catch(()=>{s("النت ضعيف، نحاول نرجع…"),setTimeout(l,3e3)})};l();let c=(u,f)=>{try{u.open&&u.send(f)}catch{}},h=setInterval(()=>{for(let[u,f]of[...r])if(Date.now()-f.at>15e3){r.delete(u);try{u.close()}catch{}f.id&&![...r.values()].some(d=>d.id===f.id)&&i(f.id)}else c(u,{t:"p"})},4e3);return{to:(u,f)=>{for(let[d,g]of r)g.id===u&&c(d,f)},all:(u,f)=>{for(let[d,g]of r)g.id&&g.id!==f&&c(d,u)},close(){for(let u of r.keys())c(u,{t:"end"});o=!0,clearInterval(h),setTimeout(()=>{try{a.destroy()}catch{}},400)}}}function e0({room:n,hello:t,onMsg:e,onNet:i,onEnd:s}){let r=null,a=null,o=0,l=null,c=!1,h=0,u=(p=2500)=>{if(!c){if(l){if(p)return;clearTimeout(l)}l=setTimeout(()=>{l=null;let b=a;a=null;try{b&&b.close()}catch{}if(h||!p)try{r&&r.destroy()}catch{}g()},p)}},f=()=>{h++,o=Date.now(),i(h>1?"لقينا الغرفة، بس ما وصلنا لها. تأكدوا إن الغرفة مفتوحة عند صاحبها، وادخلوا كلكم على نفس الواي فاي. نحاول لحالنا…":"الاتصال بطيء، نحاول مرة ثانية…"),u()},d=p=>{if(!c){c=!0,clearInterval(x);try{r.destroy()}catch{}s(p)}},g=()=>{c||Qm().then(()=>{if(c)return;(!r||r.destroyed)&&(r=new window.Peer(jm()),r.on("error",b=>{i(b.type==="peer-unavailable"?"ما لقينا الغرفة. تأكد من الرمز وإنها مفتوحة.":"النت ضعيف، نحاول مرة ثانية…"),u()}),r.on("disconnected",()=>setTimeout(()=>{try{r.destroyed||r.reconnect()}catch{}},1500)));let p=()=>{let b=r.connect(Km+n,{reliable:!0,serialization:"json"});if(!b)return u();a=b,o=Date.now(),b.on("open",()=>{b.was=1,h=0,o=Date.now(),i(""),b.send({t:"hi",...t()})}),b.on("data",w=>{if(o=Date.now(),!(!w||w.t==="p")){if(w.t==="no")return d(w.m);if(w.t==="end")return d("صاحب الغرفة قفلها.");e(w)}}),b.on("close",()=>{a===b&&!c&&!l&&(b.was&&i("انقطع الاتصال، نرجع نتصل…"),u())}),b.on("error",()=>{a===b&&!c&&!l&&!b.was&&f()})};r.open?p():r.once("open",p)}).catch(()=>{i("النت ضعيف، نحاول مرة ثانية…"),u()})},x=setInterval(()=>{try{a?.open&&a.send({t:"p"})}catch{}if(a&&!a.open&&!a.was&&!l&&o&&Date.now()-o>11e3)return f();o&&Date.now()-o>14e3&&(o=Date.now(),i("انقطع الاتصال، نرجع نتصل…"),u())},4e3),m=()=>{!c&&!document.hidden&&!a?.open&&Date.now()-o>1500&&u(0)};return addEventListener("online",m),document.addEventListener("visibilitychange",m),i("ندخلك الغرفة…"),g(),{send:p=>{try{if(a?.open)return a.send(p),!0}catch{}return!1},close(){try{a?.open&&a.send({t:"bye"})}catch{}setTimeout(()=>d(""),200)}}}var $e=n=>document.getElementById(n),Ts=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Me={get(n,t){try{return JSON.parse(localStorage.getItem("bl-"+n))??t}catch{return t}},set(n,t){try{t==null?localStorage.removeItem("bl-"+n):localStorage.setItem("bl-"+n,JSON.stringify(t))}catch{}}},ob=n=>String(n).replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)),pe=(n,t,e)=>Math.min(e,Math.max(t,n)),nf=n=>structuredClone(n),gn=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,be={x:gn('<path d="M6 6l12 12M18 6L6 18"/>'),menu:gn('<path d="M5 7h14M5 12h14M5 17h9"/>'),back:gn('<path d="M9 5l7 7-7 7"/>'),top:gn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10" opacity=".5"/>'),eye:gn('<path d="M3 17L21 7M3 17l3-5M21 7l-6 0"/>'),rep:gn('<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>'),play:gn('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),stop:gn('<path d="M8 5v14M16 5v14"/>'),hand:gn('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),down:gn('<path d="M12 5v13M6 13l6 6 6-6"/>'),on:gn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'),off:gn('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),cpu:gn('<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 11v2M14 11v2M12 3v3M3 12h3M18 12h3"/>'),two:gn('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19q1-5 5-5t5 5M13 15q6-3 8 4"/>'),key:gn('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>'),free:gn('<path d="M4 20L17 7M17 7l3-3M14 4l6 6"/>')};be.star=gn('<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z"/>');var qd=()=>Me.get("tr",{}),lb={place:"yard",cloth:"green",pocket:"normal",aim:"short",clock:0,race:1},en={...lb,...Me.get("cfg",{})},yo=Me.get("level","mid"),ca=Me.get("cnt",2),Ui=Me.get("names",[]),Mo=Me.get("me",""),ns=[0,1,2,3].map(n=>nr(Me.get("looks",[])[n],n)),ha=0,sf=0;Mo||(Mo="p-"+Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(36)).join("").slice(0,18).padEnd(12,"0"),Me.set("me",Mo));var Is=Mc(Mo);ri.off=!!Me.get("mute",0);var lr=Me.get("mir",1),cb={place:{yard:"المجلس",hall:"الصالة"},cloth:{green:"أخضر",blue:"أزرق",wine:"عنابي",camel:"وبري"},pocket:{wide:"واسعة",normal:"عادية",tight:"ضيقة"},aim:{long:"طويل",short:"قصير",none:"بدون"},clock:{0:"مفتوح",30:"٣٠ ثانية",45:"٤٥ ثانية",60:"٦٠ ثانية"},race:{1:"شوط واحد",2:"شوطين",3:"٣ أشواط",5:"٥ أشواط"},level:{easy:"سهل",mid:"وسط",hard:"صعب"},cnt:{2:"اثنين",4:"أربعة، فريقين"}},$d={cue:"خلف العصا",full:"الطاولة كاملة",top:"من فوق"},ft=zm($e("cv"));ft.dirty=()=>{Dc=performance.now()};ft.mirror(lr);var z=null,ut="menu",ht={ang:0,a:0,b:0,el:0,p:0,k:null},rn=!1,es=Me.get("tilt3",0),Un=innerWidth<innerHeight?0:-Math.PI/2,Ye=!1,So=!1,Cs=Me.get("tilt3",null)===null&&Me.get("pv","cue")==="full"?"cue":Me.get("pv","cue"),It={on:!1,x:0,h:.85,z:0,y:0,p:0},wo=0,sa=0,Nn=innerHeight;var fe=null,Kt=null,Dc=0,hb=!1,ua=0,Yt=null,zi=null,wi=null,Uc="",An={a:.6,p:.5,d:2.4},Xt=null,Je=!1,ub=!0,Oe=null,Fi=0,n0=Me.get("tip",0),xe=()=>{Dc=performance.now()},i0=()=>z.S,Be=()=>z.S.b.find(n=>n.id===0),we=()=>!!z&&(z.mode==="free"||z.mode==="local"||z.mode==="ai"&&i0().team===0||z.mode==="net"&&si(i0())?.id===Is),To=(n=ht.ang)=>Math.max(ht.el,ud(z.S.b,Be(),n,ht.a,ht.b)),is=()=>!!z&&z.mode!=="free"&&z.S.over===null&&mc(z.S),Rc=n=>z.S.teams[n].map(t=>t.n).join(" و"),s0=0,De=(n,t=0,e=0)=>{let i=$e("toast");if(!n){i.className="";return}i.textContent=n,i.className="on"+(t?" foul":""),clearTimeout(s0),s0=setTimeout(()=>i.className="",e||2200+n.length*35)},x0=()=>{!z||z.mode==="free"||z.mode==="net"&&!Yt||Me.set("save",z.S.over!==null&&rf()?null:{t:Date.now(),mode:z.mode,S:{...z.S},level:z.level,room:Yt?.room,pl:Yt?.pl})},rf=()=>z&&z.S.over!==null&&Math.max(...z.S.score)>=z.S.cfg.race,Ti=(n,t,e=cb[n])=>`<div class="seg" role="group" style="--n:${Object.keys(e).length}">${Object.keys(e).map(i=>`<button data-a="opt" data-k="${n}" data-v="${i}" aria-pressed="${String(t)===i}">${n==="cloth"?`<i class="sw" style="--k:${ji(ta[i])}"></i>`:""}${e[i]}</button>`).join("")}</div>`,ar=(n,t="menu")=>`<div class="top"><button class="sq" data-a="${t}" aria-label="رجوع">${be.back}</button><h2>${n}</h2></div>`,db=(n,t)=>({stripe:{16777215:5909040,16758944:7023132,10469631:2894408},jacket:{16777215:4608063,16767400:6048300,10335456:3096402},suit:{16777215:2829360,9414360:1845056,14201994:3812384}})[n]?.[t]??t,mo=(n,t,e,i,s,r)=>`<li><button data-a="${n}"><span class="ico${e?" s":""}" style="--k:${t}"><i>${i}</i></span><span><b>${s}</b><small>${r}</small></span></button></li>`,ra=(n,t,e)=>`<input type="text" data-n="${n}" maxlength="16" autocomplete="off" aria-label="${t}" placeholder="${t}" value="${Ts(e||"")}">`,r0=()=>`<h3>المكان</h3>${Ti("place",en.place)}<h3>لون القماش</h3>${Ti("cloth",en.cloth)}<h3>الجيوب</h3>${Ti("pocket",en.pocket)}<h3>خط التصويب</h3>${Ti("aim",en.aim)}`,kd=()=>`<h3>وقت الضربة</h3>${Ti("clock",en.clock)}<h3>الفوز بـ</h3>${Ti("race",en.race)}`,a0=n=>n===1?"من أول محاولة":n===2?"من محاولتين":n<11?`من ${Ge(n)} محاولات`:`من ${Ge(n)} محاولة`,ne="menu",Vd=null,bc=["",""],fb=n=>bc[0]===n?bc[1]:(Vd||=new Promise((t,e)=>{let i=document.createElement("script");i.src="vendor/qrcode.js",i.onload=t,i.onerror=e,document.head.append(i)}),Vd.then(()=>{if(bc[0]===n)return;let t=window.qrcode(0,"M");t.addData(Bd(n)),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);bc=[n,`<div class="qr"><svg viewBox="-2 -2 ${e+4} ${e+4}" role="img" aria-label="باركود الغرفة"><path d="${i}"/></svg></div><p class="wait qrt">خويك يصوّر الباركود ويدخل</p>`],ne==="lobby"&&ve()}).catch(()=>{Vd=null}),""),pb=()=>{let n=Cs==="top"?{x:innerWidth<innerHeight?1:0,z:-.001}:{x:Math.cos(ht.ang),z:Math.sin(ht.ang)},t=Math.abs(n.x)>=Math.abs(n.z)?n.x>0?0:2:n.z>0?1:3,e=(o,l)=>[[l,-o],[-o,-l],[-l,o],[o,l]][t],i=t%2===0,s=i?.56:1.12,r=i?1.12:.56,a=Ki(z.S.cfg.pocket).pockets;return`<div class="plan" style="aspect-ratio:${(s+.16)/(r+.16)};--w:${i?"min(210px,56vw,34dvh)":"100%"}">${z.S.b.filter(o=>!o.out).map(o=>{let[l,c]=e(o.x,o.z);return`<i class="${o.id>8?"s":""}" style="left:${50+l/(s+.16)*50}%;top:${50+c/(r+.16)*50}%;--k:${ji(ir[o.id>8?o.id-8:o.id])};width:${.028575/(s+.16)*130}%"></i>`}).join("")}${a.map((o,l)=>{let[c,h]=e(Math.sign(o.x)*1.12,Math.sign(o.z)*.56);return`<button data-a="pick" data-v="${l}" aria-pressed="${ht.k===l}" aria-label="جيب ${Ge(l+1)}" style="left:${50+c/(s+.16)*50}%;top:${50+h/(r+.16)*50}%"></button>`}).join("")}</div>`},mb={menu:()=>{let n=Me.get("save",null);return`<div class="menu"><h1>بلياردو</h1>${n&&n.S&&Date.now()-n.t<24*36e5?`<button class="pri wide" data-a="resume">كمّل لعبتك${n.S.cfg.race>1?`، ${Ge(n.S.score.join(" - "))}`:""}</button>`:""}<ul class="modes">${mo("ai","#e9b01e",0,be.cpu,"ضد الكمبيوتر","سهل أو وسط أو صعب")}${mo("local","#1f4fa8",1,be.two,"مع الربع","اثنين أو أربعة، كل واحد بدوره")}${mo("room","#c9302c",0,be.key,"غرفة برمز","يدخلون عليك من أي مكان")}${mo("free","#1c7a48",1,be.free,"تمرين حر","رتّب الكور وعيد الضربة لين تضبط")}${mo("tricks","#e0660f",0,be.star,"تحديات",`ضبطت ${Ge(Object.keys(qd()).length)} من ${Ge(mn.length)}`)}</ul><div class="foot"><button data-a="wear">لبسك</button><button data-a="look">الطاولة</button><button class="sq" style="flex:none" data-a="mute" aria-label="الصوت" aria-pressed="${!ri.off}">${ri.off?be.off:be.on}</button></div></div>`},wear:()=>{let n=ns[ha],t=jr[n.o],e=(i,s,r,a)=>`<div class="pal">${s.map((o,l)=>`<button data-a="dress" data-k="${i}" data-v="${l}" aria-pressed="${n[i]===l}" aria-label="${a} ${Ge(l+1)}"><i style="--k:${r(o)}"></i></button>`).join("")}</div>`;return`<div class="sheet wear">${ar("اللبس")}<div class="seg" style="--n:4">${["أنت","لاعب ٢","لاعب ٣","لاعب ٤"].map((i,s)=>`<button data-a="who" data-k="who" data-v="${s}" aria-pressed="${ha===s}">${i}</button>`).join("")}</div><h3>اللبس</h3><div class="seg" style="--n:3">${Object.entries(jr).map(([i,s])=>`<button data-a="dress" data-k="o" data-v="${i}" aria-pressed="${n.o===i}">${s.n}</button>`).join("")}</div><h3>${t.cn?"الشماغ":"اللون"}</h3>${t.cn?`<div class="seg" style="--n:2">${t.cn.map((i,s)=>`<button data-a="dress" data-k="c" data-v="${s}" aria-pressed="${n.c===s}">${i}</button>`).join("")}</div>`:e("c",t.c,i=>ji(db(n.o,i)),"لون")}${t.cn?"":`<h3>الشعر</h3><div class="seg" style="--n:3">${Object.entries(Md).map(([i,s])=>`<button data-a="dress" data-k="h" data-v="${i}" aria-pressed="${n.h===i}">${s}</button>`).join("")}</div>`}<h3>اللحية</h3><div class="seg" style="--n:2">${["بدون","بلحية"].map((i,s)=>`<button data-a="dress" data-k="b" data-v="${s}" aria-pressed="${n.b===s}">${i}</button>`).join("")}</div><h3>البشرة</h3>${e("s",Em,ji,"بشرة")}<p class="wait" style="padding:14px 0 0">لاعب ٢ و٣ و٤ لـ«مع الربع». بالغرفة كل واحد يلبس من عنده.</p></div>`},tricks:()=>{let n=qd();return`<div class="sheet">${ar("التحديات",z?"closeui":"menu")}<p class="wait" style="padding:0">نزّل الكورة الملونة بضربة وحدة. إذا فيه أرقام على الجدران، لازم البيضا تضربها بالترتيب أول. ولا تلمس السود. احترت؟ اضغط «شوف الحل» داخل التحدي، وتنلعب قدامك، وبعدها دورك.</p><ul class="modes tr">${mn.map((t,e)=>`<li><button data-a="trick" data-v="${e}"${z?.ch?.i===e?' aria-current="true"':""}><span class="nb${n[t.id]?" ok":""}">${Ge(e+1)}</span><span><b>${t.name}</b><small>${t.lv}${n[t.id]?`، ضبطتها ${a0(n[t.id])}`:""}</small></span></button></li>`).join("")}</ul></div>`},solved:()=>{let n=z.ch,t=n.i===mn.length-1;return`<div class="sheet solved"><h2>ضبطت!</h2><p>${mn[n.i].name}، ${a0(n.n)}${n.rec?". هذا أحسن رقم لك.":"."}</p><div class="stack"><button class="pri" data-a="${t?"tricks":"trnext"}">${t?"كل التحديات":"التحدي الجاي"}</button><div class="foot" style="margin:0"><button data-a="replay">الإعادة</button><button data-a="retry">العبها ثاني</button></div></div></div>`},look:()=>`<div class="sheet">${ar("الطاولة والمكان")}${r0()}<div class="go"><button class="pri wide" data-a="menu">تمام</button></div></div>`,ai:()=>`<div class="sheet">${ar("ضد الكمبيوتر")}<h3>مستواه</h3>${Ti("level",yo)}${kd()}<h3>خط التصويب</h3>${Ti("aim",en.aim)}<h3>اسمك</h3>${ra(0,"اسمك",Ui[0])}<div class="go"><button class="pri wide" data-a="startai">ابدأ</button></div></div>`,local:()=>`<div class="sheet">${ar("مع الربع")}<h3>كم لاعب؟</h3>${Ti("cnt",ca)}<h3>${ca==4?"الفريق الأول":"الأسماء"}</h3><div class="two">${ra(0,"لاعب ١",Ui[0])}${ra(1,"لاعب ٢",Ui[1])}</div>${ca==4?`<h3>الفريق الثاني</h3><div class="two">${ra(2,"لاعب ٣",Ui[2])}${ra(3,"لاعب ٤",Ui[3])}</div>`:""}${kd()}<h3>خط التصويب</h3>${Ti("aim",en.aim)}<div class="go"><button class="pri wide" data-a="startlocal">ابدأ</button></div></div>`,room:()=>`<div class="sheet">${ar("غرفة برمز")}<h3>اسمك</h3>${ra(0,"اسمك",Ui[0])}<h3>عندك رمز؟</h3><div class="two" style="grid-template-columns:1fr auto"><input type="text" id="code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="رمز الغرفة" placeholder="٥ أرقام" value="${Ge(po)}"><button class="${po?"pri":""}" data-a="join">ادخل</button></div>${po?"":'<h3>أو افتح غرفتك</h3><button class="pri wide" data-a="open">افتح غرفة</button>'}</div>`,lobby:()=>{let n=!!Yt,t=wi?.pl||[];return`<div class="sheet"><div class="top"><button class="sq" data-a="leave" aria-label="اطلع">${be.back}</button><h2>الغرفة</h2></div>${wi?`<p class="code" dir="ltr">${Ge(wi.room)}</p>`:""}${Uc?`<p class="wait" style="text-align:center">${Ts(Uc)}</p>`:""}${n&&wi?`${fb(wi.room)}<button class="wide" data-a="share">أرسل رابط الغرفة</button>`:""}<h3>اللي بالغرفة</h3><ul class="pls">${t.map((e,i)=>`<li>${Ts(e.n)}<span>${e.on?t.length>2?i%2?"الفريق الثاني":"الفريق الأول":"":"طلع"}</span></li>`).join("")}</ul>${n?`${kd()}${r0()}<div class="go">${t.length<2?"<p>ننتظر واحد يدخل على الأقل، ولين أربعة.</p>":""}<button class="pri wide" data-a="startnet" ${t.filter(e=>e.on).length<2?"disabled":""}>ابدأ</button></div>`:wi?'<div class="go"><p>صاحب الغرفة يبدأ اللعبة.</p></div>':""}</div>`},pause:()=>`<div class="sheet"><div class="top"><h2>القائمة</h2><button class="sq" data-a="closeui" aria-label="رجوع للعب">${be.x}</button></div>${gb()}<div class="stack">${z.mode==="net"&&!Yt?"":`<button data-a="again">${z.ch?"امسح المحاولات وابدأ من جديد":z.mode==="free"?"رص الكور من جديد":"عيد الشوط من أول"}</button>`}${Yt&&z.S.over===null&&!we()?'<button data-a="skip">تخطَّ دور اللي يلعب</button>':""}<button data-a="mute" aria-pressed="${!ri.off}">الصوت: ${ri.off?"مقفل":"شغال"}</button><button data-a="mirror" aria-pressed="${!!lr}">انعكاس الكور: ${lr?"شغال":"مقفل"}</button><button class="quiet" data-a="quit">${z.mode==="net"?Yt?"اقفل الغرفة":"اطلع من الغرفة":"القائمة الرئيسية"}</button></div>${z.mode==="net"&&!Yt?"":`<h3>خط التصويب</h3>${Ti("aim",z.S.cfg.aim)}`}</div>`,end:()=>{let n=z.S.over,t=rf(),e=z.mode!=="net"||Yt;return`<div class="sheet end"><p style="margin:0">${t&&z.S.cfg.race>1?"فاز بالمباراة":"فاز بالشوط"}</p><h2>${Ts(Rc(n))}</h2><p>${Ts(z.S.why)}</p><div class="sc"><small>${Ts(Rc(0))}</small>${Ge(z.S.score[0])}<small>-</small>${Ge(z.S.score[1])}<small>${Ts(Rc(1))}</small></div><div class="stack" style="margin-top:16px">${e?`<button class="pri" data-a="next">${t?"مباراة جديدة":"الشوط الجاي"}</button>`:"<p>صاحب الغرفة يبدأ الشوط الجاي.</p>"}<button data-a="replay">شوف آخر ضربة</button><button class="quiet" data-a="quit">${z.mode==="net"?"اطلع":"القائمة"}</button></div></div>`},spin:()=>`<div class="sheet spin"><div class="top"><h2>وين تضرب البيضا؟</h2><button class="ask" data-a="dots">شرح</button></div><div class="big" id="big" role="application" aria-label="مكان الضربة على البيضا"><i class="pt" id="bp"></i></div><p id="bt"></p><h3>رفع العصا</h3><input type="range" id="el" min="0" max="80" step="1" value="${Math.round(ht.el*57.3)}" aria-label="رفع العصا"><p id="et"></p><div class="foot"><button data-a="mid">بالوسط</button><button class="pri" data-a="closeui">تمام</button></div></div>`,dots:()=>{let n=(t,e,i,s)=>`<section class="why"><h3>${t}</h3><div>${e}<div><p>${i}</p><p class="use">${s}</p></div></div></section>`;return`<div class="sheet">${ar("النقطة وش تسوي؟","spin")}<p>النقطة هي مكان ضربة العصا على البيضا، وتتحكم وين تروح البيضا بعدها. أغلب ضرباتك خلها بالوسط.</p>${n("فوق وتحت",Wm(),"الفرق يبان بعد ما تضرب البيضا كورة. فوق: تكمل قدام. تحت: ترجع لك.","كورتك الجاية قدام؟ حطها فوق. كورتك الجاية ورا، أو خايف البيضا تطيح بالجيب؟ حطها تحت واضرب أقوى من الهادية.")}${n("يمين ويسار",Xm(),"الفرق يبان بعد الجدار. يمين: تطلع البيضا يمين. يسار: تطلع يسار.","تنفعك إذا البيضا بتضرب جدار وتبي تغيّر طريقها. وإذا بتنزّل كورة على طول خلها بالنص، لأن الجنب يحرف الكورة شوي.")}<section class="why"><h3>الزوايا</h3><p>تجمع الاثنين. مثل فوق يمين: البيضا تكمل قدام بعد الكورة، وتطلع يمين بعد الجدار.</p><p class="use">كل ما بعدت النقطة عن الوسط زاد التأثير، وآخرها الدايرة المنقطة.</p></section>${n("رفع العصا",qm(),"إذا رفعت العصا والنقطة يمين أو يسار، تمشي البيضا بقوس وتلف على نفس الجهة.","تنفعك إذا فيه كورة سادة الطريق وتبي تلف حولها. غير كذا خلها نايمة.")}<div class="go"><button class="pri wide" data-a="spin">فهمت</button></div></div>`},call:()=>`<div class="sheet"><div class="top"><h2>بأي جيب تنزّل السودا؟</h2></div>${pb()}<p class="wait" style="padding:10px 0 0;text-align:center">لو طاحت بجيب ثاني خسرت، ولو طاحت معها البيضا خسرت.</p></div>`,replay:()=>`<div class="sheet rep"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="وقت الإعادة"><div class="seg">${[["back","خلف الضربة"],["ball","مع البيضا"],["pocket","من الجيب"],["side","من الجنب"],["top","من فوق"]].map(([n,t])=>`<button data-a="cam" data-v="${n}" aria-pressed="${Xt.cam===n}">${t}</button>`).join("")}</div><div class="foot"><button class="sq" style="flex:none" data-a="pp" aria-label="${Xt.on?"وقّف":"شغّل"}">${Xt.on?be.stop:be.play}</button><button data-a="spd">${{1:"سرعة عادية",.5:"نص السرعة",.25:"ربع السرعة"}[Xt.spd]}</button><button data-a="video" ${Oe&&!Oe.file?"disabled":""}>${Oe?Oe.file?"شارك الفيديو":"نسجل…":"احفظ فيديو"}</button><button class="pri" data-a="endrep" style="min-height:48px;font-size:17px">رجوع</button></div></div>`},ve=()=>{let n=$e("ui"),t=document.activeElement?.dataset?.k,e=document.activeElement?.dataset?.v,i=n.firstChild?.scrollTop,s=n.dataset.s===ne;n.innerHTML=ne?mb[ne]():"",n.dataset.s=ne||"",s&&i&&(n.firstChild.scrollTop=i),t&&n.querySelector(`[data-k="${t}"][data-v="${e}"]`)?.focus({preventScroll:!0}),ne==="spin"&&af(),y0(),xe()},hn=n=>{ne=n,ve()},gb=()=>{let n=z.S,t=ut==="aim"&&we(),e=t&&!Ye,i=z.mode==="free",s=(a,o,l)=>`<button data-a="${a}">${o}${l}</button>`,r=[e?s("rise",be.back,"اترك العصا"):"",fe&&(ut==="aim"||ut==="place")?s("replay",be.rep,"الإعادة"):"",e&&is()?s("call",be.hand,"غيّر الجيب"):"",i&&!z.ch&&t&&z.prev?s("redo",be.rep,"عيد الضربة"):"",i&&!z.ch&&t?s("arr",be.hand,"رتّب الكور"):"",z.ch&&!z.ch.win&&z.ch.n>3?s("tip",be.star,"تلميح"):"",z.ch?s("tricks",be.free,"كل التحديات"):""].join("");return(e?`<h3>الكاميرا</h3><div class="seg" role="group" style="--n:3">${Object.keys($d).map(a=>`<button data-a="view" data-v="${a}" aria-pressed="${Cs===a}">${$d[a]}</button>`).join("")}</div>`:"")+(r?`<div class="quick">${r}</div>`:"")},xb=n=>{let t=z.S,e=lo(t,n);return e===null?n===t.team?`<span>${t.brk?"الكسرة":"ما تحدد نوعه"}</span>`:"":co(t,n)?[1,2,3,4,5,6,7].map(s=>{let r=e?s+8:s;return`<i class="dot${e?" s":""}${t.b.find(a=>a.id===r)?.out?" x":""}" style="--k:${ji(ir[s])}"></i>`}).join(""):'<i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>السودا</span>'},v0=n=>n<.3?"هادية":n<.6?"وسط":n<.85?"قوية":"كسرة",fa=50,bo=0,Eo=0,_0=()=>{let n=getComputedStyle($e("pad"));bo=parseFloat(n.paddingTop)||0,Eo=parseFloat(n.paddingBottom)||0};function y0(){let n=$e("hud");if(n.hidden=!z||ut==="menu"||ut==="replay",$e("walk").hidden=n.hidden||!Co()||!!ne||Je,$e("walk").hidden&&(wo=0),n.hidden){n.innerHTML="";return}let t=z.S,e=ut==="aim"&&we(),i=e&&!Ye,s=ut==="place"&&we(),r=z.mode==="free",a=!!ne;n.innerHTML=`<div class="bar"><button class="sq" data-a="pause" aria-label="القائمة">${be.menu}</button>${z.ch?`<div class="pl on"><div><span>${Ge(z.ch.i+1)}. ${mn[z.ch.i].name}</span></div><p class="cnt">المحاولة ${Ge(z.ch.n+(ut==="run"&&!z.ch.demo||z.ch.win?0:1))}</p></div>`:r?"":[0,1].map(l=>`<div class="pl${t.team===l&&t.over===null?" on":""}"><div><span>${Ts(t.team===l&&t.teams[l].length>1?si(t).n:Rc(l))}</span>${t.cfg.race>1?`<b>${Ge(t.score[l])}</b>`:""}</div><p>${xb(l)}</p>${t.team===l&&t.cfg.clock&&(ut==="aim"||ut==="place")?'<i class="clk" id="clk"></i>':""}</div>`).join("")}</div>`+(s&&!a&&!Je?'<p class="goal mvh">اسحب البيضا للمكان اللي تبيه.</p>':"")+(z.ch?.demo&&!a?yb():z.ch&&!a&&(Ye||ut==="run")?`<p class="goal">${mn[z.ch.i].goal}</p>`:"")+(a?"":`<div class="tools${i?" act":""}">${z.ch&&ut==="aim"&&!z.ch.win?'<button data-a="demo">'+be.play+"<span>شوف الحل</span></button>":""}${e&&t.hand&&!r?`<button data-a="mv">${be.hand}<span>حرّك البيضا</span></button>`:""}${fe&&!i&&(ut==="aim"||ut==="place")&&!r?`<button data-a="replay">${be.rep}<span>الإعادة</span></button>`:""}${r&&!z.ch&&!i&&(e||s)?`${z.prev?`<button data-a="redo">${be.rep}<span>عيد الضربة</span></button>`:""}<button data-a="arr" aria-pressed="${Je}">${be.hand}<span>${Je?"خلصت الترتيب":"رتّب الكور"}</span></button>${Je&&t.b.some(l=>l.out)?`<button data-a="all">${be.free}<span>رجّع الطايحة</span></button>`:""}`:""}${i&&is()&&ht.k==null?'<button data-a="call" class="need"><i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>اختر جيب السودا</span></button>':""}${i?'<button class="cueb" data-a="spin" aria-label="وين تضرب البيضا"><i class="pt" id="sp"></i></button>':""}${ut==="run"&&z.ch?`<button data-a="cut">${z.ch.demo?be.back:be.rep}<span>${z.ch.demo?"خلاص، دوري":"عيدها"}</span></button>`:""}${ut==="run"&&z.mode!=="net"?`<button data-a="fast" aria-pressed="${!!Kt?.fast}">${be.play}<span>${Kt?.fast?"سرعة عادية":"سرّع"}</span></button>`:""}${!i&&!Je?It.on||rn?`<button data-a="whole">${be.top}<span>الطاولة كاملة</span></button>`:`<button data-a="above">${be.top}<span>من فوق</span></button>`:""}</div>`+(e&&Ye&&!Je?'<button class="pri mid hold" data-a="grab">امسك البيضا</button>':"")+(s&&!Je?'<button class="pri mid hold" data-a="ok">تمام هنا</button>':"")+(i?`<div class="pow${rn?" t":""}" id="pow" role="slider" tabindex="0" aria-label="قوة الضربة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em></em><b>اسحب<br>واترك</b>${be.down}<u></u></div>`:"")),fa=n.firstChild.getBoundingClientRect().bottom,_0();let o=$e("sp");o&&(o.style.left=50+ht.a*50+"%",o.style.top=50-ht.b*50+"%")}var vb=n=>(n=pe(n,0,1),n*n*(3-2*n)),af=()=>{let n=$e("bp");if(!n)return;n.style.left=50+ht.a*50+"%",n.style.top=50-ht.b*50+"%";let t=Math.abs(ht.b)<.08?"":ht.b>0?"تكمل قدام":"ترجع ورا",e=Math.abs(ht.a)<.08?"":ht.a>0?"تطلع يمين بعد الجدار":"تطلع يسار بعد الجدار";$e("bt").textContent=[t,e].filter(Boolean).join("، ")||"ضربة بالوسط",$e("et").textContent=ht.el>.1?`${Ge(Math.round(ht.el*57.3))} درجة. `+(e?"البيضا تلف بمسارها":"ارفعها مع دوران عشان تلف البيضا"):"العصا نايمة";let i=$e("sp");i&&(i.style.left=n.style.left,i.style.top=n.style.top)};function Es(n,t,e){Fi++,e||(e=sr({...en},t,Math.random()<.5?0:1)),z={mode:n,S:e,level:yo,prev:null},fe=null,Kt=null,Je=rn=It.on=!1,ft.trail(null),ft.tryLine(null),ft.goals(null),Ls(z.S.cfg),ne="",li(!0)}function Yd(){let n=Be(),t=z.S,e=z.mode==="free"||t.brk?t.b.filter(r=>r.id&&!r.out):t.b.filter(r=>!r.out&&Ss(t,r.id));if(!e.length)return;let i=e.filter(r=>_s(t.b,n.x,n.z,Math.atan2(r.z-n.z,r.x-n.x)).id===r.id),s=(i.length?i:e).reduce((r,a)=>Math.hypot(r.x-n.x,r.z-n.z)<Math.hypot(a.x-n.x,a.z-n.z)?r:a);ht.ang=Math.atan2(s.z-n.z,s.x-n.x)}function li(n){let t=z.S;if(Object.assign(ht,{a:0,b:0,el:0,p:0,k:null}),oi=null,ft.set(t.b),x0(),hb=!1,Kt=null,t.over!==null){ut="over",ft.cue(0),ft.aim(null),n!==2&&ai("win"),hn("end");return}if(["end","spin","call","dots"].includes(ne)&&(ne=""),Yd(),ua=t.cfg.clock&&z.mode!=="free"?Date.now()+t.cfg.clock*1e3:0,So=!1,z.mode==="ai"&&t.team===1){ut="think",ua=0;let e=++Fi;Jd(),ve();let i=Date.now();Pd(nf(t),z.level).then(s=>setTimeout(()=>{if(e!==Fi||ut!=="think")return;s.place&&Object.assign(Be(),s.place),ft.set(z.S.b),is()&&s.shot.k!=null&&(ht.k=s.shot.k,De("الكمبيوتر اختار جيب السودا.",0,2600));let r=s.shot.ang>0?.05:-.05,a=s.shot.ang-r;ht.ang=a;let o=0,l=Date.now();Kn={id:"q"+z.S.teams.flat().indexOf(si(z.S)),ang:s.shot.ang};let h=setInterval(()=>{if(e!==Fi||ut!=="think")return Kn=null,clearInterval(h);if(xe(),!o&&Date.now()-l<6500&&!ft.ready4(Kn.id))return;o++;let u=Math.min(1,o/22);ht.ang=a+r*(1-(1-u)**3),ht.p=o<22?.3*Math.sin(Math.PI*Math.min(1,o/21))**2:vb((o-22)/16)*Do(s.shot.v),xe(),o>=40&&(clearInterval(h),ma(s.shot))},28)},Math.max(0,300-Date.now()+i)));return}ut=t.hand===1&&z.mode!=="free"?"place":"aim",Ye=ut==="aim"&&we(),ut==="place"&&we()&&(It.on=!1),Jd(),ve(),Fn(1),we()&&(!n&&z.mode!=="free"&&ai("turn"),n0||(n0=1,Me.set("tip",1),setTimeout(()=>De("المس البيضا وتمسكها. بعدها حرّك إصبعك عشان تصوّب، واسحب القوة لتحت واترك.",0,7500),700)))}var hr=n=>{if(!(ut!=="aim"||!we()||ne==="solved")){if(Ye=!1,rn=Cs==="top",It.on=!1,is()&&ht.k==null&&(ne="call"),n?.id){let t=Be();ht.ang=Math.atan2(n.z-t.z,n.x-t.x)}ai("turn"),ve(),Fn(1)}},M0=10.6,Nc=n=>.12+Math.pow(n,2.2)*M0,Do=n=>pe((n-.12)/M0,0,1)**(1/2.2);function ma(n,t){if(ut==="run")return;ut==="replay"&&Uo(!0),n={...n,el:Math.max(n.el||0,ud(z.S.b,Be(),n.ang,n.a,n.b))},n={...n,s:n.s||tr(n.ang,n.v,n.a,n.b,n.el)};let e=z.S,i=nf(e.b);Fi++;let s=_i(i,n,e.cfg.pocket);if(s.ids=i.map(o=>o.id),s.shot=n,s.start=i,s.cfg=e.cfg,fe=s,we()&&!Ye&&!rn&&!z.ch&&hf(),z.mode==="net")for(let o of kc.keys())cf(o);z.prev={b:i,aim:{...ht,ang:n.ang}};let r=Math.max(.05,ht.p*.3),a=_s(i,Be().x,Be().z,n.ang);Kt={mine:we(),t:-pe(2.2*r/n.v,.1,.3),e:0,pull:r,go:a.id==null?we()?.05:.12:pe(a.d-.004,.003,we()?.05:.12),res:t||null,c:{...Be()},end:(s.frames.length-1)/60},z.mode==="net"&&(Yt?(Kt.res=ho(e,s,n.k),Yt.net.all({t:"shot",n:e.n,shot:n,b:i,res:Kt.res}),Me.set("save",{t:Date.now(),mode:"net",S:Kt.res.S,room:Yt.room,pl:Yt.pl})):t||zi.net.send({t:"shot",n:e.n,shot:n,x:Be().x,z:Be().z})),Kt.t0=Kt.t,z.ch&&_b(s),ut="run",ua=0,["spin","pause","call","dots"].includes(ne)&&(ne=""),ft.aim(null),ft.halo(null),ve()}function of(){let n=z.S;if(z.ch)return Sb();if(z.mode==="free"){n.b=fe.balls.map(i=>({...i}));let e=Be();if(e.out){e.out=0,e.q=[0,0,0,1],n.hand=0;let i=[[Hn,0],[Hn-.1,0],[Hn,.2],[Hn,-.2],[Hn-.2,.3]].find(s=>sc(n.b,...s))||[0,0];e.x=i[0],e.z=i[1]}return ub&&(ft.trail(null),ft.trail(fe)),li()}let t=z.mode==="net"?Kt.res:ho(n,fe,fe.shot.k);t&&b0(t)}function b0(n){let t=si(z.S);z.S=n.S,Kt=null;let e=z.S.over===null?si(z.S):null,i=n.msg.map(s=>s.endsWith(" له")?`${t.n} له ${s.slice(0,-3)}`:s);z.S.over===null&&(n.foul?De(`فاول على ${t.n}: ${n.foul}. ${e.n} يحط البيضا ${z.S.hand===2?"ورا الخط":"وين ما يبي"}.`,1):i.length?De(i.join(". ")):n.keep||De(`دور ${e.n}`,0,1500)),li()}function Hd(n){let t=mn[n],e=sr({...en,pocket:"normal",clock:0,race:1},[[{n:""}],[{n:""}]],0);e.brk=!1,e.hand=0,e.b=vc(t),Un=innerWidth<innerHeight?0:-Math.PI/2,Es("free",null,e),z.ch={i:n,n:0};let[i,s]=t.target[0];ht.ang=Math.atan2(s-t.cue[1],i-t.cue[0]),ft.goals(t),ve()}var _b=n=>{let t=z.ch,e=mn[t.i].rails.length,i=n.ev.filter(o=>o.k==="rail"&&o.id===0),s=Math.min(n.first==null?99:n.firstT+.4,i[e+2]?.t??99),r=n.ids.indexOf(0)*8,a=[];for(let o=0;o<n.frames.length&&o<=s*60+1&&!n.frames[o][r+7];o++)a.push([n.frames[o][r],n.frames[o][r+2]]);t.demo||t.n++,t.k=0,ft.tryLine(a),ft.tryGo(0)},yb=()=>{let n=mn[z.ch.i].solution,t=Math.round(n.el*57.3);return`<p class="goal demo"><span class="mini"><i class="pt" style="left:${50+n.a*50}%;top:${50-n.b*50}%"></i></span><span>شوف وين يصوّب ووين النقطة. القوة: ${v0(Do(n.v))}${t?`، والعصا مرفوعة ${Ge(t)} درجة`:""}.</span></p>`};function Mb(){let n=z?.ch;if(!n||n.win||n.demo||ut!=="aim")return;let t=z,e=mn[n.i].solution,i=++Fi,s=ht.ang,r=Math.atan2(Math.sin(e.ang-s),Math.cos(e.ang-s)),a=performance.now(),o=Do(e.v);n.demo={aim:{...ht},prev:z.prev,rep:fe,stand:Ye},De(""),ne="",ut="think",Ye=rn=It.on=!1,Object.assign(ht,{a:e.a,b:e.b,el:e.el,p:0}),ve();let l=setInterval(()=>{if(i!==Fi||z!==t||ut!=="think")return clearInterval(l);let c=(performance.now()-a)/1e3,h=pe((c-.5)/1.1,0,1);if(ht.ang=s+r*(1-(1-h)**3),ht.p=o*pe((c-2.8)/.8,0,1),xe(),c>3.75){clearInterval(l),ma({...e});let u=fe.potted.filter(f=>xc.includes(f.id)).at(-1);u&&(Kt.end=Math.min(Kt.end,u.t+1.2))}},16)}function bb(){let n=z.ch,t=mn[n.i],e=n.demo;n.demo=null,ft.tryDrop(),fe=e.rep,z.S.b=vc(t),ft.goals(t),li(1),z.prev=e.prev,Object.assign(ht,e.aim,{p:0}),e.stand||hr(),da=!0,ve(),De("دورك الحين. جرّبها أنت.",0,2600)}function Sb(){if(z.ch.demo)return bb();let n=z.ch,t=mn[n.i],e=Gm(t,fe);if(Kt=null,ft.tryEnd(!e),e)return De(e,0,2600),Zd();let i=qd();n.win=1,n.rec=!i[t.id]||n.n<i[t.id],n.rec&&Me.set("tr",{...i,[t.id]:n.n}),z.S.b=fe.balls.map(s=>({...s})),ft.set(z.S.b),ft.goals({...t,target:[]},t.rails.length),ut="aim",Ye=!0,rn=It.on=!1,ai("win"),hn("solved")}function Zd(){let n=z.ch,t=mn[n.i],e=z.prev?.aim;n.win&&(n.win=0,n.n=0,ft.tryLine(null)),z.S.b=vc(t),ft.goals(t),ne==="solved"&&(ne=""),li(1),e&&Object.assign(ht,e,{p:0}),hr(),da=!0}var wb=()=>{let n=si(z.S).n;z.S=Rd(z.S),De(`خلص وقت ${n}. دور ${si(z.S).n}.`,1),Yt&&Yt.net.all({t:"st",S:z.S,m:`خلص وقت ${n}. دور ${si(z.S).n}.`}),li()};function Tb(){let n=z.S,t=rf(),e=1-n.start,i=sr(n.cfg,n.teams,e,t?[0,0]:n.score);z.S=i,fe=null,z.prev=null,ft.trail(null),Yt&&Yt.net.all({t:"st",S:i}),ne="",li()}function Eb(){fe&&(Xt={back:ut,scr:ne,t:0,on:!0,spd:.5,cam:"back",e:0},ut="replay",ft.cue(0),ft.aim(null),ft.halo(null),Ls(fe.cfg),De(""),hn("replay"))}function Uo(n){if(!Xt)return;S0(!0),ut=Xt.back;let t=Xt.scr;Xt=null,ft.set(z.S.b),n?ne="":(ne=t,ve())}function Ab(){if(Oe?.file){let e=Oe.file;if(navigator.canShare?.({files:[e]}))navigator.share({files:[e]}).catch(()=>{});else{let i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=e.name,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3)}return}let n=$e("cv"),t=window.MediaRecorder&&["video/mp4","video/webm;codecs=vp9","video/webm"].find(e=>MediaRecorder.isTypeSupported(e));if(!t||!n.captureStream)return De("جهازك ما يدعم حفظ الفيديو من هنا. جرّب تسجيل الشاشة.");try{let e=new MediaRecorder(n.captureStream(60),{mimeType:t,videoBitsPerSecond:9e6}),i=[];Oe={r:e},e.ondataavailable=s=>s.data.size&&i.push(s.data),e.onstop=()=>{if(!Oe||Oe.r!==e)return;if(Oe.drop){Oe=null;return}let s=t.split(";")[0];Oe={r:e,file:new File(i,"بلياردو."+s.split("/")[1],{type:s})},ut==="replay"&&(ve(),De("الفيديو جاهز."))},e.start(),Xt.t=-.4,Xt.e=0,Xt.on=!0,ve()}catch{Oe=null,De("ما قدرنا نسجل. جرّب تسجيل الشاشة.")}}var S0=n=>{if(Oe){if(Oe.file){n&&(Oe=null);return}Oe.drop=n,Oe.r.state!=="inactive"&&Oe.r.stop()}},zc=()=>(Ui[0]||"").trim()||"لاعب",w0=n=>{Uc=n,ne==="lobby"?ve():n&&z&&De(n)},Cc=()=>{wi={room:Yt.room,pl:Yt.pl.map(n=>({n:n.n,on:n.on}))},Yt.net.all({t:"lob",lob:wi,cfg:en}),ne==="lobby"&&ve()};function o0(n){Yt={room:n?.room||String(1e4+Math.floor(Math.random()*89999)),pl:n?.pl||[{id:Is,n:zc(),on:!0,k:ns[0]}]},Yt.pl.forEach(e=>e.on=e.id===Is);let t=()=>z?.mode==="net";Yt.net=t0({room:Yt.room,onNet:w0,onHi(e,i){let s=Yt.pl.find(a=>a.id===e);if(!s&&t())return"اللعبة بدأت، انتظرهم يخلصون.";if(!s&&Yt.pl.length>=4)return"الغرفة مليانة.";let r=String(i.n||"").trim().slice(0,16)||"لاعب";return s?(s.on=!0,i.k&&(s.k=nr(i.k))):Yt.pl.push({id:e,k:i.k?nr(i.k):void 0,n:Yt.pl.some(a=>a.n===r)?r+" "+Ge(Yt.pl.length+1):r,on:!0}),""},onMsg(e,i){let s=Yt.pl.find(a=>a.id===e);if(!s)return;if(i.t==="hi"){Cc(),t()&&(Yt.net.to(e,{t:"st",S:Kt?.res?Kt.res.S:z.S}),De(`${s.n} رجع`));return}if(!t())return;let r=["aim","place","replay"].includes(ut)&&si(z.S)?.id===e&&z.S.over===null;if(i.t==="pos"){let a={...i,id:e};E0(a),Yt.net.all(a,e);return}i.t==="aim"&&r?(T0(i),Yt.net.all(i,e)):i.t==="shot"&&r&&i.n===z.S.n&&Rb(i.shot)&&(z.S.hand&&Qi(z.S,+i.x,+i.z)&&Object.assign(Be(),{x:+i.x,z:+i.z}),ht.p=Do(i.shot.v),ht.ang=i.shot.ang,ma(i.shot))},onDrop(e,i){let s=Yt.pl.find(r=>r.id===e);s&&(s.on=!1,ft.leave(e),t()?De(i?`${s.n} طلع من اللعبة. تقدر تتخطى دوره من القائمة.`:`${s.n} انقطع اتصاله. ننتظره، أو تخطَّ دوره من القائمة.`,0,5e3):Yt.pl=Yt.pl.filter(r=>r.id!==e),Cc())}}),ne="lobby",ut="menu",Cc(),ve()}var Rb=n=>n&&[n.ang,n.v,n.a,n.b,n.el].every(Number.isFinite)&&n.v>0&&n.v<=11.1&&n.a*n.a+n.b*n.b<=.31&&n.el>=0&&n.el<=hd+.004&&(n.k==null||Number.isInteger(n.k)&&n.k>=0&&n.k<6)&&(delete n.s,!0),T0=n=>{if(!(ut==="replay"||ut==="run"||we()||![n.g,n.p,n.x,n.z,n.a,n.b,n.e].every(Number.isFinite))){if(So=!!n.s,Object.assign(ht,{ang:n.g,p:pe(n.p,0,1),a:n.a,b:n.b,el:n.e,k:Number.isInteger(n.k)&&n.k>=0&&n.k<6?n.k:null}),z.S.hand){let t=Be();t.x=pe(n.x,-1.12,1.12),t.z=pe(n.z,-.56,.56),ft.set(z.S.b),ut==="place"&&n.d&&(ut="aim")}xe()}};function Cb(n){zi={},wi=null,zi.net=e0({room:n,onNet:w0,hello:()=>({id:Mo,n:zc(),k:ns[0]}),onEnd(t){zi=null,wi=null,t&&De(t,0,5e3),Kd()},onMsg(t){t.t==="lob"?(wi=t.lob,t.cfg&&!z&&Ls({...en,...t.cfg}),ne==="lobby"&&ve()):t.t==="aim"&&z?T0(t):t.t==="pos"?E0(t):t.t==="st"&&t.S?(t.m&&De(t.m,1),z?(ut==="replay"&&Uo(!0),Fi++,z.S=t.S,Ls(t.S.cfg),ne==="end"&&(ne=""),li(t.S.over!==null?2:0)):Es("net",null,t.S)):t.t==="shot"&&z&&(ut==="run"&&Kt&&t.n===z.S.n?(Kt.res=t.res,Kt.done&&of()):t.n===z.S.n?(z.S.b=t.b,ht.p=Do(t.shot.v),ht.ang=t.shot.ang,ma(t.shot,t.res)):(z.S=t.res.S,li()))}}),ne="lobby",ut="menu",ve()}var E0=n=>{if(typeof n.id=="string"&&n.id!==Is&&Number.isFinite(n.x)&&Number.isFinite(n.z)){let t=z?.S.teams.flat();(t?t.findIndex(i=>i.id===n.id):-1)>=0&&(kc.set(n.id,n),cf(n.id),xe())}},A0=n=>{let t=z.S.teams.flat()[n];return z.mode==="net"?t.id===Is?ns[0]:nr(t.k,n):z.mode==="ai"?nr({o:"suit",c:0,h:"short04",b:0,s:0}):ns[Ib(n)]},Ib=n=>{let t=z.S.teams[0].length;return n<t?t>1?n:0:t>1?n:1},lf=n=>z.mode==="net"?z.S.teams.flat()[n].id:"q"+n,Bc=()=>{let n=z.S.teams.flat(),t=si(z.S);return n.indexOf(t)},Jd=()=>{if(z.mode==="net")return;if(z.mode==="free")return ft.leave();let n=z.S.teams.flat(),t=z.mode==="ai"?0:Bc();ft.leave("q"+t);let e=0;n.forEach((i,s)=>{if(s===t)return;let[r,a]=df(Un+[innerWidth<innerHeight?.4:.5,innerWidth<innerHeight?-.4:-.5,.95][e++],.45);ft.person("q"+s,r,a,i.n,A0(s))})},kc=new Map,cf=n=>{let t=kc.get(n),e=z.S.teams.flat(),i=e.findIndex(o=>o.id===n);if(i<0)return;let s=e.filter(o=>o.id!==Is).findIndex(o=>o.id===n),[r,a]=t.r?df(Un+[innerWidth<innerHeight?.4:.5,innerWidth<innerHeight?-.4:-.5,.95][s],.42):[pe(t.x,-2.6,2.6),pe(t.z,-2.2,2.2)];ft.person(n,r,a,e[i].n,A0(i))},Gd=0,l0="",Pb=n=>{if(z?.mode!=="net"||n-Gd<160)return;let[t,e]=Ob().map(a=>Math.round(a*100)/100),i=!It.on&&!(ut==="aim"&&we()&&!Ye)&&!(ut==="run"&&Kt?.mine)?1:0,s=t+","+e+i;if(s===l0&&n-Gd<3e3)return;Gd=n,l0=s;let r={t:"pos",id:Is,x:t,z:e,r:i};Yt?Yt.net.all(r):zi?.net.send(r)},c0=0,Fn=n=>{if(z?.mode!=="net"||!we())return;let t=performance.now();if(!n&&t-c0<90)return;c0=t;let e=Be(),i={t:"aim",g:ht.ang,p:ht.p,a:ht.a,b:ht.b,e:ht.el,x:e.x,z:e.z,d:ut==="aim"?1:0,s:Ye?1:0,k:ht.k};Yt?Yt.net.all(i):zi?.net.send(i)};function Kd(){Fi++,z=null,ut="menu",Kt=null,fe=null,Xt=null,rn=!1,Yt=zi=null,Uc="",ft.cue(0),ft.aim(null),ft.halo(null),ft.trail(null),ft.tryLine(null),ft.goals(null),ft.leave(),R0(),Ls(en),hn("menu")}var Ic=()=>{ft.person("fit",1.95,-1.25,"",ns[ha],sf),ft.fitLight(1),xe()},Lb=()=>{ft.men.has("fit")&&(ft.leave("fit"),ft.fitLight(0))},R0=()=>{let n=Ad(()=>.37);n[0].x=Hn,ft.set(n)},Ao={menu:()=>{Lb(),hn("menu")},wear:()=>{sf=.35,Ic(),hn("wear")},who(n){ha=+n.dataset.v,Ic(),ve()},dress(n){let t=n.dataset.k,e=n.dataset.v,i={...ns[ha],[t]:t==="o"||t==="h"?e:+e};t==="o"&&(i.c=0),ns[ha]=nr(i),Me.set("looks",ns),Ic(),ve()},look:()=>hn("look"),ai:()=>hn("ai"),local:()=>hn("local"),room:()=>hn("room"),closeui(){if(ne="",z?.ch?.win)return Zd();ve()},tricks:()=>hn("tricks"),trick(n){Hd(+n.dataset.v)},trnext(){Hd(z.ch.i+1)},retry:Zd,cut(){ut==="run"&&!Kt.done&&(Kt.done=1,of())},tip(){ne="",ve(),De(mn[z.ch.i].tip,0,8e3)},pause:()=>hn("pause"),opt(n){let t=n.dataset.k,e=n.dataset.v;t==="level"?(yo=e,Me.set("level",e)):t==="cnt"?(ca=+e,Me.set("cnt",ca)):((t==="clock"||t==="race")&&(e=+e),ne==="pause"&&(z.S.cfg={...z.S.cfg,[t]:e},Yt&&Yt.net.all({t:"st",S:z.S})),en={...en,[t]:e},Me.set("cfg",en),z||Ls(en),Yt&&!z&&Cc()),ve()},mirror(){lr=lr?0:1,Me.set("mir",lr),ft.mirror(lr),ve()},mute(){ri.off=!ri.off,Me.set("mute",ri.off?1:0),ve(),ai("turn")},startai:()=>Es("ai",[[{n:zc()==="لاعب"?"أنت":zc()}],[{n:"الكمبيوتر"}]]),startlocal(){let n={},t=e=>{let i=(Ui[e]||"").trim()||"لاعب "+Ge(e+1);for(;n[i];)i+=" "+Ge(e+1);return n[i]=1,{n:i}};Es("local",ca===4?[[t(0),t(1)],[t(2),t(3)]]:[[t(0)],[t(1)]])},free(){let n=sr({...en,clock:0,race:1},[[{n:""}],[{n:""}]],0);n.hand=0,Es("free",null,n)},resume(){let n=Me.get("save",null);if(!n)return hn("menu");n=JSON.parse(JSON.stringify(n).replace(/"id":"(p-[a-z0-9]+)"/g,(t,e)=>`"id":"${Mc(e)}"`)),yo=n.level||yo,n.mode==="net"?(o0(n),Es("net",null,n.S)):Es(n.mode,null,n.S)},open:()=>o0(),join(){let n=ob($e("code").value).replace(/\D/g,"");if(n.length!==5)return De("الرمز ٥ أرقام.");Cb(n)},share(){let n=Bd(Yt.room);navigator.share?navigator.share({title:"بلياردو",text:`تعال نلعب بلياردو. رمز الغرفة ${Ge(Yt.room)}`,url:n}).catch(()=>{}):navigator.clipboard?.writeText(n).then(()=>De("نسخنا لك الرابط.")).catch(()=>De(n))},startnet(){let n=Yt.pl.filter(e=>e.on).map(({id:e,n:i,k:s})=>({id:e,n:i,k:s}));if(Yt.pl=Yt.pl.filter(e=>e.on),n.length<2)return;let t=sr({...en},[n.filter((e,i)=>i%2===0),n.filter((e,i)=>i%2)],Math.random()<.5?0:1);Es("net",null,t),Yt.net.all({t:"st",S:t})},leave(){if(Yt&&Yt.net.close(),zi){let n=zi.net;zi=null,n.close()}Kd()},quit(){z?.mode==="net"?(Yt&&Me.set("save",null),Ao.leave()):Kd()},again(){if(z.ch)return Hd(z.ch.i);if(z.mode==="free")return Ao.free();let n=z.S;It.on=rn=!1,z.S=sr(n.cfg,n.teams,n.start,(n.over!==null,n.score)),fe=null,Fi++,Yt&&Yt.net.all({t:"st",S:z.S}),ne="",ut==="replay"&&(Xt=null),li()},skip(){if(ut==="run")return;let n=si(z.S).n;z.S=Rd(z.S),z.S.hand=0,z.S.foul="",z.S.brk&&(z.S.hand=2),Yt.net.all({t:"st",S:z.S}),De(`تخطينا دور ${n}`),ne="",li()},next:Tb,replay:Eb,endrep:()=>Uo(),cam(n){Xt.cam=n.dataset.v,Xt.jump=1,ve()},pp(){!Xt.on&&Xt.t>=(fe.frames.length-1)/60&&(Xt.t=0,Xt.e=0),Xt.on=!Xt.on,ve()},spd(){Xt.spd={1:.25,.25:.5,.5:1}[Xt.spd],ve()},video:Ab,view(n){Cs=$d[n.dataset.v]?n.dataset.v:"cue",Me.set("pv",Cs),Me.set("tilt3",es),rn=Cs==="top",ve()},whole(){It.on=rn=!1,ve()},above(){It.on=!1,rn=!0,ve()},rise(){rn||hf(),Ye=!0,ht.p=0,ve(),Fn(1)},fast(){Kt&&(Kt.fast=!Kt.fast),ve()},call:()=>hn("call"),pick(n){N0(+n.dataset.v)},grab(){hr()},spin:()=>hn("spin"),dots(){De(""),hn("dots")},demo:Mb,mid(){ht.a=ht.b=ht.el=0,ve(),Fn(1)},mv(){ut="place",It.on=!1,ve()},ok(){let n=Be();if(!Qi(z.S,n.x,n.z))return De("ما ينفع هنا، حرّكها شوي.");ut="aim",Yd(),hr()},arr(){Je=!Je,ut=Je?"place":"aim",rn=Je,Je||(Yd(),Ye=!0),ve()},all(){for(let n of z.S.b)if(n.out){let t=0;do n.x=(Math.random()-.5)*1.8,n.z=(Math.random()-.5)*.9;while(z.S.b.some(e=>e!==n&&!e.out&&Math.hypot(e.x-n.x,e.z-n.z)<2.1*.028575)&&t++<200);n.out=0,n.q||=[0,0,0,1]}ft.set(z.S.b),ve()},redo(){let n=z.prev;z.S.b=nf(n.b),ft.set(z.S.b),Object.assign(ht,n.aim,{p:0}),ut="aim",Je=!1,hr()}};document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");!t||t.disabled||(rr(),ne==="pause"&&["view","rise","replay","mv","call","redo","arr"].includes(t.dataset.a)&&(ne=""),Ao[t.dataset.a]?.(t))});document.addEventListener("input",n=>{let t=n.target;t.dataset.n!=null?(Ui[+t.dataset.n]=t.value.slice(0,16),Me.set("names",Ui)):t.id==="el"?(ht.el=t.value/57.3,af(),xe(),Fn()):t.id==="scrub"&&(Xt.on=!1,Xt.t=t.value/1e3*(fe.frames.length-1)/60,Xt.e=fe.ev.findIndex(e=>e.t>Xt.t),Xt.e<0&&(Xt.e=fe.ev.length),xe())});document.addEventListener("change",n=>{n.target.id==="scrub"&&C0()});var C0=()=>{let n=document.querySelector("[data-a=pp]");n&&(n.innerHTML=Xt.on?be.stop:be.play,n.setAttribute("aria-label",Xt.on?"وقّف":"شغّل"))},Ps=$e("cv"),Rs=new Map,Ni=null,oa=0,Ro=0,Fc=0,cr=[],or="",Pc=0,Lc=0,jd=0,Sc=0,Co=()=>!(ut==="think"&&z?.ch?.demo)&&!rn&&!Je&&(ut==="aim"&&(Ye||!we())||["place","think","run"].includes(ut)),hf=()=>{let n=ft.cam.position,t=ft.cam.getWorldDirection(ft.V(0,0,0));Object.assign(It,{on:!0,x:n.x,h:n.y,z:n.z,y:Math.atan2(t.z,t.x),p:Math.asin(pe(t.y,-1,1))})},Io=()=>{It.x=pe(It.x,-2.55,2.55),It.z=pe(It.z,-2.1,2.1),It.h=pe(It.h,Math.abs(It.x)<1.12+.25&&Math.abs(It.z)<.56+.25?.24:.1,1.5)},Po=1.12+.17,Lo=.56+.17,I0=n=>{let t=Math.PI/2*n;return[2*Lo,t,2*Po,t,2*Lo,t,2*Po,t]},Qd=(n,t)=>{let e=I0(t),i=e.reduce((f,d)=>f+d);n=(n%i+i)%i;let s=0;for(;s<7&&n>e[s];)n-=e[s++];let r=(s>>1)*Math.PI/2,a=Math.round(Math.cos(r)),o=Math.round(Math.sin(r)),l=s>>1&1?Po:Lo,c=s>>1&1?Lo:Po,[h,u]=s&1?[c+t*Math.cos(n/t),l+t*Math.sin(n/t)]:[c+t,n-l];return[h*a-u*o,h*o+u*a]},Db=(n,t,e)=>{let i=I0(e),s=i.reduce((o,l)=>o+l),r=0,a=1e9;for(let o=s/64,l=0,c=s;o>.001;l=r-o,c=r+o,o/=8)for(let h=l;h<=c;h+=o){let[u,f]=Qd(h,e),d=(u-n)**2+(f-t)**2;d<a&&(a=d,r=h)}return r},No=n=>{let t=pe(Math.hypot(Math.max(0,Math.abs(It.x)-Po),Math.max(0,Math.abs(It.z)-Lo)),.4,1.15),e=Db(It.x,It.z,t),[i,s]=Qd(e,t),[r,a]=Qd(e+n*1.35,t),o=Math.min(1,Math.abs(n)*6),l=Math.atan2(-It.z,-It.x);It.x+=r-i+(i-It.x)*o,It.z+=a-s+(s-It.z)*o;let c=Math.atan2(-It.z,-It.x);It.y+=Math.atan2(Math.sin(c-l),Math.cos(c-l)),Io()},P0=n=>{It.x+=Math.cos(It.y)*n,It.z+=Math.sin(It.y)*n,Io()},pa=()=>{It.on||(hf(),It.h>1.5&&(Io(),It.y=Math.atan2(-It.z,-It.x),It.p=Math.atan2(-It.h,Math.hypot(It.x,It.z)*.8)),y0(),Me.get("tip2",0)||(Me.set("tip2",1),De("اسحب بإصبعك وتلفّت بمكانك، والأسهم تمشّيك.",0,4500)))};for(let n of $e("walk").querySelectorAll("button")){let t=()=>{wo=0,xe()};n.addEventListener("pointerdown",e=>{rr(),n.setPointerCapture(e.pointerId),pa(),wo=+n.dataset.w,xe()});for(let e of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(e,t);n.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.stopPropagation(),pa(),No(n.dataset.w*.12),xe())})}var Oc=n=>[n.clientX/innerWidth*2-1,1-n.clientY/Nn*2];Ps.addEventListener("pointerdown",n=>{if(rr(),Ps.setPointerCapture(n.pointerId),Rs.set(n.pointerId,[n.clientX,n.clientY]),Rs.size>1?Fc=1:(Ro=0,Fc=0),cr=[],or="",Pc=Lc=0,jd=n.timeStamp,["spin","pause","call","dots"].includes(ne)&&(ne="",ve()),ut==="place"&&we()){let t=ft.pick(...Oc(n));if(!t)return;let e=Be();if(Je&&(e=z.S.b.filter(i=>!i.out).reduce((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)<Math.hypot(s.x-t.x,s.z-t.z)?i:s),Math.hypot(e.x-t.x,e.z-t.z)>.028575*3&&(e=null)),e){let i=Math.hypot(e.x-t.x,e.z-t.z)<.028575*4;if(!i&&!rn&&!Je){let s=ft.screen(e.x,e.z);if(Math.hypot(s.x*innerWidth-n.clientX,s.y*Nn-n.clientY)>46)return}Ni={o:e,dx:i?e.x-t.x:0,dz:i?e.z-t.z:0},uf(t)}}});var uf=n=>{let t=Ni.o,e=.028575+2e-6,i=pe(n.x+Ni.dx,-1.12+e,z.S.hand===2&&!Je?Hn:1.12-e),s=pe(n.z+Ni.dz,-.56+e,.56-e);z.S.b.every(r=>r===t||r.out||(r.x-i)**2+(r.z-s)**2>=4.05*.028575*.028575)&&(t.x=i,t.z=s,ft.set(z.S.b),xe(),Fn())};Ps.addEventListener("pointermove",n=>{let t=Rs.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(Rs.set(n.pointerId,[n.clientX,n.clientY]),Ro+=Math.abs(e)+Math.abs(i),xe(),Rs.size===2){let[s,r]=[...Rs.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);oa&&(ut==="replay"?(An.d=pe(An.d*oa/a,.5,2.9),Xt.cam="free"):Co()?(pa(),P0((a-oa)*.005),No(-e*.0031),It.h+=i*.002,Io()):es=pe(es-(a-oa)*.003,0,1)),oa=a;return}if(Ni){let s=ft.pick(...Oc(n));s&&uf(s);return}if(ne==="wear"){sf+=e*.012,Ic();return}if(ut==="replay"){Xt.cam!=="free"&&(zb(),Xt.cam="free",document.querySelectorAll("[data-a=cam]").forEach(s=>s.setAttribute("aria-pressed",!1))),An.a-=e*.007,An.p=pe(An.p+i*.005,.12,1.5);return}if(Co()){Ro>8&&(pa(),Io(),It.y+=e*.0042,It.p=pe(It.p-i*.003,-1.4,.6));return}if(ut==="aim"&&we()){if(rn){let s=ft.screen(Be().x,Be().z),r=s.x*innerWidth,a=s.y*Nn,o=Math.atan2(n.clientY-a,n.clientX-r),l=Math.atan2(n.clientY-i-a,n.clientX-e-r);Math.hypot(n.clientX-r,n.clientY-a)>24&&(ht.ang+=pe(Math.atan2(Math.sin(o-l),Math.cos(o-l)),-.4,.4))}else{if(Pc+=e,Lc+=i,or==="x")for(cr.push([n.timeStamp,ht.ang,n.clientX]);cr.length>2&&n.timeStamp-cr[1][0]>110;)cr.shift();!or&&Math.hypot(Pc,Lc)>7&&(or=Cs==="cue"&&Math.abs(Lc)>Math.abs(Pc)*1.6?"y":"x",Sc=0);let s=Math.max(4,n.timeStamp-jd);jd=n.timeStamp,or==="x"?(Sc+=(Math.abs(e)/s-Sc)*.35,ht.ang+=e*(7e-4+.0034*Math.min(1,Sc/.9)**1.3)):or==="y"&&(es=pe(es+i*.003,0,1),Me.set("tilt3",es))}Fn()}});var L0=n=>{if(Rs.delete(n.pointerId)){if(oa=0,or==="x"&&ut==="aim"&&we()&&!rn&&!Rs.size){let t=cr.find(e=>n.timeStamp-e[0]<=110);t&&Math.abs(n.clientX-t[2])<9&&(ht.ang=t[1],xe(),Fn(1))}if(cr=[],Ni){Ni=null,Fn(1);return}if(Ro<9&&!Fc&&ut==="place"&&we()&&!Je){let t=ft.pick(...Oc(n));t&&Math.abs(t.x)<1.12+.05&&Math.abs(t.z)<.56+.05&&(Ni={o:Be(),dx:0,dz:0},uf(t),Ni=null,Fn(1));return}if(Ro<9&&!Fc&&ut==="aim"&&we()){let t=ft.pick(...Oc(n));if(t&&is()){let e=ft.pk.findIndex(i=>Math.hypot(i.x-t.x,i.z-t.z)<.12);if(e>=0)return N0(e)}if(t){let e=Be(),i=z.S.b.filter(s=>!s.out&&(Ye||s.id)).map(s=>[Math.hypot(s.x-t.x,s.z-t.z),s]).sort((s,r)=>s[0]-r[0]).find(s=>s[0]<.028575*(Ye?3.2:2.4))?.[1];i&&Ye?hr(i):i&&(ht.ang=Math.atan2(i.z-e.z,i.x-e.x),xe(),Fn(1))}}}};Ps.addEventListener("pointerup",L0);Ps.addEventListener("pointercancel",L0);Ps.addEventListener("wheel",n=>{ut==="replay"?An.d=pe(An.d*(1+n.deltaY*.001),.5,2.9):Co()?(pa(),P0(-n.deltaY*.001)):es=pe(es+n.deltaY*6e-4,0,1),xe()},{passive:!0});var tf=n=>z.S.b.filter(t=>t.id&&!t.out&&t.id!==n.id&&(t.x-n.x)**2+(t.z-n.z)**2<.0225).map(t=>Qe(t.id,t.x,t.z)),h0=(n,t,e,i)=>_i([Qe(0,n.x,n.z),Qe(t.id,t.x,t.z),...tf(t)],{s:tr(e,i,ht.a,ht.b,To(e))},z.S.cfg.pocket,{max:2.5,stop:1}).dir,oi=null,Ub=()=>{if(!we()||z.S.cfg.aim==="none")return;if(ht.p<=.03){oi&&(ht.ang=oi.ang,oi=null);return}let n=Be();if(!oi){let s=_s(z.S.b,n.x,n.z,ht.ang),r=s.id!=null&&z.S.b.find(o=>o.id===s.id),a=r?h0(n,r,ht.ang,Nc(.42)):null;oi={ang:ht.ang,o:a===null?null:r,w:a}}if(!oi.o)return;let t=oi.ang,e=Nc(ht.p),i=s=>{let r=h0(n,oi.o,s,e);return r===null?null:Math.atan2(Math.sin(r-oi.w),Math.cos(r-oi.w))};for(let s=0;s<2;s++){let r=i(t),a=i(t+5e-4);if(r===null||a===null||a===r)return;t-=pe(r*5e-4/(a-r),-.004,.004)}Math.abs(t-oi.ang)<.012&&(ht.ang=t)},zn=null,ur=n=>{ht.p=pe(n,0,1),Ub();let t=$e("pow");t&&(t.children[0].style.transform=`scaleY(${ht.p})`,t.children[1].style.top=ht.p*100+"%",t.children[2].style.opacity=t.children[3].style.opacity=ht.p>.02?0:1,t.children[4].textContent=ht.p>.02?v0(ht.p):"",t.setAttribute("aria-valuenow",Math.round(ht.p*100))),xe(),Fn()},D0=()=>{zn?.to!=null&&(ur(zn.to),zn.to=null)},U0=()=>{if(ut==="aim"&&we()&&!Ye&&ht.p>.03){if(is()&&ht.k==null)return ur(0),hn("call"),De("اختر جيب السودا أول.");ma({ang:ht.ang,v:Nc(ht.p),a:ht.a,b:ht.b,el:ht.el,k:is()?ht.k:null})}else ur(0)},N0=n=>{ht.k=n,ne==="call"&&(ne=""),ai("turn"),ve(),Fn(1)};document.addEventListener("pointerdown",n=>{let t=n.target.closest("#pow");t&&(rr(),zn={y:n.clientY,h:t.clientHeight*.86,id:n.pointerId},t.setPointerCapture(n.pointerId),ur(0));let e=n.target.closest("#big");e&&(e.setPointerCapture(n.pointerId),e.on=1,z0(e,n))});document.addEventListener("pointermove",n=>{zn&&n.pointerId===zn.id&&(zn.to=(n.clientY-zn.y)/zn.h,xe());let t=n.target.closest?.("#big");t?.on&&z0(t,n)});document.addEventListener("pointerup",n=>{zn&&n.pointerId===zn.id&&(D0(),zn=null,U0());let t=$e("big");t&&(t.on=0)});document.addEventListener("pointercancel",()=>{zn&&(zn=null,ur(0))});var z0=(n,t)=>{let e=n.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2,r=Math.hypot(i,s);r>.55&&(i*=.55/r,s*=.55/r),r<.06&&(i=s=0),ht.a=i,ht.b=s,af(),xe(),Fn()};addEventListener("keydown",n=>{if(n.target.matches("input"))return;if(n.key==="Escape"){if(ut==="replay")return Uo();if(z&&ut!=="over")return ne?Ao.closeui():hn("pause")}if(ut!=="aim"||!we()||ne)return;if(Ye){n.key==="ArrowLeft"||n.key==="ArrowRight"?(pa(),No(n.key==="ArrowLeft"?.08:-.08),xe()):(n.key==="Enter"||n.key===" ")&&!n.target.closest("button")&&hr();return}let t=n.shiftKey?.001:.012;if(n.key==="ArrowLeft")ht.ang-=t;else if(n.key==="ArrowRight")ht.ang+=t;else if(n.key==="ArrowDown")n.preventDefault(),ur(ht.p+.03);else if(n.key==="ArrowUp")n.preventDefault(),ur(ht.p-.03);else if((n.key==="Enter"||n.key===" ")&&!n.target.closest("button"))rr(),U0();else return;xe(),Fn()});var Re=ft.V,Nb=Re(0,1,0),zb=()=>{let n=ft.cam.position;An.d=pe(n.length(),.5,2.9),An.p=pe(Math.asin(pe(n.y/n.length(),-1,1)),.12,1.5),An.a=Math.atan2(n.z,n.x)},ef=()=>innerWidth<innerHeight?($e("ui").firstChild?.offsetHeight||180)+10:190,u0=n=>{let t=innerWidth,e=Nn,i=t<e,s=Math.tan(ft.cam.fov*Math.PI/360),r=n?bo+12:i?fa+8:58,a=Nn-(n?ef():i?(ut==="aim"&&we()&&!Ye?226:70)+Eo:12),o=Math.min((t-(i?16:n?40:300))/(i?1.46:2.6),(a-r)/(i?2.6:1.46)),l=e/o/(2*s),c=(e/2-(r+a)/2)/o;return[i?Re(-c,l,0):Re(0,l,c),i?Re(-c,0,0):Re(0,0,c),i?Re(1,0,0):Re(0,0,-1),l]},d0=n=>innerWidth<innerHeight?Math.cos(n)>=0?0:Math.PI:(Math.sin(n)>=0?1:-1)*Math.PI/2,As=(n,t,e=26,i=58,s=0,r=.17,a=0,o=null)=>{let l=innerWidth,c=Nn,h=Math.tan(ft.cam.fov*Math.PI/360),u=l/c,f=Re(Math.cos(n)*Math.cos(t),-Math.sin(t),Math.sin(n)*Math.cos(t)),d=Re(-Math.sin(n),0,Math.cos(n)),g=d.clone().cross(f),x=-1+16/l,m=1-(16+2*s)/l,p=1-2*i/c,b=-1+2*e/c,w=Re(0,0,0),S=3;for(let N=0;N<14;N++){let C=w.clone().addScaledVector(f,-S),D=9,F=-9,E=9,M=-9;for(let P of[-1,1])for(let $ of[-1,1]){let V=Re(P*(1.12+r),.045,$*(.56+r)).sub(C),Z=Math.max(.1,V.dot(f)),rt=V.dot(d)/(Z*h*u),j=V.dot(g)/(Z*h);D=Math.min(D,rt),F=Math.max(F,rt),E=Math.min(E,j),M=Math.max(M,j)}if(o)for(let P of[-.34,.34]){let $=Re(o.x,.3,o.z).addScaledVector(d,P).sub(C),V=$.dot(d)/(Math.max(.1,$.dot(f))*h*u);D-=Math.max(0,D-V)*o.u,F+=Math.max(0,V-F)*o.u}w.addScaledVector(d,((D+F)/2-(x+m)/2)*S*h*u*.8).addScaledVector(g,(a?E-b:(E+M)/2-(b+p)/2)*S*h*.8),S*=1+.75*(Math.max((F-D)/(m-x),(M-E)/(p-b))-1)}return[w.clone().addScaledVector(f,-S),w]},df=(n,t)=>[pe(Math.cos(n)*(1.12+.17+t),-2.55,2.55),pe(Math.sin(n)*(.56+.17+t),-2.1,2.1)],Fb=n=>{if(!It.on&&innerWidth<innerHeight&&ne!=="solved")return z.mode==="free"?As(Un,1.12,78+Eo,fa+14,0,.09,1):As(Un,.98,78+Eo,fa+Nn*.215,0,.09,1,la);if(!It.on)return As(Un,.95,ne==="solved"&&innerWidth<innerHeight?300:n,z.mode==="net"&&innerHeight>innerWidth?250:58,ne==="solved"&&innerWidth>innerHeight?300:0);let t=Math.cos(It.p);return[Re(It.x,It.h,It.z),Re(It.x+Math.cos(It.y)*t,It.h+Math.sin(It.p),It.z+Math.sin(It.y)*t)]},Ob=()=>{if(ut==="aim"&&we()&&!Ye){let n=Be(),t=-Math.cos(ht.ang),e=-Math.sin(ht.ang),i=0;for(;Math.abs(n.x+t*i)<1.12+.42&&Math.abs(n.z+e*i)<.56+.42;)i+=.03;return[n.x+t*i,n.z+e*i]}if(It.on){let n=Math.hypot(It.x/(1.12+.45),It.z/(.56+.45));return n<1?[It.x/(n||1),It.z/(n||1)]:[It.x,It.z]}return df(Un+Math.PI+Bb(Is)*.7,.6)},Bb=n=>Math.max(0,z?.S.teams.flat().findIndex(t=>t.id===n)??0),kb=()=>{let n=ft.cam.position,t=ft.cam.getWorldDirection(Re()),e=(r,a,o)=>{let l=pe((r-a)/(o-a),0,1);return l*l*(3-2*l)},i=Math.max(e(n.y,1.35,1.75),e(Math.abs(n.x),2.8,3.1),e(Math.abs(n.z),2.4,2.8));if(!i)return .03;let s=99;for(let r of[-1,1])for(let a of[-1,1])s=Math.min(s,Re(r*(1.12+.18),.05,a*(.56+.18)).sub(n).dot(t));return Math.max(.03,(s-.12)*i)},la={x:0,z:0,u:0},Vb=n=>{let t=z&&!It.on&&innerWidth<innerHeight&&!we()&&(ut==="think"||ut==="aim"||ut==="run"&&!Kt.mine&&Kt.t<.8)&&ft.men.get(lf(Bc()));t&&(la.x=t.x,la.z=t.z);let e=t?1:0;Math.abs(e-la.u)>.003&&(la.u+=(e-la.u)*(1-Math.exp(-n*2.6)),xe())},da=!0,wc=0,go=0,Kn=null;function Hb(n,t){let e=ft.cam.aspect<1,i,s,r=Nb,a=1-Math.exp(-t*7),o=.03,l=(d,g,x,m,p=0)=>{let b=(m||(e?1.15:.8))+x*1,w=Math.max(.24+x*.95,p),S=Math.cos(g),N=Math.sin(g);return[Re(d.x-S*b*Math.cos(w),.028575+b*Math.sin(w),d.z-N*b*Math.cos(w)),Re(d.x+S*.55*(1-x),0,d.z+N*.55*(1-x))]},c=()=>{let d=Be(),g=_s(z.S.b,d.x,d.z,ht.ang),x=pe((g.d-.6)/1.2,0,1);go+=(x-go)*(1-Math.exp(-t*3)),Math.abs(x-go)>.004&&xe();let m=Math.min(1,es+go*.04),p=pe((wc-.74)/.6,0,1),b=.385+m*1.675+p*.55*(1-m)+ht.p*.26*(1-m)*(1-p),w=(ne==="spin"||ne==="dots")&&e,S=w?-.5:.44+bo/640-m*.3-ht.p*.16*(1-m),N=1.1+go*.12-m*.1,C=Math.atan(S*Math.tan(ft.cam.fov*Math.PI/360)/N),D=Math.min(1.5,1.52+C,Math.max(.32+m*.87,wc)),F=D-C,E=Math.cos(ht.ang),M=Math.sin(ht.ang),P=Re(d.x-E*b*Math.cos(D),.028575+b*Math.sin(D),d.z-M*b*Math.cos(D));h=N,u=g.d+b;for(let $ of z.S.b)$.out||(u=Math.max(u,Math.hypot($.x-P.x,$.z-P.z)));return[P,Re(P.x+E*Math.cos(F),P.y-Math.sin(F),P.z+M*Math.cos(F))]},h=1,u=0;if(ut==="menu"&&ne==="wear"){let d=innerWidth>=820;i=Re(1.9,.5,d?1.35:1.5),s=Re(d?2.62:1.95,d?.08:e?-.3:-.45,-1.25),a=1-Math.exp(-t*5),xe()}else if(ut==="menu"){let d=.3+Math.sin(n/9e3)*.28,g=innerWidth>=820;if(i=Re(Math.cos(d)*2.45,1.05,Math.sin(d)*1.9),s=Re(.1,e?-.95:0,0),g){let x=Re(-Math.sin(d),0,Math.cos(d));s.addScaledVector(x,-.75)}a=1-Math.exp(-t*3),xe()}else if(ut==="replay"){let d=fe,g=Math.max(0,Xt.t),x=d.start.find(m=>m.id===0);if(Xt.cam==="free"){let m=Math.cos(An.p)*An.d;i=Re(Math.cos(An.a)*m,Math.sin(An.p)*An.d,Math.sin(An.a)*m),s=Re(0,0,0),a=1}else if(Xt.cam==="top")[i,s,r,o]=u0(1),o-=.9;else if(Xt.cam==="ball"){let m=ft.balls.get(0).position;[i,s]=l({x:m.x,z:m.z},d.shot.ang,.12,.62),a=1-Math.exp(-t*5)}else if(Xt.cam==="pocket"){let m=d.potted[0]?d.potted[0].p:5,p=[-1,-1,0,0,1,1][m],b=m%2?1:-1;i=Re(p*(1.12+.4),.42,b*(.56+(p?.32:.6))),s=Re(p*.35,-.05,-b*.05)}else Xt.cam==="side"?[i,s]=As(-Math.PI/2,.5,ef(),bo+58):[i,s]=e?As(d0(d.shot.ang),.95,ef(),bo+70,0,.09,1):As(d0(d.shot.ang),.62,190);(Xt.jump||!Xt.seen)&&(a=1,Xt.jump=0,Xt.seen=1)}else if(rn&&ut!=="over")[i,s,r,o]=u0(),o-=.9;else if(ut==="over"){let d=n/6e3;i=Re(Math.cos(d)*2.1,1.1,Math.sin(d)*1.7),s=Re(0,e?-.6:0,0),xe(),a=1-Math.exp(-t*2)}else ut==="run"||Co()?([i,s]=Fb(e?158:96),a=1-Math.exp(-t*(It.on?15:3.4))):Cs==="full"&&!z.ch?.demo?[i,s]=e?As(ht.ang,1.1,150+Eo,fa+8,0,.09):As(ht.ang,.8,26):(wc+=(To()+.16-wc)*(1-Math.exp(-t*6)),[i,s]=c());let f=ft.cam.position.distanceToSquared(i)+(ut==="menu"?1:0);ft.view(i,s,r,da?1:a),o=kb(),ft.cam.near=o,ft.cam.zoom+=(h-ft.cam.zoom)*(da?1:a),ft.cam.updateProjectionMatrix();{let d=ft.cam.position,g=0;for(let m of[-1.12,1.12])for(let p of[-.56,.56])g=Math.max(g,Math.hypot(d.x-m,d.y,d.z-p));let x=o>.5;if(ne==="wear")ft.focus(2.6,3);else if(ut==="replay"&&Xt.cam==="ball"){let m=ft.balls.get(0).position;ft.focus(d.distanceTo(m)+.45,1.4)}else u?ft.focus(u+.1,1.5):ft.focus(x?9:g+.05,2.2)}f>1e-6&&xe(),da=!1}var Tc=new Map;function Gb(){let n=z&&ut!=="replay"&&ut!=="over"&&!["end","pause","spin"].includes(ne),t=n?ft.tags().filter(e=>e.y*Nn>fa+30):[];for(let[e,i]of Tc)t.some(s=>s.id===e)||(i.remove(),Tc.delete(e));for(let e of t){let i=Tc.get(e.id);i||(i=document.createElement("span"),i.className="tag",$e("tags").append(i),Tc.set(e.id,i)),i.textContent!==e.n&&(i.textContent=e.n),i.style.transform=`translate(${(e.x*innerWidth).toFixed(1)}px,${(e.y*Nn).toFixed(1)}px) translate(-50%,-100%)`}}var f0="",Wd=null,Wb=(n,t,e)=>{let i=Nc(ht.p>.03?ht.p:.42),s=[ht.ang,ht.a,ht.b,ht.el,i,n.x,n.z,t.x,t.z,...tf(t).flatMap(u=>[u.x,u.z])].join();if(s===f0)return Wd;f0=s;let r=_i([Qe(0,n.x,n.z),Qe(t.id,t.x,t.z),...tf(t)],{s:tr(ht.ang,i,ht.a,ht.b,To())},z.S.cfg.pocket,{max:e.d/i*1.6+.5});if(r.first===null)return Wd=null;let a=Math.min(r.frames.length-1,Math.round((r.firstT+.32)*60)),o=r.frames[a],l=o[0]-e.x,c=o[2]-e.z,h=Math.hypot(l,c);return Wd={a:Math.atan2(c,l),d:o[7]?0:Math.min(.24,h),o:r.dir,far:r.dir===null?9:_s(z.S.b.filter(u=>u.id!==t.id),t.x,t.z,r.dir).d}},aa=null,xo=0,Xb=n=>{if(aa!==null){let a=Math.atan2(Math.sin(aa-Un),Math.cos(aa-Un));if(Math.abs(a)<.004)if(Un=aa,aa=null,z?.mode==="net")for(let o of kc.keys())cf(o);else z&&Jd();else Un+=Math.sign(a)*Math.min(Math.abs(a)*3.2+.05,2.4)*n;xe();return}if(!(z&&!we()&&!rn&&!So&&ne!=="pause"&&(ut==="think"&&Kn||ut==="aim"))){xo=0;return}let e=Be(),i=Kn?Kn.ang:ht.ang,s=e.x-Math.cos(i)*1.3,r=e.z-Math.sin(i)*1.3;if(It.on){let a=ft.men.get(lf(Bc()));if(!a)return;let o=It.x-a.x,l=It.z-a.z;if(Math.hypot(o,l)<.85){let c=It.x*a.z-It.z*a.x;No((c>0?-1:1)*Math.min(n,.05)*.8),xe()}return}xo=s*Math.cos(Un)+r*Math.sin(Un)<(innerWidth<innerHeight?-.1:-.06)?xo+n:0,xo>.35&&(xo=0,aa=Math.atan2(Math.sin(Un+Math.PI),Math.cos(Un+Math.PI)))},Ec=0,qb=(n,t)=>{Ec+=n;let e=t-ff<2e4&&!document.hidden&&ut!=="replay";(Ac===2||Ec>.03)&&(Ac=ft.people(Ec,e),Ec=0,Ac===2?xe():Ac===1&&(F0=t))},Ac=2,F0=-9,p0=0,vo=0,m0=0,g0=0,Xd=.016,ff=0;for(let n of["pointerdown","keydown","resize"])addEventListener(n,()=>{ff=performance.now()},!0);function O0(n){requestAnimationFrame(O0);let t=Math.min(.1,(n-p0)/1e3||.016);if(p0=n,D0(),ut==="run"){let e=Kt.t;Kt.t+=t*(Kt.fast?2.5:1),xe();let i=Kt.c,s=fe.shot;if(Kt.t<0){let r=1-Kt.t/Kt.t0;ft.cue(1,i,s.ang,Kt.pull*(1-r*r),s.a,s.b,s.el)}else{e<0&&ai("cue",fe.shot.v);{let r=Kt.t,a=Math.min(Kt.go,.008+s.v*(Kt.mine?.012:.03)),o=Kt.mine?pe((r-.1)/.45,0,1):0;ft.cue(r<(Kt.mine?.55:.8),i,s.ang,r<.1?-a*Math.sin(r/.1*Math.PI/2):-a+(a+.3)*o*o,s.a,s.b,s.el+.12*o*o)}if(ft.frame(fe,Kt.t),z.ch){ft.tryGo(Kt.t*60);let r=Ld(mn[z.ch.i],fe,Kt.t);r>z.ch.k&&(z.ch.k=r,ft.goals(mn[z.ch.i],r))}for(;Kt.e<fe.ev.length&&fe.ev[Kt.e].t<=Kt.t;){let r=fe.ev[Kt.e++];ai(r.k,r.v),r.k==="pot"&&navigator.vibrate?.(18)}Kt.t>=Kt.end+.25&&!Kt.done&&(Kt.done=1,of())}}else if(ut==="replay"){let e=(fe.frames.length-1)/60,i=Xt.t;if(Xt.on){for(Xt.t+=t*Xt.spd,xe(),(i<0&&Xt.t>=0||i===0)&&ai("cue",fe.shot.v);Xt.e<fe.ev.length&&fe.ev[Xt.e].t<=Xt.t;){let r=fe.ev[Xt.e++];ai(r.k,r.v)}Xt.t>=e+(Oe&&!Oe.file?.5:0)&&(Xt.t=e,Xt.on=!1,Oe&&!Oe.file?S0():C0());let s=$e("scrub");s&&(s.value=1e3*pe(Xt.t/e,0,1))}ft.frame(fe,Math.max(0,Xt.t)),ft.cue(0)}else if(z&&["aim","place","think"].includes(ut)&&n-Dc<700){let e=Be();if(ut!=="place")if(we()?Ye:So)ft.cue(0),ft.aim(null),ft.halo(we()?e:null);else{let s=_s(z.S.b,e.x,e.z,ht.ang),r=s.id!=null&&z.S.b.find(a=>a.id===s.id);ft.aim(ut==="think"&&!z.ch?.demo?null:e,ht.ang,s,r,we()?z.S.cfg.aim:"short",r&&we()&&z.S.cfg.aim!=="none"?Wb(e,r,s):null,r?_s(z.S.b.filter(a=>a!==r),r.x,r.z,Math.atan2(r.z-s.z,r.x-s.x)).d:9),ft.ringColor(z.mode==="free"||!r||Ss(z.S,s.id)),ft.cue(!(ut==="think"&&z.mode==="ai"&&!Kn),e,ht.ang,.012+ht.p*.3,ht.a,ht.b,To()),ft.halo(null)}else ft.cue(0),ft.aim(null),ft.halo(Je?Ni?.o:e,Je||Qi(z.S,e.x,e.z))}{let e=z&&ut!=="menu"&&ut!=="over"&&!we()&&!So&&(ut==="think"&&Kn||ut==="aim"||ut==="run"&&!Kt.mine&&Kt.t<.8),i=e?Bc():-1;ut!=="think"&&ut!=="run"&&(Kn=null),ft.shooter(e?lf(i):null,e?{c:ut==="run"?Kt.c:Be(),ang:ut==="run"?fe.shot.ang:Kn?Kn.ang:ht.ang,el:ut==="run"?fe.shot.el:To(Kn?Kn.ang:ht.ang)}:null)}if(Xb(t),Vb(t),ft.calls(ut==="aim"&&is()||ut==="run"&&fe.shot.k!=null||ut==="think"&&ht.k!=null,ut==="run"?fe.shot.k:ht.k,n),ut==="aim"&&is()&&ht.k==null&&xe(),ua&&z&&(ut==="aim"||ut==="place"||ut==="replay")){let e=ua-Date.now(),i=$e("clk"),s=Math.ceil(e/1e3);i&&(i.style.transform=`scaleX(${pe(e/1e3/z.S.cfg.clock,0,1)})`,i.classList.toggle("low",e<8e3)),s!==m0&&s<=5&&s>0&&(m0=s,ai("tick")),e<=(Yt&&!we()?-1500:0)&&!(z.mode==="net"&&!Yt)&&(ua=0,ut==="replay"&&Uo(!0),zn=null,wb())}if(sa+=(wo-sa)*(1-Math.exp(-t*8)),Math.abs(sa)>.01&&It.on){No(sa*.95*t);let e=pe(.62-It.h,0,Math.abs(sa)*t*.45);It.h+=e,It.p-=e/Math.max(.9,Math.hypot(It.x,It.z)),xe()}else wo||(sa=0);ut!=="menu"&&Pb(n),qb(t,n),Hb(n,t),Gb(),!((ut==="menu"||ut==="over")&&(n-g0<30||n-ff>6e4))&&(g0=n,(n-Dc<700||F0===n||Oe&&!Oe.file)&&(ft.render(n/1e3),vo=t>.022&&ut!=="menu"&&ut!=="over"?vo+1:Math.max(0,vo-1),Xd+=(t-Xd)*.05,vo>40&&(vo=0,ft.slower(Xd>.042)&&(ft.render(n/1e3),xe()))))}var B0=()=>{let n=navigator.standalone&&innerWidth<innerHeight?screen.height-innerHeight:0;Nn=innerHeight+(n>0&&n<100?n:0),Ps.style.height=Nn+"px",_0(),document.documentElement.style.setProperty("--bt",innerHeight-Nn+"px"),document.documentElement.style.height=document.body.style.height=Nn>innerHeight?Nn+"px":"",ft.size(innerWidth,Nn),da=!0,xe()};addEventListener("resize",B0);document.addEventListener("visibilitychange",()=>{xe(),document.hidden||rr()});document.addEventListener("touchstart",n=>{n.cancelable&&n.target.closest?.("#walk,#pow,#big,#cv")&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());var _o=null;setInterval(()=>{z&&!document.hidden&&!_o&&navigator.wakeLock&&(_o=1,navigator.wakeLock.request("screen").then(n=>{_o=n,n.addEventListener("release",()=>_o=null)}).catch(()=>{setTimeout(()=>_o=null,6e4)}))},5e3);ft.cue(0);ft.aim(null);ft.halo(null);Ps.addEventListener("webglcontextlost",n=>{n.preventDefault(),x0();let t=Date.now();t-Me.get("lost",0)>3e4?(Me.set("lost",t),location.reload()):De("الجهاز ضغط على الرسم. افتح الصفحة من جديد.",1,9e3)});var Ls=n=>ft.setup(n).then(t=>{t&&($e("cv").className="rdy"),xe()}).catch(()=>{De("ما كملت صور الطاولة. نحاول مرة ثانية…",0,4e3),setTimeout(()=>Ls(z?z.S.cfg:en),4e3)});B0();R0();Ls(en);hn(po?"room":"menu");requestAnimationFrame(O0);if("serviceWorker"in navigator){let n=()=>navigator.serviceWorker.ready.then(e=>e.active?.postMessage({keep:performance.getEntriesByType("resource").map(i=>i.name)})).catch(()=>{}),t=()=>ft.placed?n():setTimeout(t,1e3);navigator.serviceWorker.register("sw.js").then(t).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden&&ft.placed&&n()})}["localhost","127.0.0.1"].includes(location.hostname)&&(window.T={get M(){return z},get ph(){return ut},get aim(){return ht},get rep(){return fe},get H(){return Yt},get rec(){return Oe},get run(){return Kt},shoot:ma,think:Pd,A:Ao,G:ft,canPlace:Qi,apply:b0,turn:li,set M_(n){n(z)}});
