var e=[{name:`silk`,label:`シルク`,keys:[`silk`]},{name:`rubber`,label:`ゴム`,keys:[`rubber`]},{name:`glass`,label:`ガラス`,keys:[`glass`]},{name:`irid`,label:`玉虫`,keys:[`irid`]},{name:`neon`,label:`ネオン`,keys:[`neon`,`glow`]},{name:`fiber`,label:`光ファイバー`,keys:[`fiber`]}],t=[`silk`,`rubber`,`irid`,`neon`,`fiber`,`glass`],n=[`irid`],r=t=>e.some(e=>e.name===t);function i(t){for(let n of e)for(let e of n.keys)if(t.length>e.length&&t.startsWith(e)){let r=t.charCodeAt(e.length);if(r>=65&&r<=90)return n.name}return null}var a=new Map,o=0,s=()=>o;function c(e){if(a.has(e.name))throw Error(`material ${e.name} is already registered`);a.set(e.name,e),o+=1}function l(e){if(e===void 0||!r(e))return;let t=a.get(e);if(!t)throw Error(`素材 "${e}" が登録されていない`);return t}function u(e){return a.has(e)}function d(e){return e===void 0||!r(e)?void 0:a.get(e)}function f(e){let t=[];for(let n of e){let e=a.get(n);e&&t.push(e)}return t}function p(e,t,n,r){return r*(e-t)*Math.tan(n)}var m=[{x:1,y:0},{x:Math.SQRT1_2,y:Math.SQRT1_2},{x:0,y:1},{x:-Math.SQRT1_2,y:Math.SQRT1_2},{x:-1,y:0},{x:-Math.SQRT1_2,y:-Math.SQRT1_2},{x:0,y:-1},{x:Math.SQRT1_2,y:-Math.SQRT1_2}];function h(e){let t=Number.isFinite(e)?e:5*Math.PI/4,n=t/(Math.PI/4),r=Math.round(n);return Math.abs(n-r)<1e-9?{...m[(r%8+8)%8]}:{x:Math.cos(t),y:Math.sin(t)}}function g(e){return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function _(e,t,n){let r=g(e),i=g(t);return`#${r.map((e,t)=>Math.round(e+n*(i[t]-e))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}var v={silk:(e,t)=>{let n=e;t.material={name:`silk`,gloss:n.silkGloss,sharpness:n.silkSharpness,shift:n.silkShift,dim:n.silkDim,streak:n.silkStreak}},rubber:(e,t)=>{let n=e;t.material={name:`rubber`,gloss:n.rubberGloss,sharpness:n.rubberSharpness,rim:n.rubberRim}},glass:(e,t)=>{let n=e;t.material={name:`glass`,tint:n.glassTint,edge:n.glassEdge,mirror:n.glassMirror,gloss:n.glassGloss,sharpness:n.glassSharpness,eta:n.glassEta,dispersion:n.glassDispersion,secondGloss:n.glassSecondGloss,secondWidth:n.glassSecondWidth,dispersionMode:n.glassDispersionMode,secondShift:n.glassSecondShift,shadowClear:n.glassShadowClear,causticGain:n.glassCausticGain,causticSamples:n.glassCausticSamples,causticBend:n.glassCausticBend}},neon:(e,t)=>{let n=e;t.material={name:`neon`,intensity:n.neonIntensity,core:n.neonCore,coreMix:n.neonCoreMix,white:n.neonWhite},t.glow={strength:n.glowStrength,radius:n.glowRadius,illum:n.glowIllum,blend:n.glowBlend,scale:n.glowScale}},fiber:(e,t)=>{let n=e;t.material={name:`fiber`,tint:n.fiberTint,rim:n.fiberRim,leak:n.fiberLeak,bendRadius:n.fiberBendRadius,leakWidth:n.fiberLeakWidth,shadowClear:n.fiberShadowClear,exit:n.fiberExit,exitWidth:n.fiberExitWidth}}};function y(e){if(!r(e))return;let t=d(e)?.ui;return t?(e,n)=>t.style(e,n):v[e]}function b(e){let t={},n=y(e.material);return n?n(e,t):r(e.material)&&(t.material={name:e.material}),t}function x(e){let t=e.threadColor.toLowerCase();return{background:e.background,width:e.width,ply:e.ply,shade:e.shade,plyPitch:e.plyPitch,plySlope:e.plySlope,shininess:e.shininess,plyContrast:e.plyContrast,...e.plyMode===`normal`?{plyNormal:{profile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,gain:e.plyGain,notch:e.plyNotch}}:{},light:{dir:h(e.lightAzimuth),elevation:e.elevation,...e.lightSize!==0&&e.lightSize!==void 0?{size:e.lightSize}:{}},...e.section===`band`?{band:{width:e.bandWidth,front:e.bandFront,back:e.bandBack,thickness:e.bandThickness,...e.material===`glass`?{glassColor:e.glassColor}:{},...e.material===`glass`&&e.glassMode===`scatter`?{glassMode:`scatter`,glassHaze:e.glassHaze}:{}}}:{},...b(e),...Number.isFinite(e.fuzzAmount)&&e.fuzzAmount>0?{fuzz:{amount:e.fuzzAmount,length:e.fuzzLength,curl:e.fuzzCurl,lean:e.fuzzLean,width:e.fuzzWidth,opacity:e.fuzzOpacity,rootDark:e.fuzzRootDark,tolerance:e.fuzzTolerance,shadow:e.fuzzShadow,shadowDownscale:e.fuzzShadowDownscale,shadowTolerance:e.fuzzShadowTolerance,shadowTaps:e.fuzzShadowTaps,flowReach:e.fuzzFlowReach,holeWindow:e.fuzzHoleWindow,glassLayerAbove:e.glassHairLayerAbove}}:{},shadow:{strength:e.shadowStrength,penumbraDownscale:e.shadowPenumbraDownscale,coreDownscale:e.shadowCoreDownscale},layers:[{color:t,widthRatio:1,offsetRatio:0},{color:_(t,`#ffffff`,.3),widthRatio:.6,offsetRatio:.12},{color:_(t,`#ffffff`,.8),widthRatio:.22,offsetRatio:.22}]}}var S=Math.PI/2,C=Math.PI/2,ee=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),te=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),ne=12,w=2e-14,T=new Float64Array(2),re=1e8,ie=.001;function E(e,t,n,r,i,a,o,s){let c=6*a*(1-a),l=3*(1-2*a),u=e*c,d=t*c+n*r*l,f=n*i*l,p=Math.hypot(u,d,f);T[0]+=o*p,s&&p>0&&(T[1]+=o*((t*c*r*l+n*l*l)/p))}var D=new Float64Array(16),O=new Float64Array(16);for(let e=0;e<ee.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++)D[2*e+n]=.5*(1+t*ee[e]),O[2*e+n]=te[e]*.5;var k=new Float64Array(16),ae=new Float64Array(16),A=1e-4;function oe(e,t,n,r,i){let a=n*r;if(!(a>0))return!1;let o=.5+t/(2*(a+Math.hypot(a,t))),s=Math.hypot(e*6*o*(1-o),n*i*3*(1-2*o)),c=Math.abs(6*t*(1-2*o)-6*a),l=Math.max(ie,s/(c*r));if(!(l<re))return!1;let u=Math.asinh(-o/l),d=Math.asinh((1-o)/l)-u;for(let e=0;e<ee.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++){let r=u+d*.5*(1+t*ee[e]);k[2*e+n]=o+l*Math.sinh(r),ae[2*e+n]=te[e]*.5*l*d*Math.cosh(r)}return!0}function se(e,t,n,r,i,a,o,s,c){T[0]=0,T[1]=0,c&&(c.quad+=16);for(let c=0;c<16;c++)E(e,t,n,r,i,o[c],s[c],a)}function ce(e,t,n){return se(e.b.x-e.a.x,e.b.y-e.a.y,4*t/3,0,1,!1,D,O,n),T[0]}function le(e,t){return ce(e,t)}function ue(e,t,n,r,i){let a=4*t.H/3;if(n===0&&!(r>0))return a;let o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s),l=(t.L0===void 0?ce(e,t.H,t.work):t.L0)*(1+n),u=Math.max(a,Math.sqrt(Math.max(0,l*l-c*c))),d=oe(o,s,u,r,i),f=!1;for(let e=0;e<ne;e++){se(o,s,u,r,i,!0,d?k:D,d?ae:O,t.work),t.work&&(t.work.newton+=1);let e=T[0]-l;if(!f&&Math.abs(e)<=A*l)f=!0,d=oe(o,s,u,r,i);else if(Math.abs(e)<=w*l)break;let n=u-e/T[1];u=Number.isFinite(n)&&n>=a?n:(u+a)*.5}return u}function de(e,t){let n=e===0?0:Math.min(C,t.phiMax)*Math.min(1,e/t.eRef);return t.tau===void 0||t.tau===0?Math.min(C,n):Math.min(C,Math.max(0,n+t.tau))}function fe(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=de(n,t),i=Math.sin(r),a=Math.cos(r),o=ue(e,t,n,i,a),s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=o*i,u=o*a,d=t.n-1,f=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)f[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)f[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n*2<=d?n/d:1-(d-n)/d,r=t*t,i=3*r-2*r*t,a=3*t*(1-t);f[n]={x:e.a.x+s*i,y:e.a.y+c*i+l*a,z:u*a}}return f}function pe(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=de(i,t),o=Math.sin(a),s=Math.cos(a),c=ue(e,t,i,o,s),l=e.b.x-e.a.x,u=e.b.y-e.a.y,d=c*o,f=c*s,p=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i*2<=p?i/p:1-(p-i)/p,r=t*t,o=3*r-2*r*t,s=3*t*(1-t);n[a]=e.a.x+l*o,n[a+1]=e.a.y+u*o+d*s,n[a+2]=f*s}}}var me=.45,he=.0025,ge=.3,_e=.1,ve=1e-12,ye={alpha:Math.PI/2,beta:0},be=12,xe=2e-13,Se=1e-10,j=16384,Ce=1024,we=j;function Te(e){let t=Number.isFinite(e)&&e>0?Math.max(j,2*Math.ceil(e)):j;t!==we&&(we=t,M(yt,t),M(jt,t))}function M(e,t){for(;e.size>=t;){let t=e.keys().next().value;if(t===void 0)return;e.delete(t)}}var Ee={light:{dir:{x:0,y:0},elevation:Math.PI/2},width:0},De=[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],N=[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096],P=De.length*2,F=new Float64Array(P),I=new Float64Array(P),L=new Float64Array(P),R=new Float64Array(P);for(let e=0,t=0;e<De.length;e++)for(let n of[-1,1]){let r=.5*(1+n*De[e]);F[t]=N[e]*.5,I[t]=6*r*(1-r),L[t]=3*(1-2*r),R[t]=32*r*(1-r)*(1-2*r),t+=1}var Oe=new Float64Array(33),ke=new Float64Array(33),Ae=new Float64Array(33);for(let e=0;e<=32;e++){let t=e/32,n=t*t;Oe[e]=3*n-2*n*t,ke[e]=3*t*(1-t),Ae[e]=16*n*(1-t)*(1-t)}var je=new Int32Array(33);for(let e=0;e<=32;e++){let t=32-e;je[e]=t<e&&Object.is(ke[t],ke[e])&&Object.is(Ae[t],Ae[e])?t:e}var z=new Float64Array(33),Me=new Float64Array(33),Ne=new Float64Array(33),Pe=new Float64Array(33),Fe=new Float64Array(P),Ie=new Float64Array(P),Le=new Float64Array(P),Re=new Float64Array(P),ze=new Float64Array(P),Be=new Float64Array(P),Ve=new Float64Array(P),He=new Float64Array(P),B=0,Ue=0,We=0,Ge=0;function Ke(){return{clamps:B,unconverged:Ue,bounds:We,solutions:Ge}}function qe(e){return e.a.x<e.b.x||e.a.x===e.b.x&&e.a.y<=e.b.y?e:{a:e.b,b:e.a}}function Je(e){return e.a.x>e.b.x||e.a.x===e.b.x&&e.a.y>e.b.y}function Ye(e){let{a:t,b:n}=qe(e);return Math.sin(t.x*12.9898+t.y*78.233+n.x*37.719+n.y*19.913)}function Xe(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return 2*(n-Math.floor(n))-1}var Ze=e=>e*e*e*(e*(e*6-15)+10);function Qe(e,t){let n=Math.floor(e),r=Math.floor(t),i=Ze(e-n),a=Ze(t-r),o=Xe(n,r),s=Xe(n+1,r),c=Xe(n,r+1),l=Xe(n+1,r+1),u=o+(s-o)*i;return u+(c+(l-c)*i-u)*a}function $e(e,t){let n=Ye(e),r=t.align;if(r===void 0||!(r>0))return n;let i=Math.min(1,r),a=t.alignScale??60,o=(e.a.x+e.b.x)/2,s=(e.a.y+e.b.y)/2,c=Qe(o/a,s/a),l=1-i;return l*l*n+2*i*l*c+i*i}var et=e=>Number.isFinite(e)&&e>0?e:0,tt=e=>e.eMax!==void 0&&Number.isFinite(e.eMax)&&e.eMax>2?e.eMax:2;function nt(e,t){let n=et(t.e);return n===0||t.twist===void 0||t.twist===0?0:Math.min(1,n/t.eRef)*t.twist*$e(e,t)}var rt=e=>({...e,H:Math.abs(e.H),phiMax:0,tau:void 0,gravity:void 0});function it(e,t,n,r){pe(e,rt(t),n,r);let i=nt(e,t);if(i===0)return;let a=qe(e),o=a.b.x-a.a.x,s=a.b.y-a.a.y,c=Math.hypot(o,s),l=c===0?0:-s/c,u=c===0?0:o/c,d=Math.sin(i),f=Math.cos(i);for(let e=1;e<t.n-1;e++){let t=r+e*3,i=n[t+2];n[t]+=i*d*l,n[t+1]+=i*d*u,n[t+2]=i*f}}function at(e){let t=qe(e),n=t.b.x-t.a.x,r=t.b.y-t.a.y,i=Math.hypot(n,r);return{a:{x:t.a.x,y:t.a.y},dx:n,dy:r,D:i,cx:i===0?0:n/i,cy:i===0?0:r/i,nx:i===0?0:-r/i,ny:i===0?0:n/i}}function ot(e,t,n,r,i,a){return ct(e,t,Math.sin(t),Math.cos(t),n,Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i),a)}var st=new Float64Array(8);function ct(e,t,n,r,i,a,o,s,c,l){let u=st;return lt(u,0,e,t,n,r,i,a,o,s,c,l),{ux:u[1],uy:u[2],uz:u[3],gx:u[4],gy:u[5],gz:u[6],c:u[7]}}function lt(e,t,n,r,i,a,o,s,c,l,u,d){let f=i*n.nx,p=i*n.ny,m=a,h=a*n.nx,g=a*n.ny,_=-i,v=s*n.cx+c*n.cy,y=s*h+c*g,b=l*(v*n.cx+y*h)+u*d*h,x=l*(v*n.cy+y*g)+u*d*g,S=l*y*_+u*d*_,C=Math.hypot(b,x,S);if(C>1&&(b/=C,x/=C,S/=C),r!==0&&S<0)S=0;else if(r!==0&&S>0){let e=1-Math.abs(r)/ge;if(e>0){let t=(1-e)*(b*h+x*g+S*_);b-=t*h,x-=t*g,S-=t*_}else{let e=b*n.nx+x*n.ny;b-=e*n.nx,x-=e*n.ny,S=0}}let ee=r===0?o:Math.min(o,.75*a/Math.abs(i));e[t+1]=f,e[t+2]=p,e[t+3]=m,e[t+4]=b,e[t+5]=x,e[t+6]=S,e[t+7]=ee}function ut(e,t){for(let n=0;n<P;n++){let r=t.ux*L[n]+t.c*t.gx*R[n],i=t.uy*L[n]+t.c*t.gy*R[n],a=t.uz*L[n]+t.c*t.gz*R[n],o=e.dx*I[n],s=e.dy*I[n];Re[n]=o,ze[n]=s,Be[n]=r,Ve[n]=i,He[n]=a,Fe[n]=o*o+s*s,Ie[n]=o*r+s*i,Le[n]=r*r+i*i+a*a}}function dt(e,t,n=!1){let r=0,i=0;for(let t=0;t<P;t++){let a=Re[t]+e*Be[t],o=ze[t]+e*Ve[t],s=e*He[t],c=n?Math.sqrt(Fe[t]+2*e*Ie[t]+e*e*Le[t]):Math.hypot(a,o,s);r+=F[t]*c,i+=F[t]*(n?Ie[t]+e*Le[t]:a*Be[t]+o*Ve[t]+s*He[t])/c}return t&&(t.quad+=16),[r,i]}function ft(e,t,n){return 4/3*fe(e,{...rt(t),e:n,n:3})[1].z}var pt=new Float64Array(P),mt=new Float64Array(P),ht=new Float64Array(P);function gt(e){for(let t=0;t<P;t++){let n=e.dx*I[t],r=e.dy*I[t];pt[t]=n,mt[t]=r,ht[t]=n*n+r*r}}function _t(e,t,n,r){let i=n[r+1],a=n[r+2],o=n[r+3],s=n[r+7],c=s*n[r+4],l=s*n[r+5],u=s*n[r+6],d=2*t,f=t*t,p=0,m=0;for(let e=0;e<P;e++){let n=i*L[e]+c*R[e],r=a*L[e]+l*R[e],s=o*L[e]+u*R[e],h=pt[e],g=mt[e],_=ht[e],v=h*n+g*r,y=n*n+r*r+s*s,b=Math.sqrt(_+d*v+f*y);p+=F[e]*b,m+=F[e]*(v+t*y)/b}let h=t-(p-e)/m;return!Number.isFinite(h)||h<0||h>=t?t:Math.min(t,h+1e-10*Math.max(1,t))}function vt(e,t,n,r,i,a=n,o=!1){ut(e,r);let s=a>0&&a<n,c=s?a:n,l=o?2:1;for(let e=0;e<l;e++){let r=o&&e===0,l=0,u=n;c=e===0&&s?a:n;for(let e=0;e<be;e++){let[e,n]=dt(c,i,r);i&&(i.newton+=1);let a=e-t;if(Math.abs(a)<=(r?Se:xe)*t)return c;a>0?u=c:l=c;let o=c-a/n;c=Number.isFinite(o)&&o>l&&o<u?o:(l+u)/2}}return Ue+=1,c}var yt=new Map;function bt(e,t,n,r){let i=qe(e),a=t.gravity??ye;return[i.a.x,i.a.y,i.b.x,i.b.y,t.H,t.p,t.L0,n,t.eRef,t.twist??0,a.alpha,a.beta,r,t.align??0,t.alignScale??60,t.lref??80].join(`|`)}function xt(e,t){let n=et(t.e),r=t.smax??.45;if(n===0||r===0)return;let i=t.work===void 0?bt(e,t,n,r):void 0;if(i!==void 0){let e=yt.get(i);if(e!==void 0)return e}let a=at(e),o=(t.L0??le(e,t.H))*(1+n),s=nt(e,t),c=Math.min(1,n/t.eRef)*r*Math.min(1,o/(t.lref??80));if(c===0)return;let l=t.gravity??ye,u=Math.min(1,Math.max(-1,$e(e,t)/_e)),d=ot(a,s,c,l.alpha,l.beta,u),f=ft(e,t,n),p={frame:a,radius:vt(a,o,f,d,t.work,f,!0),deflection:d};return Ge+=1,i!==void 0&&(M(yt,we),yt.set(i,p)),p}function St(e,t,n,r,i){let{frame:a,radius:o,deflection:s}=i,c=t.n-1,l=Je(e);for(let i=0;i<t.n;i++){let u=r+i*3;if(i===0||i===t.n-1){let t=i===0?e.a:e.b;n[u]=t.x,n[u+1]=t.y,n[u+2]=0;continue}let d=l?c-i:i,f=d*2<=c?d/c:1-(c-d)/c,p=f*f,m=3*p-2*p*f,h=3*f*(1-f),g=16*p*(1-f)*(1-f);n[u]=a.a.x+a.dx*m+o*(h*s.ux+s.c*g*s.gx),n[u+1]=a.a.y+a.dy*m+o*(h*s.uy+s.c*g*s.gy),n[u+2]=o*(h*s.uz+s.c*g*s.gz)}}function Ct(e,t,n){let{frame:r,radius:i,deflection:a}=n,o=It(e,t,tt(t),Ee),s=t.n-1,c=Je(e),l=Array(t.n);for(let t=0;t<=s;t++){if(t===0||t===s){let n=t===0?e.a:e.b,r=n.x<o.minX?o.minX:n.x>o.maxX?o.maxX:n.x,i=n.y<o.minY?o.minY:n.y>o.maxY?o.maxY:n.y;(r!==n.x||i!==n.y)&&(B+=1),l[t]={x:r,y:i,z:0};continue}let n=c?s-t:t,u=n*2<=s?n/s:1-(s-n)/s,d=u*u,f=3*d-2*d*u,p=3*u*(1-u),m=16*d*(1-u)*(1-u),h=r.a.x+r.dx*f+i*(p*a.ux+a.c*m*a.gx),g=r.a.y+r.dy*f+i*(p*a.uy+a.c*m*a.gy),_=i*(p*a.uz+a.c*m*a.gz),v=h<o.minX?o.minX:h>o.maxX?o.maxX:h,y=g<o.minY?o.minY:g>o.maxY?o.maxY:g,b=_<0?0:_>o.maxZ?o.maxZ:_;(v!==h||y!==g||b!==_)&&(B+=1),l[t]={x:v,y,z:b}}return l}function wt(e,t,n,r){let i=It(e,t,tt(t),Ee);for(let e=0;e<t.n;e++){let t=r+e*3,a=Math.min(i.maxX,Math.max(i.minX,n[t])),o=Math.min(i.maxY,Math.max(i.minY,n[t+1])),s=Math.min(i.maxZ,Math.max(0,n[t+2]));(a!==n[t]||o!==n[t+1]||s!==n[t+2])&&(B+=1),n[t]=a,n[t+1]=o,n[t+2]=s}}function Tt(e,t,n){let r=It(e,t,tt(t),Ee);for(let e of n){let t=Math.min(r.maxX,Math.max(r.minX,e.x)),n=Math.min(r.maxY,Math.max(r.minY,e.y)),i=Math.min(r.maxZ,Math.max(0,e.z));(t!==e.x||n!==e.y||i!==e.z)&&(B+=1),e.x=t,e.y=n,e.z=i}}function Et(e,t){let n=xt(e,t);if(!n){let n=fe(e,rt(t)),r=nt(e,t);if(r!==0){let t=at(e),i=Math.sin(r),a=Math.cos(r);for(let e=1;e<n.length-1;e++){let r=n[e].z;n[e].x+=r*i*t.nx,n[e].y+=r*i*t.ny,n[e].z=r*a}}return Tt(e,t,n),n}return Ct(e,t,n)}function Dt(e,t,n,r){let i=xt(e,t);i?St(e,t,n,r,i):it(e,t,n,r),wt(e,t,n,r)}function Ot(e,t,n,r){e.minX=Math.min(e.minX,t-r),e.minY=Math.min(e.minY,n-r),e.maxX=Math.max(e.maxX,t+r),e.maxY=Math.max(e.maxY,n+r)}function kt(e,t,n){let r=[-e*Math.sin(n)+t*Math.cos(n),e*Math.sin(n)+t*Math.cos(n)],i=Math.atan2(e,t);for(let a of[i-Math.PI,i,i+Math.PI])a>=-n&&a<=n&&r.push(e*Math.sin(a)+t*Math.cos(a));return[Math.min(...r),Math.max(...r)]}var At=8,jt=new Map,Mt=new Map;function Nt(e,t,n){let r=at(e);return[r.dx,r.dy,t.H,n,t.smax??.45,(t.gravity??ye).alpha,t.lref??80].join(`|`)}function Pt(e,t,n,r){let i=Mt.get(r);if(i!==void 0)return i;let a=at(e),o=le(e,t.H)*(1+n),s=ft(e,{...t,L0:void 0,work:void 0},n),c=Math.min(1,n)*S,l=Math.min(1,n)*(t.smax??.45)*Math.min(1,o/(t.lref??80)),u=(t.gravity??ye).alpha,d=c===0?0:2*c/30,f=Math.PI/2/6,p=new Float64Array(31*(l===0?1:14)*At),m=0,h=Math.cos(u),g=Math.sin(u),_=Math.cos(0),v=Math.sin(0),y=new Float64Array(7),b=new Float64Array(7);for(let e=1;e<=6;e++)y[e]=Math.cos(e*f),b[e]=Math.sin(e*f);gt(a);for(let e=0;e<=30;e++){let t=c===0?0:-c+e*d,n=Math.sin(t),r=Math.cos(t);if(lt(p,m,a,t,n,r,0,h,g,_,v,1),p[m]=s,m+=At,l!==0){lt(p,m,a,t,n,r,l,h,g,_,v,1),p[m]=_t(o,s,p,m),m+=At;for(let e=1;e<=6;e++)for(let i=-1;i<=1;i+=2)lt(p,m,a,t,n,r,l,h,g,y[e],b[e],i),p[m]=_t(o,s,p,m),m+=At}}let x={target:o,rigid:s,thetaMax:c,cMax:l,states:p};if(Mt.size>=Ce){let e=Mt.keys().next().value;e!==void 0&&Mt.delete(e)}return Mt.set(r,x),x}function Ft(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0,c=e.length;for(let r=0;r<c;r+=At){let c=e[r],l=e[r+7]*n,u=c*(t*e[r+1]+l*e[r+4]),d=c*(t*e[r+2]+l*e[r+5]);u<i&&(i=u),d<a&&(a=d),u>o&&(o=u),d>s&&(s=d)}z[r]=i,Me[r]=a,Ne[r]=o,Pe[r]=s}function It(e,t,n,r){let i=et(n),a=Nt(e,t,i),o=`${e.a.x}|${e.a.y}|${e.b.x}|${e.b.y}|${a}|${r.light.dir.x}|${r.light.dir.y}|${r.light.elevation}|${r.width}`,s=jt.get(o);if(s)return s;let c=at(e),{target:l,rigid:u,thetaMax:d,cMax:f,states:p}=Pt(e,t,i,a),m={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0,maxZ:u*.75+ve*Math.max(1,l)},h=r.width/2,g=Math.tan(r.light.elevation),_=r.light.dir.x/g,v=r.light.dir.y/g,y={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},b=_!==0||v!==0,x=p.length,S=Math.sin(d),[C,ee]=kt(c.nx,-r.light.dir.x/g,d),[te,ne]=kt(c.ny,-r.light.dir.y/g,d);for(let e=0;e<=32;e++){let t=Oe[e],n=ke[e],r=Ae[e],i=c.a.x+c.dx*t,a=c.a.y+c.dy*t,o=u*(n+f*r);Ot(y,i-o,a-o,h),Ot(y,i+o,a+o,h),Ot(y,i-o-_*o,a-o-v*o,h),Ot(y,i+o-_*o,a+o-v*o,h);let s=i,l=a,d=i,g=a;if(b)for(let e=0;e<x;e+=At){let t=p[e],o=p[e+7]*r,c=i+t*(n*p[e+1]+o*p[e+4]),u=a+t*(n*p[e+2]+o*p[e+5]),f=t*(n*p[e+3]+o*p[e+6]);c<s&&(s=c),u<l&&(l=u),c>d&&(d=c),u>g&&(g=u);let m=c-_*f,h=u-v*f;m<s&&(s=m),h<l&&(l=h),m>d&&(d=m),h>g&&(g=h)}else{let t=je[e];t===e&&Ft(p,n,r,e);let o=i+z[t],c=a+Me[t],u=i+Ne[t],f=a+Pe[t];o<s&&(s=o),c<l&&(l=c),u>d&&(d=u),f>g&&(g=f)}let w=u*n,T=i-w*S*Math.abs(c.nx),re=a-w*S*Math.abs(c.ny),ie=i+w*S*Math.abs(c.nx),E=a+w*S*Math.abs(c.ny);T<s&&(s=T),re<l&&(l=re),ie>d&&(d=ie),E>g&&(g=E);let D=i+w*C,O=a+w*te,k=i+w*ee,ae=a+w*ne;D<s&&(s=D),O<l&&(l=O),k>d&&(d=k),ae>g&&(g=ae),Ot(m,s,l,h),Ot(m,d,g,h)}let w=f===0?0:he*Math.max(1,l);return m.minX=Math.max(y.minX,m.minX-w),m.minY=Math.max(y.minY,m.minY-w),m.maxX=Math.min(y.maxX,m.maxX+w),m.maxY=Math.min(y.maxY,m.maxY+w),m.minX=Math.min(m.minX,e.a.x-h,e.b.x-h),m.minY=Math.min(m.minY,e.a.y-h,e.b.y-h),m.maxX=Math.max(m.maxX,e.a.x+h,e.b.x+h),m.maxY=Math.max(m.maxY,e.a.y+h,e.b.y+h),We+=1,M(jt,we),jt.set(o,m),m}function Lt(e,t,n,r,i){let a=It(e,t,n,i);r.minX=Math.min(r.minX,a.minX),r.minY=Math.min(r.minY,a.minY),r.maxX=Math.max(r.maxX,a.maxX),r.maxY=Math.max(r.maxY,a.maxY)}var Rt=.2,zt=.7,Bt=.75,Vt=.001,Ht=Math.sqrt(3)/2,Ut=1e-4;function Wt(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function Gt({z:e,elevation:t,size:n,dir:r,normal:i}){let a=Wt(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}var V=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},Kt=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${V(Vt)};
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${V(Ut)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${V(Ut)}) {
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
`,qt=1e-4,Jt=.001,Yt=1e4,Xt=1e-6,Zt=1e-12,Qt=.25,$t=1/64,en=.001,tn=1e-6,nn=1e-12,rn=`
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
`,an=`
// P130: 集光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${V(qt)};
const float CAUSTIC_LAND_MIN = ${V(Jt)};
const float CAUSTIC_FAR = ${V(Yt)};
const float CAUSTIC_SPREAD_MIN = ${V(Xt)};
const float CAUSTIC_NORMAL_MIN2 = ${V(Zt)};
const float CAUSTIC_SPLIT_HALF = ${V(Qt)};
const float CAUSTIC_FAST_SPLIT_HALF = ${V($t)};
const float CAUSTIC_THIN = ${V(Ut)};
const float CAUSTIC_THIN_SMOOTH = ${V(en)};
const float CAUSTIC_ETA_MIN = ${V(tn)};
const float CAUSTIC_LIGHT_Z_MIN = ${V(nn)};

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

`,on=`${an}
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

`,sn=`${an}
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
`,cn=`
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
`,ln=.001,un=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),dn=e=>Number.isNaN(e)||!(e>0)?0:e,fn=e=>Number.isNaN(e)?ln:Math.min(1,Math.max(e,ln));function pn(e,t){return!(e>0)||t===1/0?0:e===1/0?1:un(e/(e+Math.max(0,t)))}function mn(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}function hn(e,t,n){let r=dn(n),i=mn(e,t),a=r===0?1:Math.exp(-r),o=pn(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function gn(e,t,n){let r=fn(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+dn(n);return Number.isNaN(a)?0:a}function _n(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}var vn=Object.freeze({strokeFoldBend:75,strokeTurnMax:120,strokeFoldWindow:3,strokeFoldMinBox:10,strokeFitGlobalIter:6,strokeFitGlobalReach:3,strokeFitSearch:5,strokeFitSearchCost:.3,strokeFitStrokeIter:4,strokeFitStrokeReach:2,strokeFitAngle:37,strokeFitSnapIter:6,strokeFitSnapReach:1,strokeFitSmooth:1,strokeFitTip:.5,strokeFitJoinReach:2,strokeFitJoinBand:1.5,strokeFitCrossTol:2}),yn=64,bn=1.25,xn=bn,Sn=e=>Number.isFinite(e)?Math.max(0,Math.floor(e)):e===1/0?yn:0,Cn=e=>{if(!e.length)return 0;let t=Float64Array.from(e).sort(),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2},wn=(e,t)=>{if(!e.length)return 0;let n=Float64Array.from(e).sort();return n[Math.min(n.length-1,Math.floor(t*n.length))]},Tn=(e,t)=>{let n=10**t;return Math.round(e*n)/n};function En(e,t){try{return jn(Fn(e,t,null))}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}function Dn(e,t,n,r,i){let a=Cn(e);return{offMed:Tn(a,3),offP90:Tn(Math.max(a,wn(e,.9)),3),cover:Tn(t/Math.max(1,n),3),skelUnexplained:Tn(r/Math.max(1,i),3)}}function*On(e,t,n){try{return yield*Fn(e,t,n)}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}var kn=[`begin`,`icpSums`,`search`,`snap`,`quality`,`intersect`,`dup`];function An(e,t){let n={};for(let r of kn){let i=e[r];typeof i==`function`&&(n[r]=(...n)=>t(i.apply(e,n)))}return n}function jn(e){let t=e.next();if(!t.done)throw Error(`同期の当てはめが GPU の読みを求めた`);return t.value}function Mn(e,t){if(!(e[0]>=6))return null;let n=[[e[3],e[4],e[1]],[e[4],e[5],e[2]],[e[1],e[2],e[0]]],r=Kn(n,[e[8],e[9],e[6]]),i=Kn(n,[e[10],e[11],e[7]]);if(!r||!i)return null;let a=[r[0],r[1],r[2]+t[0]-r[0]*t[0]-r[1]*t[1],i[0],i[1],i[2]+t[1]-i[0]*t[0]-i[1]*t[1]];return a.every(Number.isFinite)?a:null}function Nn(e,t){let n=e[0];if(!(n>0))return null;let r=e[1]/n,i=e[2]/n,a=e[6]/n,o=e[7]/n,s=e[3]+e[5]-n*(r*r+i*i),c=e[8]+e[11]-n*(r*a+i*o),l=e[10]-e[9]-n*(r*o-i*a);if(!(s>=1e-9))return null;let u=c/s,d=l/s,f=a-(u*r-d*i),p=o-(d*r+u*i),m={a:u,b:d,tx:f+t[0]-u*t[0]+d*t[1],ty:p+t[1]-d*t[0]-u*t[1]};return Number.isFinite(m.a+m.b+m.tx+m.ty)?m:null}var Pn=e=>{let t=0,n=0,r=0;for(let i of e)for(let e of i)t+=e[0],n+=e[1],r+=1;return r>0&&Number.isFinite(t+n)?[t/r,n/r]:[0,0]};function*Fn(e,t,n){let r=Math.max(0,Math.floor(e.width)||0),i=Math.max(0,Math.floor(e.height)||0),a=r*i,o=Math.max(0,Math.floor(e.origin?.x??0)||0),s=Math.max(0,Math.floor(e.origin?.y??0)||0),c=Math.max(o+r,Math.floor(e.whole?.width??0)||0),l=Math.max(s+i,Math.floor(e.whole?.height??0)||0),u=e.mask,d=e.r,f=e.skeleton,p=e.char;if(a===0)return{ok:!1,reason:`empty raster`};if(!p||!Array.isArray(p.s)||p.s.length===0)return{ok:!1,reason:`no strokes in data`};let m=(e,t)=>{let n=e-o,a=t-s;return n>=0&&a>=0&&n<r&&a<i?a*r+n:-1},h=e=>{let t=e%c;return m(t,(e-t)/c)},g=e=>u[e]!==0&&d[e]>0,_=(e,t)=>{let n=Math.floor(e),r=Math.floor(t);if(!(n>=0&&r>=0&&n<c&&r<l))return!1;let i=m(n,r);return i>=0&&g(i)},v=(e,t)=>{if(!(e>=0&&t>=0&&e<c&&t<l))return 0;let n=m(e,t);return n>=0&&u[n]!==0?d[n]:0},y=(e,t)=>{let n=e-.5,r=t-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;return(1-s)*((1-o)*v(i,a)+o*v(i+1,a))+s*((1-o)*v(i,a+1)+o*v(i+1,a+1))},b=Math.cos(t.strokeFitAngle*Math.PI/180),x=[];for(let e=0;e<a;e+=1){if(!f[e]||!g(e))continue;let t=e%r,n=t+o,i=(e-t)/r+s,a=0,u=0,p=0;for(let e=-3;e<=3;e+=1)for(let t=-3;t<=3;t+=1){let r=n+t,o=i+e;if(r<0||o<0||r>=c||o>=l)continue;let s=m(r,o);s<0||!f[s]||(a+=t*t,u+=e*e,p+=t*e)}let h=.5*Math.atan2(2*p,a-u);x.push({x:n+.5,y:i+.5,ox:Math.cos(h),oy:Math.sin(h),r:d[e]})}let S=Math.ceil(c/8)+1,C=new Map;x.forEach((e,t)=>{let n=Math.floor(e.y/8)*S+Math.floor(e.x/8),r=C.get(n);r||C.set(n,r=[]),r.push(t)});let ee=c+l;if(n?.begin){let e=new Float32Array(a);for(let t=0;t<a;t+=1)e[t]=g(t)?d[t]:0;let t=new Float32Array(4*x.length);x.forEach((e,n)=>{t[4*n]=e.x,t[4*n+1]=e.y,t[4*n+2]=e.ox,t[4*n+3]=e.oy}),o===0&&s===0&&c===r&&l===i?yield*n.begin(r,i,e,t):yield*n.begin(r,i,e,t,{ox:o,oy:s,width:c,height:l})}let te=(e,t,n,r)=>{if(!(n>0))return-1;let i=Math.min(n,ee),a=-1,o=i*i,s=Math.ceil(i/8),c=Math.floor(e/8),l=Math.floor(t/8);for(let n=l-s;n<=l+s;n+=1)for(let i=c-s;i<=c+s;i+=1){if(i<-1||i>S)continue;let s=C.get(n*S+i);if(s)for(let n of s){let i=x[n],s=(i.x-e)**2+(i.y-t)**2;s>=o||r&&Math.abs(r[0]*i.ox+r[1]*i.oy)<b||(o=s,a=n)}}return a},ne={x0:e.box.x0+o,y0:e.box.y0+s,x1:e.box.x1+o,y1:e.box.y1+s},w=Math.max(0,Math.floor(ne.x0)),T=Math.min(c-1,Math.ceil(ne.x1)),re=Math.max(0,Math.floor(ne.y0)),ie=Math.min(l-1,Math.ceil(ne.y1)),E=c,D=l,O=-1,k=-1;for(let e=re;e<=ie;e+=1)for(let t=w;t<=T;t+=1){let n=m(t,e);n<0||!u[n]||(t<E&&(E=t),t>O&&(O=t),e<D&&(D=e),e>k&&(k=e))}if(O<0)return{ok:!1,reason:`no glyph pixels in the box`};let ae=(e,t)=>e>=E&&e<=O+1&&t>=D&&t<=k+1,A=Cn(x.filter(e=>ae(e.x,e.y)).map(e=>e.r))||2,oe=[];for(let e of p.s){let t=e.c;if(!Array.isArray(t)||t.length<8||!t.every(e=>Number.isFinite(e)))return{ok:!1,reason:`bad stroke data`};oe.push(Vn(Bn(t),1))}let se=1/0,ce=1/0,le=-1/0,ue=-1/0;for(let e of oe)for(let[t,n]of e)se=Math.min(se,t),le=Math.max(le,t),ce=Math.min(ce,n),ue=Math.max(ue,n);let de=E+A,fe=O+1-A,pe=D+A,me=k+1-A,he=(fe-de)/Math.max(1e-6,le-se),ge=(me-pe)/Math.max(1e-6,ue-ce);le-se<.25*(ue-ce)&&(he=ge),ue-ce<.25*(le-se)&&(ge=he);let _e=Math.sqrt(Math.abs(he*ge))||1,ve=e=>e/_e,ye=t.strokeFoldWindow,be=Number.isFinite(ye)?Math.max(0,ye):ye===1/0?1/0:0,xe=t.strokeFoldMinBox,Se=e=>{let n=Hn(e),r=n[n.length-1];if(!(r>0))return[];let i=t=>{let i=Math.max(0,Math.min(r,t)),a=Wn(n,i),o=Math.min(e.length-1,a+1),s=n[o]>n[a]?(i-n[a])/(n[o]-n[a]):0;return[e[a][0]+(e[o][0]-e[a][0])*s,e[a][1]+(e[o][1]-e[a][1])*s]},a=(e,t)=>{let n=i(e-t-.5),r=i(e-t),a=i(e+t),o=i(e+t+.5),s=r[0]-n[0],c=r[1]-n[1],l=o[0]-a[0],u=o[1]-a[1],d=Math.hypot(s,c)*Math.hypot(l,u);return d>1e-9?Math.acos(Math.max(-1,Math.min(1,(s*l+c*u)/d)))*180/Math.PI:0},o=[];if(Number.isFinite(be)){let e=[];for(let t=be;t<=r-be;t+=.25)e.push([t,a(t,be)]);for(let n=0;n<e.length;n+=1){let[r,i]=e[n];if(!(i>=t.strokeFoldBend))continue;let a=!0;for(let t=0;t<e.length;t+=1)if(!(Math.abs(e[t][0]-r)>be)&&(e[t][1]>i||e[t][1]===i&&t<n)){a=!1;break}a&&(!o.length||r-o[o.length-1].a>2*be)&&o.push({a:r,deg:i})}}let s=t.strokeTurnMax;if(!Number.isNaN(s)&&s!==1/0){let e=Number.isFinite(be)?be:0,t=0,n=null,a=0,c=[];for(let l=0;l+1<=r;l+=1){let r=i(l),u=i(l+1),d=Math.atan2(u[1]-r[1],u[0]-r[0]);if(n!==null&&!o.some(t=>Math.abs(t.a-l)<2*e)){let e=Math.abs(d-n);e>Math.PI&&(e=2*Math.PI-e),t+=e*180/Math.PI}o.some(e=>Math.abs(e.a-l)<1)&&(t=0),n=d,t>s&&l-a>2*e&&(c.push({a:l,deg:t}),t=0,a=l)}o.push(...c),o.sort((e,t)=>e.a-t.a)}let c=[],l=0;for(let e of o)e.a-l>=xe&&r-e.a>=xe&&(c.push({f:e.a/r,deg:e.deg}),l=e.a);return c},j=oe.map((e,t)=>({data:t,pts:Vn(e.map(([e,t])=>[de+(e-se)*he,pe+(t-ce)*ge]),1),cusps:Se(e),cuspPts:[]})),Ce=Sn(t.strokeFitGlobalIter);for(let e=0;e<Ce;e+=1){if(n?.icpSums){let e=j.map(e=>e.pts),r=Pn(e),i=yield*n.icpSums(e,null,t.strokeFitGlobalReach*A,NaN,e.map(()=>r)),a=new Float64Array(12);for(let t=0;t<e.length;t+=1)for(let e=0;e<12;e+=1)a[e]+=i[12*t+e];let o=Mn(a,r);if(!o)break;let s=0;for(let e of j)e.pts=e.pts.map(([e,t])=>{let n=o[0]*e+o[1]*t+o[2],r=o[3]*e+o[4]*t+o[5];return s=Math.max(s,Math.hypot(n-e,r-t)),[n,r]});if(s<1e-4)break;continue}let e=[],r=[];for(let n of j)for(let i of n.pts){let n=te(i[0],i[1],t.strokeFitGlobalReach*A);n>=0&&(e.push(i),r.push([x[n].x,x[n].y]))}let i=Gn(e,r);if(!i)break;let a=0;for(let e of j)e.pts=e.pts.map(([e,t])=>{let n=i[0]*e+i[1]*t+i[2],r=i[3]*e+i[4]*t+i[5];return a=Math.max(a,Math.hypot(n-e,r-t)),[n,r]});if(a<1e-4)break}{let e=Math.round(t.strokeFitSearch*A),r=Number.isFinite(e)?Math.min(Math.max(0,e),Math.max(c,l)):e===1/0?Math.max(c,l):0;if(r>0){let e=A,i=Math.max(1,Math.round(A/4)),a=t.strokeFitSearchCost;if(n?.search){let t=Math.floor(2*r/i)+1,o=1+t*t,s=j.map(e=>e.pts.map((t,n)=>{let r=Un(e.pts,n,3);return[-r[1],r[0]]})),c=yield*n.search(j.map(e=>e.pts),s,r,i,e,A);j.forEach((e,t)=>{let n=e.pts.length,s=t*o,l=[0,0],u=c[s],d=1;for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i,d+=1){let i=Math.hypot(t,e),o=i===0?c[s+d]:c[s+d]-a*n*.5*i/Math.max(1,r);o>u&&(u=o,l=[t,e])}(l[0]||l[1])&&(e.pts=e.pts.map(([e,t])=>[e+l[0],t+l[1]]))})}for(let t of n?.search?[]:j){let n=t.pts.length,o=t.pts.map((e,n)=>{let r=Un(t.pts,n,3);return[-r[1],r[0]]}),s=(i,s)=>{let c=0;for(let r=0;r<n;r+=2){let n=t.pts[r][0]+i,a=t.pts[r][1]+s;if(!_(n,a))continue;let l=y(n,a)-.5*(y(n+e*o[r][0],a+e*o[r][1])+y(n-e*o[r][0],a-e*o[r][1]));c+=1+Math.max(0,l)/A}let l=Math.hypot(i,s);return l===0?c:c-a*n*.5*l/Math.max(1,r)},c=[0,0],l=s(0,0);for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i){let n=s(t,e);n>l&&(l=n,c=[t,e])}(c[0]||c[1])&&(t.pts=t.pts.map(([e,t])=>[e+c[0],t+c[1]]))}}}let we=Sn(t.strokeFitStrokeIter);if(n?.icpSums){let e=j.slice();for(let r=0;r<we&&e.length;r+=1){let r=e.map(e=>e.pts),i=r.map(e=>e.map((t,n)=>Un(e,n,3))),a=r.map(e=>Pn([e])),o=yield*n.icpSums(r,i,t.strokeFitStrokeReach*A,b,a),s=[];e.forEach((e,t)=>{let n=o.subarray(12*t,12*t+12);if(n[0]<Math.max(5,.3*e.pts.length))return;let r=Nn(n,a[t]);if(!r)return;let i=0;e.pts=e.pts.map(([e,t])=>{let n=r.a*e-r.b*t+r.tx,a=r.b*e+r.a*t+r.ty;return i=Math.max(i,Math.hypot(n-e,a-t)),[n,a]}),i<1e-4||s.push(e)}),e=s}}for(let e of n?.icpSums?[]:j)for(let n=0;n<we;n+=1){let n=[],r=[],i=e.pts.length;for(let a=0;a<i;a+=1){let i=Un(e.pts,a,3),o=te(e.pts[a][0],e.pts[a][1],t.strokeFitStrokeReach*A,i);o>=0&&(n.push(e.pts[a]),r.push([x[o].x,x[o].y]))}if(n.length<Math.max(5,.3*i))break;let a=qn(n,r);if(!a)break;let o=0;if(e.pts=e.pts.map(([e,t])=>{let n=a.a*e-a.b*t+a.tx,r=a.b*e+a.a*t+a.ty;return o=Math.max(o,Math.hypot(n-e,r-t)),[n,r]}),o<1e-4)break}{let e=Sn(t.strokeFitSnapIter),r=t.strokeFitSmooth;for(let i=0;i<e;i+=1){let e=0;if(n?.snap){let i=j.map(e=>e.pts),a=i.map(e=>Number.isFinite(r)?Math.max(1,r*A):r===1/0?Math.max(1,e.length):1),o=yield*n.snap(i,i.map(e=>e.map((t,n)=>Un(e,n,2))),t.strokeFitSnapReach*A,b,a);if(e=o.moved,j.forEach((e,t)=>{e.pts=Vn(o.rows[t],1)}),e<.001)break}else{for(let n of j){let i=n.pts.length,a=Array(i);for(let e=0;e<i;e+=1){let r=Un(n.pts,e,2),[i,o]=n.pts[e],s=te(i,o,t.strokeFitSnapReach*A,r);a[e]=s>=0?[x[s].x-i,x[s].y-o]:[0,0]}let o=Number.isFinite(r)?Math.max(1,r*A):r===1/0?Math.max(1,i):1,s=Math.min(i,Math.ceil(3*o)),c=[];for(let t=0;t<i;t+=1){let r=0,l=0,u=0;for(let e=Math.max(0,t-s);e<=Math.min(i-1,t+s);e+=1){let n=Math.exp(-((t-e)**2)/(2*o*o));r+=n*a[e][0],l+=n*a[e][1],u+=n}let d=u>0?r/u:0,f=u>0?l/u:0;e=Math.max(e,Math.hypot(d,f)),c.push([n.pts[t][0]+d,n.pts[t][1]+f])}n.pts=Vn(c,1)}if(e<.001)break}}}for(let e of j){let t=Hn(e.pts),n=t[t.length-1];e.cuspPts=e.cusps.map(r=>{let i=Wn(t,r.f*n);return{x:e.pts[i][0],y:e.pts[i][1],deg:r.deg}})}let Te=j.map(()=>[0,0]);{let e=t.strokeFitJoinBand,n=c+l;for(let r of j)for(let i of[0,1]){let a=i===0?r.pts.slice().reverse():r.pts.slice();for(;a.length>2&&!_(a[a.length-1][0],a[a.length-1][1]);)a.pop();let o=Un(a,a.length-1,3),s=j.filter(e=>e!==r),c=0;if(_(a[a.length-1][0],a[a.length-1][1])&&(o[0]!==0||o[1]!==0))for(let r=0;r<n;r+=1){let[n,r]=a[a.length-1],i=n+o[0],l=r+o[1];if(!_(i,l)||y(i,l)<t.strokeFitTip*A)break;let u=e*Math.max(y(i,l),1),d=!1;if(u>0)for(let e of s){for(let t=0;t<e.pts.length;t+=2){let n=e.pts[t];if((n[0]-i)**2+(n[1]-l)**2<u*u){d=!0;break}}if(d)break}if(d)break;a.push([i,l]),c+=1}Te[r.data][i]=Tn(ve(c),2),r.pts=i===0?a.reverse():a}}let M=[];for(let e of j){let t=e.pts.map(e=>_(e[0],e[1])),n=[],r=-1;for(let e=0;e<=t.length;e+=1)e<t.length&&t[e]?r<0&&(r=e):r>=0&&(n.push([r,e]),r=-1);if(!n.length)continue;let i=([t,n])=>{let r=0;for(let i=t+1;i<n;i+=1)r+=Math.hypot(e.pts[i][0]-e.pts[i-1][0],e.pts[i][1]-e.pts[i-1][1]);return ve(r)},a=n.filter(e=>e[1]-e[0]>=2&&i(e)>=xe);if(!a.length){let e=0;for(let t=1;t<n.length;t+=1)n[t][1]-n[t][0]>n[e][1]-n[e][0]&&(e=t);a=[n[e]]}let o=e.cuspPts.map(t=>{let n=-1,r=1/0;return e.pts.forEach((e,i)=>{let a=(e[0]-t.x)**2+(e[1]-t.y)**2;a<r&&(r=a,n=i)}),n});a.forEach(([t,n],r)=>{M.push({data:e.data,run:r,pts:e.pts.slice(t,n),cuspPts:e.cuspPts.filter((e,r)=>o[r]>t&&o[r]<n-1)})})}if(!M.length)return{ok:!1,reason:`no centreline inside the glyph`};let Ee=n?.quality?yield*n.quality(M.map(e=>e.pts),M.map(e=>e.pts.map(e=>Math.max(1,y(e[0],e[1])))),A,u,[E,D,O,k]):rt(M.map(e=>e.pts)),De=[],N=[],P=[];{let e=new Map;for(let t of M){let n=t.pts,r=n.length,i=t.cuspPts.map(e=>{let t=0,r=1/0;return n.forEach((n,i)=>{let a=(n[0]-e.x)**2+(n[1]-e.y)**2;a<r&&(r=a,t=i)}),{i:t,deg:e.deg}}).sort((e,t)=>e.i-t.i),a=[];for(let e of i){let t=a.length?a[a.length-1].i:0;e.i-t>=2&&r-1-e.i>=2&&a.push(e)}let o=0,s=e.get(t.data)??0;for(let e of[...a,{i:r-1,deg:NaN}]){let i=e.i;N.push({data:t.data,run:t.run,sub:s,pts:n.slice(o,i+1)}),i<r-1&&P.push({a:N.length-1,b:N.length,x:n[i][0],y:n[i][1],deg:e.deg}),o=i,s+=1}e.set(t.data,s);for(let e of a)De.push({stroke:t.data,deg:Tn(Math.abs(e.deg),1)})}}let F=N.map(e=>Hn(e.pts)),I=e=>F[e][F[e].length-1],L=t.strokeFitJoinReach,R=.5*L,Oe=t.strokeFitJoinBand,ke=(e,t,n)=>t<n||t>I(e)-n,Ae=(e,t)=>N[e].data===N[t].data&&N[e].run===N[t].run&&Math.abs(N[e].sub-N[t].sub)===1,je=(e,t)=>N[e].data===N[t].data&&N[e].run!==N[t].run,z=[];for(let e of P)z.push({kind:`C`,i:e.a,j:e.b,x:e.x,y:e.y,fold:e.deg,ends:[[e.a,1/0],[e.b,0]]});let Me=1.5*L*A,Ne=[];for(let e=0;e<N.length;e+=1)for(let t=e;t<N.length;t+=1)e!==t&&je(e,t)||Ne.push([e,t]);let Pe=yield*In(n,N.map(e=>e.pts),F,Ne,Me);for(let t=0;t<Ne.length;t+=1){let[n,r]=Ne[t];{let i=Ae(n,r),a=Pe[t];for(let t of a){if(i){let e=N[Math.min(n,r)].pts,i=e[e.length-1];if(Math.hypot(t.x-i[0],t.y-i[1])<2*A)continue}if(z.some(e=>e.i===n&&e.j===r&&Math.hypot(e.x-t.x,e.y-t.y)<2*A))continue;if(n===r){z.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:Math.min(t.ai,t.aj),over:r,ao:Math.max(t.ai,t.aj),self:!0});continue}let a=Math.max(y(t.x,t.y),1),o=R*a,s=Oe*a,c=Rn(N[n].pts,F[n],t.ai,N[r].pts,F[r],s),l=Rn(N[r].pts,F[r],t.aj,N[n].pts,F[n],s),u=ke(n,t.ai,o)||c!==null,d=ke(r,t.aj,o)||l!==null;!u&&!d?e.strokeOver===!0?z.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:r,au:t.aj,over:n,ao:t.ai,self:!1}):z.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:t.ai,over:r,ao:t.aj,self:!1}):u&&!d?z.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:n,ae:t.ai,side:c,pass:r,ap:t.aj,extend:!1}):!u&&d?z.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:r,ae:t.aj,side:l,pass:n,ap:t.ai,extend:!1}):z.push({kind:`C`,i:n,j:r,x:t.x,y:t.y,ends:[[n,t.ai],[r,t.aj]],fold:null})}}}{let e=e=>e.side===null?e.ae<I(e.end)/2?0:1:e.side,t=new Map;for(let n of z){if(n.kind!==`T`)continue;let r=e(n),i=`${n.end},${r}`,a=t.get(i);(!a||(r===1?n.ae<a.ae:n.ae>a.ae))&&t.set(i,n)}for(let n=z.length-1;n>=0;--n){let r=z[n];r.kind===`T`&&t.get(`${r.end},${e(r)}`)!==r&&z.splice(n,1)}}for(let e=0;e<N.length;e+=1)for(let t of[0,1]){let n=N[e].pts,r=t===0?n[0]:n[n.length-1],i=Math.max(y(r[0],r[1]),1),a=L*i+2;if(z.some(t=>t.kind===`T`&&t.end===e&&Math.hypot(t.x-r[0],t.y-r[1])<a||t.kind===`C`&&t.ends.some(([t])=>t===e)&&Math.hypot(t.x-r[0],t.y-r[1])<a))continue;let o=null;for(let t=0;t<N.length;t+=1){if(t===e||Ae(e,t)||je(e,t))continue;let n=Xn(N[t].pts,F[t],r[0],r[1]);n.d<L*i&&(!o||n.d<o.d)&&(o={...n,b:t})}if(!o)continue;let s=!0,c=Math.max(1,Math.ceil(o.d*2));for(let e=0;e<=c;e+=1)if(!_(r[0]+(o.x-r[0])*e/c,r[1]+(o.y-r[1])*e/c)){s=!1;break}if(!s)continue;let l=R*Math.max(y(o.x,o.y),1),u=t===0?0:I(e);ke(o.b,o.a,l)?z.push({kind:`C`,i:e,j:o.b,x:(r[0]+o.x)/2,y:(r[1]+o.y)/2,ends:[[e,u],[o.b,o.a]],fold:null}):(z.push({kind:`T`,i:e,j:o.b,x:o.x,y:o.y,end:e,ae:u,side:null,pass:o.b,ap:o.a,extend:!0}),N[e].pts=Vn(t===0?[[o.x,o.y],...n]:[...n,[o.x,o.y]],1),F[e]=Hn(N[e].pts))}let Fe=(e,t,n,r,i)=>{let a=I(e),o=N[e].pts,s=i===0||i!==1&&t<a/2,c=Xn(o,F[e],n,r).a,l=Wn(F[e],c);if(s){if(l+1>=o.length)return;N[e].pts=[[n,r],...o.slice(l+1)]}else{if(l<1)return;N[e].pts=[...o.slice(0,l+1),[n,r]]}N[e].pts=Vn(N[e].pts,1),F[e]=Hn(N[e].pts)};for(let e of z)if(e.kind===`T`&&!e.extend)Fe(e.end,e.ae,e.x,e.y,e.side);else if(e.kind===`C`&&e.fold===null)for(let[t,n]of e.ends)Fe(t,n,e.x,e.y,null);for(let e=z.length-1;e>=0;--e){let t=z[e];(t.kind===`X`?[t.under,t.over]:t.kind===`T`?[t.end,t.pass]:t.ends.map(([e])=>e)).some(e=>N[e].pts.length<2||Xn(N[e].pts,F[e],t.x,t.y).d>2*A)&&z.splice(e,1)}for(let e of z)if(e.kind===`X`){if(e.self){let t=Zn(N[e.under].pts,F[e.under],e.x,e.y,Me);t&&(e.au=t[0],e.ao=t[1])}else e.au=Xn(N[e.under].pts,F[e.under],e.x,e.y).a,e.ao=Xn(N[e.over].pts,F[e.over],e.x,e.y).a}else e.kind===`T`&&(e.ap=Xn(N[e.pass].pts,F[e.pass],e.x,e.y).a,e.ae=Xn(N[e.end].pts,F[e.end],e.x,e.y).a<I(e.end)/2?0:I(e.end));let Ie=0;if(n?.dup)Ie=yield*n.dup(N.map(e=>e.pts),N.map(e=>e.data),z.map(e=>[e.x,e.y]),A);else{let e=(e,t)=>z.some(n=>Math.hypot(n.x-e,n.y-t)<2*A),t=(.5*A)**2;for(let n=0;n<N.length;n+=1)for(let r of N[n].pts){if(e(r[0],r[1]))continue;let i=!1;for(let e=0;e<N.length&&!i;e+=1)if(N[e].data!==N[n].data){for(let n of N[e].pts)if((n[0]-r[0])**2+(n[1]-r[1])**2<t){i=!0;break}}i&&(Ie+=1)}}let Le=N.map(()=>[]);for(let e of z)e.kind===`X`&&Le[e.under].push({a:e.au});let Re=[],ze=[];N.forEach((e,t)=>{if(ze[t]=[],e.pts.length<1)return;let n=Qn(e.pts,F[t],c,l),r=new Set;for(let e of Le[t]){let t=-1,i=1/0;n.forEach((n,a)=>{let o=Math.abs(n.a-e.a);o<i&&(i=o,t=a),o<.75&&r.add(a)}),t>=0&&r.add(t)}let i=[],a=[];n.forEach((e,t)=>{let n=r.has(t),o=e.p>=0?h(e.p):-1,s=o>=0&&g(o);n||!s?(a.length&&i.push({pts:a,endCut:n?`cross`:`out`}),a=[]):a.push(e)}),a.length&&i.push({pts:a,endCut:`end`});let o=[],s=[],u=()=>{if(!s.length)return;let e=s[0];for(let t of s)t.length>e.length&&(e=t);o.push(e),s=[]};for(let e of i)s.push(e.pts),e.endCut!==`out`&&u();u();for(let n of o){let r=er($n(n));if(r.length<2)continue;let i=Re.length;Re.push({data:e.data,pix:r}),ze[t].push({idx:i,a0:r[0].a,a1:r[r.length-1].a})}});let Be=(e,t)=>{let n=ze[e];if(!n||!n.length)return-1;if(t===1/0)return n[n.length-1].idx;let r=n[0],i=1/0;for(let e of n){let n=t<e.a0?e.a0-t:t>e.a1?t-e.a1:0;n<i&&(i=n,r=e)}return r.idx},Ve=(e,t)=>{let n=(ze[e]||[]).filter(e=>e.a1<=t+1e-6);return n.length?n[n.length-1].idx:-1},He=(e,t)=>{let n=(ze[e]||[]).filter(e=>e.a0>=t-1e-6);return n.length?n[0].idx:-1},B=(e,t,n)=>{let r=Re[e].pix,i=r.length;return(r[0].x+.5-t)**2+(r[0].y+.5-n)**2<(r[i-1].x+.5-t)**2+(r[i-1].y+.5-n)**2?0:1},Ue=new Set,We=[],Ge=Re.map(()=>[`tip`,`tip`]),Ke=new Map,qe=[...z.filter(e=>e.kind===`C`&&e.fold!==null),...z.filter(e=>e.kind===`X`),...z.filter(e=>e.kind===`T`||e.kind===`C`&&e.fold===null)],Je=e=>{let t=e.map(([e,t])=>e*2+t);if(new Set(t).size!==t.length||t.some(e=>Ue.has(e)))return!1;for(let e of t)Ue.add(e);return!0};for(let e of qe)if(e.kind===`X`){let t=Be(e.over,e.ao),n=Ve(e.under,e.au),r=He(e.under,e.au);if(t<0||n<0||r<0||n===r)continue;let i=[[n,B(n,e.x,e.y)],[r,B(r,e.x,e.y)]];if(!Je(i))continue;for(let[e,t]of i)Ge[e][t]=`cross`;We.push({x:e.x-.5,y:e.y-.5,kind:`X`,over:[t],ending:[n,r],under:i,underSelf:n===t||r===t||e.self,underMany:!1});let a=[N[e.under].data,N[e.over].data].sort((e,t)=>e-t).join(`,`);Ke.set(a,(Ke.get(a)??0)+1)}else if(e.kind===`T`){let t=Be(e.pass,e.ap),n=Be(e.end,e.ae);if(t<0||n<0||t===n)continue;let r=B(n,e.x,e.y);if(!Je([[n,r]]))continue;Ge[n][r]=`joint`,We.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[t],ending:[n],under:[],underSelf:!1,underMany:!1})}else{let t=e.ends.map(([e,t])=>Be(e,t)).filter(e=>e>=0);if(t.length<2||t[0]===t[1])continue;let n=[[t[0],B(t[0],e.x,e.y)],[t[1],B(t[1],e.x,e.y)]];if(!Je(n))continue;for(let[e,t]of n)Ge[e][t]=`joint`;We.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[],ending:[t[0],t[1]],under:[],underSelf:!1,underMany:!1})}let Ye={strokes:Re.map((e,t)=>{let n=e.pix.length,r=new Int32Array(n),i=new Int32Array(n),a=new Float32Array(n);return e.pix.forEach((e,t)=>{r[t]=e.x,i[t]=e.y,a[t]=d[h(e.p)]}),{x:r,y:i,r:a,ends:[Ge[t][0],Ge[t][1]]}}),junctions:We},Xe=zn(e,c,l,Ye,o,s);if(Xe)return{ok:!1,reason:Xe};let Ze=ve(A),Qe=yield*Ln(n,oe,R*Ze,Oe*Ze,1.5*L*Ze,2*Ze),$e=0,et=0;for(let e of new Set([...Ke.keys(),...Qe.keys()])){let t=(Ke.get(e)??0)-(Qe.get(e)??0);t>0?$e+=t:et-=t}let tt=Number.isNaN(t.strokeFitCrossTol)?vn.strokeFitCrossTol:t.strokeFitCrossTol;if($e>=tt)return{ok:!1,reason:`X pairs differ from the data: +${$e} / -${et} (strokeFitCrossTol ${tt})`};let nt={offMed:Ee.offMed,offP90:Ee.offP90,cover:Ee.cover,skelUnexplained:Ee.skelUnexplained,dup:Tn(Ie/A,2),crossDiffPlus:$e,crossDiffMinus:et,folds:De,tipExtend:Te};return{ok:!0,graph:o===0&&s===0?Ye:{strokes:Ye.strokes.map(e=>({x:Int32Array.from(e.x,e=>e-o),y:Int32Array.from(e.y,e=>e-s),r:e.r,ends:e.ends})),junctions:Ye.junctions.map(e=>({...e,x:e.x-o,y:e.y-s}))},quality:nt};function rt(e){let t=[];for(let n of e)for(let e of n){let n=te(e[0],e[1],6*A);t.push(n>=0?Math.hypot(x[n].x-e[0],x[n].y-e[1])/A:6)}let n=[];for(let t of e)for(let e of t)n.push([e[0],e[1],Math.max(1,y(e[0],e[1]))]);let r=new Map;n.forEach((e,t)=>{let n=Math.floor(e[1]/8)*S+Math.floor(e[0]/8),i=r.get(n);i||r.set(n,i=[]),i.push(t)});let i=1;for(let e of n)e[2]>i&&(i=e[2]);let a=(e,t,i,a)=>{let o=Math.ceil(a/8),s=Math.floor(e/8),c=Math.floor(t/8);for(let a=c-o;a<=c+o;a+=1)for(let c=s-o;c<=s+o;c+=1){if(c<-1||c>S)continue;let o=r.get(a*S+c);if(o)for(let r of o){let a=n[r],o=i(a);if((a[0]-e)**2+(a[1]-t)**2<=o*o)return!0}}return!1},o=0,s=0;for(let e=D;e<=k;e+=1)for(let t=E;t<=O;t+=1){let n=m(t,e);n<0||!u[n]||(o+=1,a(t+.5,e+.5,e=>e[2]*xn+1,i*xn+1)&&(s+=1))}let c=0,l=0;for(let e of x)ae(e.x,e.y)&&(c+=1,a(e.x,e.y,()=>A,A)||(l+=1));return Dn(t,s,o,l,c)}}function*In(e,t,n,r,i){if(e?.intersect){let a=yield*e.intersect(t,n,r,i);if(!Array.isArray(a)||a.length!==r.length)throw Error(`intersect の返りの長さ ${Array.isArray(a)?a.length:typeof a} ≠ 対の数 ${r.length}`);return a}return r.map(([e,r])=>Jn(t[e],n[e],t[r],n[r],e===r,i))}function*Ln(e,t,n,r,i,a){let o=new Map,s=t.map(e=>Hn(e)),c=[];for(let e=0;e<t.length;e+=1)for(let n=e;n<t.length;n+=1)c.push([e,n]);let l=yield*In(e,t,s,c,i),u=0;for(let e=0;e<t.length;e+=1)for(let i=e;i<t.length;i+=1){let c=l[u];u+=1;let d=[];for(let l of c){if(d.some(e=>Math.hypot(e.x-l.x,e.y-l.y)<a))continue;d.push(l);let c;if(e===i)c=!0;else{let a=s[e][s[e].length-1],o=s[i][s[i].length-1],u=l.ai<n||l.ai>a-n||Rn(t[e],s[e],l.ai,t[i],s[i],r)!==null,d=l.aj<n||l.aj>o-n||Rn(t[i],s[i],l.aj,t[e],s[e],r)!==null;c=!u&&!d}if(!c)continue;let u=`${e},${i}`;o.set(u,(o.get(u)??0)+1)}}return o}function Rn(e,t,n,r,i,a){if(!(a>0))return null;let o=t=>Xn(r,i,e[t][0],e[t][1]).d<=a,s=!0,c=!0;for(let r=0;r<e.length&&(t[r]<n?s&&!o(r)&&(s=!1):c&&!o(r)&&(c=!1),s||c);r+=1);return c?1:s?0:null}function zn(e,t,n,r,i=0,a=0){let{mask:o,r:s}=e,c=Math.max(0,Math.floor(e.width)||0),l=Math.max(0,Math.floor(e.height)||0),u=(e,t)=>{let n=e-i,r=t-a;return n>=0&&r>=0&&n<c&&r<l?r*c+n:-1},d=r.strokes.length;if(d===0)return`no strokes`;let f=0,p=0;for(let e=0;e<d;e+=1){let i=r.strokes[e],a=i.x.length;if(a<2)return`stroke ${e}: ${a} points`;let c=new Set,l=new Set;for(let r=0;r<a;r+=1){let a=i.x[r],d=i.y[r];if(a<0||d<0||a>=t||d>=n)return`stroke ${e}: point outside the raster`;let f=d*t+a,p=u(a,d);if(p<0||!(s[p]>0)||o[p]===0)return`stroke ${e}: point outside the glyph`;if(c.has(f))return`stroke ${e}: pixel visited twice`;if(c.add(f),r>0){let t=a-i.x[r-1],n=d-i.y[r-1];if(Math.max(Math.abs(t),Math.abs(n))!==1)return`stroke ${e}: not 8-connected`;if(Math.abs(t)===1&&Math.abs(n)===1){let o=Math.min(a,i.x[r-1]),s=Math.min(d,i.y[r-1]),c=t===n?0:1;if(l.add(`${o},${s},${c}`),l.has(`${o},${s},${1-c}`))return`stroke ${e}: diagonal steps cross`}}}for(let e of i.ends)e===`cross`&&(f+=1),e===`joint`&&(p+=1)}let m=0,h=0;for(let e=0;e<r.junctions.length;e+=1){let i=r.junctions[e];if(!Number.isFinite(i.x)||!Number.isFinite(i.y)||i.x<0||i.y<0||i.x>t-1||i.y>n-1)return`junction ${e}: outside`;for(let t of[...i.over,...i.ending])if(!Number.isInteger(t)||t<0||t>=d)return`junction ${e}: stroke index out of range`;if(i.kind===`X`){if(m+=i.ending.length,i.over.length!==1)return`junction ${e}: X without one over`}else if(h+=i.ending.length,i.over.length>1)return`junction ${e}: T with many over`;let a=0;for(let e=-3;e<=3;e+=1)for(let r=-3;r<=3;r+=1){let o=Math.round(i.y)+e,c=Math.round(i.x)+r;if(c>=0&&o>=0&&c<t&&o<n){let e=u(c,o);e>=0&&s[e]>a&&(a=s[e])}}let o=2*a+2;for(let t of i.over){let n=r.strokes[t],a=!1;for(let e=1;e<n.x.length-1&&!a;e+=1)Math.hypot(n.x[e]-i.x,n.y[e]-i.y)<=o&&(a=!0);if(!a)return`junction ${e}: over stroke does not pass`}for(let t of i.ending){let n=r.strokes[t],a=n.x.length;if(Math.hypot(n.x[0]-i.x,n.y[0]-i.y)>o&&Math.hypot(n.x[a-1]-i.x,n.y[a-1]-i.y)>o)return`junction ${e}: ending stroke end is far`}}if(f!==m||p!==h)return`end marks do not match junctions`;let g=c*l,_=new Int32Array(g).fill(-1),v=[],y=0;for(let e=0;e<g;e+=1){if(!o[e]||_[e]>=0)continue;let r=[e];for(_[e]=y;r.length;){let e=r.pop(),s=e%c,l=s+i,d=(e-s)/c+a;for(let e=-1;e<=1;e+=1)for(let i=-1;i<=1;i+=1){let a=l+i,s=d+e;if(a<0||s<0||a>=t||s>=n)continue;let c=u(a,s);c>=0&&o[c]&&_[c]<0&&(_[c]=y,r.push(c))}}v.push(!1),y+=1}for(let e of r.strokes)for(let t=0;t<e.x.length;t+=1)v[_[u(e.x[t],e.y[t])]]=!0;let b=v.filter(e=>!e).length;return b>0?`unseeded glyph components: ${b}`:null}function Bn(e){let t=[[e[0]/10,e[1]/10]];for(let n=2;n+6<=e.length;n+=6){let r=e[n-2]/10,i=e[n-1]/10,a=e[n]/10,o=e[n+1]/10,s=e[n+2]/10,c=e[n+3]/10,l=e[n+4]/10,u=e[n+5]/10;for(let e=1;e<=48;e+=1){let n=e/48,d=1-n;t.push([d*d*d*r+3*d*d*n*a+3*d*n*n*s+n*n*n*l,d*d*d*i+3*d*d*n*o+3*d*n*n*c+n*n*n*u])}}return t}function Vn(e,t){if(e.length<2)return e.map(e=>[e[0],e[1]]);let n=[[e[0][0],e[0][1]]],r=0;for(let i=1;i<e.length;i+=1){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o);if(!(l>0))continue;let u=t-r;for(;u<=l;)n.push([a+(s-a)*u/l,o+(c-o)*u/l]),u+=t;r=l-(u-t)}let i=e[e.length-1],a=n[n.length-1];return Math.hypot(i[0]-a[0],i[1]-a[1])>.25*t&&n.push([i[0],i[1]]),n}function Hn(e){let t=new Float64Array(Math.max(1,e.length));for(let n=1;n<e.length;n+=1)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function Un(e,t,n){let r=e.length;if(r<2)return[0,0];let i=Math.max(0,t-n),a=Math.min(r-1,t+n),o=e[a][0]-e[i][0],s=e[a][1]-e[i][1],c=Math.hypot(o,s);return c>0?[o/c,s/c]:[0,0]}function Wn(e,t){let n=0,r=e.length-1;if(!(t>=e[0]))return 0;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function Gn(e,t){if(e.length<6)return null;let n=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0],i=[0,0,0];for(let a=0;a<e.length;a+=1){let o=[e[a][0],e[a][1],1];for(let e=0;e<3;e+=1){for(let t=0;t<3;t+=1)n[e][t]+=o[e]*o[t];r[e]+=o[e]*t[a][0],i[e]+=o[e]*t[a][1]}}let a=Kn(n,r),o=Kn(n,i);if(!a||!o)return null;let s=[a[0],a[1],a[2],o[0],o[1],o[2]];return s.every(Number.isFinite)?s:null}function Kn(e,t){let n=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<3;e+=1){let t=e;for(let r=e+1;r<3;r+=1)Math.abs(n[r][e])>Math.abs(n[t][e])&&(t=r);if(!(Math.abs(n[t][e])>=1e-9))return null;[n[e],n[t]]=[n[t],n[e]];for(let t=0;t<3;t+=1){if(t===e)continue;let r=n[t][e]/n[e][e];for(let i=e;i<4;i+=1)n[t][i]-=r*n[e][i]}}return[n[0][3]/n[0][0],n[1][3]/n[1][1],n[2][3]/n[2][2]]}function qn(e,t){let n=e.length;if(n===0)return null;let r=0,i=0,a=0,o=0;for(let s=0;s<n;s+=1)r+=e[s][0],i+=e[s][1],a+=t[s][0],o+=t[s][1];r/=n,i/=n,a/=n,o/=n;let s=0,c=0,l=0;for(let u=0;u<n;u+=1){let n=e[u][0]-r,d=e[u][1]-i,f=t[u][0]-a,p=t[u][1]-o;s+=n*f+d*p,c+=n*p-d*f,l+=n*n+d*d}if(!(l>=1e-9))return null;let u=s/l,d=c/l,f={a:u,b:d,tx:a-(u*r-d*i),ty:o-(d*r+u*i)};return Number.isFinite(f.a+f.b+f.tx+f.ty)?f:null}function Jn(e,t,n,r,i,a){let o=[];for(let s=0;s+1<e.length;s+=1)for(let c=i?s+2:0;c+1<n.length;c+=1){let l=Yn(e,t,n,r,s,c,i,a);l&&o.push(l)}return o}function Yn(e,t,n,r,i,a,o,s){if(o&&!(Math.abs(r[a]-t[i])>=s))return null;let[c,l]=e[i],[u,d]=e[i+1],[f,p]=n[a],[m,h]=n[a+1],g=(u-c)*(h-p)-(d-l)*(m-f);if(Math.abs(g)<1e-12)return null;let _=((f-c)*(h-p)-(p-l)*(m-f))/g,v=((f-c)*(d-l)-(p-l)*(u-c))/g;return _<0||_>=1||v<0||v>=1?null:{x:c+_*(u-c),y:l+_*(d-l),ai:t[i]+_*(t[i+1]-t[i]),aj:r[a]+v*(r[a+1]-r[a])}}function Xn(e,t,n,r){if(e.length===1)return{d:Math.hypot(n-e[0][0],r-e[0][1]),x:e[0][0],y:e[0][1],a:0};let i={d:1/0,x:0,y:0,a:0};for(let a=0;a+1<e.length;a+=1){let[o,s]=e[a],[c,l]=e[a+1],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((n-o)*u+(r-s)*d)/f:0;p=Math.max(0,Math.min(1,p));let m=o+p*u,h=s+p*d,g=Math.hypot(n-m,r-h);g<i.d&&(i={d:g,x:m,y:h,a:t[a]+p*(t[a+1]-t[a])})}return i}function Zn(e,t,n,r,i){let a=Jn(e,t,e,t,!0,i),o=null,s=1/0;for(let e of a){let t=Math.hypot(e.x-n,e.y-r);t<s&&(s=t,o=[Math.min(e.ai,e.aj),Math.max(e.ai,e.aj)])}return o}function Qn(e,t,n,r){let i=[],a=(e,t,a)=>{let o=e>=0&&t>=0&&e<n&&t<r?t*n+e:-1,s=i[i.length-1];s&&s.x===e&&s.y===t||i.push({x:e,y:t,p:o,a})},o=Math.floor(e[0][0]),s=Math.floor(e[0][1]);a(o,s,0);for(let n=1;n<e.length;n+=1){let r=Math.floor(e[n][0]),i=Math.floor(e[n][1]),c=t[n-1]+(t[n]-t[n-1])*.5,l=0;for(;(o!==r||s!==i)&&l<65536;)o+=Math.sign(r-o),s+=Math.sign(i-s),a(o,s,c),l+=1}return i}function $n(e){let t=[],n=new Map;for(let r of e){let e=n.get(r.p);if(e!==void 0){for(let r=e+1;r<t.length;r+=1)n.delete(t[r].p);t.length=e+1}else n.set(r.p,t.length),t.push(r)}return t}function er(e){let t=e;for(let n=0;n<e.length+2;n+=1){let e=new Map,n=null;for(let r=0;r+1<t.length;r+=1){let i=t[r+1].x-t[r].x,a=t[r+1].y-t[r].y;if(Math.abs(i)!==1||Math.abs(a)!==1)continue;let o=i===a?0:1,s=`${Math.min(t[r].x,t[r+1].x)},${Math.min(t[r].y,t[r+1].y)}`,c=e.get(`${s},${1-o}`);if(c!==void 0){n=[c,r];break}e.set(`${s},${o}`,r)}if(!n)break;t=t.slice(0,n[0]+1).concat(t.slice(n[1]+1))}return t}var tr=65536,nr=[1,0,0,1,0,0],rr=new Set([`defs`,`clipPath`,`mask`,`marker`,`pattern`,`symbol`,`text`,`style`,`title`]),ir=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;function ar(e,t){return[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]]}function or(e,t,n){return[e[0]*t+e[2]*n+e[4],e[1]*t+e[3]*n+e[5]]}var sr={"":1,px:1,in:96,cm:96/2.54,mm:96/25.4,pt:96/72,pc:16},cr=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*([A-Za-z%]*)$/;function lr(e){let t=e.trim().match(cr);if(!t)return;let n=sr[t[2].toLowerCase()];if(n===void 0)return;let r=Number(t[1])*n;return Number.isFinite(r)?r:void 0}function ur(e){if(!e)return[];let t=[],n=0;for(;n<e.length;){for(;n<e.length&&/[\s,]/.test(e[n]);)n+=1;if(n>=e.length)break;let r=e.slice(n).match(ir);if(!r)break;let i=Number(r[0]);if(!Number.isFinite(i))break;t.push(i),n+=r[0].length}return t}function dr(e){if(!e||!e.trim())return nr;let t=0,n=nr;for(;t<e.length;){for(;t<e.length&&/[\s,]/.test(e[t]);)t+=1;if(t>=e.length)return n;let r=e.slice(t).match(/^[A-Za-z]+/);if(!r)return nr;for(t+=r[0].length;t<e.length&&/\s/.test(e[t]);)t+=1;if(e[t]!==`(`)return nr;let i=e.indexOf(`)`,t+1);if(i<0)return nr;let a=e.slice(t+1,i),o=ur(a);if(a.replace(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g,``).replace(/[\s,]/g,``))return nr;let s=null,c=o[0],l=c*Math.PI/180;switch(r[0]){case`matrix`:o.length===6&&(s=o);break;case`translate`:(o.length===1||o.length===2)&&(s=[1,0,0,1,c,o[1]??0]);break;case`scale`:(o.length===1||o.length===2)&&(s=[c,0,0,o[1]??c,0,0]);break;case`rotate`:if(o.length===1||o.length===3){let e=[Math.cos(l),Math.sin(l),-Math.sin(l),Math.cos(l),0,0];s=o.length===1?e:ar([1,0,0,1,o[1],o[2]],ar(e,[1,0,0,1,-o[1],-o[2]]))}break;case`skewX`:o.length===1&&(s=[1,0,Math.tan(l),1,0,0]);break;case`skewY`:o.length===1&&(s=[1,Math.tan(l),0,1,0,0])}if(!s||s.some(e=>!Number.isFinite(e)))return nr;n=ar(n,s),t=i+1}return n}function fr(e,t){let n=[];for(let r=0;r<e.pts.length;r+=2)n.push(...or(t,e.pts[r],e.pts[r+1]));return{closed:e.closed,ops:e.ops,pts:n}}var pr=class{s;i=0;constructor(e){this.s=e}sep(){for(;this.i<this.s.length&&/[\s,]/.test(this.s[this.i]);)this.i+=1}command(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)?this.s[this.i++]:null}peekCommand(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)}number(){this.sep();let e=this.s.slice(this.i).match(ir);if(!e)return null;let t=Number(e[0]);return Number.isFinite(t)?(this.i+=e[0].length,t):null}flag(){this.sep();let e=this.s[this.i];return e!==`0`&&e!==`1`?null:(this.i+=1,Number(e))}done(){return this.sep(),this.i>=this.s.length}};function mr(e,t,n,r,i,a,o,s,c){let l=Math.abs(n),u=Math.abs(r);if(!(l>0)||!(u>0)||e===s&&t===c)return[];let d=i*Math.PI/180,f=Math.cos(d),p=Math.sin(d),m=(e-s)/2,h=(t-c)/2,g=f*m+p*h,_=-p*m+f*h,v=g*g/(l*l)+_*_/(u*u);if(v>1){let e=Math.sqrt(v);l*=e,u*=e}let y=Math.max(0,l*l*u*u-l*l*_*_-u*u*g*g),b=l*l*_*_+u*u*g*g,x=b===0?0:(a===o?-1:1)*Math.sqrt(y/b),S=x*(l*_/u),C=x*(-(u*g)/l),ee=f*S-p*C+(e+s)/2,te=p*S+f*C+(t+c)/2,ne=(e,t,n,r)=>Math.atan2(e*r-t*n,e*n+t*r),w=(g-S)/l,T=(_-C)/u,re=(-g-S)/l,ie=(-_-C)/u,E=Math.atan2(T,w),D=ne(w,T,re,ie);!o&&D>0&&(D-=2*Math.PI),o&&D<0&&(D+=2*Math.PI);let O=Math.max(1,Math.ceil(Math.abs(D)/(Math.PI/2)));D/=O;let k=e=>[ee+l*f*Math.cos(e)-u*p*Math.sin(e),te+l*p*Math.cos(e)+u*f*Math.sin(e)],ae=e=>[-l*f*Math.sin(e)-u*p*Math.cos(e),-l*p*Math.sin(e)+u*f*Math.cos(e)],A=[];for(let e=0;e<O;e+=1){let e=E+D,t=k(E),n=k(e),r=ae(E),i=ae(e),a=4/3*Math.tan(D/4);A.push([t[0]+a*r[0],t[1]+a*r[1],n[0]-a*i[0],n[1]-a*i[1],n[0],n[1]]),E=e}return A[A.length-1][4]=s,A[A.length-1][5]=c,A}function hr(e){if(!e||!e.trim())return[];let t=new pr(e),n=t.command();if(n!==`M`&&n!==`m`)return[];let r=[],i=0,a=0,o=0,s=0,c=null,l=n,u=``,d=[0,0],f=[0,0],p=(e=!1)=>{c&&c.ops.length>0&&(c.closed=e,r.push(c)),c=null},m=()=>c??={closed:!1,ops:``,pts:[i,a]},h=(e,t)=>{let n=m();(e!==i||t!==a)&&(n.ops+=`L`,n.pts.push(e,t)),i=e,a=t},g=(e,t,n,r,o,s)=>{let c=m();(e!==i||t!==a||n!==i||r!==a||o!==i||s!==a)&&(c.ops+=`C`,c.pts.push(e,t,n,r,o,s)),i=o,a=s},_=!0;outer:for(;l;){let e=l.toLowerCase(),n=l===e;if(!`mzlhvcsqta`.includes(e))break;if(e===`z`){if(p(!0),i=o,a=s,u=`z`,t.done())break;let e=t.command();if(e)l=e;else break;continue}let r=!1;for(;;){let m=i,v=a,y=()=>t.number(),b;if(e===`a`)b=[y(),y(),y(),t.flag(),t.flag(),y(),y()];else{let t=e===`h`||e===`v`?1:e===`c`?6:e===`s`||e===`q`?4:2;b=Array.from({length:t},y)}if(b.some(e=>e===null))break outer;let x=b;if(e===`m`){let e=x[0]+(n?i:0),t=x[1]+(n?a:0);r?h(e,t):(_||p(!1),i=e,a=t,o=i,s=a,c=null,_=!1,l=n?`l`:`L`)}else if(e===`l`)h(x[0]+(n?i:0),x[1]+(n?a:0));else if(e===`h`)h(x[0]+(n?i:0),a);else if(e===`v`)h(i,x[0]+(n?a:0));else if(e===`c`){let e=[x[0]+(n?i:0),x[1]+(n?a:0)],t=[x[2]+(n?i:0),x[3]+(n?a:0)],r=[x[4]+(n?i:0),x[5]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`s`){let e=u===`c`||u===`s`?[2*i-d[0],2*a-d[1]]:[i,a],t=[x[0]+(n?i:0),x[1]+(n?a:0)],r=[x[2]+(n?i:0),x[3]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`q`||e===`t`){let t=e===`q`?[x[0]+(n?i:0),x[1]+(n?a:0)]:u===`q`||u===`t`?[2*i-f[0],2*a-f[1]]:[i,a],r=e===`q`?2:0,o=[x[r]+(n?i:0),x[r+1]+(n?a:0)];g(i+2/3*(t[0]-i),a+2/3*(t[1]-a),o[0]+2/3*(t[0]-o[0]),o[1]+2/3*(t[1]-o[1]),o[0],o[1]),f=t}else if(e===`a`){let e=[x[5]+(n?i:0),x[6]+(n?a:0)];if(e[0]!==i||e[1]!==a){if(x[0]===0||x[1]===0)h(e[0],e[1]);else{let t=mr(i,a,x[0],x[1],x[2],x[3],x[4],e[0],e[1]);for(let e of t)g(e[0],e[1],e[2],e[3],e[4],e[5])}}}if(u=e===`m`?`m`:e,i===m&&a===v&&e===`m`&&(u=`m`),r=!0,t.done()){l=``;break}if(t.peekCommand()){l=t.command()??``;break}}}return p(!1),r}function gr(e,t){if(e.length<4)return[];let n=e.slice(0,e.length-e.length%2),r=``,i=n.slice(0,2),a=n[0],o=n[1];for(let e=2;e<n.length;e+=2)(n[e]!==a||n[e+1]!==o)&&(r+=`L`,i.push(n[e],n[e+1])),a=n[e],o=n[e+1];return r?[{closed:t,ops:r,pts:i}]:[]}var _r=class{notes=new Set;length(e,t,n=0){let r=e?.[t];if(r===void 0||r.trim()===``)return n;let i=lr(r);return i===void 0?(this.notes.add(Sr[0]),n):i}};function vr(e,t){let n=e.attrs,r=(e,r=0)=>t.length(n,e,r);switch(e.tag){case`path`:return hr(n.d);case`line`:return gr([r(`x1`),r(`y1`),r(`x2`),r(`y2`)],!1);case`polyline`:return gr(ur(n.points),!1);case`polygon`:return gr(ur(n.points),!0);case`rect`:{let e=r(`x`),t=r(`y`),i=r(`width`),a=r(`height`);if(!(i>0)||!(a>0))return[];let o=n.rx===void 0?r(`ry`):r(`rx`),s=n.ry===void 0?o:r(`ry`);return!(o>0)||!(s>0)?gr([e,t,e+i,t,e+i,t+a,e,t+a],!0):(o=Math.min(o,i/2),s=Math.min(s,a/2),hr(`M${e+o} ${t} H${e+i-o} A${o} ${s} 0 0 1 ${e+i} ${t+s} V${t+a-s} A${o} ${s} 0 0 1 ${e+i-o} ${t+a} H${e+o} A${o} ${s} 0 0 1 ${e} ${t+a-s} V${t+s} A${o} ${s} 0 0 1 ${e+o} ${t} Z`))}case`circle`:{let e=r(`r`);return e>0?hr(`M${r(`cx`)+e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)+e} A${e} ${e} 0 0 1 ${r(`cx`)-e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)-e} A${e} ${e} 0 0 1 ${r(`cx`)+e} ${r(`cy`)} Z`):[]}case`ellipse`:{let e=r(`rx`),t=r(`ry`),n=r(`cx`),i=r(`cy`);return e>0&&t>0?hr(`M${n+e} ${i} A${e} ${t} 0 0 1 ${n} ${i+t} A${e} ${t} 0 0 1 ${n-e} ${i} A${e} ${t} 0 0 1 ${n} ${i-t} A${e} ${t} 0 0 1 ${n+e} ${i} Z`):[]}default:return[]}}function yr(e,t,n,r,i){let a=ur(i);if(a.length<4||!(a[2]>0)||!(a[3]>0)||!(n>0)||!(r>0))return[1,0,0,1,e,t];let o=Math.min(n/a[2],r/a[3]);return[o,0,0,o,e+(n-a[2]*o)/2-a[0]*o,t+(r-a[3]*o)/2-a[1]*o]}function br(e,t){let n=t.length(e.attrs,`x`),r=t.length(e.attrs,`y`),i=ur(e.attrs.viewBox);return i.length<4||!(i[2]>0)||!(i[3]>0)?[1,0,0,1,n,r]:yr(n,r,t.length(e.attrs,`width`),t.length(e.attrs,`height`),e.attrs.viewBox)}var xr=16384,Sr=Object.freeze([`読めない単位の長さ(em・ex・% など)は 0 として読んだ`,`CSS(style 属性)の transform・display は読まない`,`use の展開が多いので ${xr} 回で打ち切った`,`text(文字の要素)は縫わない`]),Cr=/(?:^|;)\s*(?:transform|display)\s*:/i;function wr(e){let t=new _r;try{let n=new Map,r=e=>{e.attrs?.id&&n.set(e.attrs.id,e);for(let t of e.children??[])r(t)};r(e);let i=[],a=new Set,o=0,s=(r,c,l=!1)=>{if(r&&!a.has(r)){a.add(r);try{r.attrs?.style!==void 0&&Cr.test(r.attrs.style)&&t.notes.add(Sr[1]);let a=ar(c,dr(r.attrs?.transform));if(r.tag===`use`){let e=r.attrs.href??r.attrs[`xlink:href`];if(e?.startsWith(`#`)){let i=n.get(e.slice(1));if(i){if(o>=xr){t.notes.add(Sr[2]);return}o+=1;let e=t.length(r.attrs,`x`),n=t.length(r.attrs,`y`),c=i.tag===`symbol`?yr(e,n,t.length(r.attrs,`width`),t.length(r.attrs,`height`),i.attrs?.viewBox):[1,0,0,1,e,n];s(i,ar(a,c),!0)}}return}if(r.tag===`text`){t.notes.add(Sr[3]);return}if(rr.has(r.tag)&&!(l&&r.tag===`symbol`))return;r!==e&&r.tag===`svg`&&(a=ar(a,br(r,t)));for(let e of vr(r,t))i.push(fr(e,a));for(let e of r.children??[])s(e,a,l)}finally{a.delete(r)}}};s(e,nr);let c=ur(e.attrs?.viewBox),l=0,u=0,d=0,f=0;if(c.length>=4&&c[2]>0&&c[3]>0)[l,u,d,f]=c;else{let n=t.length(e.attrs,`width`),r=t.length(e.attrs,`height`);if(n>0&&r>0)d=n,f=r;else if(i.length>0){let e=1/0,t=1/0,n=-1/0,r=-1/0;for(let a of i)for(let i=0;i<a.pts.length;i+=2)e=Math.min(e,a.pts[i]),t=Math.min(t,a.pts[i+1]),n=Math.max(n,a.pts[i]),r=Math.max(r,a.pts[i+1]);l=e,u=t,d=n-e,f=r-t}}let p=Math.max(d,f),m=p>0&&Number.isFinite(p)?tr/p:1,h=e=>{let t=Math.round(e);return Number.isFinite(t)?Math.max(-(2**53-1),Math.min(2**53-1,t)):t<0?-(2**53-1):2**53-1},g=i.map(e=>({closed:e.closed,ops:e.ops,pts:e.pts.map((e,t)=>h((e-(t%2==0?l:u))*m))}));return{q:{width:p>0?Math.round(d*m):0,height:p>0?Math.round(f*m):0,lines:g},notes:[...t.notes]}}catch{return{q:{width:0,height:0,lines:[]},notes:[...t.notes]}}}function Tr(e){return wr(e).q}function Er(e){return wr(e).notes}function Dr(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c===0)return Math.hypot(e-n,t-r);let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+l*o),t-(r+l*s))}var Or=65536;function kr(e,t,n){let r=n===1/0?1/0:Number.isFinite(n)&&n>0?n:.1,i=Number.isFinite(t)?t:0,a=0,o=!1,s=e.lines.reduce((e,t)=>e+1+t.ops.length,0),c=[];for(let t of e.lines){if(a>=65536){o=!0;break}--s;let e=Array.from(t.pts,e=>e*i),n=[],l=(e,t)=>{(n.length<2||n[n.length-2]!==e||n[n.length-1]!==t)&&(n.push(e,t),a+=1)},u=e[0],d=e[1];l(u,d);let f=2;for(let n of t.ops){if(a>=65536){o=!0;break}if(--s,n===`L`){u=e[f],d=e[f+1],f+=2,l(u,d);continue}let t=[u,d,e[f],e[f+1],e[f+2],e[f+3],e[f+4],e[f+5]];if(f+=6,u=t[6],d=t[7],r===1/0){l(u,d);continue}let i=Math.max(1,Or-a-s),c=0,p=[t];for(;p.length>0;){let e=p.pop(),t=Math.max(Dr(e[2],e[3],e[0],e[1],e[6],e[7]),Dr(e[4],e[5],e[0],e[1],e[6],e[7]))<=r*.75;if(t||c+p.length+2>i){t||(o=!0),c+=1,l(e[6],e[7]);continue}let n=(e[0]+e[2])/2,a=(e[1]+e[3])/2,s=(e[2]+e[4])/2,u=(e[3]+e[5])/2,d=(e[4]+e[6])/2,f=(e[5]+e[7])/2,m=(n+s)/2,h=(a+u)/2,g=(s+d)/2,_=(u+f)/2,v=(m+g)/2,y=(h+_)/2;p.push([v,y,g,_,d,f,e[6],e[7]],[e[0],e[1],n,a,m,h,v,y])}}c.push({points:Float64Array.from(n),closed:t.closed})}return{lines:c,note:o?`SVG の線の点の数が上限 ${Or} を越えたので、先の曲線を細かく分けない`:null}}var Ar=1.1868238913561442,jr=1.2566370614359172,H={text:`1234567890`,font:`bold 200px sans-serif`,printShow:`off`,threadShow:`on`,printColor:`#000000`,printOpacity:.3,printWidth:2,angle:Math.PI/4,stitchLayout:`flat`,lineSource:`text`,lineSvgSize:200,lineFlatten:.1,lineCloseGap:0,lineStitch:8,lineGap:0,lineMinLength:0,linePlace:`corner`,lineCornerAngle:45,lineCornerWindow:4,flowSigma:12,flowCoherence:.05,flowStop:.5,flowTurn:Math.PI/3,flowSplit:.25,strokePrune:3,strokeMerge:1,strokeJoin:75,strokeReach:1.5,strokeOver:`off`,strokeRow:20,strokeSigma:1/0,strokeOverlap:`exclusive`,strokeOverlapBend:40,strokeOverlapBack:1,strokeOverlapPress:1,strokeOverTrim:`on`,strokePhase:`on`,strokePhaseAngle:20,strokeEdgeInset:.5,strokePhaseSpread:.25,strokePhaseStretch:.15,strokeTipFill:`on`,strokeTipGap:.6,strokeTipStop:.25,strokeTCut:`off`,strokeTBack:2.5,strokeCornerMinSep:15,strokeRunLen:2,strokeSource:`outline`,...vn,pitch:8,width:2,shadowRatio:1,lightAzimuth:jr,elevation:Ar,p:.4,k:.07,heightMode:`gap`,heightMax:1/0,stretch:1.042,stretchMode:`ratio`,stretchUnit:36,stretchTiming:`speed`,stretchSpeed:1350,stretchSmoothAccel:.5,stretchSmoothDecay:.15,stretchSmoothSnap:.5,stretchSectionLag:300,stretchGroup:`all`,stretchDuration:700,stretchOrder:`sequence`,stretchLineDuration:30,stitchStyle:`machine`,stretchPull:.9,stretchPullDelay:35,twist:0,gravityAlpha:4.363323129985823,gravityBeta:1.5707963267948966,align:0,wireSmax:.4,wireLref:300,alignScale:60,ply:.55,phiMax:Math.PI/3,phiRef:1,model:`wire`,step:.5,mergeGap:1,minLen:2,threadColor:`#ffffff`,background:`#6fcee2`,shadowStrength:1,lightSize:10*Math.PI/180,shadowPenumbraDownscale:4,shadowCoreDownscale:1,shade:Rt,plyPitch:6,plySlope:.5,shininess:1,plyContrast:.15,plyMode:`shade`,plyProfile:`wave`,plyGain:10,plyNotch:.15,section:`round`,bandWidth:6,bandFront:`#ffffff`,bandBack:`#ffffff`,bandThickness:0,material:`standard`,silkGloss:.8,silkSharpness:12,silkShift:.15,silkStreak:.5,silkDim:0,rubberGloss:.3,rubberSharpness:4,rubberRim:.2,neonIntensity:1.6,neonWhite:.6,neonCoreMix:.6,neonCore:1,glowStrength:1.2,glowBlend:`add`,glowIllum:.8,glowRadius:48,glowScale:2,fiberTint:.25,fiberRim:.35,fiberLeak:5,fiberBendRadius:3,fiberLeakWidth:2,fiberShadowClear:.5,fiberExit:1,fiberExitWidth:1.5,glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1,fuzzAmount:0,fuzzLength:.35,fuzzCurl:.5,fuzzLean:.7,fuzzWidth:.12,fuzzOpacity:.9,fuzzRootDark:0,fuzzTolerance:.25,fuzzShadow:1,fuzzShadowDownscale:4,fuzzShadowTolerance:1,fuzzShadowTaps:8,fuzzFlowReach:1,fuzzHoleWindow:.5,glassHairLayerAbove:25e5,cameraTilt:.5846852994181003,cameraTurn:0,cameraZoom:1,cameraDragTilt:.25*Math.PI/180,cameraDragTurn:-(.4*Math.PI)/180,cameraWheelZoom:.002,cameraPanX:0,cameraPanY:0,cameraFov:45,threadWiden:0,threadMinRadius:zt,tuckRatio:Bt,threadPoints:33,light:{dir:h(jr),elevation:Ar}},U=(e,t)=>Number.isFinite(e)?e:t,Mr=/^#[0-9a-f]{6}$/i,Nr={silk:e=>{let t=e;return{silkGloss:U(t.silkGloss,H.silkGloss),silkSharpness:U(t.silkSharpness,H.silkSharpness),silkShift:U(t.silkShift,H.silkShift),silkStreak:Number.isFinite(t.silkStreak)?Math.max(0,t.silkStreak):H.silkStreak,silkDim:Number.isFinite(t.silkDim)?Math.min(1,Math.max(0,t.silkDim)):H.silkDim}},rubber:e=>{let t=e;return{rubberGloss:U(t.rubberGloss,H.rubberGloss),rubberSharpness:U(t.rubberSharpness,H.rubberSharpness),rubberRim:U(t.rubberRim,H.rubberRim)}},glass:e=>{let t=e;return{glassColor:Mr.test(t.glassColor)?t.glassColor:H.glassColor,glassTint:U(t.glassTint,H.glassTint),glassMode:t.glassMode===`scatter`?`scatter`:`absorb`,glassHaze:Number.isFinite(t.glassHaze)?Math.max(0,t.glassHaze):H.glassHaze,glassEdge:U(t.glassEdge,H.glassEdge),glassMirror:U(t.glassMirror,H.glassMirror),glassGloss:U(t.glassGloss,H.glassGloss),glassSharpness:U(t.glassSharpness,H.glassSharpness),glassEta:U(t.glassEta,H.glassEta),glassDispersion:U(t.glassDispersion,H.glassDispersion),glassSecondGloss:U(t.glassSecondGloss,H.glassSecondGloss),glassSecondWidth:U(t.glassSecondWidth,H.glassSecondWidth),glassDispersionMode:t.glassDispersionMode===`shift`?`shift`:t.glassDispersionMode===`plate`?`plate`:`trt`,glassSecondShift:U(t.glassSecondShift,H.glassSecondShift),glassShadowClear:U(t.glassShadowClear,H.glassShadowClear),glassCausticGain:U(t.glassCausticGain,H.glassCausticGain),glassCausticSamples:Number.isFinite(t.glassCausticSamples)?Math.max(1,Math.round(t.glassCausticSamples)):H.glassCausticSamples,glassCausticBend:U(t.glassCausticBend,H.glassCausticBend),glassHairLayerAbove:typeof t.glassHairLayerAbove==`number`&&(Number.isFinite(t.glassHairLayerAbove)||t.glassHairLayerAbove===1/0)?t.glassHairLayerAbove:H.glassHairLayerAbove}},neon:e=>{let t=e;return{neonIntensity:U(t.neonIntensity,H.neonIntensity),neonWhite:U(t.neonWhite,H.neonWhite),neonCoreMix:U(t.neonCoreMix,H.neonCoreMix),neonCore:U(t.neonCore,H.neonCore),glowStrength:U(t.glowStrength,H.glowStrength),glowBlend:t.glowBlend===`screen`||t.glowBlend===`tint`?t.glowBlend:`add`,glowIllum:U(t.glowIllum,H.glowIllum),glowRadius:U(t.glowRadius,H.glowRadius),glowScale:U(t.glowScale,H.glowScale)}},fiber:e=>{let t=e;return{fiberTint:U(t.fiberTint,H.fiberTint),fiberRim:U(t.fiberRim,H.fiberRim),fiberLeak:U(t.fiberLeak,H.fiberLeak),fiberBendRadius:U(t.fiberBendRadius,H.fiberBendRadius),fiberLeakWidth:U(t.fiberLeakWidth,H.fiberLeakWidth),fiberShadowClear:U(t.fiberShadowClear,H.fiberShadowClear),fiberExit:U(t.fiberExit,H.fiberExit),fiberExitWidth:U(t.fiberExitWidth,H.fiberExitWidth)}}},{width:Pr,...Fr}=x(H);function Ir(e){return r(e)?ti[e]:void 0}function Lr(e){let t=e.material?.name;return r(t)&&Ir(t)?t:`standard`}var Rr=3,zr=6,Br=e=>{let t=e.toPrecision(9);return/[.e]/.test(t)?t:`${t}.0`};function Vr(e){let t=[],n=[];for(let r=1;r<=e;r+=1){let i=Math.cos(Math.PI*(r-.25)/(e+.5)),a=1;for(let t=0;t<100;t+=1){let t=1,n=0;for(let r=1;r<=e;r+=1){let e=n;n=t,t=((2*r-1)*i*n-(r-1)*e)/r}a=e*(i*t-n)/(i*i-1);let r=i;if(i=r-t/a,Math.abs(i-r)<1e-15)break}t.push(i),n.push(2/((1-i*i)*a*a))}return{x:t,w:n}}var Hr=e=>{let{x:t,w:n}=Vr(e),r=n.reduce((e,t)=>e+t,0);return t.map((e,t)=>({u:Br(e),c:Br(Math.sqrt(Math.max(0,1-e*e))),gamma:Br(Math.asin(e)),weight:Br(n[t]/r)}))},Ur=`vec3 hairNormal(vec3 T, vec3 L, vec3 V) {
  vec3 lv = L + V;
  float lvLength = length(lv);
  vec3 H = lvLength > 1e-9 ? lv / lvLength : V;
  vec3 h = H - dot(H, T) * T;
  float hLength = length(h);
  if (hLength > 1e-6) return h / hLength;
  vec3 v = V - dot(V, T) * T;
  float vLength = length(v);
  return vLength > 1e-6 ? v / vLength : vec3(0.0);
}

// 断面の枠(v⊥ と S)。v⊥ が決まらないときは false。
bool hairCrossFrame(vec3 T, vec3 V, out vec3 S, out vec3 vp) {
  vec3 vAcross = V - dot(V, T) * T;
  float vAcrossLength = length(vAcross);
  S = vec3(0.0);
  vp = vec3(0.0);
  if (vAcrossLength <= 1e-6) return false;
  vp = vAcross / vAcrossLength;
  S = normalize(cross(T, vp));
  return true;
}

// 1 点の読みの重み k(幅 width px。≤ 1 と非有限で 0 = 断面の平均、≥ 3 で 1 = 1 点)。
float hairAcrossMix(float width) {
  if (isnan(width) || isinf(width)) return 0.0;
  return smoothstep(${Br(1)}, ${Br(3)}, width);
}

// 幅の座標 u の断面の法線 N(u) = u·S + √(1 − u²)·v⊥(u は [−1, 1] に clamp)。
vec3 hairCrossNormal(vec3 S, vec3 vp, float u) {
  float c = clamp(u, -1.0, 1.0);
  return c * S + sqrt(max(0.0, 1.0 - c * c)) * vp;
}

// 毛の先の陰り: 糸の標準の式 ambient + diffuse·max(0, N·L) を、幅の座標の法線で(細い毛は断面の平均へ。4 素材で同じ)。
// v⊥ が決まらないときは 1 本の法線 hairNormal で。
float hairShade(vec3 T, vec3 L, vec3 V, vec2 shading, vec2 across) {
  vec3 S;
  vec3 vp;
  if (!hairCrossFrame(T, V, S, vp)) return shading.x + shading.y * max(0.0, dot(hairNormal(T, L, V), L));
  float k = hairAcrossMix(across.y);
  float point = 0.0;
  float mean = 0.0;
  if (k > 0.0) point = max(0.0, dot(hairCrossNormal(S, vp, across.x), L));
  if (k < 1.0) {
    float sl = dot(S, L);
    float vl = dot(vp, L);
${Hr(Rr).map(e=>`    mean += ${e.weight} * max(0.0, ${e.u} * sl + ${e.c} * vl);`).join(`
`)}
  }
  return shading.x + shading.y * mix(mean, point, k);
}
`,Wr=`${((e,t)=>`vec4 ${e}(vec3 S, vec3 vp, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec4 sum = vec4(0.0);
${Hr(t).map(e=>`  sum += ${e.weight} * hairSheenAt(${e.u} * S + ${e.c} * vp, T, L, V, color, shading);`).join(`
`)}
  return sum;
}
`)(`hairSheenMean`,Rr)}${(e=>`vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  vec3 S;
  vec3 vp;
  if (!hairCrossFrame(T, V, S, vp)) return vec4(0.0, 0.0, 0.0, 1.0);
  float k = hairAcrossMix(across.y);
  vec4 point = vec4(0.0);
  vec4 mean = vec4(0.0);
  if (k > 0.0) point = hairSheenAt(hairCrossNormal(S, vp, across.x), T, L, V, color, shading);
  if (k < 1.0) mean = ${e};
  return mix(mean, point, k);
}
`)(`hairSheenMean(S, vp, T, L, V, color, shading)`)}`,Gr=(e,t,n)=>`vec4 ${e}(HairGlassPixel p) {
  vec4 sum = vec4(0.0);
${Hr(t).map((e,t)=>`  sum += ${e.weight} * hairGlassAt(p, ${e.u}, ${e.c}, ${n?`uHairGlassTrt${t}`:`vec3(0.0)`});`).join(`
`)}
  return sum;
}
`,Kr=`${Ur}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  return vec4(0.0, 0.0, 0.0, 1.0);
}
`,qr=`uniform vec4 uHairSilk;
uniform float uHairSilkStreak;
${Ur}
vec4 hairSheenAt(vec3 N, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  float lit = dot(N, L);
  vec3 shifted = T + uHairSilk.z * N;
  float shiftedLength = length(shifted);
  shifted = shiftedLength > 1e-6 ? shifted / shiftedLength : T;
  vec3 halfway = L + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float th = dot(shifted, halfway);
  float sine = sqrt(max(0.0, 1.0 - th * th));
  vec3 normalAcross = N - dot(N, T) * T;
  vec3 halfwayAcross = halfway - dot(halfway, T) * T;
  float normalAcrossLength = length(normalAcross);
  float halfwayAcrossLength = length(halfwayAcross);
  float streakWindow = 1.0;
  if (normalAcrossLength > 1e-6 && halfwayAcrossLength > 1e-6) {
    float angle = acos(clamp(dot(normalAcross / normalAcrossLength, halfwayAcross / halfwayAcrossLength), -1.0, 1.0));
    float ratio = angle / max(uHairSilkStreak, 1e-6);
    streakWindow = exp(-0.69314718056 * ratio * ratio);
  }
  float highlight = uHairSilk.x * pow(max(sine, 1e-6), uHairSilk.y) * smoothstep(-0.2, 0.2, lit) * streakWindow;
  return vec4(vec3(highlight), 1.0 - uHairSilk.w * highlight);
}
${Wr}`,Jr=`uniform vec3 uHairRubber;
${Ur}
vec4 hairSheenAt(vec3 N, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  float base = shading.x + shading.y * max(0.0, dot(N, L));
  vec3 halfway = L + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float highlight = uHairRubber.x * pow(max(dot(N, halfway), 1e-6), uHairRubber.y);
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  float rim = uHairRubber.z * fresnel * base;
  return vec4(vec3(highlight + rim), 1.0);
}
${Wr}`,Yr=`uniform vec4 uHairGlass;
uniform vec4 uHairGlassB;
uniform vec4 uHairGlassC;
${Array.from({length:Rr},(e,t)=>`uniform vec3 uHairGlassTrt${t};`).join(`
`)}
${Ur}
// 画素の上で一定の値(上の頭書き)。
struct HairGlassPixel {
  float f0;
  float vv;
  float hs;
  float hv;
  float ls;
  float lv;
  vec3 tinted;
  // 0 = 内の照りなし、1 = shift、2 = trt。
  int second;
  vec3 offCos;
  vec3 offSin;
  float phiL;
  vec3 etaC;
  float along;
};

HairGlassPixel hairGlassPixel(vec3 S, vec3 vp, vec3 T, vec3 L, vec3 V, vec3 color) {
  HairGlassPixel p;
  float eta = max(uHairGlassB.y, 1e-3);
  p.f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
  vec3 halfway = L + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-9 ? halfway / halfwayLength : V;
  p.vv = dot(vp, V);
  p.hs = dot(S, halfway);
  p.hv = dot(vp, halfway);
  p.ls = dot(S, L);
  p.lv = dot(vp, L);
  p.tinted = pow(max(color, vec3(1e-3)), vec3(2.0 * uHairGlass.x));
  p.second = 0;
  p.offCos = vec3(1.0);
  p.offSin = vec3(0.0);
  p.phiL = 0.0;
  p.etaC = vec3(1.0);
  p.along = 0.0;
  if (uHairGlassC.y != 0.0 && uHairGlassC.w > 0.5) {
    p.second = 1;
    vec3 offs = vec3(uHairGlassB.w) + uHairGlassC.x * vec3(-1.0, 0.0, 1.0);
    p.offCos = cos(offs);
    p.offSin = sin(offs);
  } else if (uHairGlassC.y != 0.0) {
    vec3 lAcross = L - dot(L, T) * T;
    float lAcrossLength = length(lAcross);
    if (lAcrossLength > 1e-6) {
      p.second = 2;
      vec3 lp = lAcross / lAcrossLength;
      vec3 sideP = cross(T, vp);
      p.phiL = atan(dot(lp, sideP), dot(lp, vp));
      p.etaC = max(vec3(eta) + uHairGlassC.x * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
      float thetaV = asin(clamp(dot(V, T), -1.0, 1.0));
      float thetaL = asin(clamp(dot(L, T), -1.0, 1.0));
      float spread = 2.0 * uHairGlassC.z + 0.3;
      float spread2 = max(spread * spread, 1e-8);
      float sumTheta = thetaV + thetaL;
      p.along = exp(-sumTheta * sumTheta / spread2);
    }
  }
  return p;
}

// 断面の 1 点(u、c = √(1 − u²)、gammaI = asin(u))の照りの項。
vec4 hairGlassAt(HairGlassPixel p, float u, float c, vec3 trt) {
  float facing = clamp(c * p.vv, 0.0, 1.0);
  float fresnel = clamp(p.f0 + (1.0 - p.f0) * pow(max(1.0 - facing, 0.0), max(uHairGlass.y, 1e-3)), 0.0, 1.0);
  float nh = u * p.hs + c * p.hv;
  float litStep = smoothstep(-0.05, 0.05, u * p.ls + c * p.lv);
  float highlight = uHairGlass.w * pow(max(nh, 0.0), max(uHairGlassB.x, 1e-3)) * litStep;
  vec3 second = vec3(0.0);
  float width2 = max(uHairGlassC.z * uHairGlassC.z, 1e-8);
  if (p.second == 1) {
    vec3 cosH = nh * p.offCos + (c * p.hs - u * p.hv) * p.offSin;
    vec3 ang = acos(clamp(cosH, -1.0, 1.0));
    vec3 lobe = exp(-ang * ang / width2);
    second = uHairGlassC.y * lobe * litStep * (1.0 - fresnel) * p.tinted;
  } else if (p.second == 2) {
    vec3 diff = vec3(p.phiL) - trt;
    diff = diff - 6.28318530718 * floor((diff + 3.14159265359) / 6.28318530718);
    vec3 lobe = exp(-diff * diff / width2);
    second = uHairGlassC.y * lobe * p.along * (1.0 - fresnel) * p.tinted;
  }
  return vec4(vec3(highlight + fresnel * uHairGlass.z) + second, 1.0);
}

${Gr(`hairGlassMean`,Rr,!0)}${Gr(`hairGlassMeanFine`,zr,!1)}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  vec3 S;
  vec3 vp;
  if (!hairCrossFrame(T, V, S, vp)) return vec4(0.0, 0.0, 0.0, 1.0);
  HairGlassPixel p = hairGlassPixel(S, vp, T, L, V, color);
  float k = hairAcrossMix(across.y);
  vec4 point = vec4(0.0);
  vec4 mean = vec4(0.0);
  if (k > 0.0) {
    float u = clamp(across.x, -1.0, 1.0);
    vec3 trt = p.second == 2 ? vec3(2.0 * asin(u)) - 4.0 * asin(clamp(vec3(u) / p.etaC, -1.0, 1.0)) : vec3(0.0);
    point = hairGlassAt(p, u, sqrt(max(0.0, 1.0 - u * u)), trt);
  }
  if (k < 1.0) mean = p.second == 1 ? hairGlassMeanFine(p) : hairGlassMean(p);
  return mix(mean, point, k);
}
`;function Xr(e){return Ir(e)?.glsl??Kr}var Zr=1e6,W=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Qr(e,t){let n=Math.max(e,.001),{x:r}=Vr(Rr),i={};return r.forEach((e,r)=>{i[`uHairGlassTrt${r}`]=[-1,0,1].map(r=>{let i=Math.max(n+t*r,.001);return 2*Math.asin(e)-4*Math.asin(Math.min(1,Math.max(-1,e/i)))})}),i}function $r(e){let t=e.material,n=t?Ir(t.name):void 0;return t&&n?n.values(t):{}}function ei(e){return Ir(e)?.uniforms??[]}var ti={silk:{glsl:qr,uniforms:[`uHairSilk`,`uHairSilkStreak`],values:e=>({uHairSilk:[W(e.gloss,0),Math.max(0,W(e.sharpness,0)),W(e.shift,0),Math.min(1,Math.max(0,W(e.dim,0)))],uHairSilkStreak:[Math.max(0,W(e.streak,Zr))]})},rubber:{glsl:Jr,uniforms:[`uHairRubber`],values:e=>({uHairRubber:[W(e.gloss,0),Math.max(0,W(e.sharpness,0)),W(e.rim,0)]})},glass:{glsl:Yr,uniforms:[`uHairGlass`,`uHairGlassB`,`uHairGlassC`,...Array.from({length:Rr},(e,t)=>`uHairGlassTrt${t}`)],values:e=>{let t=e.dispersionMode===`shift`;return{uHairGlass:[W(e.tint,0),W(e.edge,1),W(e.mirror,0),W(e.gloss,0)],uHairGlassB:[W(e.sharpness,1),W(e.eta,1),0,t?W(e.secondShift,0):0],uHairGlassC:[W(e.dispersion,0),W(e.secondGloss,0),W(e.secondWidth,0),+!!t],...Qr(W(e.eta,1),W(e.dispersion,0))}},fine:e=>e.dispersionMode===`shift`&&W(e.secondGloss,0)!==0}};function ni(e,t){let n=Math.min(1,Math.max(0,e));return(4*n*(1-n))**t}function ri(e,t){let{H:n,p:r,n:i}=t;return Array.from({length:i},(t,a)=>{let o=a/(i-1);return{x:e.a.x+(e.b.x-e.a.x)*o,y:e.a.y+(e.b.y-e.a.y)*o,z:a===0||a===i-1?0:n*ni(o,r)}})}function ii(e,t,n){return Math.min(t,n*e)}var ai=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),oi=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),si=12,ci=2e-14;function li(e,t,n,r){let i=0,a=0,o=1/n;for(let r=0;r<ai.length;r++){let s=ai[r],c=oi[r]*.5;for(let r=-1;r<=1;r+=2){let l=.5*(1+r*s),u=l**+o,d=.5*u,f=.5*o*u/l,p=4*d*(1-d),m=t*n*p**(n-1)*4*(1-2*d)*f,h=e*f,g=Math.hypot(h,m);i+=c*g,a+=c*(e*f*f/g)}}return r&&(r.quad+=16),[2*i,2*a]}function ui(e,t,n){if(n===0)return e;let[r,i]=li(e,t.H,t.p,t.work),a=t.L0===void 0?r:t.L0,o=a*(1+n),s=Math.max(e+n*a/i,o-2*t.H);for(let n=0;n<si;n++){let[n,r]=li(s,t.H,t.p,t.work);t.work&&(t.work.newton+=1);let i=n-o;if(Math.abs(i)<=ci*o)break;let a=s-i/r;s=Number.isFinite(a)&&a>=e?a:(s+e)*.5}return s}function di(e,t){let n=e-1;if(n<=1e-15)return Math.sqrt(Math.max(0,6*n));let r;if(e<1.5)r=Math.sqrt(6*n)*(1-3*n/20);else{let t=Math.log(2*e);r=t+Math.log(t)}for(let n=0;n<si;n++){let n=Math.sinh(r),i=n/r-e;if(Math.abs(i)<=ci*e)break;let a=(r*Math.cosh(r)-n)/(r*r),o=r-i/a;r=Number.isFinite(o)&&o>0?o:r*.5,t&&(t.newton+=1)}return r}function fi(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=e.b.x-e.a.x,i=e.b.y-e.a.y,a=Math.hypot(r,i),o=ui(a,t,n),s=t.n-1,c=Array(t.n),l=Math.abs(r),u=n===0||l===0?0:Math.sqrt(Math.max(0,o*o-i*i)),d=n===0||l===0?0:di(u/l,t.work);if(n===0||l!==0&&!(d>0)){for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let a=n*2<=s?n/s:1-(s-n)/s;c[n]={x:e.a.x+r*a,y:e.a.y+i*a,z:t.H*ni(a,t.p)}}return mi(e,c,t.tau)}if(l===0){let n=(o+i)/(2*o),r=e.a.y+(o+i)*.5;for(let i=0;i<t.n;i++)if(i===0)c[i]={x:e.a.x,y:e.a.y,z:0};else if(i===s)c[i]={x:e.b.x,y:e.b.y,z:0};else{let a=i*2<=s?i/s:1-(s-i)/s,l=a<=n?e.a.y+o*a:r-o*(a-n);c[i]={x:e.a.x,y:l,z:t.H*ni(a,t.p)}}return mi(e,c,t.tau)}let f=Math.asinh(i/u)+d,p=Math.sinh(f),m=2*d*o/l,h=l/(2*d),g=Math.cosh(f);for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let o=n*2<=s?n/s:1-(s-n)/s,l,u,_;if(d>6||Math.abs(i)>.49*a){u=o;let e=p-m*u;l=(f-Math.asinh(e))/(2*d),_=Math.hypot(1,e)}else{l=o;let e=f-2*d*l,t=Math.exp(e),n=1/t,r=(t-n)*.5;_=(t+n)*.5,u=(p-r)/m}c[n]={x:e.a.x+r*l,y:e.a.y+h*(g-_),z:t.H*ni(u,t.p)}}return mi(e,c,t.tau)}function pi(e,t,n,r,i,a,o){if(n===void 0||n>=0||n===0)return;let s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=Math.hypot(s,c);if(!(l>0))return;let u=s/l,d=c/l,f=-d,p=u;p<0&&(f=-f,p=-p);let m=Math.PI/2;for(let n=1;n<t-1;n++){let t=(r(n)-e.a.x)*f+(i(n)-e.a.y)*p;t>0&&(m=Math.min(m,Math.atan2(a(n),t)))}let h=Math.min(-n,m);if(!(h>0))return;let g=Math.sin(h),_=Math.cos(h);for(let n=1;n<t-1;n++){let t=r(n),s=i(n),c=a(n),l=t-e.a.x,m=s-e.a.y,h=l*u+m*d,v=l*f+m*p,y=v*_+c*g,b=c*_-v*g;o(n,e.a.x+h*u+y*f,e.a.y+h*d+y*p,Math.max(0,b))}}function mi(e,t,n){return pi(e,t.length,n,e=>t[e].x,e=>t[e].y,e=>t[e].z,(e,n,r,i)=>{t[e]={x:n,y:r,z:i}}),t}function hi(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=e.b.x-e.a.x,o=e.b.y-e.a.y,s=Math.hypot(a,o),c=ui(s,t,i),l=t.n-1,u=(e,t,i,a)=>{let o=r+e*3;n[o]=t,n[o+1]=i,n[o+2]=a},d=()=>{pi(e,t.n,t.tau,e=>n[r+e*3],e=>n[r+e*3+1],e=>n[r+e*3+2],u)},f=Math.abs(a),p=i===0||f===0?0:Math.sqrt(Math.max(0,c*c-o*o)),m=i===0||f===0?0:di(p/f,t.work);if(i===0||f!==0&&!(m>0)){for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l;u(n,e.a.x+a*r,e.a.y+o*r,t.H*ni(r,t.p))}d();return}if(f===0){let n=(c+o)/(2*c),r=e.a.y+(c+o)*.5;for(let i=0;i<t.n;i++)if(i===0)u(i,e.a.x,e.a.y,0);else if(i===l)u(i,e.b.x,e.b.y,0);else{let a=i*2<=l?i/l:1-(l-i)/l,o=a<=n?e.a.y+c*a:r-c*(a-n);u(i,e.a.x,o,t.H*ni(a,t.p))}d();return}let h=Math.asinh(o/p)+m,g=Math.sinh(h),_=2*m*c/f,v=f/(2*m),y=Math.cosh(h);for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l,i,c,d;if(m>6||Math.abs(o)>.49*s){c=r;let e=g-_*c;i=(h-Math.asinh(e))/(2*m),d=Math.hypot(1,e)}else{i=r;let e=h-2*m*i,t=Math.exp(e),n=1/t,a=(t-n)*.5;d=(t+n)*.5,c=(g-a)/_}u(n,e.a.x+a*i,e.a.y+v*(y-d),t.H*ni(c,t.p))}d()}var gi=64,_i=256,vi=4,yi=16,bi=Math.sin(Math.PI/18),xi=new Float64Array(gi),Si=new Float64Array(gi);function Ci(){let e=gi/2;for(let t=0;t<e;t++){let e=Math.cos(Math.PI*(t+.75)/64.5),n=0;for(;;){let t=1,r=e;for(let n=2;n<=gi;n++){let i=((2*n-1)*e*r-(n-1)*t)/n;t=r,r=i}n=gi*(e*r-t)/(e*e-1);let i=e-r/n;if(i===e||Math.abs(i-e)<=2e-16){e=i;break}e=i}let r=1/((1-e*e)*n*n);xi[t]=(1-e)*.5,xi[63-t]=(1+e)*.5,Si[t]=r,Si[63-t]=r}}Ci();function wi(e,t,n){let r=1,i=0,a=1/t;for(let n=0;n<gi;n++){let o=xi[n],s=.5*o**+a,c=4*s*(1-s),l=4*t*(1-2*s)*c**(t-1),u=.5*a*o**(a-1),d=Math.hypot(1,e*l),f=2*Si[n]*u;r+=f*(d-1),i+=f*(e*l*l/d)}return n&&(n.quad+=gi),[r,i]}var Ti=new Map;function Ei(e){let t=Ti.get(e);if(t)return t;let n=new Float64Array(_i),r=new Float64Array(_i);for(let t=0;t<_i;t++){let i=t/255;n[t]=vi*i*i,r[t]=wi(n[t],e)[0]}let i={p:e,r:n,length:r};return Ti.set(e,i),i}var Di=xi,Oi=Si,ki=bi;function Ai(e){return Ei(e).length}function ji(e,t){if(t>=e.length[255])return Math.max(e.r[255],t*.5);let n=0,r=255;for(;r-n>1;){let i=n+r>>>1;e.length[i]<t?n=i:r=i}let i=(t-e.length[n])/(e.length[r]-e.length[n]);return e.r[n]+(e.r[r]-e.r[n])*i}function Mi(e,t,n,r){let i=e.b.x-e.a.x,a=e.b.y-e.a.y,o=Math.hypot(i,a);if(!(o>0))return t.H;let s=t.H/o,c=(t.L0===void 0?wi(s,r,t.work)[0]:t.L0/o)*(1+n),l=ji(Ei(r),c),u=t.L0===void 0?1:2;for(let e=0;e<Math.min(u,yi);e++){let[e,n]=wi(l,r,t.work);t.work&&(t.work.newton+=1);let i=l-(e-c)/n;if(!Number.isFinite(i)||i<s)break;l=i}return l*o}function Ni(e,t,n){let r=t.eRef>0?Math.min(1,e/t.eRef):1,i=Math.min(1,Math.abs(n)/bi),a=Math.min(C,t.phiMax)*r*i,o=t.tau===void 0?0:t.tau;return o===0?Math.min(C,a):Math.min(C,Math.max(0,a+o))}function Pi(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=t.tau===void 0?0:t.tau;if(n===0&&r===0)return ri(e,{H:t.H,p:t.p,n:t.n});let i=Number.isFinite(t.p)&&t.p>0?t.p:1,a=Mi(e,t,n,i),o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s);if(!(c>0))return ri(e,{H:a,p:i,n:t.n});let l=o/c,u=-(s/c),d=l;d<0&&(u=-u,d=-d);let f=Ni(n,t,d),p=Math.sin(f),m=Math.cos(f),h=t.n-1,g=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)g[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)g[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n/h,r=a*ni(t,i),c=r*p;g[n]={x:e.a.x+o*t+u*c,y:e.a.y+s*t+d*c,z:r*m}}return g}function Fi(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=t.tau===void 0?0:t.tau,o=Number.isFinite(t.p)&&t.p>0?t.p:1,s=i===0&&a===0?t.H:Mi(e,t,i,o),c=e.b.x-e.a.x,l=e.b.y-e.a.y,u=Math.hypot(c,l),d=0,f=0,p=0,m=1;if((i>0||a!==0)&&u>0){d=-(l/u),f=c/u,f<0&&(d=-d,f=-f);let e=Ni(i,t,f);p=Math.sin(e),m=Math.cos(e)}let h=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i/h,r=s*ni(t,o),u=r*p;n[a]=e.a.x+c*t+d*u,n[a+1]=e.a.y+l*t+f*u,n[a+2]=r*m}}}var Ii={shape:fe,shapeInto:pe},Li=new Map([[`bezier`,Ii],[`catenary`,{shape:fi,shapeInto:hi}],[`arch`,{shape:Pi,shapeInto:Fi}],[`wire`,{shape:Et,shapeInto:Dt,boundInto:Lt,reserve:Te}]]);function Ri(e){return Li.get(e)??Ii}var zi={silk:[{slot:`material`,html:`
          <div class="control">
            <label for="silk-gloss-control">シルクの照りの強さ</label>
            <input id="silk-gloss-control" data-param="silkGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-sharpness-control">シルクの照りの鋭さ</label>
            <input id="silk-sharpness-control" data-param="silkSharpness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-shift-control">シルクの照りの位置</label>
            <input id="silk-shift-control" data-param="silkShift" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-streak-control">シルクの照りの筋の幅</label>
            <input id="silk-streak-control" data-param="silkStreak" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-dim-control">シルクの地の沈み</label>
            <input id="silk-dim-control" data-param="silkDim" type="number" step="any" />
          </div>
`}],rubber:[{slot:`material`,html:`
          <div class="control">
            <label for="rubber-gloss-control">ゴムの照りの強さ</label>
            <input id="rubber-gloss-control" data-param="rubberGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="rubber-sharpness-control">ゴムの照りの鋭さ</label>
            <input id="rubber-sharpness-control" data-param="rubberSharpness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="rubber-rim-control">ゴムの縁の照り</label>
            <input id="rubber-rim-control" data-param="rubberRim" type="number" step="any" />
          </div>
`}],glass:[{slot:`material`,html:`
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
`}],neon:[{slot:`material`,html:`
          <!-- P345(issue #664、計画 c32 の §1.1・§5.1): ネオンのつまみ。丸・帯のネオンで効く。上限なし(定義域の守りは描き手)。
               糸の色が光の色。暗い布で桃(例 #ff3c8c)にすると「自ら光る」が見える。 -->
          <div class="control">
            <label for="neon-intensity-control">ネオンの光の強さ</label>
            <input id="neon-intensity-control" data-param="neonIntensity" type="number" step="any" />
          </div>
          <div class="control">
            <label for="neon-white-control">ネオンの白への寄せ</label>
            <input id="neon-white-control" data-param="neonWhite" type="number" step="any" />
          </div>
          <div class="control">
            <label for="neon-core-mix-control">ネオンの芯の混ぜ</label>
            <input id="neon-core-mix-control" data-param="neonCoreMix" type="number" step="any" />
          </div>
          <div class="control">
            <label for="neon-core-control">ネオンの芯の鋭さ</label>
            <input id="neon-core-control" data-param="neonCore" type="number" step="any" />
          </div>
          <!-- P349(issue #665、計画 c32 の §3.1・§3.2・§5.1): 光彩(暈)と照らし。丸のネオンで効く(帯の光彩は後の項目)。上限なし
               (定義域の守りは描き手)。広がりは CSS px、解像度は放射の target の縦横を割る数。 -->
          <div class="control">
            <label for="glow-strength-control">光彩の強さ</label>
            <input id="glow-strength-control" data-param="glowStrength" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glow-blend-control">光彩の混ぜ</label>
            <select id="glow-blend-control" data-param="glowBlend"></select>
          </div>
          <div class="control">
            <label for="glow-illum-control">光彩の照らしの強さ</label>
            <input id="glow-illum-control" data-param="glowIllum" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glow-radius-control">光彩の広がり</label>
            <input id="glow-radius-control" data-param="glowRadius" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glow-scale-control">光彩の解像度</label>
            <input id="glow-scale-control" data-param="glowScale" type="number" step="any" />
          </div>
`}],fiber:[{slot:`material`,html:`
          <!-- P352(issue #666): 光ファイバーのつまみ(素材が光ファイバーのときだけ効く。影の透けの外は断面が丸のときだけ)。 -->
          <div class="control">
            <label for="fiber-tint-control">光ファイバーの胴の染め</label>
            <input id="fiber-tint-control" data-param="fiberTint" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-rim-control">光ファイバーの縁の照り</label>
            <input id="fiber-rim-control" data-param="fiberRim" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-leak-control">光ファイバーの曲がりの漏れ</label>
            <input id="fiber-leak-control" data-param="fiberLeak" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-bend-radius-control">光ファイバーの漏れの臨界の半径</label>
            <input id="fiber-bend-radius-control" data-param="fiberBendRadius" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-leak-width-control">光ファイバーの漏れの幅</label>
            <input id="fiber-leak-width-control" data-param="fiberLeakWidth" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-shadow-clear-control">光ファイバーの影の透け</label>
            <input id="fiber-shadow-clear-control" data-param="fiberShadowClear" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-exit-control">光ファイバーの出口の光</label>
            <input id="fiber-exit-control" data-param="fiberExit" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-exit-width-control">光ファイバーの出口の光の幅</label>
            <input id="fiber-exit-width-control" data-param="fiberExitWidth" type="number" step="any" />
          </div>
`}]},Bi=[[`bezier`,`ベジェ`],[`catenary`,`懸垂線`],[`arch`,`倒れるアーチ`],[`wire`,`張り`]],Vi=[[`する`,`し`],[`切る`,`切り`],[`足す`,`足し`],[`揃える`,`揃え`],[`削る`,`削り`],[`見せる`,`見せ`]];function Hi(e){for(let[t,n]of Vi)if(e.endsWith(t))return e.slice(0,e.length-t.length)+n;throw Error(`連用形の表に無い終わりの節: ${e}`)}var Ui=(e,t,n,r=[])=>({kind:e,end:t,joint:Hi(t),text:``,holds:n,selects:r}),G=(e,t,n=[])=>Ui(`config`,e,t,n),K=(e,t,n=[])=>Ui(`amount`,e,t,n),Wi=(e,t)=>({kind:`dim`,end:``,joint:``,text:e,holds:t,selects:[]}),q=e=>Number.isFinite(e)&&e>0;function Gi(e){let t=Ri(e.model);return Bi.find(([e])=>Ri(e)===t)?.[0]??`bezier`}var Ki=e=>e.printShow===`on`?`on`:`off`,qi=e=>e.threadShow===`off`?`off`:`on`,Ji=e=>e.section===`band`,Yi=e=>r(e.material)?e.material:`standard`,J=(e,t)=>Yi(e)===t,Xi=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,Zi=e=>e.glassMode===`scatter`?`scatter`:`absorb`,Y=e=>e.stitchLayout===`flow`?`flow`:e.stitchLayout===`stroke`?`stroke`:e.stitchLayout===`line`?`line`:`flat`,Qi=e=>e.linePlace===`corner`?`corner`:`even`,$i=e=>e.lineSource===`svg`?`svg`:`text`,ea=e=>e.strokeOver===`on`?`on`:`off`,ta=e=>e.strokeOverlap===`stack`?`stack`:`exclusive`,na=e=>e.strokeOverTrim===`off`?`off`:`on`,ra=e=>e.strokePhase===`off`?`off`:`on`,ia=e=>e.strokeTipFill===`off`?`off`:`on`,aa=e=>e.strokeTCut===`on`?`on`:`off`,oa=e=>e.strokeSource===`kanjivg`?`kanjivg`:`outline`,sa=e=>e.heightMode===`free`?`free`:`gap`,ca=e=>e.stretchOrder!==`together`,la=e=>Number.isFinite(e.stretchPull)?e.stretchPull:H.stretchPull,ua=e=>Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:H.stretchPullDelay,da=e=>e.stretchMode!==`absolute`,fa=e=>e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,pa=e=>fa(e)===`speed`,ma=e=>fa(e)===`smooth`,ha=e=>e.stretchGroup===`section`,X=[Wi(`WebGL で描くときだけ効く`,({webgl:e})=>e!==!1)],ga=G(`断面を帯にする`,({params:e})=>Ji(e),[`section`]),_a=G(`断面を丸にする`,({params:e})=>!Ji(e),[`section`]),va=G(`素材をガラス以外にする`,({params:e})=>!J(e,`glass`),[`material`]),ya={kind:`config`,end:``,joint:``,text:`標準の素材には照りが無いので効かない(シルク・ゴムは素材の鋭さのつまみが効く)`,holds:()=>!1,selects:[]},ba=K(`伸びを 0 より大きくする`,({params:e})=>q(e.stretch)),xa=[G(`形を張りにする`,({params:e})=>Gi(e)===`wire`,[`model`]),ba],Sa=K(`たわみの上限を 0 より大きくする`,({params:e})=>q(e.wireSmax)),Ca=[...xa,Sa],wa=[...xa,K(`輪の傾きか重力と布の角を 0 より大きくする`,({params:e})=>q(e.twist)||q(e.gravityBeta)),K(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>q(e.twist)||q(e.wireSmax))],Ta=[...xa,K(`重力と布の角を 90° より小さくする`,({params:e})=>e.gravityBeta<Math.PI/2-1e-9),Sa],Ea=[...X,G(`下絵を見せる`,({params:e})=>Ki(e)===`on`,[`printShow`])],Da=[G(`縫い目の敷き方を線に沿う以外にする`,({params:e})=>Y(e)!==`line`,[`stitchLayout`])],Oa=[G(`縫い目の敷き方を線に沿うにする`,({params:e})=>Y(e)===`line`,[`stitchLayout`])],ka=[...Oa,G(`線の出どころを SVG の線にする`,({params:e})=>$i(e)===`svg`,[`lineSource`])],Aa=[...Ea,...ka,Wi(`SVG の線で縫えたときだけ効く。今は字の輪郭で縫っている`,e=>e.lineSourceDrawn!==`text`)],ja=[...Oa,G(`針の落とし方を角に合わせるにする`,({params:e})=>Qi(e)===`corner`,[`linePlace`])],Ma=[G(`縫い目の敷き方を流れにする`,({params:e})=>Y(e)===`flow`,[`stitchLayout`])],Na=[G(`縫い目の敷き方を流れか画にする`,({params:e})=>{let t=Y(e);return t===`flow`||t===`stroke`},[`stitchLayout`])],Z=[G(`縫い目の敷き方を画にする`,({params:e})=>Y(e)===`stroke`,[`stitchLayout`])],Pa=[...Z,G(`交わりの重ねを重ねるにする`,({params:e})=>ta(e)===`stack`,[`strokeOverlap`])],Fa=[...Z,G(`交わりの重ねを重ねるにするか交わりの上の画を削る`,({params:e})=>ta(e)===`stack`||na(e)===`on`,[`strokeOverlap`,`strokeOverTrim`])],Ia=[...Z,G(`交わりの重ねを重ねないにする`,({params:e})=>ta(e)!==`stack`,[`strokeOverlap`]),K(`画の向きのぼかしを Infinity にする`,({params:e})=>e.strokeSigma===1/0)],La=[...Ia,G(`画の糸の並びを揃える`,({params:e})=>ra(e)===`on`,[`strokePhase`])],Ra=[...La,G(`先端に糸を足す`,({params:e})=>ia(e)===`on`,[`strokeTipFill`])],za=[...Z,G(`T 字・角で画の受け持ちを切る`,({params:e})=>aa(e)===`on`,[`strokeTCut`])],Q=[...Z,G(`画の出どころを書き順のデータにする`,({params:e})=>oa(e)===`kanjivg`,[`strokeSource`])],Ba=e=>Y(e.params)===`stroke`&&oa(e.params)===`kanjivg`?`書き順のデータの無い字にだけ効く`:null,Va=[G(`時間の決め方をなめらかにする`,({params:e})=>ma(e),[`stretchTiming`])],Ha=[_a,...X],Ua=[...Ha,K(`撚りの濃さを 0 より大きくする`,({params:e})=>q(e.ply))],Wa=[...Ua,G(`撚りの表し方を溝の凹凸にする`,({params:e})=>e.plyMode===`normal`,[`plyMode`])],Ga=[...Wa,G(`溝の形を切れ込みにする`,({params:e})=>e.plyProfile===`notch`,[`plyProfile`])],Ka=[...X,G(`素材をゴムにする`,({params:e})=>J(e,`rubber`),[`material`])],qa=[...X,G(`素材をネオンにする`,({params:e})=>J(e,`neon`),[`material`])],Ja=(e,t)=>Number.isFinite(e)?e:t,Ya=[...qa,K(`ネオンの光の強さを 1 より大きくする`,({params:e})=>Ja(e.neonIntensity,H.neonIntensity)>1)],Xa=[...qa,K(`ネオンの芯の混ぜを 0 より大きくする`,({params:e})=>Ja(e.neonCoreMix,H.neonCoreMix)>0)],Za=[...qa,_a],Qa=[...Za,G(`光彩の混ぜを寄せ以外にする`,({params:e})=>e.glowBlend!==`tint`,[`glowBlend`])],$a=e=>Ja(e.glowStrength,H.glowStrength),eo=[...Za,K(`光彩の強さか光彩の照らしの強さを 0 より大きくする`,({params:e})=>$a(e)>0||Ja(e.glowIllum,H.glowIllum)>0),K(`光彩の強さを 0 より大きくするか光彩の混ぜを寄せ以外にする`,({params:e})=>$a(e)>0||e.glowBlend!==`tint`,[`glowBlend`])],to=[...X,G(`素材を光ファイバーにする`,({params:e})=>J(e,`fiber`),[`material`])],no=[...to,_a],ro=[...no,K(`光ファイバーの曲がりの漏れを 0 より大きくする`,({params:e})=>Ja(e.fiberLeak,H.fiberLeak)>0)],$=[...X,G(`素材をガラスにする`,({params:e})=>J(e,`glass`),[`material`])],io=[...$,G(`ガラスの分光の作り方を照りのずらしにする`,({params:e})=>Xi(e)===`shift`,[`glassDispersionMode`])],ao=[...$,ga],oo=[...ao,G(`ガラスの透け方を散乱にする`,({params:e})=>Zi(e)===`scatter`,[`glassMode`])],so=[ga,G(`素材をガラス以外にする`,e=>!(e.webgl!==!1&&J(e.params,`glass`)),[`material`])],co=[...$,_a],lo=[...X,ga],uo=[...X,G(`素材をシルクにする`,({params:e})=>J(e,`silk`),[`material`])],fo=K(`ガラスの影の透けを 1 より小さくする`,({params:e})=>!J(e,`glass`)||!(Number.isFinite(e.glassShadowClear)&&e.glassShadowClear>=1),[`material`]),po=Wi(`光ファイバー以外の素材でだけ効く。光ファイバーの毛は後の項目`,({params:e})=>!J(e,`fiber`)),mo=[...X,po],ho=K(`毛羽の量を 0 より大きくする`,({params:e})=>q(e.fuzzAmount)),go=[...mo,ho],_o=[...go,fo],vo=K(`影の強さを 0 より大きくする`,({params:e})=>q(e.shadowStrength)),yo=K(`光源の大きさを 0 より大きくする`,({params:e})=>q(e.lightSize)),bo=[_a,...X,va,vo],xo=[...bo,yo],So=[..._o,K(`毛の影の強さを 0 より大きくする`,({params:e})=>q(e.fuzzShadow)),vo],Co=[...So,yo],wo=X,To=`伸びの順を順番にする`,Eo=G(To,({params:e})=>ca(e),[`stretchOrder`]),Do=G(`時間の決め方を一定の時間にする`,({params:e})=>fa(e)===`duration`,[`stretchTiming`]),Oo={printShow:X,printColor:Ea,printOpacity:Ea,angle:Da,pitch:Da,step:Da,minLen:Da,gravityBeta:Ca,twist:[K(`伸びを 0 より大きくする`,({params:e})=>Gi(e)!==`wire`||q(e.stretch),[`model`])],align:wa,gravityAlpha:Ta,wireSmax:xa,wireLref:Ca,alignScale:[...wa,K(`向きの揃いを 0 より大きくする`,({params:e})=>q(e.align))],phiMax:[G(`形をベジェか倒れるアーチにする`,({params:e})=>{let t=Gi(e);return t===`bezier`||t===`arch`},[`model`]),ba],p:[G(`形を懸垂線か倒れるアーチにする`,({params:e})=>{let t=Gi(e);return t===`catenary`||t===`arch`},[`model`])],phiRef:[G(`形を懸垂線以外にする`,({params:e})=>Gi(e)!==`catenary`,[`model`]),ba,K(`倒れの上限を 0 より大きくする`,({params:e})=>Gi(e)===`wire`||q(e.phiMax),[`model`]),K(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>Gi(e)!==`wire`||q(e.twist)||q(e.wireSmax),[`model`])],ply:Ha,lightSize:X,lightAzimuth:[K(`光の高さを 90° より小さくする`,({params:e})=>e.elevation<Math.PI/2-1e-9)],shadowCoreDownscale:bo,shadowPenumbraDownscale:xo,plyPitch:Ua,plySlope:Ua,plyContrast:Ua,plyMode:Ua,plyProfile:Wa,plyGain:Wa,plyNotch:Ga,shininess:[...X,ya],material:X,heightMode:Da,heightMax:[G(`縫い目の敷き方を線に沿うにするか高さの決め方を上限で抑えるにする`,({params:e})=>Y(e)===`line`||sa(e)===`free`,[`stitchLayout`,`heightMode`])],flowSigma:Ma,flowCoherence:Na,flowStop:Na,flowTurn:Na,flowSplit:Na,strokePrune:Z,strokeMerge:Z,strokeJoin:Z,strokeReach:Z,strokeOver:Z,strokeRow:Z,strokeSigma:Z,strokeOverlap:Z,strokeOverlapBend:Fa,strokeOverlapBack:Fa,strokeOverlapPress:Pa,strokeOverTrim:Z,strokePhase:Ia,strokePhaseAngle:La,strokeEdgeInset:La,strokePhaseSpread:La,strokePhaseStretch:La,strokeTipFill:La,strokeTipGap:Ra,strokeTipStop:Ra,strokeTCut:Z,strokeTBack:za,strokeCornerMinSep:za,strokeRunLen:Z,lineStitch:Oa,lineGap:Oa,lineMinLength:Oa,linePlace:Oa,lineCornerAngle:ja,lineCornerWindow:ja,lineSource:Oa,lineSvgSize:ka,lineFlatten:ka,lineCloseGap:ka,printWidth:Aa,strokeSource:Z,strokeFoldBend:Q,strokeTurnMax:Q,strokeFoldWindow:Q,strokeFoldMinBox:Q,strokeFitGlobalIter:Q,strokeFitGlobalReach:Q,strokeFitSearch:Q,strokeFitSearchCost:Q,strokeFitStrokeIter:Q,strokeFitStrokeReach:Q,strokeFitAngle:Q,strokeFitSnapIter:Q,strokeFitSnapReach:Q,strokeFitSmooth:Q,strokeFitTip:Q,strokeFitJoinReach:Q,strokeFitJoinBand:Q,strokeFitCrossTol:Q,mergeGap:[G(`縫い目の敷き方を平行にする`,({params:e})=>Y(e)===`flat`,[`stitchLayout`])],shadowRatio:[...Da,G(`高さの決め方を隙間で抑えるにする`,({params:e})=>sa(e)===`gap`,[`heightMode`])],neonIntensity:qa,neonWhite:Ya,neonCoreMix:qa,neonCore:Xa,glowStrength:Za,glowBlend:Za,glowIllum:Qa,glowRadius:eo,glowScale:eo,fiberTint:no,fiberRim:no,fiberLeak:no,fiberBendRadius:ro,fiberLeakWidth:ro,fiberShadowClear:to,fiberExit:no,fiberExitWidth:no,silkGloss:uo,silkSharpness:uo,silkShift:uo,silkStreak:uo,silkDim:uo,rubberGloss:Ka,rubberSharpness:Ka,rubberRim:Ka,glassColor:ao,bandFront:so,bandBack:so,glassTint:$,glassMode:ao,glassHaze:oo,glassEdge:$,glassMirror:$,glassGloss:$,glassSharpness:$,glassEta:$,glassDispersion:$,glassSecondGloss:$,glassSecondWidth:$,glassDispersionMode:$,glassSecondShift:io,glassShadowClear:$,glassCausticGain:co,glassCausticSamples:co,glassCausticBend:co,fuzzAmount:mo,fuzzLength:go,fuzzCurl:go,fuzzLean:go,fuzzWidth:go,fuzzOpacity:go,fuzzRootDark:go,fuzzTolerance:go,fuzzShadow:_o,fuzzShadowDownscale:So,fuzzShadowTolerance:So,fuzzShadowTaps:Co,fuzzFlowReach:go,fuzzHoleWindow:go,glassHairLayerAbove:[...$,ho],bandThickness:lo,width:[K(`毛羽の量を 0 より大きくする`,({params:e})=>!Ji(e)||q(e.fuzzAmount),[`section`,`material`])],threadColor:[_a],bandWidth:[ga],cameraDragTilt:wo,cameraDragTurn:wo,cameraWheelZoom:wo,cameraFov:X,threadWiden:X,threadMinRadius:X,tuckRatio:X,stretchDuration:[Do,G(`伸びの順を同時にする`,({params:e})=>!ca(e),[`stretchOrder`])],stretchLineDuration:[Do,Eo],stretchSpeed:[G(`時間の決め方を同じ速さにする`,({params:e})=>fa(e)!==`duration`,[`stretchTiming`]),G(To,({params:e})=>!ma(e)||ca(e),[`stretchTiming`,`stretchOrder`]),K(`引かれの強さを 0 より大きくする`,({params:e})=>!ma(e)||la(e)>0),K(`引かれの遅れを 0 より大きくする`,({params:e})=>!ma(e)||ua(e)>0)],stitchStyle:[...Da,Eo],stretchPull:[Eo],stretchPullDelay:[Eo,K(`引かれの強さを 0 より大きくする`,({params:e})=>la(e)>0)],stretchSmoothAccel:Va,stretchSmoothDecay:Va,stretchSmoothSnap:Va,stretchSectionLag:[G(`再生の区切りを区画ごとにする`,({params:e})=>ha(e),[`stretchGroup`])],stretchUnit:[G(`伸びの測り方を絶対値にする`,({params:e})=>!da(e),[`stretchMode`])]};function ko(e,t){let n=zo(e);if(!n)return null;let r=Jo(t);return n.find(e=>!e.holds(r))??null}function Ao(e){if(e.length===0)return``;let t=e[e.length-1];return[...e.slice(0,-1).map(e=>`${e.joint}、`),`${t.end}と`].join(``)}function jo(e,t){let n=zo(e);if(!n)return null;let r=Jo(t),i=n.find(e=>!e.holds(r))??null;if(i===null)return null;if(i.kind===`dim`)return i.text;let a=n.filter(e=>e.kind!==`dim`&&!e.holds(r)),o=a.find(e=>e.end===``);return o?o.text:`${Ao(a)}効く`}var Mo=new Set([`shininess`]);function No(e,t){let n={params:t,webgl:void 0};return(zo(e)??[]).filter(e=>e.kind!==`dim`&&!e.holds(n))}function Po(e,t,n,r=[]){let i=new Set,a=qo(e);for(let e of Ho(r)){let r=No(e,a);r.length!==0&&(r.some(e=>e.kind===`config`)||n.kind===`all`||n.kind===`select`&&zo(e).some(e=>e.selects.includes(n.key))||t.has(e))&&i.add(e)}return i}function Fo(e,t,n=[]){let r=new Map,i=qo(e);for(let e of Ho(n)){if(!t.has(e)||Mo.has(e))continue;let n=No(e,i),a=n.map(e=>e.end).join(`\0`),o=r.get(a)??{missing:n,keys:[]};o.keys.push(e),r.set(a,o)}return[...r.values()].map(({missing:e,keys:t})=>({text:`${Ao(e)}、${t.length} 個出る`,keys:t}))}var Io=`ネオンでは影にだけ効く`,Lo=`ネオンでは影と糸の高さにだけ効く`,Ro={shade:e=>e.webgl!==!1&&J(e.params,`glass`)?`ガラスでは影にだけ効く`:e.webgl!==!1&&J(e.params,`neon`)?Io:null,lightAzimuth:e=>e.webgl!==!1&&J(e.params,`neon`)?Io:null,elevation:e=>e.webgl!==!1&&J(e.params,`neon`)?Y(e.params)!==`line`&&sa(e.params)===`gap`?Lo:Io:null,material:e=>e.materialNote??null,fuzzAmount:e=>q(e.params.fuzzAmount)?e.hairNote??null:null,glassHairLayerAbove:e=>J(e.params,`glass`)&&q(e.params.fuzzAmount)?e.glassHairLayerNote??null:null,stitchLayout:e=>Y(e.params)===`flat`?null:e.stitchLayoutNote??null,lineSource:e=>Y(e.params)===`line`?e.lineSourceNote??null:null,strokeOverlap:e=>Y(e.params)===`stroke`?e.strokeOverlapNote??null:null,strokeSource:e=>Y(e.params)===`stroke`&&oa(e.params)===`kanjivg`?e.strokeSourceNote??null:null,strokePrune:Ba,strokeMerge:Ba,strokeJoin:Ba,strokeRow:Ba,glassDispersionMode:e=>e.webgl!==!1&&J(e.params,`glass`)&&!Ji(e.params)&&Xi(e.params)===`plate`?`平行な板は断面が帯のときだけ効く。断面が丸のときは跳ね返りの屈折で描く`:null,stretchGroup:e=>e.webgl!==!1&&J(e.params,`fiber`)&&!Ji(e.params)&&Ja(e.params.fiberExit,H.fiberExit)>0?`光ファイバーでは出口の数も変える`:null,stretchSpeed:e=>ma(e.params)?`なめらかでは、縫い目の動きの重なりにだけ効く`:null};function zo(e){let t=Oo[e];if(t)return t;let n=i(e);if(n!==null)return u(n)?d(n)?.ui?.dependencies[e]:Vo(n)}var Bo=new Map;function Vo(t){let n=Bo.get(t);if(!n){let r=e.find(e=>e.name===t).label;n=[...X,G(`素材を${r}にする`,({params:e})=>Yi(e)===t,[`material`])],Bo.set(t,n)}return n}function Ho(t=[]){let n=Object.keys(Oo),r=new Map;e.forEach((a,o)=>{let s=d(a.name)?.ui,c=s?Object.keys(s.dependencies):u(a.name)?[]:t.filter(e=>i(e)===a.name),l=[...new Set(c)].filter(e=>!(e in Oo));if(l.length===0)return;let f=n.length;for(let t of e.slice(o+1)){let e=n.findIndex(e=>i(e)===t.name);if(e>=0){f=e;break}}r.set(f,[...r.get(f)??[],...l])});let a=[];for(let e=0;e<=n.length;e++)a.push(...r.get(e)??[]),e<n.length&&a.push(n[e]);return a}var Uo=e.map(e=>e.name),Wo=null;function Go(){let e=s();if(Wo?.version===e)return Wo;let t={};for(let[e,n]of Object.entries(H))i(e)!==null&&(t[e]=n);for(let e of f(Uo))Object.assign(t,e.ui?.defaults);return Wo={version:e,values:t,keys:Object.keys(t)},Wo}var Ko=new WeakMap;function qo(e){let t=s(),n=Ko.get(e);if(n&&n.version===t&&n.added.every(t=>!(t in e)))return n.filled;let{values:r,keys:i}=Go(),a=e,o=i.filter(e=>!(e in a)),c=e;if(o.length>0){let t=Object.create(e);for(let e of o)t[e]=r[e];c=t}return Ko.set(e,{version:t,filled:c,added:o}),c}var Jo=e=>{let t=qo(e.params);return t===e.params?e:{...e,params:t}};function Yo(e){let t=Ro[e];if(t)return t;let n=i(e);return n===null?void 0:d(n)?.ui?.notices?.[e]}function Xo(e,t){let n=Yo(e);return n?n(Jo(t)):null}var Zo=e=>Yo(e)!==void 0;function Qo(e){let t=null,n=()=>t??=Object.keys(H).filter(t=>i(t)===e);return{get keys(){return n()},get defaults(){let e=H;return Object.fromEntries(n().map(t=>[t,e[t]]))},normalize:t=>Nr[e]?.(t)??{},style:(t,n)=>v[e]?.(t,n),get panels(){return zi[e]??[]},get dependencies(){let e=Oo;return Object.fromEntries(n().flatMap(t=>e[t]?[[t,e[t]]]:[]))}}}var $o=e=>e.shadowClear,es={glass:{shadowClear:$o,tablePlay:!1,cameraFast:!1},fiber:{shadowClear:$o,roundHair:!1,flow:!0}},ts={glass:{warmScatter:e=>e.band?.glassMode===`scatter`}};for(let{name:t}of e){if(n.includes(t))continue;let e=es[t],r=ti[t],i=ts[t];c({name:t,...e?{traits:e}:{},...r?{hair:{sheen:r}}:{},...i?{band:i}:{},ui:Qo(t)})}export{vn as $,ra as A,p as At,Ai as B,ua as C,$e as Ct,ea as D,C as Dt,Y as E,le as Et,fa as F,d as Ft,Lr as G,Xr as H,Ri as I,e as It,Sr as J,Nr as K,Oi as L,t as Lt,aa as M,u as Mt,ia as N,l as Nt,na as O,S as Ot,qi as P,c as Pt,bn as Q,Di as R,r as Rt,Ki as S,me as St,Yi as T,Ke as Tt,ei as U,ii as V,$r as W,Er as X,kr as Y,Tr as Z,Qi as _,Rt as _t,jo as a,Yn as at,Xo as b,ge as bt,Zi as c,hn as ct,Fo as d,sn as dt,Dn as et,da as f,rn as ft,pa as g,Wt as gt,ma as h,Gt as ht,G as i,An as it,oa as j,h as jt,ta as k,x as kt,Zo as l,cn as lt,ca as m,Kt as mt,X as n,On as nt,Xi as o,_n as ot,ha as p,Ht as pt,H as q,K as r,Jn as rt,ko as s,gn as st,Bi as t,En as tt,sa as u,on as ut,$i as v,zt as vt,la as w,Je as wt,zo as x,_e as xt,Po as y,he as yt,ki as z,i as zt};