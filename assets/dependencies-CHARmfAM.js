var e=[{name:`silk`,label:`シルク`,keys:[`silk`]},{name:`rubber`,label:`ゴム`,keys:[`rubber`]},{name:`glass`,label:`ガラス`,keys:[`glass`]},{name:`irid`,label:`玉虫`,keys:[`irid`]},{name:`neon`,label:`ネオン`,keys:[`neon`,`glow`]},{name:`fiber`,label:`光ファイバー`,keys:[`fiber`]}],t=[`irid`,`neon`,`fiber`,`silk`,`rubber`,`glass`],n=[`silk`,`rubber`,`irid`,`neon`,`fiber`,`glass`],r=[`irid`,`silk`,`rubber`,`neon`,`fiber`],i=t=>e.some(e=>e.name===t);function a(t){for(let n of e)for(let e of n.keys)if(t.length>e.length&&t.startsWith(e)){let r=t.charCodeAt(e.length);if(r>=65&&r<=90)return n.name}return null}var o=new Map,s=0,c=()=>s;function l(e){if(o.has(e.name))throw Error(`material ${e.name} is already registered`);o.set(e.name,e),s+=1}function u(e){if(e===void 0||!i(e))return;let t=o.get(e);if(!t)throw Error(`素材 "${e}" が登録されていない`);return t}function d(e){return o.has(e)}function f(e){return e===void 0||!i(e)?void 0:o.get(e)}function p(e){let t=[];for(let n of e){let e=o.get(n);e&&t.push(e)}return t}function m(e,t,n,r){return r*(e-t)*Math.tan(n)}var h=[{x:1,y:0},{x:Math.SQRT1_2,y:Math.SQRT1_2},{x:0,y:1},{x:-Math.SQRT1_2,y:Math.SQRT1_2},{x:-1,y:0},{x:-Math.SQRT1_2,y:-Math.SQRT1_2},{x:0,y:-1},{x:Math.SQRT1_2,y:-Math.SQRT1_2}];function g(e){let t=Number.isFinite(e)?e:5*Math.PI/4,n=t/(Math.PI/4),r=Math.round(n);return Math.abs(n-r)<1e-9?{...h[(r%8+8)%8]}:{x:Math.cos(t),y:Math.sin(t)}}function _(e){return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function v(e,t,n){let r=_(e),i=_(t);return`#${r.map((e,t)=>Math.round(e+n*(i[t]-e))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}var y={glass:(e,t)=>{let n=e;t.material={name:`glass`,tint:n.glassTint,edge:n.glassEdge,mirror:n.glassMirror,gloss:n.glassGloss,sharpness:n.glassSharpness,eta:n.glassEta,dispersion:n.glassDispersion,secondGloss:n.glassSecondGloss,secondWidth:n.glassSecondWidth,dispersionMode:n.glassDispersionMode,secondShift:n.glassSecondShift,shadowClear:n.glassShadowClear,causticGain:n.glassCausticGain,causticSamples:n.glassCausticSamples,causticBend:n.glassCausticBend}}};function b(e){if(!i(e))return;let t=f(e)?.ui;return t?(e,n)=>t.style(e,n):y[e]}function x(e){let t={},n=b(e.material);return n?n(e,t):i(e.material)&&(t.material={name:e.material}),t}function S(e){let t=e.threadColor.toLowerCase();return{background:e.background,width:e.width,ply:e.ply,shade:e.shade,plyPitch:e.plyPitch,plySlope:e.plySlope,shininess:e.shininess,plyContrast:e.plyContrast,...e.plyMode===`normal`?{plyNormal:{profile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,gain:e.plyGain,notch:e.plyNotch}}:{},light:{dir:g(e.lightAzimuth),elevation:e.elevation,...e.lightSize!==0&&e.lightSize!==void 0?{size:e.lightSize}:{}},...e.section===`band`?{band:{width:e.bandWidth,front:e.bandFront,back:e.bandBack,thickness:e.bandThickness,...e.material===`glass`?{glassColor:e.glassColor}:{},...e.material===`glass`&&e.glassMode===`scatter`?{glassMode:`scatter`,glassHaze:e.glassHaze}:{}}}:{},...x(e),...Number.isFinite(e.fuzzAmount)&&e.fuzzAmount>0?{fuzz:{amount:e.fuzzAmount,length:e.fuzzLength,curl:e.fuzzCurl,lean:e.fuzzLean,width:e.fuzzWidth,opacity:e.fuzzOpacity,rootDark:e.fuzzRootDark,tolerance:e.fuzzTolerance,shadow:e.fuzzShadow,shadowDownscale:e.fuzzShadowDownscale,shadowTolerance:e.fuzzShadowTolerance,shadowTaps:e.fuzzShadowTaps,flowReach:e.fuzzFlowReach,holeWindow:e.fuzzHoleWindow,glassLayerAbove:e.glassHairLayerAbove}}:{},shadow:{strength:e.shadowStrength,penumbraDownscale:e.shadowPenumbraDownscale,coreDownscale:e.shadowCoreDownscale},layers:[{color:t,widthRatio:1,offsetRatio:0},{color:v(t,`#ffffff`,.3),widthRatio:.6,offsetRatio:.12},{color:v(t,`#ffffff`,.8),widthRatio:.22,offsetRatio:.22}]}}var C=Math.PI/2,w=Math.PI/2,T=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),ee=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),E=12,te=2e-14,D=new Float64Array(2),ne=1e8,O=.001;function k(e,t,n,r,i,a,o,s){let c=6*a*(1-a),l=3*(1-2*a),u=e*c,d=t*c+n*r*l,f=n*i*l,p=Math.hypot(u,d,f);D[0]+=o*p,s&&p>0&&(D[1]+=o*((t*c*r*l+n*l*l)/p))}var A=new Float64Array(16),j=new Float64Array(16);for(let e=0;e<T.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++)A[2*e+n]=.5*(1+t*T[e]),j[2*e+n]=ee[e]*.5;var re=new Float64Array(16),M=new Float64Array(16),ie=1e-4;function ae(e,t,n,r,i){let a=n*r;if(!(a>0))return!1;let o=.5+t/(2*(a+Math.hypot(a,t))),s=Math.hypot(e*6*o*(1-o),n*i*3*(1-2*o)),c=Math.abs(6*t*(1-2*o)-6*a),l=Math.max(O,s/(c*r));if(!(l<ne))return!1;let u=Math.asinh(-o/l),d=Math.asinh((1-o)/l)-u;for(let e=0;e<T.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++){let r=u+d*.5*(1+t*T[e]);re[2*e+n]=o+l*Math.sinh(r),M[2*e+n]=ee[e]*.5*l*d*Math.cosh(r)}return!0}function oe(e,t,n,r,i,a,o,s,c){D[0]=0,D[1]=0,c&&(c.quad+=16);for(let c=0;c<16;c++)k(e,t,n,r,i,o[c],s[c],a)}function se(e,t,n){return oe(e.b.x-e.a.x,e.b.y-e.a.y,4*t/3,0,1,!1,A,j,n),D[0]}function ce(e,t){return se(e,t)}function le(e,t,n,r,i){let a=4*t.H/3;if(n===0&&!(r>0))return a;let o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s),l=(t.L0===void 0?se(e,t.H,t.work):t.L0)*(1+n),u=Math.max(a,Math.sqrt(Math.max(0,l*l-c*c))),d=ae(o,s,u,r,i),f=!1;for(let e=0;e<E;e++){oe(o,s,u,r,i,!0,d?re:A,d?M:j,t.work),t.work&&(t.work.newton+=1);let e=D[0]-l;if(!f&&Math.abs(e)<=ie*l)f=!0,d=ae(o,s,u,r,i);else if(Math.abs(e)<=te*l)break;let n=u-e/D[1];u=Number.isFinite(n)&&n>=a?n:(u+a)*.5}return u}function ue(e,t){let n=e===0?0:Math.min(w,t.phiMax)*Math.min(1,e/t.eRef);return t.tau===void 0||t.tau===0?Math.min(w,n):Math.min(w,Math.max(0,n+t.tau))}function de(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=ue(n,t),i=Math.sin(r),a=Math.cos(r),o=le(e,t,n,i,a),s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=o*i,u=o*a,d=t.n-1,f=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)f[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)f[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n*2<=d?n/d:1-(d-n)/d,r=t*t,i=3*r-2*r*t,a=3*t*(1-t);f[n]={x:e.a.x+s*i,y:e.a.y+c*i+l*a,z:u*a}}return f}function fe(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=ue(i,t),o=Math.sin(a),s=Math.cos(a),c=le(e,t,i,o,s),l=e.b.x-e.a.x,u=e.b.y-e.a.y,d=c*o,f=c*s,p=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i*2<=p?i/p:1-(p-i)/p,r=t*t,o=3*r-2*r*t,s=3*t*(1-t);n[a]=e.a.x+l*o,n[a+1]=e.a.y+u*o+d*s,n[a+2]=f*s}}}var pe=.45,me=.0025,he=.3,ge=.1,_e=1e-12,N={alpha:Math.PI/2,beta:0},ve=12,ye=2e-13,P=1e-10,be=16384,xe=1024,Se=be;function Ce(e){let t=Number.isFinite(e)&&e>0?Math.max(be,2*Math.ceil(e)):be;t!==Se&&(Se=t,we(bt,t),we(Mt,t))}function we(e,t){for(;e.size>=t;){let t=e.keys().next().value;if(t===void 0)return;e.delete(t)}}var Te={light:{dir:{x:0,y:0},elevation:Math.PI/2},width:0},F=[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],Ee=[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096],I=F.length*2,L=new Float64Array(I),R=new Float64Array(I),z=new Float64Array(I),De=new Float64Array(I);for(let e=0,t=0;e<F.length;e++)for(let n of[-1,1]){let r=.5*(1+n*F[e]);L[t]=Ee[e]*.5,R[t]=6*r*(1-r),z[t]=3*(1-2*r),De[t]=32*r*(1-r)*(1-2*r),t+=1}var Oe=new Float64Array(33),ke=new Float64Array(33),Ae=new Float64Array(33);for(let e=0;e<=32;e++){let t=e/32,n=t*t;Oe[e]=3*n-2*n*t,ke[e]=3*t*(1-t),Ae[e]=16*n*(1-t)*(1-t)}var B=new Int32Array(33);for(let e=0;e<=32;e++){let t=32-e;B[e]=t<e&&Object.is(ke[t],ke[e])&&Object.is(Ae[t],Ae[e])?t:e}var je=new Float64Array(33),Me=new Float64Array(33),Ne=new Float64Array(33),Pe=new Float64Array(33),Fe=new Float64Array(I),Ie=new Float64Array(I),Le=new Float64Array(I),Re=new Float64Array(I),ze=new Float64Array(I),Be=new Float64Array(I),Ve=new Float64Array(I),He=new Float64Array(I),Ue=0,We=0,Ge=0,Ke=0;function qe(){return{clamps:Ue,unconverged:We,bounds:Ge,solutions:Ke}}function Je(e){return e.a.x<e.b.x||e.a.x===e.b.x&&e.a.y<=e.b.y?e:{a:e.b,b:e.a}}function Ye(e){return e.a.x>e.b.x||e.a.x===e.b.x&&e.a.y>e.b.y}function Xe(e){let{a:t,b:n}=Je(e);return Math.sin(t.x*12.9898+t.y*78.233+n.x*37.719+n.y*19.913)}function Ze(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return 2*(n-Math.floor(n))-1}var Qe=e=>e*e*e*(e*(e*6-15)+10);function $e(e,t){let n=Math.floor(e),r=Math.floor(t),i=Qe(e-n),a=Qe(t-r),o=Ze(n,r),s=Ze(n+1,r),c=Ze(n,r+1),l=Ze(n+1,r+1),u=o+(s-o)*i;return u+(c+(l-c)*i-u)*a}function et(e,t){let n=Xe(e),r=t.align;if(r===void 0||!(r>0))return n;let i=Math.min(1,r),a=t.alignScale??60,o=(e.a.x+e.b.x)/2,s=(e.a.y+e.b.y)/2,c=$e(o/a,s/a),l=1-i;return l*l*n+2*i*l*c+i*i}var tt=e=>Number.isFinite(e)&&e>0?e:0,nt=e=>e.eMax!==void 0&&Number.isFinite(e.eMax)&&e.eMax>2?e.eMax:2;function rt(e,t){let n=tt(t.e);return n===0||t.twist===void 0||t.twist===0?0:Math.min(1,n/t.eRef)*t.twist*et(e,t)}var it=e=>({...e,H:Math.abs(e.H),phiMax:0,tau:void 0,gravity:void 0});function at(e,t,n,r){fe(e,it(t),n,r);let i=rt(e,t);if(i===0)return;let a=Je(e),o=a.b.x-a.a.x,s=a.b.y-a.a.y,c=Math.hypot(o,s),l=c===0?0:-s/c,u=c===0?0:o/c,d=Math.sin(i),f=Math.cos(i);for(let e=1;e<t.n-1;e++){let t=r+e*3,i=n[t+2];n[t]+=i*d*l,n[t+1]+=i*d*u,n[t+2]=i*f}}function ot(e){let t=Je(e),n=t.b.x-t.a.x,r=t.b.y-t.a.y,i=Math.hypot(n,r);return{a:{x:t.a.x,y:t.a.y},dx:n,dy:r,D:i,cx:i===0?0:n/i,cy:i===0?0:r/i,nx:i===0?0:-r/i,ny:i===0?0:n/i}}function st(e,t,n,r,i,a){return lt(e,t,Math.sin(t),Math.cos(t),n,Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i),a)}var ct=new Float64Array(8);function lt(e,t,n,r,i,a,o,s,c,l){let u=ct;return ut(u,0,e,t,n,r,i,a,o,s,c,l),{ux:u[1],uy:u[2],uz:u[3],gx:u[4],gy:u[5],gz:u[6],c:u[7]}}function ut(e,t,n,r,i,a,o,s,c,l,u,d){let f=i*n.nx,p=i*n.ny,m=a,h=a*n.nx,g=a*n.ny,_=-i,v=s*n.cx+c*n.cy,y=s*h+c*g,b=l*(v*n.cx+y*h)+u*d*h,x=l*(v*n.cy+y*g)+u*d*g,S=l*y*_+u*d*_,C=Math.hypot(b,x,S);if(C>1&&(b/=C,x/=C,S/=C),r!==0&&S<0)S=0;else if(r!==0&&S>0){let e=1-Math.abs(r)/he;if(e>0){let t=(1-e)*(b*h+x*g+S*_);b-=t*h,x-=t*g,S-=t*_}else{let e=b*n.nx+x*n.ny;b-=e*n.nx,x-=e*n.ny,S=0}}let w=r===0?o:Math.min(o,.75*a/Math.abs(i));e[t+1]=f,e[t+2]=p,e[t+3]=m,e[t+4]=b,e[t+5]=x,e[t+6]=S,e[t+7]=w}function dt(e,t){for(let n=0;n<I;n++){let r=t.ux*z[n]+t.c*t.gx*De[n],i=t.uy*z[n]+t.c*t.gy*De[n],a=t.uz*z[n]+t.c*t.gz*De[n],o=e.dx*R[n],s=e.dy*R[n];Re[n]=o,ze[n]=s,Be[n]=r,Ve[n]=i,He[n]=a,Fe[n]=o*o+s*s,Ie[n]=o*r+s*i,Le[n]=r*r+i*i+a*a}}function ft(e,t,n=!1){let r=0,i=0;for(let t=0;t<I;t++){let a=Re[t]+e*Be[t],o=ze[t]+e*Ve[t],s=e*He[t],c=n?Math.sqrt(Fe[t]+2*e*Ie[t]+e*e*Le[t]):Math.hypot(a,o,s);r+=L[t]*c,i+=L[t]*(n?Ie[t]+e*Le[t]:a*Be[t]+o*Ve[t]+s*He[t])/c}return t&&(t.quad+=16),[r,i]}function pt(e,t,n){return 4/3*de(e,{...it(t),e:n,n:3})[1].z}var mt=new Float64Array(I),ht=new Float64Array(I),gt=new Float64Array(I);function _t(e){for(let t=0;t<I;t++){let n=e.dx*R[t],r=e.dy*R[t];mt[t]=n,ht[t]=r,gt[t]=n*n+r*r}}function vt(e,t,n,r){let i=n[r+1],a=n[r+2],o=n[r+3],s=n[r+7],c=s*n[r+4],l=s*n[r+5],u=s*n[r+6],d=2*t,f=t*t,p=0,m=0;for(let e=0;e<I;e++){let n=i*z[e]+c*De[e],r=a*z[e]+l*De[e],s=o*z[e]+u*De[e],h=mt[e],g=ht[e],_=gt[e],v=h*n+g*r,y=n*n+r*r+s*s,b=Math.sqrt(_+d*v+f*y);p+=L[e]*b,m+=L[e]*(v+t*y)/b}let h=t-(p-e)/m;return!Number.isFinite(h)||h<0||h>=t?t:Math.min(t,h+1e-10*Math.max(1,t))}function yt(e,t,n,r,i,a=n,o=!1){dt(e,r);let s=a>0&&a<n,c=s?a:n,l=o?2:1;for(let e=0;e<l;e++){let r=o&&e===0,l=0,u=n;c=e===0&&s?a:n;for(let e=0;e<ve;e++){let[e,n]=ft(c,i,r);i&&(i.newton+=1);let a=e-t;if(Math.abs(a)<=(r?P:ye)*t)return c;a>0?u=c:l=c;let o=c-a/n;c=Number.isFinite(o)&&o>l&&o<u?o:(l+u)/2}}return We+=1,c}var bt=new Map;function xt(e,t,n,r){let i=Je(e),a=t.gravity??N;return[i.a.x,i.a.y,i.b.x,i.b.y,t.H,t.p,t.L0,n,t.eRef,t.twist??0,a.alpha,a.beta,r,t.align??0,t.alignScale??60,t.lref??80].join(`|`)}function St(e,t){let n=tt(t.e),r=t.smax??.45;if(n===0||r===0)return;let i=t.work===void 0?xt(e,t,n,r):void 0;if(i!==void 0){let e=bt.get(i);if(e!==void 0)return e}let a=ot(e),o=(t.L0??ce(e,t.H))*(1+n),s=rt(e,t),c=Math.min(1,n/t.eRef)*r*Math.min(1,o/(t.lref??80));if(c===0)return;let l=t.gravity??N,u=Math.min(1,Math.max(-1,et(e,t)/ge)),d=st(a,s,c,l.alpha,l.beta,u),f=pt(e,t,n),p={frame:a,radius:yt(a,o,f,d,t.work,f,!0),deflection:d};return Ke+=1,i!==void 0&&(we(bt,Se),bt.set(i,p)),p}function Ct(e,t,n,r,i){let{frame:a,radius:o,deflection:s}=i,c=t.n-1,l=Ye(e);for(let i=0;i<t.n;i++){let u=r+i*3;if(i===0||i===t.n-1){let t=i===0?e.a:e.b;n[u]=t.x,n[u+1]=t.y,n[u+2]=0;continue}let d=l?c-i:i,f=d*2<=c?d/c:1-(c-d)/c,p=f*f,m=3*p-2*p*f,h=3*f*(1-f),g=16*p*(1-f)*(1-f);n[u]=a.a.x+a.dx*m+o*(h*s.ux+s.c*g*s.gx),n[u+1]=a.a.y+a.dy*m+o*(h*s.uy+s.c*g*s.gy),n[u+2]=o*(h*s.uz+s.c*g*s.gz)}}function wt(e,t,n){let{frame:r,radius:i,deflection:a}=n,o=Lt(e,t,nt(t),Te),s=t.n-1,c=Ye(e),l=Array(t.n);for(let t=0;t<=s;t++){if(t===0||t===s){let n=t===0?e.a:e.b,r=n.x<o.minX?o.minX:n.x>o.maxX?o.maxX:n.x,i=n.y<o.minY?o.minY:n.y>o.maxY?o.maxY:n.y;(r!==n.x||i!==n.y)&&(Ue+=1),l[t]={x:r,y:i,z:0};continue}let n=c?s-t:t,u=n*2<=s?n/s:1-(s-n)/s,d=u*u,f=3*d-2*d*u,p=3*u*(1-u),m=16*d*(1-u)*(1-u),h=r.a.x+r.dx*f+i*(p*a.ux+a.c*m*a.gx),g=r.a.y+r.dy*f+i*(p*a.uy+a.c*m*a.gy),_=i*(p*a.uz+a.c*m*a.gz),v=h<o.minX?o.minX:h>o.maxX?o.maxX:h,y=g<o.minY?o.minY:g>o.maxY?o.maxY:g,b=_<0?0:_>o.maxZ?o.maxZ:_;(v!==h||y!==g||b!==_)&&(Ue+=1),l[t]={x:v,y,z:b}}return l}function Tt(e,t,n,r){let i=Lt(e,t,nt(t),Te);for(let e=0;e<t.n;e++){let t=r+e*3,a=Math.min(i.maxX,Math.max(i.minX,n[t])),o=Math.min(i.maxY,Math.max(i.minY,n[t+1])),s=Math.min(i.maxZ,Math.max(0,n[t+2]));(a!==n[t]||o!==n[t+1]||s!==n[t+2])&&(Ue+=1),n[t]=a,n[t+1]=o,n[t+2]=s}}function Et(e,t,n){let r=Lt(e,t,nt(t),Te);for(let e of n){let t=Math.min(r.maxX,Math.max(r.minX,e.x)),n=Math.min(r.maxY,Math.max(r.minY,e.y)),i=Math.min(r.maxZ,Math.max(0,e.z));(t!==e.x||n!==e.y||i!==e.z)&&(Ue+=1),e.x=t,e.y=n,e.z=i}}function Dt(e,t){let n=St(e,t);if(!n){let n=de(e,it(t)),r=rt(e,t);if(r!==0){let t=ot(e),i=Math.sin(r),a=Math.cos(r);for(let e=1;e<n.length-1;e++){let r=n[e].z;n[e].x+=r*i*t.nx,n[e].y+=r*i*t.ny,n[e].z=r*a}}return Et(e,t,n),n}return wt(e,t,n)}function Ot(e,t,n,r){let i=St(e,t);i?Ct(e,t,n,r,i):at(e,t,n,r),Tt(e,t,n,r)}function kt(e,t,n,r){e.minX=Math.min(e.minX,t-r),e.minY=Math.min(e.minY,n-r),e.maxX=Math.max(e.maxX,t+r),e.maxY=Math.max(e.maxY,n+r)}function At(e,t,n){let r=[-e*Math.sin(n)+t*Math.cos(n),e*Math.sin(n)+t*Math.cos(n)],i=Math.atan2(e,t);for(let a of[i-Math.PI,i,i+Math.PI])a>=-n&&a<=n&&r.push(e*Math.sin(a)+t*Math.cos(a));return[Math.min(...r),Math.max(...r)]}var jt=8,Mt=new Map,Nt=new Map;function Pt(e,t,n){let r=ot(e);return[r.dx,r.dy,t.H,n,t.smax??.45,(t.gravity??N).alpha,t.lref??80].join(`|`)}function Ft(e,t,n,r){let i=Nt.get(r);if(i!==void 0)return i;let a=ot(e),o=ce(e,t.H)*(1+n),s=pt(e,{...t,L0:void 0,work:void 0},n),c=Math.min(1,n)*C,l=Math.min(1,n)*(t.smax??.45)*Math.min(1,o/(t.lref??80)),u=(t.gravity??N).alpha,d=c===0?0:2*c/30,f=Math.PI/2/6,p=new Float64Array(31*(l===0?1:14)*jt),m=0,h=Math.cos(u),g=Math.sin(u),_=Math.cos(0),v=Math.sin(0),y=new Float64Array(7),b=new Float64Array(7);for(let e=1;e<=6;e++)y[e]=Math.cos(e*f),b[e]=Math.sin(e*f);_t(a);for(let e=0;e<=30;e++){let t=c===0?0:-c+e*d,n=Math.sin(t),r=Math.cos(t);if(ut(p,m,a,t,n,r,0,h,g,_,v,1),p[m]=s,m+=jt,l!==0){ut(p,m,a,t,n,r,l,h,g,_,v,1),p[m]=vt(o,s,p,m),m+=jt;for(let e=1;e<=6;e++)for(let i=-1;i<=1;i+=2)ut(p,m,a,t,n,r,l,h,g,y[e],b[e],i),p[m]=vt(o,s,p,m),m+=jt}}let x={target:o,rigid:s,thetaMax:c,cMax:l,states:p};if(Nt.size>=xe){let e=Nt.keys().next().value;e!==void 0&&Nt.delete(e)}return Nt.set(r,x),x}function It(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0,c=e.length;for(let r=0;r<c;r+=jt){let c=e[r],l=e[r+7]*n,u=c*(t*e[r+1]+l*e[r+4]),d=c*(t*e[r+2]+l*e[r+5]);u<i&&(i=u),d<a&&(a=d),u>o&&(o=u),d>s&&(s=d)}je[r]=i,Me[r]=a,Ne[r]=o,Pe[r]=s}function Lt(e,t,n,r){let i=tt(n),a=Pt(e,t,i),o=`${e.a.x}|${e.a.y}|${e.b.x}|${e.b.y}|${a}|${r.light.dir.x}|${r.light.dir.y}|${r.light.elevation}|${r.width}`,s=Mt.get(o);if(s)return s;let c=ot(e),{target:l,rigid:u,thetaMax:d,cMax:f,states:p}=Ft(e,t,i,a),m={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0,maxZ:u*.75+_e*Math.max(1,l)},h=r.width/2,g=Math.tan(r.light.elevation),_=r.light.dir.x/g,v=r.light.dir.y/g,y={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},b=_!==0||v!==0,x=p.length,S=Math.sin(d),[C,w]=At(c.nx,-r.light.dir.x/g,d),[T,ee]=At(c.ny,-r.light.dir.y/g,d);for(let e=0;e<=32;e++){let t=Oe[e],n=ke[e],r=Ae[e],i=c.a.x+c.dx*t,a=c.a.y+c.dy*t,o=u*(n+f*r);kt(y,i-o,a-o,h),kt(y,i+o,a+o,h),kt(y,i-o-_*o,a-o-v*o,h),kt(y,i+o-_*o,a+o-v*o,h);let s=i,l=a,d=i,g=a;if(b)for(let e=0;e<x;e+=jt){let t=p[e],o=p[e+7]*r,c=i+t*(n*p[e+1]+o*p[e+4]),u=a+t*(n*p[e+2]+o*p[e+5]),f=t*(n*p[e+3]+o*p[e+6]);c<s&&(s=c),u<l&&(l=u),c>d&&(d=c),u>g&&(g=u);let m=c-_*f,h=u-v*f;m<s&&(s=m),h<l&&(l=h),m>d&&(d=m),h>g&&(g=h)}else{let t=B[e];t===e&&It(p,n,r,e);let o=i+je[t],c=a+Me[t],u=i+Ne[t],f=a+Pe[t];o<s&&(s=o),c<l&&(l=c),u>d&&(d=u),f>g&&(g=f)}let E=u*n,te=i-E*S*Math.abs(c.nx),D=a-E*S*Math.abs(c.ny),ne=i+E*S*Math.abs(c.nx),O=a+E*S*Math.abs(c.ny);te<s&&(s=te),D<l&&(l=D),ne>d&&(d=ne),O>g&&(g=O);let k=i+E*C,A=a+E*T,j=i+E*w,re=a+E*ee;k<s&&(s=k),A<l&&(l=A),j>d&&(d=j),re>g&&(g=re),kt(m,s,l,h),kt(m,d,g,h)}let E=f===0?0:me*Math.max(1,l);return m.minX=Math.max(y.minX,m.minX-E),m.minY=Math.max(y.minY,m.minY-E),m.maxX=Math.min(y.maxX,m.maxX+E),m.maxY=Math.min(y.maxY,m.maxY+E),m.minX=Math.min(m.minX,e.a.x-h,e.b.x-h),m.minY=Math.min(m.minY,e.a.y-h,e.b.y-h),m.maxX=Math.max(m.maxX,e.a.x+h,e.b.x+h),m.maxY=Math.max(m.maxY,e.a.y+h,e.b.y+h),Ge+=1,we(Mt,Se),Mt.set(o,m),m}function Rt(e,t,n,r,i){let a=Lt(e,t,n,i);r.minX=Math.min(r.minX,a.minX),r.minY=Math.min(r.minY,a.minY),r.maxX=Math.max(r.maxX,a.maxX),r.maxY=Math.max(r.maxY,a.maxY)}var zt=.2,Bt=.7,Vt=.75,Ht=.001,Ut=Math.sqrt(3)/2,Wt=1e-4;function Gt(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function Kt({z:e,elevation:t,size:n,dir:r,normal:i}){let a=Gt(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}var V=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},qt=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${V(Ht)};
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${V(Wt)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${V(Wt)}) {
    float h = clamp(0.5 + t / a, 0.0, 1.0);
    return 0.5 * a * h * h;
  }
  float mid = 0.5 * (a - b);
  if (t < -mid) {
    float u = t + lo;
    return u * u * u / (6.0 * a * b);
  }
  return b * b / (6.0 * a) + 0.5 * (t + mid) + (t - mid) * (t + mid) / (2.0 * a);
}
// P125: P(t) = ∫ pixelBelow。P(t) = t + P(−t)。
float pixelBelowIntegral(float t, float a, float b) {
  return t > 0.0 ? t + pixelBelowIntegralNeg(-t, a, b) : pixelBelowIntegralNeg(t, a, b);
}
// P125: 対ごとの差 P(c + w) − P(c − w)(場合を分けて桁落ちを避ける)。
float pairDifference(float c, float w, float a, float b) {
  float lo = 0.5 * (a + b);
  float minus = c - w;
  float plus = c + w;
  if (minus >= lo) return 2.0 * w;
  if (plus <= -lo) return 0.0;
  if (plus >= lo) return 2.0 * w - pixelBelowIntegral(w - c, a, b);
  if (minus <= -lo) return pixelBelowIntegral(plus, a, b);
  return pixelBelowIntegral(plus, a, b) - pixelBelowIntegral(minus, a, b);
}
// P125: 半影の被覆(箱 ⊗ 足跡 ⊗ 帯)。x は軸からの距離、r は帯の半幅、w は光源の像の箱の半幅(すべて device px)。
float penumbraCoverage(float x, float r, float w, float a, float b) {
  if (!(w >= PENUMBRA_W_MIN)) return pixelBelow(r - x, a, b) - pixelBelow(-r - x, a, b);
  float inner = pairDifference(r - x, w, a, b);
  float outer = pairDifference(-r - x, w, a, b);
  return clamp((inner - outer) / (2.0 * w), 0.0, 1.0);
}
`,Jt=1e-4,Yt=.001,Xt=1e4,Zt=1e-6,Qt=1e-12,$t=.25,en=1/64,tn=.001,nn=1e-6,rn=1e-12,an=`
float plateFresnel(float ci, float eta) {
  if (eta == 1.0) return 0.0;
  float s2 = (1.0 - ci * ci) / (eta * eta);
  if (!(s2 < 1.0)) return 1.0;
  float ct = sqrt(1.0 - s2);
  float rs = (ci - eta * ct) / (ci + eta * ct);
  float rp = (eta * ci - ct) / (eta * ci + ct);
  return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0);
}
float plateTransmittance(float cosI, float eta, float color, float tint) {
  float ci = clamp(cosI, 0.0, 1.0);
  float F = plateFresnel(ci, eta);
  if (!(F < 1.0)) return 0.0;
  float ct = sqrt(max(0.0, 1.0 - (1.0 - ci * ci) / (eta * eta)));
  float e = tint / max(ct, 1e-3);
  float absorb;
  if (color == 1.0 || e == 0.0) absorb = 1.0;
  else if (color > 0.0) absorb = pow(color, e);
  else absorb = 0.0;
  return clamp((1.0 - F) * (1.0 - F) * absorb, 0.0, 1.0);
}
`,on=`
// P130: 集光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${V(Jt)};
const float CAUSTIC_LAND_MIN = ${V(Yt)};
const float CAUSTIC_FAR = ${V(Xt)};
const float CAUSTIC_SPREAD_MIN = ${V(Zt)};
const float CAUSTIC_NORMAL_MIN2 = ${V(Qt)};
const float CAUSTIC_SPLIT_HALF = ${V($t)};
const float CAUSTIC_FAST_SPLIT_HALF = ${V(en)};
const float CAUSTIC_THIN = ${V(Wt)};
const float CAUSTIC_THIN_SMOOTH = ${V(tn)};
const float CAUSTIC_ETA_MIN = ${V(nn)};
const float CAUSTIC_LIGHT_Z_MIN = ${V(rn)};

// 点の基底(causticFrame が置く)。
vec3 cfC;
vec3 cfT;
vec3 cfD;
vec3 cfP;
vec3 cfL;
float cfR;
float cfS;
float cfPerp;
float cfLz;
vec2 cfShadow;
vec2 cfA;

float causticFresnel(float cosI, float eta) {
  if (eta == 1.0) return 0.0;
  float ci = clamp(cosI, 0.0, 1.0);
  float s2 = (1.0 - ci * ci) / (eta * eta);
  if (!(s2 < 1.0)) return 1.0;
  float ct = sqrt(1.0 - s2);
  float rs = (ci - eta * ct) / (ci + eta * ct);
  float rp = (eta * ci - ct) / (eta * ci + ct);
  return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0);
}

float causticEffectiveEta(float eta, float s) {
  float num = sqrt(max(0.0, eta * eta - s * s));
  float den = max(sqrt(max(0.0, 1.0 - s * s)), CAUSTIC_PERP_MIN);
  return num / den;
}

float causticAxialRatio(float eta, float s) {
  return -s / sqrt(max(eta * eta - s * s, 1e-12));
}

vec3 causticTransmittance(float h, float etaP, vec3 color, float tint) {
  float ci = sqrt(max(0.0, 1.0 - h * h));
  float st = h / etaP;
  if (!(abs(st) < 1.0)) return vec3(0.0);
  float ct = sqrt(1.0 - st * st);
  float F = causticFresnel(ci, etaP);
  return (1.0 - F) * (1.0 - F) * pow(max(color, vec3(1e-6)), vec3(tint * ct));
}

void causticFrame(vec3 C, vec3 T0, float r, vec3 L, vec2 a) {
  float tl = length(T0);
  vec3 T = tl > 0.0 ? T0 / tl : vec3(1.0, 0.0, 0.0);
  float s = dot(L, T);
  vec3 lp = L - s * T;
  float perp = length(lp);
  vec3 d;
  if (perp > 1e-6) {
    d = -lp / perp;
  } else {
    float at = a.x * T.x + a.y * T.y;
    vec3 q = vec3(a, 0.0) - at * T;
    float ql = length(q);
    if (!(ql > 1e-6)) {
      q = cross(T, abs(T.x) < 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0));
      ql = length(q);
    }
    d = q / ql;
  }
  cfC = C;
  cfT = T;
  cfD = d;
  cfP = cross(T, d);
  cfL = L;
  cfR = r;
  cfS = s;
  cfPerp = perp;
  cfLz = max(L.z, CAUSTIC_LIGHT_Z_MIN);
  cfShadow = C.xy - (C.z / cfLz) * L.xy;
  cfA = a;
}

`,sn=`${on}
float causticLanding(float etaP, float ratio, float h) {
  float eta = max(etaP, CAUSTIC_ETA_MIN);
  float c = sqrt(max(0.0, 1.0 - h * h));
  vec2 P = vec2(h, -c);
  float mu = 1.0 / eta;
  float k = max(0.0, 1.0 - mu * mu * h * h);
  vec2 D1 = vec2(0.0, mu) + (mu * c - sqrt(k)) * P;
  float dl = length(D1);
  if (dl > 0.0) D1 /= dl;
  float t = -2.0 * dot(P, D1);
  vec2 Q = P + t * D1;
  float ci2 = dot(Q, D1);
  float k2 = max(0.0, 1.0 - eta * eta * (1.0 - ci2 * ci2));
  vec2 o = eta * D1 - (eta * ci2 - sqrt(k2)) * Q;
  float ol = length(o);
  if (ol > 0.0) o /= ol;
  float chord = length(Q - P);
  vec3 P3 = cfC + cfR * (P.x * cfP + P.y * cfD);
  vec3 Q3 = cfC + cfR * (Q.x * cfP + Q.y * cfD) + (chord * cfR * ratio) * cfT;
  vec2 Y;
  if (P3.z <= 0.0) {
    Y = P3.xy - (P3.z / cfLz) * cfL.xy;
  } else if (Q3.z < 0.0) {
    Y = P3.xy + (Q3.xy - P3.xy) * (P3.z / (P3.z - Q3.z));
  } else {
    vec3 o3 = cfPerp * (o.x * cfP + o.y * cfD) - cfS * cfT;
    float far = clamp((o3.z + CAUSTIC_LAND_MIN) / CAUSTIC_LAND_MIN, 0.0, 1.0) * CAUSTIC_FAR * abs(cfR);
    float tt = Q3.z / max(-o3.z, CAUSTIC_LAND_MIN) + far;
    Y = Q3.xy + o3.xy * tt;
  }
  return dot(cfA, Y - cfShadow);
}

float causticRampNeg(float y, float l, float s) {
  if (!(l > 0.0)) return 0.0;
  if (y <= -(l + s)) return 0.0;
  if (s > 0.0 && y <= -(l - s)) {
    float u = y + l + s;
    return u * u * u / (24.0 * l * s);
  }
  float q = y + l;
  return (3.0 * q * q + s * s) / (12.0 * l);
}
float causticRamp(float y, float l, float s) {
  return y > 0.0 ? y + causticRampNeg(-y, l, s) : causticRampNeg(y, l, s);
}
float causticStepNeg(float y, float l, float s) {
  if (!(l > 0.0)) return y < 0.0 ? 0.0 : 0.5;
  if (y <= -(l + s)) return 0.0;
  if (s > 0.0 && y <= -(l - s)) {
    float u = y + l + s;
    return u * u / (8.0 * l * s);
  }
  return (y + l) / (2.0 * l);
}
float causticStep(float y, float l, float s) {
  return y > 0.0 ? 1.0 - causticStepNeg(-y, l, s) : causticStepNeg(y, l, s);
}
float causticBoxDensity(float c, float h, float w, float a, float b) {
  float l = max(h, w);
  float s = min(h, w);
  if (b < CAUSTIC_THIN) {
    float lt = max(l, CAUSTIC_THIN_SMOOTH);
    float hl = 0.5 * a - (lt - l);
    return (causticStep(c + hl, lt, s) - causticStep(c - hl, lt, s)) / a;
  }
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  float g = causticRamp(c + lo, l, s) - causticRamp(c + mid, l, s) - causticRamp(c - mid, l, s) + causticRamp(c - lo, l, s);
  return g / (a * b);
}
float causticSegmentFactor(float x, float e0, float e1, float w, float band, float a, float b) {
  float lo = min(e0, e1);
  float hi = max(e0, e1);
  float len = hi - lo;
  float cl = clamp(lo, -band, band);
  float ch = clamp(hi, -band, band);
  float hl;
  float mid;
  float frac;
  if (ch > cl) {
    hl = 0.5 * (ch - cl);
    mid = cl + hl;
    frac = (ch - cl) / len;
  } else if (!(len > 0.0) && lo >= -band && lo <= band) {
    hl = 0.0;
    mid = lo;
    frac = 1.0;
  } else {
    return 0.0;
  }
  float ww = w >= PENUMBRA_W_MIN ? w : 0.0;
  float c = mid - x;
  if (abs(c) - hl - ww >= 0.5 * (a + b)) return 0.0;
  if (hl >= CAUSTIC_SPLIT_HALF) {
    float sh = ww > 0.0 ? pairDifference(ch - x, ww, a, b) / (2.0 * ww) : pixelBelow(ch - x, a, b);
    float sl = ww > 0.0 ? pairDifference(cl - x, ww, a, b) / (2.0 * ww) : pixelBelow(cl - x, a, b);
    return (sh - sl) / len;
  }
  return frac * causticBoxDensity(c, hl, ww, a, b);
}

// MIN の target に書かれなかった画素(画素の中心が strip の外)の光の倍率: 一様の値 1 − cov·(1 − τ̄)(τ ≡ 0 の口では 1 − cov)。
vec3 causticUntouched(float x, float rPx, float w, float a, float b, float eta, vec3 color, float tint, int K, bool zero) {
  float cov = penumbraCoverage(x, rPx, w, a, b);
  if (zero) return vec3(1.0 - cov);
  int n = max(K, 1);
  float invK = 1.0 / float(n);
  float etaP = max(causticEffectiveEta(eta, cfS), CAUSTIC_ETA_MIN);
  vec3 wsum = vec3(0.0);
  for (int i = 0; i < n; i += 1) {
    float hm = -1.0 + float(2 * i + 1) * invK;
    wsum += causticTransmittance(hm, etaP, color, tint) * (2.0 * invK);
  }
  return 1.0 - cov * (1.0 - wsum * 0.5);
}

// 帯の画素の光の倍率 E(channel ごと)。causticFrame の後に呼ぶ。zero は τ ≡ 0 の口。
vec3 causticExposure(float x, float rPx, float w, float a, float b, float bend, float eta, vec3 color, float tint, int K, bool zero) {
  float cov = penumbraCoverage(x, rPx, w, a, b);
  if (zero) return vec3(1.0 - cov);
  int n = max(K, 1);
  float invK = 1.0 / float(n);
  float etaP = max(causticEffectiveEta(eta, cfS), CAUSTIC_ETA_MIN);
  bool degenerate = !(dot(cfA, cfA) >= CAUSTIC_NORMAL_MIN2);
  vec3 wsum = vec3(0.0);
  vec3 T = vec3(0.0);
  if (degenerate) {
    for (int i = 0; i < n; i += 1) {
      float hm = -1.0 + float(2 * i + 1) * invK;
      wsum += causticTransmittance(hm, etaP, color, tint) * (2.0 * invK * rPx);
    }
  } else {
    float ratio = causticAxialRatio(eta, cfS);
    float etaP1 = max(causticEffectiveEta(1.0, cfS), CAUSTIC_ETA_MIN);
    float ratio1 = causticAxialRatio(1.0, cfS);
    float x1m = causticLanding(etaP1, ratio1, -1.0);
    float x1p = causticLanding(etaP1, ratio1, 1.0);
    float spread = abs(x1p - x1m) * 0.5;
    float sigma = x1p >= x1m ? 1.0 : -1.0;
    float scale = rPx / max(spread, CAUSTIC_SPREAD_MIN);
    float prev = -sigma * rPx + (causticLanding(etaP, ratio, -1.0) - x1m) * scale;
    for (int i = 0; i < n; i += 1) {
      float h1 = -1.0 + float(2 * (i + 1)) * invK;
      float next = sigma * h1 * rPx + (causticLanding(etaP, ratio, h1) - causticLanding(etaP1, ratio1, h1)) * scale;
      float hm = -1.0 + float(2 * i + 1) * invK;
      vec3 wi = causticTransmittance(hm, etaP, color, tint) * (2.0 * invK * rPx);
      wsum += wi;
      float f = causticSegmentFactor(x, prev, next, w, rPx, a, b);
      T += wi * f;
      prev = next;
    }
  }
  vec3 tauMean = rPx > 0.0 ? wsum / (2.0 * rPx) : vec3(0.0);
  vec3 uniformE = 1.0 - cov * (1.0 - tauMean);
  if (degenerate) return uniformE;
  return bend * (1.0 - cov + T) + (1.0 - bend) * uniformE;
}

`,cn=`${on}
// ---- P132(issue #242): 軽い路。causticExposure・causticUntouched と同じ量を、軽い式で数える(結果の差は float の丸めの程度)。
// - 素通し(η′ = 1)の着地は直線の光の影なので閉じた式 x1(h) = r·(h·A_p − √(1 − h²)·A_d)(A = a·(v.xy − v.z/L_z·L.xy)、
//   v は断面の基底 p・d)。閉じた式が P130 の数値の着地と同じ点にならない極端(光が軸に沿う・布にほぼ平行)は、素通しの組の着地で数える。
//   η = 1 は着地の差を 0 にする(素通しの恒等)。
// - τ の吸収 color^(tint·cosθt) は exp2(tint·cosθt·log2 color)(log2 は画素ごとに 1 度)。
// - 区画の光は、端ごとの累積 S(光源の箱 ⊗ 画素の足跡)を 1 度だけ求めて隣の 2 区画で使う(S の差 / 区間長)。区間の半長が
//   CAUSTIC_FAST_SPLIT_HALF より短い区画は、切り詰めた区間の割合 × 端の密度 S′ の平均。場合分けは select にする
//   (SwiftShader などは分岐の両側を回すので、K の loop の中では分岐を避ける)。
// P133(issue #248): channel ごとの η_c(P131 の分光)を vec3 の 1 本の K の loop で数える(成分 c は η_c と color_c だけを使う。
//   Δη = 0 なら 3 成分が同じ値)。d3d11(ANGLE → HLSL → FXC)は関数を呼ぶ所ごとに展開するので、channel ごとに関数を呼ぶと K の loop が
//   複製されて compile が膨れる(P131 で 94 秒)。着地は η の 3 channel と素通しの組を vec4 の 1 度で数える(xyz = η_c、w = 素通し)。

// 足跡の画素ごとの定数(causticFootprint が置く)。
float fpLo;
float fpMid;
float fpInv2A;
float fpInv2AB;
float fpInv6AB;
float fpB6A;
float fpW;
float fpInv2W;
void causticFootprint(float a, float b0, float ww) {
  // 足跡が軸に沿う細い向き(b < CAUSTIC_THIN)も、b を CAUSTIC_THIN に上げた一般の式で求める(台形の斜めの幅 CAUSTIC_THIN の差は
  // 1 LSB に遠く届かない)。
  float b = max(b0, CAUSTIC_THIN);
  fpLo = 0.5 * (a + b);
  fpMid = 0.5 * (a - b);
  fpInv2A = 0.5 / a;
  fpInv2AB = 0.5 / (a * b);
  fpInv6AB = fpInv2AB / 3.0;
  fpB6A = b * b / (6.0 * a);
  // 光源の箱の半幅(PENUMBRA_W_MIN より狭い箱は PENUMBRA_W_MIN の箱で求める。画素の足跡だけの値との差は O(w²))。
  fpW = max(ww, PENUMBRA_W_MIN);
  fpInv2W = 0.5 / fpW;
}
// 成分ごとの (P(t), pixelBelow(t))(P は pixelBelow の原始関数。t ≤ 0 の側の式を P(t) = t + P(−t)・pixelBelow(t) = 1 − pixelBelow(−t) で写す)。
void causticBelow(vec3 t, out vec3 I, out vec3 D) {
  vec3 u = -abs(t);
  vec3 v = u + fpLo;
  bvec3 cubic = lessThan(u, vec3(-fpMid));
  vec3 i0 = mix(fpB6A + 0.5 * (u + fpMid) + (u - fpMid) * (u + fpMid) * fpInv2A, v * v * v * fpInv6AB, cubic);
  vec3 d0 = mix(0.5 + 2.0 * u * fpInv2A, v * v * fpInv2AB, cubic);
  bvec3 beyond = lessThanEqual(u, vec3(-fpLo));
  i0 = mix(i0, vec3(0.0), beyond);
  d0 = mix(d0, vec3(0.0), beyond);
  bvec3 pos = greaterThan(t, vec3(0.0));
  I = mix(i0, t + i0, pos);
  D = mix(d0, 1.0 - d0, pos);
}
// 成分ごとの端の (S, S′): S(t) = 光源の箱 ⊗ 画素の足跡の t より下の割合(causticSegmentFactor の長い区画の S と同じ値)、S′ はその密度。
void causticEdgeS(vec3 t, out vec3 S, out vec3 dS) {
  vec3 ip;
  vec3 dp;
  vec3 im;
  vec3 dm;
  causticBelow(t + fpW, ip, dp);
  causticBelow(t - fpW, im, dm);
  S = (ip - im) * fpInv2W;
  dS = (dp - dm) * fpInv2W;
  S = mix(mix(S, vec3(0.0), lessThanEqual(t + fpW, vec3(-fpLo))), vec3(1.0), greaterThanEqual(t - fpW, vec3(fpLo)));
}
// 着地の画素ごとの係数(causticLandingSetup が causticFrame の後に置く)。causticLanding と同じ量を、断面の基底の a 成分・z 成分の
// scalar で求める(点の中心からの相対で数えるので、桁は元の式より落ちない)。
// xyz = channel ごとの η_c の組、w = 素通し(η′ = 1)の組。
vec4 lfEta;
vec4 lfEta2;
vec4 lfMu;
vec4 lfMu2;
float lfAP;
float lfAD;
float lfZP;
float lfZD;
vec4 lfAT;
vec4 lfZT;
float lfOAP;
float lfOAD;
float lfOAS;
float lfOZP;
float lfOZD;
float lfOZS;
float lfAL;
float lfCz;
float lfFar;
void causticLandingSetup(vec3 etaP, vec3 ratio, float etaP1, float ratio1) {
  lfEta = max(vec4(etaP, etaP1), vec4(CAUSTIC_ETA_MIN));
  lfEta2 = lfEta * lfEta;
  lfMu = 1.0 / lfEta;
  lfMu2 = lfMu * lfMu;
  float ap = dot(cfA, cfP.xy);
  float ad = dot(cfA, cfD.xy);
  float at = dot(cfA, cfT.xy);
  lfAP = cfR * ap;
  lfAD = cfR * ad;
  lfZP = cfR * cfP.z;
  lfZD = cfR * cfD.z;
  lfAT = cfR * vec4(ratio, ratio1) * at;
  lfZT = cfR * vec4(ratio, ratio1) * cfT.z;
  lfOAP = cfPerp * ap;
  lfOAD = cfPerp * ad;
  lfOAS = cfS * at;
  lfOZP = cfPerp * cfP.z;
  lfOZD = cfPerp * cfD.z;
  lfOZS = cfS * cfT.z;
  lfAL = dot(cfA, cfL.xy) / cfLz;
  lfCz = cfC.z;
  lfFar = CAUSTIC_FAR * abs(cfR);
}
// causticLanding と同じ量(c = √(1 − h²))。xyz = causticLanding(etaP_c, ratio_c, h)、w = 素通しの組(causticLanding(etaP1, ratio1, h))。
vec4 causticLandingFast(float h, float c) {
  vec4 k = max(vec4(0.0), 1.0 - lfMu2 * h * h);
  vec4 f = lfMu * c - sqrt(k);
  vec4 dx = f * h;
  vec4 dy = lfMu - f * c;
  vec4 dl2 = dx * dx + dy * dy;
  vec4 dn = mix(vec4(1.0), inversesqrt(dl2), greaterThan(dl2, vec4(0.0)));
  dx *= dn;
  dy *= dn;
  vec4 t = 2.0 * (c * dy - h * dx);
  vec4 qx = h + t * dx;
  vec4 qy = -c + t * dy;
  vec4 ci2 = qx * dx + qy * dy;
  vec4 k2 = max(vec4(0.0), 1.0 - lfEta2 * (1.0 - ci2 * ci2));
  vec4 g = lfEta * ci2 - sqrt(k2);
  vec4 ox = lfEta * dx - g * qx;
  vec4 oy = lfEta * dy - g * qy;
  vec4 ol2 = ox * ox + oy * oy;
  vec4 on = mix(vec4(1.0), inversesqrt(ol2), greaterThan(ol2, vec4(0.0)));
  ox *= on;
  oy *= on;
  // |Q − P| = |t|·|D1|(D1 は単位。D1 が 0 なら t も 0)。
  vec4 chord = abs(t);
  float aP = h * lfAP - c * lfAD;
  float zP = h * lfZP - c * lfZD;
  vec4 aQ = qx * lfAP + qy * lfAD + chord * lfAT;
  vec4 zQ = qx * lfZP + qy * lfZD + chord * lfZT;
  float zPa = lfCz + zP;
  vec4 zQa = lfCz + zQ;
  float base = lfCz * lfAL;
  float y1 = aP - zP * lfAL;
  vec4 den = zPa - zQa;
  vec4 y2 = aP + (aQ - aP) * (zPa / mix(vec4(1.0), den, notEqual(den, vec4(0.0)))) + base;
  vec4 ao = ox * lfOAP + oy * lfOAD - lfOAS;
  vec4 zo = ox * lfOZP + oy * lfOZD - lfOZS;
  vec4 far = clamp((zo + CAUSTIC_LAND_MIN) / CAUSTIC_LAND_MIN, 0.0, 1.0) * lfFar;
  vec4 tt = zQa / max(-zo, vec4(CAUSTIC_LAND_MIN)) + far;
  vec4 y3 = aQ + ao * tt + base;
  return zPa <= 0.0 ? vec4(y1) : mix(y3, y2, lessThan(zQa, vec4(0.0)));
}

// τ(h̄)(causticTransmittance と同じ値。成分 c は etaP_c と logColor_c = log2(max(color_c, 1e-6)))。
// Fresnel(causticFresnel)の sin²θt = (1 − cos²θi)/η′² = st² と cosθt を τ の吸収と共有する。
vec3 causticTauFast(float h, vec3 etaP, vec3 logColor, float tint) {
  float ci = sqrt(max(0.0, 1.0 - h * h));
  vec3 st = h / etaP;
  vec3 s2 = st * st;
  vec3 ct = sqrt(max(vec3(0.0), 1.0 - s2));
  vec3 rs = (ci - etaP * ct) / (ci + etaP * ct);
  vec3 rp = (etaP * ci - ct) / (etaP * ci + ct);
  vec3 F = mix(mix(vec3(1.0), clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0), lessThan(s2, vec3(1.0))), vec3(0.0), equal(etaP, vec3(1.0)));
  vec3 v = (1.0 - F) * (1.0 - F) * exp2(logColor * (tint * ct));
  return mix(vec3(0.0), v, lessThan(abs(st), vec3(1.0)));
}
// 区画の τ の和 Σ τ_i(causticUntouched の wsum = この和 × 2/K)。
vec3 causticTauSum(vec3 etaP, vec3 logColor, float tint, int n) {
  float invK = 1.0 / float(n);
  vec3 sum = vec3(0.0);
  for (int i = 0; i < n; i += 1) sum += causticTauFast(-1.0 + float(2 * i + 1) * invK, etaP, logColor, tint);
  return sum;
}
// 成分ごとの実効の屈折率 η′_c(causticEffectiveEta と同じ式)と軸の向きの比(causticAxialRatio と同じ式)。
vec3 causticEffectiveEta3(vec3 eta, float s) {
  return sqrt(max(vec3(0.0), eta * eta - s * s)) / max(sqrt(max(0.0, 1.0 - s * s)), CAUSTIC_PERP_MIN);
}
vec3 causticAxialRatio3(vec3 eta, float s) {
  return -s / sqrt(max(eta * eta - s * s, vec3(1e-12)));
}

// 被覆(penumbraCoverage と同じ量): S(rPx − x) − S(−rPx − x)。causticFootprint の後に呼ぶ。
float causticCoverageFast(float x, float rPx) {
  vec3 S;
  vec3 dS;
  causticEdgeS(vec3(rPx - x, -rPx - x, 0.0), S, dS);
  return clamp(S.x - S.y, 0.0, 1.0);
}

// MIN の target に書かれなかった画素の一様の値(causticUntouched と同じ量。channel c は η_c)。causticFrame の後に呼ぶ。
vec3 causticUntouchedFast(float x, float rPx, float w, float a, float b, vec3 eta, vec3 color, float tint, int K, bool zero) {
  causticFootprint(a, b, w >= PENUMBRA_W_MIN ? w : 0.0);
  float cov = causticCoverageFast(x, rPx);
  if (zero) return vec3(1.0 - cov);
  int n = max(K, 1);
  vec3 etaP = max(causticEffectiveEta3(eta, cfS), vec3(CAUSTIC_ETA_MIN));
  vec3 sum = causticTauSum(etaP, log2(max(color, vec3(1e-6))), tint, n);
  return 1.0 - cov * (1.0 - sum / float(n));
}

// 帯の画素の光の倍率 E(causticExposure と同じ量。channel c は η_c)。causticFrame の後に呼ぶ。
vec3 causticExposureFast(float x, float rPx, float w, float a, float b, float bend, vec3 eta, vec3 color, float tint, int K, bool zero) {
  float ww = w >= PENUMBRA_W_MIN ? w : 0.0;
  causticFootprint(a, b, ww);
  float cov = causticCoverageFast(x, rPx);
  if (zero) return vec3(1.0 - cov);
  int n = max(K, 1);
  float invK = 1.0 / float(n);
  vec3 etaP = max(causticEffectiveEta3(eta, cfS), vec3(CAUSTIC_ETA_MIN));
  vec3 logColor = log2(max(color, vec3(1e-6)));
  bool degenerate = !(dot(cfA, cfA) >= CAUSTIC_NORMAL_MIN2);
  // 区画は [−rPx, rPx] に切り詰めるので、|x| ≥ rPx + w + 足跡の半幅 の画素では、どの端の S も 0 か 1 に飽きて T = 0(数えても同じ 0)。
  bool outside = abs(x) >= rPx + fpW + fpLo;
  if (degenerate || outside) {
    if (!degenerate && bend >= 1.0) return vec3(1.0 - cov);
    vec3 uniformE = 1.0 - cov * (1.0 - causticTauSum(etaP, logColor, tint, n) * invK);
    return degenerate ? uniformE : bend * (1.0 - cov) + (1.0 - bend) * uniformE;
  }
  vec3 ratio = causticAxialRatio3(eta, cfS);
  float etaP1 = max(causticEffectiveEta(1.0, cfS), CAUSTIC_ETA_MIN);
  float ratio1 = causticAxialRatio(1.0, cfS);
  bvec3 pass = equal(eta, vec3(1.0));
  causticLandingSetup(etaP, ratio, etaP1, ratio1);
  // 素通しの着地の閉じた式 x1(h) = h·A_p − √(1 − h²)·A_d(断面の基底 p・d の影の a 成分 × r)。causticLanding(etaP1, ratio1, h) と同じ点に
  // なるのは、実効の屈折率が 1(√(1 − s²) ≥ CAUSTIC_PERP_MIN)で、素通しの光が布へ下りる(L_z ≥ CAUSTIC_LAND_MIN: 遠くへ置く守りが
  // 効かない)とき。その外(光が軸に沿う・布にほぼ平行)は、素通しの組の着地で数える(P130 の路と同じ守りが η と 1 の両方に掛かる)。
  bool closed = cfL.z >= CAUSTIC_LAND_MIN && sqrt(max(0.0, 1.0 - cfS * cfS)) >= CAUSTIC_PERP_MIN;
  float Ap = dot(cfA, cfP.xy - (cfP.z / cfLz) * cfL.xy) * cfR;
  float Ad = dot(cfA, cfD.xy - (cfD.z / cfLz) * cfL.xy) * cfR;
  vec4 start = causticLandingFast(-1.0, 0.0);
  float x1m = -Ap;
  float x1p = Ap;
  if (!closed) {
    x1m = start.w;
    x1p = causticLandingFast(1.0, 0.0).w;
  }
  float sigma = x1p >= x1m ? 1.0 : -1.0;
  float scale = rPx / max(abs(x1p - x1m) * 0.5, CAUSTIC_SPREAD_MIN);
  float wScale = 2.0 * invK * rPx;
  float edge = fpW + fpLo;
  vec3 sum = vec3(0.0);
  vec3 T = vec3(0.0);
  vec3 prev = -sigma * rPx + mix((start.xyz - x1m) * scale, vec3(0.0), pass);
  vec3 cPrev = clamp(prev, -rPx, rPx);
  vec3 sPrev;
  vec3 dPrev;
  causticEdgeS(cPrev - x, sPrev, dPrev);
  for (int i = 1; i <= n; i += 1) {
    float h = -1.0 + float(2 * i) * invK;
    float c = sqrt(max(0.0, 1.0 - h * h));
    vec4 land = causticLandingFast(h, c);
    float x1 = closed ? h * Ap - c * Ad : (i == n ? x1p : land.w);
    vec3 next = sigma * h * rPx + mix((land.xyz - x1) * scale, vec3(0.0), pass);
    vec3 cNext = clamp(next, -rPx, rPx);
    // 光源の箱 ⊗ 足跡の外の端は S が 0 か 1、S′ が 0(causticEdgeS と同じ値。3 channel とも外なら数えずに済ませる)。
    vec3 tNext = cNext - x;
    vec3 sNext = vec3(greaterThan(tNext, vec3(0.0)));
    vec3 dNext = vec3(0.0);
    if (any(lessThan(abs(tNext), vec3(edge)))) causticEdgeS(tNext, sNext, dNext);
    vec3 tau = causticTauFast(h - invK, etaP, logColor, tint);
    sum += tau;
    vec3 len = next - prev;
    vec3 invLen = 1.0 / max(abs(len), vec3(1e-30));
    vec3 frac = mix(vec3(lessThanEqual(abs(prev), vec3(rPx))), abs(cNext - cPrev) * invLen, notEqual(len, vec3(0.0)));
    vec3 f = mix(frac * 0.5 * (dNext + dPrev), (sNext - sPrev) * sign(len) * invLen, greaterThanEqual(abs(len), vec3(2.0 * CAUSTIC_FAST_SPLIT_HALF)));
    T += tau * (wScale * f);
    prev = next;
    cPrev = cNext;
    sPrev = sNext;
    dPrev = dNext;
  }
  vec3 uniformE = 1.0 - cov * (1.0 - sum * invK);
  return bend * (1.0 - cov + T) + (1.0 - bend) * uniformE;
}
`,ln=`
// 縁の均しの重み(点 at の影の折れ線の外接円の曲率と r・c から。片側の長さ 0 は +∞ = 0、一直線は 1)。
float causticBendWeight(vec2 prev, vec2 at, vec2 next, float r, float c) {
  if (!(c > 0.0) || !(r > 0.0)) return 1.0;
  vec2 e1 = at - prev;
  vec2 e2 = next - at;
  float l1 = length(e1);
  float l2 = length(e2);
  float l3 = length(next - prev);
  if (!(l1 > 0.0) || !(l2 > 0.0)) return 0.0;
  float turn = abs(e1.x * e2.y - e1.y * e2.x);
  if (!(turn > 0.0)) return l3 > 0.0 ? 1.0 : 0.0;
  if (!(l3 > 0.0)) return 0.0;
  float num = 2.0 * c * r * turn;
  float den = l1 * l2 * l3;
  if (!(num < 2.0 * den)) return 0.0;
  float t = clamp((num / den - 0.5) / 1.5, 0.0, 1.0);
  return 1.0 - t * t * (3.0 - 2.0 * t);
}
`,un=.001,dn=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),fn=e=>Number.isNaN(e)||!(e>0)?0:e,pn=e=>Number.isNaN(e)?un:Math.min(1,Math.max(e,un));function mn(e,t){return!(e>0)||t===1/0?0:e===1/0?1:dn(e/(e+Math.max(0,t)))}function hn(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}function gn(e,t,n){let r=fn(n),i=hn(e,t),a=r===0?1:Math.exp(-r),o=mn(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function _n(e,t,n){let r=pn(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+fn(n);return Number.isNaN(a)?0:a}function vn(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}var yn=Object.freeze({strokeFoldBend:75,strokeTurnMax:120,strokeFoldWindow:3,strokeFoldMinBox:10,strokeFitGlobalIter:6,strokeFitGlobalReach:3,strokeFitSearch:5,strokeFitSearchCost:.3,strokeFitStrokeIter:4,strokeFitStrokeReach:2,strokeFitAngle:37,strokeFitSnapIter:6,strokeFitSnapReach:1,strokeFitSmooth:1,strokeFitTip:.5,strokeFitJoinReach:2,strokeFitJoinBand:1.5,strokeFitCrossTol:2}),bn=64,xn=1.25,Sn=xn,Cn=e=>Number.isFinite(e)?Math.max(0,Math.floor(e)):e===1/0?bn:0,wn=e=>{if(!e.length)return 0;let t=Float64Array.from(e).sort(),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2},Tn=(e,t)=>{if(!e.length)return 0;let n=Float64Array.from(e).sort();return n[Math.min(n.length-1,Math.floor(t*n.length))]},En=(e,t)=>{let n=10**t;return Math.round(e*n)/n};function Dn(e,t){try{return Mn(In(e,t,null))}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}function On(e,t,n,r,i){let a=wn(e);return{offMed:En(a,3),offP90:En(Math.max(a,Tn(e,.9)),3),cover:En(t/Math.max(1,n),3),skelUnexplained:En(r/Math.max(1,i),3)}}function*kn(e,t,n){try{return yield*In(e,t,n)}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}var An=[`begin`,`icpSums`,`search`,`snap`,`quality`,`intersect`,`dup`];function jn(e,t){let n={};for(let r of An){let i=e[r];typeof i==`function`&&(n[r]=(...n)=>t(i.apply(e,n)))}return n}function Mn(e){let t=e.next();if(!t.done)throw Error(`同期の当てはめが GPU の読みを求めた`);return t.value}function Nn(e,t){if(!(e[0]>=6))return null;let n=[[e[3],e[4],e[1]],[e[4],e[5],e[2]],[e[1],e[2],e[0]]],r=qn(n,[e[8],e[9],e[6]]),i=qn(n,[e[10],e[11],e[7]]);if(!r||!i)return null;let a=[r[0],r[1],r[2]+t[0]-r[0]*t[0]-r[1]*t[1],i[0],i[1],i[2]+t[1]-i[0]*t[0]-i[1]*t[1]];return a.every(Number.isFinite)?a:null}function Pn(e,t){let n=e[0];if(!(n>0))return null;let r=e[1]/n,i=e[2]/n,a=e[6]/n,o=e[7]/n,s=e[3]+e[5]-n*(r*r+i*i),c=e[8]+e[11]-n*(r*a+i*o),l=e[10]-e[9]-n*(r*o-i*a);if(!(s>=1e-9))return null;let u=c/s,d=l/s,f=a-(u*r-d*i),p=o-(d*r+u*i),m={a:u,b:d,tx:f+t[0]-u*t[0]+d*t[1],ty:p+t[1]-d*t[0]-u*t[1]};return Number.isFinite(m.a+m.b+m.tx+m.ty)?m:null}var Fn=e=>{let t=0,n=0,r=0;for(let i of e)for(let e of i)t+=e[0],n+=e[1],r+=1;return r>0&&Number.isFinite(t+n)?[t/r,n/r]:[0,0]};function*In(e,t,n){let r=Math.max(0,Math.floor(e.width)||0),i=Math.max(0,Math.floor(e.height)||0),a=r*i,o=Math.max(0,Math.floor(e.origin?.x??0)||0),s=Math.max(0,Math.floor(e.origin?.y??0)||0),c=Math.max(o+r,Math.floor(e.whole?.width??0)||0),l=Math.max(s+i,Math.floor(e.whole?.height??0)||0),u=e.mask,d=e.r,f=e.skeleton,p=e.char;if(a===0)return{ok:!1,reason:`empty raster`};if(!p||!Array.isArray(p.s)||p.s.length===0)return{ok:!1,reason:`no strokes in data`};let m=(e,t)=>{let n=e-o,a=t-s;return n>=0&&a>=0&&n<r&&a<i?a*r+n:-1},h=e=>{let t=e%c;return m(t,(e-t)/c)},g=e=>u[e]!==0&&d[e]>0,_=(e,t)=>{let n=Math.floor(e),r=Math.floor(t);if(!(n>=0&&r>=0&&n<c&&r<l))return!1;let i=m(n,r);return i>=0&&g(i)},v=(e,t)=>{if(!(e>=0&&t>=0&&e<c&&t<l))return 0;let n=m(e,t);return n>=0&&u[n]!==0?d[n]:0},y=(e,t)=>{let n=e-.5,r=t-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;return(1-s)*((1-o)*v(i,a)+o*v(i+1,a))+s*((1-o)*v(i,a+1)+o*v(i+1,a+1))},b=Math.cos(t.strokeFitAngle*Math.PI/180),x=[];for(let e=0;e<a;e+=1){if(!f[e]||!g(e))continue;let t=e%r,n=t+o,i=(e-t)/r+s,a=0,u=0,p=0;for(let e=-3;e<=3;e+=1)for(let t=-3;t<=3;t+=1){let r=n+t,o=i+e;if(r<0||o<0||r>=c||o>=l)continue;let s=m(r,o);s<0||!f[s]||(a+=t*t,u+=e*e,p+=t*e)}let h=.5*Math.atan2(2*p,a-u);x.push({x:n+.5,y:i+.5,ox:Math.cos(h),oy:Math.sin(h),r:d[e]})}let S=Math.ceil(c/8)+1,C=new Map;x.forEach((e,t)=>{let n=Math.floor(e.y/8)*S+Math.floor(e.x/8),r=C.get(n);r||C.set(n,r=[]),r.push(t)});let w=c+l;if(n?.begin){let e=new Float32Array(a);for(let t=0;t<a;t+=1)e[t]=g(t)?d[t]:0;let t=new Float32Array(4*x.length);x.forEach((e,n)=>{t[4*n]=e.x,t[4*n+1]=e.y,t[4*n+2]=e.ox,t[4*n+3]=e.oy}),o===0&&s===0&&c===r&&l===i?yield*n.begin(r,i,e,t):yield*n.begin(r,i,e,t,{ox:o,oy:s,width:c,height:l})}let T=(e,t,n,r)=>{if(!(n>0))return-1;let i=Math.min(n,w),a=-1,o=i*i,s=Math.ceil(i/8),c=Math.floor(e/8),l=Math.floor(t/8);for(let n=l-s;n<=l+s;n+=1)for(let i=c-s;i<=c+s;i+=1){if(i<-1||i>S)continue;let s=C.get(n*S+i);if(s)for(let n of s){let i=x[n],s=(i.x-e)**2+(i.y-t)**2;s>=o||r&&Math.abs(r[0]*i.ox+r[1]*i.oy)<b||(o=s,a=n)}}return a},ee={x0:e.box.x0+o,y0:e.box.y0+s,x1:e.box.x1+o,y1:e.box.y1+s},E=Math.max(0,Math.floor(ee.x0)),te=Math.min(c-1,Math.ceil(ee.x1)),D=Math.max(0,Math.floor(ee.y0)),ne=Math.min(l-1,Math.ceil(ee.y1)),O=c,k=l,A=-1,j=-1;for(let e=D;e<=ne;e+=1)for(let t=E;t<=te;t+=1){let n=m(t,e);n<0||!u[n]||(t<O&&(O=t),t>A&&(A=t),e<k&&(k=e),e>j&&(j=e))}if(A<0)return{ok:!1,reason:`no glyph pixels in the box`};let re=(e,t)=>e>=O&&e<=A+1&&t>=k&&t<=j+1,M=wn(x.filter(e=>re(e.x,e.y)).map(e=>e.r))||2,ie=[];for(let e of p.s){let t=e.c;if(!Array.isArray(t)||t.length<8||!t.every(e=>Number.isFinite(e)))return{ok:!1,reason:`bad stroke data`};ie.push(Hn(Vn(t),1))}let ae=1/0,oe=1/0,se=-1/0,ce=-1/0;for(let e of ie)for(let[t,n]of e)ae=Math.min(ae,t),se=Math.max(se,t),oe=Math.min(oe,n),ce=Math.max(ce,n);let le=O+M,ue=A+1-M,de=k+M,fe=j+1-M,pe=(ue-le)/Math.max(1e-6,se-ae),me=(fe-de)/Math.max(1e-6,ce-oe);se-ae<.25*(ce-oe)&&(pe=me),ce-oe<.25*(se-ae)&&(me=pe);let he=Math.sqrt(Math.abs(pe*me))||1,ge=e=>e/he,_e=t.strokeFoldWindow,N=Number.isFinite(_e)?Math.max(0,_e):_e===1/0?1/0:0,ve=t.strokeFoldMinBox,ye=e=>{let n=Un(e),r=n[n.length-1];if(!(r>0))return[];let i=t=>{let i=Math.max(0,Math.min(r,t)),a=Gn(n,i),o=Math.min(e.length-1,a+1),s=n[o]>n[a]?(i-n[a])/(n[o]-n[a]):0;return[e[a][0]+(e[o][0]-e[a][0])*s,e[a][1]+(e[o][1]-e[a][1])*s]},a=(e,t)=>{let n=i(e-t-.5),r=i(e-t),a=i(e+t),o=i(e+t+.5),s=r[0]-n[0],c=r[1]-n[1],l=o[0]-a[0],u=o[1]-a[1],d=Math.hypot(s,c)*Math.hypot(l,u);return d>1e-9?Math.acos(Math.max(-1,Math.min(1,(s*l+c*u)/d)))*180/Math.PI:0},o=[];if(Number.isFinite(N)){let e=[];for(let t=N;t<=r-N;t+=.25)e.push([t,a(t,N)]);for(let n=0;n<e.length;n+=1){let[r,i]=e[n];if(!(i>=t.strokeFoldBend))continue;let a=!0;for(let t=0;t<e.length;t+=1)if(!(Math.abs(e[t][0]-r)>N)&&(e[t][1]>i||e[t][1]===i&&t<n)){a=!1;break}a&&(!o.length||r-o[o.length-1].a>2*N)&&o.push({a:r,deg:i})}}let s=t.strokeTurnMax;if(!Number.isNaN(s)&&s!==1/0){let e=Number.isFinite(N)?N:0,t=0,n=null,a=0,c=[];for(let l=0;l+1<=r;l+=1){let r=i(l),u=i(l+1),d=Math.atan2(u[1]-r[1],u[0]-r[0]);if(n!==null&&!o.some(t=>Math.abs(t.a-l)<2*e)){let e=Math.abs(d-n);e>Math.PI&&(e=2*Math.PI-e),t+=e*180/Math.PI}o.some(e=>Math.abs(e.a-l)<1)&&(t=0),n=d,t>s&&l-a>2*e&&(c.push({a:l,deg:t}),t=0,a=l)}o.push(...c),o.sort((e,t)=>e.a-t.a)}let c=[],l=0;for(let e of o)e.a-l>=ve&&r-e.a>=ve&&(c.push({f:e.a/r,deg:e.deg}),l=e.a);return c},P=ie.map((e,t)=>({data:t,pts:Hn(e.map(([e,t])=>[le+(e-ae)*pe,de+(t-oe)*me]),1),cusps:ye(e),cuspPts:[]})),be=Cn(t.strokeFitGlobalIter);for(let e=0;e<be;e+=1){if(n?.icpSums){let e=P.map(e=>e.pts),r=Fn(e),i=yield*n.icpSums(e,null,t.strokeFitGlobalReach*M,NaN,e.map(()=>r)),a=new Float64Array(12);for(let t=0;t<e.length;t+=1)for(let e=0;e<12;e+=1)a[e]+=i[12*t+e];let o=Nn(a,r);if(!o)break;let s=0;for(let e of P)e.pts=e.pts.map(([e,t])=>{let n=o[0]*e+o[1]*t+o[2],r=o[3]*e+o[4]*t+o[5];return s=Math.max(s,Math.hypot(n-e,r-t)),[n,r]});if(s<1e-4)break;continue}let e=[],r=[];for(let n of P)for(let i of n.pts){let n=T(i[0],i[1],t.strokeFitGlobalReach*M);n>=0&&(e.push(i),r.push([x[n].x,x[n].y]))}let i=Kn(e,r);if(!i)break;let a=0;for(let e of P)e.pts=e.pts.map(([e,t])=>{let n=i[0]*e+i[1]*t+i[2],r=i[3]*e+i[4]*t+i[5];return a=Math.max(a,Math.hypot(n-e,r-t)),[n,r]});if(a<1e-4)break}{let e=Math.round(t.strokeFitSearch*M),r=Number.isFinite(e)?Math.min(Math.max(0,e),Math.max(c,l)):e===1/0?Math.max(c,l):0;if(r>0){let e=M,i=Math.max(1,Math.round(M/4)),a=t.strokeFitSearchCost;if(n?.search){let t=Math.floor(2*r/i)+1,o=1+t*t,s=P.map(e=>e.pts.map((t,n)=>{let r=Wn(e.pts,n,3);return[-r[1],r[0]]})),c=yield*n.search(P.map(e=>e.pts),s,r,i,e,M);P.forEach((e,t)=>{let n=e.pts.length,s=t*o,l=[0,0],u=c[s],d=1;for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i,d+=1){let i=Math.hypot(t,e),o=i===0?c[s+d]:c[s+d]-a*n*.5*i/Math.max(1,r);o>u&&(u=o,l=[t,e])}(l[0]||l[1])&&(e.pts=e.pts.map(([e,t])=>[e+l[0],t+l[1]]))})}for(let t of n?.search?[]:P){let n=t.pts.length,o=t.pts.map((e,n)=>{let r=Wn(t.pts,n,3);return[-r[1],r[0]]}),s=(i,s)=>{let c=0;for(let r=0;r<n;r+=2){let n=t.pts[r][0]+i,a=t.pts[r][1]+s;if(!_(n,a))continue;let l=y(n,a)-.5*(y(n+e*o[r][0],a+e*o[r][1])+y(n-e*o[r][0],a-e*o[r][1]));c+=1+Math.max(0,l)/M}let l=Math.hypot(i,s);return l===0?c:c-a*n*.5*l/Math.max(1,r)},c=[0,0],l=s(0,0);for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i){let n=s(t,e);n>l&&(l=n,c=[t,e])}(c[0]||c[1])&&(t.pts=t.pts.map(([e,t])=>[e+c[0],t+c[1]]))}}}let xe=Cn(t.strokeFitStrokeIter);if(n?.icpSums){let e=P.slice();for(let r=0;r<xe&&e.length;r+=1){let r=e.map(e=>e.pts),i=r.map(e=>e.map((t,n)=>Wn(e,n,3))),a=r.map(e=>Fn([e])),o=yield*n.icpSums(r,i,t.strokeFitStrokeReach*M,b,a),s=[];e.forEach((e,t)=>{let n=o.subarray(12*t,12*t+12);if(n[0]<Math.max(5,.3*e.pts.length))return;let r=Pn(n,a[t]);if(!r)return;let i=0;e.pts=e.pts.map(([e,t])=>{let n=r.a*e-r.b*t+r.tx,a=r.b*e+r.a*t+r.ty;return i=Math.max(i,Math.hypot(n-e,a-t)),[n,a]}),i<1e-4||s.push(e)}),e=s}}for(let e of n?.icpSums?[]:P)for(let n=0;n<xe;n+=1){let n=[],r=[],i=e.pts.length;for(let a=0;a<i;a+=1){let i=Wn(e.pts,a,3),o=T(e.pts[a][0],e.pts[a][1],t.strokeFitStrokeReach*M,i);o>=0&&(n.push(e.pts[a]),r.push([x[o].x,x[o].y]))}if(n.length<Math.max(5,.3*i))break;let a=Jn(n,r);if(!a)break;let o=0;if(e.pts=e.pts.map(([e,t])=>{let n=a.a*e-a.b*t+a.tx,r=a.b*e+a.a*t+a.ty;return o=Math.max(o,Math.hypot(n-e,r-t)),[n,r]}),o<1e-4)break}{let e=Cn(t.strokeFitSnapIter),r=t.strokeFitSmooth;for(let i=0;i<e;i+=1){let e=0;if(n?.snap){let i=P.map(e=>e.pts),a=i.map(e=>Number.isFinite(r)?Math.max(1,r*M):r===1/0?Math.max(1,e.length):1),o=yield*n.snap(i,i.map(e=>e.map((t,n)=>Wn(e,n,2))),t.strokeFitSnapReach*M,b,a);if(e=o.moved,P.forEach((e,t)=>{e.pts=Hn(o.rows[t],1)}),e<.001)break}else{for(let n of P){let i=n.pts.length,a=Array(i);for(let e=0;e<i;e+=1){let r=Wn(n.pts,e,2),[i,o]=n.pts[e],s=T(i,o,t.strokeFitSnapReach*M,r);a[e]=s>=0?[x[s].x-i,x[s].y-o]:[0,0]}let o=Number.isFinite(r)?Math.max(1,r*M):r===1/0?Math.max(1,i):1,s=Math.min(i,Math.ceil(3*o)),c=[];for(let t=0;t<i;t+=1){let r=0,l=0,u=0;for(let e=Math.max(0,t-s);e<=Math.min(i-1,t+s);e+=1){let n=Math.exp(-((t-e)**2)/(2*o*o));r+=n*a[e][0],l+=n*a[e][1],u+=n}let d=u>0?r/u:0,f=u>0?l/u:0;e=Math.max(e,Math.hypot(d,f)),c.push([n.pts[t][0]+d,n.pts[t][1]+f])}n.pts=Hn(c,1)}if(e<.001)break}}}for(let e of P){let t=Un(e.pts),n=t[t.length-1];e.cuspPts=e.cusps.map(r=>{let i=Gn(t,r.f*n);return{x:e.pts[i][0],y:e.pts[i][1],deg:r.deg}})}let Se=P.map(()=>[0,0]);{let e=t.strokeFitJoinBand,n=c+l;for(let r of P)for(let i of[0,1]){let a=i===0?r.pts.slice().reverse():r.pts.slice();for(;a.length>2&&!_(a[a.length-1][0],a[a.length-1][1]);)a.pop();let o=Wn(a,a.length-1,3),s=P.filter(e=>e!==r),c=0;if(_(a[a.length-1][0],a[a.length-1][1])&&(o[0]!==0||o[1]!==0))for(let r=0;r<n;r+=1){let[n,r]=a[a.length-1],i=n+o[0],l=r+o[1];if(!_(i,l)||y(i,l)<t.strokeFitTip*M)break;let u=e*Math.max(y(i,l),1),d=!1;if(u>0)for(let e of s){for(let t=0;t<e.pts.length;t+=2){let n=e.pts[t];if((n[0]-i)**2+(n[1]-l)**2<u*u){d=!0;break}}if(d)break}if(d)break;a.push([i,l]),c+=1}Se[r.data][i]=En(ge(c),2),r.pts=i===0?a.reverse():a}}let Ce=[];for(let e of P){let t=e.pts.map(e=>_(e[0],e[1])),n=[],r=-1;for(let e=0;e<=t.length;e+=1)e<t.length&&t[e]?r<0&&(r=e):r>=0&&(n.push([r,e]),r=-1);if(!n.length)continue;let i=([t,n])=>{let r=0;for(let i=t+1;i<n;i+=1)r+=Math.hypot(e.pts[i][0]-e.pts[i-1][0],e.pts[i][1]-e.pts[i-1][1]);return ge(r)},a=n.filter(e=>e[1]-e[0]>=2&&i(e)>=ve);if(!a.length){let e=0;for(let t=1;t<n.length;t+=1)n[t][1]-n[t][0]>n[e][1]-n[e][0]&&(e=t);a=[n[e]]}let o=e.cuspPts.map(t=>{let n=-1,r=1/0;return e.pts.forEach((e,i)=>{let a=(e[0]-t.x)**2+(e[1]-t.y)**2;a<r&&(r=a,n=i)}),n});a.forEach(([t,n],r)=>{Ce.push({data:e.data,run:r,pts:e.pts.slice(t,n),cuspPts:e.cuspPts.filter((e,r)=>o[r]>t&&o[r]<n-1)})})}if(!Ce.length)return{ok:!1,reason:`no centreline inside the glyph`};let we=n?.quality?yield*n.quality(Ce.map(e=>e.pts),Ce.map(e=>e.pts.map(e=>Math.max(1,y(e[0],e[1])))),M,u,[O,k,A,j]):rt(Ce.map(e=>e.pts)),Te=[],F=[],Ee=[];{let e=new Map;for(let t of Ce){let n=t.pts,r=n.length,i=t.cuspPts.map(e=>{let t=0,r=1/0;return n.forEach((n,i)=>{let a=(n[0]-e.x)**2+(n[1]-e.y)**2;a<r&&(r=a,t=i)}),{i:t,deg:e.deg}}).sort((e,t)=>e.i-t.i),a=[];for(let e of i){let t=a.length?a[a.length-1].i:0;e.i-t>=2&&r-1-e.i>=2&&a.push(e)}let o=0,s=e.get(t.data)??0;for(let e of[...a,{i:r-1,deg:NaN}]){let i=e.i;F.push({data:t.data,run:t.run,sub:s,pts:n.slice(o,i+1)}),i<r-1&&Ee.push({a:F.length-1,b:F.length,x:n[i][0],y:n[i][1],deg:e.deg}),o=i,s+=1}e.set(t.data,s);for(let e of a)Te.push({stroke:t.data,deg:En(Math.abs(e.deg),1)})}}let I=F.map(e=>Un(e.pts)),L=e=>I[e][I[e].length-1],R=t.strokeFitJoinReach,z=.5*R,De=t.strokeFitJoinBand,Oe=(e,t,n)=>t<n||t>L(e)-n,ke=(e,t)=>F[e].data===F[t].data&&F[e].run===F[t].run&&Math.abs(F[e].sub-F[t].sub)===1,Ae=(e,t)=>F[e].data===F[t].data&&F[e].run!==F[t].run,B=[];for(let e of Ee)B.push({kind:`C`,i:e.a,j:e.b,x:e.x,y:e.y,fold:e.deg,ends:[[e.a,1/0],[e.b,0]]});let je=1.5*R*M,Me=[];for(let e=0;e<F.length;e+=1)for(let t=e;t<F.length;t+=1)e!==t&&Ae(e,t)||Me.push([e,t]);let Ne=yield*Ln(n,F.map(e=>e.pts),I,Me,je);for(let t=0;t<Me.length;t+=1){let[n,r]=Me[t];{let i=ke(n,r),a=Ne[t];for(let t of a){if(i){let e=F[Math.min(n,r)].pts,i=e[e.length-1];if(Math.hypot(t.x-i[0],t.y-i[1])<2*M)continue}if(B.some(e=>e.i===n&&e.j===r&&Math.hypot(e.x-t.x,e.y-t.y)<2*M))continue;if(n===r){B.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:Math.min(t.ai,t.aj),over:r,ao:Math.max(t.ai,t.aj),self:!0});continue}let a=Math.max(y(t.x,t.y),1),o=z*a,s=De*a,c=zn(F[n].pts,I[n],t.ai,F[r].pts,I[r],s),l=zn(F[r].pts,I[r],t.aj,F[n].pts,I[n],s),u=Oe(n,t.ai,o)||c!==null,d=Oe(r,t.aj,o)||l!==null;!u&&!d?e.strokeOver===!0?B.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:r,au:t.aj,over:n,ao:t.ai,self:!1}):B.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:t.ai,over:r,ao:t.aj,self:!1}):u&&!d?B.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:n,ae:t.ai,side:c,pass:r,ap:t.aj,extend:!1}):!u&&d?B.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:r,ae:t.aj,side:l,pass:n,ap:t.ai,extend:!1}):B.push({kind:`C`,i:n,j:r,x:t.x,y:t.y,ends:[[n,t.ai],[r,t.aj]],fold:null})}}}{let e=e=>e.side===null?e.ae<L(e.end)/2?0:1:e.side,t=new Map;for(let n of B){if(n.kind!==`T`)continue;let r=e(n),i=`${n.end},${r}`,a=t.get(i);(!a||(r===1?n.ae<a.ae:n.ae>a.ae))&&t.set(i,n)}for(let n=B.length-1;n>=0;--n){let r=B[n];r.kind===`T`&&t.get(`${r.end},${e(r)}`)!==r&&B.splice(n,1)}}for(let e=0;e<F.length;e+=1)for(let t of[0,1]){let n=F[e].pts,r=t===0?n[0]:n[n.length-1],i=Math.max(y(r[0],r[1]),1),a=R*i+2;if(B.some(t=>t.kind===`T`&&t.end===e&&Math.hypot(t.x-r[0],t.y-r[1])<a||t.kind===`C`&&t.ends.some(([t])=>t===e)&&Math.hypot(t.x-r[0],t.y-r[1])<a))continue;let o=null;for(let t=0;t<F.length;t+=1){if(t===e||ke(e,t)||Ae(e,t))continue;let n=Zn(F[t].pts,I[t],r[0],r[1]);n.d<R*i&&(!o||n.d<o.d)&&(o={...n,b:t})}if(!o)continue;let s=!0,c=Math.max(1,Math.ceil(o.d*2));for(let e=0;e<=c;e+=1)if(!_(r[0]+(o.x-r[0])*e/c,r[1]+(o.y-r[1])*e/c)){s=!1;break}if(!s)continue;let l=z*Math.max(y(o.x,o.y),1),u=t===0?0:L(e);Oe(o.b,o.a,l)?B.push({kind:`C`,i:e,j:o.b,x:(r[0]+o.x)/2,y:(r[1]+o.y)/2,ends:[[e,u],[o.b,o.a]],fold:null}):(B.push({kind:`T`,i:e,j:o.b,x:o.x,y:o.y,end:e,ae:u,side:null,pass:o.b,ap:o.a,extend:!0}),F[e].pts=Hn(t===0?[[o.x,o.y],...n]:[...n,[o.x,o.y]],1),I[e]=Un(F[e].pts))}let Pe=(e,t,n,r,i)=>{let a=L(e),o=F[e].pts,s=i===0||i!==1&&t<a/2,c=Zn(o,I[e],n,r).a,l=Gn(I[e],c);if(s){if(l+1>=o.length)return;F[e].pts=[[n,r],...o.slice(l+1)]}else{if(l<1)return;F[e].pts=[...o.slice(0,l+1),[n,r]]}F[e].pts=Hn(F[e].pts,1),I[e]=Un(F[e].pts)};for(let e of B)if(e.kind===`T`&&!e.extend)Pe(e.end,e.ae,e.x,e.y,e.side);else if(e.kind===`C`&&e.fold===null)for(let[t,n]of e.ends)Pe(t,n,e.x,e.y,null);for(let e=B.length-1;e>=0;--e){let t=B[e];(t.kind===`X`?[t.under,t.over]:t.kind===`T`?[t.end,t.pass]:t.ends.map(([e])=>e)).some(e=>F[e].pts.length<2||Zn(F[e].pts,I[e],t.x,t.y).d>2*M)&&B.splice(e,1)}for(let e of B)if(e.kind===`X`){if(e.self){let t=Qn(F[e.under].pts,I[e.under],e.x,e.y,je);t&&(e.au=t[0],e.ao=t[1])}else e.au=Zn(F[e.under].pts,I[e.under],e.x,e.y).a,e.ao=Zn(F[e.over].pts,I[e.over],e.x,e.y).a}else e.kind===`T`&&(e.ap=Zn(F[e.pass].pts,I[e.pass],e.x,e.y).a,e.ae=Zn(F[e.end].pts,I[e.end],e.x,e.y).a<L(e.end)/2?0:L(e.end));let Fe=0;if(n?.dup)Fe=yield*n.dup(F.map(e=>e.pts),F.map(e=>e.data),B.map(e=>[e.x,e.y]),M);else{let e=(e,t)=>B.some(n=>Math.hypot(n.x-e,n.y-t)<2*M),t=(.5*M)**2;for(let n=0;n<F.length;n+=1)for(let r of F[n].pts){if(e(r[0],r[1]))continue;let i=!1;for(let e=0;e<F.length&&!i;e+=1)if(F[e].data!==F[n].data){for(let n of F[e].pts)if((n[0]-r[0])**2+(n[1]-r[1])**2<t){i=!0;break}}i&&(Fe+=1)}}let Ie=F.map(()=>[]);for(let e of B)e.kind===`X`&&Ie[e.under].push({a:e.au});let Le=[],Re=[];F.forEach((e,t)=>{if(Re[t]=[],e.pts.length<1)return;let n=$n(e.pts,I[t],c,l),r=new Set;for(let e of Ie[t]){let t=-1,i=1/0;n.forEach((n,a)=>{let o=Math.abs(n.a-e.a);o<i&&(i=o,t=a),o<.75&&r.add(a)}),t>=0&&r.add(t)}let i=[],a=[];n.forEach((e,t)=>{let n=r.has(t),o=e.p>=0?h(e.p):-1,s=o>=0&&g(o);n||!s?(a.length&&i.push({pts:a,endCut:n?`cross`:`out`}),a=[]):a.push(e)}),a.length&&i.push({pts:a,endCut:`end`});let o=[],s=[],u=()=>{if(!s.length)return;let e=s[0];for(let t of s)t.length>e.length&&(e=t);o.push(e),s=[]};for(let e of i)s.push(e.pts),e.endCut!==`out`&&u();u();for(let n of o){let r=tr(er(n));if(r.length<2)continue;let i=Le.length;Le.push({data:e.data,pix:r}),Re[t].push({idx:i,a0:r[0].a,a1:r[r.length-1].a})}});let ze=(e,t)=>{let n=Re[e];if(!n||!n.length)return-1;if(t===1/0)return n[n.length-1].idx;let r=n[0],i=1/0;for(let e of n){let n=t<e.a0?e.a0-t:t>e.a1?t-e.a1:0;n<i&&(i=n,r=e)}return r.idx},Be=(e,t)=>{let n=(Re[e]||[]).filter(e=>e.a1<=t+1e-6);return n.length?n[n.length-1].idx:-1},Ve=(e,t)=>{let n=(Re[e]||[]).filter(e=>e.a0>=t-1e-6);return n.length?n[0].idx:-1},He=(e,t,n)=>{let r=Le[e].pix,i=r.length;return(r[0].x+.5-t)**2+(r[0].y+.5-n)**2<(r[i-1].x+.5-t)**2+(r[i-1].y+.5-n)**2?0:1},Ue=new Set,We=[],Ge=Le.map(()=>[`tip`,`tip`]),Ke=new Map,qe=[...B.filter(e=>e.kind===`C`&&e.fold!==null),...B.filter(e=>e.kind===`X`),...B.filter(e=>e.kind===`T`||e.kind===`C`&&e.fold===null)],Je=e=>{let t=e.map(([e,t])=>e*2+t);if(new Set(t).size!==t.length||t.some(e=>Ue.has(e)))return!1;for(let e of t)Ue.add(e);return!0};for(let e of qe)if(e.kind===`X`){let t=ze(e.over,e.ao),n=Be(e.under,e.au),r=Ve(e.under,e.au);if(t<0||n<0||r<0||n===r)continue;let i=[[n,He(n,e.x,e.y)],[r,He(r,e.x,e.y)]];if(!Je(i))continue;for(let[e,t]of i)Ge[e][t]=`cross`;We.push({x:e.x-.5,y:e.y-.5,kind:`X`,over:[t],ending:[n,r],under:i,underSelf:n===t||r===t||e.self,underMany:!1});let a=[F[e.under].data,F[e.over].data].sort((e,t)=>e-t).join(`,`);Ke.set(a,(Ke.get(a)??0)+1)}else if(e.kind===`T`){let t=ze(e.pass,e.ap),n=ze(e.end,e.ae);if(t<0||n<0||t===n)continue;let r=He(n,e.x,e.y);if(!Je([[n,r]]))continue;Ge[n][r]=`joint`,We.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[t],ending:[n],under:[],underSelf:!1,underMany:!1})}else{let t=e.ends.map(([e,t])=>ze(e,t)).filter(e=>e>=0);if(t.length<2||t[0]===t[1])continue;let n=[[t[0],He(t[0],e.x,e.y)],[t[1],He(t[1],e.x,e.y)]];if(!Je(n))continue;for(let[e,t]of n)Ge[e][t]=`joint`;We.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[],ending:[t[0],t[1]],under:[],underSelf:!1,underMany:!1})}let Ye={strokes:Le.map((e,t)=>{let n=e.pix.length,r=new Int32Array(n),i=new Int32Array(n),a=new Float32Array(n);return e.pix.forEach((e,t)=>{r[t]=e.x,i[t]=e.y,a[t]=d[h(e.p)]}),{x:r,y:i,r:a,ends:[Ge[t][0],Ge[t][1]]}}),junctions:We},Xe=Bn(e,c,l,Ye,o,s);if(Xe)return{ok:!1,reason:Xe};let Ze=ge(M),Qe=yield*Rn(n,ie,z*Ze,De*Ze,1.5*R*Ze,2*Ze),$e=0,et=0;for(let e of new Set([...Ke.keys(),...Qe.keys()])){let t=(Ke.get(e)??0)-(Qe.get(e)??0);t>0?$e+=t:et-=t}let tt=Number.isNaN(t.strokeFitCrossTol)?yn.strokeFitCrossTol:t.strokeFitCrossTol;if($e>=tt)return{ok:!1,reason:`X pairs differ from the data: +${$e} / -${et} (strokeFitCrossTol ${tt})`};let nt={offMed:we.offMed,offP90:we.offP90,cover:we.cover,skelUnexplained:we.skelUnexplained,dup:En(Fe/M,2),crossDiffPlus:$e,crossDiffMinus:et,folds:Te,tipExtend:Se};return{ok:!0,graph:o===0&&s===0?Ye:{strokes:Ye.strokes.map(e=>({x:Int32Array.from(e.x,e=>e-o),y:Int32Array.from(e.y,e=>e-s),r:e.r,ends:e.ends})),junctions:Ye.junctions.map(e=>({...e,x:e.x-o,y:e.y-s}))},quality:nt};function rt(e){let t=[];for(let n of e)for(let e of n){let n=T(e[0],e[1],6*M);t.push(n>=0?Math.hypot(x[n].x-e[0],x[n].y-e[1])/M:6)}let n=[];for(let t of e)for(let e of t)n.push([e[0],e[1],Math.max(1,y(e[0],e[1]))]);let r=new Map;n.forEach((e,t)=>{let n=Math.floor(e[1]/8)*S+Math.floor(e[0]/8),i=r.get(n);i||r.set(n,i=[]),i.push(t)});let i=1;for(let e of n)e[2]>i&&(i=e[2]);let a=(e,t,i,a)=>{let o=Math.ceil(a/8),s=Math.floor(e/8),c=Math.floor(t/8);for(let a=c-o;a<=c+o;a+=1)for(let c=s-o;c<=s+o;c+=1){if(c<-1||c>S)continue;let o=r.get(a*S+c);if(o)for(let r of o){let a=n[r],o=i(a);if((a[0]-e)**2+(a[1]-t)**2<=o*o)return!0}}return!1},o=0,s=0;for(let e=k;e<=j;e+=1)for(let t=O;t<=A;t+=1){let n=m(t,e);n<0||!u[n]||(o+=1,a(t+.5,e+.5,e=>e[2]*Sn+1,i*Sn+1)&&(s+=1))}let c=0,l=0;for(let e of x)re(e.x,e.y)&&(c+=1,a(e.x,e.y,()=>M,M)||(l+=1));return On(t,s,o,l,c)}}function*Ln(e,t,n,r,i){if(e?.intersect){let a=yield*e.intersect(t,n,r,i);if(!Array.isArray(a)||a.length!==r.length)throw Error(`intersect の返りの長さ ${Array.isArray(a)?a.length:typeof a} ≠ 対の数 ${r.length}`);return a}return r.map(([e,r])=>Yn(t[e],n[e],t[r],n[r],e===r,i))}function*Rn(e,t,n,r,i,a){let o=new Map,s=t.map(e=>Un(e)),c=[];for(let e=0;e<t.length;e+=1)for(let n=e;n<t.length;n+=1)c.push([e,n]);let l=yield*Ln(e,t,s,c,i),u=0;for(let e=0;e<t.length;e+=1)for(let i=e;i<t.length;i+=1){let c=l[u];u+=1;let d=[];for(let l of c){if(d.some(e=>Math.hypot(e.x-l.x,e.y-l.y)<a))continue;d.push(l);let c;if(e===i)c=!0;else{let a=s[e][s[e].length-1],o=s[i][s[i].length-1],u=l.ai<n||l.ai>a-n||zn(t[e],s[e],l.ai,t[i],s[i],r)!==null,d=l.aj<n||l.aj>o-n||zn(t[i],s[i],l.aj,t[e],s[e],r)!==null;c=!u&&!d}if(!c)continue;let u=`${e},${i}`;o.set(u,(o.get(u)??0)+1)}}return o}function zn(e,t,n,r,i,a){if(!(a>0))return null;let o=t=>Zn(r,i,e[t][0],e[t][1]).d<=a,s=!0,c=!0;for(let r=0;r<e.length&&(t[r]<n?s&&!o(r)&&(s=!1):c&&!o(r)&&(c=!1),s||c);r+=1);return c?1:s?0:null}function Bn(e,t,n,r,i=0,a=0){let{mask:o,r:s}=e,c=Math.max(0,Math.floor(e.width)||0),l=Math.max(0,Math.floor(e.height)||0),u=(e,t)=>{let n=e-i,r=t-a;return n>=0&&r>=0&&n<c&&r<l?r*c+n:-1},d=r.strokes.length;if(d===0)return`no strokes`;let f=0,p=0;for(let e=0;e<d;e+=1){let i=r.strokes[e],a=i.x.length;if(a<2)return`stroke ${e}: ${a} points`;let c=new Set,l=new Set;for(let r=0;r<a;r+=1){let a=i.x[r],d=i.y[r];if(a<0||d<0||a>=t||d>=n)return`stroke ${e}: point outside the raster`;let f=d*t+a,p=u(a,d);if(p<0||!(s[p]>0)||o[p]===0)return`stroke ${e}: point outside the glyph`;if(c.has(f))return`stroke ${e}: pixel visited twice`;if(c.add(f),r>0){let t=a-i.x[r-1],n=d-i.y[r-1];if(Math.max(Math.abs(t),Math.abs(n))!==1)return`stroke ${e}: not 8-connected`;if(Math.abs(t)===1&&Math.abs(n)===1){let o=Math.min(a,i.x[r-1]),s=Math.min(d,i.y[r-1]),c=t===n?0:1;if(l.add(`${o},${s},${c}`),l.has(`${o},${s},${1-c}`))return`stroke ${e}: diagonal steps cross`}}}for(let e of i.ends)e===`cross`&&(f+=1),e===`joint`&&(p+=1)}let m=0,h=0;for(let e=0;e<r.junctions.length;e+=1){let i=r.junctions[e];if(!Number.isFinite(i.x)||!Number.isFinite(i.y)||i.x<0||i.y<0||i.x>t-1||i.y>n-1)return`junction ${e}: outside`;for(let t of[...i.over,...i.ending])if(!Number.isInteger(t)||t<0||t>=d)return`junction ${e}: stroke index out of range`;if(i.kind===`X`){if(m+=i.ending.length,i.over.length!==1)return`junction ${e}: X without one over`}else if(h+=i.ending.length,i.over.length>1)return`junction ${e}: T with many over`;let a=0;for(let e=-3;e<=3;e+=1)for(let r=-3;r<=3;r+=1){let o=Math.round(i.y)+e,c=Math.round(i.x)+r;if(c>=0&&o>=0&&c<t&&o<n){let e=u(c,o);e>=0&&s[e]>a&&(a=s[e])}}let o=2*a+2;for(let t of i.over){let n=r.strokes[t],a=!1;for(let e=1;e<n.x.length-1&&!a;e+=1)Math.hypot(n.x[e]-i.x,n.y[e]-i.y)<=o&&(a=!0);if(!a)return`junction ${e}: over stroke does not pass`}for(let t of i.ending){let n=r.strokes[t],a=n.x.length;if(Math.hypot(n.x[0]-i.x,n.y[0]-i.y)>o&&Math.hypot(n.x[a-1]-i.x,n.y[a-1]-i.y)>o)return`junction ${e}: ending stroke end is far`}}if(f!==m||p!==h)return`end marks do not match junctions`;let g=c*l,_=new Int32Array(g).fill(-1),v=[],y=0;for(let e=0;e<g;e+=1){if(!o[e]||_[e]>=0)continue;let r=[e];for(_[e]=y;r.length;){let e=r.pop(),s=e%c,l=s+i,d=(e-s)/c+a;for(let e=-1;e<=1;e+=1)for(let i=-1;i<=1;i+=1){let a=l+i,s=d+e;if(a<0||s<0||a>=t||s>=n)continue;let c=u(a,s);c>=0&&o[c]&&_[c]<0&&(_[c]=y,r.push(c))}}v.push(!1),y+=1}for(let e of r.strokes)for(let t=0;t<e.x.length;t+=1)v[_[u(e.x[t],e.y[t])]]=!0;let b=v.filter(e=>!e).length;return b>0?`unseeded glyph components: ${b}`:null}function Vn(e){let t=[[e[0]/10,e[1]/10]];for(let n=2;n+6<=e.length;n+=6){let r=e[n-2]/10,i=e[n-1]/10,a=e[n]/10,o=e[n+1]/10,s=e[n+2]/10,c=e[n+3]/10,l=e[n+4]/10,u=e[n+5]/10;for(let e=1;e<=48;e+=1){let n=e/48,d=1-n;t.push([d*d*d*r+3*d*d*n*a+3*d*n*n*s+n*n*n*l,d*d*d*i+3*d*d*n*o+3*d*n*n*c+n*n*n*u])}}return t}function Hn(e,t){if(e.length<2)return e.map(e=>[e[0],e[1]]);let n=[[e[0][0],e[0][1]]],r=0;for(let i=1;i<e.length;i+=1){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o);if(!(l>0))continue;let u=t-r;for(;u<=l;)n.push([a+(s-a)*u/l,o+(c-o)*u/l]),u+=t;r=l-(u-t)}let i=e[e.length-1],a=n[n.length-1];return Math.hypot(i[0]-a[0],i[1]-a[1])>.25*t&&n.push([i[0],i[1]]),n}function Un(e){let t=new Float64Array(Math.max(1,e.length));for(let n=1;n<e.length;n+=1)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function Wn(e,t,n){let r=e.length;if(r<2)return[0,0];let i=Math.max(0,t-n),a=Math.min(r-1,t+n),o=e[a][0]-e[i][0],s=e[a][1]-e[i][1],c=Math.hypot(o,s);return c>0?[o/c,s/c]:[0,0]}function Gn(e,t){let n=0,r=e.length-1;if(!(t>=e[0]))return 0;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function Kn(e,t){if(e.length<6)return null;let n=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0],i=[0,0,0];for(let a=0;a<e.length;a+=1){let o=[e[a][0],e[a][1],1];for(let e=0;e<3;e+=1){for(let t=0;t<3;t+=1)n[e][t]+=o[e]*o[t];r[e]+=o[e]*t[a][0],i[e]+=o[e]*t[a][1]}}let a=qn(n,r),o=qn(n,i);if(!a||!o)return null;let s=[a[0],a[1],a[2],o[0],o[1],o[2]];return s.every(Number.isFinite)?s:null}function qn(e,t){let n=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<3;e+=1){let t=e;for(let r=e+1;r<3;r+=1)Math.abs(n[r][e])>Math.abs(n[t][e])&&(t=r);if(!(Math.abs(n[t][e])>=1e-9))return null;[n[e],n[t]]=[n[t],n[e]];for(let t=0;t<3;t+=1){if(t===e)continue;let r=n[t][e]/n[e][e];for(let i=e;i<4;i+=1)n[t][i]-=r*n[e][i]}}return[n[0][3]/n[0][0],n[1][3]/n[1][1],n[2][3]/n[2][2]]}function Jn(e,t){let n=e.length;if(n===0)return null;let r=0,i=0,a=0,o=0;for(let s=0;s<n;s+=1)r+=e[s][0],i+=e[s][1],a+=t[s][0],o+=t[s][1];r/=n,i/=n,a/=n,o/=n;let s=0,c=0,l=0;for(let u=0;u<n;u+=1){let n=e[u][0]-r,d=e[u][1]-i,f=t[u][0]-a,p=t[u][1]-o;s+=n*f+d*p,c+=n*p-d*f,l+=n*n+d*d}if(!(l>=1e-9))return null;let u=s/l,d=c/l,f={a:u,b:d,tx:a-(u*r-d*i),ty:o-(d*r+u*i)};return Number.isFinite(f.a+f.b+f.tx+f.ty)?f:null}function Yn(e,t,n,r,i,a){let o=[];for(let s=0;s+1<e.length;s+=1)for(let c=i?s+2:0;c+1<n.length;c+=1){let l=Xn(e,t,n,r,s,c,i,a);l&&o.push(l)}return o}function Xn(e,t,n,r,i,a,o,s){if(o&&!(Math.abs(r[a]-t[i])>=s))return null;let[c,l]=e[i],[u,d]=e[i+1],[f,p]=n[a],[m,h]=n[a+1],g=(u-c)*(h-p)-(d-l)*(m-f);if(Math.abs(g)<1e-12)return null;let _=((f-c)*(h-p)-(p-l)*(m-f))/g,v=((f-c)*(d-l)-(p-l)*(u-c))/g;return _<0||_>=1||v<0||v>=1?null:{x:c+_*(u-c),y:l+_*(d-l),ai:t[i]+_*(t[i+1]-t[i]),aj:r[a]+v*(r[a+1]-r[a])}}function Zn(e,t,n,r){if(e.length===1)return{d:Math.hypot(n-e[0][0],r-e[0][1]),x:e[0][0],y:e[0][1],a:0};let i={d:1/0,x:0,y:0,a:0};for(let a=0;a+1<e.length;a+=1){let[o,s]=e[a],[c,l]=e[a+1],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((n-o)*u+(r-s)*d)/f:0;p=Math.max(0,Math.min(1,p));let m=o+p*u,h=s+p*d,g=Math.hypot(n-m,r-h);g<i.d&&(i={d:g,x:m,y:h,a:t[a]+p*(t[a+1]-t[a])})}return i}function Qn(e,t,n,r,i){let a=Yn(e,t,e,t,!0,i),o=null,s=1/0;for(let e of a){let t=Math.hypot(e.x-n,e.y-r);t<s&&(s=t,o=[Math.min(e.ai,e.aj),Math.max(e.ai,e.aj)])}return o}function $n(e,t,n,r){let i=[],a=(e,t,a)=>{let o=e>=0&&t>=0&&e<n&&t<r?t*n+e:-1,s=i[i.length-1];s&&s.x===e&&s.y===t||i.push({x:e,y:t,p:o,a})},o=Math.floor(e[0][0]),s=Math.floor(e[0][1]);a(o,s,0);for(let n=1;n<e.length;n+=1){let r=Math.floor(e[n][0]),i=Math.floor(e[n][1]),c=t[n-1]+(t[n]-t[n-1])*.5,l=0;for(;(o!==r||s!==i)&&l<65536;)o+=Math.sign(r-o),s+=Math.sign(i-s),a(o,s,c),l+=1}return i}function er(e){let t=[],n=new Map;for(let r of e){let e=n.get(r.p);if(e!==void 0){for(let r=e+1;r<t.length;r+=1)n.delete(t[r].p);t.length=e+1}else n.set(r.p,t.length),t.push(r)}return t}function tr(e){let t=e;for(let n=0;n<e.length+2;n+=1){let e=new Map,n=null;for(let r=0;r+1<t.length;r+=1){let i=t[r+1].x-t[r].x,a=t[r+1].y-t[r].y;if(Math.abs(i)!==1||Math.abs(a)!==1)continue;let o=i===a?0:1,s=`${Math.min(t[r].x,t[r+1].x)},${Math.min(t[r].y,t[r+1].y)}`,c=e.get(`${s},${1-o}`);if(c!==void 0){n=[c,r];break}e.set(`${s},${o}`,r)}if(!n)break;t=t.slice(0,n[0]+1).concat(t.slice(n[1]+1))}return t}var nr=65536,rr=[1,0,0,1,0,0],ir=new Set([`defs`,`clipPath`,`mask`,`marker`,`pattern`,`symbol`,`text`,`style`,`title`]),ar=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;function or(e,t){return[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]]}function sr(e,t,n){return[e[0]*t+e[2]*n+e[4],e[1]*t+e[3]*n+e[5]]}var cr={"":1,px:1,in:96,cm:96/2.54,mm:96/25.4,pt:96/72,pc:16},lr=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*([A-Za-z%]*)$/;function ur(e){let t=e.trim().match(lr);if(!t)return;let n=cr[t[2].toLowerCase()];if(n===void 0)return;let r=Number(t[1])*n;return Number.isFinite(r)?r:void 0}function dr(e){if(!e)return[];let t=[],n=0;for(;n<e.length;){for(;n<e.length&&/[\s,]/.test(e[n]);)n+=1;if(n>=e.length)break;let r=e.slice(n).match(ar);if(!r)break;let i=Number(r[0]);if(!Number.isFinite(i))break;t.push(i),n+=r[0].length}return t}function fr(e){if(!e||!e.trim())return rr;let t=0,n=rr;for(;t<e.length;){for(;t<e.length&&/[\s,]/.test(e[t]);)t+=1;if(t>=e.length)return n;let r=e.slice(t).match(/^[A-Za-z]+/);if(!r)return rr;for(t+=r[0].length;t<e.length&&/\s/.test(e[t]);)t+=1;if(e[t]!==`(`)return rr;let i=e.indexOf(`)`,t+1);if(i<0)return rr;let a=e.slice(t+1,i),o=dr(a);if(a.replace(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g,``).replace(/[\s,]/g,``))return rr;let s=null,c=o[0],l=c*Math.PI/180;switch(r[0]){case`matrix`:o.length===6&&(s=o);break;case`translate`:(o.length===1||o.length===2)&&(s=[1,0,0,1,c,o[1]??0]);break;case`scale`:(o.length===1||o.length===2)&&(s=[c,0,0,o[1]??c,0,0]);break;case`rotate`:if(o.length===1||o.length===3){let e=[Math.cos(l),Math.sin(l),-Math.sin(l),Math.cos(l),0,0];s=o.length===1?e:or([1,0,0,1,o[1],o[2]],or(e,[1,0,0,1,-o[1],-o[2]]))}break;case`skewX`:o.length===1&&(s=[1,0,Math.tan(l),1,0,0]);break;case`skewY`:o.length===1&&(s=[1,Math.tan(l),0,1,0,0])}if(!s||s.some(e=>!Number.isFinite(e)))return rr;n=or(n,s),t=i+1}return n}function pr(e,t){let n=[];for(let r=0;r<e.pts.length;r+=2)n.push(...sr(t,e.pts[r],e.pts[r+1]));return{closed:e.closed,ops:e.ops,pts:n}}var mr=class{s;i=0;constructor(e){this.s=e}sep(){for(;this.i<this.s.length&&/[\s,]/.test(this.s[this.i]);)this.i+=1}command(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)?this.s[this.i++]:null}peekCommand(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)}number(){this.sep();let e=this.s.slice(this.i).match(ar);if(!e)return null;let t=Number(e[0]);return Number.isFinite(t)?(this.i+=e[0].length,t):null}flag(){this.sep();let e=this.s[this.i];return e!==`0`&&e!==`1`?null:(this.i+=1,Number(e))}done(){return this.sep(),this.i>=this.s.length}};function hr(e,t,n,r,i,a,o,s,c){let l=Math.abs(n),u=Math.abs(r);if(!(l>0)||!(u>0)||e===s&&t===c)return[];let d=i*Math.PI/180,f=Math.cos(d),p=Math.sin(d),m=(e-s)/2,h=(t-c)/2,g=f*m+p*h,_=-p*m+f*h,v=g*g/(l*l)+_*_/(u*u);if(v>1){let e=Math.sqrt(v);l*=e,u*=e}let y=Math.max(0,l*l*u*u-l*l*_*_-u*u*g*g),b=l*l*_*_+u*u*g*g,x=b===0?0:(a===o?-1:1)*Math.sqrt(y/b),S=x*(l*_/u),C=x*(-(u*g)/l),w=f*S-p*C+(e+s)/2,T=p*S+f*C+(t+c)/2,ee=(e,t,n,r)=>Math.atan2(e*r-t*n,e*n+t*r),E=(g-S)/l,te=(_-C)/u,D=(-g-S)/l,ne=(-_-C)/u,O=Math.atan2(te,E),k=ee(E,te,D,ne);!o&&k>0&&(k-=2*Math.PI),o&&k<0&&(k+=2*Math.PI);let A=Math.max(1,Math.ceil(Math.abs(k)/(Math.PI/2)));k/=A;let j=e=>[w+l*f*Math.cos(e)-u*p*Math.sin(e),T+l*p*Math.cos(e)+u*f*Math.sin(e)],re=e=>[-l*f*Math.sin(e)-u*p*Math.cos(e),-l*p*Math.sin(e)+u*f*Math.cos(e)],M=[];for(let e=0;e<A;e+=1){let e=O+k,t=j(O),n=j(e),r=re(O),i=re(e),a=4/3*Math.tan(k/4);M.push([t[0]+a*r[0],t[1]+a*r[1],n[0]-a*i[0],n[1]-a*i[1],n[0],n[1]]),O=e}return M[M.length-1][4]=s,M[M.length-1][5]=c,M}function gr(e){if(!e||!e.trim())return[];let t=new mr(e),n=t.command();if(n!==`M`&&n!==`m`)return[];let r=[],i=0,a=0,o=0,s=0,c=null,l=n,u=``,d=[0,0],f=[0,0],p=(e=!1)=>{c&&c.ops.length>0&&(c.closed=e,r.push(c)),c=null},m=()=>c??={closed:!1,ops:``,pts:[i,a]},h=(e,t)=>{let n=m();(e!==i||t!==a)&&(n.ops+=`L`,n.pts.push(e,t)),i=e,a=t},g=(e,t,n,r,o,s)=>{let c=m();(e!==i||t!==a||n!==i||r!==a||o!==i||s!==a)&&(c.ops+=`C`,c.pts.push(e,t,n,r,o,s)),i=o,a=s},_=!0;outer:for(;l;){let e=l.toLowerCase(),n=l===e;if(!`mzlhvcsqta`.includes(e))break;if(e===`z`){if(p(!0),i=o,a=s,u=`z`,t.done())break;let e=t.command();if(e)l=e;else break;continue}let r=!1;for(;;){let m=i,v=a,y=()=>t.number(),b;if(e===`a`)b=[y(),y(),y(),t.flag(),t.flag(),y(),y()];else{let t=e===`h`||e===`v`?1:e===`c`?6:e===`s`||e===`q`?4:2;b=Array.from({length:t},y)}if(b.some(e=>e===null))break outer;let x=b;if(e===`m`){let e=x[0]+(n?i:0),t=x[1]+(n?a:0);r?h(e,t):(_||p(!1),i=e,a=t,o=i,s=a,c=null,_=!1,l=n?`l`:`L`)}else if(e===`l`)h(x[0]+(n?i:0),x[1]+(n?a:0));else if(e===`h`)h(x[0]+(n?i:0),a);else if(e===`v`)h(i,x[0]+(n?a:0));else if(e===`c`){let e=[x[0]+(n?i:0),x[1]+(n?a:0)],t=[x[2]+(n?i:0),x[3]+(n?a:0)],r=[x[4]+(n?i:0),x[5]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`s`){let e=u===`c`||u===`s`?[2*i-d[0],2*a-d[1]]:[i,a],t=[x[0]+(n?i:0),x[1]+(n?a:0)],r=[x[2]+(n?i:0),x[3]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`q`||e===`t`){let t=e===`q`?[x[0]+(n?i:0),x[1]+(n?a:0)]:u===`q`||u===`t`?[2*i-f[0],2*a-f[1]]:[i,a],r=e===`q`?2:0,o=[x[r]+(n?i:0),x[r+1]+(n?a:0)];g(i+2/3*(t[0]-i),a+2/3*(t[1]-a),o[0]+2/3*(t[0]-o[0]),o[1]+2/3*(t[1]-o[1]),o[0],o[1]),f=t}else if(e===`a`){let e=[x[5]+(n?i:0),x[6]+(n?a:0)];if(e[0]!==i||e[1]!==a){if(x[0]===0||x[1]===0)h(e[0],e[1]);else{let t=hr(i,a,x[0],x[1],x[2],x[3],x[4],e[0],e[1]);for(let e of t)g(e[0],e[1],e[2],e[3],e[4],e[5])}}}if(u=e===`m`?`m`:e,i===m&&a===v&&e===`m`&&(u=`m`),r=!0,t.done()){l=``;break}if(t.peekCommand()){l=t.command()??``;break}}}return p(!1),r}function _r(e,t){if(e.length<4)return[];let n=e.slice(0,e.length-e.length%2),r=``,i=n.slice(0,2),a=n[0],o=n[1];for(let e=2;e<n.length;e+=2)(n[e]!==a||n[e+1]!==o)&&(r+=`L`,i.push(n[e],n[e+1])),a=n[e],o=n[e+1];return r?[{closed:t,ops:r,pts:i}]:[]}var vr=class{notes=new Set;length(e,t,n=0){let r=e?.[t];if(r===void 0||r.trim()===``)return n;let i=ur(r);return i===void 0?(this.notes.add(Cr[0]),n):i}};function yr(e,t){let n=e.attrs,r=(e,r=0)=>t.length(n,e,r);switch(e.tag){case`path`:return gr(n.d);case`line`:return _r([r(`x1`),r(`y1`),r(`x2`),r(`y2`)],!1);case`polyline`:return _r(dr(n.points),!1);case`polygon`:return _r(dr(n.points),!0);case`rect`:{let e=r(`x`),t=r(`y`),i=r(`width`),a=r(`height`);if(!(i>0)||!(a>0))return[];let o=n.rx===void 0?r(`ry`):r(`rx`),s=n.ry===void 0?o:r(`ry`);return!(o>0)||!(s>0)?_r([e,t,e+i,t,e+i,t+a,e,t+a],!0):(o=Math.min(o,i/2),s=Math.min(s,a/2),gr(`M${e+o} ${t} H${e+i-o} A${o} ${s} 0 0 1 ${e+i} ${t+s} V${t+a-s} A${o} ${s} 0 0 1 ${e+i-o} ${t+a} H${e+o} A${o} ${s} 0 0 1 ${e} ${t+a-s} V${t+s} A${o} ${s} 0 0 1 ${e+o} ${t} Z`))}case`circle`:{let e=r(`r`);return e>0?gr(`M${r(`cx`)+e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)+e} A${e} ${e} 0 0 1 ${r(`cx`)-e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)-e} A${e} ${e} 0 0 1 ${r(`cx`)+e} ${r(`cy`)} Z`):[]}case`ellipse`:{let e=r(`rx`),t=r(`ry`),n=r(`cx`),i=r(`cy`);return e>0&&t>0?gr(`M${n+e} ${i} A${e} ${t} 0 0 1 ${n} ${i+t} A${e} ${t} 0 0 1 ${n-e} ${i} A${e} ${t} 0 0 1 ${n} ${i-t} A${e} ${t} 0 0 1 ${n+e} ${i} Z`):[]}default:return[]}}function br(e,t,n,r,i){let a=dr(i);if(a.length<4||!(a[2]>0)||!(a[3]>0)||!(n>0)||!(r>0))return[1,0,0,1,e,t];let o=Math.min(n/a[2],r/a[3]);return[o,0,0,o,e+(n-a[2]*o)/2-a[0]*o,t+(r-a[3]*o)/2-a[1]*o]}function xr(e,t){let n=t.length(e.attrs,`x`),r=t.length(e.attrs,`y`),i=dr(e.attrs.viewBox);return i.length<4||!(i[2]>0)||!(i[3]>0)?[1,0,0,1,n,r]:br(n,r,t.length(e.attrs,`width`),t.length(e.attrs,`height`),e.attrs.viewBox)}var Sr=16384,Cr=Object.freeze([`読めない単位の長さ(em・ex・% など)は 0 として読んだ`,`CSS(style 属性)の transform・display は読まない`,`use の展開が多いので ${Sr} 回で打ち切った`,`text(文字の要素)は縫わない`]),wr=/(?:^|;)\s*(?:transform|display)\s*:/i;function Tr(e){let t=new vr;try{let n=new Map,r=e=>{e.attrs?.id&&n.set(e.attrs.id,e);for(let t of e.children??[])r(t)};r(e);let i=[],a=new Set,o=0,s=(r,c,l=!1)=>{if(r&&!a.has(r)){a.add(r);try{r.attrs?.style!==void 0&&wr.test(r.attrs.style)&&t.notes.add(Cr[1]);let a=or(c,fr(r.attrs?.transform));if(r.tag===`use`){let e=r.attrs.href??r.attrs[`xlink:href`];if(e?.startsWith(`#`)){let i=n.get(e.slice(1));if(i){if(o>=Sr){t.notes.add(Cr[2]);return}o+=1;let e=t.length(r.attrs,`x`),n=t.length(r.attrs,`y`),c=i.tag===`symbol`?br(e,n,t.length(r.attrs,`width`),t.length(r.attrs,`height`),i.attrs?.viewBox):[1,0,0,1,e,n];s(i,or(a,c),!0)}}return}if(r.tag===`text`){t.notes.add(Cr[3]);return}if(ir.has(r.tag)&&!(l&&r.tag===`symbol`))return;r!==e&&r.tag===`svg`&&(a=or(a,xr(r,t)));for(let e of yr(r,t))i.push(pr(e,a));for(let e of r.children??[])s(e,a,l)}finally{a.delete(r)}}};s(e,rr);let c=dr(e.attrs?.viewBox),l=0,u=0,d=0,f=0;if(c.length>=4&&c[2]>0&&c[3]>0)[l,u,d,f]=c;else{let n=t.length(e.attrs,`width`),r=t.length(e.attrs,`height`);if(n>0&&r>0)d=n,f=r;else if(i.length>0){let e=1/0,t=1/0,n=-1/0,r=-1/0;for(let a of i)for(let i=0;i<a.pts.length;i+=2)e=Math.min(e,a.pts[i]),t=Math.min(t,a.pts[i+1]),n=Math.max(n,a.pts[i]),r=Math.max(r,a.pts[i+1]);l=e,u=t,d=n-e,f=r-t}}let p=Math.max(d,f),m=p>0&&Number.isFinite(p)?nr/p:1,h=e=>{let t=Math.round(e);return Number.isFinite(t)?Math.max(-(2**53-1),Math.min(2**53-1,t)):t<0?-(2**53-1):2**53-1},g=i.map(e=>({closed:e.closed,ops:e.ops,pts:e.pts.map((e,t)=>h((e-(t%2==0?l:u))*m))}));return{q:{width:p>0?Math.round(d*m):0,height:p>0?Math.round(f*m):0,lines:g},notes:[...t.notes]}}catch{return{q:{width:0,height:0,lines:[]},notes:[...t.notes]}}}function Er(e){return Tr(e).q}function Dr(e){return Tr(e).notes}function Or(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c===0)return Math.hypot(e-n,t-r);let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+l*o),t-(r+l*s))}var kr=65536;function Ar(e,t,n){let r=n===1/0?1/0:Number.isFinite(n)&&n>0?n:.1,i=Number.isFinite(t)?t:0,a=0,o=!1,s=e.lines.reduce((e,t)=>e+1+t.ops.length,0),c=[];for(let t of e.lines){if(a>=65536){o=!0;break}--s;let e=Array.from(t.pts,e=>e*i),n=[],l=(e,t)=>{(n.length<2||n[n.length-2]!==e||n[n.length-1]!==t)&&(n.push(e,t),a+=1)},u=e[0],d=e[1];l(u,d);let f=2;for(let n of t.ops){if(a>=65536){o=!0;break}if(--s,n===`L`){u=e[f],d=e[f+1],f+=2,l(u,d);continue}let t=[u,d,e[f],e[f+1],e[f+2],e[f+3],e[f+4],e[f+5]];if(f+=6,u=t[6],d=t[7],r===1/0){l(u,d);continue}let i=Math.max(1,kr-a-s),c=0,p=[t];for(;p.length>0;){let e=p.pop(),t=Math.max(Or(e[2],e[3],e[0],e[1],e[6],e[7]),Or(e[4],e[5],e[0],e[1],e[6],e[7]))<=r*.75;if(t||c+p.length+2>i){t||(o=!0),c+=1,l(e[6],e[7]);continue}let n=(e[0]+e[2])/2,a=(e[1]+e[3])/2,s=(e[2]+e[4])/2,u=(e[3]+e[5])/2,d=(e[4]+e[6])/2,f=(e[5]+e[7])/2,m=(n+s)/2,h=(a+u)/2,g=(s+d)/2,_=(u+f)/2,v=(m+g)/2,y=(h+_)/2;p.push([v,y,g,_,d,f,e[6],e[7]],[e[0],e[1],n,a,m,h,v,y])}}c.push({points:Float64Array.from(n),closed:t.closed})}return{lines:c,note:o?`SVG の線の点の数が上限 ${kr} を越えたので、先の曲線を細かく分けない`:null}}var jr=1.1868238913561442,Mr=1.2566370614359172,H={text:`1234567890`,font:`bold 200px sans-serif`,printShow:`off`,threadShow:`on`,printColor:`#000000`,printOpacity:.3,printWidth:2,angle:Math.PI/4,stitchLayout:`flat`,lineSource:`text`,lineSvgSize:200,lineFlatten:.1,lineCloseGap:0,lineStitch:8,lineGap:0,lineMinLength:0,linePlace:`corner`,lineCornerAngle:45,lineCornerWindow:4,flowSigma:12,flowCoherence:.05,flowStop:.5,flowTurn:Math.PI/3,flowSplit:.25,strokePrune:3,strokeMerge:1,strokeJoin:75,strokeReach:1.5,strokeOver:`off`,strokeRow:20,strokeSigma:1/0,strokeOverlap:`exclusive`,strokeOverlapBend:40,strokeOverlapBack:1,strokeOverlapPress:1,strokeOverTrim:`on`,strokePhase:`on`,strokePhaseAngle:20,strokeEdgeInset:.5,strokePhaseSpread:.25,strokePhaseStretch:.15,strokeTipFill:`on`,strokeTipGap:.6,strokeTipStop:.25,strokeTCut:`off`,strokeTBack:2.5,strokeCornerMinSep:15,strokeRunLen:2,strokeSource:`outline`,...yn,pitch:8,width:2,shadowRatio:1,lightAzimuth:Mr,elevation:jr,p:.4,k:.07,heightMode:`gap`,heightMax:1/0,stretch:1.042,stretchMode:`ratio`,stretchUnit:36,stretchTiming:`speed`,stretchSpeed:1350,stretchSmoothAccel:.5,stretchSmoothDecay:.15,stretchSmoothSnap:.5,stretchSectionLag:300,stretchGroup:`all`,stretchDuration:700,stretchOrder:`sequence`,stretchLineDuration:30,stitchStyle:`machine`,stretchPull:.9,stretchPullDelay:35,twist:0,gravityAlpha:4.363323129985823,gravityBeta:1.5707963267948966,align:0,wireSmax:.4,wireLref:300,alignScale:60,ply:.55,phiMax:Math.PI/3,phiRef:1,model:`wire`,step:.5,mergeGap:1,minLen:2,threadColor:`#ffffff`,background:`#6fcee2`,shadowStrength:1,lightSize:10*Math.PI/180,shadowPenumbraDownscale:4,shadowCoreDownscale:1,shade:zt,plyPitch:6,plySlope:.5,shininess:1,plyContrast:.15,plyMode:`shade`,plyProfile:`wave`,plyGain:10,plyNotch:.15,section:`round`,bandWidth:6,bandFront:`#ffffff`,bandBack:`#ffffff`,bandThickness:0,material:`standard`,glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1,fuzzAmount:0,fuzzLength:.35,fuzzCurl:.5,fuzzLean:.7,fuzzWidth:.12,fuzzOpacity:.9,fuzzRootDark:0,fuzzTolerance:.25,fuzzShadow:1,fuzzShadowDownscale:4,fuzzShadowTolerance:1,fuzzShadowTaps:8,fuzzFlowReach:1,fuzzHoleWindow:.5,glassHairLayerAbove:25e5,cameraTilt:.5846852994181003,cameraTurn:0,cameraZoom:1,cameraDragTilt:.25*Math.PI/180,cameraDragTurn:-(.4*Math.PI)/180,cameraWheelZoom:.002,cameraPanX:0,cameraPanY:0,cameraFov:45,threadWiden:0,threadMinRadius:Bt,tuckRatio:Vt,threadPoints:33,light:{dir:g(Mr),elevation:jr}},U=(e,t)=>Number.isFinite(e)?e:t,Nr=/^#[0-9a-f]{6}$/i,Pr={glass:e=>{let t=e;return{glassColor:Nr.test(t.glassColor)?t.glassColor:H.glassColor,glassTint:U(t.glassTint,H.glassTint),glassMode:t.glassMode===`scatter`?`scatter`:`absorb`,glassHaze:Number.isFinite(t.glassHaze)?Math.max(0,t.glassHaze):H.glassHaze,glassEdge:U(t.glassEdge,H.glassEdge),glassMirror:U(t.glassMirror,H.glassMirror),glassGloss:U(t.glassGloss,H.glassGloss),glassSharpness:U(t.glassSharpness,H.glassSharpness),glassEta:U(t.glassEta,H.glassEta),glassDispersion:U(t.glassDispersion,H.glassDispersion),glassSecondGloss:U(t.glassSecondGloss,H.glassSecondGloss),glassSecondWidth:U(t.glassSecondWidth,H.glassSecondWidth),glassDispersionMode:t.glassDispersionMode===`shift`?`shift`:t.glassDispersionMode===`plate`?`plate`:`trt`,glassSecondShift:U(t.glassSecondShift,H.glassSecondShift),glassShadowClear:U(t.glassShadowClear,H.glassShadowClear),glassCausticGain:U(t.glassCausticGain,H.glassCausticGain),glassCausticSamples:Number.isFinite(t.glassCausticSamples)?Math.max(1,Math.round(t.glassCausticSamples)):H.glassCausticSamples,glassCausticBend:U(t.glassCausticBend,H.glassCausticBend),glassHairLayerAbove:typeof t.glassHairLayerAbove==`number`&&(Number.isFinite(t.glassHairLayerAbove)||t.glassHairLayerAbove===1/0)?t.glassHairLayerAbove:H.glassHairLayerAbove}}},{width:Fr,...Ir}=S(H);function W(e,t){let n=Math.min(1,Math.max(0,e));return(4*n*(1-n))**t}function Lr(e,t){let{H:n,p:r,n:i}=t;return Array.from({length:i},(t,a)=>{let o=a/(i-1);return{x:e.a.x+(e.b.x-e.a.x)*o,y:e.a.y+(e.b.y-e.a.y)*o,z:a===0||a===i-1?0:n*W(o,r)}})}function Rr(e,t,n){return Math.min(t,n*e)}var zr=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),Br=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),Vr=12,Hr=2e-14;function Ur(e,t,n,r){let i=0,a=0,o=1/n;for(let r=0;r<zr.length;r++){let s=zr[r],c=Br[r]*.5;for(let r=-1;r<=1;r+=2){let l=.5*(1+r*s),u=l**+o,d=.5*u,f=.5*o*u/l,p=4*d*(1-d),m=t*n*p**(n-1)*4*(1-2*d)*f,h=e*f,g=Math.hypot(h,m);i+=c*g,a+=c*(e*f*f/g)}}return r&&(r.quad+=16),[2*i,2*a]}function Wr(e,t,n){if(n===0)return e;let[r,i]=Ur(e,t.H,t.p,t.work),a=t.L0===void 0?r:t.L0,o=a*(1+n),s=Math.max(e+n*a/i,o-2*t.H);for(let n=0;n<Vr;n++){let[n,r]=Ur(s,t.H,t.p,t.work);t.work&&(t.work.newton+=1);let i=n-o;if(Math.abs(i)<=Hr*o)break;let a=s-i/r;s=Number.isFinite(a)&&a>=e?a:(s+e)*.5}return s}function Gr(e,t){let n=e-1;if(n<=1e-15)return Math.sqrt(Math.max(0,6*n));let r;if(e<1.5)r=Math.sqrt(6*n)*(1-3*n/20);else{let t=Math.log(2*e);r=t+Math.log(t)}for(let n=0;n<Vr;n++){let n=Math.sinh(r),i=n/r-e;if(Math.abs(i)<=Hr*e)break;let a=(r*Math.cosh(r)-n)/(r*r),o=r-i/a;r=Number.isFinite(o)&&o>0?o:r*.5,t&&(t.newton+=1)}return r}function Kr(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=e.b.x-e.a.x,i=e.b.y-e.a.y,a=Math.hypot(r,i),o=Wr(a,t,n),s=t.n-1,c=Array(t.n),l=Math.abs(r),u=n===0||l===0?0:Math.sqrt(Math.max(0,o*o-i*i)),d=n===0||l===0?0:Gr(u/l,t.work);if(n===0||l!==0&&!(d>0)){for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let a=n*2<=s?n/s:1-(s-n)/s;c[n]={x:e.a.x+r*a,y:e.a.y+i*a,z:t.H*W(a,t.p)}}return Jr(e,c,t.tau)}if(l===0){let n=(o+i)/(2*o),r=e.a.y+(o+i)*.5;for(let i=0;i<t.n;i++)if(i===0)c[i]={x:e.a.x,y:e.a.y,z:0};else if(i===s)c[i]={x:e.b.x,y:e.b.y,z:0};else{let a=i*2<=s?i/s:1-(s-i)/s,l=a<=n?e.a.y+o*a:r-o*(a-n);c[i]={x:e.a.x,y:l,z:t.H*W(a,t.p)}}return Jr(e,c,t.tau)}let f=Math.asinh(i/u)+d,p=Math.sinh(f),m=2*d*o/l,h=l/(2*d),g=Math.cosh(f);for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let o=n*2<=s?n/s:1-(s-n)/s,l,u,_;if(d>6||Math.abs(i)>.49*a){u=o;let e=p-m*u;l=(f-Math.asinh(e))/(2*d),_=Math.hypot(1,e)}else{l=o;let e=f-2*d*l,t=Math.exp(e),n=1/t,r=(t-n)*.5;_=(t+n)*.5,u=(p-r)/m}c[n]={x:e.a.x+r*l,y:e.a.y+h*(g-_),z:t.H*W(u,t.p)}}return Jr(e,c,t.tau)}function qr(e,t,n,r,i,a,o){if(n===void 0||n>=0||n===0)return;let s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=Math.hypot(s,c);if(!(l>0))return;let u=s/l,d=c/l,f=-d,p=u;p<0&&(f=-f,p=-p);let m=Math.PI/2;for(let n=1;n<t-1;n++){let t=(r(n)-e.a.x)*f+(i(n)-e.a.y)*p;t>0&&(m=Math.min(m,Math.atan2(a(n),t)))}let h=Math.min(-n,m);if(!(h>0))return;let g=Math.sin(h),_=Math.cos(h);for(let n=1;n<t-1;n++){let t=r(n),s=i(n),c=a(n),l=t-e.a.x,m=s-e.a.y,h=l*u+m*d,v=l*f+m*p,y=v*_+c*g,b=c*_-v*g;o(n,e.a.x+h*u+y*f,e.a.y+h*d+y*p,Math.max(0,b))}}function Jr(e,t,n){return qr(e,t.length,n,e=>t[e].x,e=>t[e].y,e=>t[e].z,(e,n,r,i)=>{t[e]={x:n,y:r,z:i}}),t}function Yr(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=e.b.x-e.a.x,o=e.b.y-e.a.y,s=Math.hypot(a,o),c=Wr(s,t,i),l=t.n-1,u=(e,t,i,a)=>{let o=r+e*3;n[o]=t,n[o+1]=i,n[o+2]=a},d=()=>{qr(e,t.n,t.tau,e=>n[r+e*3],e=>n[r+e*3+1],e=>n[r+e*3+2],u)},f=Math.abs(a),p=i===0||f===0?0:Math.sqrt(Math.max(0,c*c-o*o)),m=i===0||f===0?0:Gr(p/f,t.work);if(i===0||f!==0&&!(m>0)){for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l;u(n,e.a.x+a*r,e.a.y+o*r,t.H*W(r,t.p))}d();return}if(f===0){let n=(c+o)/(2*c),r=e.a.y+(c+o)*.5;for(let i=0;i<t.n;i++)if(i===0)u(i,e.a.x,e.a.y,0);else if(i===l)u(i,e.b.x,e.b.y,0);else{let a=i*2<=l?i/l:1-(l-i)/l,o=a<=n?e.a.y+c*a:r-c*(a-n);u(i,e.a.x,o,t.H*W(a,t.p))}d();return}let h=Math.asinh(o/p)+m,g=Math.sinh(h),_=2*m*c/f,v=f/(2*m),y=Math.cosh(h);for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l,i,c,d;if(m>6||Math.abs(o)>.49*s){c=r;let e=g-_*c;i=(h-Math.asinh(e))/(2*m),d=Math.hypot(1,e)}else{i=r;let e=h-2*m*i,t=Math.exp(e),n=1/t,a=(t-n)*.5;d=(t+n)*.5,c=(g-a)/_}u(n,e.a.x+a*i,e.a.y+v*(y-d),t.H*W(c,t.p))}d()}var Xr=64,Zr=256,Qr=4,$r=16,ei=Math.sin(Math.PI/18),ti=new Float64Array(Xr),ni=new Float64Array(Xr);function ri(){let e=Xr/2;for(let t=0;t<e;t++){let e=Math.cos(Math.PI*(t+.75)/64.5),n=0;for(;;){let t=1,r=e;for(let n=2;n<=Xr;n++){let i=((2*n-1)*e*r-(n-1)*t)/n;t=r,r=i}n=Xr*(e*r-t)/(e*e-1);let i=e-r/n;if(i===e||Math.abs(i-e)<=2e-16){e=i;break}e=i}let r=1/((1-e*e)*n*n);ti[t]=(1-e)*.5,ti[63-t]=(1+e)*.5,ni[t]=r,ni[63-t]=r}}ri();function ii(e,t,n){let r=1,i=0,a=1/t;for(let n=0;n<Xr;n++){let o=ti[n],s=.5*o**+a,c=4*s*(1-s),l=4*t*(1-2*s)*c**(t-1),u=.5*a*o**(a-1),d=Math.hypot(1,e*l),f=2*ni[n]*u;r+=f*(d-1),i+=f*(e*l*l/d)}return n&&(n.quad+=Xr),[r,i]}var ai=new Map;function oi(e){let t=ai.get(e);if(t)return t;let n=new Float64Array(Zr),r=new Float64Array(Zr);for(let t=0;t<Zr;t++){let i=t/255;n[t]=Qr*i*i,r[t]=ii(n[t],e)[0]}let i={p:e,r:n,length:r};return ai.set(e,i),i}var si=ti,ci=ni,li=ei;function ui(e){return oi(e).length}function di(e,t){if(t>=e.length[255])return Math.max(e.r[255],t*.5);let n=0,r=255;for(;r-n>1;){let i=n+r>>>1;e.length[i]<t?n=i:r=i}let i=(t-e.length[n])/(e.length[r]-e.length[n]);return e.r[n]+(e.r[r]-e.r[n])*i}function fi(e,t,n,r){let i=e.b.x-e.a.x,a=e.b.y-e.a.y,o=Math.hypot(i,a);if(!(o>0))return t.H;let s=t.H/o,c=(t.L0===void 0?ii(s,r,t.work)[0]:t.L0/o)*(1+n),l=di(oi(r),c),u=t.L0===void 0?1:2;for(let e=0;e<Math.min(u,$r);e++){let[e,n]=ii(l,r,t.work);t.work&&(t.work.newton+=1);let i=l-(e-c)/n;if(!Number.isFinite(i)||i<s)break;l=i}return l*o}function pi(e,t,n){let r=t.eRef>0?Math.min(1,e/t.eRef):1,i=Math.min(1,Math.abs(n)/ei),a=Math.min(w,t.phiMax)*r*i,o=t.tau===void 0?0:t.tau;return o===0?Math.min(w,a):Math.min(w,Math.max(0,a+o))}function mi(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=t.tau===void 0?0:t.tau;if(n===0&&r===0)return Lr(e,{H:t.H,p:t.p,n:t.n});let i=Number.isFinite(t.p)&&t.p>0?t.p:1,a=fi(e,t,n,i),o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s);if(!(c>0))return Lr(e,{H:a,p:i,n:t.n});let l=o/c,u=-(s/c),d=l;d<0&&(u=-u,d=-d);let f=pi(n,t,d),p=Math.sin(f),m=Math.cos(f),h=t.n-1,g=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)g[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)g[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n/h,r=a*W(t,i),c=r*p;g[n]={x:e.a.x+o*t+u*c,y:e.a.y+s*t+d*c,z:r*m}}return g}function hi(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=t.tau===void 0?0:t.tau,o=Number.isFinite(t.p)&&t.p>0?t.p:1,s=i===0&&a===0?t.H:fi(e,t,i,o),c=e.b.x-e.a.x,l=e.b.y-e.a.y,u=Math.hypot(c,l),d=0,f=0,p=0,m=1;if((i>0||a!==0)&&u>0){d=-(l/u),f=c/u,f<0&&(d=-d,f=-f);let e=pi(i,t,f);p=Math.sin(e),m=Math.cos(e)}let h=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i/h,r=s*W(t,o),u=r*p;n[a]=e.a.x+c*t+d*u,n[a+1]=e.a.y+l*t+f*u,n[a+2]=r*m}}}var gi={shape:de,shapeInto:fe},_i=new Map([[`bezier`,gi],[`catenary`,{shape:Kr,shapeInto:Yr}],[`arch`,{shape:mi,shapeInto:hi}],[`wire`,{shape:Dt,shapeInto:Ot,boundInto:Rt,reserve:Ce}]]);function vi(e){return _i.get(e)??gi}var yi={glass:[{slot:`material`,html:`
          <!-- P153(issue #288): 帯のガラスの色(透け・影の色。表裏で同じ)。WebGL の帯のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-color-control">ガラスの色</label>
            <input id="glass-color-control" data-param="glassColor" type="color" />
          </div>
          <div class="control">
            <label for="glass-tint-control">ガラスの色の濃さ</label>
            <input id="glass-tint-control" data-param="glassTint" type="number" step="any" />
          </div>
          <!-- P160(issue #308): 帯のガラスの透け方(吸収 / 散乱)と濁り(散乱でだけ効く。上限なし)。WebGL の帯のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-mode-control">ガラスの透け方</label>
            <select id="glass-mode-control" data-param="glassMode"></select>
          </div>
          <div class="control">
            <label for="glass-haze-control">ガラスの濁り</label>
            <input id="glass-haze-control" data-param="glassHaze" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-edge-control">ガラスの縁の細さ</label>
            <input id="glass-edge-control" data-param="glassEdge" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-mirror-control">ガラスの映り込み</label>
            <input id="glass-mirror-control" data-param="glassMirror" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-gloss-control">ガラスの照りの強さ</label>
            <input id="glass-gloss-control" data-param="glassGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-sharpness-control">ガラスの照りの鋭さ</label>
            <input id="glass-sharpness-control" data-param="glassSharpness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-eta-control">ガラスの屈折率</label>
            <input id="glass-eta-control" data-param="glassEta" type="number" step="any" />
          </div>
          <!-- P120(issue #217): 分光の作り方(trt / shift)。丸のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-dispersion-mode-control">ガラスの分光の作り方</label>
            <select id="glass-dispersion-mode-control" data-param="glassDispersionMode"></select>
          </div>
          <!-- P118(issue #213): ガラスの分光(内の照りの虹)。丸のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-dispersion-control">ガラスの分光</label>
            <input id="glass-dispersion-control" data-param="glassDispersion" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-second-gloss-control">ガラスの内の照りの強さ</label>
            <input id="glass-second-gloss-control" data-param="glassSecondGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-second-width-control">ガラスの内の照りの幅</label>
            <input id="glass-second-width-control" data-param="glassSecondWidth" type="number" step="any" />
          </div>
          <!-- P120(issue #217): shift の形のずれ(rad)。分光の作り方が shift のときだけ効く。 -->
          <div class="control">
            <label for="glass-second-shift-control">ガラスの内の照りのずれ</label>
            <input id="glass-second-shift-control" data-param="glassSecondShift" type="number" step="any" />
          </div>
          <!-- P129(issue #235): ガラスの影の透け t(影の暗い側の κ′ = clamp(κ(1 − t), 0, 1))。丸・帯のガラスで効く。 -->
          <div class="control">
            <label for="glass-shadow-clear-control">ガラスの影の透け</label>
            <input id="glass-shadow-clear-control" data-param="glassShadowClear" type="number" step="any" />
          </div>
          <!-- P130(issue #236): ガラスの影の集光(強さ g・標本数 K・縁の均し c)。丸のガラスでだけ効く。上限なし。 -->
          <div class="control">
            <label for="glass-caustic-gain-control">ガラスの集光の強さ</label>
            <input id="glass-caustic-gain-control" data-param="glassCausticGain" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-caustic-samples-control">ガラスの集光の標本数</label>
            <input id="glass-caustic-samples-control" data-param="glassCausticSamples" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-caustic-bend-control">ガラスの集光の縁の均し</label>
            <input id="glass-caustic-bend-control" data-param="glassCausticBend" type="number" step="any" />
          </div>
`},{slot:`fuzz`,html:`
          <div class="control">
            <!-- P357(issue #688): ガラスの毛の描きの路の境(毛の描き 1 回の量 = 毛 1 本の頂点の数 × 本数)。越えたら層の路、越えなければ 2 回の描き。上限を置かない。Infinity でいつも 2 回の描き。 -->
            <label for="glass-hair-layer-above-control">ガラスの毛の描き方を切り替える量</label>
            <input id="glass-hair-layer-above-control" data-param="glassHairLayerAbove" type="number" step="any" />
          </div>
`}]},bi=[[`bezier`,`ベジェ`],[`catenary`,`懸垂線`],[`arch`,`倒れるアーチ`],[`wire`,`張り`]],xi=[[`する`,`し`],[`切る`,`切り`],[`足す`,`足し`],[`揃える`,`揃え`],[`削る`,`削り`],[`見せる`,`見せ`]];function Si(e){for(let[t,n]of xi)if(e.endsWith(t))return e.slice(0,e.length-t.length)+n;throw Error(`連用形の表に無い終わりの節: ${e}`)}var Ci=(e,t,n,r=[])=>({kind:e,end:t,joint:Si(t),text:``,holds:n,selects:r}),G=(e,t,n=[])=>Ci(`config`,e,t,n),K=(e,t,n=[])=>Ci(`amount`,e,t,n),wi=(e,t)=>({kind:`dim`,end:``,joint:``,text:e,holds:t,selects:[]}),q=e=>Number.isFinite(e)&&e>0;function Ti(e){let t=vi(e.model);return bi.find(([e])=>vi(e)===t)?.[0]??`bezier`}var Ei=e=>e.printShow===`on`?`on`:`off`,Di=e=>e.threadShow===`off`?`off`:`on`,Oi=e=>e.section===`band`,ki=e=>i(e.material)?e.material:`standard`,Ai=(e,t)=>ki(e)===t,ji=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,Mi=e=>e.glassMode===`scatter`?`scatter`:`absorb`,J=e=>e.stitchLayout===`flow`?`flow`:e.stitchLayout===`stroke`?`stroke`:e.stitchLayout===`line`?`line`:`flat`,Ni=e=>e.linePlace===`corner`?`corner`:`even`,Pi=e=>e.lineSource===`svg`?`svg`:`text`,Fi=e=>e.strokeOver===`on`?`on`:`off`,Ii=e=>e.strokeOverlap===`stack`?`stack`:`exclusive`,Li=e=>e.strokeOverTrim===`off`?`off`:`on`,Ri=e=>e.strokePhase===`off`?`off`:`on`,zi=e=>e.strokeTipFill===`off`?`off`:`on`,Bi=e=>e.strokeTCut===`on`?`on`:`off`,Vi=e=>e.strokeSource===`kanjivg`?`kanjivg`:`outline`,Hi=e=>e.heightMode===`free`?`free`:`gap`,Ui=e=>e.stretchOrder!==`together`,Wi=e=>Number.isFinite(e.stretchPull)?e.stretchPull:H.stretchPull,Gi=e=>Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:H.stretchPullDelay,Ki=e=>e.stretchMode!==`absolute`,qi=e=>e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,Ji=e=>qi(e)===`speed`,Yi=e=>qi(e)===`smooth`,Xi=e=>e.stretchGroup===`section`,Y=[wi(`WebGL で描くときだけ効く`,({webgl:e})=>e!==!1)],Zi=G(`断面を帯にする`,({params:e})=>Oi(e),[`section`]),Qi=G(`断面を丸にする`,({params:e})=>!Oi(e),[`section`]),$i=G(`素材をガラス以外にする`,({params:e})=>!Ai(e,`glass`),[`material`]),ea={kind:`config`,end:``,joint:``,text:`標準の素材には照りが無いので効かない(シルク・ゴムは素材の鋭さのつまみが効く)`,holds:()=>!1,selects:[]},ta=K(`伸びを 0 より大きくする`,({params:e})=>q(e.stretch)),na=[G(`形を張りにする`,({params:e})=>Ti(e)===`wire`,[`model`]),ta],ra=K(`たわみの上限を 0 より大きくする`,({params:e})=>q(e.wireSmax)),ia=[...na,ra],aa=[...na,K(`輪の傾きか重力と布の角を 0 より大きくする`,({params:e})=>q(e.twist)||q(e.gravityBeta)),K(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>q(e.twist)||q(e.wireSmax))],oa=[...na,K(`重力と布の角を 90° より小さくする`,({params:e})=>e.gravityBeta<Math.PI/2-1e-9),ra],sa=[...Y,G(`下絵を見せる`,({params:e})=>Ei(e)===`on`,[`printShow`])],ca=[G(`縫い目の敷き方を線に沿う以外にする`,({params:e})=>J(e)!==`line`,[`stitchLayout`])],la=[G(`縫い目の敷き方を線に沿うにする`,({params:e})=>J(e)===`line`,[`stitchLayout`])],ua=[...la,G(`線の出どころを SVG の線にする`,({params:e})=>Pi(e)===`svg`,[`lineSource`])],da=[...sa,...ua,wi(`SVG の線で縫えたときだけ効く。今は字の輪郭で縫っている`,e=>e.lineSourceDrawn!==`text`)],fa=[...la,G(`針の落とし方を角に合わせるにする`,({params:e})=>Ni(e)===`corner`,[`linePlace`])],pa=[G(`縫い目の敷き方を流れにする`,({params:e})=>J(e)===`flow`,[`stitchLayout`])],ma=[G(`縫い目の敷き方を流れか画にする`,({params:e})=>{let t=J(e);return t===`flow`||t===`stroke`},[`stitchLayout`])],X=[G(`縫い目の敷き方を画にする`,({params:e})=>J(e)===`stroke`,[`stitchLayout`])],ha=[...X,G(`交わりの重ねを重ねるにする`,({params:e})=>Ii(e)===`stack`,[`strokeOverlap`])],ga=[...X,G(`交わりの重ねを重ねるにするか交わりの上の画を削る`,({params:e})=>Ii(e)===`stack`||Li(e)===`on`,[`strokeOverlap`,`strokeOverTrim`])],_a=[...X,G(`交わりの重ねを重ねないにする`,({params:e})=>Ii(e)!==`stack`,[`strokeOverlap`]),K(`画の向きのぼかしを Infinity にする`,({params:e})=>e.strokeSigma===1/0)],va=[..._a,G(`画の糸の並びを揃える`,({params:e})=>Ri(e)===`on`,[`strokePhase`])],ya=[...va,G(`先端に糸を足す`,({params:e})=>zi(e)===`on`,[`strokeTipFill`])],ba=[...X,G(`T 字・角で画の受け持ちを切る`,({params:e})=>Bi(e)===`on`,[`strokeTCut`])],Z=[...X,G(`画の出どころを書き順のデータにする`,({params:e})=>Vi(e)===`kanjivg`,[`strokeSource`])],xa=e=>J(e.params)===`stroke`&&Vi(e.params)===`kanjivg`?`書き順のデータの無い字にだけ効く`:null,Sa=[G(`時間の決め方をなめらかにする`,({params:e})=>Yi(e),[`stretchTiming`])],Ca=[Qi,...Y],wa=[...Ca,K(`撚りの濃さを 0 より大きくする`,({params:e})=>q(e.ply))],Ta=[...wa,G(`撚りの表し方を溝の凹凸にする`,({params:e})=>e.plyMode===`normal`,[`plyMode`])],Ea=[...Ta,G(`溝の形を切れ込みにする`,({params:e})=>e.plyProfile===`notch`,[`plyProfile`])],Q=[...Y,G(`素材をガラスにする`,({params:e})=>Ai(e,`glass`),[`material`])],Da=[...Q,G(`ガラスの分光の作り方を照りのずらしにする`,({params:e})=>ji(e)===`shift`,[`glassDispersionMode`])],Oa=[...Q,Zi],ka=[...Oa,G(`ガラスの透け方を散乱にする`,({params:e})=>Mi(e)===`scatter`,[`glassMode`])],Aa=[Zi,G(`素材をガラス以外にする`,e=>!(e.webgl!==!1&&Ai(e.params,`glass`)),[`material`])],ja=[...Q,Qi],Ma=[...Y,Zi],Na=K(`ガラスの影の透けを 1 より小さくする`,({params:e})=>!Ai(e,`glass`)||!(Number.isFinite(e.glassShadowClear)&&e.glassShadowClear>=1),[`material`]),Pa=Y.slice(),Fa=K(`毛羽の量を 0 より大きくする`,({params:e})=>q(e.fuzzAmount)),$=[...Pa,Fa],Ia=[...$,Na],La=K(`影の強さを 0 より大きくする`,({params:e})=>q(e.shadowStrength)),Ra=K(`光源の大きさを 0 より大きくする`,({params:e})=>q(e.lightSize)),za=[Qi,...Y,$i,La],Ba=[...za,Ra],Va=[...Ia,K(`毛の影の強さを 0 より大きくする`,({params:e})=>q(e.fuzzShadow)),La],Ha=[...Va,Ra],Ua=new Set([Pa,$,Ia,Va,Ha]),Wa=new Map,Ga=-1;function Ka(e,t){if(!Ua.has(e))return e;let n=c();Ga!==n&&(Wa.clear(),Ga=n);let r=ki(t);Wa.has(r)||Wa.set(r,f(r)?.ui?.coreGates?.hairWorks);let i=Wa.get(r);if(!i?.length)return e;let a=qa.get(i);a||(a=new Map,qa.set(i,a));let o=a.get(e);return o||(o=[...Y,...i,...e.slice(Y.length)],a.set(e,o)),o}var qa=new WeakMap,Ja=Y,Ya=`伸びの順を順番にする`,Xa=G(Ya,({params:e})=>Ui(e),[`stretchOrder`]),Za=G(`時間の決め方を一定の時間にする`,({params:e})=>qi(e)===`duration`,[`stretchTiming`]),Qa={printShow:Y,printColor:sa,printOpacity:sa,angle:ca,pitch:ca,step:ca,minLen:ca,gravityBeta:ia,twist:[K(`伸びを 0 より大きくする`,({params:e})=>Ti(e)!==`wire`||q(e.stretch),[`model`])],align:aa,gravityAlpha:oa,wireSmax:na,wireLref:ia,alignScale:[...aa,K(`向きの揃いを 0 より大きくする`,({params:e})=>q(e.align))],phiMax:[G(`形をベジェか倒れるアーチにする`,({params:e})=>{let t=Ti(e);return t===`bezier`||t===`arch`},[`model`]),ta],p:[G(`形を懸垂線か倒れるアーチにする`,({params:e})=>{let t=Ti(e);return t===`catenary`||t===`arch`},[`model`])],phiRef:[G(`形を懸垂線以外にする`,({params:e})=>Ti(e)!==`catenary`,[`model`]),ta,K(`倒れの上限を 0 より大きくする`,({params:e})=>Ti(e)===`wire`||q(e.phiMax),[`model`]),K(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>Ti(e)!==`wire`||q(e.twist)||q(e.wireSmax),[`model`])],ply:Ca,lightSize:Y,lightAzimuth:[K(`光の高さを 90° より小さくする`,({params:e})=>e.elevation<Math.PI/2-1e-9)],shadowCoreDownscale:za,shadowPenumbraDownscale:Ba,plyPitch:wa,plySlope:wa,plyContrast:wa,plyMode:wa,plyProfile:Ta,plyGain:Ta,plyNotch:Ea,shininess:[...Y,ea],material:Y,heightMode:ca,heightMax:[G(`縫い目の敷き方を線に沿うにするか高さの決め方を上限で抑えるにする`,({params:e})=>J(e)===`line`||Hi(e)===`free`,[`stitchLayout`,`heightMode`])],flowSigma:pa,flowCoherence:ma,flowStop:ma,flowTurn:ma,flowSplit:ma,strokePrune:X,strokeMerge:X,strokeJoin:X,strokeReach:X,strokeOver:X,strokeRow:X,strokeSigma:X,strokeOverlap:X,strokeOverlapBend:ga,strokeOverlapBack:ga,strokeOverlapPress:ha,strokeOverTrim:X,strokePhase:_a,strokePhaseAngle:va,strokeEdgeInset:va,strokePhaseSpread:va,strokePhaseStretch:va,strokeTipFill:va,strokeTipGap:ya,strokeTipStop:ya,strokeTCut:X,strokeTBack:ba,strokeCornerMinSep:ba,strokeRunLen:X,lineStitch:la,lineGap:la,lineMinLength:la,linePlace:la,lineCornerAngle:fa,lineCornerWindow:fa,lineSource:la,lineSvgSize:ua,lineFlatten:ua,lineCloseGap:ua,printWidth:da,strokeSource:X,strokeFoldBend:Z,strokeTurnMax:Z,strokeFoldWindow:Z,strokeFoldMinBox:Z,strokeFitGlobalIter:Z,strokeFitGlobalReach:Z,strokeFitSearch:Z,strokeFitSearchCost:Z,strokeFitStrokeIter:Z,strokeFitStrokeReach:Z,strokeFitAngle:Z,strokeFitSnapIter:Z,strokeFitSnapReach:Z,strokeFitSmooth:Z,strokeFitTip:Z,strokeFitJoinReach:Z,strokeFitJoinBand:Z,strokeFitCrossTol:Z,mergeGap:[G(`縫い目の敷き方を平行にする`,({params:e})=>J(e)===`flat`,[`stitchLayout`])],shadowRatio:[...ca,G(`高さの決め方を隙間で抑えるにする`,({params:e})=>Hi(e)===`gap`,[`heightMode`])],glassColor:Oa,bandFront:Aa,bandBack:Aa,glassTint:Q,glassMode:Oa,glassHaze:ka,glassEdge:Q,glassMirror:Q,glassGloss:Q,glassSharpness:Q,glassEta:Q,glassDispersion:Q,glassSecondGloss:Q,glassSecondWidth:Q,glassDispersionMode:Q,glassSecondShift:Da,glassShadowClear:Q,glassCausticGain:ja,glassCausticSamples:ja,glassCausticBend:ja,fuzzAmount:Pa,fuzzLength:$,fuzzCurl:$,fuzzLean:$,fuzzWidth:$,fuzzOpacity:$,fuzzRootDark:$,fuzzTolerance:$,fuzzShadow:Ia,fuzzShadowDownscale:Va,fuzzShadowTolerance:Va,fuzzShadowTaps:Ha,fuzzFlowReach:$,fuzzHoleWindow:$,glassHairLayerAbove:[...Q,Fa],bandThickness:Ma,width:[K(`毛羽の量を 0 より大きくする`,({params:e})=>!Oi(e)||q(e.fuzzAmount),[`section`,`material`])],threadColor:[Qi],bandWidth:[Zi],cameraDragTilt:Ja,cameraDragTurn:Ja,cameraWheelZoom:Ja,cameraFov:Y,threadWiden:Y,threadMinRadius:Y,tuckRatio:Y,stretchDuration:[Za,G(`伸びの順を同時にする`,({params:e})=>!Ui(e),[`stretchOrder`])],stretchLineDuration:[Za,Xa],stretchSpeed:[G(`時間の決め方を同じ速さにする`,({params:e})=>qi(e)!==`duration`,[`stretchTiming`]),G(Ya,({params:e})=>!Yi(e)||Ui(e),[`stretchTiming`,`stretchOrder`]),K(`引かれの強さを 0 より大きくする`,({params:e})=>!Yi(e)||Wi(e)>0),K(`引かれの遅れを 0 より大きくする`,({params:e})=>!Yi(e)||Gi(e)>0)],stitchStyle:[...ca,Xa],stretchPull:[Xa],stretchPullDelay:[Xa,K(`引かれの強さを 0 より大きくする`,({params:e})=>Wi(e)>0)],stretchSmoothAccel:Sa,stretchSmoothDecay:Sa,stretchSmoothSnap:Sa,stretchSectionLag:[G(`再生の区切りを区画ごとにする`,({params:e})=>Xi(e),[`stretchGroup`])],stretchUnit:[G(`伸びの測り方を絶対値にする`,({params:e})=>!Ki(e),[`stretchMode`])]};function $a(e,t){let n=lo(e);if(!n)return null;let r=Ka(n,t.params),i=bo(t);return r.find(e=>!e.holds(i))??null}function eo(e){if(e.length===0)return``;let t=e[e.length-1];return[...e.slice(0,-1).map(e=>`${e.joint}、`),`${t.end}と`].join(``)}function to(e,t){let n=lo(e);if(!n)return null;let r=Ka(n,t.params),i=bo(t),a=r.find(e=>!e.holds(i))??null;if(a===null)return null;if(a.kind===`dim`)return a.text;let o=r.filter(e=>e.kind!==`dim`&&!e.holds(i)),s=o.find(e=>e.end===``);return s?s.text:`${eo(o)}効く`}var no=new Set([`shininess`]),ro=[];function io(e,t){let n={params:t,webgl:void 0};return(lo(e)??[]).filter(e=>e.kind!==`dim`&&!e.holds(n))}function ao(e,t,n,r=ro){let i=new Set,a=yo(e);for(let e of mo(r)){let r=io(e,a);r.length!==0&&(r.some(e=>e.kind===`config`)||n.kind===`all`||n.kind===`select`&&lo(e).some(e=>e.selects.includes(n.key))||t.has(e))&&i.add(e)}return i}function oo(e,t,n=ro){let r=new Map,i=yo(e);for(let e of mo(n)){if(!t.has(e)||no.has(e))continue;let n=io(e,i),a=n.map(e=>e.end).join(`\0`),o=r.get(a)??{missing:n,keys:[]};o.keys.push(e),r.set(a,o)}return[...r.values()].map(({missing:e,keys:t})=>({text:`${eo(e)}、${t.length} 個出る`,keys:t}))}var so=(e,t)=>f(ki(t.params))?.ui?.notices?.[e]?.(t)??null,co={shade:e=>so(`shade`,e)??(e.webgl!==!1&&Ai(e.params,`glass`)?`ガラスでは影にだけ効く`:null),lightAzimuth:e=>so(`lightAzimuth`,e),elevation:e=>so(`elevation`,e),material:e=>e.materialNote??null,fuzzAmount:e=>q(e.params.fuzzAmount)?e.hairNote??null:null,glassHairLayerAbove:e=>Ai(e.params,`glass`)&&q(e.params.fuzzAmount)?e.glassHairLayerNote??null:null,stitchLayout:e=>J(e.params)===`flat`?null:e.stitchLayoutNote??null,lineSource:e=>J(e.params)===`line`?e.lineSourceNote??null:null,strokeOverlap:e=>J(e.params)===`stroke`?e.strokeOverlapNote??null:null,strokeSource:e=>J(e.params)===`stroke`&&Vi(e.params)===`kanjivg`?e.strokeSourceNote??null:null,strokePrune:xa,strokeMerge:xa,strokeJoin:xa,strokeRow:xa,glassDispersionMode:e=>e.webgl!==!1&&Ai(e.params,`glass`)&&!Oi(e.params)&&ji(e.params)===`plate`?`平行な板は断面が帯のときだけ効く。断面が丸のときは跳ね返りの屈折で描く`:null,stretchSpeed:e=>Yi(e.params)?`なめらかでは、縫い目の動きの重なりにだけ効く`:null};function lo(e){let t=Qa[e];if(t)return t;let n=a(e);if(n===null)return;let r=f(n);return r?r.ui?.dependencies[e]:fo(n)}var uo=new Map;function fo(t){let n=uo.get(t);if(!n){let r=e.find(e=>e.name===t).label;n=[...Y,G(`素材を${r}にする`,({params:e})=>ki(e)===t,[`material`])],uo.set(t,n)}return n}var po=new WeakMap;function mo(e){let n=c(),r=po.get(e);if(r?.version===n&&r.panelKeys.length===e.length){let t=0;for(;t<e.length&&e[t]===r.panelKeys[t];)t+=1;if(t===e.length)return r.keys}let i=Object.keys(Qa),o=new Map;t.forEach((n,r)=>{let s=f(n),c=s?Object.keys(s.ui?.dependencies??{}):e.filter(e=>a(e)===n),l=[...new Set(c)].filter(e=>!(e in Qa));if(l.length===0)return;let u=i.length;for(let e of t.slice(r+1)){let t=i.findIndex(t=>a(t)===e);if(t>=0){u=t;break}}o.set(u,[...o.get(u)??[],...l])});let s=[];for(let e=0;e<=i.length;e++)s.push(...o.get(e)??[]),e<i.length&&s.push(i[e]);let l=s;return po.set(e,{version:n,panelKeys:[...e],keys:l}),l}var ho=e.map(e=>e.name),go=null;function _o(){let e=c();if(go?.version===e)return go;let t={};for(let[e,n]of Object.entries(H))a(e)!==null&&(t[e]=n);for(let e of p(ho))Object.assign(t,e.ui?.defaults);return go={version:e,values:t,keys:Object.keys(t)},go}var vo=new WeakMap;function yo(e){let t=c(),n=vo.get(e);if(n?.version===t){let t=0;for(;t<n.added.length&&!(n.added[t]in e);)t+=1;if(t===n.added.length)return n.filled}let{values:r,keys:i}=_o(),a=[];for(let t of i)t in e||a.push(t);let o=e;if(a.length>0){let t=Object.create(e);for(let e of a)t[e]=r[e];o=t}return vo.set(e,{version:t,filled:o,added:a}),o}var bo=e=>{let t=yo(e.params);return t===e.params?e:{...e,params:t}},xo=null;function So(e,t){let n=c();xo?.version!==n&&(xo={version:n,materials:p(ho).filter(e=>e.ui?.notices)});let r;for(let n of xo.materials){let i=n.ui?.notices?.[e];if(i&&(r??=a(e)??t)===n.name)return i}return co[e]}function Co(e,t){let n=So(e,ki(t.params));return n?n(bo(t)):null}function wo(e){return So(e,`standard`)?!0:xo.materials.some(t=>t.ui?.notices?.[e]!==void 0)}function To(e){let t=null,n=()=>t??=Object.keys(H).filter(t=>a(t)===e);return{get keys(){return n()},get defaults(){let e=H;return Object.fromEntries(n().map(t=>[t,e[t]]))},normalize:t=>Pr[e]?.(t)??{},style:(t,n)=>y[e]?.(t,n),get panels(){return yi[e]??[]},get dependencies(){let e=Qa;return Object.fromEntries(n().flatMap(t=>e[t]?[[t,e[t]]]:[]))}}}export{On as $,Fi as A,g as At,ci as B,Co as C,Ye as Ct,Wi as D,C as Dt,Gi as E,w as Et,Bi as F,e as Ft,Pr as G,li as H,zi as I,r as It,Ar as J,H as K,Di as L,n as Lt,Ii as M,u as Mt,Ri as N,l as Nt,ki as O,S as Ot,Vi as P,f as Pt,yn as Q,qi as R,i as Rt,ao as S,et as St,Ei as T,ce as Tt,ui as U,si as V,Rr as W,Er as X,Dr as Y,xn as Z,Ui as _,Bt as _t,G as a,vn as at,Ni as b,ge as bt,wi as c,ln as ct,Mi as d,an as dt,Dn as et,wo as f,Ut as ft,Xi as g,zt as gt,Ki as h,Gt as ht,K as i,Xn as it,Li as j,d as jt,J as k,m as kt,ji as l,sn as lt,oo as m,Kt as mt,Qi as n,Yn as nt,To as o,_n as ot,Hi as p,qt as pt,Cr as q,Y as r,jn as rt,to as s,gn as st,bi as t,kn as tt,$a as u,cn as ut,Yi as v,me as vt,lo as w,qe as wt,Pi as x,pe as xt,Ji as y,he as yt,vi as z,a as zt};