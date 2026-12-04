(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(t){return Array.isArray(t)?t.map(e):typeof t==`object`&&t?Object.fromEntries(Object.entries(t).map(([t,n])=>[t,e(n)])):t}var t=new Set([`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`]),n=new Set([`heightMax`,`flowTurn`,`flowSplit`,`lineStitch`,`lineGap`,`lineFlatten`,`lineCloseGap`,`strokeSigma`,`strokePrune`,`strokeRow`,`strokeOverlapBend`,`strokeTurnMax`,`strokeFitCrossTol`]);function r(e,t){return Number.isFinite(t)||t===1/0&&n.has(e)}function i(n,i){let a=e(i),o=new URLSearchParams(n.startsWith(`?`)?n.slice(1):n);for(let e of Object.keys(i)){if(t.has(String(e))||!o.has(String(e)))continue;let n=o.get(String(e));if(n===null)continue;let s=i[e];if(typeof s==`string`)a[e]=n;else if(typeof s==`number`&&n.trim()!==``){let t=Number(n);r(String(e),t)&&(a[e]=t)}}return a}function a(e,t,n,r){return r*(e-t)*Math.tan(n)}var o=[{x:1,y:0},{x:Math.SQRT1_2,y:Math.SQRT1_2},{x:0,y:1},{x:-Math.SQRT1_2,y:Math.SQRT1_2},{x:-1,y:0},{x:-Math.SQRT1_2,y:-Math.SQRT1_2},{x:0,y:-1},{x:Math.SQRT1_2,y:-Math.SQRT1_2}];function s(e){let t=Number.isFinite(e)?e:5*Math.PI/4,n=t/(Math.PI/4),r=Math.round(n);return Math.abs(n-r)<1e-9?{...o[(r%8+8)%8]}:{x:Math.cos(t),y:Math.sin(t)}}function c(e){return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function l(e,t,n){let r=c(e),i=c(t);return`#${r.map((e,t)=>Math.round(e+n*(i[t]-e))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function u(e){let t=e.threadColor.toLowerCase();return{background:e.background,width:e.width,ply:e.ply,shade:e.shade,plyPitch:e.plyPitch,plySlope:e.plySlope,shininess:e.shininess,plyContrast:e.plyContrast,...e.plyMode===`normal`?{plyNormal:{profile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,gain:e.plyGain,notch:e.plyNotch}}:{},light:{dir:s(e.lightAzimuth),elevation:e.elevation,...e.lightSize!==0&&e.lightSize!==void 0?{size:e.lightSize}:{}},...e.section===`band`?{band:{width:e.bandWidth,front:e.bandFront,back:e.bandBack,thickness:e.bandThickness,...e.material===`glass`?{glassColor:e.glassColor}:{},...e.material===`glass`&&e.glassMode===`scatter`?{glassMode:`scatter`,glassHaze:e.glassHaze}:{}}}:{},...e.material===`silk`?{material:{name:`silk`,gloss:e.silkGloss,sharpness:e.silkSharpness,shift:e.silkShift,dim:e.silkDim,streak:e.silkStreak}}:e.material===`rubber`?{material:{name:`rubber`,gloss:e.rubberGloss,sharpness:e.rubberSharpness,rim:e.rubberRim}}:e.material===`glass`?{material:{name:`glass`,tint:e.glassTint,edge:e.glassEdge,mirror:e.glassMirror,gloss:e.glassGloss,sharpness:e.glassSharpness,eta:e.glassEta,dispersion:e.glassDispersion,secondGloss:e.glassSecondGloss,secondWidth:e.glassSecondWidth,dispersionMode:e.glassDispersionMode,secondShift:e.glassSecondShift,shadowClear:e.glassShadowClear,causticGain:e.glassCausticGain,causticSamples:e.glassCausticSamples,causticBend:e.glassCausticBend}}:{},...Number.isFinite(e.fuzzAmount)&&e.fuzzAmount>0?{fuzz:{amount:e.fuzzAmount,length:e.fuzzLength,curl:e.fuzzCurl,lean:e.fuzzLean,width:e.fuzzWidth,opacity:e.fuzzOpacity,gloss:e.fuzzGloss,sharpness:e.fuzzSharpness,rootDark:e.fuzzRootDark,tolerance:e.fuzzTolerance,shadow:e.fuzzShadow,shadowDownscale:e.fuzzShadowDownscale,shadowTolerance:e.fuzzShadowTolerance,shadowTaps:e.fuzzShadowTaps,flowReach:e.fuzzFlowReach,holeWindow:e.fuzzHoleWindow}}:{},shadow:{strength:e.shadowStrength,penumbraDownscale:e.shadowPenumbraDownscale,coreDownscale:e.shadowCoreDownscale},layers:[{color:t,widthRatio:1,offsetRatio:0},{color:l(t,`#ffffff`,.3),widthRatio:.6,offsetRatio:.12},{color:l(t,`#ffffff`,.8),widthRatio:.22,offsetRatio:.22}]}}function d(e,n){let r=new URLSearchParams;for(let i of Object.keys(n)){let a=n[i];t.has(i)||typeof a!=`string`&&typeof a!=`number`||e[i]===a||r.set(i,String(e[i]))}return r.toString()}var f=Math.PI/2,p=Math.PI/2,m=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),h=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),g=12,_=2e-14,v=new Float64Array(2),y=1e8,b=.001;function x(e,t,n,r,i,a,o,s){let c=6*a*(1-a),l=3*(1-2*a),u=e*c,d=t*c+n*r*l,f=n*i*l,p=Math.hypot(u,d,f);v[0]+=o*p,s&&p>0&&(v[1]+=o*((t*c*r*l+n*l*l)/p))}var S=new Float64Array(16),C=new Float64Array(16);for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++)S[2*e+n]=.5*(1+t*m[e]),C[2*e+n]=h[e]*.5;var w=new Float64Array(16),T=new Float64Array(16),E=1e-4;function D(e,t,n,r,i){let a=n*r;if(!(a>0))return!1;let o=.5+t/(2*(a+Math.hypot(a,t))),s=Math.hypot(e*6*o*(1-o),n*i*3*(1-2*o)),c=Math.abs(6*t*(1-2*o)-6*a),l=Math.max(b,s/(c*r));if(!(l<y))return!1;let u=Math.asinh(-o/l),d=Math.asinh((1-o)/l)-u;for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++){let r=u+d*.5*(1+t*m[e]);w[2*e+n]=o+l*Math.sinh(r),T[2*e+n]=h[e]*.5*l*d*Math.cosh(r)}return!0}function O(e,t,n,r,i,a,o,s,c){v[0]=0,v[1]=0,c&&(c.quad+=16);for(let c=0;c<16;c++)x(e,t,n,r,i,o[c],s[c],a)}function k(e,t,n){return O(e.b.x-e.a.x,e.b.y-e.a.y,4*t/3,0,1,!1,S,C,n),v[0]}function A(e,t){return k(e,t)}function j(e,t,n,r,i){let a=4*t.H/3;if(n===0&&!(r>0))return a;let o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s),l=(t.L0===void 0?k(e,t.H,t.work):t.L0)*(1+n),u=Math.max(a,Math.sqrt(Math.max(0,l*l-c*c))),d=D(o,s,u,r,i),f=!1;for(let e=0;e<g;e++){O(o,s,u,r,i,!0,d?w:S,d?T:C,t.work),t.work&&(t.work.newton+=1);let e=v[0]-l;if(!f&&Math.abs(e)<=E*l)f=!0,d=D(o,s,u,r,i);else if(Math.abs(e)<=_*l)break;let n=u-e/v[1];u=Number.isFinite(n)&&n>=a?n:(u+a)*.5}return u}function M(e,t){let n=e===0?0:Math.min(p,t.phiMax)*Math.min(1,e/t.eRef);return t.tau===void 0||t.tau===0?Math.min(p,n):Math.min(p,Math.max(0,n+t.tau))}function N(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=M(n,t),i=Math.sin(r),a=Math.cos(r),o=j(e,t,n,i,a),s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=o*i,u=o*a,d=t.n-1,f=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)f[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)f[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n*2<=d?n/d:1-(d-n)/d,r=t*t,i=3*r-2*r*t,a=3*t*(1-t);f[n]={x:e.a.x+s*i,y:e.a.y+c*i+l*a,z:u*a}}return f}function P(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=M(i,t),o=Math.sin(a),s=Math.cos(a),c=j(e,t,i,o,s),l=e.b.x-e.a.x,u=e.b.y-e.a.y,d=c*o,f=c*s,p=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i*2<=p?i/p:1-(p-i)/p,r=t*t,o=3*r-2*r*t,s=3*t*(1-t);n[a]=e.a.x+l*o,n[a+1]=e.a.y+u*o+d*s,n[a+2]=f*s}}}var F=.45,I=.0025,ee=.3,L=.1,R=1e-12,z={alpha:Math.PI/2,beta:0},B=12,V=2e-13,H=1e-10,te=16384,U=1024,W=te;function ne(e){let t=Number.isFinite(e)&&e>0?Math.max(te,2*Math.ceil(e)):te;t!==W&&(W=t,G(et,t),G(ft,t))}function G(e,t){for(;e.size>=t;){let t=e.keys().next().value;if(t===void 0)return;e.delete(t)}}var re={light:{dir:{x:0,y:0},elevation:Math.PI/2},width:0},K=[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],ie=[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096],q=K.length*2,ae=new Float64Array(q),oe=new Float64Array(q),J=new Float64Array(q),se=new Float64Array(q);for(let e=0,t=0;e<K.length;e++)for(let n of[-1,1]){let r=.5*(1+n*K[e]);ae[t]=ie[e]*.5,oe[t]=6*r*(1-r),J[t]=3*(1-2*r),se[t]=32*r*(1-r)*(1-2*r),t+=1}var ce=new Float64Array(33),le=new Float64Array(33),ue=new Float64Array(33);for(let e=0;e<=32;e++){let t=e/32,n=t*t;ce[e]=3*n-2*n*t,le[e]=3*t*(1-t),ue[e]=16*n*(1-t)*(1-t)}var de=new Int32Array(33);for(let e=0;e<=32;e++){let t=32-e;de[e]=t<e&&Object.is(le[t],le[e])&&Object.is(ue[t],ue[e])?t:e}var fe=new Float64Array(33),pe=new Float64Array(33),me=new Float64Array(33),he=new Float64Array(33),Y=new Float64Array(q),ge=new Float64Array(q),_e=new Float64Array(q),ve=new Float64Array(q),ye=new Float64Array(q),be=new Float64Array(q),xe=new Float64Array(q),Se=new Float64Array(q),Ce=0,we=0,Te=0,Ee=0;function De(){return{clamps:Ce,unconverged:we,bounds:Te,solutions:Ee}}function Oe(e){return e.a.x<e.b.x||e.a.x===e.b.x&&e.a.y<=e.b.y?e:{a:e.b,b:e.a}}function ke(e){return e.a.x>e.b.x||e.a.x===e.b.x&&e.a.y>e.b.y}function Ae(e){let{a:t,b:n}=Oe(e);return Math.sin(t.x*12.9898+t.y*78.233+n.x*37.719+n.y*19.913)}function je(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return 2*(n-Math.floor(n))-1}var Me=e=>e*e*e*(e*(e*6-15)+10);function Ne(e,t){let n=Math.floor(e),r=Math.floor(t),i=Me(e-n),a=Me(t-r),o=je(n,r),s=je(n+1,r),c=je(n,r+1),l=je(n+1,r+1),u=o+(s-o)*i;return u+(c+(l-c)*i-u)*a}function Pe(e,t){let n=Ae(e),r=t.align;if(r===void 0||!(r>0))return n;let i=Math.min(1,r),a=t.alignScale??60,o=(e.a.x+e.b.x)/2,s=(e.a.y+e.b.y)/2,c=Ne(o/a,s/a),l=1-i;return l*l*n+2*i*l*c+i*i}var Fe=e=>Number.isFinite(e)&&e>0?e:0,Ie=e=>e.eMax!==void 0&&Number.isFinite(e.eMax)&&e.eMax>2?e.eMax:2;function Le(e,t){let n=Fe(t.e);return n===0||t.twist===void 0||t.twist===0?0:Math.min(1,n/t.eRef)*t.twist*Pe(e,t)}var Re=e=>({...e,H:Math.abs(e.H),phiMax:0,tau:void 0,gravity:void 0});function ze(e,t,n,r){P(e,Re(t),n,r);let i=Le(e,t);if(i===0)return;let a=Oe(e),o=a.b.x-a.a.x,s=a.b.y-a.a.y,c=Math.hypot(o,s),l=c===0?0:-s/c,u=c===0?0:o/c,d=Math.sin(i),f=Math.cos(i);for(let e=1;e<t.n-1;e++){let t=r+e*3,i=n[t+2];n[t]+=i*d*l,n[t+1]+=i*d*u,n[t+2]=i*f}}function Be(e){let t=Oe(e),n=t.b.x-t.a.x,r=t.b.y-t.a.y,i=Math.hypot(n,r);return{a:{x:t.a.x,y:t.a.y},dx:n,dy:r,D:i,cx:i===0?0:n/i,cy:i===0?0:r/i,nx:i===0?0:-r/i,ny:i===0?0:n/i}}function Ve(e,t,n,r,i,a){return Ue(e,t,Math.sin(t),Math.cos(t),n,Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i),a)}var He=new Float64Array(8);function Ue(e,t,n,r,i,a,o,s,c,l){let u=He;return We(u,0,e,t,n,r,i,a,o,s,c,l),{ux:u[1],uy:u[2],uz:u[3],gx:u[4],gy:u[5],gz:u[6],c:u[7]}}function We(e,t,n,r,i,a,o,s,c,l,u,d){let f=i*n.nx,p=i*n.ny,m=a,h=a*n.nx,g=a*n.ny,_=-i,v=s*n.cx+c*n.cy,y=s*h+c*g,b=l*(v*n.cx+y*h)+u*d*h,x=l*(v*n.cy+y*g)+u*d*g,S=l*y*_+u*d*_,C=Math.hypot(b,x,S);if(C>1&&(b/=C,x/=C,S/=C),r!==0&&S<0)S=0;else if(r!==0&&S>0){let e=1-Math.abs(r)/ee;if(e>0){let t=(1-e)*(b*h+x*g+S*_);b-=t*h,x-=t*g,S-=t*_}else{let e=b*n.nx+x*n.ny;b-=e*n.nx,x-=e*n.ny,S=0}}let w=r===0?o:Math.min(o,.75*a/Math.abs(i));e[t+1]=f,e[t+2]=p,e[t+3]=m,e[t+4]=b,e[t+5]=x,e[t+6]=S,e[t+7]=w}function Ge(e,t){for(let n=0;n<q;n++){let r=t.ux*J[n]+t.c*t.gx*se[n],i=t.uy*J[n]+t.c*t.gy*se[n],a=t.uz*J[n]+t.c*t.gz*se[n],o=e.dx*oe[n],s=e.dy*oe[n];ve[n]=o,ye[n]=s,be[n]=r,xe[n]=i,Se[n]=a,Y[n]=o*o+s*s,ge[n]=o*r+s*i,_e[n]=r*r+i*i+a*a}}function Ke(e,t,n=!1){let r=0,i=0;for(let t=0;t<q;t++){let a=ve[t]+e*be[t],o=ye[t]+e*xe[t],s=e*Se[t],c=n?Math.sqrt(Y[t]+2*e*ge[t]+e*e*_e[t]):Math.hypot(a,o,s);r+=ae[t]*c,i+=ae[t]*(n?ge[t]+e*_e[t]:a*be[t]+o*xe[t]+s*Se[t])/c}return t&&(t.quad+=16),[r,i]}function qe(e,t,n){return 4/3*N(e,{...Re(t),e:n,n:3})[1].z}var Je=new Float64Array(q),Ye=new Float64Array(q),Xe=new Float64Array(q);function Ze(e){for(let t=0;t<q;t++){let n=e.dx*oe[t],r=e.dy*oe[t];Je[t]=n,Ye[t]=r,Xe[t]=n*n+r*r}}function Qe(e,t,n,r){let i=n[r+1],a=n[r+2],o=n[r+3],s=n[r+7],c=s*n[r+4],l=s*n[r+5],u=s*n[r+6],d=2*t,f=t*t,p=0,m=0;for(let e=0;e<q;e++){let n=i*J[e]+c*se[e],r=a*J[e]+l*se[e],s=o*J[e]+u*se[e],h=Je[e],g=Ye[e],_=Xe[e],v=h*n+g*r,y=n*n+r*r+s*s,b=Math.sqrt(_+d*v+f*y);p+=ae[e]*b,m+=ae[e]*(v+t*y)/b}let h=t-(p-e)/m;return!Number.isFinite(h)||h<0||h>=t?t:Math.min(t,h+1e-10*Math.max(1,t))}function $e(e,t,n,r,i,a=n,o=!1){Ge(e,r);let s=a>0&&a<n,c=s?a:n,l=o?2:1;for(let e=0;e<l;e++){let r=o&&e===0,l=0,u=n;c=e===0&&s?a:n;for(let e=0;e<B;e++){let[e,n]=Ke(c,i,r);i&&(i.newton+=1);let a=e-t;if(Math.abs(a)<=(r?H:V)*t)return c;a>0?u=c:l=c;let o=c-a/n;c=Number.isFinite(o)&&o>l&&o<u?o:(l+u)/2}}return we+=1,c}var et=new Map;function tt(e,t,n,r){let i=Oe(e),a=t.gravity??z;return[i.a.x,i.a.y,i.b.x,i.b.y,t.H,t.p,t.L0,n,t.eRef,t.twist??0,a.alpha,a.beta,r,t.align??0,t.alignScale??60,t.lref??80].join(`|`)}function nt(e,t){let n=Fe(t.e),r=t.smax??.45;if(n===0||r===0)return;let i=t.work===void 0?tt(e,t,n,r):void 0;if(i!==void 0){let e=et.get(i);if(e!==void 0)return e}let a=Be(e),o=(t.L0??A(e,t.H))*(1+n),s=Le(e,t),c=Math.min(1,n/t.eRef)*r*Math.min(1,o/(t.lref??80));if(c===0)return;let l=t.gravity??z,u=Math.min(1,Math.max(-1,Pe(e,t)/L)),d=Ve(a,s,c,l.alpha,l.beta,u),f=qe(e,t,n),p={frame:a,radius:$e(a,o,f,d,t.work,f,!0),deflection:d};return Ee+=1,i!==void 0&&(G(et,W),et.set(i,p)),p}function rt(e,t,n,r,i){let{frame:a,radius:o,deflection:s}=i,c=t.n-1,l=ke(e);for(let i=0;i<t.n;i++){let u=r+i*3;if(i===0||i===t.n-1){let t=i===0?e.a:e.b;n[u]=t.x,n[u+1]=t.y,n[u+2]=0;continue}let d=l?c-i:i,f=d*2<=c?d/c:1-(c-d)/c,p=f*f,m=3*p-2*p*f,h=3*f*(1-f),g=16*p*(1-f)*(1-f);n[u]=a.a.x+a.dx*m+o*(h*s.ux+s.c*g*s.gx),n[u+1]=a.a.y+a.dy*m+o*(h*s.uy+s.c*g*s.gy),n[u+2]=o*(h*s.uz+s.c*g*s.gz)}}function it(e,t,n){let{frame:r,radius:i,deflection:a}=n,o=_t(e,t,Ie(t),re),s=t.n-1,c=ke(e),l=Array(t.n);for(let t=0;t<=s;t++){if(t===0||t===s){let n=t===0?e.a:e.b,r=n.x<o.minX?o.minX:n.x>o.maxX?o.maxX:n.x,i=n.y<o.minY?o.minY:n.y>o.maxY?o.maxY:n.y;(r!==n.x||i!==n.y)&&(Ce+=1),l[t]={x:r,y:i,z:0};continue}let n=c?s-t:t,u=n*2<=s?n/s:1-(s-n)/s,d=u*u,f=3*d-2*d*u,p=3*u*(1-u),m=16*d*(1-u)*(1-u),h=r.a.x+r.dx*f+i*(p*a.ux+a.c*m*a.gx),g=r.a.y+r.dy*f+i*(p*a.uy+a.c*m*a.gy),_=i*(p*a.uz+a.c*m*a.gz),v=h<o.minX?o.minX:h>o.maxX?o.maxX:h,y=g<o.minY?o.minY:g>o.maxY?o.maxY:g,b=_<0?0:_>o.maxZ?o.maxZ:_;(v!==h||y!==g||b!==_)&&(Ce+=1),l[t]={x:v,y,z:b}}return l}function at(e,t,n,r){let i=_t(e,t,Ie(t),re);for(let e=0;e<t.n;e++){let t=r+e*3,a=Math.min(i.maxX,Math.max(i.minX,n[t])),o=Math.min(i.maxY,Math.max(i.minY,n[t+1])),s=Math.min(i.maxZ,Math.max(0,n[t+2]));(a!==n[t]||o!==n[t+1]||s!==n[t+2])&&(Ce+=1),n[t]=a,n[t+1]=o,n[t+2]=s}}function ot(e,t,n){let r=_t(e,t,Ie(t),re);for(let e of n){let t=Math.min(r.maxX,Math.max(r.minX,e.x)),n=Math.min(r.maxY,Math.max(r.minY,e.y)),i=Math.min(r.maxZ,Math.max(0,e.z));(t!==e.x||n!==e.y||i!==e.z)&&(Ce+=1),e.x=t,e.y=n,e.z=i}}function st(e,t){let n=nt(e,t);if(!n){let n=N(e,Re(t)),r=Le(e,t);if(r!==0){let t=Be(e),i=Math.sin(r),a=Math.cos(r);for(let e=1;e<n.length-1;e++){let r=n[e].z;n[e].x+=r*i*t.nx,n[e].y+=r*i*t.ny,n[e].z=r*a}}return ot(e,t,n),n}return it(e,t,n)}function ct(e,t,n,r){let i=nt(e,t);i?rt(e,t,n,r,i):ze(e,t,n,r),at(e,t,n,r)}function lt(e,t,n,r){e.minX=Math.min(e.minX,t-r),e.minY=Math.min(e.minY,n-r),e.maxX=Math.max(e.maxX,t+r),e.maxY=Math.max(e.maxY,n+r)}function ut(e,t,n){let r=[-e*Math.sin(n)+t*Math.cos(n),e*Math.sin(n)+t*Math.cos(n)],i=Math.atan2(e,t);for(let a of[i-Math.PI,i,i+Math.PI])a>=-n&&a<=n&&r.push(e*Math.sin(a)+t*Math.cos(a));return[Math.min(...r),Math.max(...r)]}var dt=8,ft=new Map,pt=new Map;function mt(e,t,n){let r=Be(e);return[r.dx,r.dy,t.H,n,t.smax??.45,(t.gravity??z).alpha,t.lref??80].join(`|`)}function ht(e,t,n,r){let i=pt.get(r);if(i!==void 0)return i;let a=Be(e),o=A(e,t.H)*(1+n),s=qe(e,{...t,L0:void 0,work:void 0},n),c=Math.min(1,n)*f,l=Math.min(1,n)*(t.smax??.45)*Math.min(1,o/(t.lref??80)),u=(t.gravity??z).alpha,d=c===0?0:2*c/30,p=Math.PI/2/6,m=new Float64Array(31*(l===0?1:14)*dt),h=0,g=Math.cos(u),_=Math.sin(u),v=Math.cos(0),y=Math.sin(0),b=new Float64Array(7),x=new Float64Array(7);for(let e=1;e<=6;e++)b[e]=Math.cos(e*p),x[e]=Math.sin(e*p);Ze(a);for(let e=0;e<=30;e++){let t=c===0?0:-c+e*d,n=Math.sin(t),r=Math.cos(t);if(We(m,h,a,t,n,r,0,g,_,v,y,1),m[h]=s,h+=dt,l!==0){We(m,h,a,t,n,r,l,g,_,v,y,1),m[h]=Qe(o,s,m,h),h+=dt;for(let e=1;e<=6;e++)for(let i=-1;i<=1;i+=2)We(m,h,a,t,n,r,l,g,_,b[e],x[e],i),m[h]=Qe(o,s,m,h),h+=dt}}let S={target:o,rigid:s,thetaMax:c,cMax:l,states:m};if(pt.size>=U){let e=pt.keys().next().value;e!==void 0&&pt.delete(e)}return pt.set(r,S),S}function gt(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0,c=e.length;for(let r=0;r<c;r+=dt){let c=e[r],l=e[r+7]*n,u=c*(t*e[r+1]+l*e[r+4]),d=c*(t*e[r+2]+l*e[r+5]);u<i&&(i=u),d<a&&(a=d),u>o&&(o=u),d>s&&(s=d)}fe[r]=i,pe[r]=a,me[r]=o,he[r]=s}function _t(e,t,n,r){let i=Fe(n),a=mt(e,t,i),o=`${e.a.x}|${e.a.y}|${e.b.x}|${e.b.y}|${a}|${r.light.dir.x}|${r.light.dir.y}|${r.light.elevation}|${r.width}`,s=ft.get(o);if(s)return s;let c=Be(e),{target:l,rigid:u,thetaMax:d,cMax:f,states:p}=ht(e,t,i,a),m={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0,maxZ:u*.75+R*Math.max(1,l)},h=r.width/2,g=Math.tan(r.light.elevation),_=r.light.dir.x/g,v=r.light.dir.y/g,y={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},b=_!==0||v!==0,x=p.length,S=Math.sin(d),[C,w]=ut(c.nx,-r.light.dir.x/g,d),[T,E]=ut(c.ny,-r.light.dir.y/g,d);for(let e=0;e<=32;e++){let t=ce[e],n=le[e],r=ue[e],i=c.a.x+c.dx*t,a=c.a.y+c.dy*t,o=u*(n+f*r);lt(y,i-o,a-o,h),lt(y,i+o,a+o,h),lt(y,i-o-_*o,a-o-v*o,h),lt(y,i+o-_*o,a+o-v*o,h);let s=i,l=a,d=i,g=a;if(b)for(let e=0;e<x;e+=dt){let t=p[e],o=p[e+7]*r,c=i+t*(n*p[e+1]+o*p[e+4]),u=a+t*(n*p[e+2]+o*p[e+5]),f=t*(n*p[e+3]+o*p[e+6]);c<s&&(s=c),u<l&&(l=u),c>d&&(d=c),u>g&&(g=u);let m=c-_*f,h=u-v*f;m<s&&(s=m),h<l&&(l=h),m>d&&(d=m),h>g&&(g=h)}else{let t=de[e];t===e&&gt(p,n,r,e);let o=i+fe[t],c=a+pe[t],u=i+me[t],f=a+he[t];o<s&&(s=o),c<l&&(l=c),u>d&&(d=u),f>g&&(g=f)}let D=u*n,O=i-D*S*Math.abs(c.nx),k=a-D*S*Math.abs(c.ny),A=i+D*S*Math.abs(c.nx),j=a+D*S*Math.abs(c.ny);O<s&&(s=O),k<l&&(l=k),A>d&&(d=A),j>g&&(g=j);let M=i+D*C,N=a+D*T,P=i+D*w,F=a+D*E;M<s&&(s=M),N<l&&(l=N),P>d&&(d=P),F>g&&(g=F),lt(m,s,l,h),lt(m,d,g,h)}let D=f===0?0:I*Math.max(1,l);return m.minX=Math.max(y.minX,m.minX-D),m.minY=Math.max(y.minY,m.minY-D),m.maxX=Math.min(y.maxX,m.maxX+D),m.maxY=Math.min(y.maxY,m.maxY+D),m.minX=Math.min(m.minX,e.a.x-h,e.b.x-h),m.minY=Math.min(m.minY,e.a.y-h,e.b.y-h),m.maxX=Math.max(m.maxX,e.a.x+h,e.b.x+h),m.maxY=Math.max(m.maxY,e.a.y+h,e.b.y+h),Te+=1,G(ft,W),ft.set(o,m),m}function vt(e,t,n,r,i){let a=_t(e,t,n,i);r.minX=Math.min(r.minX,a.minX),r.minY=Math.min(r.minY,a.minY),r.maxX=Math.max(r.maxX,a.maxX),r.maxY=Math.max(r.maxY,a.maxY)}var yt=.001,bt=Math.sqrt(3)/2,xt=1e-4;function St(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function Ct({z:e,elevation:t,size:n,dir:r,normal:i}){let a=St(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}var wt=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},Tt=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${wt(yt)};
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${wt(xt)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${wt(xt)}) {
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
`,Et=1e-4,Dt=.001,Ot=1e4,kt=1e-6,At=1e-12,jt=.25,Mt=1/64,Nt=.001,Pt=1e-6,Ft=1e-12,It=`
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
`,Lt=`
// P130: 焦光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${wt(Et)};
const float CAUSTIC_LAND_MIN = ${wt(Dt)};
const float CAUSTIC_FAR = ${wt(Ot)};
const float CAUSTIC_SPREAD_MIN = ${wt(kt)};
const float CAUSTIC_NORMAL_MIN2 = ${wt(At)};
const float CAUSTIC_SPLIT_HALF = ${wt(jt)};
const float CAUSTIC_FAST_SPLIT_HALF = ${wt(Mt)};
const float CAUSTIC_THIN = ${wt(xt)};
const float CAUSTIC_THIN_SMOOTH = ${wt(Nt)};
const float CAUSTIC_ETA_MIN = ${wt(Pt)};
const float CAUSTIC_LIGHT_Z_MIN = ${wt(Ft)};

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

`,Rt=`${Lt}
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

`,zt=`${Lt}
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
`,Bt=`
// 端の均しの重み(点 at の影の折れ線の外接円の曲率と r・c から。片側の長さ 0 は +∞ = 0、一直線は 1)。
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
`,Vt=1e30;function Ht(e){return typeof e!=`number`||!Number.isFinite(e)||!(e>0)?0:Math.min(e,Vt)}function Ut(e,t){let n=e.count>0?e.start[e.count]:0,r=t&&t.length>=n*3?t:new Float64Array(n*3),i=e.center,a=e.bandNormal;if(!a)return r.fill(0,0,n*3),r;for(let t=0;t<e.count;t+=1){let n=e.start[t],o=e.start[t+1]-1;for(let e=n;e<=o;e+=1){let t=e>n?e-1:e,s=e<o?e+1:e,c=Math.hypot(i[s*3]-i[t*3],i[s*3+1]-i[t*3+1],i[s*3+2]-i[t*3+2]),l=0,u=0,d=0;Number.isFinite(c)&&c>=1e-12&&(l=(a[s*3]-a[t*3])/c,u=(a[s*3+1]-a[t*3+1])/c,d=(a[s*3+2]-a[t*3+2])/c,Number.isFinite(l)&&Number.isFinite(u)&&Number.isFinite(d)||(l=0,u=0,d=0)),r[e*3]=l,r[e*3+1]=u,r[e*3+2]=d}}return r}var Wt=`
const float THICK_X_MAX = 1e6;
vec3 thickReach(float d, float vpp, float vb, vec3 etaC) {
  vec3 eta = max(etaC, vec3(1e-3));
  vec3 cosT = sqrt(clamp(vec3(1.0) - vec3(vpp) / (eta * eta), 0.0, 1.0));
  return min(vec3(d * abs(vb)) / (eta * max(cosT, vec3(1e-3))), vec3(THICK_X_MAX));
}
vec3 thickMask(float e, vec3 w, float delta) {
  vec3 overlap = min(vec3(e + 0.5 * delta), w) - vec3(max(e - 0.5 * delta, 0.0));
  return clamp(overlap, 0.0, delta) / delta;
}
// P149(D5): 長さの向きの横の進み x_T,c = clamp(−d·(Vp·T)/(η_c·max(cosθt_c, 1e-3)), ±X_MAX)(x_c を 2 乗しない)。
vec3 thickGhostOffset(float d, float vpp, float vt, vec3 etaC) {
  vec3 eta = max(etaC, vec3(1e-3));
  vec3 cosT = sqrt(clamp(vec3(1.0) - vec3(vpp) / (eta * eta), 0.0, 1.0));
  return clamp(vec3(-d * vt) / (eta * max(cosT, vec3(1e-3))), vec3(-THICK_X_MAX), vec3(THICK_X_MAX));
}
// P149: 裏の面の法線 N′ = normalize(N + S·x_T)。長さが 1e-9 以下か大きすぎる(有限でない)ときは N。
vec3 thickGhostNormal(vec3 n, vec3 slope, float xt) {
  vec3 g = n + slope * xt;
  float l = length(g);
  return (l > 1e-9 && l < 1e30) ? g / l : n;
}
float thickWallFresnel(float vb, float etaC) {
  float eta = max(etaC, 1e-3);
  if (eta == 1.0) return 0.0;
  float a = abs(vb);
  float ci = min(1.0, a / eta);
  float s2 = a < eta ? max(0.0, eta * eta - a * a) : 0.0;
  if (!(s2 < 1.0)) return 1.0;
  float ct = sqrt(1.0 - s2);
  float mu = 1.0 / eta;
  float rs = (ci - mu * ct) / (ci + mu * ct);
  float rp = (mu * ci - ct) / (mu * ci + ct);
  return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0);
}
`,Gt=.5,Kt=.5,qt=1e6,Jt=e=>Number.isInteger(e)?`${e}.0`:String(e),Yt=`
// float32 の有限の上限(比べの形の守り。isnan・isinf に頼らない)。
const float SHADOW_FLOAT_MAX = 3.4e38;

float shadowHypot(vec2 v) {
  float m = max(abs(v.x), abs(v.y));
  return m > 0.0 && m <= SHADOW_FLOAT_MAX ? m * length(v / m) : m;
}

float shadowLightImage(float z, vec2 n, vec4 penumbra) {
  float t = penumbra.x;
  float s = penumbra.y;
  if (!(z > 0.0) || !(z <= SHADOW_FLOAT_MAX) || !(s > 0.0) || !(t > 0.0)) return 0.0;
  float along = dot(n, penumbra.zw) / s;
  float across = -n.x * penumbra.w + n.y * penumbra.z;
  float b = (z * t / s) * sqrt(across * across + along * along);
  return b >= 0.0 ? b : 0.0;
}

float shadowBoxHalfWidth(float z, vec2 n, vec4 penumbra) {
  return ${Jt(bt)} * shadowLightImage(z, n, penumbra);
}

float shadowBlurPx(float z, vec2 n, vec4 penumbra, float px) {
  return px > 0.0 ? min(shadowBoxHalfWidth(z, n, penumbra) * px, ${Jt(qt)}) : 0.0;
}

float shadowBlurWorld(float z, vec2 n, vec4 penumbra, float limit) {
  float w = min(shadowBoxHalfWidth(z, n, penumbra), limit);
  return w > 0.0 && w <= SHADOW_FLOAT_MAX ? w : 0.0;
}

float shadowHalfWidth(float r, float blur, float fringe, float side, bool inner, vec2 a, vec2 s, vec2 c) {
  float halfWidth = r + blur + fringe;
  if (blur > 0.0 && inner) {
    vec2 e1 = s - a;
    vec2 e2 = c - s;
    float turn = e1.x * e2.y - e1.y * e2.x;
    if (side * turn > 0.0) {
      float bend = shadowHypot(e1) * shadowHypot(e2) * shadowHypot(c - a) / (2.0 * abs(turn));
      halfWidth = min(halfWidth, max(r + fringe, bend));
    }
  }
  return halfWidth;
}
`,Xt=`// P125: 影の被覆 = 硬い帯を画素の箱と光源の像の箱(半幅 vBlurPx)で畳んだ面積。w < PENUMBRA_W_MIN では edgeCoverage と同じ式。
float shadowCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return penumbraCoverage(vAcrossPx, vRadiusPx, vBlurPx, wide, thin);
}`,Zt=.2;function Qt(e){let t=e.shade,n=typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):Zt,r=e.shadow?.strength,i=typeof r==`number`&&Number.isFinite(r)?Math.max(0,r):1,a=Math.min(1,i*n),o=e.material?.name===`glass`?e.material.shadowClear:void 0;return{k:n,sigma:i,kappa:a,kappaDark:Math.min(1,Math.max(0,a*(1-(typeof o==`number`&&Number.isFinite(o)?o:0))))}}function $t(e,t){let n=1-t.kappaDark;return[e[0]*n,e[1]*n,e[2]*n,1]}var en=.001,tn=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),nn=e=>Number.isNaN(e)||!(e>0)?0:e,rn=e=>Number.isNaN(e)?en:Math.min(1,Math.max(e,en));function an(e,t){return!(e>0)||t===1/0?0:e===1/0?1:tn(e/(e+Math.max(0,t)))}function on(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}function sn(e,t,n){let r=nn(n),i=on(e,t),a=r===0?1:Math.exp(-r),o=an(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function cn(e,t,n){let r=rn(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+nn(n);return Number.isNaN(a)?0:a}function ln(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}function un(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float64Array([i,-a,0,n*a,n*i,-r,r*a,r*i,n])}function dn(e){return e===void 0||e.tilt===0&&e.turn===0&&(e.zoom===void 0||e.zoom===1)}function fn(e){let t=Math.log2(e);if(!Number.isInteger(e)||e<1||!Number.isInteger(t)||t>30)throw Error(`表の texture の幅は正の整数の 2 の冪であること: ${e}`);return{mask:e-1,shift:t}}var pn=7,mn=Float32Array.BYTES_PER_ELEMENT,hn=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
/** P122: 帯のガラスの影の、もとの帯の面の法線(items.bandNormal)。ガラスの影の draw の間だけ有効。 */
layout(location = 5) in vec3 aPlateNormal;

uniform mat4 uView;
uniform mat4 uProj;
/** P126: 1 のとき画面いっぱいの三角形(布が不透明でないときの影の混ぜ)。 */
uniform int uFill;

out vec3 vNormal;
out float vAcross;
out vec3 vPlateNormal;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vPlateNormal = aPlateNormal;
  if (uFill == 1) {
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,gn=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = 4) in vec3 aTangent;

uniform mat4 uView;
uniform mat4 uProj;

out vec3 vNormal;
out float vAcross;
out vec3 vTangent;
out vec3 vWorld;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vTangent = aTangent;
  vWorld = aPosition;
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,_n=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = 4) in vec3 aTangent;
layout(location = 6) in vec3 aSlope;
// P151: ガラスの箱の (縁の半幅, 板の厚み)。面 (hw, t_i)、壁 (t_i/2, 2hw)。箱の枝でだけ読む。
layout(location = 7) in vec2 aPlate;

uniform mat4 uView;
uniform mat4 uProj;
// P151: 箱の一つの面の頂点の数 2P(面の種 = 頂点の番号 / 2P。0 = 表・1 = 裏・2・3 = 壁)。箱の枝でだけ意味を持つ。
uniform int uBoxSpan;

out vec3 vNormal;
out float vAcross;
out vec3 vTangent;
out vec3 vWorld;
out vec3 vSlope;
out vec2 vPlate;
flat out float vFace;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vTangent = aTangent;
  vWorld = aPosition;
  vSlope = aSlope;
  vPlate = aPlate;
  vFace = float(gl_VertexID / max(uBoxSpan, 1));
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,vn=1024,{mask:yn,shift:bn}=fn(vn),xn=16384,Sn=6,Cn=`#version 300 es
precision highp float;
precision highp int;

uniform mat4 uView;
uniform mat4 uProj;
uniform int uFaceBase;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxCorners;
uniform highp sampler2D uBoxRange;
// P164: 厚みのガラスの FS の uThick(x 厚み・y 帯の半幅・z 'plate'・w 1 = 箱の枝)。不透明の箱の program では 0。
uniform vec4 uThick;

out vec3 vNormal;
out float vAcross;
out vec3 vPlateNormal;
out vec3 vTangent;
out vec3 vWorld;
out vec3 vSlope;
out vec2 vPlate;
flat out float vFace;
invariant gl_Position;

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${yn}, texel >> ${bn}), 0);
}

void main() {
  int face = gl_InstanceID + uFaceBase;
  int i = gl_VertexID >> 1;
  int side = gl_VertexID & 1;
  vec3 b = boxTexel(uBoxPoints, 3 * i + 1).xyz;
  vec4 p2 = boxTexel(uBoxPoints, 3 * i + 2);
  // 角の番号 = 2·(表か) + (−b の側か)。表・裏の side 0 = +b の縁、壁の side 0 = 裏の辺・side 1 = 表の辺。
  bool wall = face >= 2;
  int minus = wall ? face - 2 : side;
  int lifted = wall ? side : (face == 0 ? 1 : 0);
  vec3 corner = boxTexel(uBoxCorners, 4 * i + 2 * lifted + minus).xyz;
  bool glass = uThick.w > 0.5;
  vNormal = wall ? (face == 2 ? b : -b) : (glass && face == 1 ? -p2.xyz : p2.xyz);
  float across0 = face == 0 || face == 2 ? 1.0 : -1.0;
  vAcross = glass ? (side == 0 ? across0 : -across0) : 0.0;
  vPlateNormal = p2.xyz;
  vTangent = boxTexel(uBoxValues, 2 * i).xyz;
  vWorld = corner;
  // P164: 厚み t_i は K0.w、S 裏 は (K1.w, K2.w, K3.w)、S 表 は Q1.xyz。
  float t = boxTexel(uBoxCorners, 4 * i).w;
  float hw = uThick.y;
  vPlate = wall ? vec2(0.5 * t, 2.0 * hw) : vec2(hw, t);
  vSlope = face == 0
    ? boxTexel(uBoxValues, 2 * i + 1).xyz
    : face == 1
      ? vec3(boxTexel(uBoxCorners, 4 * i + 1).w, boxTexel(uBoxCorners, 4 * i + 2).w, boxTexel(uBoxCorners, 4 * i + 3).w)
      : vec3(0.0);
  vFace = float(face);
  vec4 range = texelFetch(uBoxRange, ivec2(0, 0), 0);
  vec4 eye = uView * vec4(corner, 1.0);
  float depth;
  if (range.w > 0.0) {
    depth = p2.w + range.w * (0.5 - 0.45 * (range.x > 0.0 ? corner.z / range.x : 0.0));
  } else {
    float span = range.y - range.z;
    float scale = span > 1e-9 && span <= 3.4e38 ? 0.98 / span : 0.0;
    float mapped = scale == 0.0 ? 0.5 : 0.01 + (range.y - eye.z) * scale;
    depth = abs(mapped) <= 3.4e38 ? mapped : 0.5;
  }
  vec4 clip = uProj * eye;
  clip.z = (depth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,wn=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,Tn=`
const float BOX_FLOAT_MAX = 3.4e38;
out vec4 outColor;
vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${yn}, texel >> ${bn}), 0);
}
int boxFragmentTexel() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  return p.y * ${vn} + p.x;
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。成分に有限でない数があれば有限でない数か NaN を返す。
float boxLength(vec3 v) {
  float m = max(max(abs(v.x), abs(v.y)), abs(v.z));
  return m > 0.0 && m <= BOX_FLOAT_MAX ? m * length(v / m) : m;
}
bool boxFinite3(vec3 v) {
  return abs(v.x) <= BOX_FLOAT_MAX && abs(v.y) <= BOX_FLOAT_MAX && abs(v.z) <= BOX_FLOAT_MAX;
}
`,En=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform int uTexels;
uniform float uDepth;
uniform float uRho;
${Tn}
vec3 boxCenter(int i) {
  return boxTexel(uBoxPoints, 3 * i).xyz;
}
vec3 boxTangent(int i, int first, int last) {
  int prev = i > first ? i - 1 : i;
  int next = i < last ? i + 1 : i;
  vec3 d = boxCenter(next) - boxCenter(prev);
  float l = boxLength(d);
  return l > 1e-12 && l <= BOX_FLOAT_MAX ? d / l : vec3(1.0, 0.0, 0.0);
}
void main() {
  int j = boxFragmentTexel();
  if (j >= uTexels) {
    outColor = vec4(0.0);
    return;
  }
  int i = j >> 1;
  vec4 p0 = boxTexel(uBoxPoints, 3 * i);
  int first = int(p0.w);
  int last = int(boxTexel(uBoxPoints, 3 * i + 1).w);
  int prev = i > first ? i - 1 : i;
  int next = i < last ? i + 1 : i;
  float l = boxLength(boxCenter(next) - boxCenter(prev));
  bool usable = l >= 1e-12 && l <= BOX_FLOAT_MAX;
  if ((j & 1) == 0) {
    float cap = uDepth;
    if (uDepth > 0.0 && usable) {
      vec3 N = boxTexel(uBoxPoints, 3 * i + 2).xyz;
      float kappa = dot(boxTangent(next, first, last) - boxTangent(prev, first, last), N) / l;
      if (kappa > 0.0 && kappa <= BOX_FLOAT_MAX) cap = min(uDepth, uRho / kappa);
    }
    outColor = vec4(boxTangent(i, first, last), cap);
  } else {
    vec3 s = vec3(0.0);
    if (usable) {
      vec3 v = (boxTexel(uBoxPoints, 3 * next + 2).xyz - boxTexel(uBoxPoints, 3 * prev + 2).xyz) / l;
      if (boxFinite3(v)) s = v;
    }
    float ds = i > first ? boxLength(p0.xyz - boxCenter(i - 1)) : 0.0;
    outColor = vec4(s, ds);
  }
}`,Dn=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxSpan;
uniform int uCount;
uniform int uStride;
uniform float uSlope;
${Tn}
void main() {
  int i = boxFragmentTexel();
  if (i >= uCount) {
    outColor = vec4(0.0);
    return;
  }
  if (uStride == 0) {
    outColor = vec4(boxTexel(uBoxValues, 2 * i).w, boxTexel(uBoxValues, 2 * i + 1).w, 0.0, 0.0);
    return;
  }
  int first = int(boxTexel(uBoxPoints, 3 * i).w);
  int last = int(boxTexel(uBoxPoints, 3 * i + 1).w);
  vec4 self = boxTexel(uBoxSpan, i);
  float t = self.x;
  float D = self.y;
  if (i - uStride >= first) {
    vec4 back = boxTexel(uBoxSpan, i - uStride);
    float reach = back.x + uSlope * self.y;
    if (reach < t) t = reach;
    D = self.y + back.y;
  }
  if (i + uStride <= last) {
    vec4 ahead = boxTexel(uBoxSpan, i + uStride);
    float reach = ahead.x + uSlope * ahead.y;
    if (reach < t) t = reach;
  }
  outColor = vec4(t, D, 0.0, 0.0);
}`,On=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxSpan;
uniform int uTexels;
uniform float uHalfWidth;
${Tn}
void main() {
  int j = boxFragmentTexel();
  if (j >= uTexels) {
    outColor = vec4(0.0);
    return;
  }
  int i = j >> 2;
  int k = j & 3;
  vec4 p0 = boxTexel(uBoxPoints, 3 * i);
  vec4 p1 = boxTexel(uBoxPoints, 3 * i + 1);
  vec3 N = boxTexel(uBoxPoints, 3 * i + 2).xyz;
  float t = boxTexel(uBoxSpan, i).x;
  float side = (k & 1) == 0 ? 1.0 : -1.0;
  vec3 corner = p0.xyz + side * (p1.xyz * uHalfWidth);
  if (k >= 2) corner += t * N;
  corner.z = max(0.0, corner.z);
  float w = t;
  if (k > 0) {
    int first = int(p0.w);
    int last = int(p1.w);
    int prev = i > first ? i - 1 : i;
    int next = i < last ? i + 1 : i;
    vec3 Np = boxTexel(uBoxPoints, 3 * prev + 2).xyz;
    vec3 Nn = boxTexel(uBoxPoints, 3 * next + 2).xyz;
    vec3 chord = boxTexel(uBoxPoints, 3 * next).xyz + boxTexel(uBoxSpan, next).x * Nn - (boxTexel(uBoxPoints, 3 * prev).xyz + boxTexel(uBoxSpan, prev).x * Np);
    float l = boxLength(chord);
    vec3 s = vec3(0.0);
    if (l >= 1e-12 && l <= BOX_FLOAT_MAX) {
      vec3 v = -(Nn - Np) / l;
      if (boxFinite3(v)) s = v;
    }
    w = k == 1 ? s.x : k == 2 ? s.y : s.z;
  }
  outColor = vec4(corner, w);
}`,kn=32,An=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxCorners;
uniform int uCount;
uniform vec4 uRow;
uniform int uFinal;
uniform float uSlotSign;
${Tn}
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${kn}; dy++) {
    int row = (o.y * ${kn} + dy) * ${vn} + o.x * ${kn};
    if (row >= uCount) break;
    for (int dx = 0; dx < ${kn}; dx++) {
      int i = row + dx;
      if (i >= uCount) break;
      for (int k = 0; k < 4; k++) {
        vec3 p = boxTexel(uBoxCorners, 4 * i + k).xyz;
        if (p.z > z) z = p.z;
        float depth = dot(uRow.xyz, p) + uRow.w;
        if (depth > hi) hi = depth;
        if (depth < lo) lo = depth;
      }
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,jn=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxStage;
uniform ivec2 uSize;
uniform int uFinal;
uniform float uSlotSign;
out vec4 outColor;
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${kn}; dy++) {
    int y = o.y * ${kn} + dy;
    if (y >= uSize.y) break;
    for (int dx = 0; dx < ${kn}; dx++) {
      int x = o.x * ${kn} + dx;
      if (x >= uSize.x) break;
      vec4 v = texelFetch(uBoxStage, ivec2(x, y), 0);
      if (v.x > z) z = v.x;
      if (v.y > hi) hi = v.y;
      if (v.z < lo) lo = v.z;
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,Mn=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vTangent;
in vec3 vWorld;

uniform vec4 uFront;
uniform vec4 uBack;
uniform vec3 uLight;
uniform vec4 uEye;
uniform float uAmbient;
uniform float uDiffuse;
uniform vec4 uSilk;
uniform float uStreak;

out vec4 outColor;

void main() {
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float eyeLength = length(toEye);
  vec3 V = eyeLength > 1e-6 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
  float normalLength = length(vNormal);
  vec3 N = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  vec4 surface = uFront;
  if (dot(N, V) < 0.0) {
    N = -N;
    surface = uBack;
  }
  float tangentLength = length(vTangent);
  vec3 T = tangentLength > 1e-9 ? vTangent / tangentLength : vec3(1.0, 0.0, 0.0);
  float lit = dot(N, uLight);
  float brightness = uAmbient + uDiffuse * max(0.0, lit);
  vec3 shifted = T + uSilk.z * N;
  float shiftedLength = length(shifted);
  shifted = shiftedLength > 1e-6 ? shifted / shiftedLength : T;
  vec3 halfway = uLight + V;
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
    float ratio = angle / max(uStreak, 1e-6);
    streakWindow = exp(-0.69314718056 * ratio * ratio);
  }
  float highlight = uSilk.x * pow(max(sine, 1e-6), uSilk.y) * smoothstep(-0.2, 0.2, lit) * streakWindow;
  vec3 shaded = clamp(surface.rgb * brightness * (1.0 - uSilk.w * highlight) + vec3(highlight), 0.0, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`,Nn=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;

uniform mat4 uView;
uniform mat4 uProj;

out vec3 vNormal;
out float vAcross;
out vec3 vWorld;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vWorld = aPosition;
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,Pn=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;

uniform vec4 uFront;
uniform vec4 uBack;
uniform vec3 uLight;
uniform vec4 uEye;
uniform float uAmbient;
uniform float uDiffuse;
uniform vec3 uRubber;

out vec4 outColor;

void main() {
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float eyeLength = length(toEye);
  vec3 V = eyeLength > 1e-6 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
  float normalLength = length(vNormal);
  vec3 N = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  vec4 surface = uFront;
  if (dot(N, V) < 0.0) {
    N = -N;
    surface = uBack;
  }
  float base = uAmbient + uDiffuse * max(0.0, dot(N, uLight));
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float highlight = uRubber.x * pow(max(dot(N, halfway), 1e-6), uRubber.y);
  float facing = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  float rim = uRubber.z * fresnel * base;
  vec3 shaded = clamp(surface.rgb * base + vec3(highlight + rim), 0.0, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`,Fn=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vTangent;
in vec3 vWorld;

uniform int uPass;
uniform vec4 uFront;
uniform vec4 uBack;
uniform vec3 uLight;
uniform vec4 uEye;
// (色の濃さ tint, 縁の冪, 映り込み, 照りの強さ)。
uniform vec4 uGlass;
// (照りの鋭さ, 屈折率 η, 0, shift の形のずれの角 rad。trt では 0)。
uniform vec4 uGlassB;
// (Δη, 2 次の照りの強さ, 幅, 1 = shift の形・0 = trt の形)。
uniform vec4 uGlassC;

out vec4 outColor;

void main() {
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float eyeLength = length(toEye);
  vec3 V = eyeLength > 1e-6 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
  float normalLength = length(vNormal);
  vec3 N = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  vec4 surface = uFront;
  if (dot(N, V) < 0.0) {
    N = -N;
    surface = uBack;
  }
  float facing = clamp(abs(dot(N, V)), 0.0, 1.0);
  float eta = max(uGlassB.y, 1e-3);
  float sinI2 = 1.0 - facing * facing;
  float cosT = sqrt(clamp(1.0 - sinI2 / (eta * eta), 0.0, 1.0));
  float thick = 1.0 / max(cosT, 1e-3);
  vec3 color = max(surface.rgb, vec3(1e-3));
  float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
  float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uGlass.y, 1e-3)), 0.0, 1.0);
  if (uPass == 0) {
    vec3 factor = clamp(pow(color, vec3(uGlass.x * thick)) * (1.0 - fresnel), 0.0, 1.0);
    outColor = vec4(mix(vec3(1.0), factor, coverage), 1.0);
    return;
  }
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-9 ? halfway / halfwayLength : V;
  float lit = dot(N, uLight);
  float window = smoothstep(-0.05, 0.05, lit);
  float nh = clamp(dot(N, halfway), -1.0, 1.0);
  float highlight = uGlass.w * pow(max(nh, 0.0), max(uGlassB.x, 1e-3)) * window;
  vec3 second = vec3(0.0);
  if (uGlassC.y != 0.0) {
    float width2 = max(uGlassC.z * uGlassC.z, 1e-8);
    vec3 weight = uGlassC.y * window * (1.0 - fresnel) * pow(color, vec3(2.0 * uGlass.x * thick));
    if (uGlassC.w > 0.5) {
      float tangentLength = length(vTangent);
      vec3 T = tangentLength > 1e-9 ? vTangent / tangentLength : vec3(1.0, 0.0, 0.0);
      vec3 sideRaw = cross(T, N);
      float sideLength = length(sideRaw);
      if (sideLength > 1e-6) {
        vec3 sideN = sideRaw / sideLength;
        vec3 offs = vec3(uGlassB.w) + uGlassC.x * vec3(-1.0, 0.0, 1.0);
        vec3 cosH = nh * cos(offs) + dot(sideN, halfway) * sin(offs);
        vec3 ang = acos(clamp(cosH, -1.0, 1.0));
        second = weight * exp(-ang * ang / width2);
      }
    } else {
      float sinI = sqrt(max(sinI2, 0.0));
      vec3 etaC = max(vec3(eta) + uGlassC.x * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
      vec3 thetaC = asin(clamp(vec3(sinI) / etaC, 0.0, 1.0));
      float theta = asin(clamp(sinI / eta, 0.0, 1.0));
      vec3 shiftC = 2.0 * (thetaC - vec3(theta));
      vec3 ang = vec3(acos(nh)) - shiftC;
      second = weight * exp(-ang * ang / width2);
    }
  }
  outColor = vec4((vec3(highlight + fresnel * uGlass.z) + second) * coverage, 0.0);
}`,In=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vTangent;
in vec3 vWorld;
// P149: S = dN/dℓ(返す前の法線の、中心線の弧長あたりの変化)。
in vec3 vSlope;
// P151: 箱の (縁の半幅, 板の厚み) と面の種(0 = 表・1 = 裏・2・3 = 壁)。
in vec2 vPlate;
flat in float vFace;

uniform int uPass;
uniform vec4 uFront;
uniform vec4 uBack;
uniform vec3 uLight;
uniform vec4 uEye;
// (色の濃さ tint, 縁の冪, 映り込み, 照りの強さ)。
uniform vec4 uGlass;
// (照りの鋭さ, 屈折率 η, 0, shift の形のずれの角 rad。trt では 0)。
uniform vec4 uGlassB;
// (Δη, 2 次の照りの強さ, 幅, 1 = shift の形・0 = trt の形)。
uniform vec4 uGlassC;
// P148: (厚み d〈≤ THICK_D_MAX〉, 帯の半幅, P149: 1 = 'plate'・0 = それ以外, P151: 1 = 箱の枝・0 = 今の面)。
// 箱の枝では厚み・半幅を属性 7(vPlate)から読み、x・y は使わない。
uniform vec4 uThick;

out vec4 outColor;
${Wt}

void main() {
  // P151(D2・D4): 箱の枝。法線の属性は外向きの法線 N_out(表 +N・裏 −N・壁 ±b)で、目に向かない面は捨てる。
  bool box = uThick.w > 0.5;
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = box ? 1.0 : clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float eyeLength = length(toEye);
  vec3 V = eyeLength > 1e-6 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
  float normalLength = length(vNormal);
  vec3 N = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  vec3 rawN = N;
  // P148(D3・D4): 縁の帯。b̂ = normalize(cross(N_raw, T))(返す前の法線。箱では cross(N_out, T))。遠い縁からの帯の上の距離 e。
  // P151: 微分(fwidth(vAcross)・fwidth(e))は discard より前に、一様な制御の下で取る。
  float plateHalf = box ? vPlate.x : uThick.y;
  float plateD = box ? vPlate.y : uThick.x;
  float thickTangentLength = length(vTangent);
  vec3 thickT = thickTangentLength > 1e-9 ? vTangent / thickTangentLength : vec3(1.0, 0.0, 0.0);
  vec3 thickAxisRaw = cross(rawN, thickT);
  float thickAxisLength = length(thickAxisRaw);
  bool thickAxisOk = thickAxisLength > 1e-6;
  vec3 thickB = thickAxisOk ? thickAxisRaw / thickAxisLength : vec3(0.0);
  float thickVb = dot(V, thickB);
  float thickE = (1.0 + vAcross * sign(thickVb)) * plateHalf;
  float thickDelta = max(fwidth(thickE), 1e-6);
  if (box ? dot(N, V) <= 0.0 : coverage <= 0.0) discard;
  vec3 slope = vSlope;
  vec4 surface = uFront;
  if (box) {
    // P151: 返しを止め、色は面の種で(表 uFront・裏 uBack・壁 uFront)。S は属性で既に面の向きに揃っている。
    if (vFace > 0.5 && vFace < 1.5) surface = uBack;
  } else if (dot(N, V) < 0.0) {
    N = -N;
    // P149: 裏が見える所では S も N と一緒に返す。
    slope = -slope;
    surface = uBack;
  }
  float facing = clamp(abs(dot(N, V)), 0.0, 1.0);
  float eta = max(uGlassB.y, 1e-3);
  float sinI2 = 1.0 - facing * facing;
  float cosT = sqrt(clamp(1.0 - sinI2 / (eta * eta), 0.0, 1.0));
  float thick = 1.0 / max(cosT, 1e-3);
  vec3 color = max(surface.rgb, vec3(1e-3));
  float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
  float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uGlass.y, 1e-3)), 0.0, 1.0);
  if (uPass == 0) {
    vec3 factor = clamp(pow(color, vec3(uGlass.x * thick)) * (1.0 - fresnel), 0.0, 1.0);
    outColor = vec4(mix(vec3(1.0), factor, coverage), 1.0);
    return;
  }
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-9 ? halfway / halfwayLength : V;
  float lit = dot(N, uLight);
  float window = smoothstep(-0.05, 0.05, lit);
  float nh = clamp(dot(N, halfway), -1.0, 1.0);
  float highlight = uGlass.w * pow(max(nh, 0.0), max(uGlassB.x, 1e-3)) * window;
  // P148: channel ごとの縁の幅 w_c(板の厚みは今の面では uThick.x、箱では属性 7)。
  vec3 thickEtaC = max(vec3(eta) + uGlassC.x * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
  vec3 thickVp = V - dot(V, N) * N;
  vec3 thickW = thickReach(plateD, dot(thickVp, thickVp), thickVb, thickEtaC);
  vec3 thickM = thickAxisOk ? thickMask(thickE, thickW, thickDelta) : vec3(0.0);
  bool thickEdge = max(thickM.x, max(thickM.y, thickM.z)) > 0.0;
  // 壁で鏡映した視線 V_m(N ⊥ b̂ なので N·V_m = N·V)。H は L + V_m から作る。
  vec3 thickVm = V - 2.0 * thickVb * thickB;
  vec3 thickHalfway = uLight + thickVm;
  float thickHalfwayLength = length(thickHalfway);
  thickHalfway = thickHalfwayLength > 1e-9 ? thickHalfway / thickHalfwayLength : thickVm;
  float thickNh = clamp(dot(N, thickHalfway), -1.0, 1.0);
  // P149(D5): 裏の照りは、長さの向きに x_T,c だけ進んだ裏の点の法線 N′_c で数える(縁の帯の内の V_m の項は N のまま)。
  vec3 ghostX = thickGhostOffset(plateD, dot(thickVp, thickVp), dot(thickVp, thickT), thickEtaC);
  vec3 ghostNh = vec3(
    clamp(dot(thickGhostNormal(N, slope, ghostX.x), halfway), -1.0, 1.0),
    clamp(dot(thickGhostNormal(N, slope, ghostX.y), halfway), -1.0, 1.0),
    clamp(dot(thickGhostNormal(N, slope, ghostX.z), halfway), -1.0, 1.0));
  vec3 secondM = vec3(0.0);
  vec3 second = vec3(0.0);
  if (uGlassC.y != 0.0) {
    float width2 = max(uGlassC.z * uGlassC.z, 1e-8);
    vec3 weight = uGlassC.y * window * (1.0 - fresnel) * pow(color, vec3(2.0 * uGlass.x * thick));
    if (uGlassC.w > 0.5) {
      float tangentLength = length(vTangent);
      vec3 T = tangentLength > 1e-9 ? vTangent / tangentLength : vec3(1.0, 0.0, 0.0);
      vec3 sideRaw = cross(T, N);
      float sideLength = length(sideRaw);
      if (sideLength > 1e-6) {
        vec3 sideN = sideRaw / sideLength;
        vec3 offs = vec3(uGlassB.w) + uGlassC.x * vec3(-1.0, 0.0, 1.0);
        vec3 cosH = ghostNh * cos(offs) + dot(sideN, halfway) * sin(offs);
        vec3 ang = acos(clamp(cosH, -1.0, 1.0));
        second = weight * exp(-ang * ang / width2);
        if (thickEdge) {
          vec3 cosHM = thickNh * cos(offs) + dot(sideN, thickHalfway) * sin(offs);
          vec3 angM = acos(clamp(cosHM, -1.0, 1.0));
          secondM = weight * exp(-angM * angM / width2);
        }
      }
    } else {
      float sinI = sqrt(max(sinI2, 0.0));
      vec3 etaC = max(vec3(eta) + uGlassC.x * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
      vec3 thetaC = asin(clamp(vec3(sinI) / etaC, 0.0, 1.0));
      float theta = asin(clamp(sinI / eta, 0.0, 1.0));
      // P149: 'plate'(uThick.z = 1)は角のずれ δ_c を 0 にする(色は裏の照りの横のずれだけで出す)。
      vec3 shiftC = uThick.z > 0.5 ? vec3(0.0) : 2.0 * (thetaC - vec3(theta));
      vec3 ang = acos(ghostNh) - shiftC;
      second = weight * exp(-ang * ang / width2);
      if (thickEdge) {
        vec3 angM = vec3(acos(thickNh)) - shiftC;
        secondM = weight * exp(-angM * angM / width2);
      }
    }
    if (thickEdge) {
      vec3 thickF = vec3(thickWallFresnel(thickVb, thickEtaC.x), thickWallFresnel(thickVb, thickEtaC.y), thickWallFresnel(thickVb, thickEtaC.z));
      second = mix(second, thickF * secondM, thickM);
    }
  }
  outColor = vec4((vec3(highlight + fresnel * uGlass.z) + second) * coverage, 0.0);
}`,Ln=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;

uniform int uPass;
uniform vec3 uLight;
uniform vec4 uEye;
// (濁り h, 色の濃さ tint, ambient, diffuse)。
uniform vec4 uScatter;
// rgb = ガラスの色 C(無限に濁ったときに見える色)、a = 布の alpha a0(R の枝)。
uniform vec4 uScatterColor;
// (屈折率 η, 縁の冪, 0, 0)。
uniform vec4 uScatterB;

out vec4 outColor;

void main() {
#ifdef SCATTER_BOX
  // P161: 箱の枝(VS は BOX_VERTEX_SHADER)。表・裏・壁を面ごとに 1 層とし、被覆は 1(箱の across は縁の符号で、被覆ではない)。目に向かない面も捨てない
  // (目の線が出ていく面も 1 層として M に入る。D の深さで前の層は目に向く面になる)。
  float coverage = 1.0;
#else
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
#endif
  if (uPass == 2) {
    outColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  if (uPass == 4) {
    outColor = vec4(0.0, 0.0, 0.0, uScatterColor.a);
    return;
  }
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float eyeLength = length(toEye);
  vec3 V = eyeLength > 1e-6 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
  float normalLength = length(vNormal);
  vec3 N = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  if (dot(N, V) < 0.0) N = -N;
  float facing = clamp(abs(dot(N, V)), 0.0, 1.0);
  float eta = max(uScatterB.x, 1e-3);
  float sinI2 = 1.0 - facing * facing;
  float cosT = sqrt(clamp(1.0 - sinI2 / (eta * eta), 0.0, 1.0));
  float thick = 1.0 / max(cosT, 1e-3);
  // h は有限に抑える(float32 で +∞ になった濁りでも a/h が ∞/∞ にならない。exp(−h·thick) は 0 のまま)。
  float h = clamp(uScatter.x, 0.0, 3.0e38);
  float T = h > 0.0 ? exp(-h * thick) : 1.0;
  if (uPass == 0) {
    float m = mix(1.0, T, coverage);
    outColor = vec4(m, m, m, m);
    return;
  }
  float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
  float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uScatterB.y, 1e-3)), 0.0, 1.0);
  vec3 C = clamp(uScatterColor.rgb, vec3(1e-3), vec3(1.0));
  vec3 a = max(uScatter.y, 0.0) * -log(C);
  vec3 omega = h > 0.0 ? 1.0 / (1.0 + a / h) : vec3(0.0);
  float nl = dot(N, uLight);
  float E = uScatter.z + uScatter.w * (max(0.0, nl) + max(0.0, -nl) * exp(-h / max(abs(nl), 1e-3)));
  vec3 glow = C * omega * E * (1.0 - 0.5 * T) * (1.0 - fresnel);
  outColor = vec4(max(glow, vec3(0.0)), 1.0);
}`,Rn=Ln.replace(`#version 300 es
`,`#version 300 es
#define SCATTER_BOX
`),zn=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vPlateNormal;

uniform int uShadow;
/**
 * P122: 帯のガラスの影の板(η, Δη, tint, 1 = ガラスの影・0 = 標準の影)。ガラスの影の draw の間だけ w = 1(終われば 0 へ戻す)。
 */
uniform vec4 uPlate;
uniform vec4 uShadowColor;
uniform float uShadowAlpha;
/**
 * P126: 布の色と alpha。uShadow は 1 = 布が不透明な影(布からの混ぜ。描き手が MIN・MAX)、3 = 布が不透明でない影(alpha だけ。
 * 描き手が MAX で溜める)、2 = 画面いっぱいの混ぜ(alpha は布の alpha)、0 = 帯の面。
 */
uniform vec4 uCloth;
uniform vec4 uFront;
/** P73: 裏の色(dot(N, 視線) < 0 の面)。 */
uniform vec4 uBack;
uniform vec3 uLight;
/** P52: 見る人の向き(世界の座標、V の 3 行目)。真上は (0, 0, 1)。 */
uniform vec3 uViewDir;
uniform float uAmbient;
uniform float uDiffuse;

out vec4 outColor;

// P126: 足跡の関数(src/render/footprint.ts の FOOTPRINT_GLSL をそのまま埋める)。
${Tt}
// P122: 板の透過(src/render/caustic.ts の PLATE_GLSL = plateTransmittance の写し)。
${It}
/**
 * P122: 帯のガラスの影の τ_c(R・G・B)。帯の面の法線 N(0 なら +z)と光 L で cosθi = |N·L|、光の当たる面の色(N·L ≥ 0 なら表、
 * < 0 なら裏)、η_c = max(η + Δη·(−1, 0, +1), 1e-3)。標準の影(uPlate.w = 0)は 0。
 */
vec3 plateTau() {
  if (!(uPlate.w > 0.5)) return vec3(0.0);
  float normalLength = length(vPlateNormal);
  vec3 N = normalLength > 1e-9 ? vPlateNormal / normalLength : vec3(0.0, 0.0, 1.0);
  float nl = dot(N, uLight);
  vec3 surface = nl >= 0.0 ? uFront.rgb : uBack.rgb;
  float cosI = abs(nl);
  vec3 etaC = max(vec3(uPlate.x) + uPlate.y * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
  return vec3(
    plateTransmittance(cosI, etaC.r, surface.r, uPlate.z),
    plateTransmittance(cosI, etaC.g, surface.g, uPlate.z),
    plateTransmittance(cosI, etaC.b, surface.b, uPlate.z));
}
// P126: 1 つの縁(座標 c より内側)を画素の箱と光源の像の箱(半幅 w)で畳んだ面積。2 つの縁の w が同じなら、内と外の差は
// penumbraCoverage と同じ。w < PENUMBRA_W_MIN では pixelBelow(丸い線の今の影の縁)。
float edgeInside(float c, float w, float a, float b) {
  if (!(w >= PENUMBRA_W_MIN)) return pixelBelow(c, a, b);
  return pairDifference(c, w, a, b) / (2.0 * w);
}

void main() {
  if (uShadow == 1 || uShadow == 3) {
    // P126: vAcross は影の帯の法線の向きの座標(世界の単位)、vNormal = (半幅 h, + の縁の w, − の縁の w)(世界の単位)。
    // 画面の勾配の長さ(1 device px あたりの世界の単位)で device px へ直す。uShadow は uniform なので dFdx も画素の組でそろう。
    vec2 grad = vec2(dFdx(vAcross), dFdy(vAcross));
    float perPx = length(grad);
    if (!(perPx > 1e-12)) discard;
    vec2 axis = abs(grad / perPx);
    float wide = max(axis.x, axis.y);
    float thin = min(axis.x, axis.y);
    float x = vAcross / perPx;
    float h = vNormal.x / perPx;
    float shadowCoverage = clamp(
      edgeInside(h - x, vNormal.y / perPx, wide, thin) - edgeInside(-h - x, vNormal.z / perPx, wide, thin), 0.0, 1.0);
    if (!(shadowCoverage > 0.0)) discard;
    // P122: 帯のガラスの影は channel ごとに (1 − τ_c) を掛ける(out_c = ρ_c(1 − κ′·cov·(1 − τ_c)))。標準の影は τ = 0。
    vec3 tau = plateTau();
    vec3 shadowOpacity = shadowCoverage * uShadowColor.a * uShadowAlpha * (vec3(1.0) - tau);
    if (uShadow == 1) {
      // 布が不透明: 布の色を影の色へ 濃さ × 被覆 だけ混ぜた色(描き手が MIN・MAX で合わせる)。
      outColor = vec4(mix(uCloth.rgb, uShadowColor.rgb, shadowOpacity), 1.0);
    } else {
      // 布が不透明でない(uShadow 3): alpha だけに出す(描き手が MAX で被覆の最大を溜め、後で 1 度だけ混ぜる)。
      // alpha は 1 枚なので、ガラスの影は channel の平均で近似する(τ = 0 では標準と同じ)。
      outColor = vec4(0.0, 0.0, 0.0, (shadowOpacity.r + shadowOpacity.g + shadowOpacity.b) / 3.0);
    }
    return;
  }
  if (uShadow == 2) {
    // P126: 画面いっぱいの三角形(溜めた alpha の割合で影の色を 1 度だけ混ぜ、alpha を布の alpha へ戻す)。
    outColor = vec4(uShadowColor.rgb, uCloth.a);
    return;
  }
  // 縁の anti-aliasing: 幅の向きの座標 across(縁で ±1)の 1 画素あたりの変化で縁をぼかす。
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  float normalLength = length(vNormal);
  vec3 normal = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  // P52: 見る人に見える面の向き(裏が見える所では N を視線の側へ返す。真上では視線 = +z で今の normal.z < 0 と同じ)。
  // P73: 裏が見える所は裏の色で塗る。
  vec4 surface = uFront;
  if (dot(normal, uViewDir) < 0.0) {
    normal = -normal;
    surface = uBack;
  }
  float diffuse = max(0.0, dot(normal, uLight));
  // 丸い線の標準と同じ形の明るさ(拡散だけ。P107 で照りを外した)。
  float brightness = uAmbient + uDiffuse * diffuse;
  float opacity = coverage * surface.a;
  outColor = vec4(surface.rgb * brightness * opacity, opacity);
}`;function Bn(e,t=hn,n=zn,r){let i=(t,n)=>{let i=e.createShader(t);if(!i)throw Error(`Unable to create WebGL band shader`);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)??`WebGL band shader compilation failed`;throw e.deleteShader(i),r?.add(n),Error(t)}return i},a=i(e.VERTEX_SHADER,t),o;try{o=i(e.FRAGMENT_SHADER,n)}catch(t){throw e.deleteShader(a),t}let s=e.createProgram();if(!s)throw e.deleteShader(a),e.deleteShader(o),Error(`Unable to create WebGL band program`);if(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.deleteShader(a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS)){let t=e.getProgramInfoLog(s)??`WebGL band program link failed`;throw e.deleteProgram(s),Error(t)}return s}function Vn(e,t,n){let r=e.createShader(e.VERTEX_SHADER),i=e.createShader(e.FRAGMENT_SHADER),a=r&&i?e.createProgram():null;if(!r||!i||!a)throw r&&e.deleteShader(r),i&&e.deleteShader(i),Error(`Unable to create WebGL band program`);return e.shaderSource(r,t),e.compileShader(r),e.shaderSource(i,n),e.compileShader(i),e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),{program:a,vertex:r,fragment:i,vertexSource:t,fragmentSource:n}}function Hn(e,t,n){let{program:r,vertex:i,fragment:a}=t,o=e.getProgramParameter(r,e.LINK_STATUS),s=``;if(!o){for(let[r,o]of[[i,t.vertexSource],[a,t.fragmentSource]])e.getShaderParameter(r,e.COMPILE_STATUS)||(n.add(o),s||=e.getShaderInfoLog(r)??``);s||=e.getProgramInfoLog(r)??``}if(e.deleteShader(i),e.deleteShader(a),!o)throw e.deleteProgram(r),Error(s||`WebGL band program link failed`);return r}function Un(e,t){e.deleteShader(t.vertex),e.deleteShader(t.fragment),e.deleteProgram(t.program)}var Wn=1e6,Gn=/^#[0-9a-f]{6}$/i,Kn=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,qn=4,Jn=4,Yn=5,Xn=6,Zn=Math.PI/4,Qn=-Math.SQRT1_2,$n=-Math.SQRT1_2,er=1.5,tr=1e6,nr=1e30,rr=37297,ir=e=>Number.isInteger(e)?`${e}.0`:String(e),ar=`#version 300 es
precision highp float;
precision highp int;
layout(location = 5) in vec3 aPlateNormal;

uniform mat4 uView;
uniform mat4 uProj;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxCorners;
uniform highp sampler2D uBoxRange;
uniform vec4 uShadowLight;
uniform vec4 uShadowLens;

out vec3 vNormal;
out float vAcross;
out vec3 vPlateNormal;
// 影の頂点の世界の位置 (x, y, 0)(既定の帯の FS は読まない。transform feedback の網が読む)。
out vec3 vWorld;

// SHADOW_SHIFT_MAX(TS の同名の定数 1e30)。
const float SHADOW_SHIFT_MAX = 1e30;

// P240(issue #464): 影の帯の式(SHADOW_FLOAT_MAX・shadowHypot・光源の像・半影の箱の半幅・帯の半幅と曲がりの内側の抑え)は
// src/render/shadowBand.ts の SHADOW_BAND_GLSL をそのまま埋める(糸の影の VS と 1 か所の式)。
${Yt}

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${yn}, texel >> ${bn}), 0);
}
// 角 k(0 = 裏 +b・1 = 裏 −b・2 = 表 +b・3 = 表 −b)を光で布へ落とした点 (x, y) と、その角の z。
vec3 dropped(int i, int k) {
  vec3 p = boxTexel(uBoxCorners, 4 * i + k).xyz;
  float offset = p.z == 0.0 ? 0.0 : p.z / uShadowLight.z;
  return vec3(p.xy - uShadowLight.xy * offset, p.z);
}
// d = 0 の影の縁の 2 点(裏の角)の中点。
vec2 center0(int i) {
  return 0.5 * (dropped(i, 0).xy + dropped(i, 1).xy);
}
// 影の中心線の接線の左の法線(接線が無ければ + の縁への向き、それも無ければ (0, 1))。
vec2 leftNormal(vec2 before, vec2 after, vec2 center, vec2 plus) {
  vec2 t = after - before;
  float l = shadowHypot(t);
  if (l > 1e-12) return vec2(-t.y / l, t.x / l);
  vec2 e = plus - center;
  float el = shadowHypot(e);
  return el > 1e-12 ? e / el : vec2(0.0, 1.0);
}
void pick(vec3 q, vec2 c, vec2 n, inout float hi, inout float lo, inout vec3 plus, inout vec3 minus) {
  float a = dot(q.xy - c, n);
  if (a > hi) {
    hi = a;
    plus = q;
  }
  if (a < lo) {
    lo = a;
    minus = q;
  }
}
// 点 j の影の縁の 2 点(4 隅の影のうち n₀ の向きの最大・最小。z はその角の高さ)。
void edgesOf(int j, int first, int last, out vec3 plus, out vec3 minus) {
  int prev = j > first ? j - 1 : j;
  int next = j < last ? j + 1 : j;
  vec3 e0 = dropped(j, 0);
  vec2 c = 0.5 * (e0.xy + dropped(j, 1).xy);
  vec2 n = leftNormal(center0(prev), center0(next), c, e0.xy);
  if (dot(e0.xy - c, n) < 0.0) n = -n;
  float infinity = uintBitsToFloat(0x7f800000u);
  float hi = -infinity;
  float lo = infinity;
  plus = e0;
  minus = e0;
  pick(e0, c, n, hi, lo, plus, minus);
  pick(dropped(j, 2), c, n, hi, lo, plus, minus);
  pick(dropped(j, 1), c, n, hi, lo, plus, minus);
  pick(dropped(j, 3), c, n, hi, lo, plus, minus);
}
// 布の上の点 at での、向き n の 1 世界単位あたりの device px(投影の微分)。
float pixelsPerWorld(vec2 at, vec2 n) {
  vec4 p = uProj * (uView * vec4(at, 0.0, 1.0));
  vec4 d = uProj * (uView * vec4(n, 0.0, 0.0));
  float cw = max(p.w, 1e-6);
  vec2 s = vec2(
    (d.x * cw - p.x * d.w) / (cw * cw) * 0.5 * uShadowLens.z,
    (d.y * cw - p.y * d.w) / (cw * cw) * 0.5 * uShadowLens.w);
  float ppw = shadowHypot(s);
  return ppw >= 0.0 && ppw <= SHADOW_FLOAT_MAX ? ppw : 0.0;
}

void main() {
  int i = gl_VertexID >> 1;
  int side = gl_VertexID & 1;
  vPlateNormal = aPlateNormal;
  vec4 p0 = boxTexel(uBoxPoints, 3 * i);
  int first = int(p0.w);
  int last = int(boxTexel(uBoxPoints, 3 * i + 1).w);
  int prev = i > first ? i - 1 : i;
  int next = i < last ? i + 1 : i;
  vec3 prevPlus;
  vec3 prevMinus;
  vec3 plus;
  vec3 minus;
  vec3 nextPlus;
  vec3 nextMinus;
  edgesOf(prev, first, last, prevPlus, prevMinus);
  edgesOf(i, first, last, plus, minus);
  edgesOf(next, first, last, nextPlus, nextMinus);
  vec2 before = 0.5 * (prevPlus.xy + prevMinus.xy);
  vec2 c = 0.5 * (plus.xy + minus.xy);
  vec2 after = 0.5 * (nextPlus.xy + nextMinus.xy);
  vec2 left = leftNormal(before, after, c, plus.xy);
  float h = dot(plus.xy - c, left);
  vec2 n = (h < 0.0 ? -1.0 : 1.0) * left;
  h = abs(h) <= SHADOW_FLOAT_MAX ? abs(h) : 0.0;
  float ppw = pixelsPerWorld(c, n);
  float fringe = ppw > 0.0 ? min(${ir(er)} / ppw, SHADOW_SHIFT_MAX) : 0.0;
  float blurLimit = ppw > 0.0 ? min(${ir(tr)} / ppw, SHADOW_SHIFT_MAX) : SHADOW_SHIFT_MAX;
  // 光 = (tan 光源の大きさ, sin 仰角, 光の水平の向き x, y)(SHADOW_BAND_GLSL の penumbra の並び)。
  vec4 penumbra = vec4(uShadowLens.xy, uShadowLight.xy);
  float wPlus = shadowBlurWorld(plus.z, n, penumbra, blurLimit);
  float wMinus = shadowBlurWorld(minus.z, n, penumbra, blurLimit);
  float outward = side == 0 ? 1.0 : -1.0;
  float w = side == 0 ? wPlus : wMinus;
  vec2 o = outward * n;
  // 帯の半幅 h + w + fringe と、曲がりの内側の抑え(3 点の外接円の半径。h + fringe より狭めない。線の端の点は抑えない)。
  float ext = shadowHalfWidth(h, w, fringe, dot(o, left), i > first && i < last, before, c, after);
  vec2 at = (side == 0 ? plus.xy : minus.xy) + o * (ext - h);
  vNormal = vec3(h, wPlus, wMinus);
  vAcross = outward * ext;
  vec4 range = texelFetch(uBoxRange, ivec2(0, 0), 0);
  float depth = boxTexel(uBoxPoints, 3 * i + 2).w + 0.5 * abs(range.w);
  vWorld = vec3(at, 0.0);
  vec4 clip = uProj * (uView * vec4(vWorld, 1.0));
  clip.z = (depth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,or=[En,Dn,On,An,jn];function sr(e,t=!1){let n=e.getExtension(`KHR_parallel_shader_compile`)!==null,r=(t,n)=>{let r=e.getUniformLocation(t,n);if(r===null)throw Error(`WebGL band uniform ${n} is unavailable`);return r},i=e=>{let t=t=>r(e,t);return{program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),fill:t(`uFill`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`)}},a=t?void 0:i(Bn(e)),o=e.createVertexArray(),s=e.createBuffer(),c=e.createBuffer(),l=e.createBuffer(),u=null,d=new Float32Array;if(!o||!s||!c||!l)throw Error(`Unable to create WebGL band buffers`);e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,s),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c);for(let t=0;t<4;t+=1)e.enableVertexAttribArray(t);e.bindVertexArray(null);let f=new Float32Array,p=new Float32Array,m=new Float64Array,h=new Float64Array,g=new Float32Array(16),_=new Float32Array(16),v=0,y=-1,b=-1,x,S=t=>{let n=pn*mn,r=t*n;e.bindBuffer(e.ARRAY_BUFFER,s),e.vertexAttribPointer(0,3,e.FLOAT,!1,n,r),e.vertexAttribPointer(1,3,e.FLOAT,!1,n,r+3*mn),e.vertexAttribPointer(2,1,e.FLOAT,!1,n,r+6*mn),e.bindBuffer(e.ARRAY_BUFFER,l),e.vertexAttribPointer(3,1,e.FLOAT,!1,mn,t*mn)},C=new Map,w=new Set,T=(e,t)=>`${e}\u0000${t}`,E=(t,n)=>{let r=T(t,n);if(!(C.has(r)||w.has(t)||w.has(n)))try{C.set(r,Vn(e,t,n))}catch{}},D=(t,n)=>{let r=T(t,n),i=C.get(r);if(i)return C.delete(r),Hn(e,i,w);if(w.has(t)||w.has(n))throw Error(`WebGL band shader compilation failed`);return Bn(e,t,n,w)},O=(t,n)=>{let r=T(t,n),i=C.get(r);return i?(C.delete(r),Hn(e,i,w)):Bn(e,t,n)};t&&E(hn,zn);let k=()=>(a??=i(O(hn,zn)),a),A=(t,n)=>{let r=T(t,n),i=C.get(r);i&&(C.delete(r),Un(e,i))},j,M=!1,N=new Float32Array,P=new Float32Array,F=new Float64Array,I=()=>{if(j||M)return j;let t;try{t=O(gn,Mn)}catch{M=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),M=!0;return}let i=e=>r(t,e);return j={program:t,view:i(`uView`),proj:i(`uProj`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),ambient:i(`uAmbient`),diffuse:i(`uDiffuse`),silk:i(`uSilk`),streak:i(`uStreak`),tangentBuffer:n},j},ee,L=!1,R=()=>{if(ee||L)return ee;let e;try{e=O(Nn,Pn)}catch{L=!0;return}let t=t=>r(e,t);return ee={program:e,view:t(`uView`),proj:t(`uProj`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),eye:t(`uEye`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),rubber:t(`uRubber`)},ee},z,B=!1,V=()=>{if(z||B)return z;let t;try{t=O(gn,Fn)}catch{B=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),B=!0;return}let i=e=>r(t,e);return z={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),tangentBuffer:n},z},H,te=!1,U=!1,W=()=>{if(H||te)return H;let t;try{t=D(_n,In)}catch{te=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),te=!0;return}let i=e=>r(t,e);try{H={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),thick:i(`uThick`),boxSpan:i(`uBoxSpan`),slopeBuffer:n}}catch{e.deleteProgram(t),e.deleteBuffer(n),te=!0;return}return H},ne,G=!1,re=!1,K=()=>{if(ne||G)return ne;let t;try{t=O(gn,Ln)}catch{G=!0;return}let n=e=>r(t,e);try{ne={program:t,view:n(`uView`),proj:n(`uProj`),pass:n(`uPass`),light:n(`uLight`),eye:n(`uEye`),scatter:n(`uScatter`),scatterColor:n(`uScatterColor`),scatterB:n(`uScatterB`)}}catch{e.deleteProgram(t),G=!0;return}return ne},ie=0,q=-1,ae=new Float64Array,oe=new Float64Array,J=new Float64Array,se=new Float64Array,ce=!1,le=(e,t,n)=>{for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},ue=(e,t,n)=>{let r=e.length>=n?e:new Float64Array(n);for(let e=0;e<n;e+=1)r[e]=t[e];return r},de=e=>{let t=e.count>0?e.start[e.count]:0,n=e.band,r=e.bandNormal,i=n!==void 0&&r!==void 0;q===e.count&&ce===i&&le(ae,e.start,e.count+1)&&le(oe,e.center,t*3)&&(!i||le(J,n,t*3)&&le(se,r,t*3))||(ie+=1,q=e.count,ce=i,ae=ue(ae,e.start,e.count+1),oe=ue(oe,e.center,t*3),i&&(J=ue(J,n,t*3),se=ue(se,r,t*3)))},fe=0,pe,me=-1,he=e=>{me!==fe&&(me=fe,de(e))},Y=-1,ge=(e,t,n)=>(he(e),F.length<n*3&&(F=new Float64Array(n*3),Y=-1),Y!==ie&&(Ut({count:e.count,start:e.start,center:e.center,bandNormal:t},F),Y=ie),F),_e=!1,ve,ye=!1,be,xe=!1,Se,Ce=!1,we,Te=!1,Ee=(t,n)=>{let i;try{i=D(Cn,t)}catch{return}try{return n(e=>r(i,e),i)}catch{e.deleteProgram(i);return}},De=e=>({faceBase:e(`uFaceBase`),points:e(`uBoxPoints`),values:e(`uBoxValues`),corners:e(`uBoxCorners`),range:e(`uBoxRange`)}),Oe=()=>(be||xe||(be=Ee(zn,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),shadow:e(`uShadow`),shadowColor:e(`uShadowColor`),shadowAlpha:e(`uShadowAlpha`),cloth:e(`uCloth`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),viewDir:e(`uViewDir`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),box:De(e)})),xe=!be),be),ke=()=>(Se||Ce||(Se=Ee(Pn,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),rubber:e(`uRubber`),box:De(e)})),Ce=!Se),Se),Ae=()=>(we||Te||(we=Ee(Mn,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),silk:e(`uSilk`),streak:e(`uStreak`),box:De(e)})),Te=!we),we),je,Me=!1,Ne=!1,Pe=()=>(je||Me||(je=Ee(In,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),glass:e(`uGlass`),glassB:e(`uGlassB`),glassC:e(`uGlassC`),thick:e(`uThick`),box:De(e)})),Me=!je),je),Fe,Ie=!1,Le=()=>{if(Fe||Ie)return Fe;let t;try{t=D(ar,zn)}catch{Ie=!0;return}let n=e=>r(t,e);try{Fe={program:t,view:n(`uView`),proj:n(`uProj`),shadow:n(`uShadow`),shadowColor:n(`uShadowColor`),shadowAlpha:n(`uShadowAlpha`),cloth:n(`uCloth`),front:n(`uFront`),back:n(`uBack`),light:n(`uLight`),viewDir:n(`uViewDir`),ambient:n(`uAmbient`),diffuse:n(`uDiffuse`),plate:n(`uPlate`),points:n(`uBoxPoints`),corners:n(`uBoxCorners`),range:n(`uBoxRange`),shadowLight:n(`uShadowLight`),shadowLens:n(`uShadowLens`)}}catch{e.deleteProgram(t),Ie=!0;return}return Fe},Re,ze=!1,Be=()=>(Re||ze||(Re=Ee(Rn,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),light:e(`uLight`),eye:e(`uEye`),scatter:e(`uScatter`),scatterColor:e(`uScatterColor`),scatterB:e(`uScatterB`),thick:e(`uThick`),box:De(e)})),ze=!Re),Re),Ve=(e,t,n=!1)=>{let r=[],i=(e,t)=>{r.push([e,t])};if(e===`glass`?(!je&&!Me&&i(Cn,In),t&&!Re&&!ze&&i(Cn,Rn)):(e===`silk`&&!we&&!Te&&i(Cn,Mn),e===`standard`&&!be&&!xe&&i(Cn,zn),e===`silk`||n&&e!==`rubber`||Se||Ce||i(Cn,Pn)),!ve&&!ye)for(let e of or)i(wn,e);return!Fe&&!Ie&&i(ar,zn),r},He=(e,t,n=!1)=>{for(let[r,i]of Ve(e,t,n))E(r,i)},Ue=e=>{let t=[];if(e===`silk`&&!we&&!Te&&t.push([Cn,Mn]),e===`rubber`&&!Se&&!Ce&&t.push([Cn,Pn]),e===`standard`&&!be&&!xe&&t.push([Cn,zn]),!ve&&!ye)for(let e of or)t.push([wn,e]);return!Fe&&!Ie&&t.push([ar,zn]),t},We=e=>{for(let[t,n]of Ue(e))E(t,n)},Ge=(t,n)=>{let r=C.get(T(t,n));return r!==void 0&&e.getProgramParameter(r.program,rr)!==!0},Ke=e=>{for(let[t,n]of e)E(t,n);let t=!1;for(let[n,r]of e)Ge(n,r)&&(t=!0);return t},qe=!1,Je,Ye,Xe=(e,t)=>{let n=t?.name,r=[];if(a||r.push([hn,zn]),n===`silk`&&!j&&!M&&r.push([gn,Mn]),n===`rubber`&&!ee&&!L&&r.push([Nn,Pn]),n===`glass`&&!z&&!B&&r.push([gn,Fn]),Ke(r))return!1;k(),n===`silk`&&I(),n===`rubber`&&R(),n===`glass`&&V();let i=!(Ht(e.band?.thickness)>0),o=n===`glass`&&e.band?.glassMode===`scatter`,s=[];if(n===`glass`&&z)i?(s.push(...Ue(`glass`)),t?.dispersionMode===`plate`&&!H&&!te&&s.push([_n,In]),o&&!ne&&!G&&s.push([gn,Ln])):s.push(...Ve(`glass`,o));else if(n===`glass`)i&&s.push(...Ue(`standard`));else{let e=n===`silk`&&j?`silk`:n===`rubber`&&ee?`rubber`:`standard`;s.push(...i?Ue(e):Ve(e,!1))}return!Ke(s)},Ze=t=>{if(!n)return!1;let r=(t,n)=>{let r=C.get(T(t,n));return r!==void 0&&e.getProgramParameter(r.program,rr)===!1};return t===`silk`&&!we&&!Te&&r(Cn,Mn)||t===`rubber`&&!Se&&!Ce&&r(Cn,Pn)||t===`standard`&&!be&&!xe&&r(Cn,zn)||!ve&&!ye&&or.some(e=>r(wn,e))?!0:!Fe&&!Ie&&r(ar,zn)},Qe=()=>{if(ve||ye)return ve;if(!e.getExtension(`EXT_color_buffer_float`)){for(let e of or)A(wn,e);ye=!0;return}let t=[],n=(n,r)=>{let i=D(wn,n);return t.push(i),{program:i,u:Object.fromEntries(r.map(t=>[t,e.getUniformLocation(i,t)]))}},r;try{r={valuesPass:n(En,[`uBoxPoints`,`uTexels`,`uDepth`,`uRho`]),spanPass:n(Dn,[`uBoxPoints`,`uBoxValues`,`uBoxSpan`,`uCount`,`uStride`,`uSlope`]),cornerPass:n(On,[`uBoxPoints`,`uBoxSpan`,`uTexels`,`uHalfWidth`]),reduceFirst:n(An,[`uBoxCorners`,`uCount`,`uRow`,`uFinal`,`uSlotSign`]),reduceNext:n(jn,[`uBoxStage`,`uSize`,`uFinal`,`uSlotSign`])}}catch{for(let n of t)e.deleteProgram(n);for(let e of or)A(wn,e);ye=!0;return}let i=e.createVertexArray(),a=e.createVertexArray(),s=e.createFramebuffer(),l=Array.from({length:10},()=>e.createTexture());if(!i||!a||!s||l.some(e=>!e)){i&&e.deleteVertexArray(i),a&&e.deleteVertexArray(a),s&&e.deleteFramebuffer(s);for(let t of l)t&&e.deleteTexture(t);for(let n of t)e.deleteProgram(n);ye=!0;return}e.bindVertexArray(i),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c),e.activeTexture($e[0]);for(let t of l)e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(o);let u=l,d=e=>({texture:u[e],width:0,rows:0}),f=Number(e.getParameter(e.MAX_TEXTURE_SIZE));return ve={vao:i,points:{textures:u.slice(0,3),rows:[0,0,0],turn:2,texels:3,data:new Float32Array},values:d(3),corners:d(4),range:d(5),spans:[d(6),d(7)],stages:[d(8),d(9)],framebuffer:s,passVao:a,...r,maxRows:Number.isFinite(f)&&f>0?Math.min(f,xn):xn},ve},$e=[e.TEXTURE6,e.TEXTURE7,e.TEXTURE8,e.TEXTURE9],et=(t,n,r)=>{t.turn=(t.turn+1)%3;let i=t.texels===0?1:vn;e.activeTexture($e[n]),e.bindTexture(e.TEXTURE_2D,t.textures[t.turn]),t.rows[t.turn]!==r&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,i,r,0,e.RGBA,e.FLOAT,null),t.rows[t.turn]=r),e.texSubImage2D(e.TEXTURE_2D,0,0,0,i,r,e.RGBA,e.FLOAT,t.data,0)},tt=(e,t)=>Math.max(1,Math.ceil(e*t/vn)),nt=(e,t)=>{let n=4*vn*t;return e.data.length<n&&(e.data=new Float32Array(n)),e.data},rt=(t,n,r)=>{(t.width!==n||t.rows!==r)&&(e.activeTexture($e[0]),e.bindTexture(e.TEXTURE_2D,t.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,null),t.width=n,t.rows=r)},it=-1,at=NaN,ot=NaN,st=0,ct=e=>{let t=0;for(let n=0;n<e.count;n+=1)t=Math.max(t,e.start[n+1]-e.start[n]);let n=0;for(;2**n<t;)n+=1;return n},lt=(t,n,r,i,a,o,s,c)=>{he(n);let l=n.band,u=n.bandNormal,d=n.center,f=1/(n.count+1),p=it===ie&&Object.is(at,i)&&Object.is(ot,a)&&st===r,m=tt(1,r);if(!p){let e=nt(t.points,tt(3,r));for(let t=0;t<n.count;t+=1){let r=n.start[t],i=n.start[t+1]-1,a=1-(t+1)*f;for(let t=r;t<=i;t+=1){for(let n=0;n<3;n+=1)e[t*12+n]=d[t*3+n],e[t*12+4+n]=l[t*3+n],e[t*12+8+n]=u[t*3+n];e[t*12+3]=r,e[t*12+7]=i,e[t*12+11]=a}}et(t.points,0,tt(3,r)),rt(t.values,vn,tt(2,r)),rt(t.corners,vn,tt(4,r)),rt(t.spans[0],vn,m),rt(t.spans[1],vn,m)}let h=[],g=Math.ceil(vn/kn),_=Math.ceil(m/kn);for(h.push([g,_]);g>1||_>1;)g=Math.ceil(g/kn),_=Math.ceil(_/kn),h.push([g,_]);let v=h.length-1,y=e=>e===v?t.range:t.stages[e&1];h.forEach(([e,t],n)=>rt(y(n),e,t));let b=(t,n)=>{e.activeTexture($e[t]),e.bindTexture(e.TEXTURE_2D,n)},x=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.texture,0),e.viewport(0,0,t.width,t.rows)},S=(t,n,r)=>{e.useProgram(t.program),r(t.u),x(n),e.drawArrays(e.TRIANGLES,0,3)};e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.bindVertexArray(t.passVao);let C=t.points.textures[t.points.turn];if(!p){let o=Ht(a);b(0,C),S(t.valuesPass,t.values,t=>{e.uniform1i(t.uBoxPoints,Sn),e.uniform1i(t.uTexels,2*r),e.uniform1f(t.uDepth,o),e.uniform1f(t.uRho,Gt)}),b(1,t.values.texture);let s=ct(n),c=1;for(let n=-1;n<s;n+=1){let i=1-c;b(2,t.spans[c].texture),S(t.spanPass,t.spans[i],t=>{e.uniform1i(t.uBoxPoints,Sn),e.uniform1i(t.uBoxValues,7),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uCount,r),e.uniform1i(t.uStride,n<0?0:2**n),e.uniform1f(t.uSlope,Kt)}),c=i}b(2,t.spans[c].texture),S(t.cornerPass,t.corners,t=>{e.uniform1i(t.uBoxPoints,Sn),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uTexels,4*r),e.uniform1f(t.uHalfWidth,i)}),it=ie,at=i,ot=a,st=r}let w=o?f:-f;b(2,t.corners.texture),S(t.reduceFirst,y(0),t=>{e.uniform1i(t.uBoxCorners,8),e.uniform1i(t.uCount,r),e.uniform4f(t.uRow,s[2],s[6],s[10],s[14]),e.uniform1i(t.uFinal,+(v===0)),e.uniform1f(t.uSlotSign,w)});for(let n=1;n<=v;n+=1){let r=y(n-1);b(3,r.texture),S(t.reduceNext,y(n),t=>{e.uniform1i(t.uBoxStage,9),e.uniform2i(t.uSize,r.width,r.rows),e.uniform1i(t.uFinal,+(n===v)),e.uniform1f(t.uSlotSign,w)})}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.enable(e.BLEND),c&&e.enable(e.DEPTH_TEST),b(0,C),b(1,t.values.texture),b(2,t.corners.texture),b(3,t.range.texture),e.activeTexture(e.TEXTURE0)},ut=()=>{for(let t=0;t<4;t+=1)e.activeTexture($e[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},dt=(t,n)=>{e.uniform1i(t.points,Sn),e.uniform1i(t.values,7),e.uniform1i(t.corners,8),e.uniform1i(t.range,9),e.uniform1i(t.faceBase,n)},ft=(e,t)=>{if(e.count!==y||t!==b||!x)return!1;if(x===e.start)return!0;for(let t=0;t<=e.count;t+=1)if(x[t]!==e.start[t])return!1;return!0},pt=(t,n)=>{let r=0;for(let e=0;e<t.count;e+=1)r+=Math.max(0,t.start[e+1]-t.start[e]-1);let i=new Uint32Array(r*6),a=0;for(let e=0;e<t.count;e+=1)for(let n=t.start[e];n+1<t.start[e+1];n+=1){let e=n*2;i[a]=e,i[a+1]=e+1,i[a+2]=e+2,i[a+3]=e+2,i[a+4]=e+1,i[a+5]=e+3,a+=6}e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW),v=a,y=t.count,b=n,x=Uint32Array.from(t.start.subarray(0,t.count+1))},mt=(t,n,r,i,a,o,s)=>{let c=n.light?.size??0,l={x:a,y:o},u=e.drawingBufferWidth,d=e.drawingBufferHeight,p=r.view,g=r.proj,_=(e,t,n,r)=>{let i=0;for(let a=0;a<4;a+=1){let o=g[a*4+e];o!==0&&(i+=o*(p[a]*t+p[4+a]*n+p[12+a]*r))}return i},v=(e,t,n,r)=>{let i=_(0,e,t,1),a=_(1,e,t,1),o=Math.max(_(3,e,t,1),1e-6),s=_(0,n,r,0),c=_(1,n,r,0),l=_(3,n,r,0),f=(s*o-i*l)/(o*o)*.5*u,p=(c*o-a*l)/(o*o)*.5*d,m=Math.hypot(f,p);return Number.isFinite(m)?m:0},y=e=>.5*(m[e*4]+m[e*4+2]),b=e=>.5*(m[e*4+1]+m[e*4+3]);for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,a=e<r?e+1:e,o=y(e),u=b(e),d=m[e*4],p=m[e*4+1],g=y(a)-y(t),_=b(a)-b(t),x=Math.hypot(g,_),S=0,C=1;if(x>1e-12)S=-_/x,C=g/x;else{let e=Math.hypot(d-o,p-u);e>1e-12&&(S=(d-o)/e,C=(p-u)/e)}let w=(d-o)*S+(p-u)*C,T=w<0?-1:1,E=T*S,D=T*C;w=Number.isFinite(w)?Math.abs(w):0;let O=v(o,u,E,D),k=O>0?Math.min(er/O,nr):0,A=O>0?Math.min(tr/O,nr):nr,j=e=>{let t=Ct({z:h[e],elevation:i,size:c,dir:l,normal:{x:E,y:D}}),n=Math.min(bt*t,A);return Number.isFinite(n)&&n>0?n:0},M=j(e*2),N=j(e*2+1),P=1/0,F=0;if(e>n&&e<r){let e=o-y(t),n=u-b(t),r=y(a)-o,i=b(a)-u;F=e*i-n*r,F!==0&&(P=Math.hypot(e,n)*Math.hypot(r,i)*x/(2*Math.abs(F)))}for(let t=0;t<2;t+=1){let n=t===0?1:-1,r=e*2+t,i=t===0?M:N,a=n*E,o=n*D,c=w+i+k;i>0&&(a*S+o*C)*F>0&&(c=Math.min(c,Math.max(w+k,P)));let l=c-w,u=s+r*pn;f[u]=m[r*2]+a*l,f[u+1]=m[r*2+1]+o*l,f[u+3]=w,f[u+4]=M,f[u+5]=N,f[u+6]=n*c}}}},ht=(t,n,r,i)=>{let a=t.bandNormal,o=t.start[t.count];d.length<o*6&&(d=new Float32Array(o*6));for(let e=0;e<o;e+=1)for(let t=0;t<3;t+=1){let n=a?a[e*3+t]:0,r=Number.isFinite(n)?n:0;d[e*6+t]=r,d[e*6+3+t]=r}e.uniform4f(r,Kn(n.eta,1),Kn(n.dispersion,0),i??Kn(n.tint,0),1),u??=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,d.subarray(0,o*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Yn,3,e.FLOAT,!1,3*mn,0),e.enableVertexAttribArray(Yn)},gt=(t,n,r)=>{let i=n.proj[11];if(i!==0){let a=-r[12],o=-r[13],s=-n.proj[15]/i-r[14];e.uniform4f(t,r[0]*a+r[1]*o+r[2]*s,r[4]*a+r[5]*o+r[6]*s,r[8]*a+r[9]*o+r[10]*s,1)}else e.uniform4f(t,r[2],r[6],r[10],0)};return{silkUnavailable:()=>M,rubberUnavailable:()=>L,glassUnavailable:()=>B,thickUnavailable:()=>te&&U||Ne,boxWallUnavailable:()=>_e,scatterUnavailable:()=>re,provisional:()=>pe!==void 0,linkSettled:()=>pe===void 0||!Ze(pe),warm(t,n){let r=t?.name,i=C.size;r===`glass`?z&&He(`glass`,n===!0,!0):r===`silk`?j?He(`silk`,!1,!0):M&&He(`standard`,!1,!0):r===`rubber`?ee?He(`rubber`,!1,!0):L&&He(`standard`,!1,!0):He(`standard`,!1,!0),C.size>i&&e.flush()},ready(n,r){return!t||(Je=n,Ye=r,qe=!Xe(n,r),qe&&e.flush(),!qe)},pending:()=>qe,settle(){return qe&&Je&&(qe=!Xe(Je,Ye)),!qe},draw(t,n,r,i,a,c,u){let d=k(),y=Ht(n.band?.thickness),b=c?.name===`glass`?y:0;_e=!1,Ne=!1;let x=c?.name===`glass`&&c.dispersionMode===`plate`;U=b>0||x;let C=c?.name===`glass`&&n.band?.glassMode===`scatter`;re=!1,pe=void 0;let w=t.band,T=t.bandNormal;if(!w||!T||!n.band)return;fe+=1;let E=t.start[t.count],D=Math.max(0,n.band.width)/2,O=n.light?.dir.x??Qn,A=n.light?.dir.y??$n,j=n.light?.elevation??Zn,M=Math.tan(j);e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,s);let ee=E*4*pn;f.length<ee&&(f=new Float32Array(ee),e.bufferData(e.ARRAY_BUFFER,f.byteLength,e.DYNAMIC_DRAW)),ft(t,E)||pt(t,E);let L=a.view,z=n.view,B=dn(z)||z===void 0;p.length<E*4&&(p=new Float32Array(E*4)),m.length<E*4&&(m=new Float64Array(E*4)),h.length<E*2&&(h=new Float64Array(E*2));let H,te,ne,G,ie=!(y>0);if(ie&&v>0){let e=c?.name===`glass`&&V()!==void 0;e||(H=c?.name===`silk`&&I()?`silk`:c?.name===`rubber`&&R()?`rubber`:`standard`),We(H??`glass`);let t=!1;Ze(H??`glass`)?pe=H??`glass`:t=e?!0:H===`silk`?Ae()!==void 0:H===`rubber`?ke()!==void 0:Oe()!==void 0;let n=t?Qe():void 0,r=n&&tt(4,E)<=n.maxRows&&Le()?n:void 0;e?G=r:te=r}if(y>0&&v>0){let e=!1,t=c?.name===`glass`&&V()!==void 0;if(c?.name!==`glass`&&(H=c?.name===`silk`&&I()?`silk`:c?.name===`rubber`&&R()?`rubber`:`standard`),t?He(`glass`,C):H&&He(H,!1),c?.name===`glass`?t&&(e=Pe()!==void 0,Ne=!0):(e=H===`silk`?Ae()!==void 0:(H===`rubber`||Oe()!==void 0)&&ke()!==void 0,_e=!0),Ne||_e){let t=e?Qe():void 0,n=t&&tt(4,E)<=t.maxRows&&Le()?t:void 0;Ne?(ne=n,Ne=!n):(te=n,_e=!n)}}let q=te??ne??G,ae=!te&&!ne;if(ae){let r=0;for(let e=0;e<E;e+=1){let n=t.center[e*3+2]+D;n>r&&(r=n)}let i=1/(t.count+1),o=E*2*pn,s=1/0,c=-1/0;for(let e=0;e<t.count;e+=1){let n=1-(e+1)*i;for(let a=t.start[e];a<t.start[e+1];a+=1){let e=t.center[a*3],l=t.center[a*3+1],u=t.center[a*3+2],d=w[a*3]*D,g=w[a*3+1]*D,_=w[a*3+2]*D;for(let t=0;t<2;t+=1){let v=t===0?1:-1,y=e+v*d,b=l+v*g,x=Math.max(0,u+v*_),S=(a*2+t)*pn,C=o+S,w=x===0?0:x/M;f[S]=y,f[S+1]=b,f[S+2]=x;let D=a*2+t;if(B)p[D]=n+i*(.5-.45*(r>0?x/r:0));else{let e=L[2]*y+L[6]*b+L[10]*x+L[14];p[D]=e,e<s&&(s=e),e>c&&(c=e)}p[E*2+D]=n+i*.5,m[D*2]=y-O*w,m[D*2+1]=b-A*w,h[D]=x,f[S+3]=T[a*3],f[S+4]=T[a*3+1],f[S+5]=T[a*3+2],f[S+6]=v,f[C+2]=0}}}if(q||mt(t,n,a,j,O,A,o),!B&&E>0){let e=c-s,t=Number.isFinite(e)&&e>1e-9?.98/e:0;for(let e=0;e<E*2;e+=1)p[e]=t===0?.5:.01+(c-p[e])*t}ee>0&&e.bufferSubData(e.ARRAY_BUFFER,0,f,0,ee),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,p.subarray(0,E*4),e.DYNAMIC_DRAW)}let oe=c?.name===`silk`?I():void 0,J=c?.name===`rubber`?R():void 0,se=c?.name===`glass`?V():void 0,ce=ne?je:void 0,le=se&&U&&!ce?W():void 0,ue=se&&C&&!(b>0)?K():void 0;se&&C&&!(b>0)&&!ue&&(re=!0);let de=se&&C&&b>0&&ce?Be():void 0;se&&C&&b>0&&!de&&(re=!0);let me=ue??de;if((oe||se)&&ae){N.length<E*6&&(N=new Float32Array(E*6));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let i=e>n?e-1:e,a=e<r?e+1:e,o=t.center[a*3]-t.center[i*3],s=t.center[a*3+1]-t.center[i*3+1],c=t.center[a*3+2]-t.center[i*3+2],l=Math.hypot(o,s,c);l>1e-12?(o/=l,s/=l,c/=l):(o=1,s=0,c=0);for(let t=0;t<2;t+=1){let n=(e*2+t)*3;N[n]=o,N[n+1]=s,N[n+2]=c}}}}e.useProgram(d.program);for(let e=0;e<16;e+=1)g[e]=a.view[e],_[e]=a.proj[e];e.uniformMatrix4fv(d.view,!1,g),e.uniformMatrix4fv(d.proj,!1,_);let he=r(n.background),Y=$t(he,Qt(n));e.uniform4f(d.shadowColor,Y[0],Y[1],Y[2],Y[3]),e.uniform1f(d.shadowAlpha,1);let ve=[0,1,2].every(e=>Y[e]<=he[e]),ye=[0,1,2].every(e=>Y[e]>=he[e]),xe=u?.forceAlphaShadow!==!0&&he[3]>=1&&(ve||ye);e.uniform4f(d.cloth,he[0],he[1],he[2],he[3]);let Ce=se?r(Gn.test(n.band.glassColor??``)?n.band.glassColor:`#ffffff`):void 0,Te=Ce??r(n.band.front),Ee=Ce??(n.band.back===void 0?Te:r(n.band.back)),De=n.band.glassHaze,Me=typeof De==`number`&&Number.isFinite(De)?Math.max(0,De):1,Ie=Kn(c?.tint,0),Re,ze;if(me&&Ce){let e=e=>[e(Ce[0],Ie,Me),e(Ce[1],Ie,Me),e(Ce[2],Ie,Me)];Re=ln(e(sn)),ze=ln(e(cn))}let Ve=Re?[...Re.color,1]:Te,Ue=Re?[...Re.color,1]:Ee;e.uniform4f(d.front,Ve[0],Ve[1],Ve[2],Ve[3]),e.uniform4f(d.back,Ue[0],Ue[1],Ue[2],Ue[3]);let Ge=Math.cos(j);if(e.uniform3f(d.light,O*Ge,A*Ge,Math.sin(j)),e.uniform3f(d.viewDir,L[2],L[6],L[10]),e.uniform1f(d.ambient,i.ambient),e.uniform1f(d.diffuse,i.diffuse),e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.enable(e.DEPTH_TEST),e.depthMask(!0),v>0){e.disable(e.DEPTH_TEST);let r=se!==void 0&&c?.name===`glass`&&u?.causticZero!==!0,s=q?Fe:void 0;if(q&&s){lt(q,t,E,D,y,B,L,!1),e.bindVertexArray(q.vao);let a=s;e.useProgram(a.program),e.uniformMatrix4fv(a.view,!1,g),e.uniformMatrix4fv(a.proj,!1,_),e.uniform4f(a.shadowColor,Y[0],Y[1],Y[2],Y[3]),e.uniform1f(a.shadowAlpha,1),e.uniform4f(a.cloth,he[0],he[1],he[2],he[3]),e.uniform4f(a.front,Ve[0],Ve[1],Ve[2],Ve[3]),e.uniform4f(a.back,Ue[0],Ue[1],Ue[2],Ue[3]),e.uniform3f(a.light,O*Ge,A*Ge,Math.sin(j)),e.uniform3f(a.viewDir,L[2],L[6],L[10]),e.uniform1f(a.ambient,i.ambient),e.uniform1f(a.diffuse,i.diffuse),e.uniform1i(a.points,Sn),e.uniform1i(a.corners,8),e.uniform1i(a.range,9),e.uniform4f(a.shadowLight,O,A,M,0),e.uniform4f(a.shadowLens,St(n.light?.size??0),Math.sin(j),e.drawingBufferWidth,e.drawingBufferHeight),e.uniform1i(a.shadow,xe?1:3),r&&ht(t,c,a.plate,Re?.tint)}else e.uniform1i(d.shadow,xe?1:3),S(E*2),r&&ht(t,c,d.plate,Re?.tint);xe?(e.blendEquation(ve?e.MIN:e.MAX),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),e.blendEquation(e.FUNC_ADD)):(e.colorMask(!1,!1,!1,!0),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.blendEquation(e.MAX),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),e.blendEquation(e.FUNC_ADD),e.colorMask(!0,!0,!0,!0),e.blendFuncSeparate(e.DST_ALPHA,e.ONE_MINUS_DST_ALPHA,u?.forceAlphaShadow?e.ZERO:e.ONE,u?.forceAlphaShadow?e.ONE:e.ZERO),s&&(r&&e.uniform4f(s.plate,0,0,0,0),e.useProgram(d.program)),e.uniform1i(d.shadow,2),e.uniform1i(d.fill,1),e.drawArrays(e.TRIANGLES,0,3),e.uniform1i(d.fill,0),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)),r&&(e.disableVertexAttribArray(Yn),s?xe&&e.uniform4f(s.plate,0,0,0,0):e.uniform4f(d.plate,0,0,0,0)),G&&(ut(),e.bindVertexArray(o)),u?.afterShadow?.(),e.bindVertexArray(o),e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.depthFunc(e.LESS);let l=(t,n)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Te[0],Te[1],Te[2],Te[3]),e.uniform4f(t.back,Ee[0],Ee[1],Ee[2],Ee[3]),e.uniform3f(t.light,O*Ge,A*Ge,Math.sin(j)),gt(t.eye,a,L),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform4f(t.silk,Kn(n.gloss,0),Math.max(0,Kn(n.sharpness,0)),Kn(n.shift,0),Math.min(1,Math.max(0,Kn(n.dim,0)))),e.uniform1f(t.streak,Math.max(0,Kn(n.streak,Wn)))},f=(t,n,r,o)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Te[0],Te[1],Te[2],Te[3]),e.uniform4f(t.back,Ee[0],Ee[1],Ee[2],Ee[3]),e.uniform3f(t.light,O*Ge,A*Ge,Math.sin(j)),gt(t.eye,a,L),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform3f(t.rubber,n,r,o)},p=ie?1:4,m=(t,n)=>{ie&&(t.flatThick===void 0&&(t.flatThick=e.getUniformLocation(n,`uThick`)),e.uniform4f(t.flatThick,0,D,0,1))},h=t=>{ie&&t.flatThick&&e.uniform4f(t.flatThick,0,0,0,0)};if(te){if(e.bindVertexArray(te.vao),H===`silk`&&we&&c)l(we,c),dt(we.box,0),m(we.box,we.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,p),h(we.box);else if(H===`rubber`&&Se&&c)f(Se,Kn(c.gloss,0),Math.max(0,Kn(c.sharpness,0)),Kn(c.rim,0)),dt(Se.box,0),m(Se.box,Se.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,p),h(Se.box);else if(be&&(ie||Se)){let t=be;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.shadowColor,Y[0],Y[1],Y[2],Y[3]),e.uniform1f(t.shadowAlpha,1),e.uniform4f(t.cloth,he[0],he[1],he[2],he[3]),e.uniform4f(t.front,Ve[0],Ve[1],Ve[2],Ve[3]),e.uniform4f(t.back,Ue[0],Ue[1],Ue[2],Ue[3]),e.uniform3f(t.light,O*Ge,A*Ge,Math.sin(j)),e.uniform3f(t.viewDir,L[2],L[6],L[10]),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform1i(t.shadow,0),dt(t.box,0),m(t.box,t.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,ie?1:2),h(t.box),!ie&&Se&&(f(Se,0,1,0),dt(Se.box,2),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,2))}ut()}else if(oe&&c)l(oe,c),S(0),e.bindBuffer(e.ARRAY_BUFFER,oe.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,N.subarray(0,E*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Jn,3,e.FLOAT,!1,3*mn,0),e.enableVertexAttribArray(Jn),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),e.disableVertexAttribArray(Jn);else if(J&&c)f(J,Kn(c.gloss,0),Math.max(0,Kn(c.sharpness,0)),Kn(c.rim,0)),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0);else if(se&&c){let n=ce??le??se;e.useProgram(n.program),e.uniformMatrix4fv(n.view,!1,g),e.uniformMatrix4fv(n.proj,!1,_),e.uniform4f(n.front,Te[0],Te[1],Te[2],Te[3]),e.uniform4f(n.back,Ee[0],Ee[1],Ee[2],Ee[3]),e.uniform3f(n.light,O*Ge,A*Ge,Math.sin(j)),gt(n.eye,a,L),e.uniform4f(n.glass,Kn(c.tint,0),Kn(c.edge,1),Kn(c.mirror,0),Kn(c.gloss,0));let r=c.dispersionMode===`shift`;e.uniform4f(n.glassB,Kn(c.sharpness,1),Kn(c.eta,1),0,r?Kn(c.secondShift,0):0),e.uniform4f(n.glassC,Kn(c.dispersion,0),Kn(c.secondGloss,0),Kn(c.secondWidth,0),+!!r);let o=ce??le;o&&e.uniform4f(o.thick,b,D,+!!x,+!!ce);let s=v;if(ce&&ne)e.bindVertexArray(ne.vao),dt(ce.box,0);else if(S(0),e.bindBuffer(e.ARRAY_BUFFER,se.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,N.subarray(0,E*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Jn,3,e.FLOAT,!1,3*mn,0),e.enableVertexAttribArray(Jn),le){ge(t,T,E),P.length<E*6&&(P=new Float32Array(E*6));for(let e=0;e<E;e+=1)for(let t=0;t<2;t+=1){let n=(e*2+t)*3;P[n]=F[e*3],P[n+1]=F[e*3+1],P[n+2]=F[e*3+2]}e.bindBuffer(e.ARRAY_BUFFER,le.slopeBuffer),e.bufferData(e.ARRAY_BUFFER,P.subarray(0,E*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Xn,3,e.FLOAT,!1,3*mn,0),e.enableVertexAttribArray(Xn)}e.disable(e.DEPTH_TEST),e.uniform1i(n.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.ONE);let l=()=>{ce?e.drawElementsInstanced(e.TRIANGLES,s,e.UNSIGNED_INT,0,4):e.drawElements(e.TRIANGLES,s,e.UNSIGNED_INT,0)};if(l(),me&&ze){let[t,r,i]=ze.color;e.uniform4f(n.front,t,r,i,1),e.uniform4f(n.back,t,r,i,1),e.uniform4f(n.glass,ze.tint,Kn(c.edge,1),Kn(c.mirror,0),Kn(c.gloss,0))}if(e.uniform1i(n.pass,1),e.blendFuncSeparate(e.ONE,e.ONE,e.ZERO,e.ONE),l(),me&&Ce){let t=me;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform3f(t.light,O*Ge,A*Ge,Math.sin(j)),gt(t.eye,a,L),e.uniform4f(t.scatter,Me,Ie,i.ambient,i.diffuse),e.uniform4f(t.scatterColor,Ce[0],Ce[1],Ce[2],he[3]),e.uniform4f(t.scatterB,Kn(c.eta,1),Kn(c.edge,1),0,0),de&&(e.uniform4f(de.thick,b,D,+!!x,1),dt(de.box,0)),e.uniform1i(t.pass,2),e.enable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,qn),e.colorMask(!1,!1,!1,!0),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),l(),e.disable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,0),e.disable(e.DEPTH_TEST),e.colorMask(!0,!0,!0,!0),e.uniform1i(t.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA),l(),e.useProgram(n.program),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!1),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ZERO,e.ONE),l(),e.useProgram(t.program),e.uniform1i(t.pass,3),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ONE,e.ZERO),l(),he[3]<1&&(e.disable(e.DEPTH_TEST),e.colorMask(!1,!1,!1,!0),e.uniform1i(t.pass,4),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),l(),e.colorMask(!0,!0,!0,!0)),e.disable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS)}ce?ut():(e.disableVertexAttribArray(Jn),le&&e.disableVertexAttribArray(Xn)),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}else e.uniform1i(d.shadow,0),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0)}else u?.afterShadow?.(),e.bindVertexArray(o);e.disable(e.DEPTH_TEST),e.bindVertexArray(null)}}}var cr=12,lr=.2;function ur(e,t,n,r){return Math.min(n,Math.max(t,typeof e==`number`&&Number.isFinite(e)?e:r))}function dr(e,t){let{k:n}=Qt(e),r=ur(e.plyPitch,1,1/0,6),i=typeof e.width==`number`&&Number.isFinite(e.width)?Math.max(2**-52,e.width):1,a=t??{ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0};return a.ambient=1-n,a.diffuse=n,a.specular=0,a.shininess=ur(e.shininess,1,256,cr),a.ply=ur(e.ply,0,1,0),a.plyPitch=r*i,a.plyContrast=ur(e.plyContrast,0,1,lr),a.plySlope=ur(e.plySlope,-1,1,.35),a}var fr=`この端末では素材の描き方を作れなかったので、標準で描いている`,pr=3*Math.PI,mr=.6,hr=65536;function gr(e,t,n){if(!(Number.isFinite(e)&&e>0)||!(Number.isFinite(t)&&t>0)||!(Number.isFinite(n)&&n>0))return 0;let r=e*t/n;return Number.isFinite(r)&&r>0?r:0}function _r(e){if(!(Number.isFinite(e)&&e>0))return{count:0,fade:0};let t=Math.ceil(e);return{count:t,fade:e-(t-1)}}function vr(e,t){let n=0;for(let r=0;r<e.length;r+=1)t[e[r]]>0&&(n+=1);let r=new Int32Array(n*4),i=0,a=0;for(let n=0;n<e.length;n+=1){let o=e[n],s=t[o];s>0&&(r[a*4]=i,r[a*4+1]=o,r[a*4+2]=s,r[a*4+3]=0,i+=s,a+=1)}return{table:r,total:i}}function yr(e,t){let n=e.count,r=new Int32Array(n),i=new Float32Array(n),a=new Float64Array(n),o=new Float32Array(n*4),{offsetX:s,offsetY:c,amount:l,threadWidth:u}=t;for(let t=0;t<n;t+=1){let n=e.start[t],d=e.start[t+1]-1;o[t*4]=e.center[n*3]-s,o[t*4+1]=e.center[n*3+1]-c,o[t*4+2]=e.center[d*3]-s,o[t*4+3]=e.center[d*3+1]-c;let f=gr(l,Math.hypot(o[t*4+2]-o[t*4],o[t*4+3]-o[t*4+1]),u),p=_r(f);a[t]=f,r[t]=p.count,i[t]=p.fade}let{table:d,total:f}=vr(t.order,r);return{count:r,fade:i,expect:a,needles:o,table:d,total:f}}function br(e,t){let n=mr*Math.max(0,e.curl)*3*Math.max(0,e.length)*t;return Number.isFinite(n)?n:0}function xr(e,t){return 2*br(e,t)}function Sr(e,t,n,r){let i=br(e,t);if(!(i>0))return 0;let a=Math.min(i*pr*pr/(8*r*r),4*i)*n;return Number.isNaN(a)?1/0:a}function Cr(e,t,n){let r=br(e,t);if(!(r>0))return 1;let i=e.tolerance;if(Sr(e,t,n,1)<=i)return 1;if(!(i>0)||!Number.isFinite(n))return hr;let a=Math.sqrt(r*pr*pr*n/(8*i));if(!Number.isFinite(a))return hr;let o=Math.max(2,Math.min(hr,Math.ceil(a)));for(;o>1&&Sr(e,t,n,o-1)<=i;)--o;for(;o<hr&&!(Sr(e,t,n,o)<=i);)o+=1;return o}var wr=`
const float FUZZ_LENGTH_TAIL = ${3 .toFixed(1)};
const float FUZZ_CURL_OMEGA = ${pr.toPrecision(9)};
const float FUZZ_CURL_GAIN = ${mr.toFixed(2)};
const float FUZZ_TAU = 6.28318531;

uint fuzzMix(uint x) {
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return x;
}

uint fuzzBits(float x) {
  return x == 0.0 ? 0u : floatBitsToUint(x);
}

uint fuzzLineSeed(vec4 needles) {
  uint h = 0x9e3779b9u;
  h = fuzzMix(h ^ fuzzBits(needles.x));
  h = fuzzMix(h ^ fuzzBits(needles.y));
  h = fuzzMix(h ^ fuzzBits(needles.z));
  h = fuzzMix(h ^ fuzzBits(needles.w));
  return h;
}

float fuzzRand(uint seed, int k, uint ch) {
  uint x = fuzzMix(seed + fuzzMix(uint(k)) + ch * 0x9e3779b9u);
  return float(x >> 8u) * (1.0 / 16777216.0);
}

ivec3 fuzzVertex(int v, int N) {
  int per = 2 * N + 4;
  int hair = v / per;
  int j = clamp(v - hair * per, 1, 2 * N + 2);
  int node = (j - 1) / 2;
  int side = (j - 1) - node * 2 == 0 ? -1 : 1;
  return ivec3(hair, node, side);
}

float fuzzHairT(vec4 needles, float c, int k) {
  uint seed = fuzzLineSeed(needles);
  float span = clamp(c - float(k), 0.0, 1.0);
  return c > 0.0 ? clamp((float(k) + fuzzRand(seed, k, 0u) * span) / c, 0.0, 1.0) : 0.0;
}

vec3 fuzzSafeDir(vec3 v, vec3 fallback) {
  float l = length(v);
  return l > 1e-6 ? v / l : fallback;
}

vec3 fuzzLineTangent(vec3 t0, vec3 t1, vec3 c0, vec3 c1, float f) {
  vec3 near = f < 0.5 ? t0 : t1;
  vec3 far = f < 0.5 ? t1 : t0;
  return fuzzSafeDir(mix(t0, t1, f), fuzzSafeDir(near, fuzzSafeDir(far, fuzzSafeDir(c1 - c0, vec3(1.0, 0.0, 0.0)))));
}

vec3 fuzzArchNormal(vec3 p0, vec3 pMid, vec3 pLast, float radius) {
  vec3 ch = pLast - p0;
  vec3 n = cross(ch, pMid - p0 + vec3(0.0, 0.0, radius));
  return length(n) > 1e-9 ? normalize(n) : fuzzSafeDir(vec3(ch.y, -ch.x, 0.0), vec3(0.0, -1.0, 0.0));
}

// 毛 1 本の毛ごとの値(節 q に依らない部分)。center・tangent = 線の t(fuzzHairT)での補間(tangent は fuzzLineTangent)、
// archN = fuzzArchNormal、shape = (length, curl, lean)。
// 出力: root = 根元、lenDir = 長さ·dir、curlU・curlV = 縮れの半径·円の 2 軸、rootN = 根元の法線(root − center の向き。退きは archN)。
// P221(issue #431): 前計算の pass はこれを 1 毛 = 1 texel に書き、毛の VS は fuzzHairCurve で曲線を評価するだけにする。
void fuzzHairFrame(vec4 needles, float c, int k, vec3 center, vec3 tangent, vec3 archN, float radius, vec3 shape, float threadWidth,
    out vec3 root, out vec3 lenDir, out vec3 curlU, out vec3 curlV, out vec3 rootN) {
  uint seed = fuzzLineSeed(needles);
  float L = max(0.0, shape.x * threadWidth);
  float cut = 1.0 - exp(-FUZZ_LENGTH_TAIL);
  float len = min(FUZZ_LENGTH_TAIL * L, -L * log(1.0 - fuzzRand(seed, k, 1u) * cut));
  vec3 n0 = archN - dot(archN, tangent) * tangent;
  n0 = length(n0) > 1e-6 ? normalize(n0) : normalize(cross(abs(tangent.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0), tangent));
  vec3 b0 = cross(tangent, n0);
  float phi = FUZZ_TAU * fuzzRand(seed, k, 2u);
  vec3 normal = normalize(cos(phi) * n0 + sin(phi) * b0);
  root = center + radius * normal;
  float sgn = fuzzRand(seed, k, 3u) < 0.5 ? -1.0 : 1.0;
  vec3 dir = normalize(sgn * sin(shape.z) * tangent + cos(shape.z) * normal);
  vec3 e1 = normalize(cross(tangent, normal));
  vec3 e2 = cross(dir, e1);
  float psi = FUZZ_TAU * fuzzRand(seed, k, 5u);
  vec3 cu = cos(psi) * e1 + sin(psi) * e2;
  vec3 cv = -sin(psi) * e1 + cos(psi) * e2;
  float factor = 0.5 + 0.5 * fuzzRand(seed, k, 4u);
  float a = FUZZ_CURL_GAIN * max(0.0, shape.y) * len * factor;
  lenDir = len * dir;
  curlU = a * cu;
  curlV = a * cv;
  rootN = fuzzSafeDir(root - center, archN);
}

// 毛の中心線の点 pos(q) = 根元 + q·長さ·dir + 縮れの円(半径 a、角 ω·q、q = 0 で 0)。引数は fuzzHairFrame の出力。
vec3 fuzzHairCurve(vec3 root, vec3 lenDir, vec3 curlU, vec3 curlV, float q) {
  float w = FUZZ_CURL_OMEGA * q;
  return root + q * lenDir + sin(w) * curlU + (1.0 - cos(w)) * curlV;
}

// 毛 1 本の中心線の点(fuzzHairFrame → fuzzHairCurve)。q = 節 / N。
vec3 fuzzHairPoint(vec4 needles, float c, int k, vec3 center, vec3 tangent, vec3 archN, float radius, vec3 shape, float threadWidth, float q) {
  vec3 root;
  vec3 lenDir;
  vec3 curlU;
  vec3 curlV;
  vec3 rootN;
  fuzzHairFrame(needles, c, k, center, tangent, archN, radius, shape, threadWidth, root, lenDir, curlU, curlV, rootN);
  return fuzzHairCurve(root, lenDir, curlU, curlV, q);
}
`,Tr=new WeakMap;function Er(e){let t=Tr.get(e);return t===void 0&&(t=e.getExtension(`KHR_parallel_shader_compile`)!==null,Tr.set(e,t)),t}function Dr(e){Tr.set(e,!1)}function Or(e,t,n,r){let i=e.createProgram();if(!i)return null;let a=[];for(let[r,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(r);if(!t)break;e.shaderSource(t,o),e.compileShader(t),a.push(t),e.attachShader(i,t)}if(a.length!==2){for(let t of a)e.deleteShader(t);return e.deleteProgram(i),null}return r(i),{program:i,shaders:a}}function kr(e,t){return!Er(e)||e.getProgramParameter(t.program,37297)===!0}function Ar(e,t){let{program:n,shaders:r}=t,i=``;for(let t of r)e.getShaderParameter(t,e.COMPILE_STATUS)||(i||=`shader: ${e.getShaderInfoLog(t)??``}`);!i&&!e.getProgramParameter(n,e.LINK_STATUS)&&(i=`program: ${e.getProgramInfoLog(n)??``}`);for(let t of r)e.deleteShader(t);return i?(e.deleteProgram(n),{program:null,error:i}):{program:n,error:i}}function jr(e,t){let n,r,i=()=>r===void 0&&n!=null,a=()=>{if(r!==void 0)return r;if(!Er(e))return r=t.sync(),r;if(n===void 0&&(n=t.start()),n===null)return r=null,r;if(!kr(e,n))return;let{program:i,error:a}=Ar(e,n);return n=void 0,i?(r=t.adopt(i),r):(t.failed?.(a),r=null,r)};return{poll:a,pending:i,settle:()=>(i()&&a(),!i()),peek:()=>r,reset:()=>{n=void 0,r=void 0}}}var Mr=Math.PI/180,Nr=16,Pr=8;function Fr(e,t,n){return Math.max(0,e)+2*Math.max(0,t)+2*Math.max(0,n)+Nr}function Ir(e,t,n){let r=Math.max(0,e),i=Math.max(0,t),a=Math.max(0,n);if(!(r>0))return 0;let o=i+a+Nr+Pr;return Math.min(60,2*Math.atan(r/(r+i+a+o))/Mr)}function Lr(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.count;a+=1){let o=e.start[a],s=e.start[a+1];if(!(s<=o))for(let a of[o,s-1]){let o=e.center[a*3],s=e.center[a*3+1];o<t&&(t=o),o>r&&(r=o),s<n&&(n=s),s>i&&(i=s)}}return{minX:t,minY:n,maxX:r,maxY:i}}function Rr(e,t){let{minX:n,minY:r,maxX:i,maxY:a}=e;if(!Number.isFinite(n+r+i+a))return 0;let o=Math.max(Math.abs(n-t.x),Math.abs(i-t.x)),s=Math.max(Math.abs(r-t.y),Math.abs(a-t.y));return Math.hypot(o,s)}function zr(e,t){return Rr(Lr(e),t)}function Br(e){let{cssW:t,cssH:n,center:r}=e,i=Number.isFinite(e.zoom)&&e.zoom>0?e.zoom:1,a=un(e.tilt,e.turn),o=r.x,s=r.y,c=new Float64Array(16);for(let e=0;e<3;e+=1)c[e]=a[e*3],c[4+e]=a[e*3+1],c[8+e]=a[e*3+2],c[12+e]=-(a[e*3]*o+a[e*3+1]*s);c[15]=1;let l=Ir(e.rScene,e.zLimit,e.width),u=Number.isFinite(e.fov)?Math.max(0,e.fov):0,d=Math.min(u,l),f=Fr(e.rScene,e.zLimit,e.width),p=new Float64Array(16),m=2*o/t-1,h=1-2*s/n;if(d>0){let r=e.rScene/Math.tan(d*Mr/2),a=Math.max(Pr,r-f),o=r+f,s=(o+a)/(o-a),l=2*o*a/(o-a);return p[0]=2*i*r/t,p[5]=-2*i*r/n,p[8]=-m,p[9]=-h,p[10]=-s,p[11]=-1,p[12]=m*r,p[13]=h*r,p[14]=s*r-l,p[15]=r,{view:c,proj:p,fov:d,eye:r,near:a,far:o,depthExtent:f}}return p[0]=2*i/t,p[5]=-2*i/n,p[10]=-1/f,p[12]=m,p[13]=h,p[15]=1,{view:c,proj:p,fov:0,eye:0,near:-f,far:f,depthExtent:f}}var Vr=1e-12;function Hr(e,t,n,r,i){let a=Math.abs(e),o=Math.abs(t),s=Math.abs(n),c=0;o<a&&(c=1),s<(c===0?a:o)&&(c=2);let l=c===0?e:c===1?t:n,u=+(c===0)-l*e,d=+(c===1)-l*t,f=+(c===2)-l*n,p=Math.hypot(u,d,f);u/=p,d/=p,f/=p,r[i]=u,r[i+1]=d,r[i+2]=f}var Ur=new Float64Array,Wr=new Uint8Array;function Gr(e,t,n,r,i,a,o){if(n<=0)return;let s=Math.max(0,n-1);Ur.length<s*3&&(Ur=new Float64Array(s*3),Wr=new Uint8Array(s));let c=Ur,l=Wr,u=-1,d=0;a[o]=0;for(let n=0;n<s;n+=1){let r=(t+n)*3,i=e[r+3]-e[r],s=e[r+4]-e[r+1],f=e[r+5]-e[r+2],p=Math.hypot(i,s,f);d+=p,a[o+n+1]=d,p>Vr?(c[n*3]=i/p,c[n*3+1]=s/p,c[n*3+2]=f/p,l[n]=1,u<0&&(u=n)):l[n]=0}let f=u;for(let e=0;e<s;e+=1)l[e]?f=e:f>=0?(c[e*3]=c[f*3],c[e*3+1]=c[f*3+1],c[e*3+2]=c[f*3+2]):(c[e*3]=1,c[e*3+1]=0,c[e*3+2]=0);for(let e=0;e<n;e+=1){let t=(o+e)*3,a,l,u;if(s===0)a=1,l=0,u=0;else if(e===0||e===n-1){let t=(e===0?0:s-1)*3;a=c[t],l=c[t+1],u=c[t+2]}else{let t=(e-1)*3,n=e*3;a=c[t]+c[n],l=c[t+1]+c[n+1],u=c[t+2]+c[n+2];let r=Math.hypot(a,l,u);r>1e-9?(a/=r,l/=r,u/=r):(a=c[n],l=c[n+1],u=c[n+2])}if(r[t]=a,r[t+1]=l,r[t+2]=u,e===0){Hr(a,l,u,i,t);continue}let d=t-3,f=i[d]*a+i[d+1]*l+i[d+2]*u,p=i[d]-f*a,m=i[d+1]-f*l,h=i[d+2]-f*u,g=Math.hypot(p,m,h);g>1e-6?(i[t]=p/g,i[t+1]=m/g,i[t+2]=h/g):Hr(a,l,u,i,t)}}function Kr(e){if(!(e<0))return 2;let t=Math.sqrt(Math.max(0,1-e*e))/-e;return Math.min(2,t)}function qr(e,t,n){return!(t>0)||!(e>0)||!(n>0)?0:Math.min(t*e,.5*n)}function Jr(e,t,n){if(!(n>0)||!(t>0)||!(e<n))return 0;let r=Math.max(0,e)/n;return t*(1-r*r*(3-2*r))**4}function Yr(e,t,n){if(!(n>0)||!(t>0)||!(e<n)||!Number.isFinite(n))return 0;let r=Math.max(0,e)/n,i=t*4*(1-r*r*(3-2*r))**3*6*r*(1-r)/n;return i/Math.hypot(1,i)}function Xr(e,t,n,r,i,a){let o=Math.sqrt(Math.max(0,1-r*r)),s=o*e,c=o*t,l=o*n+i*r,u=Math.hypot(s,c,l);u>1e-12?(s/=u,c/=u,l/=u):(s=e,c=t,l=n),a[0]=s,a[1]=c,a[2]=l}var Zr=new Float64Array(3);function Qr(e,t,n,r,i){return Xr(e,t,n,r,i,Zr),Zr}function $r(e,t,n,r,i,a,o,s,c,l){let u=e[t]??0;for(let e=0;e<u*3;e+=1)s[e]=n[e],c[e]=r[e],l[e]=i[e];if(!(o>0)||!(a>0))return 0;let d=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(i-t<3)continue;ei.length<i-t&&(ei=new Float64Array(i-t));let u=0;ei[0]=0;for(let e=t+1;e<i;e+=1)u+=Math.hypot(n[e*3]-n[e*3-3],n[e*3+1]-n[e*3-2],n[e*3+2]-n[e*3-1]),ei[e-t]=u;let f=qr(a,o,u);if(f>0)for(let e=t;e<i;e+=1){let r=ei[e-t],o=u-r,p=r<=o?r:o,m=r<=o?1:-1,h=Jr(p,a,f);if(!(h>0))continue;d+=1,s[e*3+2]=n[e*3+2]-h;let g=e>t?e-1:e,_=e+1<i?e+1:e,v=n[_*3]-n[g*3],y=n[_*3+1]-n[g*3+1],b=n[_*3+2]-n[g*3+2],x=Math.hypot(v,y,b);if(x>0){Xr(v/x,y/x,b/x,Yr(p,a,f),m,Zr),v=Zr[0],y=Zr[1],b=Zr[2];for(let t of[c,l]){let n=t[e*3]*v+t[e*3+1]*y+t[e*3+2]*b,r=t[e*3]-n*v,i=t[e*3+1]-n*y,a=t[e*3+2]-n*b,o=Math.hypot(r,i,a);o>1e-9&&(t[e*3]=r/o,t[e*3+1]=i/o,t[e*3+2]=a/o)}}}}return d}var ei=new Float64Array,ti=new Float64Array,ni=new Float64Array,ri=new Float64Array;function ii(e,t){let n=e.start[e.count],r=t??new Float32Array(12*n);ri.length<n&&(ti=new Float64Array(n*3),ni=new Float64Array(n*3),ri=new Float64Array(n));let i=e.center;for(let t=0;t<e.count;t+=1){let n=e.start[t],a=e.start[t+1],o=a-n;Gr(i,n,o,ti,ni,ri,n);for(let e=n;e<a;e+=1){let s=e*12;r[s]=i[e*3],r[s+1]=i[e*3+1],r[s+2]=i[e*3+2],r[s+3]=ri[e],r[s+4]=ti[e*3],r[s+5]=ti[e*3+1],r[s+6]=ti[e*3+2],r[s+7]=t,r[s+8]=ni[e*3],r[s+9]=ni[e*3+1],r[s+10]=ni[e*3+2];let c=0;o>=2&&e===n?c=-(1+Kr(-ti[e*3+2])):o>=2&&e===a-1&&(c=1+Kr(ti[e*3+2])),r[s+11]=c}}return r}var ai={points:0,shadow:1,lines:2,glassWindow:3,glassAbsorb:4,glassReflect:5},oi={draw:[ai.points,ai.shadow,ai.lines,ai.glassWindow,ai.glassAbsorb,ai.glassReflect],hairTable:[6,7],hairPrecompute:[8,9,10,11],edgeStats:[12,13,14,15]};function si(e,t){return e[`TEXTURE${t}`]}var ci=0,li=1,ui=2,di=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function fi(e,t,n,r){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uPoints;
uniform sampler2D uLines;
uniform sampler2D uScreen;
uniform mat4 uViewProj;
uniform float uPixelScale;
uniform float uRadius;
uniform float uWiden;
uniform float uMinRadius;
uniform float uTuck;
uniform float uFringe;
uniform vec2 uViewport;
uniform int uKind;
uniform int uCount;
out vec4 outValue;
${e}

vec4 screenAt(int p) {
  return texelFetch(uScreen, ivec2(p & ${t}, p >> ${n}), 0);
}

vec4 lineAt(int t) {
  return texelFetch(uLines, ivec2(t & ${t}, t >> ${n}), 0);
}

// markEdges の tightAt と同じ式(点 s1 の画面の折れ線が、帯の届く範囲 reach できつく曲がるか)。
bool tightAt(vec2 s0, vec2 s1, vec2 s2, float reach, bool head, bool tail) {
  vec2 d0 = s1 - s0;
  vec2 d1 = s2 - s1;
  float l0 = length(d0);
  float l1 = length(d1);
  if (head || tail) return (head ? l1 : l0) < 0.5;
  if (l0 < 0.5 || l1 < 0.5) return true;
  float turnSin = abs(d0.x * d1.y - d0.y * d1.x) / (l0 * l1);
  float turnCos = dot(d0, d1) / (l0 * l1);
  return turnCos < 0.0 || reach * turnSin > 0.5 * min(l0, l1);
}

void main() {
  int t = (int(gl_FragCoord.y) << ${n}) + int(gl_FragCoord.x);
  if (t >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  if (uKind == ${ci}) {
    // markEdges の S・R: 端を沈めた軸の点の画面の位置と、画面の半径(r は沈める前の点の実効の半径)+ 帯の幅。
    vec3 at = fetchPoint(t * 3).xyz;
    float r = effectiveRadius(at);
    vec3 axis = axisAt(t);
    outValue = vec4(screenOf(axis), r * pixelsAt(axis) + uFringe, 0.0);
    return;
  }
  if (uKind == ${li}) {
    vec4 v = fetchPoint(t);
    int p = t / 3;
    if (t - p * 3 != 1) {
      outValue = v;
      return;
    }
    int line = int(v.w + 0.5) >> 1;
    vec4 info = lineAt(${r} * line + 2);
    int first = int(info.y + 0.5);
    int last = int(info.z + 0.5);
    float tight = 0.0;
    if (last > first) {
      // 頭から走査: 画面の弧長 A、点 q のきつく曲がる印 T[q]。前向き: q ≤ p の T[q] の A[q] + R[q] の最大(A[p] が内なら印)。
      // 後ろ向き: q ≥ next の T[q] の A[q] − R[q] の最小(A[next] が内なら印)。next = p + 1(尾は p)。
      int next = p == last ? p : p + 1;
      vec4 sPrev = screenAt(first);
      vec4 sCur = sPrev;
      float arc = 0.0;
      float reachEnd = -3.0e38;
      float reachStart = 3.0e38;
      float arcP = 0.0;
      float arcNext = 0.0;
      for (int q = first; q <= last; q += 1) {
        vec4 sNext = q < last ? screenAt(q + 1) : sCur;
        if (q > first) arc += length(sCur.xy - sPrev.xy);
        bool T = tightAt(sPrev.xy, sCur.xy, sNext.xy, sCur.z, q == first, q == last);
        if (T && q <= p) reachEnd = max(reachEnd, arc + sCur.z);
        if (q == p) arcP = arc;
        if (q == next) arcNext = arc;
        if (T && q >= next) reachStart = min(reachStart, arc - sCur.z);
        sPrev = sCur;
        sCur = sNext;
      }
      tight = arcP <= reachEnd || arcNext >= reachStart ? 1.0 : 0.0;
    }
    outValue = vec4(v.xyz, float(2 * line) + tight);
    return;
  }
  int line = t / ${r};
  int k = t - line * ${r};
  vec4 base = lineAt(t);
  if (k >= 2) {
    outValue = base;
    return;
  }
  vec4 info = lineAt(${r} * line + 2);
  int first = int(info.y + 0.5);
  int last = int(info.z + 0.5);
  if (!(last > first)) {
    outValue = vec4(0.0);
    return;
  }
  outValue = k == 0
    ? vec4(screenAt(first).xy, screenAt(first + 1).xy)
    : vec4(screenAt(last).xy, screenAt(last - 1).xy);
}`}var pi=37297;function mi(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}if(i.length!==2){for(let t of i)e.deleteShader(t);return e.deleteProgram(r),null}return e.linkProgram(r),{program:r,shaders:i}}function hi(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;for(let t of r)e.deleteShader(t);return i?n:(e.deleteProgram(n),null)}function gi(e,t,n,r,i={}){let a=Math.log2(t),o=e.getExtension(`EXT_color_buffer_float`)!==null&&Number.isInteger(a),s=e.getExtension(`KHR_parallel_shader_compile`)!==null,c=o?mi(e,di,fi(r,t-1,a,n)):null,l=null,u=c===null,d=()=>{if(u||!c)return;let r=hi(e,c);c=null,u=!0,l=r?vi(e,r,t,n,i):null};return{ready:()=>u?!0:c&&s&&e.getProgramParameter(c.program,pi)!==!0?!1:(d(),!0),pass:()=>(d(),l)}}function _i(e,t,n,r){return gi(e,t,n,r).pass()}function vi(e,t,n,r,i){let a=i.checkFramebuffer!==!1,o=e.createFramebuffer(),s=e.createVertexArray(),c=e.createTexture(),l=e.createTexture(),u=e.createTexture();if(!o||!s||!c||!l||!u)return e.deleteProgram(t),null;let[d,f,p]=oi.hairPrecompute,m=[d,f,p].map(t=>si(e,t)),h=n=>e.getUniformLocation(t,n),g={points:h(`uPoints`),lines:h(`uLines`),screen:h(`uScreen`),viewProj:h(`uViewProj`),pixelScale:h(`uPixelScale`),radius:h(`uRadius`),widen:h(`uWiden`),minRadius:h(`uMinRadius`),tuck:h(`uTuck`),fringe:h(`uFringe`),viewport:h(`uViewport`),kind:h(`uKind`),count:h(`uCount`)};for(let t of[c,l,u])e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);e.bindTexture(e.TEXTURE_2D,null);let _=0,v=0,y=0,b=new WeakSet,x=c,S=l,C=()=>{let t=Math.max(1,Math.ceil(_/n));t>y&&(y=t,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,t,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),b.delete(u))};return{setBase:(t,r,i,a,o,s)=>{_=o,v=s,x=c,S=l,e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,t),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,a,0,e.RGBA,e.FLOAT,i);let d=Math.max(1,Math.ceil(_/n));d>y&&(y=d,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,d,0,e.RGBA,e.FLOAT,null),b.delete(u)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)},setBaseTextures:(e,t,n,r)=>{_=n,v=r,x=e,S=t,C()},run:(i,c)=>{e.useProgram(t),e.uniform1i(g.points,d),e.uniform1i(g.lines,f),e.uniform1i(g.screen,p),e.uniformMatrix4fv(g.viewProj,!1,i.viewProj),e.uniform1f(g.pixelScale,i.pixelScale),e.uniform1f(g.radius,i.radius),e.uniform1f(g.widen,i.widen),e.uniform1f(g.minRadius,i.minRadius),e.uniform1f(g.tuck,i.tuck),e.uniform1f(g.fringe,i.fringe),e.uniform2f(g.viewport,i.viewportW,i.viewportH),e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(m[1]),e.bindTexture(e.TEXTURE_2D,S),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(s),e.bindFramebuffer(e.FRAMEBUFFER,o),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let l=[[ci,u,y,_,void 0],[li,c.points,c.pointRows,_*3,c.pointLayer],[ui,c.lines,c.lineRows,v*r,c.lineLayer]];for(let[t,r,i,o,s]of l){if(s===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,r,0,s),a&&!b.has(r)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`edgePass: framebuffer が COMPLETE でない`);b.add(r)}e.viewport(0,0,n,i),e.uniform1i(g.kind,t),e.uniform1i(g.count,o),e.drawArrays(e.TRIANGLES,0,3),s!==void 0&&e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),t===ci&&(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,u),e.activeTexture(e.TEXTURE0))}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t of m)e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}}}var yi=.71,bi=new Float64Array,xi=new Float64Array,Si=new Float64Array;function Ci(e,t,n,r,i,a){if(r<=0)return;let o=n[r];Si.length<o&&(bi=new Float64Array(o),xi=new Float64Array(o),Si=new Float64Array(o));let s=yi+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],d=l-i,f=u-c,p=t[n],m=t[r];bi[n]=.5*(i+l),xi[n]=.5*(c+u),Si[n]=.5*Math.sqrt(d*d+f*f)+(p>m?p:m)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=bi[e],n=xi[e],r=Si[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=bi[s]-t,c=xi[s]-n,l=r+Si[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function wi(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}var Ti=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,Ei=(e,t)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
ivec2 texAt(int i) {
  return ivec2(i & ${e}, i >> ${t});
}
`,Di=e=>`
uniform int uBlockRows;
uniform int uCount;
void blockOf(out int k, out int i) {
  int row = int(gl_FragCoord.y);
  k = row / uBlockRows;
  i = ((row - k * uBlockRows) << ${e}) + int(gl_FragCoord.x);
}
ivec2 blockAt(int k, int i) {
  return ivec2(i & ${(1<<e)-1}, k * uBlockRows + (i >> ${e}));
}
`,Oi=(e,t)=>`${Ei(e,t)}${Di(t)}
uniform highp sampler2D uOrders;
uniform highp sampler2D uLines;
uniform int uLineTexels;
layout(location = 0) out ivec4 outValue;
void main() {
  int k;
  int i;
  blockOf(k, i);
  if (i >= uCount) {
    outValue = ivec4(0);
    return;
  }
  int line = int(texelFetch(uOrders, blockAt(k, i), 0).x + 0.5);
  float c = texelFetch(uLines, texAt(uLineTexels * line + 1), 0).x;
  int v = c > 0.0 && !isinf(c) ? int(ceil(c)) : 0;
  outValue = ivec4(v, v > 0 ? 1 : 0, line, v);
}`,ki=(e,t)=>`${Ei(e,t)}${Di(t)}
uniform highp isampler2D uIn;
uniform int uStep;
layout(location = 0) out ivec4 outValue;
void main() {
  int k;
  int i;
  blockOf(k, i);
  ivec4 self = texelFetch(uIn, ivec2(gl_FragCoord.xy), 0);
  if (i >= uCount || i < uStep) {
    outValue = self;
    return;
  }
  ivec4 other = texelFetch(uIn, blockAt(k, i - uStep), 0);
  outValue = ivec4(self.x + other.x, self.y + other.y, self.z, self.w);
}`,Ai=(e,t,n)=>`${Ei(e,t)}${Di(t)}
uniform highp isampler2D uScan;
uniform int uLevel;
uniform int uEntries;
uniform int uTotal;
layout(location = 0) out ivec4 outValue;
ivec4 scanAt(int i) {
  return texelFetch(uScan, blockAt(uLevel, i), 0);
}
// 毛 h を含む entry: 累積(含む)x > h の最初の i の、毛のある線の数の累積 y − 1。
int entryOf(int h) {
  int lo = 0;
  int hi = uCount - 1;
  while (lo < hi) {
    int mid = (lo + hi) / 2;
    if (scanAt(mid).x > h) hi = mid;
    else lo = mid + 1;
  }
  return scanAt(lo).y - 1;
}
void main() {
  int t = (int(gl_FragCoord.y) << ${t}) + int(gl_FragCoord.x);
  if (t < uEntries) {
    // entry t = 毛のある線の数の累積 y ≥ t + 1 の最初の i。
    int lo = 0;
    int hi = uCount - 1;
    while (lo < hi) {
      int mid = (lo + hi) / 2;
      if (scanAt(mid).y >= t + 1) hi = mid;
      else lo = mid + 1;
    }
    ivec4 s = scanAt(lo);
    outValue = ivec4(s.x - s.w, s.z, s.w, 0);
    return;
  }
  int b = t - uEntries;
  if (b < (uTotal + ${(1<<n)-1}) >> ${n}) {
    int h0 = b << ${n};
    int h1 = min((b + 1) << ${n}, uTotal) - 1;
    outValue = ivec4(entryOf(h0), entryOf(h1), 0, 0);
    return;
  }
  outValue = ivec4(0);
}`;function ji(e,t,n,r,i){let a=t=>{let n=new Map;return{program:t,loc:r=>(n.has(r)||n.set(r,e.getUniformLocation(t,r)),n.get(r)??null)}},o=t=>{let n=Or(e,Ti,t,t=>e.linkProgram(t));if(!n)return null;let r=!0;for(let t of n.shaders)e.getShaderParameter(t,e.COMPILE_STATUS)||(r=!1);r&&!e.getProgramParameter(n.program,e.LINK_STATUS)&&(r=!1),r||console.error(`hairOrderGpu: shader の compile に失敗`,e.getShaderInfoLog(n.shaders[1])??e.getProgramInfoLog(n.program));for(let t of n.shaders)e.deleteShader(t);return r?a(n.program):(e.deleteProgram(n.program),null)},s=t=>jr(e,{start:()=>Or(e,Ti,t,t=>e.linkProgram(t)),adopt:a,sync:()=>o(t),failed:e=>console.error(`hairOrderGpu: shader の compile に失敗`,e)}),c={init:s(Oi(n,r)),scan:s(ki(n,r)),table:s(Ai(n,r,i))},l=[c.init,c.scan,c.table],u=()=>{let e=l.map(e=>e.poll());if(e.some(e=>e===null))return!1;if(!e.some(e=>e===void 0))return!0},d=null,f=[null,null],p=0,m=()=>oi.hairPrecompute.map(t=>si(e,t)),h=n=>{let r=e.createTexture();return r?(e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,t,n,0,e.RGBA_INTEGER,e.INT,null),r):null},g=(n,r)=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.viewport(0,0,t,r),e.drawArrays(e.TRIANGLES,0,3)},_=()=>{for(let t of m().slice(0,2))e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)};return{ready:u,pending:()=>l.some(e=>e.pending()),settle:()=>l.map(e=>e.settle()).every(Boolean),build:(n,r,a,o,s,l,v,y)=>{if(u()!==!0||s<=0||r<=0)return!1;let b=c.init.peek(),x=c.scan.peek(),S=c.table.peek(),[C,w]=m(),T=n.blockRows*r;if(!f[0]||!f[1]||T>p){for(let t of f)t&&e.deleteTexture(t);if(e.activeTexture(C),f=[h(T),h(T)],p=T,e.bindTexture(e.TEXTURE_2D,null),!f[0]||!f[1])return!1}if(d??=e.createFramebuffer(),!d)return!1;e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);try{e.useProgram(b.program),e.uniform1i(b.loc(`uBlockRows`),n.blockRows),e.uniform1i(b.loc(`uCount`),s),e.uniform1i(b.loc(`uLineTexels`),o),e.uniform1i(b.loc(`uOrders`),oi.hairPrecompute[0]),e.uniform1i(b.loc(`uLines`),oi.hairPrecompute[1]),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,n.texture),e.activeTexture(w),e.bindTexture(e.TEXTURE_2D,a),g(f[0],T),_();let c=0;e.useProgram(x.program),e.uniform1i(x.loc(`uBlockRows`),n.blockRows),e.uniform1i(x.loc(`uCount`),s),e.uniform1i(x.loc(`uIn`),oi.hairPrecompute[0]);for(let t=1;t<s;t*=2)e.uniform1i(x.loc(`uStep`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(f[1-c],T),e.bindTexture(e.TEXTURE_2D,null),c=1-c;let u=l+Math.ceil(v/(1<<i)),d=Math.max(1,Math.ceil(Math.max(1,u)/t));e.useProgram(S.program),e.uniform1i(S.loc(`uBlockRows`),n.blockRows),e.uniform1i(S.loc(`uCount`),s),e.uniform1i(S.loc(`uEntries`),l),e.uniform1i(S.loc(`uTotal`),v),e.uniform1i(S.loc(`uScan`),oi.hairPrecompute[0]);for(let t=0;t<r;t+=1){let n=y[t];if((!n.tex||d>n.rows)&&(n.tex&&e.deleteTexture(n.tex),e.activeTexture(w),n.tex=h(d),n.rows=d,e.bindTexture(e.TEXTURE_2D,null),!n.tex))return!1;e.uniform1i(S.loc(`uLevel`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(n.tex,n.rows)}return _(),!0}finally{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),_()}}}}function Mi(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],h=e[13],g=e[14],_=e[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;if(!Number.isFinite(A)||A===0){t.fill(0),t[0]=t[5]=t[10]=t[15]=1;return}let j=1/A;t[0]=(s*k-c*O+l*D)*j,t[1]=(i*O-r*k-a*D)*j,t[2]=(h*C-g*S+_*x)*j,t[3]=(f*S-d*C-p*x)*j,t[4]=(c*E-o*k-l*T)*j,t[5]=(n*k-i*E+a*T)*j,t[6]=(g*b-m*C-_*y)*j,t[7]=(u*C-f*b+p*y)*j,t[8]=(o*O-s*E+l*w)*j,t[9]=(r*E-n*O-a*w)*j,t[10]=(m*S-h*b+_*v)*j,t[11]=(d*b-u*S-p*v)*j,t[12]=(s*T-o*D-c*w)*j,t[13]=(n*D-r*T+i*w)*j,t[14]=(h*y-m*x-g*v)*j,t[15]=(u*x-d*y+f*v)*j}var Ni=Math.SQRT1_2,Pi=`この端末では毛羽の描き方を作れなかったので、毛羽を描いていない`;function Fi(e,t){return`${e===`rgba16f`?`毛の影の層は 16F`:`毛の影の層は RGBA8 の退き`}、${t===`precompute`?`毛の本体は前計算の路`:`毛の本体は vertex の路`}で描いている`}var Ii=oi.hairTable[0],Li=oi.hairTable[1],Ri=1024,{mask:zi,shift:Bi}=fn(Ri),Vi=2,Hi=5,Ui=32,Wi=.4,Gi=4,Ki=(e,t)=>`
uniform sampler2D uPoints;
uniform isampler2D uHairTable;
uniform sampler2D uHairLines;
uniform int uEntries;
// (長さ × 太さの比, 縮れ, 寝かせ)。
uniform vec3 uShape;
uniform float uThreadWidth;
uniform float uRadius;
// P237(issue #460): 素材の流れ(0 = 流れも窓もない。今の版と同じ値)と穴の窓 ℓ_win(px。0 以下は窓なし)。
uniform int uFlowOn;
uniform float uHoleWindow;
// P237: 素材の流れの表(unit HAIR_TARGET_UNIT 〜 +2。前計算の fill の時は target を束ねていない unit)。
// uFlowIn: 運針の位置 x の 2 texel = (L0, 0, 線, P の上位)・(P の下位, 区画の始まり, 区画の終わり, 0)(P = 区画の内で x より前の L0 の和)。
// uFlowLine: 線 i = (運針の位置(区画に属さなければ −1), 区画の内の L0 > 0 の最初の位置, 最後の位置 + 1, L0)。
// uFlowMat: 位置 x = (m − L0, m, 穴の変位 d の上位, d の下位)(線の素材の pass の出力。d = 上位 + 下位)。
uniform sampler2D uFlowIn;
uniform sampler2D uFlowLine;
uniform sampler2D uFlowMat;

vec4 hairPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${e}, texel >> ${t}), 0);
}

ivec4 hairEntry(int e) {
  return texelFetch(uHairTable, ivec2(e & ${zi}, e >> ${Bi}), 0);
}

vec4 hairLine(int texel) {
  return texelFetch(uHairLines, ivec2(texel & ${zi}, texel >> ${Bi}), 0);
}

${qi}

vec4 flowLineOf(int line) {
  return texelFetch(uFlowLine, ivec2(line & ${zi}, line >> ${Bi}), 0);
}

vec4 flowMatAt(int x) {
  return texelFetch(uFlowMat, ivec2(x & ${zi}, x >> ${Bi}), 0);
}

// P237(計画 c28 の §2 B5・B8、src/render/fuzz/flow.ts の hairPlace の写し): 静止の基準の縫い目 base・素材の割合 tr の毛の、
// 今の縫い目 line・素材の割合 t・穴の窓 w。差の形で書き、大きな座標を持たない(P の差は上位・下位の 2 つの float の差の和)。
void hairPlace(int base, float tr, out int line, out float t, out float w) {
  line = base;
  t = tr;
  w = 1.0;
  if (uFlowOn == 0) return;
  vec4 fl = flowLineOf(base);
  int pos = int(fl.x);
  float m = fl.w > 0.0 ? fl.w : 0.0;
  bool placed = false;
  if (fl.x < 0.0) {
    placed = true;
  } else {
    vec4 mk = flowMatAt(pos);
    m = mk.y;
    if (mk.y > 0.0) {
      float tt = tr + ((tr * -mk.x - mk.z) - mk.w) / mk.y;
      if (tt >= 0.0 && tt <= 1.0) {
        t = tt;
        placed = true;
      }
    }
  }
  if (!placed) {
    // 区画の内の L0 > 0 の線の最初と最後の位置(静的な表。m > 0 ⟺ L0 > 0。頭と尾の空の線を走らない)。
    int first = int(fl.y);
    int last = int(fl.z) - 1;
    if (first <= last) {
      vec4 kIn = flowIn(2 * pos);
      vec4 kIn2 = flowIn(2 * pos + 1);
      float inBase = tr * fl.w;
      // 最後の rel ≥ 0 の位置を [first − 1, last] で探す(反復は ceil(log2(n_s + 1)) で尽きる)。
      int lo = first - 1;
      int hi = last;
      while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        vec4 midMat = flowMatAt(mid);
        float rel = ((kIn.w - flowIn(2 * mid).w) - midMat.z) + ((kIn2.x - flowIn(2 * mid + 1).x) - midMat.w) + inBase;
        if (rel >= 0.0) lo = mid;
        else hi = mid - 1;
      }
      int x = max(lo, first);
      vec4 xIn = flowIn(2 * x);
      vec4 xMat = flowMatAt(x);
      float rel = ((kIn.w - xIn.w) - xMat.z) + ((kIn2.x - flowIn(2 * x + 1).x) - xMat.w) + inBase;
      line = int(xIn.z + 0.5);
      m = xMat.y;
      t = rel / m;
    }
  }
  t = clamp(t, 0.0, 1.0);
  float dMat = max(0.0, min(t, 1.0 - t) * m);
  if (uHoleWindow > 0.0) {
    float u = clamp(dMat / uHoleWindow, 0.0, 1.0);
    w = u * u * (3.0 - 2.0 * u);
  }
}

// 毛 hair の毛ごとの値(fuzzHairFrame の出力)・線の接線(向きの退き)・端数の薄め。
void hairValues(int hair, out vec3 root, out vec3 lenDir, out vec3 curlU, out vec3 curlV, out vec3 rootN, out vec3 tangent, out float fade) {
  // 累積の表の二分探索: 始まり ≤ hair の最後の entry(src/render/fuzz/model.ts の locateHair と同じ)。
  // 探す範囲は、毛 ${Ui} 本ごとの区画の索引(表の entry の後ろ、1 区画 1 texel = (区画の頭の毛の entry, 尾の毛の entry))で狭める。
  ivec4 bucket = hairEntry(uEntries + (hair >> ${Hi}));
  int lo = bucket.x;
  int hi = bucket.y;
  while (lo < hi) {
    int mid = (lo + hi + 1) / 2;
    if (hairEntry(mid).x <= hair) lo = mid;
    else hi = mid - 1;
  }
  ivec4 entry = hairEntry(lo);
  int base = entry.y;
  int k = hair - entry.x;
  vec4 needles = hairLine(${Vi} * base);
  vec4 info = hairLine(${Vi} * base + 1);
  float c = info.x;
  // P237: 毛の素性(種・長さ・向きの乱数・端数の薄め)は静止の基準 (base, k) のまま。根元・接線・弧の法線は今の縫い目 line の素材の割合 t の点。
  int line;
  float t;
  float w;
  hairPlace(base, fuzzHairT(needles, c, k), line, t, w);
  vec4 now = line == base ? info : hairLine(${Vi} * line + 1);
  int first = int(now.z + 0.5);
  int count = max(int(now.w + 0.5), 1);
  // 線の補間(model.ts の lineAt と同じ): 点 i と i + 1 の間の f。
  // P238(#461、c28 §2 B6): 弧長の割合で補間する。点の .w(頭で 0 の 3 次元の弧長の累積)を二分探索し、
  // 目当て a = t·total を含む長さの正の区間を探す(a ≤ .w かつ .w > 0 の最初の点 j、i = j − 1)。total が正でなければ点の番号の割合。
  int n = count - 1;
  int i = 0;
  float f = 0.0;
  if (n > 0) {
    float total = hairPoint(3 * (first + n)).w;
    if (total > 0.0) {
      float a = clamp(t, 0.0, 1.0) * total;
      int lo = 1;
      int hi = n;
      while (lo < hi) {
        int mid = (lo + hi) / 2;
        float arc = hairPoint(3 * (first + mid)).w;
        if (arc >= a && arc > 0.0) hi = mid;
        else lo = mid + 1;
      }
      i = lo - 1;
      float w0 = hairPoint(3 * (first + i)).w;
      float len = hairPoint(3 * (first + lo)).w - w0;
      f = len > 0.0 ? clamp((a - w0) / len, 0.0, 1.0) : 0.0;
    } else {
      float s = t * float(n);
      i = min(n - 1, int(floor(s)));
      f = s - float(i);
    }
  }
  int j = min(i + 1, n);
  vec3 c0 = hairPoint(3 * (first + i)).xyz;
  vec3 c1 = hairPoint(3 * (first + j)).xyz;
  vec3 t0 = hairPoint(3 * (first + i) + 1).xyz;
  vec3 t1 = hairPoint(3 * (first + j) + 1).xyz;
  vec3 center = mix(c0, c1, f);
  tangent = n > 0 ? fuzzLineTangent(t0, t1, c0, c1, f) : fuzzSafeDir(t0, vec3(1.0, 0.0, 0.0));
  vec3 archN = n > 0
    ? fuzzArchNormal(hairPoint(3 * first).xyz, hairPoint(3 * (first + n / 2)).xyz, hairPoint(3 * (first + n)).xyz, uRadius)
    : vec3(0.0, -1.0, 0.0);
  fuzzHairFrame(needles, c, k, center, tangent, archN, uRadius, uShape, uThreadWidth, root, lenDir, curlU, curlV, rootN);
  // P237(§2 B8): 穴の窓を長さと縮れの半径に掛ける(窓なしは w = 1 で値が変わらない)。
  lenDir *= w;
  curlU *= w;
  curlV *= w;
  fade = k == entry.z - 1 ? info.y : 1.0;
}
`,qi=`
vec4 flowIn(int texel) {
  return texelFetch(uFlowIn, ivec2(texel & ${zi}, texel >> ${Bi}), 0);
}`,Ji=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Yi=`
uniform float uOne;
void flowAdd(inout vec2 acc, float v) {
  float y = v - acc.y;
  float t = acc.x + y;
  acc.y = (t * uOne - acc.x) - y;
  acc.x = t;
}
float flowSum(vec2 acc) {
  return acc.x - acc.y;
}`,Xi=`${Ji}
uniform sampler2D uFlowIn;
// P283(issue #546): 線の e。uEUniform = 1 は全線が同じ e(uE)、0 は線の e の表 uFlowE(1 線 = 1 texel の R32F。添字 = 線)。
uniform sampler2D uFlowE;
uniform int uEUniform;
uniform float uE;
uniform int uCount;
uniform int uFlowMode;
uniform float uReach;
uniform int uCut;
uniform int uRatio;
uniform float uUnit;
out vec4 outColor;
${qi}
${Yi}

// 位置の texel v(v.z = 線)の線の e。
float flowEOf(vec4 v) {
  if (uEUniform == 1) return uE;
  int line = int(v.z + 0.5);
  return texelFetch(uFlowE, ivec2(line & ${zi}, line >> ${Bi}), 0).r;
}

// 線の歪み s(main の lineStretchOf と同じ式。割合 s = e、絶対値 s = e·U/L0、有限の正でなければ 0)。
float flowStrain(vec4 v) {
  float e = flowEOf(v);
  if (uRatio == 1 || e == 0.0) return e;
  float s = v.x > 0.0 ? e * uUnit / v.x : 0.0;
  return s > 0.0 && s < 3.0e38 ? s : 0.0;
}

void main() {
  int x = (int(gl_FragCoord.y) << ${Bi}) + int(gl_FragCoord.x);
  if (x >= uCount) {
    outColor = vec4(0.0);
    return;
  }
  vec4 v = flowIn(2 * x);
  vec4 v2 = flowIn(2 * x + 1);
  float si = flowStrain(v);
  float sigma = si;
  if (uFlowMode > 0) {
    int a = int(v2.y);
    int b = int(v2.z);
    int lo = uFlowMode == 2 ? a : max(a, x - uCut);
    int hi = uFlowMode == 2 ? b - 1 : min(b - 1, x + uCut);
    vec2 num = vec2(0.0);
    vec2 den = vec2(0.0);
    for (int y = lo; y <= hi; y++) {
      vec4 u = flowIn(2 * y);
      float wk = uFlowMode == 2 ? u.x : u.x * exp(-abs(float(x - y)) / uReach);
      flowAdd(num, wk * (flowStrain(u) - si));
      flowAdd(den, wk);
    }
    float d = flowSum(den);
    sigma = d > 0.0 ? si + flowSum(num) / d : si;
  }
  float gain = 0.0;
  float mt = 0.0;
  if (v.x > 0.0) {
    float one = 1.0 + sigma;
    mt = v.x * (1.0 + si) / one;
    gain = v.x * (si - sigma) / one;
  }
  outColor = vec4(gain, mt, 0.0, 0.0);
}`,Zi=`${Ji}
uniform sampler2D uFlowIn;
uniform sampler2D uFlowGain;
uniform int uCount;
uniform int uFlowMode;
out vec4 outColor;
${qi}
${Yi}

vec4 flowGainAt(int x) {
  return texelFetch(uFlowGain, ivec2(x & ${zi}, x >> ${Bi}), 0);
}

void main() {
  int x = (int(gl_FragCoord.y) << ${Bi}) + int(gl_FragCoord.x);
  if (x >= uCount) {
    outColor = vec4(0.0);
    return;
  }
  vec4 v = flowIn(2 * x);
  vec4 v2 = flowIn(2 * x + 1);
  int a = int(v2.y);
  int b = int(v2.z);
  float cm1 = 0.0;
  vec2 shift = vec2(0.0);
  if (uFlowMode > 0) {
    vec2 sumGain = vec2(0.0);
    vec2 sumMt = vec2(0.0);
    for (int y = a; y < b; y++) {
      vec4 g = flowGainAt(y);
      flowAdd(sumGain, g.x);
      flowAdd(sumMt, g.y);
    }
    float mtAll = flowSum(sumMt);
    cm1 = mtAll > 0.0 ? -flowSum(sumGain) / mtAll : 0.0;
    for (int y = a; y < x; y++) {
      if (flowIn(2 * y).x > 0.0) {
        vec4 g = flowGainAt(y);
        flowAdd(shift, g.x + cm1 * g.y);
      }
    }
  }
  float excess = 0.0;
  float material = 0.0;
  if (v.x > 0.0) {
    vec4 g = flowGainAt(x);
    excess = uFlowMode > 0 ? g.x + cm1 * g.y : 0.0;
    material = max(0.0, v.x + excess);
  }
  outColor = vec4(excess, material, shift.x, -shift.y);
}`,Qi=`
uniform int uNodes;
uniform mat4 uViewProj;
// P223: uViewProj の逆(frame に 1 度、CPU で求める)。
uniform mat4 uViewProjInv;
uniform vec2 uViewport;
// 毛の太さ(世界の太さ × 写しの倍率の分子。device px·clip.w。clip.w で割ると点の device px)と不透明。
uniform vec2 uHairWidth;

out vec3 vHairTangent;
out vec3 vRootNormal;
out vec3 vWorld;
// P223(issue #434): 頂点(画面で横へずらした帯の縁の点)の世界の高さ z。帯の縁の点を、中心線の点と同じ深さで世界へ戻した点の z。
// 帯の三角形の上で世界の点は線形なので、画素ごとの補間は、その画素に写る帯の面の点の高さになる(真横では画面の Y と一対一)。
out float vHeight;
out float vQ;
out float vAlpha;
flat out int vHairFlat;
out float vHairSmooth;

// P261(issue #494): 1 毛 = 1 instance の strip(2N + 2 頂点、退化の頂点なし)。毛 = gl_InstanceID、毛の内の頂点 j = gl_VertexID → 節 j / 2・側 (j 偶数で −1、奇数で +1)。
// 旧い 1 draw の路(fuzzVertex、毛ごとに 2N + 4)の頭と尾の退化の頂点を除いた並びと同じなので、strip の三角の組は変わらない。
ivec3 hairInstanceVertex() {
  int j = clamp(gl_VertexID, 0, 2 * uNodes + 1);
  return ivec3(gl_InstanceID, j / 2, (j & 1) == 0 ? -1 : 1);
}

// 毛 hair の節 node・側 side の頂点。along の退きは fallback(長さ 0 の毛だけ。そうした毛は画面に面積を持たない)。
void hairEmit(int hair, int node, int side, vec3 root, vec3 lenDir, vec3 curlU, vec3 curlV, vec3 rootN, vec3 fallback, float fade) {
  float q = float(node) / float(uNodes);
  float h = 0.5 / float(uNodes);
  vec3 pos = fuzzHairCurve(root, lenDir, curlU, curlV, q);
  // 毛の向き: 隣の q(先の側。先では根元の側)との差。
  float q2 = q + h <= 1.0 ? q + h : q - h;
  vec3 other = fuzzHairCurve(root, lenDir, curlU, curlV, q2);
  vec3 along = q + h <= 1.0 ? other - pos : pos - other;
  vHairTangent = fuzzSafeDir(along, fallback);
  vRootNormal = rootN;
  vWorld = pos;
  vQ = q;
  // 画面の上で毛の向きに直交へ ±幅/2(device px)。
  vec4 clip = uViewProj * vec4(pos, 1.0);
  vec4 clipOther = uViewProj * vec4(other, 1.0);
  vec2 sa = clip.xy / max(clip.w, 1e-6) * uViewport;
  vec2 sb = clipOther.xy / max(clipOther.w, 1e-6) * uViewport;
  vec2 d = q + h <= 1.0 ? sb - sa : sa - sb;
  float dl = length(d);
  vec2 dir = dl > 1e-6 ? d / dl : vec2(1.0, 0.0);
  // P222: 画面の太さ = 世界の太さ × その点の写しの倍率(clip.w で割る。拡大・遠近で糸と一緒に太る)。
  float widthPx = uHairWidth.x / max(clip.w, 1e-6) * mix(1.0, ${Wi.toFixed(2)}, q);
  float drawn = max(widthPx, 1.0);
  clip.xy += vec2(-dir.y, dir.x) * float(side) * drawn / uViewport * clip.w;
  gl_Position = clip;
  vec4 edge = uViewProjInv * clip;
  vHeight = edge.z / edge.w;
  vAlpha = uHairWidth.y * min(widthPx, 1.0) * fade;
  vHairFlat = hair;
  vHairSmooth = float(hair);
}
`,$i=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
`,ea=(e,t)=>`${$i}
${wr}
${Ki(e,t)}
${Qi}

void main() {
  ivec3 hv = hairInstanceVertex();
  vec3 root;
  vec3 lenDir;
  vec3 curlU;
  vec3 curlV;
  vec3 rootN;
  vec3 tangent;
  float fade;
  hairValues(hv.x, root, lenDir, curlU, curlV, rootN, tangent, fade);
  hairEmit(hv.x, hv.y, hv.z, root, lenDir, curlU, curlV, rootN, tangent, fade);
}`,ta=`${$i}
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

${wr}
${Qi}

void main() {
  ivec3 hv = hairInstanceVertex();
  ivec2 at = ivec2(hv.x & ${zi}, hv.x >> ${Bi});
  vec4 a = texelFetch(uHairA, at, 0);
  vec4 b = texelFetch(uHairB, at, 0);
  vec4 c = texelFetch(uHairC, at, 0);
  vec4 d = texelFetch(uHairD, at, 0);
  vec3 rootN = vec3(b.w, c.w, d.w);
  // 線の接線は持たない。along の退き(長さ 0 の毛だけ)は長さ·dir の向き → 根元の法線。
  hairEmit(hv.x, hv.y, hv.z, a.xyz, b.xyz, c.xyz, d.xyz, rootN, fuzzSafeDir(b.xyz, rootN), a.w);
}`,na=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,ra=(e,t)=>`${$i}
uniform int uTotal;

layout(location = 0) out vec4 outA;
layout(location = 1) out vec4 outB;
layout(location = 2) out vec4 outC;
layout(location = 3) out vec4 outD;

${wr}
${Ki(e,t)}

void main() {
  int hair = (int(gl_FragCoord.y) << ${Bi}) + int(gl_FragCoord.x);
  if (hair >= uTotal) {
    outA = vec4(0.0);
    outB = vec4(0.0);
    outC = vec4(0.0);
    outD = vec4(0.0);
    return;
  }
  vec3 root;
  vec3 lenDir;
  vec3 curlU;
  vec3 curlV;
  vec3 rootN;
  vec3 tangent;
  float fade;
  hairValues(hair, root, lenDir, curlU, curlV, rootN, tangent, fade);
  outA = vec4(root, fade);
  outB = vec4(lenDir, rootN.x);
  outC = vec4(curlU, rootN.y);
  outD = vec4(curlV, rootN.z);
}`,ia=(e,t)=>`${$i}
${wr}
${Ki(e,t)}

uniform int uNodes;
uniform mat4 uViewProj;
// 光の向きの比 L.xy / L.z と、光が布より上にあるか(0/1)。
uniform vec3 uShadowShift;
// (描き先の幅 px, 高さ px, 倍率 s, 余白 texel)。
uniform vec4 uLayerMap;
// P266: 格子の寄せ(texel、hairShadowLayer.ts の hairShadowLayerShift)。texel の座標 = device px / s + 余白 − 寄せ(格子を世界の錨に合わせる)。
uniform vec2 uLayerShift;
// 層の大きさ(texel)。
uniform vec2 uLayerSize;
// (毛の半径(世界、根元), 不透明)。
uniform vec2 uHairRadius;
// 光の水平の向き(世界。法線の最後の退き)。
uniform vec2 uLightDir;

out float vAlong;
out float vAcross;
out float vHalf;
out float vShadowZ;
flat out float vLength;
flat out vec2 vBox;
flat out float vWeight;
flat out float vRatio;

const int HAIR_LAYER_ARC = 8;

vec2 hairShadowPoint(vec3 p) {
  return p.xy - uShadowShift.xy * p.z;
}

// 布の上の点 → 層の texel の座標(xy)と clip の w(z)。
vec3 hairLayerTexel(vec2 s) {
  vec4 c = uViewProj * vec4(s, 0.0, 1.0);
  float w = c.w;
  vec2 ndc = c.xy / (abs(w) > 1e-12 ? w : 1e-12);
  return vec3((ndc * 0.5 + 0.5) * uLayerMap.xy / uLayerMap.z + uLayerMap.w - uLayerShift, w);
}

// 世界の xy の向き d を、布の点 s で層の texel の向きへ写す(長さ 0 なら 0)。
vec2 hairLayerDir(vec2 s, vec2 d, vec2 at) {
  float l = length(d);
  if (!(l > 0.0)) return vec2(0.0);
  vec2 g = hairLayerTexel(s + d / l * 1e-2).xy - at;
  float gLen = length(g);
  return gLen > 0.0 ? g / gLen : vec2(0.0);
}

void main() {
  // P261(issue #494): 1 毛 = 1 instance(毛 = gl_InstanceID、毛の内の頂点 = gl_VertexID の 6·N_s)。区間ごとの四角は今のまま。
  int hair = gl_InstanceID;
  int rest = gl_VertexID;
  int seg = rest / 6;
  int corner = rest - seg * 6;
  // 2 つの三角: (0,−)(1,−)(0,+) と (0,+)(1,−)(1,+)。
  int end = corner == 1 || corner == 4 || corner == 5 ? 1 : 0;
  float side = corner == 2 || corner == 3 || corner == 5 ? 1.0 : -1.0;
  vec3 root;
  vec3 lenDir;
  vec3 curlU;
  vec3 curlV;
  vec3 rootN;
  vec3 tangent;
  float fade;
  hairValues(hair, root, lenDir, curlU, curlV, rootN, tangent, fade);
  float q0 = float(seg) / float(uNodes);
  float q1 = float(seg + 1) / float(uNodes);
  vec3 p0 = fuzzHairCurve(root, lenDir, curlU, curlV, q0);
  vec3 p1 = fuzzHairCurve(root, lenDir, curlU, curlV, q1);
  vec2 s0 = hairShadowPoint(p0);
  vec2 s1 = hairShadowPoint(p1);
  vec3 t0 = hairLayerTexel(s0);
  vec3 t1 = hairLayerTexel(s1);
  bool dead = uShadowShift.z < 0.5 || (p0.z < 0.0 && p1.z < 0.0) || !(t0.z > 1e-6) || !(t1.z > 1e-6);
  vec2 d = t1.xy - t0.xy;
  float len = length(d);
  // 軸: 区間の差 → 毛の dir の影 → 光の水平の向きに直交する向き(弦 0 の区間は ∫ が 0 なので、向きは NaN を出さないためだけ)。
  vec2 axis = len > 1e-6 ? d / len : hairLayerDir(s0, lenDir.xy - uShadowShift.xy * lenDir.z, t0.xy);
  if (!(length(axis) > 0.5)) axis = hairLayerDir(s0, vec2(-uLightDir.y, uLightDir.x), t0.xy);
  if (!(length(axis) > 0.5)) axis = vec2(1.0, 0.0);
  if (!(len > 1e-6)) len = 0.0;
  vec2 n = vec2(-axis.y, axis.x);
  float a = max(abs(axis.x), abs(axis.y));
  float b = min(abs(axis.x), abs(axis.y));
  float reach = 0.5 * (a + b) + 1e-3;
  // 毛の半径を層へ写した、軸に直交する幅(世界の法線 nW の ±r を写した点の、軸からの距離)。
  vec2 sw = s1 - s0;
  float swl = length(sw);
  vec2 nW = swl > 0.0 ? vec2(-sw.y, sw.x) / swl : vec2(-lenDir.y, lenDir.x);
  if (!(length(nW) > 0.0)) nW = vec2(-uLightDir.y, uLightDir.x);
  nW = length(nW) > 0.0 ? normalize(nW) : vec2(0.0, 1.0);
  float q = end == 0 ? q0 : q1;
  vec2 sEnd = end == 0 ? s0 : s1;
  vec2 tEnd = end == 0 ? t0.xy : t1.xy;
  float r = uHairRadius.x * mix(1.0, ${Wi.toFixed(2)}, q);
  vec2 off = hairLayerTexel(sEnd + r * nW).xy - tEnd;
  float halfWidth = abs(off.x * axis.y - off.y * axis.x);
  float along = end == 0 ? -reach : len + reach;
  float across = side * (halfWidth + reach);
  vec2 t = t0.xy + along * axis + across * n;
  gl_Position = dead ? vec4(-2.0, -2.0, 0.0, 1.0) : vec4(t / uLayerSize * 2.0 - 1.0, 0.0, 1.0);
  vAlong = along;
  vAcross = across;
  vHalf = halfWidth;
  vShadowZ = end == 0 ? p0.z : p1.z;
  vLength = len;
  vBox = vec2(a, b);
  vWeight = clamp(uHairRadius.y, 0.0, 1.0) * fade;
  // 比 = 影の弧長(max(M, N_s) 区間)÷ 影の折れ線の長さ(N_s 区間)。N_s ≥ M は 1。
  float ratio = 1.0;
  if (uNodes < HAIR_LAYER_ARC) {
    float arc = 0.0;
    vec2 prev = hairShadowPoint(root);
    for (int k = 1; k <= HAIR_LAYER_ARC; k++) {
      vec2 next = hairShadowPoint(fuzzHairCurve(root, lenDir, curlU, curlV, float(k) / float(HAIR_LAYER_ARC)));
      arc += length(next - prev);
      prev = next;
    }
    float chord = 0.0;
    prev = hairShadowPoint(root);
    for (int k = 1; k <= uNodes; k++) {
      vec2 next = hairShadowPoint(fuzzHairCurve(root, lenDir, curlU, curlV, float(k) / float(uNodes)));
      chord += length(next - prev);
      prev = next;
    }
    ratio = chord > 0.0 && arc > 0.0 ? arc / chord : 1.0;
  }
  vRatio = ratio;
}`,aa=`#version 300 es
precision highp float;

uniform vec2 uBand;
uniform float uTauInv;

in float vAlong;
in float vAcross;
in float vHalf;
in float vShadowZ;
flat in float vLength;
flat in vec2 vBox;
flat in float vWeight;
flat in float vRatio;
out vec4 outColor;

${Tt}

void main() {
  float across = pixelBelow(vHalf - vAcross, vBox.x, vBox.y) - pixelBelow(-vHalf - vAcross, vBox.x, vBox.y);
  float along = pixelBelow(vLength - vAlong, vBox.x, vBox.y) - pixelBelow(-vAlong, vBox.x, vBox.y);
  float c = vShadowZ >= 0.0 ? max(across, 0.0) * max(along, 0.0) * vWeight : 0.0;
  float tau = c > 0.0 ? -log(1.0 - min(c, ${.999999.toFixed(7)})) * vRatio : 0.0;
  float u = uBand.y > 0.0 && vShadowZ > uBand.x ? clamp(log(vShadowZ / uBand.x) / uBand.y, 0.0, 3.0) : 0.0;
  outColor = max(vec4(0.0), 1.0 - abs(vec4(0.0, 1.0, 2.0, 3.0) - u)) * (tau * uTauInv);
}`,oa=`#version 300 es
precision highp float;
precision highp int;

uniform vec3 uLight;
uniform vec3 uColor;
// (ambient, diffuse)。
uniform vec2 uShading;
// (照り, 鋭さ, 根元の暗さ, 継ぎ目の口 0/1)。
uniform vec4 uHairLook;
uniform vec4 uEye;

in vec3 vHairTangent;
in vec3 vRootNormal;
in vec3 vWorld;
in float vHeight;
in float vQ;
in float vAlpha;
flat in int vHairFlat;
in float vHairSmooth;
out vec4 outColor;

void main() {
  if (uHairLook.w > 0.5) {
    bool seam = abs(vHairSmooth - float(vHairFlat)) > 0.25;
    outColor = seam ? vec4(1.0, 0.0, 0.0, 1.0) : vec4(0.0, 1.0, 0.0, 1.0);
    return;
  }
  // P223(issue #434): 布の面(世界の z = 0)より下の毛は描かない(毛の pass は深さを書かない混ぜなので、discard で重くならない)。
  // 高さは帯の縁を含む、その画素に写る帯の面の点の高さ(vHeight。中心線の高さ vWorld.z では、帯の縁が布の線の下へはみ出す)。
  if (vHeight < 0.0) discard;
  vec3 T = normalize(vHairTangent);
  vec3 L = normalize(uLight);
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float el = length(toEye);
  vec3 V = el > 1e-9 ? toEye / el : vec3(0.0, 0.0, 1.0);
  float rootShade = uShading.x + uShading.y * max(0.0, dot(normalize(vRootNormal), L));
  float tl = dot(T, L);
  float tv = dot(T, V);
  float sinL = sqrt(max(0.0, 1.0 - tl * tl));
  float sinV = sqrt(max(0.0, 1.0 - tv * tv));
  float kk = uShading.x + uShading.y * sinL;
  float shade = mix(rootShade, kk, smoothstep(0.0, 1.0, vQ));
  shade *= 1.0 - clamp(uHairLook.z, 0.0, 1.0) * (1.0 - vQ);
  float spec = uHairLook.x * pow(max(0.0, sinL * sinV - tl * tv), max(uHairLook.y, 1e-3));
  float a = clamp(vAlpha, 0.0, 1.0);
  vec3 color = clamp(uColor * shade + vec3(spec), 0.0, 1.0);
  outColor = vec4(color * a, a);
}`,sa=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function ca(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}var la=[`uLight`,`uColor`,`uShading`,`uHairLook`,`uEye`],ua=[`uNodes`,`uViewProj`,`uViewProjInv`,`uViewport`,`uHairWidth`],da=[`uEntries`,`uShape`,`uThreadWidth`,`uRadius`,`uFlowOn`,`uHoleWindow`],fa=[`uCount`,`uFlowMode`,`uReach`,`uCut`,`uRatio`,`uUnit`,`uOne`,`uEUniform`,`uE`],pa=[`uNodes`,`uViewProj`,`uShadowShift`,`uLayerMap`,`uLayerShift`,`uLayerSize`,`uHairRadius`,`uLightDir`,`uBand`,`uTauInv`],ma=oi.hairPrecompute[0],ha=oi.hairPrecompute.length,ga=oi.hairPrecompute[0],_a=oi.hairPrecompute[1],va=oi.hairPrecompute[2],ya=17,ba=1<<30;function xa(e,t,n,r){let i,a,o,s,c=[],l=!1,u={tex:null,rows:0},d=null,f=null,p=0,m=new Int32Array,h=new Float32Array,g=null,_=[],v=0,y=()=>oi.hairPrecompute.map(t=>si(e,t)),b=()=>si(e,Ii),x=()=>si(e,Li),S=(t,n,r)=>{let i={};for(let r of n)i[r]=e.getUniformLocation(t,r);e.useProgram(t);for(let[n,i]of r)e.uniform1i(e.getUniformLocation(t,n),i);return{program:t,u:i}},C=(t,n,r,i)=>{let a=ca(e,e.VERTEX_SHADER,t),o=a?ca(e,e.FRAGMENT_SHADER,n):null,s=a&&o?e.createProgram():null;return s&&a&&o&&(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS))?S(s,r,i):(a&&e.deleteShader(a),o&&e.deleteShader(o),s&&e.deleteProgram(s),null)},w=(t,n,r,i)=>{let a=jr(e,{start:()=>Or(e,t,n,t=>e.linkProgram(t)),adopt:e=>S(e,r,i),sync:()=>C(t,n,r,i)});return c.push(a),a},T=[[`uPoints`,0],[`uHairTable`,Ii],[`uHairLines`,Li],[`uFlowIn`,ga],[`uFlowLine`,_a],[`uFlowMat`,va]],E=()=>(i??=w(ea(n,r),oa,[...da,...ua,...la],T),i.poll()),D=()=>(a??=w(ta,oa,[...ua,...la],O()),a.poll()),O=()=>[`uHairA`,`uHairB`,`uHairC`,`uHairD`].map((e,t)=>[e,ma+t]),k=()=>(s??=w(ia(n,r),aa,[...da,...pa],T),s.poll()),A=()=>(o??=w(na,ra(n,r),[...da,`uTotal`],T),o.poll()),j=t=>{if(g&&t<=v)return!0;if(!e.getExtension(`EXT_color_buffer_float`))return!1;for(let t of _)e.deleteTexture(t);_=[],v=t,e.activeTexture(y()[0]);for(let n=0;n<ha;n+=1){let n=e.createTexture();if(!n)break;_.push(n),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,Ri,t,0,e.RGBA,e.FLOAT,null)}if(e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),_.length<ha||(g??=e.createFramebuffer(),!g))return!1;e.bindFramebuffer(e.FRAMEBUFFER,g);let n=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2,e.COLOR_ATTACHMENT3];for(let t=0;t<ha;t+=1)e.framebufferTexture2D(e.FRAMEBUFFER,n[t],e.TEXTURE_2D,_[t],0);e.drawBuffers(n);let r=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),r},M=()=>{l=!0;for(let t of _)e.deleteTexture(t);_=[],v=0,g&&e.deleteFramebuffer(g),g=null},N=(t,n,r,i)=>{let a=Math.ceil(i/Ui),o=r+a,s=Math.max(1,Math.ceil(o/Ri));e.activeTexture(b()),m.length<Ri*s*4&&(m=new Int32Array(Ri*s*4)),!t.tex||s>t.rows?(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),t.rows=s,e.bindTexture(e.TEXTURE_2D,t.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,Ri,s,0,e.RGBA_INTEGER,e.INT,null)):e.bindTexture(e.TEXTURE_2D,t.tex),m.fill(0,0,Ri*s*4),m.set(n.subarray(0,r*4));let c=0,l=e=>{for(;c+1<r&&n[(c+1)*4]<=e;)c+=1;return c};for(let e=0;e<a;e+=1){let t=(r+e)*4;m[t]=l(e*Ui),m[t+1]=l(Math.min((e+1)*Ui,i)-1)}e.texSubImage2D(e.TEXTURE_2D,0,0,0,Ri,s,e.RGBA_INTEGER,e.INT,m.subarray(0,Ri*s*4))},P=t=>{let n=Math.max(1,Math.ceil(t/Ri));e.activeTexture(x()),!f||n>p?(f&&e.deleteTexture(f),f=e.createTexture(),p=n,e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,Ri,n,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,f),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Ri,n,e.RGBA,e.FLOAT,h.subarray(0,Ri*n*4))},F=(t,n,r,i,a)=>{e.uniform1i(t.uEntries??null,Math.max(1,n)),e.uniform3f(t.uShape??null,r.length,r.curl,r.lean),e.uniform1f(t.uThreadWidth??null,i),e.uniform1f(t.uRadius??null,i/2),e.uniform1i(t.uFlowOn??null,+!!a.on),e.uniform1f(t.uHoleWindow??null,a.on?a.window:0)},I={on:!1,window:0},ee=!1,L,R,z=null,B=null,V=null,H=null,te=0,U=0,W=0,ne=null,G=new Float32Array,re=new Float32Array,K=null,ie=new Float32Array,q=null,ae=null,oe=0,J=null,se=(t,n,r,i,a)=>{e.activeTexture(si(e,t));let o=n,s=r;return!o||a>s?(o&&e.deleteTexture(o),o=e.createTexture(),s=a,e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,Ri,a,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,o),i&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,Ri,a,e.RGBA,e.FLOAT,i.subarray(0,Ri*a*4)),e.bindTexture(e.TEXTURE_2D,null),[o,s]},ce=(e,t)=>{if(!e||t<=0||e.stretches.length!==t||e.l0.length!==t)return!1;let n=e.order.length;if(n<=0||e.starts.length<2)return!1;for(let r=0;r<n;r+=1){let n=e.order[r];if(!Number.isInteger(n)||n<0||n>=t)return!1}for(let t=0;t<e.starts.length;t+=1){let r=e.starts[t];if(!Number.isInteger(r)||r<0||r>n||t>0&&r<e.starts[t-1])return!1}return!0},le=(t,n)=>{let r=K;if(r!==null&&r.n===n&&xe(r.l0,t.l0,n)&&xe(r.order,t.order,t.order.length)&&xe(r.starts,t.starts,t.starts.length))return!1;let i=t.order.length,a=Float64Array.from(t.l0),o=Int32Array.from(t.order),s=Int32Array.from(t.starts);K={n,l0:a,order:o,starts:s};let c=Math.max(1,Math.ceil(2*i/Ri));G.length<Ri*c*4&&(G=new Float32Array(Ri*c*4)),G.fill(0);let l=Math.max(1,Math.ceil(n/Ri));re.length<Ri*l*4&&(re=new Float32Array(Ri*l*4)),re.fill(0);for(let e=0;e<n;e+=1)re[e*4]=-1,re[e*4+3]=a[e];for(let e=0;e<i;e+=1){let t=e*8;G[t]=a[o[e]],G[t+2]=o[e],G[t+5]=e,G[t+6]=e+1}for(let e=0;e+1<s.length;e+=1){let t=s[e],n=s[e+1],r=t;for(;r<n&&!(a[o[r]]>0);)r+=1;let i=n-1;for(;i>=r&&!(a[o[i]]>0);)--i;let c=0;for(let e=t;e<n;e+=1){let s=o[e],l=Math.fround(c),u=e*8;G[u+3]=l,G[u+4]=c-l,G[u+5]=t,G[u+6]=n,re[s*4]=e,re[s*4+1]=r,re[s*4+2]=i+1,c+=a[s]}}return[B,U]=se(_a,B,U,re,l),[z,te]=se(ga,z,te,G,c),e.activeTexture(e.TEXTURE0),ie=new Float32Array,q=null,!0},ue=(t,n,r)=>{let i=Math.fround(t.stretches[0]),a=!0;for(let e=1;e<n;e+=1)if(!Object.is(Math.fround(t.stretches[e]),i)){a=!1;break}if(a){let e=r||q===null||!Object.is(q,i);return q=i,ie=new Float32Array,e}let o=r||q!==null||ie.length!==n;q=null,ie.length!==n&&(ie=new Float32Array(n));for(let e=0;e<n;e+=1){let n=Math.fround(t.stretches[e]);Object.is(ie[e],n)||(ie[e]=n,o=!0)}if(!o)return!1;let s=Math.max(1,Math.ceil(n/Ri));e.activeTexture(si(e,_a)),!ae||s>oe?(ae&&e.deleteTexture(ae),ae=e.createTexture(),oe=s,e.bindTexture(e.TEXTURE_2D,ae),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.R32F,Ri,s,0,e.RED,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,ae);let c=Math.floor(n/Ri),l=n-c*Ri;return c>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,Ri,c,e.RED,e.FLOAT,ie,0),l>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,c,l,1,e.RED,e.FLOAT,ie,c*Ri),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),!0},de=t=>{if(ne&&V&&H&&t<=W)return!0;if(!e.getExtension(`EXT_color_buffer_float`)||([V]=se(va,V,0,null,t),[H]=se(va,H,0,null,t),e.activeTexture(e.TEXTURE0),W=t,ne??=e.createFramebuffer(),!V||!H||!ne))return!1;e.bindFramebuffer(e.FRAMEBUFFER,ne),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,H,0),e.drawBuffers([e.COLOR_ATTACHMENT0]);let n=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),n},fe=()=>{L??=w(na,Xi,fa,[[`uFlowIn`,ga],[`uFlowE`,_a]]);let e=L.poll();R??=w(na,Zi,fa,[[`uFlowIn`,ga],[`uFlowGain`,_a]]);let t=R.poll();if(e!==void 0&&t!==void 0)return e&&t?{gain:e,mat:t}:null},pe=(t,n)=>{let r=t.flow,i=t.items.count;if(ee||!ce(r,i))return I;let a=fe();if(a===void 0)return I;let o=r.order.length,s=Math.max(1,Math.ceil(o/Ri));if(!a||!de(s))return ee=!0,e.activeTexture(e.TEXTURE0),I;let c=le(r,i),l=ue(r,i,c),u=typeof t.flowReach==`number`?t.flowReach:NaN,d=u>0?u===1/0?2:1:0,f=d===1?Math.min(ba,Math.floor(ya*u)):0,p=r.mode===`ratio`,m=r.unit,h={mode:d,reach:d===1?u:0,cut:f,ratio:p,unit:p?0:m},g=J;if(!(!l&&g!==null&&g.mode===h.mode&&Object.is(g.reach,h.reach)&&g.cut===h.cut&&g.ratio===h.ratio&&Object.is(g.unit,h.unit))){J=null,e.bindFramebuffer(e.FRAMEBUFFER,ne),e.viewport(0,0,Ri,s),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.activeTexture(si(e,ga)),e.bindTexture(e.TEXTURE_2D,z);let t=q!==null;e.activeTexture(si(e,_a)),e.bindTexture(e.TEXTURE_2D,t?null:ae),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,V,0),e.useProgram(a.gain.program);let r=a.gain.u;e.uniform1i(r.uEUniform??null,+!!t),e.uniform1f(r.uE??null,t?q:0),e.uniform1i(r.uCount??null,o),e.uniform1i(r.uFlowMode??null,d),e.uniform1f(r.uReach??null,d===1?u:1),e.uniform1i(r.uCut??null,f),e.uniform1i(r.uRatio??null,+!!p),e.uniform1f(r.uUnit??null,Number.isFinite(m)?m:0),e.uniform1f(r.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,H,0),e.activeTexture(si(e,_a)),e.bindTexture(e.TEXTURE_2D,V),e.useProgram(a.mat.program);let i=a.mat.u;e.uniform1i(i.uCount??null,o),e.uniform1i(i.uFlowMode??null,d),e.uniform1f(i.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(si(e,ga)),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),n||(J=h)}return e.activeTexture(e.TEXTURE0),{on:!0,window:typeof t.holeWindow==`number`&&Number.isFinite(t.holeWindow)&&t.holeWindow>0?t.holeWindow:0}},me=t=>{t.on&&(e.activeTexture(si(e,ga)),e.bindTexture(e.TEXTURE_2D,z),e.activeTexture(si(e,_a)),e.bindTexture(e.TEXTURE_2D,B),e.activeTexture(si(e,va)),e.bindTexture(e.TEXTURE_2D,H),e.activeTexture(e.TEXTURE0))},he=t=>{if(t.on){for(let t of[ga,_a,va])e.activeTexture(si(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}},Y=null,ge=null,_e=!!e.getExtension(`EXT_color_buffer_float`),ve=null,ye=null,be=new Float32Array,xe=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},Se=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;let r=new Uint32Array(e.buffer,e.byteOffset,n),i=new Uint32Array(t.buffer,t.byteOffset,n);for(let e=0;e<n;e+=1)if(r[e]!==i[e])return!1;return!0},Ce=(e,t)=>{let{items:n,fuzz:r}=e,i=n.count;be.length<i*4&&(be=new Float32Array(i*4));for(let t=0;t<i;t+=1){let r=n.start[t],i=n.start[t+1]-1;be[t*4]=n.center[r*3]-e.offsetX,be[t*4+1]=n.center[r*3+1]-e.offsetY,be[t*4+2]=n.center[i*3]-e.offsetX,be[t*4+3]=n.center[i*3+1]-e.offsetY}let a=ve;return a!==null&&a.count===i&&Object.is(a.amount,r.amount)&&Object.is(a.threadWidth,t)&&xe(a.start,n.start,i+1)&&Se(a.needles,be,i*4)},we=new Float32Array(16),Te=()=>{for(let t=0;t<ha;t+=1)e.activeTexture(y()[t]),e.bindTexture(e.TEXTURE_2D,_[t])},Ee=t=>{if(e.activeTexture(b()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(x()),e.bindTexture(e.TEXTURE_2D,null),t)for(let t=0;t<ha;t+=1)e.activeTexture(y()[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},De=null,Oe=null,ke,Ae=()=>(ke===void 0&&(ke=e.getExtension(`EXT_color_buffer_float`)?ji(e,Ri,n,r,Hi):null),ke),je=!1,Me=(t,n,r,i)=>{let{orders:a,index:o}=t;if(!(Number.isInteger(o)&&o>=0&&o<a.length)||a.some(e=>e.length<r))return null;let s=De;if(!(s!==null&&s.n===r&&s.orders.length===a.length&&s.orders.every((e,t)=>e===a[t])&&xe(s.slots,n,n.length))){let t=s?.tables??[];for(let n=a.length;n<t.length;n+=1)t[n].tex&&e.deleteTexture(t[n].tex);t.length=Math.min(t.length,a.length);for(let e=0;e<a.length;e+=1)t[e]??={tex:null,rows:0,entries:0,total:0};let o=`cpu`,c=Oe!==null&&Oe.orders===a&&Oe.orders.length===a.length?Oe.source:null,l=c&&i&&je&&f&&r>0?Ae():null;if(l){let e=l.ready();if(e===void 0)return`pending`;if(e){let e=0,i=0;for(let t=0;t<r;t+=1)n[t]>0&&(e+=1,i+=n[t]);if(l.build(c,a.length,f,Vi,r,e,i,t)){for(let n of t)n.entries=e,n.total=i;o=`gpu`}}}if(o===`cpu`)for(let e=0;e<a.length;e+=1){let i=vr(a[e].length===r?a[e]:Array.prototype.slice.call(a[e],0,r),n),o=i.table.length/4,s=t[e];N(s,i.table,Math.max(1,o),i.total),s.entries=o,s.total=i.total}e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),De={orders:a.slice(),n:r,slots:Int32Array.from(n),tables:t,built:o}}return De.tables[o]},Ne=(n,r)=>{Y=null;let{items:i,fuzz:a}=n,o=n.threadWidth,s=Ce(n,o)?null:yr(i,{offsetX:n.offsetX,offsetY:n.offsetY,amount:a.amount,threadWidth:o,order:n.order}),c=s?s.count:ve.slots,p=n.orderSet?Me(n.orderSet,c,i.count,s===null):null;if(p===`pending`)return null;let m=p,_=m!==null||ye!==null&&xe(ye.slots,c,c.length)&&xe(ye.order,n.order,n.order.length)?null:s?{table:s.table,total:s.total}:vr(n.order,c),v=m?m.entries:_?_.table.length/4:ye.entries,y=m?m.total:_?_.total:ye.total,S=null,C=null;if((n.path??`precompute`)===`precompute`&&!l){let e=D(),t=e===null?null:A();if(e===void 0||t===void 0)return null;S=e,C=t,S&&C||(S=null,C=null,l=!0)}let w=Math.max(1,Math.ceil(Math.max(1,y)/Ri));S&&!j(w)&&(M(),S=null,C=null);let T=S??E();if(!T)return null;let O={amount:a.amount,length:sa(a.length,0),curl:sa(a.curl,0),lean:sa(a.lean,0),width:sa(a.width,0),tolerance:sa(a.tolerance,0)},k=n.probe?.nodes,I=typeof k==`number`&&Number.isInteger(k)&&k>0?k:Math.min(Cr(O,o,n.nearScale),Gi*Cr(O,o,1)),ee=2*I+2,L=i.count,R=Math.max(1,Vi*L);if(e.bindVertexArray(t),m?(d=m.tex,e.activeTexture(b()),e.bindTexture(e.TEXTURE_2D,d)):_?(N(u,_.table,Math.max(1,v),y),ye={order:Float64Array.from(n.order),slots:Int32Array.from(c),entries:v,total:y},d=u.tex):(d=u.tex,e.activeTexture(b()),e.bindTexture(e.TEXTURE_2D,d)),s){let e=Math.max(1,Math.ceil(R/Ri));h.length<Ri*e*4&&(h=new Float32Array(Ri*e*4)),h.fill(0,0,Ri*e*4);for(let e=0;e<L;e+=1){let t=e*Vi*4;h[t]=s.needles[e*4],h[t+1]=s.needles[e*4+1],h[t+2]=s.needles[e*4+2],h[t+3]=s.needles[e*4+3],h[t+4]=s.expect[e],h[t+5]=s.fade[e],h[t+6]=i.start[e],h[t+7]=i.start[e+1]-i.start[e]}P(R),je=!0;for(let e=0;e<L;e+=1){let t=Math.fround(s.expect[e]);if((t>0&&Number.isFinite(t)?Math.ceil(t):0)!==s.count[e]){je=!1;break}}ve={count:L,start:Float64Array.from({length:L+1},(e,t)=>i.start[t]),needles:be.slice(0,L*4),amount:a.amount,threadWidth:o,slots:Int32Array.from(s.count)}}else e.activeTexture(x()),e.bindTexture(e.TEXTURE_2D,f);e.activeTexture(e.TEXTURE0);let z=pe(n,r);if(me(z),S&&C&&g){e.useProgram(C.program),F(C.u,v,O,o,z),e.uniform1i(C.u.uTotal??null,y),e.bindFramebuffer(e.FRAMEBUFFER,g),e.viewport(0,0,Ri,w),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);let t=!r&&y>0&&n.probe?.precompute!==!1;t&&e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),he(z),Te(),e.activeTexture(e.TEXTURE0),t&&n.onPrecompute&&n.onPrecompute({framebuffer:g,width:Ri,rows:w,total:y,order:n.order})}return Y={frame:n,hair:T,pre:S!==null,entries:v,total:y,shape:O,nodes:I,perHair:ee,flow:z},Y},Pe=(t,n,r)=>{let i=sa(n.pixelScale,n.transform);e.uniform2f(t??null,Math.max(0,r.width)*n.threadWidth*i,Math.min(1,Math.max(0,sa(n.fuzz.opacity,1))))};return{draw:(n,r)=>{let i;if(Y&&Y.frame===n?(i=Y,e.bindVertexArray(t),e.activeTexture(b()),e.bindTexture(e.TEXTURE_2D,d),e.activeTexture(x()),e.bindTexture(e.TEXTURE_2D,f),i.pre?Te():me(i.flow),e.activeTexture(e.TEXTURE0)):i=Ne(n,r),Y=null,ge=null,!i)return;let{hair:a,pre:o,shape:s,nodes:c,perHair:l,total:u}=i;ge=o?`precompute`:`vertex`;let{fuzz:p}=n,m=a.u;if(e.useProgram(a.program),o||F(m,i.entries,s,n.threadWidth,i.flow),e.uniform1i(m.uNodes??null,c),e.uniformMatrix4fv(m.uViewProj??null,!1,n.viewProj),Mi(n.viewProj,we),e.uniformMatrix4fv(m.uViewProjInv??null,!1,we),e.uniform2f(m.uViewport??null,e.drawingBufferWidth,e.drawingBufferHeight),Pe(m.uHairWidth,n,s),e.uniform3f(m.uLight??null,n.light[0],n.light[1],n.light[2]),e.uniform3f(m.uColor??null,n.color[0],n.color[1],n.color[2]),e.uniform2f(m.uShading??null,n.ambient,n.diffuse),e.uniform4f(m.uHairLook??null,Math.max(0,sa(p.gloss,0)),Math.max(0,sa(p.sharpness,1)),sa(p.rootDark,0),+!!n.seam),e.uniform4f(m.uEye??null,n.eye[0],n.eye[1],n.eye[2],n.eye[3]),e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.depthMask(!1),e.colorMask(!0,!0,!0,!0),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),!r&&u>0){let t=n.probe?.raster;t===`discard`&&e.enable(e.RASTERIZER_DISCARD),t===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,l,u),t===`discard`&&e.disable(e.RASTERIZER_DISCARD),t===`pixel`&&e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)}e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),Ee(o),o||he(i.flow),e.bindVertexArray(null)},drawLayer:(t,n)=>{let r=k();if(!r)return!1;let i=Ne({...t,path:`vertex`},!1);if(Y=null,!i)return!1;let a=r.u;e.useProgram(r.program),F(a,i.entries,i.shape,t.threadWidth,i.flow);let o=Math.max(1,Math.floor(sa(n.segments,1)));e.uniform1i(a.uNodes??null,o),e.uniformMatrix4fv(a.uViewProj??null,!1,t.viewProj);let[s,c,l]=t.light,u=Number.isFinite(l)&&l>0;e.uniform3f(a.uShadowShift??null,u?s/l:0,u?c/l:0,+!!u),e.uniform4f(a.uLayerMap??null,n.viewport[0],n.viewport[1],n.scale,n.margin),e.uniform2f(a.uLayerShift??null,sa(n.shift?.[0],0),sa(n.shift?.[1],0)),e.uniform2f(a.uLayerSize??null,n.width,n.height),e.uniform2f(a.uHairRadius??null,.5*Math.max(0,i.shape.width)*t.threadWidth,Math.min(1,Math.max(0,sa(t.fuzz.opacity,1))));let d=Math.hypot(s,c);if(e.uniform2f(a.uLightDir??null,d>0?s/d:1,d>0?c/d:0),e.uniform2f(a.uBand??null,sa(n.z0,0),sa(n.logRho,0)),e.uniform1f(a.uTauInv??null,n.tauScale>0?1/n.tauScale:1),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,[0,0,0,0]),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),i.total>0){let r=t.probe?.shadowRaster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLES,0,6*o,i.total),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,n.width,n.height)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.disable(e.BLEND),Ee(!1),he(i.flow),e.bindVertexArray(null),!0},failed:()=>i?.peek()===null,pending:()=>c.some(e=>e.pending())||(ke?.pending()??!1),settle:()=>[...c.map(e=>e.settle()),ke?.settle()??!0].every(Boolean),bodyPath:()=>ge,layerFormat:()=>_e?`rgba16f`:`rgba8`,prepareOrderSet:(e,t,n)=>{n&&(Oe={orders:e,source:n});let r=ve;if(r===null||r.count!==t||e.length===0)return!1;let i=Me({orders:e,index:0},r.slots,t,!0);return i!==null&&i!==`pending`},warmOrderSet:()=>{Ae()?.ready()},orderTables:()=>{let t=De;if(t===null)return null;let n=t=>{let n=new Int32Array(Ri*t.rows*4);if(!t.tex)return n;let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex,0),e.readPixels(0,0,Ri,t.rows,e.RGBA_INTEGER,e.INT,n),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(r),n};return{built:t.built,slots:Int32Array.from(t.slots),orders:t.orders.map(e=>Int32Array.from(Array.prototype.slice.call(e,0,t.n))),tables:t.tables.map(e=>({entries:Math.max(1,e.entries),total:e.total,texels:n(e)})),bucketShift:Hi}}}}var Sa=1,Ca=65536;function wa(e){let t=bt*e.tanBeta*e.scale,n=e.downscale*e.sinElevation;if(!(t>0)||!(n>0))return 1/0;let r=n/t;return Number.isFinite(r)&&r>0?r:1/0}function Ta(e){return e.zLimit+e.radius+3*e.length*(1+1.2*e.curl)}function Ea(e){let{lo:t,hi:n}=e.bounds,[r,i,a]=[e.light[0],e.light[1],e.light[2]],o=Math.max(0,e.zTop,n[2]),s=Number.isFinite(a)&&a>0,c=s?r/a*o:0,l=s?i/a*o:0,u=e.sinElevation,d=e.tanBeta>0?u>0?bt*o*e.tanBeta/(u*u):1/0:0,f=Math.min(t[0],t[0]-c)-d,p=Math.max(n[0],n[0]-c)+d,m=Math.min(t[1],t[1]-l)-d,h=Math.max(n[1],n[1]-l)+d;if(![f,p,m,h,c,l].every(Number.isFinite))return null;let g=e.viewProj,[_,v]=e.viewport,y=[1/0,1/0,-1/0,-1/0];for(let e of[f,p])for(let t of[m,h]){let n=g[3]*e+g[7]*t+g[15];if(!(n>0))return null;let r=((g[0]*e+g[4]*t+g[12])/n+1)*.5*_,i=((g[1]*e+g[5]*t+g[13])/n+1)*.5*v;if(!Number.isFinite(r)||!Number.isFinite(i))return null;y[0]=Math.min(y[0],r),y[1]=Math.min(y[1],i),y[2]=Math.max(y[2],r),y[3]=Math.max(y[3],i)}return[y[0],y[1],y[2],y[3]]}function Da(e,t,n,r,i,a=[0,0]){let[o,s]=[a[0],a[1]],c=e[3]*o+e[7]*s+e[15],l=Number.isFinite(i)&&i>=1?i:1;if(!(c>0)||!(n>0)||!Number.isFinite(n))return[0,0];let u=e[0]*o+e[4]*s+e[12],d=e[1]*o+e[5]*s+e[13];return[(u/c+1)/2*t[0],(d/c+1)/2*t[1]].map(e=>{let t=e/n+r+l-1;if(!Number.isFinite(t))return 0;let i=t-l*Math.floor(t/l);return i>=0&&i<l?i-(l-1):0})}function Oa(e){let t=e.sinElevation,n=t>0&&t<1?1/t:1,r=e.nearScale>0&&Number.isFinite(e.nearScale)&&e.scale>0?e.nearScale/e.scale:0,i=2*(Math.max(0,...e.halfWidths.filter(e=>Number.isFinite(e)))*n*r)/Math.max(1,e.taps),a=1,o=e.maxTextureSize-Math.max(e.width,e.height)+2;for(;a<i&&4*a<=o&&a<1<<30;)a*=2;return a}var ka=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Aa=`#version 300 es
precision highp float;
uniform sampler2D uSource;
out vec4 outColor;
void main() { outColor = texelFetch(uSource, ivec2(gl_FragCoord.xy), 0); }
`,ja=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform mat4 uViewProj;
uniform mat4 uViewProjInv;
uniform vec2 uViewport;
// (device px / texel, margin texel, width texel, height texel)。
uniform vec4 uGrid;
// P266: 格子の寄せ(texel。hairShadowLayerShift)。texel の座標 = device px / s + margin − 寄せ。
uniform vec2 uShift;
uniform vec2 uAxis;
uniform vec4 uHalfWorld;
uniform int uTaps;
// P267: mip の段を求める錨(布の面の世界の点)。
uniform vec2 uAnchor;
out vec4 outColor;

vec3 worldAt(vec2 device) {
  vec2 ndc = device / uViewport * 2.0 - 1.0;
  vec4 a = uViewProjInv * vec4(ndc, -1.0, 1.0);
  vec4 b = uViewProjInv * vec4(ndc, 1.0, 1.0);
  a /= a.w;
  b /= b.w;
  float dz = b.z - a.z;
  float t = abs(dz) > 1e-12 ? -a.z / dz : 0.0;
  return mix(a.xyz, b.xyz, t);
}

// 布の面の世界の点 (x, y, 0) の写し(xy は device px、z は clip.w)。
vec3 clipOf(vec2 p) {
  vec4 c = uViewProj * vec4(p, 0.0, 1.0);
  return vec3((c.xy / c.w * 0.5 + 0.5) * uViewport, c.w);
}

// 点 o を中心の箱の標本 i の mip の段(標本の区間の画面の長さ(texel)と、描き先の格子を読みの点へ写した格子の伸びの大きい方)。
// 写せない(カメラの後ろ)ときは負(呼び手が別の点で求め直す)。
float tapLod(vec2 o, vec2 stride, float halfWorld, int i) {
  vec3 co = clipOf(o);
  vec2 start = o - uAxis * halfWorld;
  vec3 lo = clipOf(start + stride * float(i));
  vec3 hi = clipOf(start + stride * float(i + 1));
  vec3 c = clipOf(start + stride * (float(i) + 0.5));
  if (!(co.z > 0.0 && lo.z > 0.0 && hi.z > 0.0 && c.z > 0.0)) return -1.0;
  float seg = length(hi.xy - lo.xy);
  float segO = length(clipOf(o + 0.5 * stride).xy - clipOf(o - 0.5 * stride).xy);
  float r = co.z / c.z;
  // 格子の伸び: 軸に沿う向きは区間の長さの比、横は面積の比 r³ をそれで割った値。
  float along = segO > 1e-6 ? seg / segO : 1.0;
  float across = along > 1e-6 ? r * r * r / along : 1.0;
  return log2(max(max(seg / uGrid.x, 1.0), max(along, across)));
}

float channelBox(int channel, float halfWorld, vec2 p, vec3 cp) {
  float n = float(max(uTaps, 1));
  vec2 stride = uAxis * (2.0 * halfWorld / n);
  vec2 start = p - uAxis * halfWorld;
  float sum = 0.0;
  for (int i = 0; i < uTaps; i++) {
    vec3 c = clipOf(start + stride * (float(i) + 0.5));
    if (!(c.z > 0.0)) continue;
    float lod = tapLod(uAnchor, stride, halfWorld, i);
    if (lod < 0.0) lod = max(tapLod(p, stride, halfWorld, i), 0.0);
    // P の texel の座標からの差で読む(半幅 0 なら P の texel をそのまま読む)。
    vec2 uv = (gl_FragCoord.xy + (c.xy - cp.xy) / uGrid.x) / uGrid.zw;
    // WebGL2 には zero border が無い。CLAMP_TO_EDGE の端値を箱の外へ反復すると、
    // 低い光の長い l∥ pass で質量と裾が増えるので、texture の外は 0 として扱う。
    float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    float r = cp.z / c.z;
    sum += inside * r * r * r * textureLod(uSource, uv, lod)[channel];
  }
  return sum / n;
}

void main() {
  vec2 device = (gl_FragCoord.xy - vec2(uGrid.y) + uShift) * uGrid.x;
  vec2 p = worldAt(device).xy;
  vec3 cp = clipOf(p);
  if (!(cp.z > 0.0)) {
    outColor = vec4(0.0);
    return;
  }
  vec4 halfWorld = max(vec4(0.0), uHalfWorld);
  outColor = vec4(
    channelBox(0, halfWorld.x, p, cp),
    channelBox(1, halfWorld.y, p, cp),
    channelBox(2, halfWorld.z, p, cp),
    channelBox(3, halfWorld.w, p, cp)
  );
}
`,Ma=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Na(e){let t=e.frame.fuzz,n=e.frame.threadWidth,r=e.frame.nearScale,i=Ma(t.shadowDownscale,4),a=Ma(e.zoom,1),o=Math.max(1,(i>=1?i:1)*(a>0?a:1)),[s,c]=e.viewport,l=Math.max(1,Math.ceil(s/o)),u=Math.max(1,Math.ceil(c/o)),d=Math.max(0,Ma(t.length,0)),f=Math.max(0,Ma(t.curl,0)),p=Ta({zLimit:e.zLimit,radius:n/2,length:d*n,curl:f}),m=wa({downscale:o,tanBeta:e.tanBeta,sinElevation:e.sinElevation,scale:e.bandScale}),h=e.sinElevation,g=h>0&&e.tanBeta>0?bt*p*e.tanBeta*r/(h*h*o):h>0&&e.tanBeta===0?0:1/0,_=Math.max(1,Math.min(Math.floor((e.maxTextureSize-l)/2),Math.floor((e.maxTextureSize-u)/2),Math.ceil(Math.max(l,u)/2))),v=g>=0&&Number.isFinite(g)?Math.ceil(g)+1:1/0,y=Math.min(v,_),b=Math.min(e.maxTextureSize,l+2*y),x=Math.min(e.maxTextureSize,u+2*y),S=Ma(t.shadowTolerance,1),C=Cr({amount:t.amount,length:Ma(t.length,0),curl:Ma(t.curl,0),lean:Ma(t.lean,0),width:Ma(t.width,0),tolerance:Math.max(Ma(t.tolerance,0),S*o)},n,r),w=.5*Math.max(0,Ma(t.width,0))*n,T=r>0&&Number.isFinite(r)?o*Ni/r:0,E=3*d*n*(1+1.2*f),D=Math.floor(E/(2*(w+T))),O=D>=1?Math.min(D,Ca):1;return{scale:o,margin:y,width:b,height:x,z0:m,zTop:p,toleranceSegments:C,nofoldSegments:O,segments:Math.min(C,O)}}function Pa(e){let t=!!e.getExtension(`EXT_color_buffer_float`),n=Math.max(1,Number(e.getParameter(e.MAX_TEXTURE_SIZE))||4096),r=t?1:Sa,i=null,a=[],o,s,c=[`uViewProj`,`uViewProjInv`,`uViewport`,`uGrid`,`uShift`,`uAxis`,`uHalfWorld`,`uTaps`,`uAnchor`],l={},u=new Float32Array(16),d=oi.hairTable[0],f=t=>(e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uSource`),d),t),p=t=>{let n=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},r=n(e.VERTEX_SHADER,ka),i=r?n(e.FRAGMENT_SHADER,t):null,a=r&&i?e.createProgram():null;return a&&r&&i&&(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.getProgramParameter(a,e.LINK_STATUS))?f(a):(r&&e.deleteShader(r),i&&e.deleteShader(i),a&&e.deleteProgram(a),null)},m=t=>jr(e,{start:()=>Or(e,ka,t,t=>e.linkProgram(t)),adopt:f,sync:()=>p(t)}),h=m(Aa),g=m(ja),_=()=>{if(o===void 0){let e=h.poll();e!==void 0&&(o=e)}if(s===void 0){let t=g.poll();if(t!==void 0&&(s=t,t))for(let n of c)l[n]=e.getUniformLocation(t,n)}return o&&s?{copy:o,blur:s}:null},v=()=>h.pending()||g.pending(),y=()=>!v()||(_(),!v()),b=(n,r)=>{if(i&&i.width===n&&i.height===r)return i;i&&=(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),null);let a=e.createTexture(),o=e.createFramebuffer();if(!a||!o)return null;e.activeTexture(si(e,oi.hairTable[0])),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,1,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);let s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),s?(i={texture:a,framebuffer:o,width:n,height:r},i):(e.deleteTexture(a),e.deleteFramebuffer(o),null)},x=(n,r)=>{if(a.length===3&&a.every(e=>e.width===n&&e.height===r))return a;for(let t of a)e.deleteTexture(t.texture),e.deleteFramebuffer(t.framebuffer);a=[];let i=Math.floor(Math.log2(Math.max(n,r)))+1;for(let o=0;o<3;o+=1){let s=e.createTexture(),c=e.createFramebuffer();if(!s||!c)return null;let l=o<2?i:1;e.activeTexture(si(e,d)),e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,l,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let u=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),!u)return e.deleteTexture(s),e.deleteFramebuffer(c),null;a.push({texture:s,framebuffer:c,width:n,height:r,levels:l})}return a},S=t=>{e.activeTexture(si(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE0)},C=t=>{e.activeTexture(si(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.generateMipmap(e.TEXTURE_2D),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};return{draw:(i,a)=>{let o=[e.drawingBufferWidth,e.drawingBufferHeight],s=Na({...a,viewport:o,maxTextureSize:n}),c=Number.isFinite(s.z0)&&s.z0>0&&Number.isFinite(s.zTop)&&s.zTop>s.z0?Math.log(s.zTop/s.z0)/3:0,f=Number.isFinite(s.z0)&&s.z0>0&&Number.isFinite(s.zTop)&&s.zTop>s.z0,p=f?Math.exp(c):1,m=a.sinElevation,h=m>0&&a.tanBeta>0?bt*a.tanBeta/m:0,g=[0,1,2,3].map(e=>{let t=f?s.z0*p**e:0,n=h*t;return Number.isFinite(n)&&n>=0?Math.min(n,0x56bc75e2d63100000):0x56bc75e2d63100000}),v=Ma(a.frame.fuzz.shadowTaps,8),y=Math.max(1,Math.floor(v)),w=a.bounds?.lo,T=a.bounds?.hi,E=w&&T?[.5*(w[0]+T[0]),.5*(w[1]+T[1])]:[0,0],D=E.every(Number.isFinite)?[E[0],E[1]]:[0,0],O=a.frame.viewProj,k=O[3]*D[0]+O[7]*D[1]+O[15],A=k>0?Ma(a.frame.pixelScale,Ma(a.frame.transform,1))/k:0,j=Oa({halfWidths:g,sinElevation:m,nearScale:Number.isFinite(a.frame.nearScale)&&a.frame.nearScale>0?a.frame.nearScale:A,scale:s.scale,taps:y,width:s.width,height:s.height,maxTextureSize:n}),M=e=>Math.min(n,Math.ceil((e+j-1)/j)*j),N=b(M(s.width),M(s.height));if(!N)return null;let P=Da(a.frame.viewProj,o,s.scale,s.margin,j,D);if(!i.drawLayer(a.frame,{framebuffer:N.framebuffer,width:N.width,height:N.height,scale:s.scale,margin:s.margin,shift:P,viewport:o,segments:s.segments,z0:s.z0,logRho:c,tauScale:r}))return null;let F=_(),I=x(N.width,N.height);if(!F||!I)return null;let[ee,L,R]=I;e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0);let z=a.bounds?Ea({bounds:a.bounds,light:a.frame.light,zTop:s.zTop,tanBeta:a.tanBeta,sinElevation:a.sinElevation,viewProj:a.frame.viewProj,viewport:o}):null,B=(()=>{if(!z)return[0,0,N.width,N.height];let e=(e,t)=>Math.min(t,Math.max(0,e)),t=e(Math.floor(z[0]/s.scale+s.margin-P[0])-1,N.width),n=e(Math.floor(z[1]/s.scale+s.margin-P[1])-1,N.height),r=e(Math.ceil(z[2]/s.scale+s.margin-P[0])+1,N.width),i=e(Math.ceil(z[3]/s.scale+s.margin-P[1])+1,N.height);return[t,n,Math.max(1,r-t),Math.max(1,i-n)]})();e.disable(e.SCISSOR_TEST);for(let t of I)e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.enable(e.SCISSOR_TEST),e.scissor(B[0],B[1],B[2],B[3]),e.useProgram(F.copy),S(N.texture),e.bindFramebuffer(e.FRAMEBUFFER,ee.framebuffer),e.viewport(0,0,N.width,N.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(si(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),C(ee.texture),Mi(a.frame.viewProj,u);let[V,H]=a.frame.light,te=Math.hypot(V,H),U=te>0?[V/te,H/te]:[1,0],W=[-U[1],U[0]],ne=(t,n,r,i)=>{e.useProgram(F.blur),S(t),e.uniformMatrix4fv(l.uViewProj??null,!1,a.frame.viewProj),e.uniformMatrix4fv(l.uViewProjInv??null,!1,u),e.uniform2f(l.uViewport??null,o[0],o[1]),e.uniform4f(l.uGrid??null,s.scale,s.margin,N.width,N.height),e.uniform2f(l.uShift??null,P[0],P[1]),e.uniform2f(l.uAxis??null,r[0],r[1]),e.uniform4f(l.uHalfWorld??null,i[0],i[1],i[2],i[3]),e.uniform1i(l.uTaps??null,y),e.uniform2f(l.uAnchor??null,D[0],D[1]),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(si(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};ne(ee.texture,L,W,g),C(L.texture),ne(L.texture,R,U,g.map(e=>m>0?Math.min(e/m,0x56bc75e2d63100000):0)),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o[0],o[1]),e.scissor(0,0,o[0],o[1]),e.disable(e.SCISSOR_TEST);let G={framebuffer:N.framebuffer,width:N.width,height:N.height,scale:s.scale,margin:s.margin,shift:[P[0],P[1]],format:t?`rgba16f`:`rgba8`,tauScale:r,segments:s.segments,toleranceSegments:s.toleranceSegments,nofoldSegments:s.nofoldSegments,nearScale:a.frame.nearScale,z0:s.z0,zTop:s.zTop,viewProj:new Float32Array(a.frame.viewProj),viewport:o,blur:{framebuffer:R.framebuffer,width:R.width,height:R.height,scale:s.scale,margin:s.margin,shift:[P[0],P[1]],format:t?`rgba16f`:`rgba8`,tauScale:r},taps:y};return a.hook?.(G),{texture:R.texture,width:R.width,height:R.height,scale:s.scale,margin:s.margin,shift:P,tauScale:r,box:z}},pending:v,settle:y}}function Fa(e){return typeof e==`number`&&Number.isFinite(e)&&e>1?e:1}function Ia(e,t,n){let r=Fa(e),i=n?Fa(t):1;return i>1?[{scale:r,cut:!0,shrink:i,weight:!1},{scale:i,cut:!1,shrink:0,weight:!0}]:r>1?[{scale:r,cut:!1,shrink:0,weight:!1}]:null}var La=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Ra=`#version 300 es
precision highp float;

uniform sampler2D uShadowLowA;
uniform sampler2D uShadowLowB;
uniform sampler2D uHairShadow;
// 描き先の画素の座標 → target の座標((1 / (s·幅), 1 / (s·高さ)) を A・B の順に)。
uniform vec4 uShadowLowScale;
// (B を使う 0/1, alpha だけに出す 0/1)。
uniform vec2 uShadowLowUse;
// (毛を使う 0/1, fuzzShadow, 毛の層の tauScale, 余白 texel)。
uniform vec4 uHairUse;
// (1 / (s·width), 1 / (s·height), (margin − shift.x) / width, (margin − shift.y) / height)。
uniform vec4 uHairMap;
uniform vec3 uCloth;
uniform vec4 uShadowColor;

out vec4 outColor;

void main() {
  float f = 0.0;
  if (uShadowLowUse.x > 0.5) f = texture(uShadowLowA, gl_FragCoord.xy * uShadowLowScale.xy).a;
  if (uShadowLowUse.x > 1.5) f = max(f, texture(uShadowLowB, gl_FragCoord.xy * uShadowLowScale.zw).a);
  if (uHairUse.x > 0.5) {
    vec4 tau = texture(uHairShadow, gl_FragCoord.xy * uHairMap.xy + uHairMap.zw) * uHairUse.z;
    float hair = min(1.0, uShadowColor.a * uHairUse.y * (1.0 - exp(-dot(tau, vec4(1.0)))));
    f = max(f, hair);
  }
  if (!(f > 0.0)) discard;
  outColor = uShadowLowUse.y > 0.5 ? vec4(0.0, 0.0, 0.0, f) : vec4(mix(uCloth, uShadowColor.rgb, f), 1.0);
}`,za=oi.hairTable[0],Ba=oi.hairTable[1],Va=oi.hairPrecompute[0];function Ha(e){let t=[],n=[],r,i={};e.canvas?.addEventListener?.(`webglcontextrestored`,()=>{t=[],n=[],r=void 0,i={},s.reset()});let a=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},o=t=>{for(let n of[`uShadowLowScale`,`uShadowLowUse`,`uHairUse`,`uHairMap`,`uCloth`,`uShadowColor`])i[n]=e.getUniformLocation(t,n);return e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uShadowLowA`),za),e.uniform1i(e.getUniformLocation(t,`uShadowLowB`),Ba),e.uniform1i(e.getUniformLocation(t,`uHairShadow`),Va),t},s=jr(e,{start:()=>Or(e,La,Ra,t=>e.linkProgram(t)),adopt:o,sync:()=>{let t=a(e.VERTEX_SHADER,La),n=t?a(e.FRAGMENT_SHADER,Ra):null,r=t&&n?e.createProgram():null;return r&&t&&n&&(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS))?o(r):(t&&e.deleteShader(t),n&&e.deleteShader(n),r&&e.deleteProgram(r),null)}}),c=()=>{if(r!==void 0)return r;let e=s.poll();return e===void 0?null:(r=e,e)},l=(r,i,a)=>{let o=Math.max(1,Math.ceil(i/r)),s=Math.max(1,Math.ceil(a/r)),c=t.find(e=>e.scale===r);return c&&c.texture&&c.framebuffer&&c.width===o&&c.height===s?c.complete?c:null:(c||(t=t.filter(t=>{let r=n.includes(t);return r||(t.texture&&e.deleteTexture(t.texture),t.framebuffer&&e.deleteFramebuffer(t.framebuffer)),r}),c={scale:r,texture:null,framebuffer:null,width:0,height:0,complete:!1},t.push(c)),c.texture&&e.deleteTexture(c.texture),c.texture=e.createTexture(),c.framebuffer??=e.createFramebuffer(),c.width=o,c.height=s,c.complete=!1,!c.texture||!c.framebuffer?null:(e.activeTexture(si(e,za)),e.bindTexture(e.TEXTURE_2D,c.texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c.texture,0),c.complete=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),c.complete?c:null))};return{pending:()=>s.pending(),settle:()=>s.settle(),targets(t){if(n=[],!c())return null;let r=e.drawingBufferWidth,i=e.drawingBufferHeight,a=[];for(let e of t){let t=Fa(e.scale);if(t<=1){a.push({...e,scale:1,framebuffer:null,width:r,height:i,kx:1,ky:1});continue}let o=l(t,r,i);if(!o)return n=[],null;n.includes(o)||n.push(o),a.push({...e,scale:t,framebuffer:o.framebuffer,width:o.width,height:o.height,kx:r/t/o.width,ky:i/t/o.height})}return a},clear(t){for(let r of n)e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),e.viewport(0,0,r.width,r.height),e.colorMask(!0,!0,!0,!0),t||e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},compose(t,r,a,o,s,l){let u=c();if(!u||n.length===0&&!s)return;let[d,f]=n;e.useProgram(u),d&&(e.activeTexture(si(e,za)),e.bindTexture(e.TEXTURE_2D,d.texture)),f&&(e.activeTexture(si(e,Ba)),e.bindTexture(e.TEXTURE_2D,f.texture)),s&&(e.activeTexture(si(e,Va)),e.bindTexture(e.TEXTURE_2D,s.texture)),e.activeTexture(e.TEXTURE0);let p=f??d;e.uniform4f(i.uShadowLowScale??null,d?1/(d.scale*d.width):0,d?1/(d.scale*d.height):0,p?1/(p.scale*p.width):0,p?1/(p.scale*p.height):0),e.uniform2f(i.uShadowLowUse??null,f?2:+!!d,+!!t),e.uniform4f(i.uHairUse??null,+!!s,s?.strength??0,s?.tauScale??1,s?.margin??0),e.uniform4f(i.uHairMap??null,s?1/(s.scale*s.width):0,s?1/(s.scale*s.height):0,s?(s.margin-(s.shift?.[0]??0))/s.width:0,s?(s.margin-(s.shift?.[1]??0))/s.height:0),e.uniform3f(i.uCloth??null,r[0],r[1],r[2]),e.uniform4f(i.uShadowColor??null,a[0],a[1],a[2],a[3]),e.enable(e.SCISSOR_TEST),l?e.scissor(l[0],l[1],l[2],l[3]):e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),o||e.drawArrays(e.TRIANGLES,0,3),d&&(e.activeTexture(si(e,za)),e.bindTexture(e.TEXTURE_2D,null)),f&&(e.activeTexture(si(e,Ba)),e.bindTexture(e.TEXTURE_2D,null)),s&&(e.activeTexture(si(e,Va)),e.bindTexture(e.TEXTURE_2D,null)),e.activeTexture(e.TEXTURE0),e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.SCISSOR_TEST)}}}function Ua(e,t,n){let r=0,i=0;for(let n=0;n<t;n+=1){let t=e[n+1]-e[n];t>=2&&(r+=t-1,i+=2)}let a=r*n*6,o=i*(n-2)*3,s=r*6,c=new Uint32Array(a+o+s),l=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];for(let e=t;e+1<i;e+=1)for(let t=0;t<n;t+=1){let r=t+1===n?0:t+1,i=e*n+t,a=e*n+r,o=(e+1)*n+t,s=(e+1)*n+r;c[l++]=i,c[l++]=o,c[l++]=a,c[l++]=a,c[l++]=o,c[l++]=s}}for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(!(i-t<2))for(let e of[t,i-1])for(let t=1;t+1<n;t+=1)c[l++]=e*n,c[l++]=e*n+t,c[l++]=e*n+t+1}for(let n=0;n<t;n+=1){let t=e[n],r=e[n+1];for(let e=t;e+1<r;e+=1){let t=2*e;c[l++]=t,c[l++]=t+1,c[l++]=t+2,c[l++]=t+1,c[l++]=t+3,c[l++]=t+2}}return{index:c,tubeCount:a,capCount:o,shadowCount:s}}function Wa(e){if(!(e>.25))return 6;if(e===1/0)return 24;let t=Math.acos(1-.5/e);return t>0?Math.min(24,Math.max(6,Math.ceil(Math.PI/t))):24}var Ga=0,Ka=1,qa=2,Ja=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function Ya(e){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
#define LAYERS_MAX 32
#define LINE_TEXELS ${e}
#define FLOATS_PER_POINT 12
uniform sampler2DArray uTable;
uniform sampler2DArray uPoints;
uniform sampler2D uLineE;
uniform int uKind;
uniform int uWidth;
uniform int uCount;
uniform int uPerLine;
uniform int uLayers;
uniform int uKnotBase;
uniform float uE;
out vec4 outValue;

ivec2 at(int i) {
  return ivec2(i - (i / uWidth) * uWidth, i / uWidth);
}

vec4 tableAt(int i, int k) {
  return texelFetch(uTable, ivec3(at(i), k), 0);
}

// P283: 線 line の節 k の e(線の e の表の後ろの行)。
float knotAt(int line, int k) {
  return texelFetch(uLineE, at(uKnotBase + line * uLayers + k), 0).r;
}

void main() {
  int t = int(gl_FragCoord.y) * uWidth + int(gl_FragCoord.x);
  if (t >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int line;
  int p = 0;
  if (uKind == ${qa}) {
    line = t / LINE_TEXELS;
  } else {
    p = uKind == ${Ga} ? t / 3 : t;
    // 点の線の番号: 段 0 の LINE_SLOT(= 2 × 線の番号 + きつく曲がる印)。
    float slot = texelFetch(uPoints, ivec3(at(p * 3 + 1), 0), 0)[3];
    line = int(floor(slot * 0.5));
  }
  float e = uPerLine == 1 ? texelFetch(uLineE, at(line), 0).r : uE;
  e = clamp(e, knotAt(line, 0), knotAt(line, uLayers - 1));
  int k0 = 0;
  // 次の節が真に大きい節でだけ止まる(線の後ろの繰り返しの層は詰めていないので読まない)。
  for (int k = 1; k < LAYERS_MAX; k += 1) {
    if (k < uLayers - 1 && e >= knotAt(line, k) && knotAt(line, k + 1) > knotAt(line, k)) k0 = k;
  }
  // 重みは e で取る。ただし左の節が e = 0 の区間は √e で取る(形は e = 0 で √e のように立ち上がる。
  // 節の足しの中点も同じ取り方。src/main.ts の stretchLayersOf)。
  float a0 = knotAt(line, k0);
  float a1 = knotAt(line, k0 + 1);
  bool root = a0 <= 0.0;
  float u = root ? sqrt(max(e, 0.0)) : e - a0;
  float span = root ? sqrt(max(a1, 0.0)) : a1 - a0;
  float f = span > 0.0 ? clamp(u / span, 0.0, 1.0) : 0.0;
  vec4 a = tableAt(t, k0);
  vec4 b = tableAt(t, k0 + 1);
  vec4 v = a + (b - a) * f;
  if (uKind == ${Ga}) {
    int s = t - p * 3;
    if (s == 1) {
      // 接線(長さ 1 へ戻す)と LINE_SLOT(近い方の段)。
      float l = length(v.xyz);
      outValue = vec4(l > 0.0 ? v.xyz / l : a.xyz, f < 0.5 ? a.w : b.w);
    } else if (s == 2) {
      // u(接線に直交させて長さ 1 へ戻す)と END_SLOT(端の印 ±(1 + 沈め)。補間)。
      vec4 ta = tableAt(t - 1, k0);
      vec4 tb = tableAt(t - 1, k0 + 1);
      vec3 T = ta.xyz + (tb.xyz - ta.xyz) * f;
      float lt = length(T);
      T = lt > 0.0 ? T / lt : ta.xyz;
      vec3 U = v.xyz - dot(v.xyz, T) * T;
      float lu = length(U);
      outValue = vec4(lu > 1e-12 ? U / lu : a.xyz, v.w);
    } else {
      outValue = v;
    }
  } else if (uKind == ${Ka}) {
    float l = length(v.zw);
    outValue = vec4(v.xy, l > 0.0 ? v.zw / l : v.zw);
  } else {
    int s = t - line * LINE_TEXELS;
    if (s >= 3) {
      // 針の点の面 (端の点の xy, 外へ向く向き o の xy): o を長さ 1 へ戻す(0 の線は 0 のまま)。
      float l = length(v.zw);
      outValue = vec4(v.xy, l > 0.0 ? v.zw / l : v.zw);
    } else {
      outValue = v;
    }
  }
}`}function Xa(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}i.length===2&&e.linkProgram(r);let a=i.length===2&&e.getProgramParameter(r,e.LINK_STATUS)===!0;for(let t of i)e.deleteShader(t);return a?r:(e.deleteProgram(r),null)}function Za(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`))return null;let r=Xa(e,Ja,Ya(n));return r?$a(e,r,t,n):null}function Qa(e,t,n){let r=e.getExtension(`EXT_color_buffer_float`)!==null;return jr(e,{start:()=>r?Or(e,Ja,Ya(n),t=>e.linkProgram(t)):null,adopt:r=>$a(e,r,t,n),sync:()=>Za(e,t,n)})}function $a(e,t,n,r){let i=e.createFramebuffer(),a=e.createVertexArray();if(!i||!a)return e.deleteProgram(t),null;let[o,s,c,l]=oi.hairPrecompute,u=[o,s,c,l].map(t=>si(e,t)),d=n=>e.getUniformLocation(t,n),f={table:d(`uTable`),points:d(`uPoints`),lineE:d(`uLineE`),kind:d(`uKind`),width:d(`uWidth`),count:d(`uCount`),perLine:d(`uPerLine`),layers:d(`uLayers`),knotBase:d(`uKnotBase`),e:d(`uE`)},p=t=>{e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)},m=new WeakSet;return{createSet:(t,r,i,a,o)=>{if(r<2||r>32)throw Error(`stretchPlay: 層の数 ${r}`);if(t.length!==r*o)throw Error(`stretchPlay: 節の数 ${t.length} ≠ 層 ${r} × 線 ${o}`);let s=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},c=s(),l=s(),d=s(),f=s();e.activeTexture(u[0]);for(let[t,a]of[[c,i.points],[l,i.shadow],[d,i.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,t),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,r);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let m=Math.max(1,Math.ceil(o/n)),h=Math.max(1,Math.ceil(t.length/n)),g=new Float32Array(n*(m+h));return g.set(t,m*n),e.bindTexture(e.TEXTURE_2D,f),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,m+h,0,e.RED,e.FLOAT,g),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),{layers:r,pointCount:a,lineCount:o,rows:i,pointTable:c,shadowTable:l,lineTable:d,lineE:f,eRows:m}},createEmptySet:(t,r,i,a)=>{if(t<2||t>32)throw Error(`stretchPlay: 層の数 ${t}`);let o=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},s=o(),c=o(),l=o(),d=o();e.activeTexture(u[0]);for(let[i,a]of[[s,r.points],[c,r.shadow],[l,r.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,i),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,t);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let f=Math.max(1,Math.ceil(a/n)),m=Math.max(1,Math.ceil(t*a/n));return e.bindTexture(e.TEXTURE_2D,d),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,f+m,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),{layers:t,pointCount:i,lineCount:a,rows:r,pointTable:s,shadowTable:c,lineTable:l,lineE:d,eRows:f}},textures:e=>{let t=e;return{points:t.pointTable,shadow:t.shadowTable,lines:t.lineTable,lineE:t.lineE,eRows:t.eRows}},uploadRows:(t,r,i,a,o,s)=>{let c=t,l=r===`points`?c.pointTable:r===`shadow`?c.shadowTable:c.lineTable;e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,l),e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,a,i,n,o,1,e.RGBA,e.FLOAT,s,a*n*4),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.activeTexture(e.TEXTURE0)},deleteSet:t=>{let n=t;for(let t of[n.pointTable,n.shadowTable,n.lineTable,n.lineE])e.deleteTexture(t)},interpolate:(d,p,h,g)=>{let _=d,{pointTable:v,shadowTable:y,lineTable:b,lineE:x,pointCount:S,lineCount:C}=_,w=h!==void 0&&h.length===C;if(w){e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x);let t=Math.floor(C/n),r=C-t*n;t>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,t,e.RED,e.FLOAT,h,0),r>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,t,r,1,e.RED,e.FLOAT,h,t*n)}e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,v),e.activeTexture(u[1]),e.bindTexture(e.TEXTURE_2D_ARRAY,y),e.activeTexture(u[2]),e.bindTexture(e.TEXTURE_2D_ARRAY,b),e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(e.TEXTURE0),e.useProgram(t),e.uniform1i(f.layers,_.layers),e.uniform1i(f.knotBase,_.eRows*n),e.uniform1i(f.width,n),e.uniform1i(f.points,o),e.uniform1i(f.lineE,l),e.uniform1f(f.e,p),e.uniform1i(f.perLine,+!!w),e.bindVertexArray(a),e.bindFramebuffer(e.FRAMEBUFFER,i),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let T=[[Ga,o,g.points,g.pointRows,S*3],[Ka,s,g.shadow,g.shadowRows,S],[qa,c,g.lines,g.lineRows,C*r]];for(let[t,r,i,a,o]of T){if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),!m.has(i)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`stretchPlay: framebuffer が COMPLETE でない`);m.add(i)}e.viewport(0,0,n,a),e.uniform1i(f.kind,t),e.uniform1i(f.table,r),e.uniform1i(f.count,o),e.drawArrays(e.TRIANGLES,0,3)}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t=0;t<3;t+=1)e.activeTexture(u[t]),e.bindTexture(e.TEXTURE_2D_ARRAY,null);e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)}}}var eo=e=>{let t=String(e);return/[.eE]/.test(t)?t:`${t}.0`},to=`
#define NP 33
const float STRETCH_MAX_F = ${eo(2)};
const float TWIST_MAX_F = ${eo(f)};
const float GX[8] = float[8](${[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499].map(eo).join(`, `)});
const float GW[8] = float[8](${[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096].map(eo).join(`, `)});
uniform highp sampler2D uIn;
uniform float uERef;
uniform float uTwist;
uniform float uAlpha;
uniform float uBeta;
uniform float uSmax;
uniform float uLref;
uniform float uUnit;
uniform int uRatio;

bool finiteF(float x) {
  return !(isnan(x) || isinf(x));
}

struct Line {
  vec2 a;
  vec2 d;
  float sigma;
  bool rev;
  float H;
  float L0;
};

Line lineOf(int i) {
  vec4 t0 = texelFetch(uIn, texAt(2 * i), 0);
  vec4 t1 = texelFetch(uIn, texAt(2 * i + 1), 0);
  return Line(t0.xy, t0.zw, t1.x, t1.y > 0.5, t1.z, t1.w);
}

// 16 点の Gauss-Legendre の節 k(sag.ts・wire.ts の並び: 対の −・+)の t と重み。
float nodeT(int k) {
  float x = GX[k >> 1];
  return 0.5 * (1.0 + ((k & 1) == 0 ? -x : x));
}
float nodeW(int k) {
  return GW[k >> 1] * 0.5;
}

// src/main.ts の lineStretchOf(つまみの e から線の実効の伸び)。
float lineStretch(Line L, float userE) {
  if (uRatio == 1 || userE == 0.0) return userE;
  float v = (userE * uUnit) / L.L0;
  return finiteF(v) && v > 0.0 ? v : 0.0;
}
float finiteStretch(float e) {
  return finiteF(e) && e > 0.0 ? e : 0.0;
}

// sag.ts の立てた(Φ = 0)形の弧長と、その r の微分(平らな 16 点の則)。
float uprightArc(vec2 d, float r, out float deriv) {
  float len = 0.0;
  float der = 0.0;
  for (int k = 0; k < 16; k += 1) {
    float t = nodeT(k);
    float w = nodeW(k);
    float sp = 6.0 * t * (1.0 - t);
    float wp = 3.0 * (1.0 - 2.0 * t);
    vec3 v = vec3(d * sp, r * wp);
    float speed = length(v);
    len += w * speed;
    if (speed > 0.0) der += w * (r * wp * wp) / speed;
  }
  deriv = der;
  return len;
}

// sag.ts の radiusOf(立てた形: Φ = 0、L0 は bezierL0(|H|) = 入力の L0)。wire.ts の rigidRadius と同じ値。
float rigidRadius(Line L, float e) {
  float r0 = (4.0 * abs(L.H)) / 3.0;
  if (e == 0.0) return r0;
  float D = length(L.d);
  float target = L.L0 * (1.0 + e);
  float r = max(r0, sqrt(max(0.0, target * target - D * D)));
  for (int it = 0; it < 12; it += 1) {
    float der;
    float len = uprightArc(L.d, r, der);
    float res = len - target;
    if (abs(res) <= 2e-7 * target) break;
    float next = r - res / der;
    r = finiteF(next) && next >= r0 ? next : (r + r0) * 0.5;
  }
  return r;
}

struct Frame {
  vec2 a;
  vec2 d;
  float D;
  vec2 c;
  vec2 n;
};

// wire.ts の frameOf(canonical の向き)。
Frame frameOf(Line L) {
  vec2 a = L.rev ? L.a + L.d : L.a;
  vec2 d = L.rev ? -L.d : L.d;
  float D = length(d);
  vec2 c = D == 0.0 ? vec2(0.0) : d / D;
  vec2 n = D == 0.0 ? vec2(0.0) : vec2(-d.y, d.x) / D;
  return Frame(a, d, D, c, n);
}

float thetaOf(Line L, float e) {
  if (e == 0.0 || uTwist == 0.0) return 0.0;
  return min(1.0, e / uERef) * uTwist * L.sigma;
}

struct Deflection {
  vec3 u;
  vec3 g;
  float c;
};

// wire.ts の deflectionTrigInto。
Deflection deflectionOf(Frame F, float theta, float sn, float cs, float c, float ghx, float ghy, float cb, float sb, float side) {
  vec3 u = vec3(sn * F.n.x, sn * F.n.y, cs);
  vec3 m = vec3(cs * F.n.x, cs * F.n.y, -sn);
  float gc = ghx * F.c.x + ghy * F.c.y;
  float gm = ghx * m.x + ghy * m.y;
  vec3 g = vec3(
    cb * (gc * F.c.x + gm * m.x) + sb * side * m.x,
    cb * (gc * F.c.y + gm * m.y) + sb * side * m.y,
    cb * gm * m.z + sb * side * m.z
  );
  float l = length(g);
  if (l > 1.0) g /= l;
  if (theta != 0.0 && g.z < 0.0) {
    g.z = 0.0;
  } else if (theta != 0.0 && g.z > 0.0) {
    float keep = 1.0 - abs(theta) / ${eo(ee)};
    if (keep > 0.0) {
      float along = (1.0 - keep) * dot(g, m);
      g -= along * m;
    } else {
      float normalComponent = g.x * F.n.x + g.y * F.n.y;
      g.x -= normalComponent * F.n.x;
      g.y -= normalComponent * F.n.y;
      g.z = 0.0;
    }
  }
  float cEff = theta == 0.0 ? c : min(c, (0.75 * cs) / abs(sn));
  return Deflection(u, g, cEff);
}

// wire.ts の solveRadius(弦の速さと寄りの Newton。[lo, hi] で挟む)。
float solveRadius(Frame F, float target, float rigid, Deflection v) {
  float lo = 0.0;
  float hi = rigid;
  float r = rigid;
  for (int it = 0; it < 24; it += 1) {
    float len = 0.0;
    float der = 0.0;
    for (int k = 0; k < 16; k += 1) {
      float t = nodeT(k);
      float w = nodeW(k);
      float sp = 6.0 * t * (1.0 - t);
      float wp = 3.0 * (1.0 - 2.0 * t);
      float hp = 32.0 * t * (1.0 - t) * (1.0 - 2.0 * t);
      vec3 q = v.u * wp + v.c * v.g * hp;
      vec3 s = vec3(F.d * sp, 0.0) + r * q;
      float speed = length(s);
      len += w * speed;
      der += w * dot(s, q) / speed;
    }
    float res = len - target;
    if (abs(res) <= 2e-7 * target) return r;
    if (res > 0.0) hi = r; else lo = r;
    float next = r - res / der;
    r = finiteF(next) && next > lo && next < hi ? next : (lo + hi) * 0.5;
  }
  return r;
}

// 1 つの e の形の解。kind 0 = 立てた形を θ で傾ける(wire.ts の rigidShapeInto)、1 = 重力の寄り(fillGravity)。
struct Shape {
  int kind;
  float r;
  Deflection v;
  float sn;
  float cs;
};

Shape shapeOf(Line L, float userE) {
  float e = finiteStretch(lineStretch(L, userE));
  Frame F = frameOf(L);
  float theta = thetaOf(L, e);
  float sn = sin(theta);
  float cs = cos(theta);
  Deflection none = Deflection(vec3(0.0), vec3(0.0), 0.0);
  if (e == 0.0 || uSmax == 0.0) return Shape(0, rigidRadius(L, e), none, sn, cs);
  float target = L.L0 * (1.0 + e);
  float c = min(1.0, e / uERef) * uSmax * min(1.0, target / uLref);
  if (c == 0.0) return Shape(0, rigidRadius(L, e), none, sn, cs);
  float side = clamp(L.sigma / ${eo(L)}, -1.0, 1.0);
  Deflection v = deflectionOf(F, theta, sn, cs, c, cos(uAlpha), sin(uAlpha), cos(uBeta), sin(uBeta), side);
  float rigid = rigidRadius(L, e);
  return Shape(1, solveRadius(F, target, rigid, v), v, sn, cs);
}

// 点 i の t(sag.ts・wire.ts の両端から数えた値)。
float sampleT(int i) {
  int den = NP - 1;
  return i * 2 <= den ? float(i) / float(den) : 1.0 - float(den - i) / float(den);
}

// 形 S の点 i(箱 box = (minX, minY, maxX, maxY)、maxZ で clampInto)。
vec3 pointOf(Line L, Shape S, int i, vec4 box, float maxZ) {
  vec3 p;
  if (i == 0) {
    p = vec3(L.a, 0.0);
  } else if (i == NP - 1) {
    p = vec3(L.a + L.d, 0.0);
  } else if (S.kind == 1) {
    Frame F = frameOf(L);
    int src = L.rev ? NP - 1 - i : i;
    float t = sampleT(src);
    float t2 = t * t;
    float s = 3.0 * t2 - 2.0 * t2 * t;
    float w = 3.0 * t * (1.0 - t);
    float h = 16.0 * t2 * (1.0 - t) * (1.0 - t);
    p = vec3(F.a + F.d * s, 0.0) + S.r * (w * S.v.u + S.v.c * h * S.v.g);
  } else {
    float t = sampleT(i);
    float t2 = t * t;
    float s = 3.0 * t2 - 2.0 * t2 * t;
    float w = 3.0 * t * (1.0 - t);
    p = vec3(L.a + L.d * s, S.r * w);
    if (S.sn != 0.0) {
      Frame F = frameOf(L);
      float z = p.z;
      p.xy += z * S.sn * F.n;
      p.z = z * S.cs;
    }
  }
  return vec3(clamp(p.x, box.x, box.z), clamp(p.y, box.y, box.w), clamp(p.z, 0.0, maxZ));
}

// wire.ts の wireBoundOf(形を収める箱。視点は CENTER_VIEW: 影の寄り 0・幅 0)。maxZ を返す。
float wireBound(Line L, out vec4 box) {
  float eMax = uRatio == 1 ? STRETCH_MAX_F : max(STRETCH_MAX_F, lineStretch(L, STRETCH_MAX_F));
  float e = finiteStretch(eMax > STRETCH_MAX_F ? eMax : STRETCH_MAX_F);
  Frame F = frameOf(L);
  float target = L.L0 * (1.0 + e);
  float rigid = rigidRadius(L, e);
  float thetaMax = min(1.0, e) * TWIST_MAX_F;
  float cMax = min(1.0, e) * uSmax * min(1.0, target / uLref);
  float thetaStep = thetaMax == 0.0 ? 0.0 : 2.0 * thetaMax / ${eo(30)};
  float betaStep = 1.5707963267948966 / ${eo(6)};
  float ghx = cos(uAlpha);
  float ghy = sin(uAlpha);
  // 段 ti(0 〜 T/2。後ろの段は鏡)の寄り d = radius·(w·u + c·h·g) の x・y の最小・最大。
  const int HALF = 16;
  vec4 range[HALF + 1];
  for (int ti = 0; ti <= HALF; ti += 1) range[ti] = vec4(3.0e38, 3.0e38, -3.0e38, -3.0e38);
  int perTheta = cMax == 0.0 ? 1 : 2 + 2 * 6;
  for (int ai = 0; ai <= 30; ai += 1) {
    float theta = thetaMax == 0.0 ? 0.0 : -thetaMax + float(ai) * thetaStep;
    float sn = sin(theta);
    float cs = cos(theta);
    for (int si = 0; si < 14; si += 1) {
      if (si >= perTheta) break;
      Deflection v;
      float radius;
      if (si == 0) {
        v = deflectionOf(F, theta, sn, cs, 0.0, ghx, ghy, 1.0, 0.0, 1.0);
        radius = rigid;
      } else {
        int bi = si == 1 ? 0 : (si - 2) / 2 + 1;
        float side = si == 1 ? 1.0 : ((si - 2) & 1) == 0 ? -1.0 : 1.0;
        float cb = bi == 0 ? 1.0 : cos(float(bi) * betaStep);
        float sb = bi == 0 ? 0.0 : sin(float(bi) * betaStep);
        v = deflectionOf(F, theta, sn, cs, cMax, ghx, ghy, cb, sb, side);
        // wire.ts の upperRadius(剛い半径からの Newton の 1 歩)。
        float len = 0.0;
        float der = 0.0;
        for (int k = 0; k < 16; k += 1) {
          float t = nodeT(k);
          float w = nodeW(k);
          float sp = 6.0 * t * (1.0 - t);
          float wp = 3.0 * (1.0 - 2.0 * t);
          float hp = 32.0 * t * (1.0 - t) * (1.0 - 2.0 * t);
          vec3 q = v.u * wp + v.c * v.g * hp;
          vec2 vv = F.d * sp;
          float aa = dot(vv, vv);
          float bb = dot(vv, q.xy);
          float cc = dot(q, q);
          float speed = sqrt(aa + 2.0 * rigid * bb + rigid * rigid * cc);
          len += w * speed;
          der += w * (bb + rigid * cc) / speed;
        }
        float next = rigid - (len - target) / der;
        radius = !finiteF(next) || next < 0.0 || next >= rigid ? rigid : min(rigid, next + 1e-10 * max(1.0, rigid));
      }
      for (int ti = 0; ti <= HALF; ti += 1) {
        float t = float(ti) / ${eo(32)};
        float w = 3.0 * t * (1.0 - t);
        float h = 16.0 * t * t * (1.0 - t) * (1.0 - t);
        float ch = v.c * h;
        vec2 dd = radius * (w * v.u.xy + ch * v.g.xy);
        range[ti] = vec4(min(range[ti].xy, dd), max(range[ti].zw, dd));
      }
    }
  }
  vec4 own = vec4(3.0e38, 3.0e38, -3.0e38, -3.0e38);
  vec4 outer = vec4(3.0e38, 3.0e38, -3.0e38, -3.0e38);
  float sinMax = sin(thetaMax);
  for (int ti = 0; ti <= 32; ti += 1) {
    float t = float(ti) / ${eo(32)};
    float t2 = t * t;
    float s = 3.0 * t2 - 2.0 * t2 * t;
    float w = 3.0 * t * (1.0 - t);
    float h = 16.0 * t2 * (1.0 - t) * (1.0 - t);
    vec2 b = F.a + F.d * s;
    float outerRadius = rigid * (w + cMax * h);
    outer = vec4(min(outer.xy, b - outerRadius), max(outer.zw, b + outerRadius));
    vec4 rg = range[ti <= HALF ? ti : 32 - ti];
    vec4 box = vec4(min(b, b + rg.xy), max(b, b + rg.zw));
    vec2 rw = rigid * w * sinMax * abs(F.n);
    box = vec4(min(box.xy, b - rw), max(box.zw, b + rw));
    own = vec4(min(own.xy, box.xy), max(own.zw, box.zw));
  }
  float pad = cMax == 0.0 ? 0.0 : ${eo(I)} * max(1.0, target);
  own = vec4(max(outer.xy, own.xy - pad), min(outer.zw, own.zw + pad));
  vec2 bEnd = L.a + L.d;
  own = vec4(min(own.xy, min(L.a, bEnd)), max(own.zw, max(L.a, bEnd)));
  box = own;
  return rigid * 0.75 + 1e-12 * max(1.0, target);
}
`,no=.1,ro=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function io(e,t){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
ivec2 texAt(int i) {
  return ivec2(i & ${e}, i >> ${t});
}
uniform int uCount;
int texelIndex() {
  return (int(gl_FragCoord.y) << ${t}) + int(gl_FragCoord.x);
}
`}var ao=e=>`${e}
${to}
layout(location = 0) out vec4 outBox;
layout(location = 1) out vec4 outZ;
void main() {
  int line = texelIndex();
  if (line >= uCount) {
    outBox = vec4(0.0);
    outZ = vec4(0.0);
    return;
  }
  vec4 box;
  float maxZ = wireBound(lineOf(line), box);
  outBox = box;
  outZ = vec4(maxZ, 0.0, 0.0, 0.0);
}`,oo=`
uniform highp sampler2D uBoxes;
uniform highp sampler2D uBoxZ;
vec4 boxOf(int line) {
  return texelFetch(uBoxes, texAt(line), 0);
}
float maxZOf(int line) {
  return texelFetch(uBoxZ, texAt(line), 0).x;
}
`,so=`
#define KMAX 32
float knotMid(float a, float b) {
  return a <= 0.0 ? b / 4.0 : (a + b) / 2.0;
}
`,co=e=>`${e}
${so}
uniform float uGrid[16];
uniform int uK;
uniform int uSplit;
out vec4 outValue;
void main() {
  int j = texelIndex();
  if (j >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int k = j - (j / KMAX) * KMAX;
  float e = k < uK ? uGrid[k] : uGrid[uK - 1];
  outValue = vec4(e, k < uK - 1 ? 1.0 : 0.0, float(uK), uSplit == 0 ? 1.0 : 0.0);
}`,lo=e=>`${e}
${to}
${oo}
${so}
uniform highp sampler2D uKv;
out vec4 outValue;

// src/main.ts の stretchLayersSteps の midError(補間の中点と形の源の中点の、中心線の点の xyz の差の最大)。
float midError(Line L, vec4 box, float maxZ, float ea, float eb, float em) {
  Shape A = shapeOf(L, ea);
  Shape B = shapeOf(L, eb);
  Shape M = shapeOf(L, em);
  float worst = 0.0;
  for (int i = 0; i < NP; i += 1) {
    vec3 d = abs((pointOf(L, A, i, box, maxZ) + pointOf(L, B, i, box, maxZ)) * 0.5 - pointOf(L, M, i, box, maxZ));
    for (int c = 0; c < 3; c += 1) {
      float x = d[c];
      if (!(x <= worst)) worst = finiteF(x) ? x : 3.0e38;
    }
  }
  return worst;
}

void main() {
  int j = texelIndex();
  if (j >= uCount) {
    outValue = vec4(-1.0);
    return;
  }
  int line = j / KMAX;
  int i = j - line * KMAX;
  vec4 s = texelFetch(uKv, texAt(j), 0);
  int cnt = int(s.z + 0.5);
  if (s.w > 0.5 || i >= cnt - 1 || s.y < 0.5) {
    outValue = vec4(-1.0);
    return;
  }
  float a = s.x;
  float b = texelFetch(uKv, texAt(j + 1), 0).x;
  outValue = vec4(midError(lineOf(line), boxOf(line), maxZOf(line), a, b, knotMid(a, b)), 0.0, 0.0, 0.0);
}`,uo=e=>`${e}
${so}
uniform highp sampler2D uKv;
uniform highp sampler2D uErr;
out vec4 outValue;
void main() {
  int j = texelIndex();
  if (j >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int line = j / KMAX;
  int k = j - line * KMAX;
  int base = line * KMAX;
  vec4 mine = texelFetch(uKv, texAt(j), 0);
  if (mine.w > 0.5) {
    outValue = mine;
    return;
  }
  int cnt = int(mine.z + 0.5);
  float ke[KMAX];
  float er[KMAX];
  int candidates = 0;
  for (int i = 0; i < KMAX; i += 1) {
    ke[i] = texelFetch(uKv, texAt(base + i), 0).x;
    er[i] = i < KMAX - 1 ? texelFetch(uErr, texAt(base + i), 0).x : -1.0;
    if (er[i] > ${no.toFixed(1)}) candidates += 1;
  }
  if (candidates == 0) {
    outValue = vec4(mine.xyz, 1.0);
    return;
  }
  int m = min(candidates, KMAX - cnt);
  float value = ke[cnt - 1];
  bool pend = false;
  int before = 0;
  for (int t = 0; t < KMAX; t += 1) {
    if (t >= cnt) break;
    bool chosen = false;
    if (er[t] > ${no.toFixed(1)} && m == candidates) {
      chosen = true;
    } else if (er[t] > ${no.toFixed(1)}) {
      int rank = 0;
      for (int i = 0; i < KMAX; i += 1) {
        if (er[i] > ${no.toFixed(1)} && (er[i] > er[t] || (er[i] == er[t] && i < t))) rank += 1;
      }
      chosen = rank < m;
    }
    int at = t + before;
    if (at == k) {
      value = ke[t];
      pend = chosen;
    }
    if (chosen) {
      if (at + 1 == k) {
        value = knotMid(ke[t], ke[t + 1]);
        pend = true;
      }
      before += 1;
    }
  }
  outValue = vec4(value, pend ? 1.0 : 0.0, float(cnt + m), 0.0);
}`,fo=e=>`${e}
${so}
uniform highp sampler2D uKv;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
layout(location = 3) out vec4 o3;
layout(location = 4) out vec4 o4;
layout(location = 5) out vec4 o5;
layout(location = 6) out vec4 o6;
layout(location = 7) out vec4 o7;
float knotAt(int base, int cnt, int k) {
  return texelFetch(uKv, texAt(base + min(k, cnt - 1)), 0).x;
}
vec4 four(int base, int cnt, int k) {
  return vec4(knotAt(base, cnt, k), knotAt(base, cnt, k + 1), knotAt(base, cnt, k + 2), knotAt(base, cnt, k + 3));
}
void main() {
  int line = texelIndex();
  if (line >= uCount) {
    o0 = vec4(0.0); o1 = vec4(0.0); o2 = vec4(0.0); o3 = vec4(0.0);
    o4 = vec4(0.0); o5 = vec4(0.0); o6 = vec4(0.0); o7 = vec4(0.0);
    return;
  }
  int base = line * KMAX;
  int cnt = int(texelFetch(uKv, texAt(base), 0).z + 0.5);
  o0 = four(base, cnt, 0);
  o1 = four(base, cnt, 4);
  o2 = four(base, cnt, 8);
  o3 = four(base, cnt, 12);
  o4 = four(base, cnt, 16);
  o5 = four(base, cnt, 20);
  o6 = four(base, cnt, 24);
  o7 = four(base, cnt, 28);
}`,po=e=>`${e}
${to}
uniform float uE;
uniform int uKnot;
uniform highp sampler2D uKnots;
layout(location = 0) out vec4 s0;
layout(location = 1) out vec4 s1;
layout(location = 2) out vec4 s2;
void main() {
  int line = texelIndex();
  if (line >= uCount) {
    s0 = vec4(0.0); s1 = vec4(0.0); s2 = vec4(0.0);
    return;
  }
  float e = uE;
  if (uKnot >= 0) {
    vec4 k4 = texelFetch(uKnots, texAt(line), 0);
    e = k4[uKnot & 3];
  }
  Shape S = shapeOf(lineOf(line), e);
  s0 = vec4(float(S.kind), S.r, S.v.c, S.sn);
  s1 = vec4(S.v.u, S.cs);
  s2 = vec4(S.v.g, e);
}`,mo=e=>`${e}
${to}
${oo}
uniform highp sampler2D uSol0;
uniform highp sampler2D uSol1;
uniform highp sampler2D uSol2;
out vec4 outValue;
void main() {
  int p = texelIndex();
  if (p >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int line = p / NP;
  int i = p - line * NP;
  vec4 a = texelFetch(uSol0, texAt(line), 0);
  vec4 b = texelFetch(uSol1, texAt(line), 0);
  vec4 c = texelFetch(uSol2, texAt(line), 0);
  Shape S = Shape(int(a.x + 0.5), a.y, Deflection(b.xyz, c.xyz, a.z), a.w, b.w);
  outValue = vec4(pointOf(lineOf(line), S, i, boxOf(line), maxZOf(line)), 0.0);
}`,ho=e=>`${e}
${to}
${oo}
uniform highp sampler2D uProbe;
out vec4 outValue;
void main() {
  int p = texelIndex();
  if (p >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int row = p / NP;
  int i = p - row * NP;
  vec4 q = texelFetch(uProbe, texAt(row), 0);
  int line = int(q.x + 0.5);
  Line L = lineOf(line);
  outValue = vec4(pointOf(L, shapeOf(L, q.y), i, boxOf(line), maxZOf(line)), 0.0);
}`,go=e=>`${e}
#define NP 33
uniform highp sampler2D uCenter;
out vec4 outValue;
vec3 centerAt(int p) {
  return texelFetch(uCenter, texAt(p), 0).xyz;
}
// 区間 j(点 j → j + 1)の向き(長さ 0 の区間は前の長さのある区間、無ければ後ろの最初、全部 0 なら x)。
vec3 rawDir(int first, int j, out bool ok) {
  vec3 d = centerAt(first + j + 1) - centerAt(first + j);
  float l = length(d);
  ok = l > 1e-12;
  return ok ? d / l : vec3(0.0);
}
vec3 dirOf(int first, int j) {
  bool ok;
  vec3 d = rawDir(first, j, ok);
  if (ok) return d;
  for (int k = NP - 2; k >= 0; k -= 1) {
    if (k < j) {
      vec3 e = rawDir(first, k, ok);
      if (ok) return e;
    }
  }
  for (int k = 0; k < NP - 1; k += 1) {
    vec3 e = rawDir(first, k, ok);
    if (ok) return e;
  }
  return vec3(1.0, 0.0, 0.0);
}
vec3 tangentOf(int first, int i) {
  if (i == 0) return dirOf(first, 0);
  if (i == NP - 1) return dirOf(first, NP - 2);
  vec3 a = dirOf(first, i - 1);
  vec3 b = dirOf(first, i);
  vec3 t = a + b;
  float l = length(t);
  return l > 1e-9 ? t / l : b;
}
vec3 headU(vec3 t) {
  vec3 a = abs(t);
  int k = 0;
  if (a.y < a.x) k = 1;
  if (a.z < (k == 0 ? a.x : a.y)) k = 2;
  float d = k == 0 ? t.x : k == 1 ? t.y : t.z;
  vec3 v = vec3(k == 0 ? 1.0 : 0.0, k == 1 ? 1.0 : 0.0, k == 2 ? 1.0 : 0.0) - d * t;
  return v / length(v);
}
float sinkOf(float oz) {
  if (!(oz < 0.0)) return ${2 .toFixed(1)};
  return min(${2 .toFixed(1)}, sqrt(max(0.0, 1.0 - oz * oz)) / -oz);
}
void main() {
  int t = texelIndex();
  if (t >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int p = t / 3;
  int s = t - p * 3;
  int line = p / NP;
  int i = p - line * NP;
  int first = line * NP;
  if (s == 0) {
    float arc = 0.0;
    for (int j = 0; j < NP - 1; j += 1) {
      if (j < i) arc += length(centerAt(first + j + 1) - centerAt(first + j));
    }
    outValue = vec4(centerAt(p), arc);
  } else if (s == 1) {
    outValue = vec4(tangentOf(first, i), float(2 * line));
  } else {
    vec3 u = headU(tangentOf(first, 0));
    for (int j = 1; j < NP; j += 1) {
      if (j > i) break;
      vec3 tj = tangentOf(first, j);
      vec3 x = u - dot(u, tj) * tj;
      float l = length(x);
      u = l > 1e-6 ? x / l : headU(tj);
    }
    vec3 ti = tangentOf(first, i);
    float mark = 0.0;
    if (i == 0) mark = -(1.0 + sinkOf(-ti.z));
    else if (i == NP - 1) mark = 1.0 + sinkOf(ti.z);
    outValue = vec4(u, mark);
  }
}`,_o=(e,t)=>`${e}
#define NP 33
uniform highp sampler2D uPacked;
uniform float uTuck;
out vec4 outValue;
vec4 packedAt(int t) {
  return texelFetch(uPacked, texAt(t), 0);
}
void main() {
  int t = texelIndex();
  if (t >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int line = t / ${t};
  int k = t - line * ${t};
  int first = line * NP;
  int last = first + NP - 1;
  if (k < 2) {
    outValue = vec4(0.0);
  } else if (k == 2) {
    outValue = vec4(packedAt(last * 3).w, float(first), float(last), uTuck > 0.0 ? 1.0 : 0.0);
  } else {
    int e = k == 3 ? first : last;
    int nb = k == 3 ? first + 1 : last - 1;
    vec2 ex = packedAt(e * 3).xy;
    vec2 o = ex - packedAt(nb * 3).xy;
    float l = length(o);
    outValue = uTuck > 0.0 && l > 0.0 ? vec4(ex, o / l) : vec4(0.0);
  }
}`,vo=e=>`${e}
#define NP 33
uniform highp sampler2D uCenter;
uniform vec2 uLightDir;
uniform float uTanElevation;
out vec4 outValue;
vec2 shadowAt(int p) {
  vec3 c = texelFetch(uCenter, texAt(p), 0).xyz;
  return c.z == 0.0 ? c.xy : c.xy - uLightDir * (c.z / uTanElevation);
}
void main() {
  int p = texelIndex();
  if (p >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int line = p / NP;
  int first = line * NP;
  int end = first + NP;
  int p0 = p > first ? p - 1 : p;
  int p1 = p + 1 < end ? p + 1 : p;
  vec2 d = shadowAt(p1) - shadowAt(p0);
  float l = length(d);
  outValue = vec4(shadowAt(p), l > 0.0 ? vec2(-d.y, d.x) / l : vec2(0.0));
}`,yo=(e,t)=>`${e}
uniform highp sampler2D uCenter;
uniform int uRow0;
uniform int uPoints;
out vec4 outValue;
float zAt(int p) {
  return p < uPoints ? texelFetch(uCenter, texAt(p), 0).z : 0.0;
}
void main() {
  int j = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  if (j < 0 || j >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  outValue = vec4(zAt(4 * j), zAt(4 * j + 1), zAt(4 * j + 2), zAt(4 * j + 3));
}`,bo=(e,t)=>`${e}
#define NP 33
uniform highp sampler2D uCenter;
uniform int uRow0;
out vec4 outValue;
void main() {
  int line = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  if (line < 0 || line >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  float top = 0.0;
  for (int i = 0; i < NP; i += 1) {
    float z = texelFetch(uCenter, texAt(line * NP + i), 0).z;
    if (z > top) top = z;
  }
  outValue = vec4(top, 0.0, 0.0, 0.0);
}`,xo=e=>`${e}
uniform highp sampler2D uSrc;
uniform int uSrcCount;
uniform int uMax;
uniform int uOutBase;
out vec4 outValue;
void main() {
  int j = texelIndex() - uOutBase;
  if (j < 0 || j >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  vec3 acc = uMax == 1 ? vec3(-3.0e38) : vec3(3.0e38);
  for (int k = 0; k < 16; k += 1) {
    int i = j * 16 + k;
    if (i >= uSrcCount) break;
    vec4 v = texelFetch(uSrc, texAt(i), 0);
    for (int c = 0; c < 3; c += 1) {
      float x = v[c];
      if (isnan(x) || isinf(x)) continue;
      acc[c] = uMax == 1 ? max(acc[c], x) : min(acc[c], x);
    }
  }
  outValue = vec4(acc, 0.0);
}`,So=e=>`${e}
#define NP 33
uniform highp sampler2D uCenter;
uniform vec3 uViewRow;
out vec4 outValue;
void main() {
  int line = texelIndex();
  if (line >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  float sum = 0.0;
  for (int i = 0; i < NP; i += 1) sum += dot(uViewRow, texelFetch(uCenter, texAt(line * NP + i), 0).xyz);
  outValue = vec4(sum / float(NP), 0.0, 0.0, 0.0);
}`,Co=e=>`${e}
uniform highp sampler2D uPerm;
uniform highp sampler2D uKeys;
uniform highp sampler2D uIn;
uniform int uLines;
uniform int uInit;
uniform int uStage;
uniform int uStep;
out vec4 outValue;
float keyOf(int line, int k) {
  if (k == 0) return texelFetch(uKeys, texAt(line), 0).x;
  vec4 t0 = texelFetch(uIn, texAt(2 * line), 0);
  // 頭の点 (a, 0)・尾の点 (a + d, 0)・点の数(どの線も同じ)。
  if (k == 1) return t0.x;
  if (k == 2) return t0.y;
  if (k == 3) return 0.0;
  if (k == 4) return t0.x + t0.z;
  if (k == 5) return t0.y + t0.w;
  return 0.0;
}
bool lessThanLine(int a, int b) {
  if (a >= uLines || b >= uLines) {
    if (a >= uLines && b >= uLines) return a < b;
    return a < uLines;
  }
  for (int k = 0; k < 7; k += 1) {
    float d = keyOf(a, k) - keyOf(b, k);
    if (d != 0.0) return d < 0.0;
  }
  // 鍵がどれも同じなら線の番号の順(CPU の安定な sort と同じ)。
  return a < b;
}
void main() {
  int i = texelIndex();
  if (i >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  if (uInit == 1) {
    outValue = vec4(float(i), 0.0, 0.0, 0.0);
    return;
  }
  int l = i ^ uStep;
  int self = int(texelFetch(uPerm, texAt(i), 0).x + 0.5);
  int other = int(texelFetch(uPerm, texAt(l), 0).x + 0.5);
  int low = i < l ? self : other;
  int high = i < l ? other : self;
  bool ascending = (i & uStage) == 0;
  bool swap = ascending ? lessThanLine(high, low) : lessThanLine(low, high);
  int mine = swap ? (i < l ? high : low) : (i < l ? low : high);
  outValue = vec4(float(mine), 0.0, 0.0, 0.0);
}`,wo=(e,t)=>`${e}
uniform highp sampler2D uPerm;
uniform int uRow0;
out vec4 outValue;
void main() {
  int i = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  outValue = i >= 0 && i < uCount ? texelFetch(uPerm, texAt(i), 0) : vec4(0.0);
}`,To=(e,t)=>`${e}
uniform highp sampler2D uKnot0;
uniform highp sampler2D uKnot1;
uniform highp sampler2D uKnot2;
uniform highp sampler2D uKnot3;
uniform highp sampler2D uKnot4;
uniform highp sampler2D uKnot5;
uniform highp sampler2D uKnot6;
uniform highp sampler2D uKnot7;
uniform int uRow0;
uniform int uLayers;
out vec4 outValue;
vec4 knotTexel(int g, int line) {
  ivec2 c = texAt(line);
  if (g == 0) return texelFetch(uKnot0, c, 0);
  if (g == 1) return texelFetch(uKnot1, c, 0);
  if (g == 2) return texelFetch(uKnot2, c, 0);
  if (g == 3) return texelFetch(uKnot3, c, 0);
  if (g == 4) return texelFetch(uKnot4, c, 0);
  if (g == 5) return texelFetch(uKnot5, c, 0);
  if (g == 6) return texelFetch(uKnot6, c, 0);
  return texelFetch(uKnot7, c, 0);
}
void main() {
  int j = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  if (j < 0 || j >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int line = j / uLayers;
  int k = j - line * uLayers;
  outValue = vec4(knotTexel(k >> 2, line)[k & 3], 0.0, 0.0, 0.0);
}`,Eo=e=>`${e}
uniform highp sampler2D uSrc;
out vec4 outValue;
void main() {
  int i = texelIndex();
  outValue = i < uCount ? texelFetch(uSrc, texAt(i), 0) : vec4(0.0);
}`,Do=37297;function Oo(e,t){let n=e.createProgram();if(!n)return null;let r=[];for(let[i,a]of[[e.VERTEX_SHADER,ro],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(i);if(!t)break;e.shaderSource(t,a),e.compileShader(t),r.push(t),e.attachShader(n,t)}if(r.length!==2){for(let t of r)e.deleteShader(t);return e.deleteProgram(n),null}return e.linkProgram(n),{program:n,shaders:r}}function ko(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;if(!i){let t=e.getShaderInfoLog(r[1])??e.getProgramInfoLog(n);console.error(`stretchGpu: shader の compile に失敗`,t)}for(let t of r)e.deleteShader(t);if(!i)return e.deleteProgram(n),null;let a=new Map;return{program:n,loc:t=>(a.has(t)||a.set(t,e.getUniformLocation(n,t)),a.get(t)??null)}}function Ao(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`)||e.getParameter(e.MAX_DRAW_BUFFERS)<8||e.getParameter(e.MAX_COLOR_ATTACHMENTS)<8)return null;let r=Math.log2(t);if(!Number.isInteger(r))return null;let i=io(t-1,r),a={bound:ao(i),knotInit:co(i),knotErr:lo(i),knotSplit:uo(i),knotFinal:fo(i),solve:po(i),shape:mo(i),probe:ho(i),pack:go(i),baseLines:_o(i,n),shadow:vo(i),zpack:yo(i,r),tops:bo(i,r),reduce:xo(i),keys:So(i),sort:Co(i),copy:wo(i,r),knotWrite:To(i,r),copyInput:Eo(i)},o=e.getExtension(`KHR_parallel_shader_compile`)!==null,s=new Map;for(let t of Object.keys(a))s.set(t,Oo(e,a[t]));let c=new Map,l=t=>{let n=s.get(t);s.delete(t),c.set(t,n?ko(e,n):null)},u=()=>{for(let[t,n]of[...s])n&&o&&e.getProgramParameter(n.program,Do)!==!0||l(t);return s.size===0},d=e=>{s.has(e)&&l(e);let t=c.get(e);if(!t)throw Error(`stretchGpu: program ${e} を作れない`);return t},f=e.createFramebuffer(),p=e.createVertexArray();if(!f||!p)return null;let m=[...oi.edgeStats,...oi.hairPrecompute],h=m.map(t=>si(e,t)),g=e=>Math.max(1,Math.ceil(e/t)),_=()=>{let t=e.createTexture();if(!t)throw Error(`stretchGpu: texture を作れない`);return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},v=(n,r)=>{if(n&&n.rows>=r)return n;let i=n?.texture??_();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,t,r,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),{texture:i,rows:r}},y,b,x=0,S={},C=0,w,T=null,E,D=(t,n)=>{n.forEach(([n,r],i)=>{e.activeTexture(h[i]),e.bindTexture(e.TEXTURE_2D,r),e.uniform1i(t.loc(n),m[i])}),e.activeTexture(e.TEXTURE0)},O=t=>{for(let n=0;n<t;n+=1)e.activeTexture(h[n]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},k=(t,n)=>{e.uniform1f(t.loc(`uERef`),n.eRef),e.uniform1f(t.loc(`uTwist`),n.twist),e.uniform1f(t.loc(`uAlpha`),n.alpha),e.uniform1f(t.loc(`uBeta`),n.beta),e.uniform1f(t.loc(`uSmax`),n.smax),e.uniform1f(t.loc(`uLref`),n.lref),e.uniform1f(t.loc(`uUnit`),n.unit),e.uniform1i(t.loc(`uRatio`),+!!n.ratio)},A=(n,r,i=0,a)=>{e.bindFramebuffer(e.FRAMEBUFFER,f),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,t.texture,0,t.layer):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,t,0)}),e.drawBuffers(n.map((t,n)=>e.COLOR_ATTACHMENT0+n)),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let o=g(r);if(e.viewport(0,i,t,o),a){let n=Math.floor(a[0]/t),r=Math.ceil(a[1]/t);e.enable(e.SCISSOR_TEST),e.scissor(0,i+n,t,Math.max(1,r-n))}else e.disable(e.SCISSOR_TEST);e.bindVertexArray(p),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,null,0,0):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,null,0)}),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},j=e=>{let t=S[e];if(!t)throw Error(`stretchGpu: ${e} が無い`);return t.texture},M=(n,r,i)=>{let a=new Float32Array(t*i*4);return e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,r,t,i,e.RGBA,e.FLOAT,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),a},N=new Map,P=()=>{for(let{buffer:t}of N.values())e.deleteBuffer(t);N.clear()},F=(n,r,i,a)=>{let o=N.get(n);o&&e.deleteBuffer(o.buffer),N.delete(n);let s=e.createBuffer();if(!s)throw Error(`stretchGpu: buffer を作れない`);let c=t*a*4;e.bindBuffer(e.PIXEL_PACK_BUFFER,s),e.bufferData(e.PIXEL_PACK_BUFFER,c*4,e.STREAM_READ),e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,i,t,a,e.RGBA,e.FLOAT,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),N.set(n,{buffer:s,floats:c})},I=t=>{let n=N.get(t);if(!n)throw Error(`stretchGpu: ${t} の写しを投げていない`);if(T)throw Error(`stretchGpu: ${t} の写しの終わりを見ていない`);let r=new Float32Array(n.floats);return e.bindBuffer(e.PIXEL_PACK_BUFFER,n.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,r),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(n.buffer),N.delete(t),r},ee=(n,r,i)=>{let a=g(i*2);y=v(y,a),e.bindTexture(e.TEXTURE_2D,y.texture);let o=Math.floor(i*2/t),s=i*2-o*t;o>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,o,e.RGBA,e.FLOAT,r,0),s>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,o,s,1,e.RGBA,e.FLOAT,r,o*t*4),e.bindTexture(e.TEXTURE_2D,null),b=n,x=i},L=()=>g(C),R=()=>C*33,z=(t,r)=>{if(!y||x!==t)throw Error(`stretchGpu: 線ごとの入力が無い`);C=t,w=r;let i=L();S.in=v(S.in,g(t*2));for(let e of[`box`,`boxZ`,`sol0`,`sol1`,`sol2`,`keys`,`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`])S[e]=v(S[e],i);for(let e of[`kvA`,`kvB`,`kerr`])S[e]=v(S[e],g(t*32));S.center=v(S.center,g(R())),S.packed=v(S.packed,g(R()*3)),S.lines=v(S.lines,g(t*n));let a=d(`copyInput`);e.useProgram(a.program),e.uniform1i(a.loc(`uCount`),t*2),D(a,[[`uSrc`,y.texture]]),A([j(`in`)],t*2),O(1)},B=t=>{let n=d(t);return e.useProgram(n.program),w&&k(n,w),n},V=(t,n)=>{let r=B(`bound`);e.uniform1i(r.loc(`uCount`),C),D(r,[[`uIn`,j(`in`)]]),A([j(`box`),j(`boxZ`)],C,0,[t,n]),O(1)},H=(t,n,r,i)=>{let a=C*32,o=[n*32,r*32],s=d(`knotInit`);e.useProgram(s.program),e.uniform1i(s.loc(`uCount`),a),e.uniform1i(s.loc(`uSplit`),+!!i);let c=new Float32Array(16);c.set(Array.from(t).slice(0,16)),e.uniform1fv(s.loc(`uGrid`),c),e.uniform1i(s.loc(`uK`),Math.min(16,t.length));let l=`kvA`,u=`kvB`;if(A([j(l)],a,0,o),i)for(let t=0;t<32;t+=1){let t=B(`knotErr`);e.uniform1i(t.loc(`uCount`),a),D(t,[[`uIn`,j(`in`)],[`uBoxes`,j(`box`)],[`uBoxZ`,j(`boxZ`)],[`uKv`,j(l)]]),A([j(`kerr`)],a,0,o),O(4);let n=d(`knotSplit`);e.useProgram(n.program),e.uniform1i(n.loc(`uCount`),a),D(n,[[`uKv`,j(l)],[`uErr`,j(`kerr`)]]),A([j(u)],a,0,o),O(2),[l,u]=[u,l]}let f=d(`knotFinal`);e.useProgram(f.program),e.uniform1i(f.loc(`uCount`),C),D(f,[[`uKv`,j(l)]]),A([`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map(j),C,0,[n,r]),O(1)},te=(t,n)=>{let r=B(`solve`);e.uniform1i(r.loc(`uCount`),C),e.uniform1f(r.loc(`uE`),t),e.uniform1i(r.loc(`uKnot`),n),D(r,[[`uIn`,j(`in`)],[`uKnots`,j(`k${Math.max(0,n)>>2}`)]]),A([j(`sol0`),j(`sol1`),j(`sol2`)],C),O(2)},U=()=>{let t=B(`shape`);e.uniform1i(t.loc(`uCount`),R()),D(t,[[`uIn`,j(`in`)],[`uBoxes`,j(`box`)],[`uBoxZ`,j(`boxZ`)],[`uSol0`,j(`sol0`)],[`uSol1`,j(`sol1`)],[`uSol2`,j(`sol2`)]]),A([j(`center`)],R()),O(6)},W=n=>{let r=d(`reduce`);S.boxes=v(S.boxes,1);for(let i of[0,1]){let a=j(`center`),o=R(),s=0;for(;;){let c=Math.ceil(o/16);if(e.useProgram(r.program),e.uniform1i(r.loc(`uSrcCount`),o),e.uniform1i(r.loc(`uMax`),i),D(r,[[`uSrc`,a]]),c>1){let t=`red${i}${s}`;S[t]=v(S[t],g(c)),e.uniform1i(r.loc(`uCount`),c),e.uniform1i(r.loc(`uOutBase`),0),A([j(t)],c),O(1),a=j(t),o=c,s=1-s;continue}let l=2*n+i;e.uniform1i(r.loc(`uCount`),1),e.uniform1i(r.loc(`uOutBase`),l),e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j(`boxes`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.colorMask(!0,!0,!0,!0),e.viewport(0,0,t,1),e.enable(e.SCISSOR_TEST),e.scissor(l,0,1,1),e.bindVertexArray(p),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),O(1);break}}},ne=()=>{let e=1;for(;e<C;)e*=2;return e},G=()=>g(C),re=(n,r,i)=>{let a=d(`keys`);e.useProgram(a.program),e.uniform1i(a.loc(`uCount`),C),e.uniform3f(a.loc(`uViewRow`),i[2],i[6],i[10]),D(a,[[`uCenter`,j(`center`)]]),A([j(`keys`)],C),O(1);let o=ne();S.permA=v(S.permA,g(o)),S.permB=v(S.permB,g(o));let s=d(`sort`);e.useProgram(s.program),e.uniform1i(s.loc(`uCount`),o),e.uniform1i(s.loc(`uLines`),C),e.uniform1i(s.loc(`uInit`),1),A([j(`permA`)],o),e.uniform1i(s.loc(`uInit`),0);let c=`permA`,l=`permB`;for(let t=2;t<=o;t*=2)for(let n=t/2;n>=1;n/=2)e.useProgram(s.program),e.uniform1i(s.loc(`uStage`),t),e.uniform1i(s.loc(`uStep`),n),D(s,[[`uPerm`,j(c)],[`uKeys`,j(`keys`)],[`uIn`,j(`in`)]]),A([j(l)],o),O(3),[c,l]=[l,c];let u=G();S.orders=v(S.orders,u*r);let m=d(`copy`);e.useProgram(m.program),e.uniform1i(m.loc(`uCount`),C),e.uniform1i(m.loc(`uRow0`),n*u),D(m,[[`uPerm`,j(c)]]),e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j(`orders`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.viewport(0,n*u,t,u),e.bindVertexArray(p),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),O(1)},K=()=>g(Math.ceil(R()/4));return{setInputs:ee,inputsOwner:()=>b,programsReady:u,begin:z,bound:V,knots:H,solve:te,shape:U,reduceBox:W,sort:re,pack:(t,r,i,a,o)=>{let s=d(`pack`);e.useProgram(s.program),e.uniform1i(s.loc(`uCount`),R()*3),D(s,[[`uCenter`,j(`center`)]]),A([j(`packed`)],R()*3),O(1);let c=d(`baseLines`);e.useProgram(c.program),e.uniform1i(c.loc(`uCount`),C*n),e.uniform1f(c.loc(`uTuck`),t),D(c,[[`uPacked`,j(`packed`)]]),A([j(`lines`)],C*n),O(1);let l=d(`shadow`);e.useProgram(l.program),e.uniform1i(l.loc(`uCount`),R()),e.uniform2f(l.loc(`uLightDir`),r.x,r.y),e.uniform1f(l.loc(`uTanElevation`),r.tanElevation),D(l,[[`uCenter`,j(`center`)]]),A([{texture:i.texture,layer:i.layer}],R()),O(1);let u=K(),f=L();S.z=v(S.z,u*o),S.tops=v(S.tops,f*o);let p=d(`zpack`);e.useProgram(p.program),e.uniform1i(p.loc(`uCount`),Math.ceil(R()/4)),e.uniform1i(p.loc(`uPoints`),R()),e.uniform1i(p.loc(`uRow0`),a*u),D(p,[[`uCenter`,j(`center`)]]),A([j(`z`)],Math.ceil(R()/4),a*u),O(1);let m=d(`tops`);e.useProgram(m.program),e.uniform1i(m.loc(`uCount`),C),e.uniform1i(m.loc(`uRow0`),a*f),D(m,[[`uCenter`,j(`center`)]]),A([j(`tops`)],C,a*f),O(1)},basePoints:()=>j(`packed`),baseLines:()=>j(`lines`),writeKnots:(t,n,r)=>{let i=d(`knotWrite`);e.useProgram(i.program);let a=C*r;e.uniform1i(i.loc(`uCount`),a),e.uniform1i(i.loc(`uRow0`),n),e.uniform1i(i.loc(`uLayers`),r),D(i,[`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map((e,t)=>[`uKnot${t}`,j(e)])),A([t],a,n),O(8)},fence:()=>{T&&e.deleteSync(T),T=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},fenceDone:()=>{if(!T)return!0;let t=e.getSyncParameter(T,e.SYNC_STATUS)===e.SIGNALED;return t&&(e.deleteSync(T),T=null),t},stageBoxes:()=>F(`boxes`,j(`boxes`),0,1),stageKnots:()=>{let e=L();for(let t=0;t<8;t+=1)F(`k${t}`,j(`k${t}`),0,e)},stageOrders:e=>F(`orders`,j(`orders`),0,G()*e),stageZ:e=>{F(`z`,j(`z`),0,K()*e),F(`tops`,j(`tops`),0,L()*e)},readBoxes:e=>{let t=I(`boxes`),n=new Float32Array(6*e);for(let r=0;r<e;r+=1)for(let e=0;e<3;e+=1)n[6*r+e]=t[2*r*4+e],n[6*r+3+e]=t[(2*r+1)*4+e];return n},readKnots:()=>{let e=new Float32Array(C*32);for(let t=0;t<8;t+=1){let n=I(`k${t}`);for(let r=0;r<C;r+=1)for(let i=0;i<4;i+=1)e[r*32+4*t+i]=n[r*4+i]}return e},readOrders:e=>{let n=G(),r=I(`orders`),i=[];for(let a=0;a<e;a+=1){let e=new Int32Array(C),o=a*n*t;for(let t=0;t<C;t+=1)e[t]=Math.round(r[(o+t)*4]);i.push(e)}return i},readZ:e=>{let n=K(),r=L(),i=R(),a=I(`z`),o=new Float32Array(i*e);for(let r=0;r<e;r+=1)o.set(a.subarray(r*n*t*4,r*n*t*4+i),r*i);let s=I(`tops`),c=new Float32Array(C*e);for(let n=0;n<e;n+=1){let e=n*r*t;for(let t=0;t<C;t+=1)c[n*C+t]=s[(e+t)*4]}return{z:o,tops:c}},takeOrders:()=>{let e=j(`orders`);return S.orders=void 0,e},orderRows:G,probe:(n,r,i,a)=>{if(!y||x!==a)throw Error(`stretchGpu: 線ごとの入力が無い`);let o={count:C,wire:w,in:S.in,box:S.box,boxZ:S.boxZ};C=a,w=i,S.in=v(S.probeIn,g(a*2)),S.box=v(S.probeBox,L()),S.boxZ=v(S.probeBoxZ,L());try{let i=d(`copyInput`);e.useProgram(i.program),e.uniform1i(i.loc(`uCount`),a*2),D(i,[[`uSrc`,y.texture]]),A([j(`in`)],a*2),O(1),V(0,a);let o=n.length;E=v(E,g(o));let s=new Float32Array(t*g(o)*4);n.forEach((e,t)=>{s[t*4]=e,s[t*4+1]=r[t]}),e.bindTexture(e.TEXTURE_2D,E.texture),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,g(o),e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null);let c=o*33;S.probeOut=v(S.probeOut,g(c));let l=B(`probe`);e.uniform1i(l.loc(`uCount`),c),D(l,[[`uIn`,j(`in`)],[`uBoxes`,j(`box`)],[`uBoxZ`,j(`boxZ`)],[`uProbe`,E.texture]]),A([j(`probeOut`)],c),O(4);let u=M(j(`probeOut`),0,g(c)),f=new Float32Array(c*3);for(let e=0;e<c;e+=1)for(let t=0;t<3;t+=1)f[e*3+t]=u[e*4+t];return f}finally{S.probeIn=S.in,S.probeBox=S.box,S.probeBoxZ=S.boxZ,S.in=o.in,S.box=o.box,S.boxZ=o.boxZ,C=o.count,w=o.wire}},end:()=>{for(let t of Object.keys(S)){if(t===`orders`)continue;let n=S[t];n&&e.deleteTexture(n.texture),S[t]=void 0}T&&=(e.deleteSync(T),null),P()}}}var jo=.7,Mo=.75,No=1.5,Po=.1,Fo=Math.SQRT1_2;function Io(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}var Lo=5,Ro=1e6,zo=4294967295,Bo=1024,{mask:Vo,shift:Ho}=fn(Bo),Uo=4,Wo=1.5,Go=e=>Number.isInteger(e)?`${e}.0`:String(e),Ko=`
bool needleGateOfLine(int line, int k, vec3 c, float reach, out vec4 plane) {
  plane = vec4(0.0);
  if (!(reach > 0.0)) return false;
  int lt = ${Lo} * line + 2;
  vec4 info = texelFetch(uLines, ivec2(lt & ${Vo}, lt >> ${Ho}), 0);
  if (!(info.w > 0.5) || !(info.x > 0.0)) return false;
  int pt = lt + 1 + k;
  plane = texelFetch(uLines, ivec2(pt & ${Vo}, pt >> ${Ho}), 0);
  if (!(dot(plane.zw, plane.zw) > 0.5)) return false;
  vec2 rel = c.xy - plane.xy;
  float h = -dot(rel, plane.zw);
  return h < reach && h > -2.0 * reach && abs(rel.x * plane.w - rel.y * plane.z) < 2.0 * reach;
}

// 点の実効の半径 r からの門の届き(管・帯・ガラスで同じ)。
float needleReach(float r) {
  return r * ${Go(1.0001)};
}

// 世界の点が面の外(端の外の向き)へ出た量(> 0 なら針の点の外)。
float beyondFace(vec4 plane, vec3 world) {
  return dot(world.xy - plane.xy, plane.zw);
}
`,qo=0,Jo=1,Yo=2,Xo=3,Zo=4,Qo=5,$o=7,es=`
vec4 fetchPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${Vo}, texel >> ${Ho}), 0);
}

vec4 clipOf(vec3 world) {
  return uViewProj * vec4(world, 1.0);
}

// 1 世界単位あたりの device px(その点で)。
float pixelsAt(vec3 at) {
  // clip の w だけを求める(行列の 4 行目)。
  float w = uViewProj[0][3] * at.x + uViewProj[1][3] * at.y + uViewProj[2][3] * at.z + uViewProj[3][3];
  return uPixelScale / max(w, 1e-6);
}

// 実効の半径(世界の単位): 画面の半径(device px)= max(r·px + 上乗せ, 下限)。
float effectiveRadius(vec3 at) {
  float px = pixelsAt(at);
  if (!(px > 0.0)) return uRadius;
  return max(uRadius * px + uWiden, uMinRadius) / px;
}

// P212: 点 q の線の番号(LINE_SLOT = 2 × 線の番号 + きつく曲がる印)。
int tuckLineOf(int q) {
  return int(fetchPoint(q * 3 + 1).w + 0.5) >> 1;
}

// P212(issue #413): 点 q の近い方の端からの中心線の弧長 d と、その端の向き(頭の側 +1・尾の側 −1)と、下ろしに使う線の弧長の全長 L。
// 点が 3 つ未満の線は L = 0(下ろさない): 点が 2 つの線は両端の点しか無く、点ごとに下ろすと糸が丸ごと r 沈む(真ん中の点が無い)。
// その線の端は、下ろさずに針の点の面への寄せ(tuckClampEnd)だけで針の点に揃える。CPU の markEdges・帯の tuckBandInto も同じ則。
vec3 tuckDistance(int q) {
  float arc = fetchPoint(q * 3).w;
  int lt = ${Lo} * tuckLineOf(q) + 2;
  vec4 lineEnds = texelFetch(uLines, ivec2(lt & ${Vo}, lt >> ${Ho}), 0);
  float total = lineEnds.z - lineEnds.y >= 1.5 ? lineEnds.x : 0.0;
  float back = total - arc;
  return arc <= back ? vec3(arc, 1.0, total) : vec3(back, -1.0, total);
}

// P212: 潜りの区間の長さ min(比·r, L / 2)(比・r・L のどれかが正でなければ 0)。src/render/mesh/frames.ts の tuckSpan と同じ式。
float tuckSpan(float r, float ratio, float total) {
  if (!(ratio > 0.0) || !(r > 0.0) || !(total > 0.0)) return 0.0;
  return min(ratio * r, 0.5 * total);
}

// P212: 潜りの量 r·(1 − s)^p(s = t²(3 − 2t)、t = d / span < 1、p = TUCK_POWER)。src/render/mesh/frames.ts の tuckDrop と同じ式。
float tuckDrop(float d, float r, float len) {
  if (!(len > 0.0) || !(r > 0.0) || !(d < len)) return 0.0;
  float t = max(d, 0.0) / len;
  return r * pow(1.0 - t * t * (3.0 - 2.0 * t), ${Go(4)});
}

// P212: 潜りの区間の接線の傾きの sin(|drop′| = r·p(1 − s)^(p−1)·6t(1 − t) / span)。frames.ts の tuckSine と同じ式。
float tuckSine(float d, float r, float len) {
  if (!(len > 0.0) || !(r > 0.0) || !(d < len)) return 0.0;
  float t = max(d, 0.0) / len;
  float slope = r * ${Go(4)} * pow(1.0 - t * t * (3.0 - 2.0 * t), ${Go(3)}) * 6.0 * t * (1.0 - t) / len;
  return slope / sqrt(1.0 + slope * slope);
}

// P212: 点 q の中心線を潜りの量だけ真下へ下ろし、接線を潜りの傾きだけ傾け(u は新しい接線に直交へ写す)。P265: 下ろす線の端の
// 印は沈めない(下の注記)。r は下ろす前の点の実効の半径(環と同じ r)。切(uTuck ≤ 0)・区間の外の点は何も変えない。
void tuckFrame(int q, float r, inout vec3 at, inout vec3 tq, inout vec3 uq, inout float mq) {
  if (!(uTuck > 0.0)) return;
  vec3 dq = tuckDistance(q);
  float span = tuckSpan(r, uTuck, dq.z);
  float drop = tuckDrop(dq.x, r, span);
  if (!(drop > 0.0)) {
    // 下ろさない線(点が 3 つ未満)の端は、沈めで針の点の外へ延ばさない(環は針の点の面へ寄せるので、延ばした分は面に潰れ、
    // 縁の帯・端の画面の位置だけが外に残る)。長さ 0 の線は今のまま。
    if (mq != 0.0) {
      int lt = ${Lo} * tuckLineOf(q) + 2;
      if (texelFetch(uLines, ivec2(lt & ${Vo}, lt >> ${Ho}), 0).x > 0.0) mq = mq < 0.0 ? -1.0 : 1.0;
    }
    return;
  }
  at.z -= drop;
  // 傾き θ(frames.ts の tuckSine・tuckTangent): 接線 = cosθ·T + 側·sinθ·ẑ。頭の側は内へ向かって上り、尾の側は下る。
  // 傾きは 6t(1 − t) に比例し、端と区間の境の両方で 0(最も急なのは区間の中ほど)。
  float sine = tuckSine(dq.x, r, span);
  vec3 bent = sqrt(max(0.0, 1.0 - sine * sine)) * tq + vec3(0.0, 0.0, dq.y * sine);
  float bentLength = length(bent);
  if (bentLength > 1e-12) tq = bent / bentLength;
  vec3 across = uq - dot(uq, tq) * tq;
  float acrossLength = length(across);
  if (acrossLength > 1e-6) uq = across / acrossLength;
  // P265(issue #509): 下ろす線の端は沈めで延ばさない。端(d = 0)では潜りの傾きが 0 で接線が水平なので、沈めは端の環を下げず、
  // 針の点の外へ水平に最大 2r 延ばすだけだった(環を面へ畳んでいた間は面に潰れて見えなかったが、畳まない環では布の上に糸の端の
  // 外へ伸びる細い線(ひげ)になった)。端の環は下ろし(r)で布へ入る。
  if (mq != 0.0) mq = mq < 0.0 ? -1.0 : 1.0;
}

// P104: 点 q の軸の点(端は外へ向く接線の向きに沈めた点。main の center と同じ式)。
// P212: 潜りの後の点・接線・印で沈める(r は下ろす前の点の実効の半径)。
vec3 axisAt(int q) {
  vec3 at = fetchPoint(q * 3).xyz;
  vec3 tq = fetchPoint(q * 3 + 1).xyz;
  vec4 uq4 = fetchPoint(q * 3 + 2);
  vec3 uq = uq4.xyz;
  float mq = uq4.w;
  float rq = effectiveRadius(at);
  tuckFrame(q, rq, at, tq, uq, mq);
  if (mq != 0.0) at += (mq < 0.0 ? -1.0 : 1.0) * (abs(mq) - 1.0) * rq * tq;
  return at;
}

// P104: 世界の点の、画面の画素の座標(gl_FragCoord.xy と同じ)。
vec2 screenOf(vec3 world) {
  vec4 clip = clipOf(world);
  return (clip.xy / max(clip.w, 1e-6) * 0.5 + 0.5) * uViewport;
}
`,ts=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

uniform sampler2D uPoints;
uniform sampler2D uShadowPoints;
uniform int uTexWidth;
uniform int uSides;
uniform int uMode;
// P104: proj × view を 1 つにした行列(頂点ごとの掛け算を減らす)。
uniform mat4 uViewProj;
// 1 世界単位あたりの device px × clip.w(正射影は w = 1、遠近は zoom·D·dpr / w)。
uniform float uPixelScale;
uniform float uRadius;
uniform float uWiden;
uniform float uMinRadius;
uniform vec3 uPlane;
uniform vec4 uEye;
// P87: 縁の帯・影の帯を、半径の外へ広げる幅(device px)。FS が被覆を面積で求める(見た目の太さは変えない)。
uniform float uFringe;
// P104: 描く面の大きさ(device px)。管の軸の点を画面の画素の座標(gl_FragCoord と同じ、左下が原点)へ写す。
uniform vec2 uViewport;
// P125: 半影 (tanβ, sinε, 光の水平の向き)。β 0 で tanβ = 0(半影なし = 今の影)。
uniform vec4 uPenumbra;
// P212(issue #413): 線の表(線ごとに 3 texel。3 つ目 = (線の中心線の 3 次元の弧長の全長, 頭の点の番号, 尾の点の番号, 0))と、端の潜りの比(r に対する。0 = 切)。
uniform sampler2D uLines;
uniform float uTuck;
// P235(issue #458): 影の帯を描く target (倍率 s, clip の寄せ kx, ky, 0) と片 (芯に切る 0/1, 細めの基 d, 重み g 0/1, 0)。
// 既定の 0 は全解像度・切らない(今の版と同じ)。src/render/mesh/hair.ts の毛の影の片と同じ規則。
uniform vec4 uShadowSplit;
uniform vec4 uShadowPiece;
// P289(issue #565): 再生の表(GPU で作った表)のコマの縁の帯・影は、index の strip を使わず三角形の列(drawArrays)で描く。
// uRemapP(線の点の数)> 0 のとき、頂点の番号を strip の三角形 (v_t, v_t+1, v_t+2) の並びと読み、線の位置 j の線を
// 並びの表(uOrderTex の行 uOrderRow0 から。texel j の r = 線の番号)で引く(strip と同じ三角形を同じ順に描く)。0 は今の strip。
uniform sampler2D uOrderTex;
uniform int uOrderRow0;
uniform int uRemapP;

out vec3 vNormal;
out vec3 vTangent;
out vec3 vWorld;
// P223(issue #434): 世界の高さ z を、三角形が覆う標本の内の点(centroid)で補間した値。画素の中心で補間する vWorld は、三角形が
// 画素の一部しか覆わないとき三角形の外へ外挿され、布の面より上の管の画素でも負になる(alpha-to-coverage は画素の全標本に効く)。
centroid out float vHeight;
out float vArc;
// P87: 画素の中心の、管の軸からの画面の上の符号付きの距離(device px)と、管の画面の半径(device px)。
out float vAcrossPx;
out float vRadiusPx;
// P125: 影の帯の、光源の像の箱の半幅 w(device px。0 で今の硬い影)。
out float vBlurPx;
// P104: 縁の帯の、管の半径(世界の単位)と、帯の区間の軸の両端(世界。前の点・その点。三角形の最後の頂点の値を使う)。
out float vRadiusWorld;
flat out vec3 vSegment0;
flat out vec3 vSegment1;
// P104: 帯の区間の両端の環の面の向き(点の接線)。区間の管は、この 2 つの面の間にある(管の三角形と同じ切り分け)。
flat out vec3 vSegmentTangent0;
flat out vec3 vSegmentTangent1;
// P104: 管・蓋の三角形の区間の 2 点の画面の画素の座標と、きつく曲がる印。三角形の最後の頂点(provoking)の値を使う。
flat out vec2 vAxis1;
flat out vec2 vAxis2;
// P106: 2 × 線の番号 + きつく曲がる印(点の texel 1 の w)。線の頭・尾の画面の位置は、FS が内の外の画素でだけ線の表から読む
// (頂点ごとに flat で出すと、細かい三角形の多い管で 1 frame の GPU の時間が増え、再生の頭でコマが落ちた)。
flat out int vLineCode;
flat out float vReach;
// P220(issue #429): 縁の帯の区間の、交点を線の内に限る面の印(1 頭の環の面・2 尾の環の面・4 頭の針の点の面・8 尾の針の点の面)と、
// 針の点の面(xy = 端の点、zw = 端の外へ向く単位の向き)。三角形の最後の頂点の値を使う。
flat out int vEndBits;
flat out vec4 vEndFace0;
flat out vec4 vEndFace1;
// P220: 縁の帯の区間の、軸の上の位置 τ(世界)の画面の勾配(世界 / device px)を区間の始点・終点で測った値と、端の面の距離 s_k の
// τ あたりの変化 c_k(∇s_k = c_k·∇τ。印の無い面は 0)。頭の側の面(印 1・4)は始点、尾の側の面(印 2・8)は終点の勾配を使う。
flat out vec2 vAxisGrad0;
flat out vec2 vAxisGrad1;
flat out vec4 vEndScale;
// P220: 管の区間 (p, p + 1) の両端の中心のどちらかが針の点の面の門の内か(1 / 0。潜りの区間。三角形の最後の頂点 = 区間の前の環の値)。
flat out int vTuckGate;

${es}
// P289: strip の頂点の番号(点 = v / 2、側 = v % 2)。uRemapP > 0 なら頂点の番号 id は三角形の列の番号。
int stripVertex(int id) {
  if (uRemapP <= 0) return id;
  int tri = id / 3;
  int c = id - tri * 3;
  int per = 2 * uRemapP - 2;
  int j = tri / per;
  int local = tri - j * per + c;
  int line = int(texelFetch(uOrderTex, ivec2(j & ${Vo}, (j >> ${Ho}) + uOrderRow0), 0).r + 0.5);
  return 2 * (line * uRemapP + (local >> 1)) + (local & 1);
}

// P125・P234: 影の帯の式(光源の像の半幅・半影の箱の半幅・帯の半幅と曲がりの内側の抑え)。src/render/shadowBand.ts の
// SHADOW_BAND_GLSL をそのまま埋める(毛の影の VS と 1 か所の式)。
${Yt}

// P212: 点 q の潜りの量(r は下ろす前の点の実効の半径、区間は tuckSpan)。切では 0。
float tuckDropAt(int q) {
  if (!(uTuck > 0.0)) return 0.0;
  float rq = effectiveRadius(fetchPoint(q * 3).xyz);
  vec3 dq = tuckDistance(q);
  return tuckDrop(dq.x, rq, tuckSpan(rq, uTuck, dq.z));
}

// P212: 高さ z の点を drop 下ろしたときの影の点の動き(布の上に残る高さ max(z − drop, 0) の影へ。光の水平の向き·下げた高さ / tanε)。
vec2 tuckShadowShift(float z, float drop) {
  if (!(drop > 0.0) || !(uPenumbra.y > 0.0)) return vec2(0.0);
  float down = max(0.0, z - max(z - drop, 0.0));
  float cosE = sqrt(max(0.0, 1.0 - uPenumbra.y * uPenumbra.y));
  return uPenumbra.zw * (down * cosE / uPenumbra.y);
}

// P212(user 裁定 2026-11-30「外形に揃える」): 糸の見える端を針の点で終える。点 q の環・縁の帯の横の点 world を、端の針の点の面
// (端の点 e を通り、端の外へ向く向き o に直交する。線の表の 4・5 つ目の texel)の内へ寄せる。接線が立つ所(弧の糸の端)の環は
// 外周が端の外へ倒れるので、その分を面へ畳む。寄せるのは、環の中心 c が面から reach(r)の内にあり、端から横へ
// 2·reach の内にある点だけ(環の頂点は中心から r より遠くへ出ないので、遠い点は面を越えない。線の xy が
// 鉤のように曲がって端から離れた胴が面の外を通っても畳まない)。呼ぶ側は、畳んだ後の位置から縁の被覆の物差し(vAcrossPx)を
// 取り直す(畳む前の値のままだと、畳んだ端の面の上で被覆が狂い、管の内に布が透けた)。切・長さ 0 の線では何もしない。
// P220(issue #429): 針の点の面の門。点 q の線の k 番目(0 頭・1 尾)の針の点の面 plane(xy = 端の点、zw = 端の外へ向く単位の向き)
// で、中心 c を畳むか(c が面から reach の内、端から横へ 2·reach の内)。tuckClampEnd(管の環・縁の帯の横の点の畳み)と、
// 縁の帯の FS の交点の切り(帯の VS が門を決めて面を渡す)が同じ門・同じ面を使う。切・長さ 0 の線・面の無い端では false。
// P229(issue #446): 門と面の式は NEEDLE_GATE_GLSL の needleGateOfLine(ガラスの FS と共有)。
${Ko}
bool needleGate(int q, int k, vec3 c, float reach, out vec4 plane) {
  plane = vec4(0.0);
  if (!(uTuck > 0.0)) return false;
  return needleGateOfLine(tuckLineOf(q), k, c, reach, plane);
}

// P265(issue #509): 半径 r・面の向き t の環の、針の点の面 plane の外への出(環の点の o への成分の最大 r·√(1 − (t·o)²)。o = plane.zw)。
// 管の環は面へ畳まない(頂点ごとに畳むと、端で接線が立つ脚では水平に近い環の外の半分が面の上へ引き延ばされ、布の上に板が立った。
// 環を面の内へ平行に戻すと、縦の脚に段とくびれが出た。user の裁定 2026-12-02: 脚の外壁が針の点から最大 r 外へ出るのを許す)。
// 縁の帯の横の点の畳みと帯の FS の面での切りは、面をこの出だけ外へずらして管に揃える。
float tuckRingSpread(float r, vec3 t, vec4 plane) {
  float to = dot(t.xy, plane.zw);
  return r * sqrt(max(0.0, 1.0 - to * to));
}

// P265: 針の点の面 plane を、外へ spread だけずらした面(帯の FS の切りに渡す)。
vec4 tuckShiftedFace(vec4 plane, float spread) {
  return vec4(plane.xy + spread * plane.zw, plane.zw);
}

// P212: 門の内の点 world が面の外へ出たら、面へ戻した分だけ下げて面へ畳む(縁の帯の横の点。面の外へ倒れた外周は針の点の穴へ
// 潜った部分。高さを保って面へ畳むと、面の上に布より高い薄い壁が残り、潜って布の下にある胴と離れた孤立した画素になった。戻した
// 距離で下げると連続に布へ下りる)。P265: 面は、管の環(半径 rq・面の向き tq)の面の外への出(tuckRingSpread)だけ外へずらす(管の環は畳まないので、
// 縁の帯を管の外形に揃える)。
vec3 tuckClampEnd(int q, vec3 c, float reach, vec3 world, float rq, vec3 tq) {
  for (int k = 0; k < 2; k++) {
    vec4 plane;
    if (!needleGate(q, k, c, reach, plane)) continue;
    float beyond = beyondFace(plane, world);
    if (!(beyond > 0.0)) continue;
    world.xy -= beyond * plane.zw;
    world.z -= beyond;
  }
  return world;
}

// P212: 点 q の環の面の向き(縁の帯の区間の前の環。main と同じく、環の向きは潜りで傾けない)。
vec3 tangentAt(int q) {
  return fetchPoint(q * 3 + 1).xyz;
}

void main() {
  vNormal = vec3(0.0, 0.0, 1.0);
  vTangent = vec3(1.0, 0.0, 0.0);
  vWorld = vec3(0.0);
  vHeight = 0.0;
  vArc = 0.0;
  vAcrossPx = 0.0;
  vRadiusPx = 1e6;
  vBlurPx = 0.0;
  vRadiusWorld = 0.0;
  vSegment0 = vec3(0.0);
  vSegment1 = vec3(0.0);
  vSegmentTangent0 = vec3(0.0);
  vSegmentTangent1 = vec3(0.0);
  vAxis1 = vec2(0.0);
  vAxis2 = vec2(0.0);
  vLineCode = 0;
  vReach = 0.0;
  vEndBits = 0;
  vEndFace0 = vec4(0.0);
  vEndFace1 = vec4(0.0);
  vAxisGrad0 = vec2(0.0);
  vAxisGrad1 = vec2(0.0);
  vEndScale = vec4(0.0);
  vTuckGate = 0;
  if (uMode == ${Jo}) {
    int k = gl_VertexID;
    vec2 corner = vec2((k == 0 || k == 2) ? -1.0 : 1.0, k < 2 ? -1.0 : 1.0);
    gl_Position = clipOf(vec3(uPlane.xy + corner * uPlane.z, 0.0));
    return;
  }
  if (uMode == ${Yo} || uMode == ${$o}) {
    int sv = stripVertex(gl_VertexID);
    int p = sv >> 1;
    float side = (sv & 1) == 0 ? 1.0 : -1.0;
    vec4 s = texelFetch(uShadowPoints, ivec2(p & ${Vo}, p >> ${Ho}), 0);
    float r = effectiveRadius(vec3(s.xy, 0.0));
    float shadowZ = fetchPoint(p * 3).z;
    // P125・P130: 帯の前後の点(線の端では自分。CPU の packShadow の法線と、焦光の端の均しと同じ選び)。
    float shadowMark = fetchPoint(p * 3 + 2).w;
    int shadowPrev = shadowMark < 0.0 ? p : p - 1;
    int shadowNext = shadowMark > 0.0 ? p : p + 1;
    vec2 shadowA = texelFetch(uShadowPoints, ivec2(shadowPrev & ${Vo}, shadowPrev >> ${Ho}), 0).xy;
    vec2 shadowC = texelFetch(uShadowPoints, ivec2(shadowNext & ${Vo}, shadowNext >> ${Ho}), 0).xy;
    // P212(issue #413): 潜りで下ろした点の影。布の上に残る高さ max(z − drop, 0) の影へ寄せ(影の点 = xy − 光の向き·高さ / tanε)、
    // 中心が布の下(z − drop < 0)の所は、布の上に出ている管の断面の半幅 √(r² − (z − drop)²) の割合へ帯を細める(端で 0)。
    // 前後の点の影も寄せ、帯の法線を寄せた点で取り直す(下ろした中心線の影の折れ線の向き)。どの点も下ろさないときは何も変えない。
    if (uTuck > 0.0) {
      // 点が 1 つの線(印 0)の前後は別の線の点なので、同じ線の点だけを見る。
      int shadowLine = tuckLineOf(p);
      float drop = tuckDropAt(p);
      float dropA = shadowPrev >= 0 && tuckLineOf(shadowPrev) == shadowLine ? tuckDropAt(shadowPrev) : 0.0;
      float dropC = tuckLineOf(shadowNext) == shadowLine ? tuckDropAt(shadowNext) : 0.0;
      if (drop > 0.0 || dropA > 0.0 || dropC > 0.0) {
        shadowA += tuckShadowShift(fetchPoint(shadowPrev * 3).z, dropA);
        shadowC += tuckShadowShift(fetchPoint(shadowNext * 3).z, dropC);
        s.xy += tuckShadowShift(shadowZ, drop);
        vec2 shadowE = shadowC - shadowA;
        float shadowL = length(shadowE);
        s.zw = shadowL > 0.0 ? vec2(-shadowE.y, shadowE.x) / shadowL : vec2(0.0);
        float lowered = shadowZ - drop;
        if (drop > 0.0 && lowered < 0.0) {
          float q = lowered / effectiveRadius(fetchPoint(p * 3).xyz);
          r *= max(sqrt(max(0.0, 1.0 - q * q)), 1e-4);
        }
        if (drop > 0.0) shadowZ = max(lowered, 0.0);
      }
    }
    // P87: 影の帯も被覆の帯の分だけ広げ、帯の軸からの距離(device px)を渡す(平たい帯なので線形の補間で正しい)。
    float px = pixelsAt(vec3(s.xy, 0.0));
    float fringe = px > 0.0 ? uFringe / px : 0.0;
    // P125: 半影。光源の像の箱の半幅 w = (√3/2)·b(b は管の点の高さ z と帯の法線から)。帯の半幅を r + w + fringe へ広げる。
    float blurPx = shadowBlurPx(shadowZ, s.zw, uPenumbra, px);
    float blur = px > 0.0 ? blurPx / px : 0.0;
    // P125: 曲がりの内側では、半幅を影の折れ線の曲率半径(点 p − 1・p・p + 1 の外接円)で抑える。線の端の点は抑えない。
    // 端でない点では shadowA・shadowC は点 p − 1・p + 1 の影(P212: 潜りの後)。
    float halfWidth = shadowHalfWidth(r, blur, fringe, side, shadowMark == 0.0, shadowA, s.xy, shadowC);
    // P235: 芯は半幅を r + fringe に切り、半影の箱の半幅が d を越える点で細め 2d 以上で 0 にする(半影の片が g = 1 で受け持つ)。
    if (uShadowPiece.x > 0.5) halfWidth = min(halfWidth, r + fringe);
    if (uShadowPiece.y > 0.0) halfWidth *= clamp((2.0 * uShadowPiece.y - blurPx) / uShadowPiece.y, 0.0, 1.0);
    gl_Position = clipOf(vec3(s.xy + side * halfWidth * s.zw, 0.0));
    // P235: 倍率 s の target は、描き先の画面を target の [0, 幅/s] へ写し、画素の単位を s で割る(被覆を幅 s の箱で畳む)。
    float shadowUnit = 1.0;
    if (uShadowSplit.x > 1.0) {
      gl_Position.xy = (gl_Position.xy + gl_Position.w) * uShadowSplit.yz - gl_Position.w;
      shadowUnit = 1.0 / uShadowSplit.x;
    }
    vAcrossPx = side * halfWidth * px * shadowUnit;
    vRadiusPx = (px > 0.0 ? r * px : 1e6) * shadowUnit;
    blurPx *= shadowUnit;
    vBlurPx = blurPx;
    return;
  }
  if (uMode == ${Qo}) {
    // P87: 画面いっぱいの三角形(影の被覆の最大で、影の色を 1 度だけ混ぜる)。
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  bool ribbon = uMode == ${Zo};
  // 管・蓋は (点, 角) = (id / N, id % N)。P87 の縁の帯は (点, 側) = (id / 2, id % 2)(影と同じ index)。
  int sv = ribbon ? stripVertex(gl_VertexID) : gl_VertexID;
  int p = ribbon ? sv >> 1 : gl_VertexID / uSides;
  int j = ribbon ? sv & 1 : gl_VertexID - p * uSides;
  vec4 c = fetchPoint(p * 3);
  vec3 t = fetchPoint(p * 3 + 1).xyz;
  vec4 uu = fetchPoint(p * 3 + 2);
  vec3 u = uu.xyz;
  float mark = uu.w;
  vec3 center = c.xyz;
  float r = effectiveRadius(center);
  // P212(issue #413): 端の潜り(中心線を下ろし、端の沈めを潜りの傾きの接線で取り直す)。切・区間の外では何も変えない。
  // 環の向き(t・u)は潜りで傾けない(中心だけを下ろし、環は元の向きのまま立てる)。潜りの急な下りで環を傾けると、外周が針の点の
  // 外へ倒れ、面へ寄せると布より高い薄い壁が胴と離れて孤立した画素になった(縮小)。焦光・影の接線は潜りの傾きのまま(tuckFrame)。
  vec3 tRing = t;
  vec3 uRing = u;
  tuckFrame(p, r, center, t, u, mark);
  float outward = mark < 0.0 ? -1.0 : 1.0;
  float arc = c.w;
  if (mark != 0.0) {
    // 端の沈め: 外へ向く接線の向きに k·r_eff(k = |印| − 1 ≤ 2)。
    float sink = (abs(mark) - 1.0) * r;
    center += outward * sink * t;
    // P95: 弧長も沈めた分だけ延ばす(端の区間の中で弧長が縮まず、撚りの縞が始点からの弧長に貼り付く)。
    arc += outward * sink;
  }
  t = tRing;
  u = uRing;
  float px = pixelsAt(center);
  vRadiusPx = px > 0.0 ? r * px : 1e6;
  vTangent = t;
  vArc = arc;
  if (ribbon) {
    // P87: 縁の帯。軸から画面の横(cross(V, T))へ ±(r + 帯の幅)、目の向きへ r + 帯の幅 だけ寄せる(管の手前の面より手前)。
    vec3 toEye = uEye.w > 0.5 ? uEye.xyz - center : uEye.xyz;
    float eyeLength = length(toEye);
    vec3 eyeDir = eyeLength > 1e-9 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
    vec3 across = cross(eyeDir, t);
    float acrossLength = length(across);
    across = acrossLength > 1e-9 ? across / acrossLength : u;
    float side = j == 0 ? 1.0 : -1.0;
    float fringe = px > 0.0 ? uFringe / px : 0.0;
    // P212: 横の点だけを針の点の面へ寄せ(tuckClampEnd)、目の向きの寄せ(画面の位置を変えない、深さのための寄せ)はその後に足す。
    // 縁の被覆の物差しは、寄せた後の横の点の、画面の横への距離から取る。
    vec3 sideBase = center + side * (r + fringe) * across;
    // 届きは環と同じ r(中心が面から r より遠い点は畳まない。縮小では帯の幅が世界の単位で大きく、r + 帯の幅 を届きにすると
    // 端から遠い弧の帯まで畳んで孤立した画素を作った。帯の幅の分のはみ出しは AA の裾)。
    vec3 sidePoint = tuckClampEnd(p, center, needleReach(r), sideBase, r, t);
    vec3 world = sidePoint + (r + fringe) * eyeDir;
    vAcrossPx = (side * (r + fringe) + dot(sidePoint - sideBase, across)) * px;
    if (mark != 0.0 && px > 0.0) {
      // P220(issue #429): 線の端の点の帯の 2 頂点を、軸の外向きに画面で ${Go(No)} px 延ばす(断片が生まれるのは画素の中心が
      // strip の内の画素だけなので、端の面が画素の中を通る画素にも断片を作る。延ばした分は FS の端の面の被覆が 0 にする)。
      // 交点の判定・端の面(vSegment・vEndFace)は延ばす前のまま。延ばす向きは軸の画面の写しの長さで割り、画面で一定の幅にする。
      vec2 alongScreen = screenOf(world + t / px) - screenOf(world);
      float alongPx = length(alongScreen);
      world += outward * (${Go(No)} / max(alongPx, ${Go(Po)})) * (t / px);
    }
    gl_Position = clipOf(world);
    vNormal = across;
    vWorld = world;
    vHeight = world.z;
    vRadiusWorld = r;
    // 帯の三角形(線ごとの strip)の最後の頂点は、どちらも区間の後の点。区間 (p − 1, p) の軸の両端と環の面の向きを渡す。
    vSegment0 = mark < 0.0 ? center : axisAt(p - 1);
    vSegment1 = center;
    vSegmentTangent0 = mark < 0.0 ? t : tangentAt(p - 1);
    vSegmentTangent1 = t;
    // P220(issue #429): 交点を線の内に限る面の印(FS の切り)。1: 区間の前の点が線の頭(前の環の面で切る、継ぎ目の許し 0)。
    // 2: 区間の後の点が線の尾(後の環の面で切る)。4・8: 頭・尾の針の点の面(潜りの線。tuckClampEnd と同じ門 needleGate を、
    // 区間の両端の中心で見る。どちらかの端の横の点が畳まれる区間は、その面で切る)。頭の点(印 < 0)は区間を作らない。
    int endBits = 0;
    if (mark >= 0.0) {
      if (fetchPoint((p - 1) * 3 + 2).w < 0.0) endBits |= 1;
      if (mark > 0.0) endBits |= 2;
      vec4 plane;
      if (needleGate(p, 0, center, needleReach(r), plane) || needleGate(p - 1, 0, vSegment0, needleReach(r), plane)) {
        endBits |= 4;
        // P265: 区間の両端の環の面の外への出の大きい方だけ外へずらした面で切る(管の環は畳まない)。出は環の面の向き =
        // 潜りで傾けない接線(tRing・tangentAt(p − 1))で取る。
        vEndFace0 = tuckShiftedFace(plane, max(tuckRingSpread(r, tRing, plane), tuckRingSpread(r, tangentAt(p - 1), plane)));
      }
      if (needleGate(p, 1, center, needleReach(r), plane) || needleGate(p - 1, 1, vSegment0, needleReach(r), plane)) {
        endBits |= 8;
        vEndFace1 = tuckShiftedFace(plane, max(tuckRingSpread(r, tRing, plane), tuckRingSpread(r, tangentAt(p - 1), plane)));
      }
    }
    vEndBits = endBits;
    if (endBits != 0) {
      // 軸の上の位置 τ の画面の勾配: 軸の画面の写し a(τ あたりの px)から ∇τ = a / |a|²(正射影で正確、透視では区間ごとの近似)。
      vec3 axisSpan = vSegment1 - vSegment0;
      float axisSpanLength = length(axisSpan);
      vec3 axisUnit = axisSpanLength > 1e-9 ? axisSpan / axisSpanLength : t;
      // 透視では写しの縮みが軸に沿って変わるので、面の在る端で測る(頭の側の面は始点、尾の側の面は終点)。点の順を逆にすると
      // 始点と終点・頭と尾が揃って入れ替わり、軸の向き(と a・c_k の符号)も逆になるので、c_k·∇τ は順によらない。
      // 差分の刻みも、測る点の 1 device px(その点の px)にする(三角形の最後の頂点の px を使うと順で値が変わる)。
      float px0 = pixelsAt(vSegment0);
      float px1 = pixelsAt(vSegment1);
      float step0 = px0 > 0.0 ? 1.0 / px0 : 1.0;
      float step1 = px1 > 0.0 ? 1.0 / px1 : 1.0;
      vec2 a0 = (screenOf(vSegment0 + step0 * axisUnit) - screenOf(vSegment0)) / step0;
      vec2 a1 = (screenOf(vSegment1 - step1 * axisUnit) - screenOf(vSegment1)) / -step1;
      float aa0 = dot(a0, a0);
      float aa1 = dot(a1, a1);
      vAxisGrad0 = aa0 > 1e-12 ? a0 / aa0 : vec2(0.0);
      vAxisGrad1 = aa1 > 1e-12 ? a1 / aa1 : vec2(0.0);
      vEndScale = vec4(
        (endBits & 1) != 0 ? -dot(axisUnit, vSegmentTangent0) : 0.0,
        (endBits & 2) != 0 ? dot(axisUnit, vSegmentTangent1) : 0.0,
        (endBits & 4) != 0 ? dot(axisUnit.xy, vEndFace0.zw) : 0.0,
        (endBits & 8) != 0 ? dot(axisUnit.xy, vEndFace1.zw) : 0.0);
    }
    return;
  }
  // P104: 縁の帯が覆い切らない所の印(FS は、そこでは内の外も捨てずに不透明に描く)。管の三角形の最後の頂点は、
  // 区間 (p, p + 1) の前の環 p にある(描き手が index を回して揃える)ので、区間の 2 枚の三角形は同じ値で判定する。
  // きつく曲がる印と線の頭・尾の画面の位置は、描き手が点ごと・線ごとに 1 度だけ求めて渡す(頂点ごとに求めると重い):
  //   点の texel 1 の w = 2 × 線の番号 + きつく曲がる印、線の表の 2 texel = (頭, 頭の隣)・(尾, 尾の隣) の画面の位置。
  vLineCode = int(fetchPoint(p * 3 + 1).w + 0.5);
  vAxis1 = screenOf(center);
  vec3 nextAxis = mark > 0.0 ? center : axisAt(p + 1);
  vAxis2 = screenOf(nextAxis);
  vReach = vRadiusPx + uFringe;
  vec3 b = cross(t, u);
  float phi = 6.28318530718 * float(j) / float(uSides);
  vec3 n = cos(phi) * u + sin(phi) * b;
  // P265(issue #509): 環の点は針の点の面へ畳まない(tuckRingSpread の注記)。門(gated)は潜りの区間の印 vTuckGate にだけ使う。
  vec3 ringPoint = center + r * n;
  vec4 unusedFace;
  bool gated = needleGate(p, 0, center, needleReach(r), unusedFace) || needleGate(p, 1, center, needleReach(r), unusedFace);
  vec3 world = ringPoint;
  // 区間の後の環の中心でも門を見る(縁の帯の vEndBits の 4・8 と同じく、区間の両端のどちらかが門の内なら潜りの区間)。
  vec4 unusedPlane;
  vTuckGate = gated || (mark <= 0.0 && (needleGate(p + 1, 0, nextAxis, needleReach(r), unusedPlane) || needleGate(p + 1, 1, nextAxis, needleReach(r), unusedPlane))) ? 1 : 0;
  // P87: 画素の中心の、軸からの画面の上の距離 = 環の点の、画面の横(cross(V, T))への成分。
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - world : uEye.xyz;
  vec3 across = cross(toEye, t);
  float acrossLength = length(across);
  vAcrossPx = acrossLength > 1e-9 ? dot(r * n + (world - ringPoint), across / acrossLength) * px : 0.0;
  gl_Position = clipOf(world);
  vNormal = uMode == ${Xo} ? outward * t : n;
  vWorld = world;
  vHeight = world.z;
}`,ns=`  float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN));
  float ply = 1.0 - uPly.x * uPly.z * plyWave;
  outColor = vec4(shadeThread(N, T, V, ply) * alpha, alpha);`,rs={wave:0,notch:1,scallop:2},is=`// P110: 法線の揺らぎ: (溝の深さ plyGain, 溝の形 0 なだらか・1 切れ込み・2 丸い膨らみ, 切れ込みの幅, 未使用)。
uniform vec4 uPlyNormal;
// P208: 継ぎ目からの位置 t ≤ x(1 周 = 1)のうち、周の中の区間 [start, start + width) に入る長さ(x について単調・連続)。
// 区間 [a, b] に入る長さは plyRun(b, …) − plyRun(a, …)。
float plyRun(float x, float start, float width) {
  return floor(x) * width + clamp(fract(x) - start, 0.0, width);
}
`,as=`0.001`,os=`  float plyStep = 6.28318530718 * (fwidth(vArc) / max(uPly.y, 1e-6) + abs(uPly.w) * fwidth(vAcrossPx) / max(vRadiusPx, 1e-6));
`,ss=`2.0`,cs=`  float plyPhase = 6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN);
  vec3 sideUnit = sideLength > 1e-6 ? side / sideLength : vec3(0.0);
  vec3 aroundDir = sideUnit - dot(sideUnit, N) * N;
  float aroundLength = length(aroundDir);
  aroundDir = aroundLength > 1e-6 ? aroundDir / aroundLength : vec3(0.0);
  float cosAround = sqrt(max(0.0, 1.0 - acrossN * acrossN));
  vec3 phaseGrad = T / max(uPly.y, 1e-6) + aroundDir * (uPly.w * cosAround / max(vRadiusWorld, 1e-6));
  float phaseGradLength = length(phaseGrad);
  vec3 grooveDir = phaseGradLength > 1e-9 ? phaseGrad / phaseGradLength : vec3(0.0);
  float plyAmp = uPly.x * uPly.z * uPlyNormal.x;
  if (uPlyNormal.y > 0.5 && uPlyNormal.y < 1.5) {
    // P208: 切れ込みの傾きは 3 値の階段(+s・−s・0)。画素が覆う位相の幅 [u0 − h, u0 + h] に占める各値の割合で陰影を重み平均する
    // (点で拾うと、引いて幅が切れ込みを越えたとき画素ごとに溝に当たるか外れるかで跳ぶ)。割合が 0 の値の陰影は求めない。
    float plyHalf = max(0.5 * uPlyNormal.z, 1e-6);
    float plyRise = 1.0 / (plyHalf * 6.28318530718);
    float plyWidth = min(plyHalf, 0.5);
    float plyHalfU = 0.5 * max(plyStep, ${as}) / 6.28318530718;
    float plyU0 = fract(plyPhase / 6.28318530718 - 0.25);
    float plyA = plyU0 - plyHalfU;
    float plyB = plyU0 + plyHalfU;
    float plyUp = clamp((plyRun(plyB, 0.0, plyWidth) - plyRun(plyA, 0.0, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0);
    float plyDown = clamp((plyRun(plyB, 1.0 - plyWidth, plyWidth) - plyRun(plyA, 1.0 - plyWidth, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0 - plyUp);
    float plyFlat = 1.0 - plyUp - plyDown;
    float plyTilt = clamp(plyAmp * plyRise, -${ss}, ${ss});
    vec3 plyShade = vec3(0.0);
    if (plyUp > 0.0) plyShade += plyUp * shadeThread(normalize(N - plyTilt * grooveDir), T, V, 1.0);
    if (plyDown > 0.0) plyShade += plyDown * shadeThread(normalize(N + plyTilt * grooveDir), T, V, 1.0);
    if (plyFlat > 0.0) plyShade += plyFlat * shadeThread(N, T, V, 1.0);
    outColor = vec4(plyShade * alpha, alpha);
    return;
  }
  float plySlopeH;
  if (uPlyNormal.y < 0.5) {
    plySlopeH = -0.5 * cos(plyPhase);
  } else {
    float plyX = 2.0 * fract(plyPhase / 6.28318530718 - 0.25) - 1.0;
    plySlopeH = -plyX / (3.14159265359 * sqrt(max(1.0 - plyX * plyX, 1e-6)));
  }
  float plyTilt = clamp(plyAmp * plySlopeH, -${ss}, ${ss});
  N = normalize(N - plyTilt * grooveDir);
  outColor = vec4(shadeThread(N, T, V, 1.0) * alpha, alpha);`,ls=(e,t=!1,n=!1)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${t?`#define RIBBON_DEPTH 1`:``}
uniform int uMode;
uniform vec3 uLight;
uniform vec3 uColor;
uniform vec4 uShading;
uniform vec4 uShadowColor;
// P235: 影の片 (芯に切る, 細めの基, 重み g を掛ける 0/1, 0)。半影の片は被覆に g = min(1, 半影の箱の半幅 / d) を掛ける
// (倍率 d の target に描くので vBlurPx は d で割った値)。
uniform vec4 uShadowPiece;
// P87: 影を混ぜた後の alpha(布の色の alpha)。
uniform float uFillAlpha;
// P104: 布の色(影の帯は、この上での自分の混ぜを出す)。
uniform vec3 uCloth;
// 撚り: (濃さ, 間隔 × 太さ, 波の強さ, 傾き)。
uniform vec4 uPly;
${n?is:``}uniform vec4 uEye;
uniform int uSides;
// P104・P106: 線ごとの 2 texel((頭, 頭の隣)・(尾, 尾の隣) の画面の位置。xy = 端、zw = 隣)。P212: 線ごとに 3 texel(3 つ目は VS の潜りの弧長)。
uniform sampler2D uLines;
uniform int uTexWidth;

in vec3 vNormal;
in vec3 vTangent;
in vec3 vWorld;
centroid in float vHeight;
in float vArc;
in float vAcrossPx;
in float vRadiusPx;
in float vBlurPx;
in float vRadiusWorld;
flat in vec3 vSegment0;
flat in vec3 vSegment1;
flat in vec3 vSegmentTangent0;
flat in vec3 vSegmentTangent1;
flat in vec2 vAxis1;
flat in vec2 vAxis2;
flat in int vLineCode;
flat in float vReach;
flat in int vEndBits;
flat in vec4 vEndFace0;
flat in vec4 vEndFace1;
flat in vec2 vAxisGrad0;
flat in vec2 vAxisGrad1;
flat in vec4 vEndScale;
flat in int vTuckGate;
out vec4 outColor;
#ifdef RIBBON_DEPTH
uniform mat4 uViewProj;
// P104: 帯の組。0: 被覆 1 の帯(深さも書く)。3: 被覆 1 未満の帯(色だけ)。
uniform int uRibbonPass;
#endif

${e}
// P87: ∫₀ˢ √(1 − x²) dx(断面の円の、目の側の成分の積分)。
float circleArea(float x) {
  return 0.5 * (x * sqrt(max(0.0, 1.0 - x * x)) + asin(clamp(x, -1.0, 1.0)));
}

// P104: 点 q が、端 end.xy から隣 end.zw への向きの逆へ、端より外にあり、端から reach の内にあるか(端の外は縁の帯が覆わない)。
bool beyondEnd(vec2 q, vec4 end, float reach) {
  vec2 inward = end.zw - end.xy;
  return dot(inward, inward) > 1e-12 && dot(q - end.xy, inward) < 0.0 && length(q - end.xy) <= reach;
}

// P220: 点 q の、画面の直線 a → b からの距離(a = b なら a からの距離)。
float lineDistance(vec2 q, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float l = length(ab);
  if (l < 1e-6) return length(q - a);
  return abs(ab.x * (q.y - a.y) - ab.y * (q.x - a.x)) / l;
}

// P125: 足跡の関数(pixelBelow・原始関数・対ごとの差・半影の被覆)。src/render/footprint.ts の FOOTPRINT_GLSL をそのまま埋める。
${Tt}
// P87: 縁の被覆 = 画素(1×1 の箱)のうち、幅 2·半径 の帯に入る面積。
// 帯の向き(画面の上の、軸に垂直な向き)は vAcrossPx の画面の勾配から取る。
float edgeCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return pixelBelow(vRadiusPx - vAcrossPx, wide, thin) - pixelBelow(-vRadiusPx - vAcrossPx, wide, thin);
}

// P220(issue #429): 画素の中の半平面。f(x) = distance + dot(direction, x) ≤ 0 の側(x は画素の中心からの device px、
// distance は画素の中心での符号付きの距離 px、direction は単位の向き)。帯の両縁・線の端の面の画面の写しを同じ形で作る。
vec3 halfPlaneFrom(float distance, vec2 direction) {
  return vec3(direction, distance);
}

// P220: 直線 L(f(x) = L.z + dot(L.xy, x) = 0、L.xy は単位)の上の区間 [t.x, t.y](x = p0 + t·d)を、半平面 q(f ≤ 0)の内へ切る。
void clipSpan(vec3 L, vec3 q, inout vec2 t) {
  vec2 p0 = -L.z * L.xy;
  vec2 d = vec2(-L.y, L.x);
  float a = q.z + dot(q.xy, p0);
  float b = dot(q.xy, d);
  if (abs(b) < 1e-7) {
    if (a > 1e-7) t = vec2(1.0, -1.0);
  } else if (b > 0.0) {
    t.y = min(t.y, -a / b);
  } else {
    t.x = max(t.x, -a / b);
  }
}

// P220: 凸多角形(画素の箱 ∩ 半平面 h0〜h5)の境界のうち直線 L の上の辺の、グリーンの定理の寄与 cross(始, 終) / 2。
// 辺の向き d = (−L.y, L.x) は内(−L.xy の側)を左に見る向き(反時計回り)。
float edgeTerm(vec3 L, vec3 h0, vec3 h1, vec3 h2, vec3 h3, vec3 h4, vec3 h5) {
  vec2 t = vec2(-1e3, 1e3);
  clipSpan(L, vec3(1.0, 0.0, -0.5), t);
  clipSpan(L, vec3(-1.0, 0.0, -0.5), t);
  clipSpan(L, vec3(0.0, 1.0, -0.5), t);
  clipSpan(L, vec3(0.0, -1.0, -0.5), t);
  clipSpan(L, h0, t);
  clipSpan(L, h1, t);
  clipSpan(L, h2, t);
  clipSpan(L, h3, t);
  clipSpan(L, h4, t);
  clipSpan(L, h5, t);
  if (!(t.y > t.x)) return 0.0;
  vec2 p0 = -L.z * L.xy;
  vec2 d = vec2(-L.y, L.x);
  vec2 a = p0 + t.x * d;
  vec2 b = p0 + t.y * d;
  return 0.5 * (a.x * b.y - a.y * b.x);
}

// P220: 画素の箱(1×1、中心が原点)∩ 半平面 h0〜h5 の凸多角形の面積(箱 ∩ 帯 ∩ 端の面の内)。使わない半平面は edgeOpen()。
// 境界の各直線(箱の 4 辺と各半平面)の上で、他のすべての内に入る区間を min/max で切り、グリーンの定理で足す。
// 添字で読む配列を使わない(多角形を配列で切る形は、d3d11 で既定の頁の 1 コマの GPU を約 3 ms 重くした。走らない断片を含めて)。
float edgeArea(vec3 h0, vec3 h1, vec3 h2, vec3 h3, vec3 h4, vec3 h5) {
  float area = edgeTerm(vec3(1.0, 0.0, -0.5), h0, h1, h2, h3, h4, h5)
    + edgeTerm(vec3(-1.0, 0.0, -0.5), h0, h1, h2, h3, h4, h5)
    + edgeTerm(vec3(0.0, 1.0, -0.5), h0, h1, h2, h3, h4, h5)
    + edgeTerm(vec3(0.0, -1.0, -0.5), h0, h1, h2, h3, h4, h5)
    + edgeTerm(h0, h0, h1, h2, h3, h4, h5)
    + edgeTerm(h1, h0, h1, h2, h3, h4, h5)
    + edgeTerm(h2, h0, h1, h2, h3, h4, h5)
    + edgeTerm(h3, h0, h1, h2, h3, h4, h5)
    + edgeTerm(h4, h0, h1, h2, h3, h4, h5)
    + edgeTerm(h5, h0, h1, h2, h3, h4, h5);
  return clamp(area, 0.0, 1.0);
}

// P220: 画素の箱を切らない半平面(f = x − 1000 ≤ 0。その直線は箱の外で、面積に寄与しない)。
vec3 edgeOpen() {
  return vec3(1.0, 0.0, -1000.0);
}

${Xt}

void main() {
#ifdef RIBBON_DEPTH
  gl_FragDepth = gl_FragCoord.z;
#endif
${n?os:``}  if (uMode == ${Jo}) {
    outColor = vec4(0.0);
    return;
  }
  // P106: 被覆(edgeCoverage)は、使う所(影の帯・縁の帯)でだけ求める(管・蓋は使わない)。uMode は uniform なので、
  // 分岐の中の dFdx も画素の組でそろう。
  if (uMode == ${Yo}) {
    float coverage = shadowCoverage();
    if (uShadowPiece.z > 0.5) coverage *= min(1.0, vBlurPx);
    // 影の濃さ × 被覆を alpha だけに出す(MAX で、画素ごとに被覆の最大を残す)。
    // P104: discard しない(被覆 0 は MAX で効かない。管・蓋と同じ program の深さの検査を後回しにしない)。
    outColor = vec4(0.0, 0.0, 0.0, uShadowColor.a * max(coverage, 0.0));
    return;
  }
  if (uMode == ${$o}) {
    float coverage = shadowCoverage();
    // 布の色の上で、影の色を「濃さ × 被覆」の割合で混ぜた色。被覆が大きいほど影の色へ単調に寄るので、重なる帯を MIN(影が布より
    // 暗いとき)か MAX(明るいとき)で合わせると、画素ごとに被覆の最大の 1 度だけの混ぜになる(重なっても 2 度は暗くならない)。
    outColor = vec4(mix(uCloth, uShadowColor.rgb, uShadowColor.a * max(coverage, 0.0)), 1.0);
    return;
  }
  if (uMode == ${Qo}) {
    outColor = vec4(uShadowColor.rgb, uFillAlpha);
    return;
  }
  bool ribbon = uMode == ${Zo};
  // 管の内: 環(内接の N 角形)が画素を丸ごと覆う所(軸からの距離 ≤ 半径·cos(π/N) − 画素の半対角線)。
  // 管・蓋は内だけを不透明に描いて深さを書く。縁の帯は内の外を被覆で混ぜる(P104: 帯の深さは帯の program が書く)。
  // P104: 管は、縁の帯が覆い切らない所(きつく曲がる所・線の端の外)では、内の外も捨てずに不透明に描く(穴を空けない。
  // そこでは縁は MSAA の被覆になる)。P228(issue #441): 軸に沿って縮んで写る区間の環の張り出しは強制しない(縁の帯が、継ぎ目の
  // 環の円板を通る視線の交点で覆う。帯の FS の交点の則)。管の強制の多角形は輪郭の外まで不透明に塗り、布を隠し過ぎた。
  float inner = vRadiusPx * cos(3.14159265359 / float(max(uSides, 3))) - 0.7072;
  // 帯は内の縁から 1 px 内側まで重ねる(管と帯で d の見積もりがわずかに違っても、間に穴を空けない)。
#ifdef RIBBON_DEPTH
  // 帯の program は帯だけを描く(管の印は読まない)。
  // P220: 捨ての判定はここで決め、捨てるのは端の面の勾配(dFdx)を取った後にする(discard の後の勾配は未定義)。
  float coverage = edgeCoverage();
  bool dropped = abs(vAcrossPx) <= inner - 1.0 || coverage <= 0.0;
  float alpha = coverage;
#else
  // P104: 管・蓋は discard しない(深さの検査を後回しにしない)。内の外は alpha 0 で出し、描き手が alpha-to-coverage で
  // 標本を書かせない(色も深さも書かない。discard と同じ形)。帯が覆い切らない所は内の外も不透明。
  // P106: 内の画素は線の表を読まない。内の外の画素だけが読む(判定は P104 と同じ)。
  bool core = abs(vAcrossPx) <= inner;
  if (!core && !ribbon) {
    int line = vLineCode >> 1;
    vec4 head = texelFetch(uLines, ivec2((${Lo} * line) & ${Vo}, (${Lo} * line) >> ${Ho}), 0);
    vec4 tail = texelFetch(uLines, ivec2((${Lo} * line + 1) & ${Vo}, (${Lo} * line + 1) >> ${Ho}), 0);
    core = (vLineCode & 1) == 1 || beyondEnd(gl_FragCoord.xy, head, vReach) || beyondEnd(gl_FragCoord.xy, tail, vReach);
  }
  // P220: 潜りの区間の管は、内を区間の軸の画面の直線(vAxis1 → vAxis2)からの距離でも判じる。環の中心が下がる所では画面の軸が
  // 環の接線の写しから横へ傾き、環ごとの横の距離を線形に補った vAcrossPx が軸からの距離より大きく出る(L 20・45° の側の縁で
  // inner + 0.1 に対し軸からは inner − 1.9)。縁の帯は自分の vAcrossPx で「管が覆う(inner − 1 の内)」と見て捨て、管は内の外と
  // 見て描かず、側の縁に布が透けた。管の三角形の断片は管の多角形の内にあるので、どちらかの物差しで内なら不透明に描く。
  if (!core && !ribbon && vTuckGate == 1) core = lineDistance(gl_FragCoord.xy, vAxis1, vAxis2) <= inner;
  // P223(issue #434): 布の面(世界の z = 0)より下は描かない。discard せず alpha 0 で出し、alpha-to-coverage で標本を落とす
  // (内の外と同じ形。深さの検査を後回しにしない)。真横では布の quad が厚み 0 になり、布の深さでは隠れない。
  // 高さは centroid の vHeight で見る(画素の中心の外挿で、覆う標本まで落とさない)。
  float alpha = core && vHeight >= 0.0 ? 1.0 : 0.0;
#endif
#ifdef RIBBON_DEPTH
  if (ribbon) {
    // P104: 縁の帯の深さ = 画素の視線と、帯の区間の軸のまわりの半径の円柱との、目に近い方の交点の深さ。
    // 視線が円柱に当たらない画素(半径の外の帯の幅)は、軸に最も近づく点から、外れた分だけ奥へ下げる
    // (被覆の大きい帯ほど手前。2 本の帯の前後が items の順によらず決まる)。
    vec3 rayToEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
    float rayLength = length(rayToEye);
    vec3 ray = rayLength > 1e-6 ? rayToEye / rayLength : vec3(0.0, 0.0, 1.0);
    vec3 axis = vSegment1 - vSegment0;
    float axisLength = length(axis);
    vec3 tangentAxis = axisLength > 1e-6 ? axis / axisLength : (length(vTangent) > 1e-6 ? normalize(vTangent) : vec3(1.0, 0.0, 0.0));
    vec3 offset = vWorld - vSegment0;
    vec3 offsetAcross = offset - dot(offset, tangentAxis) * tangentAxis;
    vec3 rayAcross = ray - dot(ray, tangentAxis) * tangentAxis;
    float qa = dot(rayAcross, rayAcross);
    float qb = dot(offsetAcross, rayAcross);
    float qc = dot(offsetAcross, offsetAcross) - vRadiusWorld * vRadiusWorld;
    float along = 0.0;
    bool hit = true;
    if (qa > 1e-8) {
      float disc = qb * qb - qa * qc;
      hit = disc >= 0.0;
      along = hit
        ? (-qb + sqrt(disc)) / qa
        : -qb / qa - (sqrt(max(0.0, qc + vRadiusWorld * vRadiusWorld - qb * qb / qa)) - vRadiusWorld) / sqrt(qa);
    }
    // 当たりは、画素の中心が軸から半径の内にあること(被覆と同じ物差し。無限の円柱だけで決めると、区間の外で円柱に当たる
    // 薄い被覆の帯が手前に入り、奥の面を締め出す)。
    hit = hit && abs(vAcrossPx) <= vRadiusPx;
    vec3 surface = vWorld + along * ray;
    bool below = false;
    if (!hit && qa > 1e-8) {
      // 当たらない帯: 軸に最も近づく点が布の面より下なら描かない(布の下へ沈めた端など)。上なら、奥へ下げた点が布の面より
      // 下へ出ないように、視線に沿って布の面の少し上へ戻す(布に寝た線の縁が、布の深さに隠れない)。
      vec3 closest = vWorld - (qb / qa) * ray;
      below = closest.z < 0.0;
      float floorZ = 1e-3 * vRadiusWorld;
      if (surface.z < floorZ && ray.z > 1e-6) surface += ((floorZ - surface.z) / ray.z) * ray;
    }
    // P220(issue #429): 交点を線の内に限る。線の端の面(頭・尾の環の面、潜りの線では針の点の面)の外への符号付きの距離 s(世界)。
    // 面の無い所は切らない。端の切りは、線の端の面を持つ区間(vEndBits ≠ 0)の帯だけで行う。他の区間の帯は今の main と同じ。
    // 端の面の画面の勾配は、帯の VS が区間ごとに flat で渡す(vEndScale·vAxisGrad0/1。dFdx を取らないので、断片ごとに分岐して
    // 面から遠い断片の一式を飛ばせる。全断片で一式と dFdx を走らせると、既定の頁の 1 コマの GPU が約 16% 増えた)。
    int endBitsF = vEndBits;
    vec2 acrossGrad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
    if (dropped || below) discard;
    if (vEndBits != 0) {
      // 面の距離の勾配の大きさ |∇s_k| = |c_k|·|∇τ|(τ は軸の上の位置。どの面の勾配も ∇τ の向き。頭の側は始点・尾の側は終点の ∇τ)。
      float axisGradLength0 = length(vAxisGrad0);
      float axisGradLength1 = length(vAxisGrad1);
      vec4 endLength = abs(vEndScale) * vec4(axisGradLength0, axisGradLength1, axisGradLength0, axisGradLength1);
      // 早い見切り: 視線に最も近い軸の点 axisNear で測った面の距離(画面の px)が、どの面からも半径 + 1 px より内なら、
      // 交点の距離も面の内(交点と axisNear の軸に沿う差は画面で高々半径)なので、端の一式を飛ばす。
      float rayAxis = dot(ray, tangentAxis);
      vec3 axisNear = surface;
      if (1.0 - rayAxis * rayAxis > 1e-6) {
        vec3 w0 = vWorld - vSegment0;
        axisNear = vSegment0 + ((dot(tangentAxis, w0) - rayAxis * dot(ray, w0)) / (1.0 - rayAxis * rayAxis)) * tangentAxis;
      }
      vec4 nearPx = vec4(
        (endBitsF & 1) != 0 ? -dot(axisNear - vSegment0, vSegmentTangent0) : ${Go(-1e6)},
        (endBitsF & 2) != 0 ? dot(axisNear - vSegment1, vSegmentTangent1) : ${Go(-1e6)},
        (endBitsF & 4) != 0 ? dot(axisNear.xy - vEndFace0.xy, vEndFace0.zw) : ${Go(-1e6)},
        (endBitsF & 8) != 0 ? dot(axisNear.xy - vEndFace1.xy, vEndFace1.zw) : ${Go(-1e6)}) / max(endLength, vec4(1e-9));
      if (any(greaterThan(nearPx, vec4(-vRadiusPx - 1.0)))) {
        // P220: 線の端の環の面(印 1・2)の外の交点でも、視線がその面の上の蓋の円板(端の中心から半径の内)を通る画素は真の形の内
        // (蓋が見える)。その画素は環の面で切らず、深さは円板の点で取る(今の main は許し ±r の円柱の延ばしでここを埋めていた)。
        for (int e = 0; e < 2; e++) {
          if ((endBitsF & (1 << e)) == 0) continue;
          vec3 capCenter = e == 0 ? vSegment0 : vSegment1;
          vec3 capNormal = e == 0 ? -vSegmentTangent0 : vSegmentTangent1;
          if (!(dot(surface - capCenter, capNormal) > 0.0)) continue;
          float facing = dot(ray, capNormal);
          if (abs(facing) < 1e-6) continue;
          vec3 onCap = vWorld + (dot(capCenter - vWorld, capNormal) / facing) * ray;
          vec3 fromCenter = onCap - capCenter;
          if (dot(fromCenter, fromCenter) > vRadiusWorld * vRadiusWorld) continue;
          surface = onCap;
          endBitsF &= ~(1 << e);
        }
        // 端の面の画面の写し: 距離(device px)= s / |∇s|、向き = sign(c_k)·∇τ / |∇τ|。面が画素の箱に掛かる(|距離| < 半対角線)
        // 断片の被覆は、画素の箱 ∩ 帯 ∩ 端の面の内 の凸多角形の面積(edgeArea)。箱の外で面の外の断片は捨て、面の内の断片は
        // 今の被覆のまま(面が箱の外のとき、多角形の面積は帯の被覆と同じ値で、枝の境で連続)。
        vec4 endPx = vec4(
          (endBitsF & 1) != 0 ? -dot(surface - vSegment0, vSegmentTangent0) : ${Go(-1e6)},
          (endBitsF & 2) != 0 ? dot(surface - vSegment1, vSegmentTangent1) : ${Go(-1e6)},
          (endBitsF & 4) != 0 ? dot(surface.xy - vEndFace0.xy, vEndFace0.zw) : ${Go(-1e6)},
          (endBitsF & 8) != 0 ? dot(surface.xy - vEndFace1.xy, vEndFace1.zw) : ${Go(-1e6)}) / max(endLength, vec4(1e-9));
        if (any(greaterThanEqual(endPx, vec4(${Go(Fo)})))) discard;
        if (any(greaterThan(endPx, vec4(${Go(-Fo)})))) {
          vec2 acrossDir = length(acrossGrad) > 1e-6 ? normalize(acrossGrad) : vec2(1.0, 0.0);
          vec2 axisDir0 = axisGradLength0 > 1e-12 ? vAxisGrad0 / axisGradLength0 : vec2(1.0, 0.0);
          vec2 axisDir1 = axisGradLength1 > 1e-12 ? vAxisGrad1 / axisGradLength1 : vec2(1.0, 0.0);
          vec4 dirSign = sign(vEndScale);
          float nearFace = ${Go(-Fo)};
          vec3 f0 = endPx.x > nearFace ? halfPlaneFrom(endPx.x, dirSign.x * axisDir0) : edgeOpen();
          vec3 f1 = endPx.y > nearFace ? halfPlaneFrom(endPx.y, dirSign.y * axisDir1) : edgeOpen();
          vec3 f2 = endPx.z > nearFace ? halfPlaneFrom(endPx.z, dirSign.z * axisDir0) : edgeOpen();
          vec3 f3 = endPx.w > nearFace ? halfPlaneFrom(endPx.w, dirSign.w * axisDir1) : edgeOpen();
          coverage = edgeArea(halfPlaneFrom(vAcrossPx - vRadiusPx, acrossDir), halfPlaneFrom(-vAcrossPx - vRadiusPx, -acrossDir), f0, f1, f2, f3);
          if (coverage <= 0.0) discard;
          alpha = coverage;
        }
      }
    }
    // 帯の組(uRibbonPass): 0 は被覆 1 の帯だけ、3 は被覆 1 未満の帯だけ(P220: 端の面の切りを掛けた後の被覆で振り分ける)。
    if ((uRibbonPass == 3) != (coverage < 1.0)) discard;
    // 交点は、区間の両端の環の面から半径の内(帯の四角形は画面で切るので、継ぎ目の画素の交点は隣の区間へ少しはみ出す)に限る。
    // 曲がる線では、区間を延ばした円柱が本当の面より手前で視線に当たり、別の区間の帯が手前の面を覆う。外の帯は捨てる。
    // P220: 線の端の側には継ぎ目が無いので許しを掛けない(上の端の面の切りが受け持つ)。
    // P228(issue #441、計画 c27 の P7): 継ぎ目の側で交点が許しの外でも、視線がその継ぎ目の環の円板(中心から半径の内)を通るなら、
    // 視線は円板で区間の管に入る(区間の管は両端の環の間にある)ので捨てず、深さは円板の点で取る。視線が軸に沿う区間(縮んで写る
    // 区間)では、無限の円柱の手前の交点が環から遠くへ外れ、張り出しの画素を帯が捨てていた(今までは管の強制 core が塗っていた)。
    for (int e = 0; e < 2; e++) {
      if ((endBitsF & (1 << e)) != 0) continue;
      vec3 ringCenter = e == 0 ? vSegment0 : vSegment1;
      vec3 ringNormal = e == 0 ? -vSegmentTangent0 : vSegmentTangent1;
      if (!(dot(surface - ringCenter, ringNormal) > vRadiusWorld)) continue;
      float facing = dot(ray, ringNormal);
      if (abs(facing) < 1e-6) continue;
      vec3 onRing = vWorld + (dot(ringCenter - vWorld, ringNormal) / facing) * ray;
      vec3 fromCenter = onRing - ringCenter;
      if (dot(fromCenter, fromCenter) > vRadiusWorld * vRadiusWorld) continue;
      surface = onRing;
    }
    if (((endBitsF & 1) == 0 && dot(surface - vSegment0, vSegmentTangent0) < -vRadiusWorld)
      || ((endBitsF & 2) == 0 && dot(surface - vSegment1, vSegmentTangent1) > vRadiusWorld)) discard;
    // 布の面(世界の z = 0)より下は描かない。
    if (surface.z < 0.0) discard;
    vec4 surfaceClip = uViewProj * vec4(surface, 1.0);
    gl_FragDepth = clamp(0.5 + 0.5 * surfaceClip.z / surfaceClip.w, 0.0, 1.0);
  }
#endif
  float tangentLength = length(vTangent);
  vec3 T = tangentLength > 1e-6 ? vTangent / tangentLength : vec3(1.0, 0.0, 0.0);
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float eyeLength = length(toEye);
  vec3 V = eyeLength > 1e-6 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
  vec3 N = normalize(vNormal);
  if (ribbon) {
    // 縁の帯の法線(手 3): 断面の円の、画面の横の位置 s = d / 半径 の点の法線は (横 s、目の側 √(1 − s²))。
    // 画素が覆う s の区間 [s0, s1] で平均する(細い管では 1 画素が断面の大きな割合を覆い、点の法線では明暗が跳ぶ)。
    vec3 front = V - dot(V, T) * T;
    float frontLength = length(front);
    front = frontLength > 1e-6 ? front / frontLength : V;
    float inv = 1.0 / max(vRadiusPx, 1e-6);
    float s0 = clamp((vAcrossPx - 0.5) * inv, -1.0, 1.0);
    float s1 = clamp((vAcrossPx + 0.5) * inv, -1.0, 1.0);
    float sMean = 0.5 * (s0 + s1);
    float frontMean = s1 - s0 > 1e-4
      ? (circleArea(s1) - circleArea(s0)) / (s1 - s0)
      : sqrt(max(0.0, 1.0 - sMean * sMean));
    N = normalize(sMean * N + frontMean * front);
  }
  // 撚り(D6): 位相 = 3D の弧長 / (間隔 × 太さ) + 傾き × (N · 画面の横)、画面の横 = normalize(cross(V, T))。
  vec3 side = cross(V, T);
  float sideLength = length(side);
  float acrossN = sideLength > 1e-6 ? dot(N, side / sideLength) : 0.0;
${n?cs:ns}
}`,us=`vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float diffuse = max(0.0, dot(N, uLight));
  float brightness = uShading.x + uShading.y * diffuse;
  return uColor * brightness * ply;
}`,ds=`uniform vec4 uSilk;
uniform float uStreak;

vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float lit = dot(N, uLight);
  float brightness = (uShading.x + uShading.y * max(0.0, lit)) * ply;
  vec3 shifted = T + uSilk.z * N;
  float shiftedLength = length(shifted);
  shifted = shiftedLength > 1e-6 ? shifted / shiftedLength : T;
  vec3 halfway = uLight + V;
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
    float ratio = angle / max(uStreak, 1e-6);
    streakWindow = exp(-0.69314718056 * ratio * ratio);
  }
  float highlight = uSilk.x * pow(max(sine, 1e-6), uSilk.y) * smoothstep(-0.2, 0.2, lit) * streakWindow;
  return clamp(uColor * brightness * (1.0 - uSilk.w * highlight) + vec3(highlight), 0.0, 1.0);
}`,fs=`uniform vec3 uRubber;

vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float base = uShading.x + uShading.y * max(0.0, dot(N, uLight));
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float highlight = uRubber.x * pow(max(dot(N, halfway), 1e-6), uRubber.y);
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  float rim = uRubber.z * fresnel * base;
  return clamp(uColor * base * ply + vec3(highlight + rim), 0.0, 1.0);
}`,ps=ls(us),ms=`#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}`,hs=ls(ds),gs=ls(us,!0),_s=ls(ds,!0),vs=ls(fs),ys=ls(fs,!0),bs=3,xs=.25,Ss=1.42,Cs=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uWin;
uniform int uTexWidth;
uniform vec2 uViewport;
// ガラス: (照りの鋭さ, 屈折率 η, 線の数, ずれの角)。ここでは線の数(z)だけを使う(fragment と同じ宣言)。
uniform vec4 uGlassB;
flat out int vSegment;

vec4 winAt(int i) {
  return texelFetch(uWin, ivec2(i & ${Vo}, i >> ${Ho}), 0);
}

void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  int k = int(winAt(${bs} * slot + 1).z + 0.5);
  vec4 a0 = winAt(${bs} * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(${bs} * k + ${bs});
  float h = max(a0.z, a1.z) + ${Ss.toFixed(2)};
  vec2 d = a1.xy - a0.xy;
  float l = length(d);
  vec2 u = l > 1e-6 ? d / l : vec2(1.0, 0.0);
  vec2 n = vec2(-u.y, u.x);
  float along = (c == 1 || c == 4 || c == 5) ? l + h : -h;
  float side = (c == 2 || c == 3 || c == 5) ? h : -h;
  vec2 at = a0.xy + along * u + side * n;
  float depth = (float(int(a0.w + 0.5) >> 1) + 1.0) / (uGlassB.z + 2.0);
  gl_Position = vec4(at / uViewport * 2.0 - 1.0, 2.0 * depth - 1.0, 1.0);
  vSegment = k;
}`,ws=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uWin;
uniform sampler2D uPoints;
// P212(issue #413): 線の表(3 つ目の texel = (弧長の全長, 頭の点の番号, 尾の点の番号, 潜りが掛かる印))。針の点の面を引く。
uniform sampler2D uLines;
uniform int uTexWidth;
uniform vec2 uViewport;
uniform mat4 uInvViewProj;
uniform vec4 uEye;
uniform vec3 uLight;
uniform vec3 uColor;
// 撚り: (濃さ, 間隔 × 太さ, 波の強さ, 傾き)。
uniform vec4 uPly;
// 法線の揺らぎ: (溝の深さ, 溝の形, 切れ込みの幅, 1 = 法線の揺らぎ)。
uniform vec4 uPlyNormal;
// ガラス: (色の濃さ tint, 縁の冪, 映り込み, 照りの強さ)。
uniform vec4 uGlass;
// ガラス: (照りの鋭さ, 屈折率 η, 線の数, P120: shift の形のずれの角 rad。trt では 0)。
uniform vec4 uGlassB;
// P118(issue #213、計画 c9 の D6): 分光 (Δη, 2 次の照りの強さ, 幅, P120: 1 = shift の形・0 = trt の形)。
uniform vec4 uGlassC;
flat in int vSegment;
layout(location = 0) out vec4 outAbsorb;
layout(location = 1) out vec4 outReflect;

vec4 winAt(int i) {
  return texelFetch(uWin, ivec2(i & ${Vo}, i >> ${Ho}), 0);
}

vec4 pointAt(int i) {
  return texelFetch(uPoints, ivec2(i & ${Vo}, i >> ${Ho}), 0);
}

bool lastPoint(vec4 texel0) {
  return (int(texel0.w + 0.5) & 1) == 1;
}

${Ko}
// P212・P229(issue #413・#446): 交点 entry が、交点の区間 (i, j)(点・端の球なら i = j)の線の端の針の点の面の外にあるか。
// 門と面は管の VS・縁の帯と同じ needleGateOfLine: 中心は潜りと端の沈めの後の軸の点(窓の texel 2 の xyz。管の VS の center・
// axisAt と同じ点)、届きは needleReach(実効の半径。帯と同じく区間の後の点 j の r)。i か j の中心が門の内の端の面で切る。
bool beyondNeedle(int i, int j, vec3 entry) {
  int line = int(pointAt(3 * i + 1).w + 0.5) >> 1;
  vec4 ci = winAt(${bs} * i + 2);
  vec4 cj = winAt(${bs} * j + 2);
  float reach = needleReach(cj.w);
  for (int k = 0; k < 2; k++) {
    vec4 plane;
    if (!needleGateOfLine(line, k, ci.xyz, reach, plane) && !needleGateOfLine(line, k, cj.xyz, reach, plane)) continue;
    if (beyondFace(plane, entry) > 0.0) return true;
  }
  return false;
}

float circleArea(float x) {
  return 0.5 * (x * sqrt(max(0.0, 1.0 - x * x)) + asin(clamp(x, -1.0, 1.0)));
}

float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < 1e-4) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}

// 区間 (a, b) の画面の距離 − (r(t) + 0.71)。0 以下なら画素は区間の届く内(自分の区間の判定と持ち主の判定で同じ式)。
float reachGap(vec4 a, vec4 b, vec2 q) {
  vec2 d = b.xy - a.xy;
  float l = dot(d, d);
  float t = l > 1e-12 ? clamp(dot(q - a.xy, d) / l, 0.0, 1.0) : 0.0;
  return length(q - (a.xy + t * d)) - (mix(a.z, b.z, t) + 0.71);
}

void main() {
  vec2 q = gl_FragCoord.xy;
  int k = vSegment;
  vec4 k0 = winAt(${bs} * k);
  int code = int(k0.w + 0.5);
  vec4 k1 = (code & 1) == 1 ? k0 : winAt(${bs} * k + ${bs});
  // 自分の区間で d > r(t) + 0.71 なら捨てる(布の下・被覆 0 も discard に統一)。
  if (reachGap(k0, k1, q) > 0.0) discard;
  vec4 range = winAt(${bs} * k + 1);
  int lo = int(range.x + 0.5);
  int hi = int(range.y + 0.5);
  // P139(issue #255): 画素の持ち主は、この線の区間のうち画素が r(t) + 0.71 の内に入る区間の番号の最小。持ち主でない
  // fragment は、安い距離の判定だけで捨てる(重い窓の loop を、区間の長方形の重なりの数だけ回さない)。値は D2 により
  // どの区間の fragment でも同じなので、持ち主が描いても先着が描いても画素は変わらない。画素に入る 2 つの区間は互いの窓に
  // 入る(中点の距離 ≤ 半長 + r + 0.71 の和)ので、持ち主の候補は窓の [lo, k) を見れば足りる。深さの NOTEQUAL は残す。
  // 近い区間ほど画素に入りやすいので、k − 1 から lo へ向けて見る(「k より小さい番号で入るものがあるか」は向きに依らない)。
  for (int j = k - 1; j >= lo; j--) {
    vec4 a = winAt(${bs} * j);
    vec4 b = lastPoint(a) ? a : winAt(${bs} * j + ${bs});
    if (reachGap(a, b, q) <= 0.0) discard;
  }
  // 窓の中で d − r(和集合の符号つきの距離)が最小の区間 m。端の点は区間に依らず同じ値になるよう、clamp した所は点そのものを使う。
  int m = k;
  float tm = 0.0;
  float dm = 0.0;
  float rm = 1.0;
  vec2 off = vec2(1.0, 0.0);
  float best = 1e30;
  // P123: s(厚み)は窓の中の d / r の最小(連続)。d − r が最小の区間の d / r は、遠近で r が点ごとに違うと区間の切り替わりで跳ぶ。
  // r が線の中で同じなら(fov 0)、d / r の最小の区間は d − r の最小の区間と同じ(神託と同じ値)。
  float sMin = 1.0;
  // 画素の視線(近い面の世界の点と、目への向き)。
  vec4 nearH = uInvViewProj * vec4(q / uViewport * 2.0 - 1.0, -1.0, 1.0);
  vec3 origin = nearH.xyz / nearH.w;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - origin : uEye.xyz;
  float toEyeLength = length(toEye);
  vec3 ray = toEyeLength > 1e-9 ? toEye / toEyeLength : vec3(0.0, 0.0, 1.0);
  // P123(issue #221): 見える面は、視線と窓の capsule(区間の円柱 + 両端の点の球)の交点のうち目に最も近いもの。
  // 画面の d − r が最小の区間 m は被覆と s(厚み)にだけ使う。端で糸が布へ立つと、端の近くの区間・点が画面で重なり、
  // m の切り替わりで接線・弧長・軸の点が跳んで扇の線になっていた(画面の距離は高さを知らない)。窓の中の順に依らず同じ値。
  float hitAlong = -1e30;
  int hitPoint = -1;
  int hitSegment = -1;
  float hitT = 0.0;
  // P128(issue #232): 画面の d − r の最小と capsule の交点を、窓の 1 回のループで求める(texel は区間ごとに 1 度だけ読む)。
  // P139: 区間 j の終わりの点の texel は、区間 j + 1 の始まりの点の texel(窓は線の中で連続)。読んだものを次の番へ渡す。
  vec4 aNext = winAt(${bs} * lo);
  vec4 paNext = winAt(${bs} * lo + 2);
  for (int j = lo; j <= hi; j++) {
    vec4 a = aNext;
    vec4 pa = paNext;
    bool jLast = lastPoint(a);
    vec4 b = jLast ? a : winAt(${bs} * j + ${bs});
    vec4 pb = jLast ? pa : winAt(${bs} * j + ${bs} + 2);
    aNext = b;
    paNext = pb;
    vec2 e2d = b.xy - a.xy;
    float e2 = dot(e2d, e2d);
    float tq = e2 > 1e-12 ? clamp(dot(q - a.xy, e2d) / e2, 0.0, 1.0) : 0.0;
    vec2 c = tq <= 0.0 ? a.xy : tq >= 1.0 ? b.xy : a.xy + tq * e2d;
    float r = tq <= 0.0 ? a.z : tq >= 1.0 ? b.z : mix(a.z, b.z, tq);
    vec2 o = q - c;
    float d = length(o);
    sMin = min(sMin, d / max(r, 1e-6));
    if (d - r < best) {
      best = d - r;
      m = j;
      tm = tq;
      dm = d;
      rm = r;
      off = o;
    }
    // P139(issue #255): 視線の交点を解かずに済む区間を、3 次元の式だけで間引く(画面の近似は使わない)。
    // 区間 j の capsule(軸の円柱 + 点 j・j + 1 の球)は、中点 C を中心にした半径 R = 半長 + max(半径) の球に入る
    // (capsule の点 P は、軸の点 A から最大の半径の内。|A − C| ≤ 半長)。
    // - 視線がその球に当たらないなら、円柱にも、点 j・j + 1 の球にも当たらない。
    // - 当たる点 P の視線の上の位置 dot(P − origin, ray) は、視線がその球に入る点の位置(球の交点のうち目に近い方)を越えない。
    //   それがいまの最も手前の交点(hitAlong)以下なら、この区間・点の交点は勝たない(勝つのは厳密に大きいときだけ)。
    // どちらも丸めの分だけ緩く(解く側へ)取る。何を解くかは loop の順に依るが、残る交点(最大)は順に依らず同じ。
    // 点の球は、その点から始まる区間の番で 1 度だけ解く(窓の最後の区間の終わりの点だけは、その区間の番で解く)。
    // 点 j の球は区間 j の包む球に入るので、上の間引きで落ちるのは、当たらない・勝たない球だけである。
    float maxR = max(pa.w, pb.w);
    vec3 boundC = 0.5 * (pa.xyz + pb.xyz);
    float boundR = (0.5 * length(pb.xyz - pa.xyz) + maxR) * 1.001 + 1e-4;
    vec3 boundO = origin - boundC;
    float boundB = dot(boundO, ray);
    float boundD = boundB * boundB - (dot(boundO, boundO) - boundR * boundR);
    if (boundD < 0.0) continue;
    if (-boundB + sqrt(boundD) + 1e-3 <= hitAlong) continue;
    for (int e = 0; e < 2; e++) {
      if (e == 1 && (jLast || j < hi)) break;
      vec4 pe = e == 0 ? pa : pb;
      vec3 oc = origin - pe.xyz;
      float bq = dot(oc, ray);
      float dq = bq * bq - (dot(oc, oc) - pe.w * pe.w);
      if (dq >= 0.0) {
        float al = -bq + sqrt(dq);
        if (al > hitAlong) {
          hitAlong = al;
          hitPoint = j + e;
          hitSegment = -1;
        }
      }
    }
    if (jLast) continue;
    vec3 axis = pb.xyz - pa.xyz;
    float axis2 = dot(axis, axis);
    if (axis2 <= 1e-12) continue;
    vec3 ta = axis * inversesqrt(axis2);
    vec3 offsetAcross = (origin - pa.xyz) - dot(origin - pa.xyz, ta) * ta;
    vec3 rayAcross = ray - dot(ray, ta) * ta;
    float qa = dot(rayAcross, rayAcross);
    if (qa <= 1e-12) continue;
    float qb = dot(offsetAcross, rayAcross);
    // 半径は区間の中で線形。中ほどの半径で解き、交点の t の半径で 1 度解き直す。
    float rr = 0.5 * (pa.w + pb.w);
    float tj = -1.0;
    float al = 0.0;
    bool ok = false;
    for (int it = 0; it < 2; it++) {
      float disc = qb * qb - qa * (dot(offsetAcross, offsetAcross) - rr * rr);
      ok = disc >= 0.0;
      if (!ok) break;
      al = (-qb + sqrt(disc)) / qa;
      tj = dot(origin + al * ray - pa.xyz, axis) / axis2;
      // P139: 両端の半径が同じなら、解き直しても同じ半径(中ほどの半径のまま)。
      if (pa.w == pb.w) break;
      rr = mix(pa.w, pb.w, clamp(tj, 0.0, 1.0));
    }
    if (ok && tj >= 0.0 && tj <= 1.0 && al > hitAlong) {
      hitAlong = al;
      hitPoint = -1;
      hitSegment = j;
      hitT = tj;
    }
  }
  // 被覆(画素から m への最近点の向きで、台形の分布の面積。D2)。
  vec2 dir = dm > 1e-6 ? abs(off / dm) : vec2(1.0, 0.0);
  float coverage = pixelBelow(rm - dm, max(dir.x, dir.y), min(dir.x, dir.y));
  if (coverage <= 0.0) discard;
  vec4 m0 = winAt(${bs} * m);
  bool mLast = lastPoint(m0);
  int endPoint = (tm <= 0.0 || mLast) ? m : tm >= 1.0 ? m + 1 : -1;
  vec3 entry;
  vec3 axisPoint;
  vec3 T;
  float arc;
  float rw;
  bool hit = hitPoint >= 0 || hitSegment >= 0;
  // 線の端の点の球の、外へ向く向き(線の内の点・区間では 0。点 1 つの線では全体を球にする印 capWhole)。
  vec3 capOut = vec3(0.0);
  bool capWhole = false;
  if (hitPoint >= 0) {
    vec4 ae = winAt(${bs} * hitPoint + 2);
    rw = ae.w;
    entry = origin + hitAlong * ray;
    axisPoint = ae.xyz;
    T = pointAt(3 * hitPoint + 1).xyz;
    arc = pointAt(3 * hitPoint).w;
    bool isLast = lastPoint(winAt(${bs} * hitPoint));
    bool isFirst = hitPoint == 0 || lastPoint(winAt(${bs} * hitPoint - ${bs}));
    if (isFirst && isLast) {
      capWhole = true;
    } else if (isFirst || isLast) {
      vec3 inner = winAt(${bs} * (isLast ? hitPoint - 1 : hitPoint + 1) + 2).xyz;
      capOut = dot(T, ae.xyz - inner) < 0.0 ? -T : T;
    }
  } else if (hitSegment >= 0) {
    vec4 a0 = winAt(${bs} * hitSegment + 2);
    vec4 a1 = winAt(${bs} * hitSegment + ${bs} + 2);
    rw = mix(a0.w, a1.w, hitT);
    entry = origin + hitAlong * ray;
    axisPoint = mix(a0.xyz, a1.xyz, hitT);
    T = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitSegment + 4).xyz, hitT);
    arc = mix(pointAt(3 * hitSegment).w, pointAt(3 * hitSegment + 3).w, hitT);
  } else if (endPoint >= 0) {
    // 端: 点を中心にした半径 r の球と視線の交点(目に近い方)。T・弧長・r はその点のもの。
    vec4 ae = winAt(${bs} * endPoint + 2);
    rw = ae.w;
    vec3 oc = origin - ae.xyz;
    float bq = dot(oc, ray);
    float dq = bq * bq - (dot(oc, oc) - rw * rw);
    entry = origin + (dq >= 0.0 ? -bq + sqrt(dq) : -bq) * ray;
    axisPoint = ae.xyz;
    T = pointAt(3 * endPoint + 1).xyz;
    arc = pointAt(3 * endPoint).w;
  } else {
    // 区間の内: 区間の軸のまわりの半径 r の円柱と視線の交点(目に近い方。当たらなければ軸に最も近づく点)。
    vec4 a0 = winAt(${bs} * m + 2);
    vec4 a1 = winAt(${bs} * m + ${bs} + 2);
    rw = mix(a0.w, a1.w, tm);
    vec3 axis = a1.xyz - a0.xyz;
    float axisLength = length(axis);
    vec3 tangentAxis = axisLength > 1e-9 ? axis / axisLength : vec3(1.0, 0.0, 0.0);
    vec3 offset = origin - a0.xyz;
    vec3 offsetAcross = offset - dot(offset, tangentAxis) * tangentAxis;
    vec3 rayAcross = ray - dot(ray, tangentAxis) * tangentAxis;
    float qa = dot(rayAcross, rayAcross);
    float qb = dot(offsetAcross, rayAcross);
    float qc = dot(offsetAcross, offsetAcross) - rw * rw;
    float along = 0.0;
    if (qa > 1e-12) {
      float disc = qb * qb - qa * qc;
      along = disc >= 0.0 ? (-qb + sqrt(disc)) / qa : -qb / qa;
    }
    entry = origin + along * ray;
    axisPoint = a0.xyz + dot(entry - a0.xyz, tangentAxis) * tangentAxis;
    T = mix(pointAt(3 * m + 1).xyz, pointAt(3 * m + 4).xyz, tm);
    arc = mix(pointAt(3 * m).w, pointAt(3 * m + 3).w, tm);
  }
  // 布の切り口: 交点が布の面(z = 0)より下なら書かない。
  if (entry.z < 0.0) discard;
  // P212: 針の点の面の外の交点も書かない(管の環・縁の帯の寄せと同じ面。糸の見える端を針の点で終える)。
  int needleI = hitPoint >= 0 ? hitPoint : hitSegment >= 0 ? hitSegment : endPoint >= 0 ? endPoint : m;
  int needleJ = hitPoint >= 0 || endPoint >= 0 && hitSegment < 0 || lastPoint(winAt(${bs} * needleI)) ? needleI : needleI + 1;
  if (beyondNeedle(needleI, needleJ, entry)) discard;
  float tangentLength = length(T);
  T = tangentLength > 1e-9 ? T / tangentLength : vec3(1.0, 0.0, 0.0);
  vec3 eyeVec = uEye.w > 0.5 ? uEye.xyz - entry : uEye.xyz;
  float eyeLength = length(eyeVec);
  vec3 V = eyeLength > 1e-9 ? eyeVec / eyeLength : vec3(0.0, 0.0, 1.0);
  vec3 side = cross(V, T);
  float sideLength = length(side);
  vec3 across = sideLength > 1e-9 ? side / sideLength : vec3(0.0);
  // s = d_m / r_px,m(画素の中心)。符号は交点が軸のどちら側か(T の符号と打ち消し合い、法線に効かない)。
  float s = sMin;
  float sSigned = dot(entry - axisPoint, across) < 0.0 ? -s : s;
  // 法線: 画素が覆う断面の区間 [s0, s1] で円の法線を平均する(縁の帯と同じ式)。
  vec3 front = V - dot(V, T) * T;
  float frontLength = length(front);
  front = frontLength > 1e-9 ? front / frontLength : V;
  float inv = 1.0 / max(rm, 1e-6);
  float s0 = clamp(sSigned - 0.5 * inv, -1.0, 1.0);
  float s1 = clamp(sSigned + 0.5 * inv, -1.0, 1.0);
  float sMean = 0.5 * (s0 + s1);
  float frontMean = s1 - s0 > 1e-4
    ? (circleArea(s1) - circleArea(s0)) / (s1 - s0)
    : sqrt(max(0.0, 1.0 - sMean * sMean));
  vec3 N = normalize(sMean * across + frontMean * front);
  // P123: 交点があれば、法線は交点の面から出す。断面の式は、球の蓋では軸の延長線を挟んで符号が反転し(sSigned)、
  // 糸が視線に沿うと across・front が定まらないため、交点の無い縁(被覆の外側の画素)だけに使う。
  // - 区間の円柱・線の内の点の球: 軸の点から交点への向き g を、補った接線 T に垂直へ射影する(滑らかな法線)。
  //   g そのもの(区間の軸に垂直)では、折れ線の区間ごとに法線の向きが変わり、糸が視線に沿う所で区間ごとの縞(段)になる。
  //   円柱の t = 1 と次の点の球、点の球と次の円柱の t = 0 は、同じ g と同じ T なので同じ法線になる。
  // - 線の端の点の球: 外へ向く半球(g·T_外 > 0)は g(丸い蓋)。境(g·T = 0)で射影と同じ値になる。
  // - 画素の平均: 面の法線 n を視線 V と、V に垂直な向き dir に分け(σ = |n − (n·V)V|)、断面の式と同じく σ ± 0.5 / r で
  //   円の法線を平均する(輪郭の画素で N·V が 0 へ落ちない)。T ⊥ V の円柱では断面の式と同じ値(σ = s、dir = ±across、V = front)。
  vec3 radial = entry - axisPoint;
  float radialLength = length(radial);
  if (hit && radialLength > 1e-9) {
    vec3 g = radial / radialLength;
    vec3 gp = g - dot(g, T) * T;
    float gpLength = length(gp);
    vec3 n = (capWhole || dot(g, capOut) > 0.0 || gpLength < 1e-6) ? g : gp / gpLength;
    vec3 nPerp = n - dot(n, V) * V;
    float sigma = min(length(nPerp), 1.0);
    vec3 dir = sigma > 1e-6 ? nPerp / length(nPerp) : vec3(0.0);
    float g0 = clamp(sigma - 0.5 * inv, -1.0, 1.0);
    float g1 = clamp(sigma + 0.5 * inv, -1.0, 1.0);
    float gMean = 0.5 * (g0 + g1);
    float gFront = g1 - g0 > 1e-4
      ? (circleArea(g1) - circleArea(g0)) / (g1 - g0)
      : sqrt(max(0.0, 1.0 - gMean * gMean));
    N = normalize(gMean * dir + gFront * V);
  }
  float acrossN = dot(N, across);
  float ply = 1.0;
  if (uPlyNormal.w > 0.5) {
    float plyPhase = 6.28318530718 * (arc / max(uPly.y, 1e-6) + uPly.w * acrossN);
    float plySlopeH;
    if (uPlyNormal.y < 0.5) {
      plySlopeH = -0.5 * cos(plyPhase);
    } else {
      float plyU = fract(plyPhase / 6.28318530718 - 0.25);
      if (uPlyNormal.y < 1.5) {
        float plyHalf = max(0.5 * uPlyNormal.z, 1e-6);
        float plyD = min(plyU, 1.0 - plyU);
        plySlopeH = plyD < plyHalf ? (plyU < 0.5 ? 1.0 : -1.0) / (plyHalf * 6.28318530718) : 0.0;
      } else {
        float plyX = 2.0 * plyU - 1.0;
        plySlopeH = -plyX / (3.14159265359 * sqrt(max(1.0 - plyX * plyX, 1e-6)));
      }
    }
    vec3 aroundDir = across - dot(across, N) * N;
    float aroundLength = length(aroundDir);
    aroundDir = aroundLength > 1e-6 ? aroundDir / aroundLength : vec3(0.0);
    float cosAround = sqrt(max(0.0, 1.0 - acrossN * acrossN));
    vec3 phaseGrad = T / max(uPly.y, 1e-6) + aroundDir * (uPly.w * cosAround / max(rw, 1e-6));
    float phaseGradLength = length(phaseGrad);
    vec3 grooveDir = phaseGradLength > 1e-9 ? phaseGrad / phaseGradLength : vec3(0.0);
    float plyTilt = clamp(uPly.x * uPly.z * uPlyNormal.x * plySlopeH, -${ss}, ${ss});
    N = normalize(N - plyTilt * grooveDir);
  } else {
    float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (arc / max(uPly.y, 1e-6) + uPly.w * acrossN));
    ply = 1.0 - uPly.x * uPly.z * plyWave;
  }
  // 透過(Beer–Lambert。厚み 2r√(1 − s²) / 2r)と縁(Schlick)。定義域の守り: η は max(·, 1e-3)。
  float thick = sqrt(max(0.0, 1.0 - s * s));
  vec3 transmit = pow(max(uColor, vec3(1e-3)), vec3(uGlass.x * thick)) * ply;
  float eta = max(uGlassB.y, 1e-3);
  float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uGlass.y, 1e-3)), 0.0, 1.0);
  vec3 factor = transmit * (1.0 - fresnel);
  outAbsorb = vec4(-log(max(mix(vec3(1.0), factor, coverage), vec3(1e-6))), 0.0);
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-9 ? halfway / halfwayLength : V;
  float lit = dot(N, uLight);
  float highlight = uGlass.w * pow(max(dot(N, halfway), 0.0), max(uGlassB.x, 1e-3)) * smoothstep(-0.05, 0.05, lit);
  // P118(D6): 2 次の照り(TRT。円柱の中で 1 回反射して戻る光)。軸に垂直な面へ V・L・N を射影し、
  // 衝突係数 h = sin γi、光へ向かう方位 2γi − 4γt(sin γt = h / η_c)を channel ごとの η_c でずらす。1 次の照りは白のまま。
  vec3 second = vec3(0.0);
  if (uGlassC.y != 0.0 && uGlassC.w > 0.5) {
    // P120(issue #217、c7 の D6 の形): 2 次の照りの山を断面の向き(T × N)に角 shift だけずらし、R・G・B で
    // shift − Δ・shift・shift + Δ(Δ = 分光を rad として読む)。山は halfway との角の Gauss(幅 = 2 次の照りの幅)。
    vec3 sideRaw = cross(T, N);
    float sideLength = length(sideRaw);
    if (sideLength > 1e-6) {
      vec3 sideN = sideRaw / sideLength;
      vec3 offs = vec3(uGlassB.w) + uGlassC.x * vec3(-1.0, 0.0, 1.0);
      // channel ごとに nc = N cos(a) + sideN sin(a)(N ⊥ sideN なので単位)。dot(nc, halfway) を展開して書く。
      vec3 cosH = dot(N, halfway) * cos(offs) + dot(sideN, halfway) * sin(offs);
      vec3 ang = acos(clamp(cosH, -1.0, 1.0));
      float width2 = max(uGlassC.z * uGlassC.z, 1e-8);
      vec3 lobe = exp(-ang * ang / width2);
      second = uGlassC.y * lobe * smoothstep(-0.05, 0.05, lit) * (1.0 - fresnel) * pow(max(uColor, vec3(1e-3)), vec3(2.0 * uGlass.x));
    }
  } else if (uGlassC.y != 0.0) {
    vec3 vAcross = V - dot(V, T) * T;
    vec3 lAcross = uLight - dot(uLight, T) * T;
    vec3 nAcross = N - dot(N, T) * T;
    float vAcrossLength = length(vAcross);
    float lAcrossLength = length(lAcross);
    float nAcrossLength = length(nAcross);
    if (vAcrossLength > 1e-6 && lAcrossLength > 1e-6 && nAcrossLength > 1e-6) {
      vec3 vp = vAcross / vAcrossLength;
      vec3 lp = lAcross / lAcrossLength;
      vec3 sideP = cross(T, vp);
      float h = clamp(dot(nAcross / nAcrossLength, sideP), -1.0, 1.0);
      float gammaI = asin(h);
      // 光の方位(vp を 0、T × vp を +90° とする)。鏡の反射(p = 0)は 2γi に来る。
      float phiL = atan(dot(lp, sideP), dot(lp, vp));
      vec3 etaC = max(vec3(eta) + uGlassC.x * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
      vec3 gammaT = asin(clamp(vec3(h) / etaC, -1.0, 1.0));
      vec3 diff = vec3(phiL) - (vec3(2.0 * gammaI) - 4.0 * gammaT);
      // 方位の差を [−π, π] へ畳む。
      diff = diff - 6.28318530718 * floor((diff + 3.14159265359) / 6.28318530718);
      float width2 = max(uGlassC.z * uGlassC.z, 1e-8);
      vec3 lobe = exp(-diff * diff / width2);
      float thetaV = asin(clamp(dot(V, T), -1.0, 1.0));
      float thetaL = asin(clamp(dot(uLight, T), -1.0, 1.0));
      float spread = 2.0 * uGlassC.z + 0.3;
      float spread2 = max(spread * spread, 1e-8);
      float sumTheta = thetaV + thetaL;
      float along = exp(-sumTheta * sumTheta / spread2);
      second = uGlassC.y * lobe * along * (1.0 - fresnel) * pow(max(uColor, vec3(1e-3)), vec3(2.0 * uGlass.x));
    }
  }
  outReflect = vec4((vec3(highlight + fresnel * uGlass.z) + second) * coverage, 0.0);
}`,Ts=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,Es=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uAbsorb;
uniform sampler2D uReflect;
uniform int uWhich;
out vec4 outColor;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  outColor = uWhich == 0
    ? vec4(exp(-texelFetch(uAbsorb, at, 0).rgb), 1.0)
    : vec4(texelFetch(uReflect, at, 0).rgb, 1.0);
}`,Ds=`precision highp sampler2D;
`,Os=`    vBlurPx = blurPx;
    return;
  }`,ks=(()=>{if(ts.split(Ds).length!==2||ts.split(Os).length!==2)throw Error(`mesh: the caustic vertex shader anchors are missing`);return ts.replace(Ds,`${Ds}invariant gl_Position;
// P130: 端の均しのつまみ c。
uniform float uCausticBend;
out vec3 vCausticCenter;
out vec3 vCausticTangent;
out vec2 vCausticNormal;
out float vCausticRadius;
out float vCausticBend;
${Bt}`).replace(Os,`    vBlurPx = blurPx;
    // P130: 焦光の varying(点の中心・接線・帯の法線・世界の半径・端の均しの重み)。
    // P212(issue #413): 中心・接線は潜りの後(tuckFrame。切では何も変えない)。帯の法線と前後の影の点は、影の路で潜りの後へ寄せた値。
    vec3 causticAt = fetchPoint(p * 3).xyz;
    vec3 causticT = fetchPoint(p * 3 + 1).xyz;
    vec4 causticU4 = fetchPoint(p * 3 + 2);
    vec3 causticU = causticU4.xyz;
    float causticMark = causticU4.w;
    tuckFrame(p, effectiveRadius(causticAt), causticAt, causticT, causticU, causticMark);
    vCausticCenter = causticAt;
    vCausticTangent = causticT;
    vCausticNormal = s.zw;
    vCausticRadius = r;
    vCausticBend = causticBendWeight(shadowA, s.xy, shadowC, r, uCausticBend);
    return;
  }`)})(),As=0,js=1,Ms=`// P133: channel ごとの η_c。
vec3 causticEtaRGB() {
  return vec3(uCausticOptics.x) + uCausticDispersion * vec3(-1.0, 0.0, 1.0);
}
vec3 causticExposureRGB(float bend, float wide, float thin) {
  return causticExposureFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
vec3 causticUntouchedRGB(float wide, float thin) {
  return causticUntouchedFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}`,Ns=`// P131: 帯の画素の光の倍率 E を η で 1 度数える(P130 の路)。
vec3 causticExposureEta(float eta, float bend, float wide, float thin) {
  return causticExposure(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, eta, uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
// P131: MIN の target に書かれなかった画素の一様の値を η で 1 度数える。
vec3 causticUntouchedEta(float eta, float wide, float thin) {
  return causticUntouched(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, eta, uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
// P131: 焦光の分光。Δη = 0 は η の 1 度(uniform の分岐)、Δη ≠ 0 は channel c を η_c = η + Δη·(−1, 0, 1)_c で
// 回した値の c 成分(P120 の shift は影に掛けない)。
vec3 causticExposureRGB(float bend, float wide, float thin) {
  float eta = uCausticOptics.x;
  float de = uCausticDispersion;
  if (de == 0.0) return causticExposureEta(eta, bend, wide, thin);
  return vec3(
    causticExposureEta(eta - de, bend, wide, thin).r,
    causticExposureEta(eta, bend, wide, thin).g,
    causticExposureEta(eta + de, bend, wide, thin).b);
}
vec3 causticUntouchedRGB(float wide, float thin) {
  float eta = uCausticOptics.x;
  float de = uCausticDispersion;
  if (de == 0.0) return causticUntouchedEta(eta, wide, thin);
  return vec3(
    causticUntouchedEta(eta - de, wide, thin).r,
    causticUntouchedEta(eta, wide, thin).g,
    causticUntouchedEta(eta + de, wide, thin).b);
}`,Ps=e=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
// P130: 0 = MIN(光の倍率を target へ)、1 = COMPOSE(target を読んで既定の framebuffer へ)。
uniform int uCausticPhase;
// 光源への向き。
uniform vec3 uCausticLight;
// (η, tint, 焦光の強さ g, τ ≡ 0 の口)。
uniform vec4 uCausticOptics;
// 糸の色(τ の吸収)。
uniform vec3 uCausticColor;
// 区画の数 K。
uniform int uCausticSamples;
// (κ, κ′)。明るい側は κ、暗い側は κ′。
uniform vec2 uCausticKappa;
// 布の色(rgba)。
uniform vec4 uCausticCloth;
/** P247: stencil 内へ刷りの布色を重ねるときの不透明度。通常の COMPOSE は 1。 */
uniform float uCausticOpacity;
uniform sampler2D uCausticDark;
uniform sampler2D uCausticBright;
// P131(issue #237): 分光の Δη(P118 の glassDispersion)。channel ごとの η_c = η + Δη·(−1, 0, 1)(r・g・b)。0 なら 1 channel の道。
uniform float uCausticDispersion;

in float vAcrossPx;
in float vRadiusPx;
in float vBlurPx;
in vec3 vCausticCenter;
in vec3 vCausticTangent;
in vec2 vCausticNormal;
in float vCausticRadius;
in float vCausticBend;
layout(location = 0) out vec4 outDark;
layout(location = 1) out vec4 outBright;

${Tt}
${e?Rt:zt}
${e?Ns:Ms}
void main() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  if (uCausticPhase == ${js}) {
    ivec2 at = ivec2(gl_FragCoord.xy);
    vec4 dark = texelFetch(uCausticDark, at, 0);
    vec4 bright = texelFetch(uCausticBright, at, 0);
    vec3 d = dark.rgb;
    vec3 b = -bright.rgb;
    if (all(equal(dark.rgb, vec3(1.0))) && all(equal(bright.rgb, vec3(-1.0)))) {
      // 画素の中心が strip の外で、標本の一部だけが覆われる画素(MIN の単 sample の target に書かれない)は、その場の被覆の一様の値で補う
      // (τ ≡ 0 の口では今の影と同じ値)。
      causticFrame(vCausticCenter, vCausticTangent, vCausticRadius, uCausticLight, vCausticNormal);
      vec3 E = causticUntouchedRGB(wide, thin);
      d = min(E, vec3(1.0));
      b = max(E, vec3(1.0));
    }
    vec3 lit = 1.0 - uCausticKappa.y * (1.0 - d) + uCausticKappa.x * uCausticOptics.z * (b - 1.0);
    outDark = vec4(uCausticCloth.rgb * lit * uCausticOpacity, uCausticCloth.a * uCausticOpacity);
    outBright = vec4(0.0);
    return;
  }
  causticFrame(vCausticCenter, vCausticTangent, vCausticRadius, uCausticLight, vCausticNormal);
  vec3 E = causticExposureRGB(clamp(vCausticBend, 0.0, 1.0), wide, thin);
  outDark = vec4(min(E, vec3(1.0)), 1.0);
  outBright = vec4(-max(E, vec3(1.0)), -1.0);
}`,Fs=new Float32Array([1,1,1,1]),Is=new Float32Array([-1,-1,-1,-1]),Ls=new Map;function Rs(e){let t=Ls.get(e);if(t)return t;let n,r=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(r)n=[Number.parseInt(r[1],16)/255,Number.parseInt(r[2],16)/255,Number.parseInt(r[3],16)/255,1];else{let t=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i.exec(e);if(t)n=[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255,t[4]===void 0?1:Number(t[4])];else if(typeof document<`u`){let t=document.createElement(`canvas`).getContext(`2d`);if(t){t.fillStyle=`#000000`,t.fillStyle=e;let r=String(t.fillStyle);r!==e&&(n=Rs(r))}}}let i=n??[0,0,0,1];return Ls.set(e,i),i}function zs(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Unable to create a WebGL shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`mesh shader: ${t??``}`)}return r}function Bs(e,t,n,r=ts){let i=e.createProgram();if(!i)throw Error(`Unable to create a WebGL program`);let a=[];try{if(a.push(zs(e,e.VERTEX_SHADER,r)),e.attachShader(i,a[0]),a.push(zs(e,e.FRAGMENT_SHADER,t)),e.attachShader(i,a[1]),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`mesh program: ${e.getProgramInfoLog(i)??``}`);n?.push(...a)}catch(t){for(let t of a)e.deleteShader(t);throw e.deleteProgram(i),t}return i}function Vs(e,t){let n=[],r=[];try{for(let i of t)n.push(Bs(e,i,r));return n}catch{for(let t of r)e.deleteShader(t);for(let t of n)e.deleteProgram(t);return null}}function Hs(e,t,n=ts){return Or(e,n,t,t=>e.linkProgram(t))}function Us(e,t,n,r){let i,a,o=``,s=()=>i===void 0&&a!==void 0,c=()=>{if(i!==void 0)return i;if(!Er(e))return i=r(),i;a??=t.map(([t,n])=>jr(e,{start:()=>Hs(e,t,n),adopt:e=>e,sync:()=>null,failed:e=>{o||=e}}));let s=a.map(e=>e.poll());if(!s.some(e=>e===void 0)){if(s.some(e=>e===null)){for(let t of s)t&&e.deleteProgram(t);return i=null,i}return i=n(s),i}};return{poll:c,pending:s,settle:()=>(s()&&c(),!s()),error:()=>o}}var Ws={points:`uPoints`,shadowPoints:`uShadowPoints`,lines:`uLines`,texWidth:`uTexWidth`,sides:`uSides`,mode:`uMode`,viewProj:`uViewProj`,pixelScale:`uPixelScale`,radius:`uRadius`,widen:`uWiden`,minRadius:`uMinRadius`,plane:`uPlane`,light:`uLight`,color:`uColor`,shading:`uShading`,shadowColor:`uShadowColor`,fillAlpha:`uFillAlpha`,ply:`uPly`,eye:`uEye`,fringe:`uFringe`,viewport:`uViewport`,ribbonPass:`uRibbonPass`,cloth:`uCloth`,silk:`uSilk`,streak:`uStreak`,penumbra:`uPenumbra`,tuck:`uTuck`,shadowSplit:`uShadowSplit`,shadowPiece:`uShadowPiece`,orderTex:`uOrderTex`,orderRow0:`uOrderRow0`,remapP:`uRemapP`};function Gs(e,t){let n={};for(let r of Object.keys(Ws))n[r]=e.getUniformLocation(t,Ws[r]);return{program:t,u:n}}function X(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function Ks(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);return e.forEach((e,n)=>{e.center.forEach((s,c)=>{let l=t[n]+c;r[l*3]=s.x,r[l*3+1]=s.y,r[l*3+2]=s.z,i[l*2]=e.shadow[c].x,i[l*2+1]=e.shadow[c].y,a[l*2]=e.normal[c].x,a[l*2+1]=e.normal[c].y,o[l]=e.lightSide[c]})}),{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}function qs(e,t,n,r,i,a){let o=e.fov>0?e.eye/e.near:1;return Wa(Math.max(n/2*t*o*r+i,a))}var Js=new Float64Array;function Ys(e,t,n){let r=e.center;Js.length<e.count&&(Js=new Float64Array(e.count));for(let i=0;i<e.count;i+=1){let a=e.start[i],o=e.start[i+1],s=0;for(let e=a;e<o;e+=1)s+=t[2]*r[e*3]+t[6]*r[e*3+1]+t[10]*r[e*3+2];Js[i]=o>a?s/(o-a):0,n[i]=i}let i=(t,n)=>{let i=e.start[t],a=e.start[t+1]-1;return n<3?r[i*3+n]:n<6?r[a*3+n-3]:a-i};n.subarray(0,e.count).sort((e,t)=>{let n=Js[e]-Js[t];if(n!==0)return n;for(let n=0;n<7;n+=1){let r=i(e,n)-i(t,n);if(r!==0)return r}return 0})}var Xs=new Float64Array,Zs=new Float64Array,Qs=new Float64Array,$s=new Uint8Array,ec=new Uint8Array,tc=new Float64Array(16);function nc(e,t,n,r,i,a,o,s,c){let l=n-e,u=r-t,d=i-n,f=a-r,p=Math.sqrt(l*l+u*u),m=Math.sqrt(d*d+f*f);if(s||c)return(s?m:p)<.5;if(p<.5||m<.5)return!0;let h=Math.abs(l*f-u*d)/(p*m);return(l*d+u*f)/(p*m)<0||o*h>.5*Math.min(p,m)}function rc(e,t,n,r,i,a){let o=e.start[e.count]??0;Zs.length<o&&(Xs=new Float64Array(o*2),Zs=new Float64Array(o),Qs=new Float64Array(o),$s=new Uint8Array(o),ec=new Uint8Array(o));let s=r.view,c=r.proj,l=tc;for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=c[r*4+t]*s[e*4+r];l[e*4+t]=n}let u=l[0],d=l[1],f=l[3],p=l[4],m=l[5],h=l[7],g=l[8],_=l[9],v=l[11],y=l[12],b=l[13],x=l[15],S=i.pixelScale,C=i.radius,w=i.widen,T=i.minRadius,E=i.fringe,D=.5*i.viewportW,O=.5*i.viewportH,k=Xs,A=Zs,j=i.tuck!==void 0&&i.tuck>0?i.tuck:0;for(let n=0,r=0;n<o;n+=1,r+=12){let i=t[r],o=t[r+1],s=t[r+2],c=f*i+h*o+v*s+x,l=S/(c>1e-6?c:1e-6),M=l>0?Math.max(C*l+w,T)/l:C,N=t[r+11],P=t[r+4],F=t[r+5],I=t[r+6];if(j>0){let n=t[r+7],i=t[r+3],a=e.start[n+1],o=a-e.start[n]>=3?t[(a-1)*12+3]:0,c=o-i,l=i<=c?i:c,u=i<=c?1:-1,d=qr(M,j,o),f=Jr(l,M,d);if(f>0){s-=f;let e=Qr(P,F,I,Yr(l,M,d),u);P=e[0],F=e[1],I=e[2],N!==0&&(N=N<0?-1:1)}else N!==0&&t[(a-1)*12+3]>0&&(N=N<0?-1:1)}if(N!==0){let e=(N<0?1-Math.abs(N):Math.abs(N)-1)*M;i+=e*P,o+=e*F,s+=e*I}a&&(a[n*4]=i,a[n*4+1]=o,a[n*4+2]=s,a[n*4+3]=M);let ee=f*i+h*o+v*s+x,L=ee>1e-6?ee:1e-6;k[n*2]=((u*i+p*o+g*s+y)/L+1)*D,k[n*2+1]=((d*i+m*o+_*s+b)/L+1)*O,A[n]=S/L*M+E}let M=Qs,N=$s,P=ec;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1],o=a-i>=2;for(let e=i;e<a;e+=1){let t=e===i,n=e===a-1,r=t?e:e-1,s=n?e:e+1;N[e]=o&&nc(k[r*2],k[r*2+1],k[e*2],k[e*2+1],k[s*2],k[s*2+1],A[e],t,n)?1:0,M[e]=t?0:M[e-1]+Math.hypot(k[e*2]-k[r*2],k[e*2+1]-k[r*2+1])}let s=-1/0;for(let e=i;e<a;e+=1)N[e]&&(s=Math.max(s,M[e]+A[e])),P[e]=+(M[e]<=s);let c=1/0;for(let e=a-1;e>=i;--e){let n=e===a-1?e:e+1;N[n]&&(c=Math.min(c,M[n]-A[n]));let i=P[e]===1||M[n]>=c;t[e*12+7]=2*r+ +!!i}let l=r*4*Lo;if(o){n[l]=k[i*2],n[l+1]=k[i*2+1],n[l+2]=k[(i+1)*2],n[l+3]=k[(i+1)*2+1],n[l+4]=k[(a-1)*2],n[l+5]=k[(a-1)*2+1],n[l+6]=k[(a-2)*2],n[l+7]=k[(a-2)*2+1],n[l+8]=t[(a-1)*12+3],n[l+9]=i,n[l+10]=a-1,n[l+11]=+(j>0);for(let e=0;e<2;e+=1){let r=e===0?i:a-1,o=e===0?i+1:a-2,s=t[r*12],c=t[r*12+1],u=s-t[o*12],d=c-t[o*12+1],f=Math.hypot(u,d),p=l+12+4*e;j>0&&f>0?(n[p]=s,n[p+1]=c,n[p+2]=u/f,n[p+3]=d/f):n.fill(0,p,p+4)}}else n.fill(0,l,l+20)}}function ic(e,t){let n=typeof t==`number`&&Number.isFinite(t)&&t>0?t/2:0;if(n===0)return new Float32Array;let r=Math.max(8,Math.min(64,Math.ceil(Math.PI/Math.acos(Math.max(-1,1-.05/n))))),i=[],a=[];for(let e=0;e<=r;e+=1)a.push(Math.cos(2*Math.PI*e/r),Math.sin(2*Math.PI*e/r));for(let t of e){let e=t.points,o=Math.floor(e.length/2);for(let t=0;t<o;t+=1){let o=e[2*t],s=e[2*t+1];if(Number.isFinite(o)&&Number.isFinite(s))for(let e=0;e<r;e+=1)i.push(o,s,o+n*a[2*e],s+n*a[2*e+1],o+n*a[2*e+2],s+n*a[2*e+3])}let s=t.closed&&o>2?o:o-1;for(let t=0;t<s;t+=1){let r=(t+1)%o,a=e[2*t],s=e[2*t+1],c=e[2*r],l=e[2*r+1],u=Math.hypot(c-a,l-s);if(!(u>0)||!Number.isFinite(u))continue;let d=-(l-s)/u*n,f=(c-a)/u*n;i.push(a+d,s+f,c+d,l+f,c-d,l-f,a+d,s+f,c-d,l-f,a-d,s-f)}}return Float32Array.from(i)}function ac(e,t){let n=e.getContext(`webgl2`,{antialias:!0,depth:!0,stencil:!0,preserveDrawingBuffer:!0});if(!n)throw Error(`WebGL2 context is unavailable`);let r=si(n,ai.points),i=si(n,ai.shadow),a=si(n,ai.lines),o=si(n,ai.glassWindow),s=si(n,ai.glassAbsorb),c=si(n,ai.glassReflect),l=t.nonBlockingPrograms===!0;l||Dr(n);let u=[],d=(e,t,r)=>{let i=Us(n,e,t,r);return u.push(i),i},f=d([[ps],[gs],[ms]],e=>e.map(e=>Gs(n,e)),()=>[Gs(n,Bs(n,ps)),Gs(n,Bs(n,gs)),Gs(n,Bs(n,ms))]),p,m,h,g=!1,_=()=>{if(g)return!0;let e=f.poll();if(e===void 0)return!1;if(e===null)throw Error(`mesh ${f.error()}`);return[p,m,h]=e,g=!0,!0};_();let v,y=`#version 300 es
precision highp float;
uniform vec4 uColor;
out vec4 outColor;
void main() {
  outColor = vec4(uColor.rgb * uColor.a, uColor.a);
}`,b=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPosition;
uniform mat4 uViewProj;
uniform vec2 uOffset;
uniform int uCover;
uniform int uClampZ;
void main() {
  if (uCover == 1) {
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
  } else {
    // P263(issue #504): 刷りの点は糸と同じ世界の座標(頁の CSS px)の布の面 z = 0 に置き、糸と同じ写しで clip へ。
    // 布の面は場面の深さの範囲(糸の見積もり)を越えて広がる。深さの検査は切っているので、z で切らない(depth clamp か、無ければ寄せる)。
    vec4 clip = uViewProj * vec4(aPosition + uOffset, 0.0, 1.0);
    if (uClampZ == 1) clip.z = clamp(clip.z, -clip.w, clip.w);
    gl_Position = clip;
  }
}`,x=d([[y,b]],e=>e[0],()=>Bs(n,y,void 0,b)),S=()=>{if(v)return v;let e=x.poll();if(e===void 0)return;if(e===null)throw Error(`mesh ${x.error()}`);let t=n.createVertexArray(),r=n.createBuffer();if(!t||!r)throw Error(`Unable to create print buffers`);return n.bindVertexArray(t),n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindVertexArray(null),v={program:e,vao:t,buffer:r,viewProj:n.getUniformLocation(e,`uViewProj`),offset:n.getUniformLocation(e,`uOffset`),clampZ:n.getUniformLocation(e,`uClampZ`),depthClamp:(()=>{let e=n.getExtension(`EXT_depth_clamp`);return typeof e?.DEPTH_CLAMP_EXT==`number`?e.DEPTH_CLAMP_EXT:void 0})(),cover:n.getUniformLocation(e,`uCover`),color:n.getUniformLocation(e,`uColor`)},v};n.STATIC_DRAW,n.ARRAY_BUFFER,n.FLOAT,n.FRAMEBUFFER,n.DEPTH_TEST,n.CULL_FACE,n.SAMPLE_ALPHA_TO_COVERAGE,n.TRIANGLE_FAN,n.TRIANGLES,n.STENCIL_TEST,n.ALWAYS,n.NOTEQUAL,n.EQUAL,n.KEEP,n.REPLACE,n.INVERT,n.STENCIL_BUFFER_BIT,n.BLEND,n.FUNC_ADD,n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE_MINUS_DST_ALPHA,n.DST_ALPHA,n.ZERO;let C,w=[],T,E,D={first:0,count:0},O=new Float32Array(16),k=(e,t)=>{for(let n=0;n<4;n+=1)for(let r=0;r<4;r+=1){let i=0;for(let t=0;t<4;t+=1)i+=e.proj[t*4+r]*e.view[n*4+t];t[n*4+r]=i}return t},A=(e,t,r,i=!1)=>{let a=e.print;if(!a)return;let o=S();if(!o)return;if(Ae(`print`),C!==a.contours||T!==a.lines||!Object.is(E,a.width)){C=a.contours,T=a.lines,E=a.width;let e=0;w=[];for(let t of a.contours){let n=Math.floor(t.points.length/2);n<3||(w.push({first:e/2,count:n}),e+=n*2)}let t=a.lines?ic(a.lines,a.width):new Float32Array;D={first:e/2,count:t.length/2};let r=new Float32Array(e+t.length),i=0;for(let e of a.contours){let t=Math.floor(e.points.length/2);if(!(t<3))for(let n=0;n<t*2;n+=1)r[i++]=e.points[n]}r.set(t,i),n.bindBuffer(n.ARRAY_BUFFER,o.buffer),n.bufferData(n.ARRAY_BUFFER,r,n.STATIC_DRAW)}let s=Number.isFinite(a.opacity)?Math.min(1,Math.max(0,a.opacity)):0,c=Rs(a.color);n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.useProgram(o.program),n.bindVertexArray(o.vao),n.uniformMatrix4fv(o.viewProj,!1,t),n.uniform2f(o.offset,X(a.offsetX,0),X(a.offsetY,0)),n.enable(n.STENCIL_TEST),n.stencilMask(1),n.stencilFunc(n.ALWAYS,0,1),n.stencilOp(n.KEEP,n.KEEP,n.INVERT),n.colorMask(!1,!1,!1,!1),n.uniform1i(o.cover,0),n.uniform1i(o.clampZ,+(o.depthClamp===void 0)),o.depthClamp!==void 0&&n.enable(o.depthClamp);for(let e of w)ke||n.drawArrays(n.TRIANGLE_FAN,e.first,e.count);if(D.count>0&&(n.stencilFunc(n.ALWAYS,1,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),ke||n.drawArrays(n.TRIANGLES,D.first,D.count)),o.depthClamp!==void 0&&n.disable(o.depthClamp),n.colorMask(!0,!0,!0,!0),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(o.cover,1),n.uniform4f(o.color,c[0],c[1],c[2],s),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),i)s>=1?(n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),ke||n.drawArrays(n.TRIANGLES,0,3),r?.(s,o)):r?.(s,o)||(n.uniform4f(o.color,c[0],c[1],c[2],s),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),ke||n.drawArrays(n.TRIANGLES,0,3));else{n.blendFuncSeparate(n.ONE_MINUS_DST_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),ke||n.drawArrays(n.TRIANGLES,0,3);let t=1-Qt(e).kappaDark;n.uniform4f(o.color,c[0]*t,c[1]*t,c[2]*t,s),n.blendFuncSeparate(n.DST_ALPHA,n.ONE,n.ZERO,n.ONE),ke||n.drawArrays(n.TRIANGLES,0,3)}n.stencilMask(255),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.colorMask(!1,!1,!1,!0),n.uniform4f(o.color,0,0,0,Rs(e.background)[3]),ke||n.drawArrays(n.TRIANGLES,0,3),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.depthMask(!0),n.enable(n.DEPTH_TEST),n.bindVertexArray(Be),je(`print`)},j,M,N=!1,P=!1,F=!1,I,ee,L=!1,R=!1,z=d([[vs],[ys]],e=>e,()=>Vs(n,[vs,ys])),B=()=>{if(I||L)return I;let e=z.poll();if(e!==void 0){if(!e)L=!0;else return I={...Gs(n,e[0]),rubber:n.getUniformLocation(e[0],`uRubber`)},ee={...Gs(n,e[1]),rubber:n.getUniformLocation(e[1],`uRubber`)},I}},V=new Map,H=new Map,te=e=>{let t=H.get(e);if(!t){let r=e===`silk`?ds:e===`rubber`?fs:us,i=[ls(r,!1,!0),ls(r,!0,!0)];t=d(i.map(e=>[e]),e=>e,()=>Vs(n,i)),H.set(e,t)}return t},U=e=>{let t=V.get(e);if(t!==void 0)return t;let r=te(e).poll();if(r===void 0)return null;let i=r?r.map(t=>({...Gs(n,t),rubber:e===`rubber`?n.getUniformLocation(t,`uRubber`):void 0,plyNormal:n.getUniformLocation(t,`uPlyNormal`)})):null;return V.set(e,i),i},W=d([[hs],[_s]],e=>e,()=>Vs(n,[hs,_s])),ne=()=>{if(j||N)return j;let e=W.poll();if(e!==void 0){if(!e)N=!0;else return j=Gs(n,e[0]),M=Gs(n,e[1]),j}},G=t.glassReverse===!0,re=!1,K=!1,ie,q=()=>{K=!0},ae=e=>{let t=n.drawingBufferWidth,r=n.drawingBufferHeight;if(e.width===t&&e.height===r)return!0;e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.activeTexture(s);let i=[n.createTexture(),n.createTexture()],a=[n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1];i.forEach((e,i)=>{n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,a[i],n.TEXTURE_2D,e,0)}),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0);let o=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,t,r),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.bindRenderbuffer(n.RENDERBUFFER,null);let c=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.bindFramebuffer(n.FRAMEBUFFER,null),e.absorb=i[0],e.reflect=i[1],e.depth=o,e.width=t,e.height=r,c},oe=d([[ws,Cs],[Es,Ts]],e=>({programs:e,shaders:[]}),()=>{let e=[],t=[];try{t.push(Bs(n,ws,e,Cs)),t.push(Bs(n,Es,e,Ts))}catch{for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return null}return{programs:t,shaders:e}}),J=()=>{if(K)return;if(!ie){let e=oe.poll();if(e===void 0)return;if(!e)return q();let{programs:t,shaders:r}=e,i=n.getExtension(`EXT_color_buffer_float`),a=n.getExtension(`EXT_color_buffer_half_float`),o=i||a?n.createFramebuffer():null;if(!o){for(let e of r)n.deleteShader(e);for(let e of t)n.deleteProgram(e);return q()}let[s,c]=t,l=e=>n.getUniformLocation(s,e);ie={line:s,compose:c,framebuffer:o,absorb:null,reflect:null,depth:null,width:-1,height:-1,u:{texWidth:l(`uTexWidth`),viewport:l(`uViewport`),invViewProj:l(`uInvViewProj`),eye:l(`uEye`),light:l(`uLight`),color:l(`uColor`),ply:l(`uPly`),plyNormal:l(`uPlyNormal`),glass:l(`uGlass`),glassB:l(`uGlassB`),glassC:l(`uGlassC`)},which:n.getUniformLocation(c,`uWhich`)},n.useProgram(s),n.uniform1i(l(`uWin`),ai.glassWindow),n.uniform1i(l(`uPoints`),ai.points),n.uniform1i(l(`uLines`),ai.lines),n.useProgram(c),n.uniform1i(n.getUniformLocation(c,`uAbsorb`),ai.glassAbsorb),n.uniform1i(n.getUniformLocation(c,`uReflect`),ai.glassReflect),n.useProgram(null)}if(ae(ie))return ie;let e=ie;return e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.deleteFramebuffer(e.framebuffer),n.deleteProgram(e.line),n.deleteProgram(e.compose),ie=void 0,q()},se=[null,null,null],ce=[0,0,0],le=2,ue=new Float32Array,de=new Float64Array,fe=new Float64Array,pe=new Int32Array,me=new Int32Array,he=new Float32Array(16),Y=new Float64Array(16),ge=t.causticZero===!0,_e=t.causticExact===!0,ve=t.passProbe,ye=t.hairSeam===!0,be=t.hairPath,xe=t.hairProbe,Se=t.shadowLowRes!==!1,Ce,we,Te,Ee=t.hairShadowLayer,De=t.hairPrecompute,Oe=!1,ke=!1,Ae=e=>{ve&&(ke=ve.begin(e)===!1&&e!==`prepare`)},je=e=>{ve&&(ke=!1,ve.end(e))},Me,Ne,Pe=(e,t)=>{if(!e||Me)return t();Me=e,Ne=e.enter(`draw`);try{return t()}finally{Ne?.(),Ne=void 0,Me=void 0}},Fe=(e,t)=>{let n=Me;if(!n)return t();Ne?.(),Ne=void 0;try{return n.measure(e,t)}finally{Ne=n.enter(`draw`)}},Ie=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],Le=()=>{let e=Re();if(!e.set){let t=Ps(_e);e.set=d([[t,ks]],e=>e[0],()=>{try{return Bs(n,t,void 0,ks)}catch{return null}})}return e.set.poll()},Re=()=>Ie[+!!_e],ze=()=>{let e=Re();if(e.gpu||e.failed)return e.gpu;let t=Le();if(t===void 0)return;if(t===null){e.failed=!0;return}let r=e=>n.getUniformLocation(t,e),i={...Gs(n,t),c:{phase:r(`uCausticPhase`),light:r(`uCausticLight`),optics:r(`uCausticOptics`),color:r(`uCausticColor`),samples:r(`uCausticSamples`),kappa:r(`uCausticKappa`),cloth:r(`uCausticCloth`),bend:r(`uCausticBend`),dispersion:r(`uCausticDispersion`),opacity:r(`uCausticOpacity`)}};return n.useProgram(t),n.uniform1i(r(`uCausticDark`),ai.glassAbsorb),n.uniform1i(r(`uCausticBright`),ai.glassReflect),n.useProgram(null),e.gpu=i,i},Be=n.createVertexArray(),Ve=n.createBuffer(),He=n.createTexture(),Ue=n.createTexture(),We=n.createTexture();if(!Be||!Ve||!He||!Ue||!We)throw Error(`Unable to create WebGL mesh buffers`);n.bindVertexArray(Be),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ve),n.bindVertexArray(null);for(let e of[He,Ue,We])n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);n.bindTexture(n.TEXTURE_2D,null);let Ge,Ke=new Float32Array,qe=0,Je=new Float32Array,Ye=0,Xe=new Float32Array,Ze=0,Qe,$e=0,et=0,tt=0,nt=0,rt=0,it=new Int32Array,at=new Int32Array,ot=0,st=new Uint32Array,ct=0,lt=null,ut=-1,dt=(e,t,n,r)=>{let i=r;for(let a=0;a<e.count;a+=1){let o=t[a],s=e.start[o],c=e.start[o+1];if(!(c-s<2)){i>r&&(n[i++]=zo);for(let e=2*s;e<2*c;e+=1)n[i++]=e}}},ft=(e,t)=>{Ys(e,t,at);let r=!1;for(let t=0;t<e.count;t+=1)if(at[t]!==it[t]){r=!0;break}r&&(it.set(at.subarray(0,e.count)),dt(e,it,st,0),n.bindVertexArray(Be),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ve),n.bufferSubData(n.ELEMENT_ARRAY_BUFFER,ot*Uint32Array.BYTES_PER_ELEMENT,st),n.bindVertexArray(null),ct+=1)},pt,mt,ht,gt={ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0},_t=new Float32Array(16),vt=t=>{let r=t.scale??1,i=Math.max(1,Math.round(t.cssW*r*t.dpr)),a=Math.max(1,Math.round(t.cssH*r*t.dpr)),o=t.cssW*r,s=t.cssH*r,c=t.dpr*r;Ge&&Ge.bitmapW===i&&Ge.bitmapH===a&&Ge.cssW===o&&Ge.cssH===s&&Ge.transform===c&&e.width===i&&e.height===a||(e.width=i,e.height=a,e.style.width=`${o}px`,e.style.height=`${s}px`,n.scissor(0,0,i,a),Ge={bitmapW:i,bitmapH:a,cssW:o,cssH:s,transform:c})},yt=e=>{e.glassReverse!==void 0&&(G=e.glassReverse===!0),e.causticZero!==void 0&&(ge=e.causticZero===!0),e.causticExact!==void 0&&(_e=e.causticExact===!0),e.passProbe!==void 0&&(ve=e.passProbe),e.hairSeam!==void 0&&(ye=e.hairSeam===!0),e.hairPath!==void 0&&(be=e.hairPath),e.hairProbe!==void 0&&(xe=e.hairProbe),e.hairShadowLayer!==void 0&&(Ee=e.hairShadowLayer),e.hairPrecompute!==void 0&&(De=e.hairPrecompute),e.shadowLowRes!==void 0&&(Se=e.shadowLowRes!==!1),vt(e)},bt=(e,t,r)=>{let i=e.count;if(Qe&&$e===t&&Qe.length===i+1){let t=!0;for(let n=0;n<=i;n+=1)if(Qe[n]!==e.start[n]){t=!1;break}if(t)return}mt=void 0;let a=Ua(e.start,i,t);et=a.tubeCount,tt=a.capCount,nt=a.shadowCount,rt=0;for(let t=0;t<i;t+=1){let n=e.start[t+1]-e.start[t];n>=2&&(rt+=+(rt>0)+2*n)}let o=new Uint32Array(a.index.length+rt);o.set(a.index);for(let e=0;e<a.tubeCount;e+=3){let n=Math.floor(o[e]/t),r=Math.floor(o[e+1]/t),i=Math.floor(o[e+2]/t),a=Math.min(n,r,i);if(i===a)continue;let[s,c,l]=[o[e],o[e+1],o[e+2]];n===a?(o[e]=c,o[e+1]=l,o[e+2]=s):(o[e]=l,o[e+1]=s,o[e+2]=c)}it.length<i&&(it=new Int32Array(i),at=new Int32Array(i)),Ys(e,r,it),ot=a.index.length,dt(e,it,o,ot),st=new Uint32Array(rt),st.set(o.subarray(ot)),ct+=1,n.bindVertexArray(Be),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ve),n.bufferData(n.ELEMENT_ARRAY_BUFFER,o,n.STATIC_DRAW),n.bindVertexArray(null),Qe=e.start.slice(0,i+1),$e=t},xt=(e,t)=>{let n=e.shadow;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1];for(let e=i;e<a;e+=1){let r=e>i?e-1:e,o=e+1<a?e+1:e,s=n[o*2]-n[r*2],c=n[o*2+1]-n[r*2+1],l=Math.hypot(s,c),u=e*Uo;t[u]=n[e*2],t[u+1]=n[e*2+1],t[u+2]=l>0?-c/l:0,t[u+3]=l>0?s/l:0}}},Ct=(e,t,r,i)=>{n.bindTexture(n.TEXTURE_2D,e),i&&n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Bo,r,0,n.RGBA,n.FLOAT,null),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Bo,r,n.RGBA,n.FLOAT,t)},wt=(e,t=!1)=>{let r=Rs(e.background);n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.disable(n.SCISSOR_TEST),n.clearColor(r[0],r[1],r[2],t?0:r[3]),n.clearDepth(1),ke||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT|(e.print?n.STENCIL_BUFFER_BIT:0))},Tt=(e,t,n,r,i,a)=>{let o=X((t.mesh??{}).cameraFov,45),s=t.view,c=X(s?.tilt,0),l=X(s?.turn,0),u=X(s?.zoom,1)>0?X(s?.zoom,1):1,d=s?.center??{x:n/2,y:r/2},f=Math.max(0,X(t.width,1)),p=0;if(i!==void 0)p=i;else for(let t=2;t<e.center.length;t+=3)e.center[t]>p&&(p=e.center[t]);return{camera:Br({tilt:c,turn:l,zoom:u,center:d,cssW:n,cssH:r,fov:o,rScene:a?Rr(a,d):zr(e,d),zLimit:p,width:f}),zoom:u,center:d,width:f,zLimit:p}},Et=new Float64Array,Dt=new Float64Array,Ot=new Float64Array,kt=(e,t)=>{let n=Io(t.mesh?.tuckRatio),r=e.band,i=e.bandNormal,a=Math.max(0,X(t.band?.width,0))/2;if(!(n>0)||!(a>0)||!r||!i)return e;let o=(e.start[e.count]??0)*3;Et.length<o&&(Et=new Float64Array(o),Dt=new Float64Array(o),Ot=new Float64Array(o));let s=Et.subarray(0,o),c=Dt.subarray(0,o),l=Ot.subarray(0,o);return $r(e.start,e.count,e.center,r,i,a,n,s,c,l)===0?e:{...e,center:s,band:c,bandNormal:l}},At=(e,t)=>{if(ht??=sr(n,l&&Er(n)),!ht.ready(t,t.material))return;wt(t,t.print!==void 0);let r=Ge?.transform??1,i=n.drawingBufferWidth/r,a=n.drawingBufferHeight/r,{camera:o}=Tt(e,t,i,a),s=kt(e,t);ht.draw(s,t,Rs,dr(t,gt),o,t.material,{causticZero:ge,forceAlphaShadow:t.print!==void 0,afterShadow:t.print?()=>A(t,k(o,O)):void 0}),Rt(t),ht.provisional()&&(jt=e,Mt=t,Pt())},jt,Mt,Nt=!1,Pt=()=>{if(Nt)return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(Nt=!0,e.call(globalThis,Ft))},Ft=()=>{Nt=!1;let e=jt,t=Mt;!e||!t||!ht?.provisional()||n.isContextLost?.()?(jt=void 0,Mt=void 0):ht.linkSettled()?(jt=void 0,Mt=void 0,Yt(e,t)):Pt()},It=``,Lt=!1,Rt=e=>{let t=e.material,n=t?.name===`glass`&&e.band?.glassMode===`scatter`,r=`${t?.name??`standard`}|${n}`;if(r===It||Lt)return;let i=globalThis.requestIdleCallback;typeof i==`function`&&(It=r,Lt=!0,i.call(globalThis,()=>{Lt=!1,ht?.warm(t,n)},{timeout:100}))},zt=(e,t,r,i,a,l,u)=>{Ae(`glass-target`);let d=t.start[t.count],f=n.drawingBufferWidth,p=n.drawingBufferHeight;fe.length<d&&(fe=new Float64Array(d),pe=new Int32Array(d*2),me=new Int32Array(d));let m=Xs,h=Zs;for(let e=0;e<d;e+=1)fe[e]=h[e]-Wo;Ci(m,fe,t.start,t.count,xs,pe),wi(t.start,t.count,G,me);let g=Math.max(1,Math.ceil(d*bs/Bo));ue.length<Bo*g*4&&(ue=new Float32Array(Bo*g*4));let _=ue,v=1/0,y=1/0,b=-1/0,x=-1/0;for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1];for(let t=n;t<r;t+=1){let n=t===r-1,i=n?t:t+1,a=t*bs*4;_[a]=m[t*2],_[a+1]=m[t*2+1],_[a+2]=fe[t],_[a+3]=2*e+ +!!n,_[a+4]=pe[t*2],_[a+5]=pe[t*2+1],_[a+6]=me[t],_[a+7]=0,_[a+8]=de[t*4],_[a+9]=de[t*4+1],_[a+10]=de[t*4+2],_[a+11]=de[t*4+3];let o=(Math.max(fe[t],fe[i])+Ss)*Math.SQRT2;for(let e of[t,i]){let t=m[e*2],n=m[e*2+1];t-o<v&&(v=t-o),t+o>b&&(b=t+o),n-o<y&&(y=n-o),n+o>x&&(x=n+o)}}}let S=Math.max(0,Math.floor(v)),C=Math.max(0,Math.floor(y)),w=Math.min(f,Math.ceil(b)),T=Math.min(p,Math.ceil(x));le=(le+1)%3,n.activeTexture(o);let E=se[le];if(E?n.bindTexture(n.TEXTURE_2D,E):(E=n.createTexture(),se[le]=E,n.bindTexture(n.TEXTURE_2D,E),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),g>ce[le]&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Bo,g,0,n.RGBA,n.FLOAT,null),ce[le]=g),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Bo,g,n.RGBA,n.FLOAT,_),n.activeTexture(n.TEXTURE0),w>S&&T>C){let s=w-S,c=T-C;n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,f,p),n.enable(n.SCISSOR_TEST),n.scissor(S,C,s,c),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(0,0,0,0),n.clearDepth(1),ke||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.useProgram(e.line);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=i.proj[r*4+t]*i.view[e*4+r];Y[e*4+t]=n}Mi(Y,he);let m=i.view,h=r.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},g=r.light?.elevation??Math.PI/4,_=r.material,v=r.plyNormal;n.uniform1i(e.u.texWidth,Bo),n.uniform2f(e.u.viewport,f,p),n.uniformMatrix4fv(e.u.invViewProj,!1,he),i.fov>0?n.uniform4f(e.u.eye,u.x+m[2]*i.eye,u.y+m[6]*i.eye,m[10]*i.eye,1):n.uniform4f(e.u.eye,m[2],m[6],m[10],0),n.uniform3f(e.u.light,h.x*Math.cos(g),h.y*Math.cos(g),Math.sin(g)),n.uniform3f(e.u.color,a[0],a[1],a[2]),n.uniform4f(e.u.ply,l.ply,l.plyPitch,l.plyContrast,l.plySlope),n.uniform4f(e.u.plyNormal,v?X(v.gain,0):0,v?rs[v.profile]??rs.wave:0,v?X(v.notch,0):0,+!!v),n.uniform4f(e.u.glass,X(_?.tint,0),X(_?.edge,1),X(_?.mirror,0),X(_?.gloss,0));let y=_?.dispersionMode===`shift`;n.uniform4f(e.u.glassB,X(_?.sharpness,1),X(_?.eta,1),t.count,y?X(_?.secondShift,0):0),n.uniform4f(e.u.glassC,X(_?.dispersion,0),X(_?.secondGloss,0),X(_?.secondWidth,0),+!!y),n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,E),n.activeTexture(n.TEXTURE0),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.enable(n.DEPTH_TEST),n.depthFunc(n.NOTEQUAL),n.depthMask(!0),ke||n.drawArrays(n.TRIANGLES,0,6*d)}je(`glass-target`),Ae(`glass-compose`),w>S&&T>C&&(n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.DEPTH_TEST),n.useProgram(e.compose),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,e.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,e.reflect),n.uniform1i(e.which,0),n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.ONE),ke||n.drawArrays(n.TRIANGLES,0,3),n.uniform1i(e.which,1),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE),ke||n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.SCISSOR_TEST),n.viewport(0,0,f,p);for(let e of[c,s,o])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),je(`glass-compose`)},Bt=(e,t,r,i,a,o,l,u,d,f)=>{Ae(`caustic-min`);let p=r.material,m=d(e);n.uniform1i(m.mode,Yo),n.uniform3f(e.c.light,l.x*Math.cos(u),l.y*Math.cos(u),Math.sin(u)),n.uniform4f(e.c.optics,X(p?.eta,1),X(p?.tint,0),X(p?.causticGain,1),+!!ge),n.uniform3f(e.c.color,o[0],o[1],o[2]);let h=X(p?.causticSamples,8);n.uniform1i(e.c.samples,Math.min(2147483647,Math.max(1,Math.round(h)))),n.uniform2f(e.c.kappa,i.kappa,i.kappaDark),n.uniform4f(e.c.cloth,a[0],a[1],a[2],a[3]),n.uniform1f(e.c.opacity,1),n.uniform1f(e.c.bend,X(p?.causticBend,1)),n.uniform1f(e.c.dispersion,X(p?.dispersion,0)),n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),ke||(n.clearBufferfv(n.COLOR,0,Fs),n.clearBufferfv(n.COLOR,1,Is)),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendEquation(n.MIN),n.uniform1i(e.c.phase,As),ke||n.drawElements(n.TRIANGLE_STRIP,rt,n.UNSIGNED_INT,f),n.blendEquation(n.FUNC_ADD),je(`caustic-min`),Ae(`caustic-compose`),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.BLEND),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,t.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,t.reflect),n.uniform1i(e.c.phase,js),ke||n.drawElements(n.TRIANGLE_STRIP,rt,n.UNSIGNED_INT,f),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),je(`caustic-compose`)},Vt=e=>{if(!l)return!0;let t=e=>e!==void 0,n=_(),r=e.material?.name,i=r===`silk`?`silk`:r===`rubber`?`rubber`:`standard`,a=e.plyNormal?te(i).poll():null;if(a===void 0?n=!1:a===null&&(r===`silk`&&!t(W.poll())&&(n=!1),r===`rubber`&&!t(z.poll())&&(n=!1)),r===`glass`){let r=oe.poll();(r===void 0||r&&Qt(e).kappa>0&&!t(Le()))&&(n=!1)}return e.print&&!t(x.poll())&&(n=!1),n},Ht,Ut=!1,Wt=()=>u.some(e=>e.pending())||(we?.pending()??!1)||(Te?.pending()??!1)||(Ce?.pending()??!1)||(ht?.pending()??!1),Gt=()=>[...u.map(e=>e.settle()),we?.settle()??!0,Te?.settle()??!0,Ce?.settle()??!0,ht?.settle()??!0].every(Boolean),Kt=()=>{if(!l||Ut||!Wt())return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(Ut=!0,e.call(globalThis,qt))},qt=()=>{Ut=!1,n.isContextLost?.()||(Gt()?(Ht?.(),t.onProgramsRedrawn?.()):Kt())},Jt=(e,t,l)=>{if(Oe=!1,jt=void 0,Mt=void 0,t.band&&e.band&&e.bandNormal){P=t.material?.name===`silk`,R=t.material?.name===`rubber`,re=t.material?.name===`glass`,F=!0,At(e,t);return}if(!Vt(t))return;let u=t.material;P=u?.name===`silk`,R=u?.name===`rubber`,re=u?.name===`glass`,F=!1;let d=e.start[e.count]??0;if(e.count===0||d===0){if(Ae(`clear`),wt(t,t.print!==void 0),je(`clear`),t.print){let r=Ge?.transform??1,{camera:i}=Tt(e,t,n.drawingBufferWidth/r,n.drawingBufferHeight/r);A(t,k(i,O))}return}let f=re?J():void 0,g=Qt(t),_=g.kappaDark>0,v=f&&g.kappa>0?ze():void 0,y=Rs(t.background),b=$t(y,g),x=[0,1,2].every(e=>b[e]<=y[e]),S=[0,1,2].every(e=>b[e]>=y[e]),C=t.print===void 0&&y[3]>=1&&(x||S);Ae(`clear`),wt(t,t.print!==void 0||!v&&_&&!C),je(`clear`),Ae(`prepare`);let w=Ge?.transform??1,T=n.drawingBufferWidth/w,E=n.drawingBufferHeight/w,D=t.mesh??{},j=X(D.threadWiden,0),N=X(D.threadMinRadius,jo),I=Io(D.tuckRatio),{camera:L,zoom:z,center:V,width:H,zLimit:te}=Tt(e,t,T,E,l?.zLimit,l?.box),W=z*(L.fov>0?L.eye:1)*w,G=l?.sides??qs(L,z,H,w,j,N),K=!1,ie=!1,q=!1;l?l.prepare(L.view,{camera:L,sides:G,pixelScale:W,width:H,widen:j,minRadius:N,tuck:I}):Fe(`items`,()=>{let t=Math.max(1,Math.ceil(d*3/Bo));K=t>qe,K&&(qe=t,Ke=new Float32Array(Bo*t*4)),ii(e,Ke);let r=Math.max(1,Math.ceil(d/Bo));ie=r>Ye,ie&&(Ye=r,Je=new Float32Array(Bo*r*Uo)),xt(e,Je);let i=Math.max(1,Math.ceil(Lo*e.count/Bo));q=i>Ze,q&&(Ze=i,Xe=new Float32Array(Bo*i*4)),f&&de.length<d*4&&(de=new Float64Array(d*4)),rc(e,Ke,Xe,L,{pixelScale:W,radius:H/2,widen:j,minRadius:N,fringe:Wo,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:I},f?de:void 0),bt(e,G,L.view),ft(e,L.view)});let ae=()=>{if(lt??=n.createBuffer(),!lt)throw Error(`Unable to create reverse strip buffer`);if(n.bindVertexArray(Be),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,lt),ut!==ct){let e=new Uint32Array(rt);for(let t=0;t<rt;t+=1)e[t]=st[rt-1-t];n.bufferData(n.ELEMENT_ARRAY_BUFFER,e,n.STATIC_DRAW),ut=ct}},oe=t.plyNormal,se=oe?U(P?`silk`:R?`rubber`:`standard`):null,ce=se?void 0:P?ne():void 0,le=se||ce?void 0:R?B():void 0,ue=se?.[0]??ce??le??p,fe=se?.[1]??(ce?M:le?ee:void 0)??m,pe=se!==null&&P,me=se!==null&&R;n.bindVertexArray(Be),l?(n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,He),n.activeTexture(i),n.bindTexture(n.TEXTURE_2D,Ue),n.activeTexture(a),n.bindTexture(n.TEXTURE_2D,We)):(Fe(`upload`,()=>{n.activeTexture(r),Ct(He,Ke,qe,K),n.activeTexture(i),Ct(Ue,Je,Ye,ie),n.activeTexture(a),Ct(We,Xe,Ze,q)}),pt=void 0),n.activeTexture(n.TEXTURE0),k(L,_t);let he=2*L.depthExtent,Y=dr(t,gt),ge=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},_e=t.light?.elevation??Math.PI/4,ve=Rs(t.layers[0]?.color??`#ffffff`),Me=L.view,Ne=St(X(t.light?.size,0)),Pe=X(Math.sin(_e),0),Ie=({program:e,u:t,rubber:r,plyNormal:i})=>(n.useProgram(e),n.uniform1i(t.points,ai.points),n.uniform1i(t.shadowPoints,ai.shadow),n.uniform1i(t.lines,ai.lines),n.uniform1i(t.texWidth,Bo),n.uniform1i(t.sides,G),n.uniformMatrix4fv(t.viewProj,!1,_t),n.uniform1f(t.pixelScale,W),n.uniform1f(t.radius,H/2),n.uniform1f(t.widen,j),n.uniform1f(t.minRadius,N),n.uniform3f(t.plane,V.x,V.y,he),n.uniform4f(t.shading,Y.ambient,Y.diffuse,Y.specular,Y.shininess),n.uniform3f(t.light,ge.x*Math.cos(_e),ge.y*Math.cos(_e),Math.sin(_e)),n.uniform3f(t.color,ve[0],ve[1],ve[2]),n.uniform4f(t.ply,Y.ply,Y.plyPitch,Y.plyContrast,Y.plySlope),L.fov>0?n.uniform4f(t.eye,V.x+Me[2]*L.eye,V.y+Me[6]*L.eye,Me[10]*L.eye,1):n.uniform4f(t.eye,Me[2],Me[6],Me[10],0),oe&&i&&n.uniform4f(i,X(oe.gain,0),rs[oe.profile]??rs.wave,X(oe.notch,0),0),(ce||pe)&&u&&(n.uniform4f(t.silk,X(u.gloss,0),Math.max(0,X(u.sharpness,0)),X(u.shift,0),Math.min(1,Math.max(0,X(u.dim,0)))),n.uniform1f(t.streak,Math.max(0,X(u.streak,Ro)))),(le||me)&&u&&r&&n.uniform3f(r,X(u.gloss,0),Math.max(0,X(u.sharpness,0)),X(u.rim,0)),n.uniform4f(t.shadowColor,b[0],b[1],b[2],b[3]),n.uniform1f(t.fringe,Wo),n.uniform4f(t.penumbra,Ne,Pe,ge.x,ge.y),n.uniform1f(t.tuck,I),n.uniform3f(t.cloth,y[0],y[1],y[2]),n.uniform2f(t.viewport,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform1i(t.orderTex,ai.glassWindow),n.uniform1i(t.remapP,l?.remap?l.remap.points:0),n.uniform1i(t.orderRow0,l?.remap?l.remap.row0:0),t);l?.remap&&(n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,l.remap.texture),n.activeTexture(n.TEXTURE0));let Le=Ie(fe),Re=Ie(ue);n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);let Qe=Uint32Array.BYTES_PER_ELEMENT,$e=(et+tt+nt)*Qe,at=l?.remap?e.count*(2*l.remap.points-2)*3:0,ot=()=>{l?.remap?n.drawArrays(n.TRIANGLES,0,at):n.drawElements(n.TRIANGLE_STRIP,rt,n.UNSIGNED_INT,$e)},dt=t.fuzz,mt=dt!==void 0&&Number.isFinite(dt.amount)&&dt.amount>0&&!t.band,ht=1,vt=null;if(dt&&mt){let t={amount:dt.amount,length:X(dt.length,0),curl:X(dt.curl,0),lean:X(dt.lean,0),width:X(dt.width,0),tolerance:X(dt.tolerance,0)},n=H/2+3*Math.max(0,t.length)*H+xr(t,H),r=l?.centerBox?l.centerBox.lo.slice():[1/0,1/0,1/0],i=l?.centerBox?l.centerBox.hi.slice():[-1/0,-1/0,-1/0];for(let t=0;!l?.centerBox&&t<d;t+=1)for(let n=0;n<3;n+=1){let a=e.center[t*3+n];Number.isFinite(a)&&(r[n]=Math.min(r[n],a),i[n]=Math.max(i[n],a))}[...r,...i,n].every(Number.isFinite)&&(vt={lo:r.map(e=>e-n),hi:i.map(e=>e+n)}),ht=0;for(let e of[r[0]-n,i[0]+n])for(let t of[r[1]-n,i[1]+n])for(let a of[r[2]-n,i[2]+n]){let n=W/(_t[3]*e+_t[7]*t+_t[11]*a+_t[15]);!(n>=0)||!Number.isFinite(n)?ht=1/0:ht!==1/0&&(ht=Math.max(ht,n))}}let yt=dt&&mt?{items:e,order:it.subarray(0,e.count),fuzz:dt,threadWidth:H,offsetX:X(e.offsetX,0),offsetY:X(e.offsetY,0),viewProj:_t,nearScale:ht,pixelScale:W,transform:w,eye:L.fov>0?[V.x+Me[2]*L.eye,V.y+Me[6]*L.eye,Me[10]*L.eye,1]:[Me[2],Me[6],Me[10],0],light:[ge.x*Math.cos(_e),ge.y*Math.cos(_e),Math.sin(_e)],color:ve,ambient:Y.ambient,diffuse:Y.diffuse,seam:ye,path:be??`precompute`,probe:xe,flow:l?.flow??e.flow,flowReach:typeof dt.flowReach==`number`?dt.flowReach:NaN,holeWindow:(typeof dt.holeWindow==`number`?dt.holeWindow:NaN)*H,onPrecompute:De,...l?.orderSet?{orderSet:l.orderSet}:{}}:null,Et=yt&&!f&&typeof dt?.shadow==`number`&&Number.isFinite(dt.shadow)&&dt.shadow>0?dt.shadow:0;if(je(`prepare`),v&&f)Bt(v,f,t,g,y,ve,ge,_e,Ie,$e);else if(_){let e=Se&&!f?Ia(t.shadow?.coreDownscale,t.shadow?.penumbraDownscale,Ne>0&&Pe>0):null,r=!!yt&&Et>0&&!ke;(e||r)&&(Ce??=Ha(n));let i=Ce&&(e||r)?Ce.targets(e??[]):null,a=i&&i.length>0?i:null;i&&n.useProgram(ue.program);let o=!C,s=C&&x?n.MIN:n.MAX;Ae(`shadow`),n.disable(n.DEPTH_TEST),o&&n.colorMask(!1,!1,!1,!0),n.blendEquation(s);let c=C?$o:Yo;if(!a)n.uniform1i(Re.mode,c),ke||ot();else{let e=e=>{n.uniform4f(Re.shadowSplit,e.scale,e.kx,e.ky,0),n.uniform4f(Re.shadowPiece,+!!e.cut,e.shrink,+!!e.weight,0),n.uniform1f(Re.fringe,Wo*e.scale),ke||ot()};n.uniform1i(Re.mode,c);for(let t of a)t.framebuffer===null&&e(t);Ce.clear(ke),n.uniform1i(Re.mode,Yo),n.blendEquation(n.MAX);for(let t of a)t.framebuffer!==null&&(n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.viewport(0,0,t.width,t.height),n.colorMask(!0,!0,!0,!0),e(t));n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform4f(Re.shadowSplit,0,0,0,0),n.uniform4f(Re.shadowPiece,0,0,0,0),n.uniform1f(Re.fringe,Wo)}let l=null;if(r&&yt&&!ke&&(Oe=!0,we??=xa(n,Be,Vo,Ho),Te??=Pa(n),l=Te.draw(we,{frame:yt,zLimit:te,tanBeta:Ne,sinElevation:Pe,bandScale:z*w,zoom:z,bounds:vt,hook:Ee}),n.useProgram(ue.program),n.bindVertexArray(Be),n.enable(n.BLEND),n.blendEquation(s),n.colorMask(!o,!o,!o,!0)),(a||l)&&Ce){n.enable(n.BLEND),n.blendEquation(s),n.colorMask(!o,!o,!o,!0);let e=(()=>{let e=l?.box;if(!e)return null;let t=2.5*Math.max(l.scale,...(a??[]).map(e=>e.scale))+1,r=n.drawingBufferWidth,i=n.drawingBufferHeight,o=Math.min(r,Math.max(0,Math.floor(e[0]-t))),s=Math.min(i,Math.max(0,Math.floor(e[1]-t))),c=Math.min(r,Math.max(0,Math.ceil(e[2]+t))),u=Math.min(i,Math.max(0,Math.ceil(e[3]+t)));return[o,s,Math.max(1,c-o),Math.max(1,u-s)]})();Ce.compose(o,y,b,ke,l?{...l,strength:Et}:void 0,e),n.useProgram(ue.program),n.bindVertexArray(Be)}n.blendEquation(n.FUNC_ADD),o&&(n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.DST_ALPHA,n.ONE_MINUS_DST_ALPHA,t.print?n.ZERO:n.ONE,t.print?n.ONE:n.ZERO),n.uniform1f(Re.fillAlpha,y[3]),n.uniform1i(Re.mode,Qo),ke||n.drawArrays(n.TRIANGLES,0,3),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE)),n.enable(n.DEPTH_TEST),je(`shadow`)}let Dt=v&&f&&t.print?(e,r)=>{let i=Rs(t.print.color);return n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,f.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,f.reflect),n.activeTexture(n.TEXTURE0),n.useProgram(v.program),n.bindVertexArray(Be),n.uniform1i(v.c.phase,js),n.uniform4f(v.c.cloth,i[0],i[1],i[2],i[3]),n.uniform1f(v.c.opacity,e),n.enable(n.STENCIL_TEST),e<1?(n.stencilMask(2),n.stencilFunc(n.EQUAL,3,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),n.colorMask(!1,!1,!1,!1),n.disable(n.BLEND),ke||ot(),n.colorMask(!0,!0,!0,!0),n.useProgram(r.program),n.bindVertexArray(r.vao),n.stencilMask(0),n.stencilFunc(n.EQUAL,1,3),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(r.cover,1),n.uniform4f(r.color,i[0],i[1],i[2],e),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),ke||n.drawArrays(n.TRIANGLES,0,3),n.useProgram(v.program),n.bindVertexArray(Be),n.stencilMask(2),n.stencilFunc(n.NOTEQUAL,0,2),n.stencilOp(n.KEEP,n.KEEP,n.ZERO),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),ae(),ke||n.drawElements(n.TRIANGLE_STRIP,rt,n.UNSIGNED_INT,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ve)):(n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),ke||ot()),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.bindVertexArray(r.vao),n.useProgram(r.program),!0}:void 0;A(t,_t,Dt,Dt!==void 0),f?zt(f,e,t,L,ve,Y,V):(Ae(`cloth`),n.useProgram(h.program),n.uniform1i(h.u.mode,Jo),n.uniformMatrix4fv(h.u.viewProj,!1,_t),n.uniform3f(h.u.plane,V.x,V.y,he),n.depthMask(!0),n.depthFunc(n.LESS),ke||n.clear(n.DEPTH_BUFFER_BIT),n.colorMask(!1,!1,!1,!1),ke||n.drawArrays(n.TRIANGLE_STRIP,0,4),n.colorMask(!0,!0,!0,!0),je(`cloth`),Ae(`tube`),n.useProgram(ue.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(Re.mode,qo),ke||n.drawElements(n.TRIANGLES,et,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),tt>0&&(n.uniform1i(Re.mode,Xo),ke||n.drawElements(n.TRIANGLES,tt,n.UNSIGNED_INT,et*Qe)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),je(`tube`),Ae(`ribbon`),n.useProgram(fe.program),n.uniform1i(Le.mode,Zo),n.uniform1i(Le.ribbonPass,0),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!0,!0,!0,!0),ke||ot(),n.uniform1i(Le.ribbonPass,3),((e,t)=>{n.depthFunc(e),n.colorMask(t,t,t,t),n.depthMask(!1),ke||ot()})(n.LESS,!0),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),je(`ribbon`),yt&&(Oe=!0,Ae(`hair`),we??=xa(n,Be,Vo,Ho),we.draw(yt,ke),je(`hair`)))},Yt=(e,t,n)=>{Ht=()=>Yt(e,t),Pe(n,()=>Jt(e,t)),Kt()},Xt,Zt,en=()=>{if(Xt!==void 0)return Xt;Zt??=Qa(n,Bo,Lo);let e=Zt.poll();return e===void 0?`wait`:(Xt=e,e)},tn,nn={checkFramebuffer:!1},rn,an=()=>{if(tn===void 0)try{tn=Ao(n,Bo,Lo),tn&&!rn&&(rn=gi(n,Bo,Lo,es,nn))}catch(e){console.error(e),tn=null}return tn},on,sn,cn=(e,t,r)=>{let i=(e,t)=>{n.bindTexture(n.TEXTURE_2D,e),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Bo,t,0,n.RGBA,n.FLOAT,null),n.bindTexture(n.TEXTURE_2D,null)};e>qe&&(qe=e,Ke=new Float32Array(Bo*e*4),i(He,e)),t>Ye&&(Ye=t,Je=new Float32Array(Bo*t*Uo),i(Ue,t)),r>Ze&&(Ze=r,Xe=new Float32Array(Bo*r*4),i(We,r))},ln=(e,t,r)=>{let i=t.mesh??{},a=t.view;return[e,n.drawingBufferWidth,n.drawingBufferHeight,r,a?.tilt,a?.turn,a?.zoom,a?.center?.x,a?.center?.y,i.cameraFov,i.threadWiden,i.threadMinRadius,i.tuckRatio,t.width]},un=function*(e,t,r,i,a){let o=e.levels,s=o.length,c=o[0],l=c.start[c.count]??0,u=c.count,d=n.drawingBufferWidth/i,f=n.drawingBufferHeight/i,p=t.mesh??{},m=X(p.threadWiden,0),h=X(p.threadMinRadius,jo),g=Io(p.tuckRatio),_=[];for(let e of o)_.push(Tt(e,t,d,f)),yield;let v=Float64Array.from(_,e=>e.zLimit),y=0;for(let e=1;e<s;e+=1)v[e]>v[y]&&(y=e);let b=qs(_[y].camera,_[y].zoom,_[y].width,i,m,h),x=0;for(let e=0;e<u;e+=1){let t=c.start[e+1]-c.start[e];t>=2&&(x+=+(x>0)+2*t)}let S=Math.max(1,Math.ceil(l*3/Bo)),C=Math.max(1,Math.ceil(l/Bo)),w=Math.max(1,Math.ceil(Lo*u/Bo)),T=Bo*S*4,E=Bo*C*Uo,D=Bo*w*4,O=new Uint32Array(x*s),k=[],A=new Float64Array(6*s);for(let e=0;e<s;e+=1){let t=o[e];A.fill(1/0,6*e,6*e+3),A.fill(-1/0,6*e+3,6*e+6);for(let n=0;n<l;n+=1)for(let r=0;r<3;r+=1){let i=t.center[n*3+r];Number.isFinite(i)&&(i<A[6*e+r]&&(A[6*e+r]=i),i>A[6*e+3+r]&&(A[6*e+3+r]=i))}let n=new Int32Array(t.count);Ys(t,_[e].camera.view,n),k.push(n),dt(t,n,O,e*x),yield}let j=e.layers?.items??o,M=j.length,N=e.layers?.knots;if(!N){N=new Float32Array(M*u);for(let t=0;t<u;t+=1)for(let n=0;n<M;n+=1)N[t*M+n]=e.stretches[n]}let P=new Int32Array(u);for(let e=0;e<u;e+=1){let t=1;for(;t<M&&N[e*M+t]>N[e*M+t-1];)t+=1;P[e]=t}let F=u>0?c.start[1]-c.start[0]:0,I=F>0;for(let e=0;I&&e<u;e+=1)c.start[e]!==e*F&&(I=!1);I&&c.start[u]!==u*F&&(I=!1);let ee=a.createSet(N,M,{points:S,shadow:C,lines:w},l,u),L=!1;try{let t=new Float32Array(T),o=new Float32Array(E),c=new Float32Array(D);for(let e=0;e<M;e+=1){yield;let r=j[e],{camera:l,zoom:d,width:f}=_[Math.min(e,s-1)],p={pixelScale:d*(l.fov>0?l.eye:1)*i,radius:f/2,widen:m,minRadius:h,fringe:Wo,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:g};if(t.fill(0),o.fill(0),c.fill(0),!I)ii(r,t),xt(r,o),rc(r,t,c,l,p);else{let n=[];for(let t=0;t<u;t+=1)P[t]>e&&n.push(t);for(let e=0;e<n.length;e+=128){let i=n.slice(e,e+128),a=i.length,s={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*F),center:new Float64Array(a*F*3),shadow:new Float64Array(a*F*2),normal:new Float64Array(a*F*2),lightSide:new Float64Array(a*F)};i.forEach((e,t)=>{let n=e*F;s.center.set(r.center.subarray(n*3,(n+F)*3),t*F*3),s.shadow.set(r.shadow.subarray(n*2,(n+F)*2),t*F*2),s.normal.set(r.normal.subarray(n*2,(n+F)*2),t*F*2),s.lightSide.set(r.lightSide.subarray(n,n+F),t*F)});let u=new Float32Array(a*F*12),d=new Float32Array(a*F*Uo),f=new Float32Array(a*Lo*4);ii(s,u),xt(s,d),rc(s,u,f,l,p),i.forEach((e,n)=>{let r=(e-n)*F;t.set(u.subarray(n*F*12,(n+1)*F*12),e*F*12);for(let r=0;r<F;r+=1)t[(e*F+r)*12+7]+=2*(e-n);o.set(d.subarray(n*F*Uo,(n+1)*F*Uo),e*F*Uo);let i=e*Lo*4;c.set(f.subarray(n*Lo*4,(n+1)*Lo*4),i),c[i+9]+=r,c[i+10]+=r}),yield}}for(let[n,r,i]of[[`points`,S,t],[`shadow`,C,o],[`lines`,w,c]])for(let t=0;t<r;t+=16)a.uploadRows(ee,n,e,t,Math.min(16,r-t),i),yield}yield;let l=n.createBuffer();if(!l)throw Error(`Unable to create stretch strip buffer`);let d=n.getParameter(n.VERTEX_ARRAY_BINDING);n.bindVertexArray(null);let f=n.getParameter(n.ELEMENT_ARRAY_BUFFER_BINDING);return n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,l),n.bufferData(n.ELEMENT_ARRAY_BUFFER,O,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,f),n.bindVertexArray(d),L=!0,{key:r,levels:e.stretches,zLimits:v,sides:b,orders:k,boxes:A,strips:O,ribbon:x,stripBuffer:l,set:ee,pointRows:S,shadowRows:C,lineRows:w,orderLevel:-1,generation:-1}}finally{L||a.deleteSet(ee)}},dn=Bo,fn=function*(e,t,r,i,a,o,s){let c=e.gpu,l=c.count,u=l*33,d=e.stretches,f=d.length,p=e.levels[0],m=n.drawingBufferWidth/i,h=n.drawingBufferHeight/i,g=t.mesh??{},_=X(g.threadWiden,0),v=X(g.threadMinRadius,jo),y=Io(g.tuckRatio),b=Lr(p),x=function*(){for(o.fence();!o.fenceDone();)yield`wait`};if(o.inputsOwner()!==c.inputs)throw Error(`stretchGpu: 線ごとの入力がこの表のものでない`);rn||=gi(n,Bo,Lo,es,nn);let S=rn;for(;;){let e=o.programsReady(),t=S.ready();if(e&&t)break;yield`wait`}o.begin(l,c.wire);let C,w=!1;try{for(let e=0;e<l;e+=dn)o.bound(e,Math.min(l,e+dn));yield;for(let e=0;e<l;e+=dn)o.knots(d,e,Math.min(l,e+dn),c.knots),yield;let e=Tt(p,t,m,h,0,b).camera.view;for(let t=0;t<f;t+=1)o.solve(d[t],-1),o.shape(),o.reduceBox(t),o.sort(t,f,e),yield;o.stageBoxes(),o.stageKnots(),yield*x();let s=Float64Array.from(o.readBoxes(f)),g=[];for(let e=0;e<f;e+=1){let n=s[6*e+5];g.push(Tt(p,t,m,h,Number.isFinite(n)&&n>0?n:0,b))}let T=Float64Array.from(g,e=>e.zLimit),E=0;for(let e=1;e<f;e+=1)T[e]>T[E]&&(E=e);let D=qs(g[E].camera,g[E].zoom,g[E].width,i,_,v),O=o.readKnots(),A=f;for(let e=0;e<l;e+=1){let t=1;for(;t<32&&O[e*32+t]>O[e*32+t-1];)t+=1;t>A&&(A=t)}A=Math.min(A,32);let j=new Float32Array(l*A);for(let e=0;e<l;e+=1)for(let t=0;t<A;t+=1)j[e*A+t]=O[e*32+Math.min(t,31)];let M=Math.max(1,Math.ceil(u*3/Bo)),N=Math.max(1,Math.ceil(u/Bo)),P=Math.max(1,Math.ceil(Lo*l/Bo));C=a.createEmptySet(A,{points:M,shadow:N,lines:P},u,l);let F=a.textures(C),I=S.pass();if(!I)throw Error(`stretchGpu: 縁の印の pass を作れない`);let ee=new Float32Array(16);for(let e=0;e<A;e+=1){let{camera:t,zoom:r,width:a}=g[Math.min(e,f-1)];o.solve(0,e),o.shape(),o.pack(y,c.light,{texture:F.shadow,layer:e,rows:N},e,A),I.setBaseTextures(o.basePoints(),o.baseLines(),u,l),I.run({viewProj:k(t,ee),pixelScale:r*(t.fov>0?t.eye:1)*i,radius:a/2,widen:_,minRadius:v,tuck:y,fringe:Wo,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:F.points,pointRows:M,lines:F.lines,lineRows:P,pointLayer:e,lineLayer:e}),yield}o.writeKnots(F.lineE,F.eRows,A),o.stageOrders(f),o.stageZ(A),yield*x();let L=o.readOrders(f),{z:R,tops:z}=o.readZ(A),B=o.orderRows(),V=o.takeOrders();return o.end(),w=!0,{key:r,levels:d,zLimits:T,sides:D,orders:L,boxes:s,strips:new Uint32Array,ribbon:0,stripBuffer:null,set:C,pointRows:M,shadowRows:N,lineRows:P,orderLevel:-1,generation:-1,gpu:{orders:V,orderRows:B,knots:j,layers:A,count:l,points:33,z:R,tops:z}}}finally{w||(C&&a.deleteSet(C),o.end())}},pn=e=>{let t=on;t&&t!==e&&(Xt?.deleteSet(t.set),t.stripBuffer&&n.deleteBuffer(t.stripBuffer),t.gpu&&n.deleteTexture(t.gpu.orders)),cn(e.pointRows,e.shadowRows,e.lineRows),on=e},mn=()=>{let e=sn;sn=void 0,e&&e.steps.return(void 0)},hn=e=>!e.band&&e.material?.name!==`glass`,gn=(e,t)=>{if(!hn(t))return;let n=e.levels,r=n.length;if(r<2||r>16||e.stretches.length!==r)return;if(e.gpu){let r=an(),i=n[0];if(!r||e.gpu.count!==i.count||i.count===0||i.start[i.count]!==i.count*33)return;let a=en();if(a===`wait`)return`wait`;if(!a)return;let o=Ge?.transform??1;return{pass:a,key:ln(e,t,o),transform:o,gpu:r}}let i=e.layers;if(i&&(i.items.length<2||i.items.length>32||i.knots.length!==i.items.length*n[0].count||i.items.some(e=>e.count!==n[0].count))||!i&&r>32)return;let a=n[0];if(a.count===0||(a.start[a.count]??0)===0)return;let o=en();if(o===`wait`)return`wait`;if(!o)return;let s=Ge?.transform??1;return{pass:o,key:ln(e,t,s),transform:s}},_n=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n])),vn=(e,t,n,r=!1)=>{let i=gn(e,t);if(!i)return`refused`;if(i===`wait`)return`pending`;let{pass:a,key:o,transform:s,gpu:c}=i;if(on&&_n(on.key,o))return yn(on,e,t),`ready`;if(sn&&!_n(sn.key,o)&&mn(),!sn){if(c&&c.inputsOwner()!==e.gpu?.inputs)return`refused`;c&&we&&t.fuzz!==void 0&&t.fuzz.amount>0&&we.warmOrderSet();let n={block:r};sn={key:o,mode:n,steps:c?fn(e,t,o,s,a,c,n):un(e,t,o,s,a)}}let l=sn;for(l.mode.block=r;n();){let n;try{n=l.steps.next()}catch(e){throw sn=void 0,e}if(n.done)return sn=void 0,pn(n.value),yn(n.value,e,t),`ready`;if(n.value===`wait`)return`pending`}return`pending`},yn=(e,t,n)=>{let r=n.fuzz;if(!we||r===void 0||!(Number.isFinite(r.amount)&&r.amount>0))return;let i=e.gpu;we.prepareOrderSet(e.orders,t.levels[0].count,i?{texture:i.orders,blockRows:i.orderRows}:void 0)},bn=(e,t)=>{let n=gn(e,t);return n!==void 0&&n!==`wait`&&on!==void 0&&_n(on.key,n.key)},xn=(e,t)=>{let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=e[i+1]-e[i];return{k0:i,f:a>0?Math.min(1,Math.max(0,(r-e[i])/a)):0}},Sn=(e,t,n)=>{if(!Vt(n))return!1;Ht=()=>Sn(e,t,n);try{return Cn(e,t,n)}finally{Kt()}},Cn=(e,t,r)=>{let i=gn(e,r);if(!i||i===`wait`||!on||!_n(on.key,i.key))return!1;let a=i.pass,o=e.levels[0],s=on,c=t.e;if(t.lines){c=-1/0;for(let e=0;e<t.lines.length;e+=1)t.lines[e]>c&&(c=t.lines[e])}let l=xn(s.levels,c),u=s.zLimits[l.k0]+(s.zLimits[l.k0+1]-s.zLimits[l.k0])*l.f;typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(u=t.zLimit);let d,f=r.fuzz;if(f!==void 0&&Number.isFinite(f.amount)&&f.amount>0){let e=t.e;if(t.lines){e=1/0;for(let n=0;n<t.lines.length;n+=1)t.lines[n]<e&&(e=t.lines[n])}let n=xn(s.levels,e),r=xn(s.levels,c),i=n.k0,a=r.f>0?r.k0+1:r.k0,o=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let e=i;e<=a;e+=1)for(let t=0;t<3;t+=1)o[t]=Math.min(o[t],s.boxes[6*e+t]),l[t]=Math.max(l[t],s.boxes[6*e+3+t]);typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(l[2]=t.zLimit),d={lo:o,hi:l}}let p=xn(s.levels,t.e),m=p.f<.5?p.k0:p.k0+1,h=s.gpu;return Jt(o,r,{zLimit:u,sides:s.sides,...d?{centerBox:d,orderSet:{orders:s.orders,index:m}}:{},...t.flow?{flow:t.flow}:{},...h?{remap:{texture:h.orders,row0:m*h.orderRows,points:h.points}}:{},prepare:e=>{if(bt(o,s.sides,e),!h&&s.stripBuffer&&s.ribbon===rt&&(s.orderLevel!==m||s.generation!==ct)){n.bindVertexArray(Be),n.bindBuffer(n.COPY_READ_BUFFER,s.stripBuffer);let e=Uint32Array.BYTES_PER_ELEMENT;n.copyBufferSubData(n.COPY_READ_BUFFER,n.ELEMENT_ARRAY_BUFFER,m*rt*e,ot*e,rt*e),n.bindBuffer(n.COPY_READ_BUFFER,null),n.bindVertexArray(null),it.set(s.orders[m]),st.set(s.strips.subarray(m*rt,(m+1)*rt)),ct+=1,s.orderLevel=m,s.generation=ct}pt=void 0,a.interpolate(s.set,t.e,t.lines,{points:He,pointRows:s.pointRows,shadow:Ue,shadowRows:s.shadowRows,lines:We,lineRows:s.lineRows})}}),!0},wn=(e,t,n)=>{let r=an();if(!r)return!1;if(t.length<n*2*4)throw Error(`stretchInputs: 入力が短い`);return r.setInputs(e,t,n),!0},Tn=(e,t,n)=>{let r=on,i=r?.gpu;if(!r||!i||r.key[0]!==e)return;let a=i.layers,o=i.count,s=i.points,c=i.knots,l=Math.min(4,o),u=new Int32Array(l).fill(-1),d=new Float64Array(l).fill(-1/0),f=new Int32Array(l),p=new Float64Array(l);for(let e=0;e<o;e+=1){let r=t!==void 0&&t.length===o?t[e]:n,s=e*a,m=Math.min(c[s+a-1],Math.max(c[s],Number.isFinite(r)?r:c[s])),h=0;for(let e=1;e<a-1;e+=1)m>=c[s+e]&&c[s+e+1]>c[s+e]&&(h=e);let g=c[s+h],_=c[s+h+1],v=g<=0,y=v?Math.sqrt(Math.max(m,0)):m-g,b=v?Math.sqrt(Math.max(_,0)):_-g,x=b>0?Math.min(1,Math.max(0,y/b)):0,S=i.tops[h*o+e],C=S+(i.tops[(h+1)*o+e]-S)*x;if(!(C>d[l-1]))continue;let w=l-1;for(;w>0&&C>d[w-1];)d[w]=d[w-1],u[w]=u[w-1],f[w]=f[w-1],p[w]=p[w-1],--w;d[w]=C,u[w]=e,f[w]=h,p[w]=x}let m=0;for(let e=0;e<l;e+=1){let t=u[e];if(t<0)continue;let n=f[e]*o*s+t*s,r=n+o*s,a=p[e];for(let e=0;e<s;e+=1){let t=i.z[n+e]+(i.z[r+e]-i.z[n+e])*a;t>m&&(m=t)}}return m},En=(e,t,n)=>{let r=an();if(r&&r.inputsOwner()===e.inputs)return r.probe(t,n,e.wire,e.count)},Dn,On,kn=new Float32Array(16),An=(e,t,r,i,a)=>{let o=e.start[e.count]??0,s=Ge?.transform??1,c=n.drawingBufferWidth/s,l=n.drawingBufferHeight/s,u=t.mesh??{},d=X(u.threadWiden,0),f=X(u.threadMinRadius,jo),{camera:p,zoom:m,width:h,zLimit:g}=Tt(e,t,c,l),_=Math.max(1,Math.ceil(o*3/Bo)),v=Math.max(1,Math.ceil(o/Bo)),y=Math.max(1,Math.ceil(Lo*e.count/Bo)),b=new Float32Array(Bo*_*4),x=new Float32Array(Bo*y*4),S=new Float32Array(Bo*v*Uo);return Fe(`items`,()=>{ii(e,b),xt(e,S),rc(e,b,x,p,{pixelScale:m*(p.fov>0?p.eye:1)*s,radius:h/2,widen:d,minRadius:f,fringe:Wo,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:i});for(let e=0,t=7;e<o;e+=1,t+=12)b[t]=2*Math.floor(b[t]/2)}),Fe(`upload`,()=>{a.setBase(b,_,x,y,o,e.count),cn(_,v,y)}),{key:r,items:e,tuck:i,zLimit:g,box:Lr(e),shadow:S,pointRows:_,shadowRows:v,lineRows:y,orderView:void 0,orderGeneration:-1}},jn=(e,t,n,r)=>{if(!Vt(t))return!1;let i=Pe(r,()=>Nn(e,t,n));return i&&(Ht=()=>jn(e,t,n)),Kt(),i},Mn,Nn=(e,t,r)=>{if(t.band||t.material?.name===`glass`)return!1;let a=t.fuzz;if(a!==void 0&&Number.isFinite(a.amount)&&a.amount>0||e.count===0||(e.start[e.count]??0)===0)return!1;if(Dn===void 0){if(l){if(Mn??=gi(n,Bo,Lo,es),!Mn.ready())return!1;Dn=Mn.pass()}else Dn=_i(n,Bo,Lo,es)}let o=Dn;if(!o)return!1;let s=Io(t.mesh?.tuckRatio),c=On;c&&c.key===r&&c.items===e&&Object.is(c.tuck,s)||(c=An(e,t,r,s,o),On=c);let u=c;return Jt(e,t,{zLimit:u.zLimit,box:u.box,prepare:(t,r)=>{Fe(`items`,()=>{(mt!==u||$e!==r.sides)&&(bt(e,r.sides,t),mt=u);let n=u.orderView;n&&u.orderGeneration===ct&&Object.is(n[0],t[2])&&Object.is(n[1],t[6])&&Object.is(n[2],t[10])||(ft(e,t),u.orderView=[t[2],t[6],t[10]],u.orderGeneration=ct)}),pt!==u&&(Fe(`upload`,()=>{n.activeTexture(i),n.bindTexture(n.TEXTURE_2D,Ue),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Bo,u.shadowRows,n.RGBA,n.FLOAT,u.shadow),n.activeTexture(n.TEXTURE0)}),pt=u),o.run({viewProj:k(r.camera,kn),pixelScale:r.pixelScale,radius:r.width/2,widen:r.widen,minRadius:r.minRadius,tuck:r.tuck,fringe:Wo,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:He,pointRows:u.pointRows,lines:We,lineRows:u.lineRows})}}),!0};return vt(t),{draw(e,t){Yt(Ks(e),t)},drawTyped:Yt,drawStretch:Sn,prepareStretch:vn,stretchReady:bn,stretchInputs:wn,stretchGpuUsable:()=>an()!==null,stretchTop:Tn,stretchShapeProbe:En,hairOrderTables:()=>we?.orderTables()??null,stretchKnots:()=>{let e=on,t=e?.gpu;return e&&t?{grid:e.levels,layers:t.layers,count:t.count,knots:t.knots}:void 0},stretchStyleUsable:hn,drawCamera:jn,resize:yt,materialNote:()=>P&&(F?ht?.silkUnavailable()??!1:N)||R&&(F?ht?.rubberUnavailable()??!1:L)||re&&(F?ht?.glassUnavailable()??!1:K||Re().failed)||re&&F&&(ht?.thickUnavailable()??!1)||re&&F&&(ht?.scatterUnavailable()??!1)||F&&(ht?.boxWallUnavailable()??!1)?fr:null,hairNote:()=>Oe&&(we?.failed()??!1)?Pi:null,hairPathNote:()=>{let e=Oe&&we?we.bodyPath():null;return we&&e?Fi(we.layerFormat(),e):null}}}var oc=Object.freeze({strokeFoldBend:75,strokeTurnMax:120,strokeFoldWindow:3,strokeFoldMinBox:10,strokeFitGlobalIter:6,strokeFitGlobalReach:3,strokeFitSearch:5,strokeFitSearchCost:.3,strokeFitStrokeIter:4,strokeFitStrokeReach:2,strokeFitAngle:37,strokeFitSnapIter:6,strokeFitSnapReach:1,strokeFitSmooth:1,strokeFitTip:.5,strokeFitJoinReach:2,strokeFitJoinBand:1.5,strokeFitCrossTol:2}),sc=64,cc=1.25,lc=cc,uc=e=>Number.isFinite(e)?Math.max(0,Math.floor(e)):e===1/0?sc:0,dc=e=>{if(!e.length)return 0;let t=Float64Array.from(e).sort(),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2},fc=(e,t)=>{if(!e.length)return 0;let n=Float64Array.from(e).sort();return n[Math.min(n.length-1,Math.floor(t*n.length))]},pc=(e,t)=>{let n=10**t;return Math.round(e*n)/n};function mc(e,t){try{return bc(e,t,null)}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}function hc(e,t,n,r,i){let a=dc(e);return{offMed:pc(a,3),offP90:pc(Math.max(a,fc(e,.9)),3),cover:pc(t/Math.max(1,n),3),skelUnexplained:pc(r/Math.max(1,i),3)}}function gc(e,t,n){try{return bc(e,t,n)}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}function _c(e,t){if(!(e[0]>=6))return null;let n=[[e[3],e[4],e[1]],[e[4],e[5],e[2]],[e[1],e[2],e[0]]],r=jc(n,[e[8],e[9],e[6]]),i=jc(n,[e[10],e[11],e[7]]);if(!r||!i)return null;let a=[r[0],r[1],r[2]+t[0]-r[0]*t[0]-r[1]*t[1],i[0],i[1],i[2]+t[1]-i[0]*t[0]-i[1]*t[1]];return a.every(Number.isFinite)?a:null}function vc(e,t){let n=e[0];if(!(n>0))return null;let r=e[1]/n,i=e[2]/n,a=e[6]/n,o=e[7]/n,s=e[3]+e[5]-n*(r*r+i*i),c=e[8]+e[11]-n*(r*a+i*o),l=e[10]-e[9]-n*(r*o-i*a);if(!(s>=1e-9))return null;let u=c/s,d=l/s,f=a-(u*r-d*i),p=o-(d*r+u*i),m={a:u,b:d,tx:f+t[0]-u*t[0]+d*t[1],ty:p+t[1]-d*t[0]-u*t[1]};return Number.isFinite(m.a+m.b+m.tx+m.ty)?m:null}var yc=e=>{let t=0,n=0,r=0;for(let i of e)for(let e of i)t+=e[0],n+=e[1],r+=1;return r>0&&Number.isFinite(t+n)?[t/r,n/r]:[0,0]};function bc(e,t,n){let r=Math.max(0,Math.floor(e.width)||0),i=Math.max(0,Math.floor(e.height)||0),a=r*i,o=e.mask,s=e.r,c=e.skeleton,l=e.char;if(a===0)return{ok:!1,reason:`empty raster`};if(!l||!Array.isArray(l.s)||l.s.length===0)return{ok:!1,reason:`no strokes in data`};let u=e=>o[e]!==0&&s[e]>0,d=(e,t)=>{let n=Math.floor(e),a=Math.floor(t);return n>=0&&a>=0&&n<r&&a<i&&u(a*r+n)},f=(e,t)=>e>=0&&t>=0&&e<r&&t<i&&o[t*r+e]!==0?s[t*r+e]:0,p=(e,t)=>{let n=e-.5,r=t-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;return(1-s)*((1-o)*f(i,a)+o*f(i+1,a))+s*((1-o)*f(i,a+1)+o*f(i+1,a+1))},m=Math.cos(t.strokeFitAngle*Math.PI/180),h=[];for(let e=0;e<a;e+=1){if(!c[e]||!u(e))continue;let t=e%r,n=(e-t)/r,a=0,o=0,l=0;for(let e=-3;e<=3;e+=1)for(let s=-3;s<=3;s+=1){let u=t+s,d=n+e;u<0||d<0||u>=r||d>=i||!c[d*r+u]||(a+=s*s,o+=e*e,l+=s*e)}let d=.5*Math.atan2(2*l,a-o);h.push({x:t+.5,y:n+.5,ox:Math.cos(d),oy:Math.sin(d),r:s[e]})}let g=Math.ceil(r/8)+1,_=new Map;h.forEach((e,t)=>{let n=Math.floor(e.y/8)*g+Math.floor(e.x/8),r=_.get(n);r||_.set(n,r=[]),r.push(t)});let v=r+i;if(n?.begin){let e=new Float32Array(a);for(let t=0;t<a;t+=1)e[t]=u(t)?s[t]:0;let t=new Float32Array(4*h.length);h.forEach((e,n)=>{t[4*n]=e.x,t[4*n+1]=e.y,t[4*n+2]=e.ox,t[4*n+3]=e.oy}),n.begin(r,i,e,t)}let y=(e,t,n,r)=>{if(!(n>0))return-1;let i=Math.min(n,v),a=-1,o=i*i,s=Math.ceil(i/8),c=Math.floor(e/8),l=Math.floor(t/8);for(let n=l-s;n<=l+s;n+=1)for(let i=c-s;i<=c+s;i+=1){if(i<-1||i>g)continue;let s=_.get(n*g+i);if(s)for(let n of s){let i=h[n],s=(i.x-e)**2+(i.y-t)**2;s>=o||r&&Math.abs(r[0]*i.ox+r[1]*i.oy)<m||(o=s,a=n)}}return a},b=e.box,x=Math.max(0,Math.floor(b.x0)),S=Math.min(r-1,Math.ceil(b.x1)),C=Math.max(0,Math.floor(b.y0)),w=Math.min(i-1,Math.ceil(b.y1)),T=r,E=i,D=-1,O=-1;for(let e=C;e<=w;e+=1)for(let t=x;t<=S;t+=1)o[e*r+t]&&(t<T&&(T=t),t>D&&(D=t),e<E&&(E=e),e>O&&(O=e));if(D<0)return{ok:!1,reason:`no glyph pixels in the box`};let k=(e,t)=>e>=T&&e<=D+1&&t>=E&&t<=O+1,A=dc(h.filter(e=>k(e.x,e.y)).map(e=>e.r))||2,j=[];for(let e of l.s){let t=e.c;if(!Array.isArray(t)||t.length<8||!t.every(e=>Number.isFinite(e)))return{ok:!1,reason:`bad stroke data`};j.push(Ec(Tc(t),1))}let M=1/0,N=1/0,P=-1/0,F=-1/0;for(let e of j)for(let[t,n]of e)M=Math.min(M,t),P=Math.max(P,t),N=Math.min(N,n),F=Math.max(F,n);let I=T+A,ee=D+1-A,L=E+A,R=O+1-A,z=(ee-I)/Math.max(1e-6,P-M),B=(R-L)/Math.max(1e-6,F-N);P-M<.25*(F-N)&&(z=B),F-N<.25*(P-M)&&(B=z);let V=Math.sqrt(Math.abs(z*B))||1,H=e=>e/V,te=t.strokeFoldWindow,U=Number.isFinite(te)?Math.max(0,te):te===1/0?1/0:0,W=t.strokeFoldMinBox,ne=e=>{let n=Dc(e),r=n[n.length-1];if(!(r>0))return[];let i=t=>{let i=Math.max(0,Math.min(r,t)),a=kc(n,i),o=Math.min(e.length-1,a+1),s=n[o]>n[a]?(i-n[a])/(n[o]-n[a]):0;return[e[a][0]+(e[o][0]-e[a][0])*s,e[a][1]+(e[o][1]-e[a][1])*s]},a=(e,t)=>{let n=i(e-t-.5),r=i(e-t),a=i(e+t),o=i(e+t+.5),s=r[0]-n[0],c=r[1]-n[1],l=o[0]-a[0],u=o[1]-a[1],d=Math.hypot(s,c)*Math.hypot(l,u);return d>1e-9?Math.acos(Math.max(-1,Math.min(1,(s*l+c*u)/d)))*180/Math.PI:0},o=[];if(Number.isFinite(U)){let e=[];for(let t=U;t<=r-U;t+=.25)e.push([t,a(t,U)]);for(let n=0;n<e.length;n+=1){let[r,i]=e[n];if(!(i>=t.strokeFoldBend))continue;let a=!0;for(let t=0;t<e.length;t+=1)if(!(Math.abs(e[t][0]-r)>U)&&(e[t][1]>i||e[t][1]===i&&t<n)){a=!1;break}a&&(!o.length||r-o[o.length-1].a>2*U)&&o.push({a:r,deg:i})}}let s=t.strokeTurnMax;if(!Number.isNaN(s)&&s!==1/0){let e=Number.isFinite(U)?U:0,t=0,n=null,a=0,c=[];for(let l=0;l+1<=r;l+=1){let r=i(l),u=i(l+1),d=Math.atan2(u[1]-r[1],u[0]-r[0]);if(n!==null&&!o.some(t=>Math.abs(t.a-l)<2*e)){let e=Math.abs(d-n);e>Math.PI&&(e=2*Math.PI-e),t+=e*180/Math.PI}o.some(e=>Math.abs(e.a-l)<1)&&(t=0),n=d,t>s&&l-a>2*e&&(c.push({a:l,deg:t}),t=0,a=l)}o.push(...c),o.sort((e,t)=>e.a-t.a)}let c=[],l=0;for(let e of o)e.a-l>=W&&r-e.a>=W&&(c.push({f:e.a/r,deg:e.deg}),l=e.a);return c},G=j.map((e,t)=>({data:t,pts:Ec(e.map(([e,t])=>[I+(e-M)*z,L+(t-N)*B]),1),cusps:ne(e),cuspPts:[]})),re=uc(t.strokeFitGlobalIter);for(let e=0;e<re;e+=1){if(n?.icpSums){let e=G.map(e=>e.pts),r=yc(e),i=n.icpSums(e,null,t.strokeFitGlobalReach*A,NaN,e.map(()=>r)),a=new Float64Array(12);for(let t=0;t<e.length;t+=1)for(let e=0;e<12;e+=1)a[e]+=i[12*t+e];let o=_c(a,r);if(!o)break;let s=0;for(let e of G)e.pts=e.pts.map(([e,t])=>{let n=o[0]*e+o[1]*t+o[2],r=o[3]*e+o[4]*t+o[5];return s=Math.max(s,Math.hypot(n-e,r-t)),[n,r]});if(s<1e-4)break;continue}let e=[],r=[];for(let n of G)for(let i of n.pts){let n=y(i[0],i[1],t.strokeFitGlobalReach*A);n>=0&&(e.push(i),r.push([h[n].x,h[n].y]))}let i=Ac(e,r);if(!i)break;let a=0;for(let e of G)e.pts=e.pts.map(([e,t])=>{let n=i[0]*e+i[1]*t+i[2],r=i[3]*e+i[4]*t+i[5];return a=Math.max(a,Math.hypot(n-e,r-t)),[n,r]});if(a<1e-4)break}{let e=Math.round(t.strokeFitSearch*A),a=Number.isFinite(e)?Math.min(Math.max(0,e),Math.max(r,i)):e===1/0?Math.max(r,i):0;if(a>0){let e=A,r=Math.max(1,Math.round(A/4)),i=t.strokeFitSearchCost;if(n?.search){let t=Math.floor(2*a/r)+1,o=1+t*t,s=G.map(e=>e.pts.map((t,n)=>{let r=Oc(e.pts,n,3);return[-r[1],r[0]]})),c=n.search(G.map(e=>e.pts),s,a,r,e,A);G.forEach((e,t)=>{let n=e.pts.length,s=t*o,l=[0,0],u=c[s],d=1;for(let e=-a;e<=a;e+=r)for(let t=-a;t<=a;t+=r,d+=1){let r=Math.hypot(t,e),o=r===0?c[s+d]:c[s+d]-i*n*.5*r/Math.max(1,a);o>u&&(u=o,l=[t,e])}(l[0]||l[1])&&(e.pts=e.pts.map(([e,t])=>[e+l[0],t+l[1]]))})}for(let t of n?.search?[]:G){let n=t.pts.length,o=t.pts.map((e,n)=>{let r=Oc(t.pts,n,3);return[-r[1],r[0]]}),s=(r,s)=>{let c=0;for(let i=0;i<n;i+=2){let n=t.pts[i][0]+r,a=t.pts[i][1]+s;if(!d(n,a))continue;let l=p(n,a)-.5*(p(n+e*o[i][0],a+e*o[i][1])+p(n-e*o[i][0],a-e*o[i][1]));c+=1+Math.max(0,l)/A}let l=Math.hypot(r,s);return l===0?c:c-i*n*.5*l/Math.max(1,a)},c=[0,0],l=s(0,0);for(let e=-a;e<=a;e+=r)for(let t=-a;t<=a;t+=r){let n=s(t,e);n>l&&(l=n,c=[t,e])}(c[0]||c[1])&&(t.pts=t.pts.map(([e,t])=>[e+c[0],t+c[1]]))}}}let K=uc(t.strokeFitStrokeIter);if(n?.icpSums){let e=G.slice();for(let r=0;r<K&&e.length;r+=1){let r=e.map(e=>e.pts),i=r.map(e=>e.map((t,n)=>Oc(e,n,3))),a=r.map(e=>yc([e])),o=n.icpSums(r,i,t.strokeFitStrokeReach*A,m,a),s=[];e.forEach((e,t)=>{let n=o.subarray(12*t,12*t+12);if(n[0]<Math.max(5,.3*e.pts.length))return;let r=vc(n,a[t]);if(!r)return;let i=0;e.pts=e.pts.map(([e,t])=>{let n=r.a*e-r.b*t+r.tx,a=r.b*e+r.a*t+r.ty;return i=Math.max(i,Math.hypot(n-e,a-t)),[n,a]}),i<1e-4||s.push(e)}),e=s}}for(let e of n?.icpSums?[]:G)for(let n=0;n<K;n+=1){let n=[],r=[],i=e.pts.length;for(let a=0;a<i;a+=1){let i=Oc(e.pts,a,3),o=y(e.pts[a][0],e.pts[a][1],t.strokeFitStrokeReach*A,i);o>=0&&(n.push(e.pts[a]),r.push([h[o].x,h[o].y]))}if(n.length<Math.max(5,.3*i))break;let a=Mc(n,r);if(!a)break;let o=0;if(e.pts=e.pts.map(([e,t])=>{let n=a.a*e-a.b*t+a.tx,r=a.b*e+a.a*t+a.ty;return o=Math.max(o,Math.hypot(n-e,r-t)),[n,r]}),o<1e-4)break}{let e=uc(t.strokeFitSnapIter),r=t.strokeFitSmooth;for(let i=0;i<e;i+=1){let e=0;if(n?.snap){let i=G.map(e=>e.pts),a=i.map(e=>Number.isFinite(r)?Math.max(1,r*A):r===1/0?Math.max(1,e.length):1),o=n.snap(i,i.map(e=>e.map((t,n)=>Oc(e,n,2))),t.strokeFitSnapReach*A,m,a);if(e=o.moved,G.forEach((e,t)=>{e.pts=Ec(o.rows[t],1)}),e<.001)break}else{for(let n of G){let i=n.pts.length,a=Array(i);for(let e=0;e<i;e+=1){let r=Oc(n.pts,e,2),[i,o]=n.pts[e],s=y(i,o,t.strokeFitSnapReach*A,r);a[e]=s>=0?[h[s].x-i,h[s].y-o]:[0,0]}let o=Number.isFinite(r)?Math.max(1,r*A):r===1/0?Math.max(1,i):1,s=Math.min(i,Math.ceil(3*o)),c=[];for(let t=0;t<i;t+=1){let r=0,l=0,u=0;for(let e=Math.max(0,t-s);e<=Math.min(i-1,t+s);e+=1){let n=Math.exp(-((t-e)**2)/(2*o*o));r+=n*a[e][0],l+=n*a[e][1],u+=n}let d=u>0?r/u:0,f=u>0?l/u:0;e=Math.max(e,Math.hypot(d,f)),c.push([n.pts[t][0]+d,n.pts[t][1]+f])}n.pts=Ec(c,1)}if(e<.001)break}}}for(let e of G){let t=Dc(e.pts),n=t[t.length-1];e.cuspPts=e.cusps.map(r=>{let i=kc(t,r.f*n);return{x:e.pts[i][0],y:e.pts[i][1],deg:r.deg}})}let ie=G.map(()=>[0,0]);{let e=t.strokeFitJoinBand,n=r+i;for(let r of G)for(let i of[0,1]){let a=i===0?r.pts.slice().reverse():r.pts.slice();for(;a.length>2&&!d(a[a.length-1][0],a[a.length-1][1]);)a.pop();let o=Oc(a,a.length-1,3),s=G.filter(e=>e!==r),c=0;if(d(a[a.length-1][0],a[a.length-1][1])&&(o[0]!==0||o[1]!==0))for(let r=0;r<n;r+=1){let[n,r]=a[a.length-1],i=n+o[0],l=r+o[1];if(!d(i,l)||p(i,l)<t.strokeFitTip*A)break;let u=e*Math.max(p(i,l),1),f=!1;if(u>0)for(let e of s){for(let t=0;t<e.pts.length;t+=2){let n=e.pts[t];if((n[0]-i)**2+(n[1]-l)**2<u*u){f=!0;break}}if(f)break}if(f)break;a.push([i,l]),c+=1}ie[r.data][i]=pc(H(c),2),r.pts=i===0?a.reverse():a}}let q=[];for(let e of G){let t=e.pts.map(e=>d(e[0],e[1])),n=[],r=-1;for(let e=0;e<=t.length;e+=1)e<t.length&&t[e]?r<0&&(r=e):r>=0&&(n.push([r,e]),r=-1);if(!n.length)continue;let i=([t,n])=>{let r=0;for(let i=t+1;i<n;i+=1)r+=Math.hypot(e.pts[i][0]-e.pts[i-1][0],e.pts[i][1]-e.pts[i-1][1]);return H(r)},a=n.filter(e=>e[1]-e[0]>=2&&i(e)>=W);if(!a.length){let e=0;for(let t=1;t<n.length;t+=1)n[t][1]-n[t][0]>n[e][1]-n[e][0]&&(e=t);a=[n[e]]}let o=e.cuspPts.map(t=>{let n=-1,r=1/0;return e.pts.forEach((e,i)=>{let a=(e[0]-t.x)**2+(e[1]-t.y)**2;a<r&&(r=a,n=i)}),n});a.forEach(([t,n],r)=>{q.push({data:e.data,run:r,pts:e.pts.slice(t,n),cuspPts:e.cuspPts.filter((e,r)=>o[r]>t&&o[r]<n-1)})})}if(!q.length)return{ok:!1,reason:`no centreline inside the glyph`};let ae=n?.quality?n.quality(q.map(e=>e.pts),q.map(e=>e.pts.map(e=>Math.max(1,p(e[0],e[1])))),A,o,[T,E,D,O]):Ve(q.map(e=>e.pts)),oe=[],J=[],se=[];{let e=new Map;for(let t of q){let n=t.pts,r=n.length,i=t.cuspPts.map(e=>{let t=0,r=1/0;return n.forEach((n,i)=>{let a=(n[0]-e.x)**2+(n[1]-e.y)**2;a<r&&(r=a,t=i)}),{i:t,deg:e.deg}}).sort((e,t)=>e.i-t.i),a=[];for(let e of i){let t=a.length?a[a.length-1].i:0;e.i-t>=2&&r-1-e.i>=2&&a.push(e)}let o=0,s=e.get(t.data)??0;for(let e of[...a,{i:r-1,deg:NaN}]){let i=e.i;J.push({data:t.data,run:t.run,sub:s,pts:n.slice(o,i+1)}),i<r-1&&se.push({a:J.length-1,b:J.length,x:n[i][0],y:n[i][1],deg:e.deg}),o=i,s+=1}e.set(t.data,s);for(let e of a)oe.push({stroke:t.data,deg:pc(Math.abs(e.deg),1)})}}let ce=J.map(e=>Dc(e.pts)),le=e=>ce[e][ce[e].length-1],ue=t.strokeFitJoinReach,de=.5*ue,fe=t.strokeFitJoinBand,pe=(e,t,n)=>t<n||t>le(e)-n,me=(e,t)=>J[e].data===J[t].data&&J[e].run===J[t].run&&Math.abs(J[e].sub-J[t].sub)===1,he=(e,t)=>J[e].data===J[t].data&&J[e].run!==J[t].run,Y=[];for(let e of se)Y.push({kind:`C`,i:e.a,j:e.b,x:e.x,y:e.y,fold:e.deg,ends:[[e.a,1/0],[e.b,0]]});let ge=1.5*ue*A,_e=[];for(let e=0;e<J.length;e+=1)for(let t=e;t<J.length;t+=1)e!==t&&he(e,t)||_e.push([e,t]);let ve=xc(n,J.map(e=>e.pts),ce,_e,ge);for(let t=0;t<_e.length;t+=1){let[n,r]=_e[t];{let i=me(n,r),a=ve[t];for(let t of a){if(i){let e=J[Math.min(n,r)].pts,i=e[e.length-1];if(Math.hypot(t.x-i[0],t.y-i[1])<2*A)continue}if(Y.some(e=>e.i===n&&e.j===r&&Math.hypot(e.x-t.x,e.y-t.y)<2*A))continue;if(n===r){Y.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:Math.min(t.ai,t.aj),over:r,ao:Math.max(t.ai,t.aj),self:!0});continue}let a=Math.max(p(t.x,t.y),1),o=de*a,s=fe*a,c=Cc(J[n].pts,ce[n],t.ai,J[r].pts,ce[r],s),l=Cc(J[r].pts,ce[r],t.aj,J[n].pts,ce[n],s),u=pe(n,t.ai,o)||c!==null,d=pe(r,t.aj,o)||l!==null;!u&&!d?e.strokeOver===!0?Y.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:r,au:t.aj,over:n,ao:t.ai,self:!1}):Y.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:t.ai,over:r,ao:t.aj,self:!1}):u&&!d?Y.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:n,ae:t.ai,side:c,pass:r,ap:t.aj,extend:!1}):!u&&d?Y.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:r,ae:t.aj,side:l,pass:n,ap:t.ai,extend:!1}):Y.push({kind:`C`,i:n,j:r,x:t.x,y:t.y,ends:[[n,t.ai],[r,t.aj]],fold:null})}}}{let e=e=>e.side===null?e.ae<le(e.end)/2?0:1:e.side,t=new Map;for(let n of Y){if(n.kind!==`T`)continue;let r=e(n),i=`${n.end},${r}`,a=t.get(i);(!a||(r===1?n.ae<a.ae:n.ae>a.ae))&&t.set(i,n)}for(let n=Y.length-1;n>=0;--n){let r=Y[n];r.kind===`T`&&t.get(`${r.end},${e(r)}`)!==r&&Y.splice(n,1)}}for(let e=0;e<J.length;e+=1)for(let t of[0,1]){let n=J[e].pts,r=t===0?n[0]:n[n.length-1],i=Math.max(p(r[0],r[1]),1),a=ue*i+2;if(Y.some(t=>t.kind===`T`&&t.end===e&&Math.hypot(t.x-r[0],t.y-r[1])<a||t.kind===`C`&&t.ends.some(([t])=>t===e)&&Math.hypot(t.x-r[0],t.y-r[1])<a))continue;let o=null;for(let t=0;t<J.length;t+=1){if(t===e||me(e,t)||he(e,t))continue;let n=Fc(J[t].pts,ce[t],r[0],r[1]);n.d<ue*i&&(!o||n.d<o.d)&&(o={...n,b:t})}if(!o)continue;let s=!0,c=Math.max(1,Math.ceil(o.d*2));for(let e=0;e<=c;e+=1)if(!d(r[0]+(o.x-r[0])*e/c,r[1]+(o.y-r[1])*e/c)){s=!1;break}if(!s)continue;let l=de*Math.max(p(o.x,o.y),1),u=t===0?0:le(e);pe(o.b,o.a,l)?Y.push({kind:`C`,i:e,j:o.b,x:(r[0]+o.x)/2,y:(r[1]+o.y)/2,ends:[[e,u],[o.b,o.a]],fold:null}):(Y.push({kind:`T`,i:e,j:o.b,x:o.x,y:o.y,end:e,ae:u,side:null,pass:o.b,ap:o.a,extend:!0}),J[e].pts=Ec(t===0?[[o.x,o.y],...n]:[...n,[o.x,o.y]],1),ce[e]=Dc(J[e].pts))}let ye=(e,t,n,r,i)=>{let a=le(e),o=J[e].pts,s=i===0||i!==1&&t<a/2,c=Fc(o,ce[e],n,r).a,l=kc(ce[e],c);if(s){if(l+1>=o.length)return;J[e].pts=[[n,r],...o.slice(l+1)]}else{if(l<1)return;J[e].pts=[...o.slice(0,l+1),[n,r]]}J[e].pts=Ec(J[e].pts,1),ce[e]=Dc(J[e].pts)};for(let e of Y)if(e.kind===`T`&&!e.extend)ye(e.end,e.ae,e.x,e.y,e.side);else if(e.kind===`C`&&e.fold===null)for(let[t,n]of e.ends)ye(t,n,e.x,e.y,null);for(let e=Y.length-1;e>=0;--e){let t=Y[e];(t.kind===`X`?[t.under,t.over]:t.kind===`T`?[t.end,t.pass]:t.ends.map(([e])=>e)).some(e=>J[e].pts.length<2||Fc(J[e].pts,ce[e],t.x,t.y).d>2*A)&&Y.splice(e,1)}for(let e of Y)if(e.kind===`X`){if(e.self){let t=Ic(J[e.under].pts,ce[e.under],e.x,e.y,ge);t&&(e.au=t[0],e.ao=t[1])}else e.au=Fc(J[e.under].pts,ce[e.under],e.x,e.y).a,e.ao=Fc(J[e.over].pts,ce[e.over],e.x,e.y).a}else e.kind===`T`&&(e.ap=Fc(J[e.pass].pts,ce[e.pass],e.x,e.y).a,e.ae=Fc(J[e.end].pts,ce[e.end],e.x,e.y).a<le(e.end)/2?0:le(e.end));let be=0;if(n?.dup)be=n.dup(J.map(e=>e.pts),J.map(e=>e.data),Y.map(e=>[e.x,e.y]),A);else{let e=(e,t)=>Y.some(n=>Math.hypot(n.x-e,n.y-t)<2*A),t=(.5*A)**2;for(let n=0;n<J.length;n+=1)for(let r of J[n].pts){if(e(r[0],r[1]))continue;let i=!1;for(let e=0;e<J.length&&!i;e+=1)if(J[e].data!==J[n].data){for(let n of J[e].pts)if((n[0]-r[0])**2+(n[1]-r[1])**2<t){i=!0;break}}i&&(be+=1)}}let xe=J.map(()=>[]);for(let e of Y)e.kind===`X`&&xe[e.under].push({a:e.au});let Se=[],Ce=[];J.forEach((e,t)=>{if(Ce[t]=[],e.pts.length<1)return;let n=Lc(e.pts,ce[t],r,i),a=new Set;for(let e of xe[t]){let t=-1,r=1/0;n.forEach((n,i)=>{let o=Math.abs(n.a-e.a);o<r&&(r=o,t=i),o<.75&&a.add(i)}),t>=0&&a.add(t)}let o=[],s=[];n.forEach((e,t)=>{let n=a.has(t),r=e.p>=0&&u(e.p);n||!r?(s.length&&o.push({pts:s,endCut:n?`cross`:`out`}),s=[]):s.push(e)}),s.length&&o.push({pts:s,endCut:`end`});let c=[],l=[],d=()=>{if(!l.length)return;let e=l[0];for(let t of l)t.length>e.length&&(e=t);c.push(e),l=[]};for(let e of o)l.push(e.pts),e.endCut!==`out`&&d();d();for(let n of c){let r=zc(Rc(n));if(r.length<2)continue;let i=Se.length;Se.push({data:e.data,pix:r}),Ce[t].push({idx:i,a0:r[0].a,a1:r[r.length-1].a})}});let we=(e,t)=>{let n=Ce[e];if(!n||!n.length)return-1;if(t===1/0)return n[n.length-1].idx;let r=n[0],i=1/0;for(let e of n){let n=t<e.a0?e.a0-t:t>e.a1?t-e.a1:0;n<i&&(i=n,r=e)}return r.idx},Te=(e,t)=>{let n=(Ce[e]||[]).filter(e=>e.a1<=t+1e-6);return n.length?n[n.length-1].idx:-1},Ee=(e,t)=>{let n=(Ce[e]||[]).filter(e=>e.a0>=t-1e-6);return n.length?n[0].idx:-1},De=(e,t,n)=>{let r=Se[e].pix,i=r.length;return(r[0].x+.5-t)**2+(r[0].y+.5-n)**2<(r[i-1].x+.5-t)**2+(r[i-1].y+.5-n)**2?0:1},Oe=new Set,ke=[],Ae=Se.map(()=>[`tip`,`tip`]),je=new Map,Me=[...Y.filter(e=>e.kind===`C`&&e.fold!==null),...Y.filter(e=>e.kind===`X`),...Y.filter(e=>e.kind===`T`||e.kind===`C`&&e.fold===null)],Ne=e=>{let t=e.map(([e,t])=>e*2+t);if(new Set(t).size!==t.length||t.some(e=>Oe.has(e)))return!1;for(let e of t)Oe.add(e);return!0};for(let e of Me)if(e.kind===`X`){let t=we(e.over,e.ao),n=Te(e.under,e.au),r=Ee(e.under,e.au);if(t<0||n<0||r<0||n===r)continue;let i=[[n,De(n,e.x,e.y)],[r,De(r,e.x,e.y)]];if(!Ne(i))continue;for(let[e,t]of i)Ae[e][t]=`cross`;ke.push({x:e.x-.5,y:e.y-.5,kind:`X`,over:[t],ending:[n,r],under:i,underSelf:n===t||r===t||e.self,underMany:!1});let a=[J[e.under].data,J[e.over].data].sort((e,t)=>e-t).join(`,`);je.set(a,(je.get(a)??0)+1)}else if(e.kind===`T`){let t=we(e.pass,e.ap),n=we(e.end,e.ae);if(t<0||n<0||t===n)continue;let r=De(n,e.x,e.y);if(!Ne([[n,r]]))continue;Ae[n][r]=`joint`,ke.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[t],ending:[n],under:[],underSelf:!1,underMany:!1})}else{let t=e.ends.map(([e,t])=>we(e,t)).filter(e=>e>=0);if(t.length<2||t[0]===t[1])continue;let n=[[t[0],De(t[0],e.x,e.y)],[t[1],De(t[1],e.x,e.y)]];if(!Ne(n))continue;for(let[e,t]of n)Ae[e][t]=`joint`;ke.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[],ending:[t[0],t[1]],under:[],underSelf:!1,underMany:!1})}let Pe={strokes:Se.map((e,t)=>{let n=e.pix.length,r=new Int32Array(n),i=new Int32Array(n),a=new Float32Array(n);return e.pix.forEach((e,t)=>{r[t]=e.x,i[t]=e.y,a[t]=s[e.p]}),{x:r,y:i,r:a,ends:[Ae[t][0],Ae[t][1]]}}),junctions:ke},Fe=wc(e,r,i,Pe);if(Fe)return{ok:!1,reason:Fe};let Ie=H(A),Le=Sc(n,j,de*Ie,fe*Ie,1.5*ue*Ie,2*Ie),Re=0,ze=0;for(let e of new Set([...je.keys(),...Le.keys()])){let t=(je.get(e)??0)-(Le.get(e)??0);t>0?Re+=t:ze-=t}let Be=Number.isNaN(t.strokeFitCrossTol)?oc.strokeFitCrossTol:t.strokeFitCrossTol;return Re>=Be?{ok:!1,reason:`X pairs differ from the data: +${Re} / -${ze} (strokeFitCrossTol ${Be})`}:{ok:!0,graph:Pe,quality:{offMed:ae.offMed,offP90:ae.offP90,cover:ae.cover,skelUnexplained:ae.skelUnexplained,dup:pc(be/A,2),crossDiffPlus:Re,crossDiffMinus:ze,folds:oe,tipExtend:ie}};function Ve(e){let t=[];for(let n of e)for(let e of n){let n=y(e[0],e[1],6*A);t.push(n>=0?Math.hypot(h[n].x-e[0],h[n].y-e[1])/A:6)}let n=[];for(let t of e)for(let e of t)n.push([e[0],e[1],Math.max(1,p(e[0],e[1]))]);let i=new Map;n.forEach((e,t)=>{let n=Math.floor(e[1]/8)*g+Math.floor(e[0]/8),r=i.get(n);r||i.set(n,r=[]),r.push(t)});let a=1;for(let e of n)e[2]>a&&(a=e[2]);let s=(e,t,r,a)=>{let o=Math.ceil(a/8),s=Math.floor(e/8),c=Math.floor(t/8);for(let a=c-o;a<=c+o;a+=1)for(let c=s-o;c<=s+o;c+=1){if(c<-1||c>g)continue;let o=i.get(a*g+c);if(o)for(let i of o){let a=n[i],o=r(a);if((a[0]-e)**2+(a[1]-t)**2<=o*o)return!0}}return!1},c=0,l=0;for(let e=E;e<=O;e+=1)for(let t=T;t<=D;t+=1)o[e*r+t]&&(c+=1,s(t+.5,e+.5,e=>e[2]*lc+1,a*lc+1)&&(l+=1));let u=0,d=0;for(let e of h)k(e.x,e.y)&&(u+=1,s(e.x,e.y,()=>A,A)||(d+=1));return hc(t,l,c,d,u)}}function xc(e,t,n,r,i){if(e?.intersect){let a=e.intersect(t,n,r,i);if(!Array.isArray(a)||a.length!==r.length)throw Error(`intersect の返りの長さ ${Array.isArray(a)?a.length:typeof a} ≠ 対の数 ${r.length}`);return a}return r.map(([e,r])=>Nc(t[e],n[e],t[r],n[r],e===r,i))}function Sc(e,t,n,r,i,a){let o=new Map,s=t.map(e=>Dc(e)),c=[];for(let e=0;e<t.length;e+=1)for(let n=e;n<t.length;n+=1)c.push([e,n]);let l=xc(e,t,s,c,i),u=0;for(let e=0;e<t.length;e+=1)for(let i=e;i<t.length;i+=1){let c=l[u];u+=1;let d=[];for(let l of c){if(d.some(e=>Math.hypot(e.x-l.x,e.y-l.y)<a))continue;d.push(l);let c;if(e===i)c=!0;else{let a=s[e][s[e].length-1],o=s[i][s[i].length-1],u=l.ai<n||l.ai>a-n||Cc(t[e],s[e],l.ai,t[i],s[i],r)!==null,d=l.aj<n||l.aj>o-n||Cc(t[i],s[i],l.aj,t[e],s[e],r)!==null;c=!u&&!d}if(!c)continue;let u=`${e},${i}`;o.set(u,(o.get(u)??0)+1)}}return o}function Cc(e,t,n,r,i,a){if(!(a>0))return null;let o=t=>Fc(r,i,e[t][0],e[t][1]).d<=a,s=!0,c=!0;for(let r=0;r<e.length&&(t[r]<n?s&&!o(r)&&(s=!1):c&&!o(r)&&(c=!1),s||c);r+=1);return c?1:s?0:null}function wc(e,t,n,r){let{mask:i,r:a}=e,o=r.strokes.length;if(o===0)return`no strokes`;let s=0,c=0;for(let e=0;e<o;e+=1){let o=r.strokes[e],l=o.x.length;if(l<2)return`stroke ${e}: ${l} points`;let u=new Set,d=new Set;for(let r=0;r<l;r+=1){let s=o.x[r],c=o.y[r];if(s<0||c<0||s>=t||c>=n)return`stroke ${e}: point outside the raster`;let l=c*t+s;if(!(a[l]>0)||i[l]===0)return`stroke ${e}: point outside the glyph`;if(u.has(l))return`stroke ${e}: pixel visited twice`;if(u.add(l),r>0){let t=s-o.x[r-1],n=c-o.y[r-1];if(Math.max(Math.abs(t),Math.abs(n))!==1)return`stroke ${e}: not 8-connected`;if(Math.abs(t)===1&&Math.abs(n)===1){let i=Math.min(s,o.x[r-1]),a=Math.min(c,o.y[r-1]),l=t===n?0:1;if(d.add(`${i},${a},${l}`),d.has(`${i},${a},${1-l}`))return`stroke ${e}: diagonal steps cross`}}}for(let e of o.ends)e===`cross`&&(s+=1),e===`joint`&&(c+=1)}let l=0,u=0;for(let e=0;e<r.junctions.length;e+=1){let i=r.junctions[e];if(!Number.isFinite(i.x)||!Number.isFinite(i.y)||i.x<0||i.y<0||i.x>t-1||i.y>n-1)return`junction ${e}: outside`;for(let t of[...i.over,...i.ending])if(!Number.isInteger(t)||t<0||t>=o)return`junction ${e}: stroke index out of range`;if(i.kind===`X`){if(l+=i.ending.length,i.over.length!==1)return`junction ${e}: X without one over`}else if(u+=i.ending.length,i.over.length>1)return`junction ${e}: T with many over`;let s=0;for(let e=-3;e<=3;e+=1)for(let r=-3;r<=3;r+=1){let o=Math.round(i.y)+e,c=Math.round(i.x)+r;c>=0&&o>=0&&c<t&&o<n&&a[o*t+c]>s&&(s=a[o*t+c])}let c=2*s+2;for(let t of i.over){let n=r.strokes[t],a=!1;for(let e=1;e<n.x.length-1&&!a;e+=1)Math.hypot(n.x[e]-i.x,n.y[e]-i.y)<=c&&(a=!0);if(!a)return`junction ${e}: over stroke does not pass`}for(let t of i.ending){let n=r.strokes[t],a=n.x.length;if(Math.hypot(n.x[0]-i.x,n.y[0]-i.y)>c&&Math.hypot(n.x[a-1]-i.x,n.y[a-1]-i.y)>c)return`junction ${e}: ending stroke end is far`}}if(s!==l||c!==u)return`end marks do not match junctions`;let d=t*n,f=new Int32Array(d).fill(-1),p=[],m=0;for(let e=0;e<d;e+=1){if(!i[e]||f[e]>=0)continue;let r=[e];for(f[e]=m;r.length;){let e=r.pop(),a=e%t,o=(e-a)/t;for(let e=-1;e<=1;e+=1)for(let s=-1;s<=1;s+=1){let c=a+s,l=o+e;if(c<0||l<0||c>=t||l>=n)continue;let u=l*t+c;i[u]&&f[u]<0&&(f[u]=m,r.push(u))}}p.push(!1),m+=1}for(let e of r.strokes)for(let n=0;n<e.x.length;n+=1)p[f[e.y[n]*t+e.x[n]]]=!0;let h=p.filter(e=>!e).length;return h>0?`unseeded glyph components: ${h}`:null}function Tc(e){let t=[[e[0]/10,e[1]/10]];for(let n=2;n+6<=e.length;n+=6){let r=e[n-2]/10,i=e[n-1]/10,a=e[n]/10,o=e[n+1]/10,s=e[n+2]/10,c=e[n+3]/10,l=e[n+4]/10,u=e[n+5]/10;for(let e=1;e<=48;e+=1){let n=e/48,d=1-n;t.push([d*d*d*r+3*d*d*n*a+3*d*n*n*s+n*n*n*l,d*d*d*i+3*d*d*n*o+3*d*n*n*c+n*n*n*u])}}return t}function Ec(e,t){if(e.length<2)return e.map(e=>[e[0],e[1]]);let n=[[e[0][0],e[0][1]]],r=0;for(let i=1;i<e.length;i+=1){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o);if(!(l>0))continue;let u=t-r;for(;u<=l;)n.push([a+(s-a)*u/l,o+(c-o)*u/l]),u+=t;r=l-(u-t)}let i=e[e.length-1],a=n[n.length-1];return Math.hypot(i[0]-a[0],i[1]-a[1])>.25*t&&n.push([i[0],i[1]]),n}function Dc(e){let t=new Float64Array(Math.max(1,e.length));for(let n=1;n<e.length;n+=1)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function Oc(e,t,n){let r=e.length;if(r<2)return[0,0];let i=Math.max(0,t-n),a=Math.min(r-1,t+n),o=e[a][0]-e[i][0],s=e[a][1]-e[i][1],c=Math.hypot(o,s);return c>0?[o/c,s/c]:[0,0]}function kc(e,t){let n=0,r=e.length-1;if(!(t>=e[0]))return 0;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function Ac(e,t){if(e.length<6)return null;let n=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0],i=[0,0,0];for(let a=0;a<e.length;a+=1){let o=[e[a][0],e[a][1],1];for(let e=0;e<3;e+=1){for(let t=0;t<3;t+=1)n[e][t]+=o[e]*o[t];r[e]+=o[e]*t[a][0],i[e]+=o[e]*t[a][1]}}let a=jc(n,r),o=jc(n,i);if(!a||!o)return null;let s=[a[0],a[1],a[2],o[0],o[1],o[2]];return s.every(Number.isFinite)?s:null}function jc(e,t){let n=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<3;e+=1){let t=e;for(let r=e+1;r<3;r+=1)Math.abs(n[r][e])>Math.abs(n[t][e])&&(t=r);if(!(Math.abs(n[t][e])>=1e-9))return null;[n[e],n[t]]=[n[t],n[e]];for(let t=0;t<3;t+=1){if(t===e)continue;let r=n[t][e]/n[e][e];for(let i=e;i<4;i+=1)n[t][i]-=r*n[e][i]}}return[n[0][3]/n[0][0],n[1][3]/n[1][1],n[2][3]/n[2][2]]}function Mc(e,t){let n=e.length;if(n===0)return null;let r=0,i=0,a=0,o=0;for(let s=0;s<n;s+=1)r+=e[s][0],i+=e[s][1],a+=t[s][0],o+=t[s][1];r/=n,i/=n,a/=n,o/=n;let s=0,c=0,l=0;for(let u=0;u<n;u+=1){let n=e[u][0]-r,d=e[u][1]-i,f=t[u][0]-a,p=t[u][1]-o;s+=n*f+d*p,c+=n*p-d*f,l+=n*n+d*d}if(!(l>=1e-9))return null;let u=s/l,d=c/l,f={a:u,b:d,tx:a-(u*r-d*i),ty:o-(d*r+u*i)};return Number.isFinite(f.a+f.b+f.tx+f.ty)?f:null}function Nc(e,t,n,r,i,a){let o=[];for(let s=0;s+1<e.length;s+=1)for(let c=i?s+2:0;c+1<n.length;c+=1){let l=Pc(e,t,n,r,s,c,i,a);l&&o.push(l)}return o}function Pc(e,t,n,r,i,a,o,s){if(o&&!(Math.abs(r[a]-t[i])>=s))return null;let[c,l]=e[i],[u,d]=e[i+1],[f,p]=n[a],[m,h]=n[a+1],g=(u-c)*(h-p)-(d-l)*(m-f);if(Math.abs(g)<1e-12)return null;let _=((f-c)*(h-p)-(p-l)*(m-f))/g,v=((f-c)*(d-l)-(p-l)*(u-c))/g;return _<0||_>=1||v<0||v>=1?null:{x:c+_*(u-c),y:l+_*(d-l),ai:t[i]+_*(t[i+1]-t[i]),aj:r[a]+v*(r[a+1]-r[a])}}function Fc(e,t,n,r){if(e.length===1)return{d:Math.hypot(n-e[0][0],r-e[0][1]),x:e[0][0],y:e[0][1],a:0};let i={d:1/0,x:0,y:0,a:0};for(let a=0;a+1<e.length;a+=1){let[o,s]=e[a],[c,l]=e[a+1],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((n-o)*u+(r-s)*d)/f:0;p=Math.max(0,Math.min(1,p));let m=o+p*u,h=s+p*d,g=Math.hypot(n-m,r-h);g<i.d&&(i={d:g,x:m,y:h,a:t[a]+p*(t[a+1]-t[a])})}return i}function Ic(e,t,n,r,i){let a=Nc(e,t,e,t,!0,i),o=null,s=1/0;for(let e of a){let t=Math.hypot(e.x-n,e.y-r);t<s&&(s=t,o=[Math.min(e.ai,e.aj),Math.max(e.ai,e.aj)])}return o}function Lc(e,t,n,r){let i=[],a=(e,t,a)=>{let o=e>=0&&t>=0&&e<n&&t<r?t*n+e:-1,s=i[i.length-1];s&&s.x===e&&s.y===t||i.push({x:e,y:t,p:o,a})},o=Math.floor(e[0][0]),s=Math.floor(e[0][1]);a(o,s,0);for(let n=1;n<e.length;n+=1){let r=Math.floor(e[n][0]),i=Math.floor(e[n][1]),c=t[n-1]+(t[n]-t[n-1])*.5,l=0;for(;(o!==r||s!==i)&&l<65536;)o+=Math.sign(r-o),s+=Math.sign(i-s),a(o,s,c),l+=1}return i}function Rc(e){let t=[],n=new Map;for(let r of e){let e=n.get(r.p);if(e!==void 0){for(let r=e+1;r<t.length;r+=1)n.delete(t[r].p);t.length=e+1}else n.set(r.p,t.length),t.push(r)}return t}function zc(e){let t=e;for(let n=0;n<e.length+2;n+=1){let e=new Map,n=null;for(let r=0;r+1<t.length;r+=1){let i=t[r+1].x-t[r].x,a=t[r+1].y-t[r].y;if(Math.abs(i)!==1||Math.abs(a)!==1)continue;let o=i===a?0:1,s=`${Math.min(t[r].x,t[r+1].x)},${Math.min(t[r].y,t[r+1].y)}`,c=e.get(`${s},${1-o}`);if(c!==void 0){n=[c,r];break}e.set(`${s},${o}`,r)}if(!n)break;t=t.slice(0,n[0]+1).concat(t.slice(n[1]+1))}return t}var Bc=65536,Vc=[1,0,0,1,0,0],Hc=new Set([`defs`,`clipPath`,`mask`,`marker`,`pattern`,`symbol`,`text`,`style`,`title`]),Uc=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;function Wc(e,t){return[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]]}function Gc(e,t,n){return[e[0]*t+e[2]*n+e[4],e[1]*t+e[3]*n+e[5]]}var Kc={"":1,px:1,in:96,cm:96/2.54,mm:96/25.4,pt:96/72,pc:16},qc=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*([A-Za-z%]*)$/;function Jc(e){let t=e.trim().match(qc);if(!t)return;let n=Kc[t[2].toLowerCase()];if(n===void 0)return;let r=Number(t[1])*n;return Number.isFinite(r)?r:void 0}function Yc(e){if(!e)return[];let t=[],n=0;for(;n<e.length;){for(;n<e.length&&/[\s,]/.test(e[n]);)n+=1;if(n>=e.length)break;let r=e.slice(n).match(Uc);if(!r)break;let i=Number(r[0]);if(!Number.isFinite(i))break;t.push(i),n+=r[0].length}return t}function Xc(e){if(!e||!e.trim())return Vc;let t=0,n=Vc;for(;t<e.length;){for(;t<e.length&&/[\s,]/.test(e[t]);)t+=1;if(t>=e.length)return n;let r=e.slice(t).match(/^[A-Za-z]+/);if(!r)return Vc;for(t+=r[0].length;t<e.length&&/\s/.test(e[t]);)t+=1;if(e[t]!==`(`)return Vc;let i=e.indexOf(`)`,t+1);if(i<0)return Vc;let a=e.slice(t+1,i),o=Yc(a);if(a.replace(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g,``).replace(/[\s,]/g,``))return Vc;let s=null,c=o[0],l=c*Math.PI/180;switch(r[0]){case`matrix`:o.length===6&&(s=o);break;case`translate`:(o.length===1||o.length===2)&&(s=[1,0,0,1,c,o[1]??0]);break;case`scale`:(o.length===1||o.length===2)&&(s=[c,0,0,o[1]??c,0,0]);break;case`rotate`:if(o.length===1||o.length===3){let e=[Math.cos(l),Math.sin(l),-Math.sin(l),Math.cos(l),0,0];s=o.length===1?e:Wc([1,0,0,1,o[1],o[2]],Wc(e,[1,0,0,1,-o[1],-o[2]]))}break;case`skewX`:o.length===1&&(s=[1,0,Math.tan(l),1,0,0]);break;case`skewY`:o.length===1&&(s=[1,Math.tan(l),0,1,0,0])}if(!s||s.some(e=>!Number.isFinite(e)))return Vc;n=Wc(n,s),t=i+1}return n}function Zc(e,t){let n=[];for(let r=0;r<e.pts.length;r+=2)n.push(...Gc(t,e.pts[r],e.pts[r+1]));return{closed:e.closed,ops:e.ops,pts:n}}var Qc=class{s;i=0;constructor(e){this.s=e}sep(){for(;this.i<this.s.length&&/[\s,]/.test(this.s[this.i]);)this.i+=1}command(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)?this.s[this.i++]:null}peekCommand(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)}number(){this.sep();let e=this.s.slice(this.i).match(Uc);if(!e)return null;let t=Number(e[0]);return Number.isFinite(t)?(this.i+=e[0].length,t):null}flag(){this.sep();let e=this.s[this.i];return e!==`0`&&e!==`1`?null:(this.i+=1,Number(e))}done(){return this.sep(),this.i>=this.s.length}};function $c(e,t,n,r,i,a,o,s,c){let l=Math.abs(n),u=Math.abs(r);if(!(l>0)||!(u>0)||e===s&&t===c)return[];let d=i*Math.PI/180,f=Math.cos(d),p=Math.sin(d),m=(e-s)/2,h=(t-c)/2,g=f*m+p*h,_=-p*m+f*h,v=g*g/(l*l)+_*_/(u*u);if(v>1){let e=Math.sqrt(v);l*=e,u*=e}let y=Math.max(0,l*l*u*u-l*l*_*_-u*u*g*g),b=l*l*_*_+u*u*g*g,x=b===0?0:(a===o?-1:1)*Math.sqrt(y/b),S=x*(l*_/u),C=x*(-(u*g)/l),w=f*S-p*C+(e+s)/2,T=p*S+f*C+(t+c)/2,E=(e,t,n,r)=>Math.atan2(e*r-t*n,e*n+t*r),D=(g-S)/l,O=(_-C)/u,k=(-g-S)/l,A=(-_-C)/u,j=Math.atan2(O,D),M=E(D,O,k,A);!o&&M>0&&(M-=2*Math.PI),o&&M<0&&(M+=2*Math.PI);let N=Math.max(1,Math.ceil(Math.abs(M)/(Math.PI/2)));M/=N;let P=e=>[w+l*f*Math.cos(e)-u*p*Math.sin(e),T+l*p*Math.cos(e)+u*f*Math.sin(e)],F=e=>[-l*f*Math.sin(e)-u*p*Math.cos(e),-l*p*Math.sin(e)+u*f*Math.cos(e)],I=[];for(let e=0;e<N;e+=1){let e=j+M,t=P(j),n=P(e),r=F(j),i=F(e),a=4/3*Math.tan(M/4);I.push([t[0]+a*r[0],t[1]+a*r[1],n[0]-a*i[0],n[1]-a*i[1],n[0],n[1]]),j=e}return I[I.length-1][4]=s,I[I.length-1][5]=c,I}function el(e){if(!e||!e.trim())return[];let t=new Qc(e),n=t.command();if(n!==`M`&&n!==`m`)return[];let r=[],i=0,a=0,o=0,s=0,c=null,l=n,u=``,d=[0,0],f=[0,0],p=(e=!1)=>{c&&c.ops.length>0&&(c.closed=e,r.push(c)),c=null},m=()=>c??={closed:!1,ops:``,pts:[i,a]},h=(e,t)=>{let n=m();(e!==i||t!==a)&&(n.ops+=`L`,n.pts.push(e,t)),i=e,a=t},g=(e,t,n,r,o,s)=>{let c=m();(e!==i||t!==a||n!==i||r!==a||o!==i||s!==a)&&(c.ops+=`C`,c.pts.push(e,t,n,r,o,s)),i=o,a=s},_=!0;outer:for(;l;){let e=l.toLowerCase(),n=l===e;if(!`mzlhvcsqta`.includes(e))break;if(e===`z`){if(p(!0),i=o,a=s,u=`z`,t.done())break;let e=t.command();if(e)l=e;else break;continue}let r=!1;for(;;){let m=i,v=a,y=()=>t.number(),b;if(e===`a`)b=[y(),y(),y(),t.flag(),t.flag(),y(),y()];else{let t=e===`h`||e===`v`?1:e===`c`?6:e===`s`||e===`q`?4:2;b=Array.from({length:t},y)}if(b.some(e=>e===null))break outer;let x=b;if(e===`m`){let e=x[0]+(n?i:0),t=x[1]+(n?a:0);r?h(e,t):(_||p(!1),i=e,a=t,o=i,s=a,c=null,_=!1,l=n?`l`:`L`)}else if(e===`l`)h(x[0]+(n?i:0),x[1]+(n?a:0));else if(e===`h`)h(x[0]+(n?i:0),a);else if(e===`v`)h(i,x[0]+(n?a:0));else if(e===`c`){let e=[x[0]+(n?i:0),x[1]+(n?a:0)],t=[x[2]+(n?i:0),x[3]+(n?a:0)],r=[x[4]+(n?i:0),x[5]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`s`){let e=u===`c`||u===`s`?[2*i-d[0],2*a-d[1]]:[i,a],t=[x[0]+(n?i:0),x[1]+(n?a:0)],r=[x[2]+(n?i:0),x[3]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`q`||e===`t`){let t=e===`q`?[x[0]+(n?i:0),x[1]+(n?a:0)]:u===`q`||u===`t`?[2*i-f[0],2*a-f[1]]:[i,a],r=e===`q`?2:0,o=[x[r]+(n?i:0),x[r+1]+(n?a:0)];g(i+2/3*(t[0]-i),a+2/3*(t[1]-a),o[0]+2/3*(t[0]-o[0]),o[1]+2/3*(t[1]-o[1]),o[0],o[1]),f=t}else if(e===`a`){let e=[x[5]+(n?i:0),x[6]+(n?a:0)];if(e[0]!==i||e[1]!==a){if(x[0]===0||x[1]===0)h(e[0],e[1]);else{let t=$c(i,a,x[0],x[1],x[2],x[3],x[4],e[0],e[1]);for(let e of t)g(e[0],e[1],e[2],e[3],e[4],e[5])}}}if(u=e===`m`?`m`:e,i===m&&a===v&&e===`m`&&(u=`m`),r=!0,t.done()){l=``;break}if(t.peekCommand()){l=t.command()??``;break}}}return p(!1),r}function tl(e,t){if(e.length<4)return[];let n=e.slice(0,e.length-e.length%2),r=``,i=n.slice(0,2),a=n[0],o=n[1];for(let e=2;e<n.length;e+=2)(n[e]!==a||n[e+1]!==o)&&(r+=`L`,i.push(n[e],n[e+1])),a=n[e],o=n[e+1];return r?[{closed:t,ops:r,pts:i}]:[]}var nl=class{notes=new Set;length(e,t,n=0){let r=e?.[t];if(r===void 0||r.trim()===``)return n;let i=Jc(r);return i===void 0?(this.notes.add(sl[0]),n):i}};function rl(e,t){let n=e.attrs,r=(e,r=0)=>t.length(n,e,r);switch(e.tag){case`path`:return el(n.d);case`line`:return tl([r(`x1`),r(`y1`),r(`x2`),r(`y2`)],!1);case`polyline`:return tl(Yc(n.points),!1);case`polygon`:return tl(Yc(n.points),!0);case`rect`:{let e=r(`x`),t=r(`y`),i=r(`width`),a=r(`height`);if(!(i>0)||!(a>0))return[];let o=n.rx===void 0?r(`ry`):r(`rx`),s=n.ry===void 0?o:r(`ry`);return!(o>0)||!(s>0)?tl([e,t,e+i,t,e+i,t+a,e,t+a],!0):(o=Math.min(o,i/2),s=Math.min(s,a/2),el(`M${e+o} ${t} H${e+i-o} A${o} ${s} 0 0 1 ${e+i} ${t+s} V${t+a-s} A${o} ${s} 0 0 1 ${e+i-o} ${t+a} H${e+o} A${o} ${s} 0 0 1 ${e} ${t+a-s} V${t+s} A${o} ${s} 0 0 1 ${e+o} ${t} Z`))}case`circle`:{let e=r(`r`);return e>0?el(`M${r(`cx`)+e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)+e} A${e} ${e} 0 0 1 ${r(`cx`)-e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)-e} A${e} ${e} 0 0 1 ${r(`cx`)+e} ${r(`cy`)} Z`):[]}case`ellipse`:{let e=r(`rx`),t=r(`ry`),n=r(`cx`),i=r(`cy`);return e>0&&t>0?el(`M${n+e} ${i} A${e} ${t} 0 0 1 ${n} ${i+t} A${e} ${t} 0 0 1 ${n-e} ${i} A${e} ${t} 0 0 1 ${n} ${i-t} A${e} ${t} 0 0 1 ${n+e} ${i} Z`):[]}default:return[]}}function il(e,t,n,r,i){let a=Yc(i);if(a.length<4||!(a[2]>0)||!(a[3]>0)||!(n>0)||!(r>0))return[1,0,0,1,e,t];let o=Math.min(n/a[2],r/a[3]);return[o,0,0,o,e+(n-a[2]*o)/2-a[0]*o,t+(r-a[3]*o)/2-a[1]*o]}function al(e,t){let n=t.length(e.attrs,`x`),r=t.length(e.attrs,`y`),i=Yc(e.attrs.viewBox);return i.length<4||!(i[2]>0)||!(i[3]>0)?[1,0,0,1,n,r]:il(n,r,t.length(e.attrs,`width`),t.length(e.attrs,`height`),e.attrs.viewBox)}var ol=16384,sl=Object.freeze([`読めない単位の長さ(em・ex・% など)は 0 として読んだ`,`CSS(style 属性)の transform・display は読まない`,`use の展開が多いので ${ol} 回で打ち切った`,`text(文字の要素)は縫わない`]),cl=/(?:^|;)\s*(?:transform|display)\s*:/i;function ll(e){let t=new nl;try{let n=new Map,r=e=>{e.attrs?.id&&n.set(e.attrs.id,e);for(let t of e.children??[])r(t)};r(e);let i=[],a=new Set,o=0,s=(r,c,l=!1)=>{if(r&&!a.has(r)){a.add(r);try{r.attrs?.style!==void 0&&cl.test(r.attrs.style)&&t.notes.add(sl[1]);let a=Wc(c,Xc(r.attrs?.transform));if(r.tag===`use`){let e=r.attrs.href??r.attrs[`xlink:href`];if(e?.startsWith(`#`)){let i=n.get(e.slice(1));if(i){if(o>=ol){t.notes.add(sl[2]);return}o+=1;let e=t.length(r.attrs,`x`),n=t.length(r.attrs,`y`),c=i.tag===`symbol`?il(e,n,t.length(r.attrs,`width`),t.length(r.attrs,`height`),i.attrs?.viewBox):[1,0,0,1,e,n];s(i,Wc(a,c),!0)}}return}if(r.tag===`text`){t.notes.add(sl[3]);return}if(Hc.has(r.tag)&&!(l&&r.tag===`symbol`))return;r!==e&&r.tag===`svg`&&(a=Wc(a,al(r,t)));for(let e of rl(r,t))i.push(Zc(e,a));for(let e of r.children??[])s(e,a,l)}finally{a.delete(r)}}};s(e,Vc);let c=Yc(e.attrs?.viewBox),l=0,u=0,d=0,f=0;if(c.length>=4&&c[2]>0&&c[3]>0)[l,u,d,f]=c;else{let n=t.length(e.attrs,`width`),r=t.length(e.attrs,`height`);if(n>0&&r>0)d=n,f=r;else if(i.length>0){let e=1/0,t=1/0,n=-1/0,r=-1/0;for(let a of i)for(let i=0;i<a.pts.length;i+=2)e=Math.min(e,a.pts[i]),t=Math.min(t,a.pts[i+1]),n=Math.max(n,a.pts[i]),r=Math.max(r,a.pts[i+1]);l=e,u=t,d=n-e,f=r-t}}let p=Math.max(d,f),m=p>0&&Number.isFinite(p)?Bc/p:1,h=e=>{let t=Math.round(e);return Number.isFinite(t)?Math.max(-(2**53-1),Math.min(2**53-1,t)):t<0?-(2**53-1):2**53-1},g=i.map(e=>({closed:e.closed,ops:e.ops,pts:e.pts.map((e,t)=>h((e-(t%2==0?l:u))*m))}));return{q:{width:p>0?Math.round(d*m):0,height:p>0?Math.round(f*m):0,lines:g},notes:[...t.notes]}}catch{return{q:{width:0,height:0,lines:[]},notes:[...t.notes]}}}function ul(e){return ll(e).q}function dl(e){return ll(e).notes}function fl(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c===0)return Math.hypot(e-n,t-r);let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+l*o),t-(r+l*s))}var pl=65536;function ml(e,t,n){let r=n===1/0?1/0:Number.isFinite(n)&&n>0?n:.1,i=Number.isFinite(t)?t:0,a=0,o=!1,s=e.lines.reduce((e,t)=>e+1+t.ops.length,0),c=[];for(let t of e.lines){if(a>=65536){o=!0;break}--s;let e=Array.from(t.pts,e=>e*i),n=[],l=(e,t)=>{(n.length<2||n[n.length-2]!==e||n[n.length-1]!==t)&&(n.push(e,t),a+=1)},u=e[0],d=e[1];l(u,d);let f=2;for(let n of t.ops){if(a>=65536){o=!0;break}if(--s,n===`L`){u=e[f],d=e[f+1],f+=2,l(u,d);continue}let t=[u,d,e[f],e[f+1],e[f+2],e[f+3],e[f+4],e[f+5]];if(f+=6,u=t[6],d=t[7],r===1/0){l(u,d);continue}let i=Math.max(1,pl-a-s),c=0,p=[t];for(;p.length>0;){let e=p.pop(),t=Math.max(fl(e[2],e[3],e[0],e[1],e[6],e[7]),fl(e[4],e[5],e[0],e[1],e[6],e[7]))<=r*.75;if(t||c+p.length+2>i){t||(o=!0),c+=1,l(e[6],e[7]);continue}let n=(e[0]+e[2])/2,a=(e[1]+e[3])/2,s=(e[2]+e[4])/2,u=(e[3]+e[5])/2,d=(e[4]+e[6])/2,f=(e[5]+e[7])/2,m=(n+s)/2,h=(a+u)/2,g=(s+d)/2,_=(u+f)/2,v=(m+g)/2,y=(h+_)/2;p.push([v,y,g,_,d,f,e[6],e[7]],[e[0],e[1],n,a,m,h,v,y])}}c.push({points:Float64Array.from(n),closed:t.closed})}return{lines:c,note:o?`SVG の線の点の数が上限 ${pl} を越えたので、先の曲線を細かく分けない`:null}}var hl=1.1868238913561442,gl=1.2566370614359172,Z={text:`1234567890`,font:`bold 200px sans-serif`,printShow:`off`,threadShow:`on`,printColor:`#000000`,printOpacity:.3,printWidth:2,angle:Math.PI/4,stitchLayout:`flat`,lineSource:`text`,lineSvgSize:200,lineFlatten:.1,lineCloseGap:0,lineStitch:8,lineGap:0,lineMinLength:0,linePlace:`corner`,lineCornerAngle:45,lineCornerWindow:4,flowSigma:12,flowCoherence:.05,flowStop:.5,flowTurn:Math.PI/3,flowSplit:.25,strokePrune:3,strokeMerge:1,strokeJoin:75,strokeReach:1.5,strokeOver:`off`,strokeRow:20,strokeSigma:1/0,strokeOverlap:`exclusive`,strokeOverlapBend:40,strokeOverlapBack:1,strokeOverlapPress:1,strokeOverTrim:`on`,strokePhase:`on`,strokePhaseAngle:20,strokeEdgeInset:.5,strokePhaseSpread:.25,strokePhaseStretch:.15,strokeTipFill:`on`,strokeTipGap:.6,strokeTipStop:.25,strokeTCut:`off`,strokeTBack:2.5,strokeCornerMinSep:15,strokeRunLen:2,strokeSource:`outline`,...oc,pitch:8,width:2,shadowRatio:1,lightAzimuth:gl,elevation:hl,p:.4,k:.07,heightMode:`gap`,heightMax:1/0,stretch:1.042,stretchMode:`ratio`,stretchUnit:36,stretchTiming:`speed`,stretchSpeed:1350,stretchSmoothAccel:.5,stretchSmoothDecay:.15,stretchSmoothSnap:.5,stretchSectionLag:300,stretchGroup:`all`,stretchDuration:700,stretchOrder:`sequence`,stretchLineDuration:30,stitchStyle:`machine`,stretchPull:.9,stretchPullDelay:35,twist:0,gravityAlpha:4.363323129985823,gravityBeta:1.5707963267948966,align:0,wireSmax:.4,wireLref:300,alignScale:60,ply:.55,phiMax:Math.PI/3,phiRef:1,model:`wire`,step:.5,mergeGap:1,minLen:2,threadColor:`#ffffff`,background:`#6fcee2`,shadowStrength:1,lightSize:10*Math.PI/180,shadowPenumbraDownscale:4,shadowCoreDownscale:1,shade:Zt,plyPitch:6,plySlope:.5,shininess:1,plyContrast:.15,plyMode:`shade`,plyProfile:`wave`,plyGain:10,plyNotch:.15,section:`round`,bandWidth:6,bandFront:`#ffffff`,bandBack:`#ffffff`,bandThickness:0,material:`standard`,silkGloss:.8,silkSharpness:12,silkShift:.15,silkStreak:.5,silkDim:0,rubberGloss:.3,rubberSharpness:4,rubberRim:.2,glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1,fuzzAmount:0,fuzzLength:.35,fuzzCurl:.5,fuzzLean:.7,fuzzWidth:.12,fuzzOpacity:.9,fuzzGloss:.2,fuzzSharpness:20,fuzzRootDark:0,fuzzTolerance:.25,fuzzShadow:1,fuzzShadowDownscale:4,fuzzShadowTolerance:1,fuzzShadowTaps:8,fuzzFlowReach:1,fuzzHoleWindow:.5,cameraTilt:.5846852994181003,cameraTurn:0,cameraZoom:1,cameraDragTilt:.25*Math.PI/180,cameraDragTurn:-(.4*Math.PI)/180,cameraWheelZoom:.002,cameraPanX:0,cameraPanY:0,cameraFov:45,threadWiden:0,threadMinRadius:jo,tuckRatio:Mo,light:{dir:s(gl),elevation:hl}},{width:_l,...vl}=u(Z),yl=3e3;function bl(e,{from:t,to:n,duration:r}){if(e<0)return t;if(r<=0||e>=r)return n;if(t===n)return t;let i=e/r,a=i*i*(3-2*i);return t+(n-t)*a}function xl(e){let t=null,n=()=>{let t=e.duration?.();return typeof t==`number`&&Number.isFinite(t)&&t>0?t:yl},r=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},i=n=>{let r=t;if(!r)return;r.startedAt===null&&(r.startedAt=n);let a=n-r.startedAt,o=a>=r.duration,s=bl(a,{from:r.from,to:r.to,duration:r.duration});e.draw(s,o),o?(t=null,e.finish(r.to)):r.frame=requestAnimationFrame(i)};return{play(r){if(t?.to===r)return;let a=e.value();if(!t&&a===r)return;let o=t;o?.frame!==null&&o?.frame!==void 0&&cancelAnimationFrame(o.frame),t={from:a,to:r,duration:n(),startedAt:null,frame:null},e.playing(!0),e.reducedMotion()?(e.draw(r,!0),t=null,e.finish(r)):t.frame=requestAnimationFrame(i)},stop:r}}var Sl=4,Cl=2**-53;function wl(e,t,n,r,i,a){let o=e.length;if(o===0)return;let s=(n,r)=>{let i=t[n];return i>0?Math.min(1,Math.max(0,(r-e[n])/i)):+(r>=e[n])},c=new Float64Array(o);for(let t=1;t<o;t+=1)c[t]=Math.min(e[t],c[t-1]+i);let l=1;for(;l<o;)l*=2;let u=null,d=(t,n)=>{if(t<0)return-1;if(!u){u=new Float64Array(2*l).fill(1/0);for(let t=0;t<o;t+=1)u[l+t]=e[t]-t*i;for(let e=l-1;e>=1;--e)u[e]=Math.min(u[2*e],u[2*e+1])}let r=l+t;if(u[r]<=n)return t;for(;;){if(r===1)return-1;if(r%2==1&&u[r-1]<=n){--r;break}r=Math.floor(r/2)}for(;r<l;)r=u[2*r+1]<=n?2*r+1:2*r;return r-l},f=[];for(let t=0;t<o&&!(n<c[t]);t+=1){let o=n-t*i;f.length=0;let l=t,u;for(;;){let e=n-(t-l)*i;if(e<0||e<c[l]){u=0;break}let r=s(l,e);if(l===0){u=r;break}if(r>=1){u=1;break}if(r>0){f.push(l),--l;continue}let a=n-(t-l+1)*i;if(a<0||a<c[l-1]){u=0;break}let p=d(l-1,o);for(;p>=0&&s(p,n-(t-p)*i)<=0;)p=d(p-1,o);if(p<0){u=0;break}f.push(-(l-p)),l=p}let p=u;for(let e=f.length-1;e>=0;--e){let a=f[e];if(a>=0)p=Math.min(1,1-(1-r*p)*(1-s(a,n-(t-a)*i)));else if(-a<=Sl)for(let e=0;e<-a;e+=1)p=Math.min(1,1-(1-r*p));else p=Math.min(1,p*r**+-a),p<Cl&&(p=0)}if(p>0)a(t,p);else if(n<=e[t])break}}function Tl(e,t,n,r,i,a=0,o=0){let s=Float64Array.from(t),c=Number.isFinite(r)&&r>0;if(c&&a>0&&o>0)return Dl(s,e,t,n,r,i,a,o);if(c&&a>0)return El(s,e,t,n,r,i,a);let l=c?Math.floor(Math.max(0,i)/r):1/0,u=0;for(let a=0;a<e.length;a+=1){let o=e[a],c=t[o];if(c===n)s[o]=n;else{if(u<l)s[o]=n;else if(u===l)s[o]=bl(i-u*r,{from:c,to:n,duration:r});else break;u+=1}}return s}function El(e,t,n,r,i,a,o){let s=Math.max(0,a),c=Math.floor(s/i),l=0,u=0;for(let a=0;a<t.length;a+=1){let d=t[a],f=n[d];if(f===r){e[d]=r;continue}let p=Math.min(1,Math.max(0,(s-u*i)/i)),m=u===0?p:Math.min(1,1-(1-o*l)*(1-p));if(m<=0&&u>c)break;m>=1?e[d]=r:m>0&&(e[d]=f+(r-f)*(m*m*(3-2*m))),l=m,u+=1}return e}function Dl(e,t,n,r,i,a,o,s){let c=[];for(let i=0;i<t.length;i+=1){let a=t[i];n[a]===r?e[a]=r:c.push(a)}let l=c.length,u=new Float64Array(l);for(let e=0;e<l;e+=1)u[e]=e*i;return wl(u,new Float64Array(l).fill(i),Math.max(0,a),o,s,(t,i)=>{let a=c[t],o=n[a];e[a]=i>=1?r:o+(r-o)*(i*i*(3-2*i))}),e}function Ol(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function kl(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=n=>{let i=t;if(!i)return;i.startedAt===null&&(i.startedAt=n);let a=n-i.startedAt;if(a>=i.total){let n=new Float64Array(i.from.length).fill(i.to);i.current=n,t=null,e.draw(n,i.to,!0),e.finish(i.to);return}let o=Tl(i.order,i.from,i.to,i.lineMs,a,i.pull,i.delay);i.current=o,e.draw(o,Ol(o),!1),i.frame=requestAnimationFrame(r)};return{play(n){if(t?.to===n)return;let i=Array.from(e.order()),a=i.length,o=t?Float64Array.from(t.current):new Float64Array(a).fill(e.value());if(!t&&o.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let s=n<Ol(o)?i:i.reverse(),c=0;for(let e=0;e<o.length;e+=1)o[e]!==n&&(c+=1);let l=e.lineDuration(),u=e.pull?.()??0,d=e.pullDelay?.()??0,f=Number.isFinite(l)&&l>0?c*l:0,p=t!==null;if(t={order:s,from:o,to:n,lineMs:l,pull:u,delay:d,total:f,startedAt:null,frame:null,current:o},p||e.playing(!0),e.reducedMotion()){let r=new Float64Array(a).fill(n);t=null,e.draw(r,n,!0),e.finish(n)}else t.frame=requestAnimationFrame(r)},stop:n}}var Al=class e extends EventTarget{static fps=60;snap;_accel=0;_decay=0;_brake=0;scalar;n;pos;tgt;vel;dir;perp;active=!1;_phase=`idle`;d0=0;constructor(e,t,n,r={}){super();let i=r.value??0;this.scalar=typeof i==`number`;let a=this.scalar?1:Array.isArray(i)?i.length:0;if(!(a>=1))throw RangeError(`SmoothInOut: value must be a number or a non-empty number[]`);if(this.n=a,this.pos=new Float64Array(a),this.tgt=new Float64Array(a),this.vel=new Float64Array(a),this.dir=new Float64Array(a),this.perp=new Float64Array(a),this.read(i,this.pos,`value`),this.tgt.set(this.pos),this.accel=e,this.decay=t,!(n>=0)||!Number.isFinite(n))throw RangeError(`SmoothInOut: snap must be >= 0 (got ${n})`);this.snap=n,this.brake=r.brake??2}get axes(){return this.n}get accel(){return this._accel}set accel(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: accel must be > 0 (got ${e})`);this._accel=e}get decay(){return this._decay}set decay(e){if(!(e>0&&e<1))throw RangeError(`SmoothInOut: decay must be in (0, 1) (got ${e})`);this._decay=e}get brake(){return this._brake}set brake(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: brake must be > 0 (got ${e})`);this._brake=e}get value(){return this.out(this.pos,1)}get target(){return this.out(this.tgt,1)}get velocity(){return this.out(this.vel,1/e.fps)}get speed(){let t=0;for(let e=0;e<this.n;e++)t+=this.vel[e]*this.vel[e];return Math.sqrt(t)/e.fps}get idle(){return!this.active}get phase(){return this._phase}get progress(){return!this.active||!(this.d0>0)?1:Math.min(1,Math.max(0,1-this.dist()/this.d0))}get eta(){if(!this.active)return 0;if(!(this.snap>0))return 1/0;let t=e.fps,n=this._accel*t*t,r=-Math.log(1-this._decay)*t,i=this._brake*n,a=0;for(let e=0;e<this.n;e++)a+=(this.tgt[e]-this.pos[e])**2;a=Math.sqrt(a);let o=0;if(a>0)for(let e=0;e<this.n;e++)o+=this.vel[e]*(this.tgt[e]-this.pos[e])/a;let s=0;if(o<0){let e=-o/i;s+=e,a+=-o*e/2,o=0}if(a<=this.snap)return s*1e3;let c=0,l=o-r*a;if(l<0){let e=.5*r*n,t=n+r*o;c=-2*l/(t+Math.sqrt(t*t-4*e*l))}let u=a-o*c-.5*n*c*c;return u<=this.snap?(s+c)*1e3:(s+c+Math.log(u/this.snap)/r)*1e3}to(e){return this.read(e,this.tgt,`target`),this.active=!0,this.d0=this.dist(),this}jump(e){return this.read(e,this.pos,`value`),this.tgt.set(this.pos),this.vel.fill(0),this.active=!1,this._phase=`idle`,this}stop(){return this.active&&(this.jump(this.value),this.dispatchEvent(new Event(`stop`))),this}step(t){if(!this.active)return this.value;let n=t/1e3;if(!(n>0))return this.value;let r=e.fps,i=this._accel*r*r,a=-Math.log(1-this._decay)*r,o=this._brake*i,s=this.n,c=this.pos,l=this.tgt,u=this.vel,d=this.dir,f=this.perp,p=0;for(let e=0;e<s;e++){let t=l[e]-c[e];d[e]=t,p+=t*t}p=Math.sqrt(p);let m=0;if(p>0){for(let e=0;e<s;e++)d[e]/=p;for(let e=0;e<s;e++)m+=u[e]*d[e]}else d.fill(0);let h=0;for(let e=0;e<s;e++)f[e]=u[e]-m*d[e],h+=f[e]*f[e];h=Math.sqrt(h);let g=0,_=0;if(h>0){let e=h/o;e>=n?(_=(h-.5*o*n)*n,g=h-o*n):_=.5*h*e}let v=n,y=0,b=`brake`;if(m<0){let e=-m/o;e>=n?(y=m*n+.5*o*n*n,m+=o*n,v=0):(y=.5*m*e,m=0,v-=e),p-=y}if(v>0&&p>0){let e=0,t=m-a*p;if(t<0){let n=.5*a*i,r=i+a*m;e=-2*t/(r+Math.sqrt(r*r-4*n*t))}let n,r;e>=v?(n=p-m*v-.5*i*v*v,r=m+i*v,n<0&&(n=0),b=`in`):(n=Math.max(0,p-m*e-.5*i*e*e)*Math.exp(-a*(v-e)),r=a*n,b=`out`),y+=p-n,m=r}let x=h>0?_/h:0,S=h>0?g/h:0;for(let e=0;e<s;e++)c[e]+=y*d[e]+x*f[e],u[e]=m*d[e]+S*f[e];this._phase=b;let C=0;for(let e=0;e<s;e++){let t=l[e]-c[e];C+=t*t}return Math.sqrt(C)<=this.snap&&g===0&&m>=0&&(c.set(l),u.fill(0),this.active=!1,this._phase=`idle`,this.dispatchEvent(new Event(`done`))),this.value}dist(){let e=0;for(let t=0;t<this.n;t++)e+=(this.tgt[t]-this.pos[t])**2;return Math.sqrt(e)}out(e,t){return this.scalar?e[0]*t:Array.from(e,e=>e*t)}read(e,t,n){if(this.scalar){if(typeof e!=`number`||!Number.isFinite(e))throw TypeError(`SmoothInOut: ${n} must be a finite number`);t[0]=e}else{if(!Array.isArray(e)||e.length!==this.n)throw RangeError(`SmoothInOut: ${n} must be a number[] of length ${this.n}`);for(let r=0;r<this.n;r++){let i=e[r];if(typeof i!=`number`||!Number.isFinite(i))throw TypeError(`SmoothInOut: ${n}[${r}] must be a finite number`);t[r]=i}}}};function jl(e,t,n,r){let i=new Float64Array(e.length);for(let a=0;a<e.length;a+=1)i[a]=e[a]===t?0:1e3*Math.abs(t-e[a])*n[a]/r;return i}function Ml(e,t){let n=0,r=0;for(let t=0;t<e.length;t+=1)n=Math.max(n,e[t]),r+=e[t];return t?n:r}var Nl=e=>Math.min(1,Math.max(0,e)),Pl=(e,t,n)=>n>=1?t:n<=0?e:e+(t-e)*n;function Fl(e,t,n,r,i,a,o=0,s=0){let c=Float64Array.from(t);if(i>=Ml(r,a))return c.fill(n);let l=Math.max(0,i);if(a){for(let e=0;e<t.length;e+=1){let i=t[e];if(i===n)continue;let a=r[e];c[e]=Pl(i,n,a>0?Nl(l/a):1)}return c}let u=o>0;if(u&&s>0)return Il(c,e,t,n,r,l,o,s);let d=0,f=0,p=0;for(let i=0;i<e.length;i+=1){let a=e[i],s=t[a];if(s===n)continue;let m=r[a],h=m>0?Nl((l-d)/m):+(l>=d),g=p===0||!u?h:Math.min(1,1-(1-o*f)*(1-h));if(g<=0)break;c[a]=Pl(s,n,g),f=g,d+=m,p+=1}return c}function Il(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<t.length;e+=1)n[t[e]]!==r&&c.push(t[e]);let l=c.length,u=new Float64Array(l),d=new Float64Array(l),f=0;for(let e=0;e<l;e+=1)u[e]=f,d[e]=i[c[e]],f+=d[e];return wl(u,d,a,o,s,(t,i)=>{let a=c[t];e[a]=Pl(n[a],r,i)}),e}function Ll(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Rl(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt;if(o>=a.total){r(a.from.length,a.to);return}let s=Fl(a.order,a.from,a.to,a.durations,o,a.together,a.pull,a.delay);a.current=s,e.draw(s,Ll(s),!1),a.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=n<Ll(c)?a:a.reverse(),u=e.together(),d=u?0:e.pull?.()??0,f=u?0:e.pullDelay?.()??0,p=jl(c,n,o,e.speed()),m=Ml(p,u),h=t!==null;t={order:l,from:c,to:n,durations:p,together:u,pull:d,delay:f,total:m,startedAt:null,frame:null,current:c},h||e.playing(!0),e.reducedMotion()||!(Number.isFinite(m)&&m>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var zl=e=>Number.isFinite(e)&&e>0?e:Z.stretchSmoothAccel,Bl=e=>e>0&&e<1?e:Z.stretchSmoothDecay,Vl=e=>Number.isFinite(e)&&e>0?e:Z.stretchSmoothSnap;function Hl(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Ul(e,t,n,r,i){let a=Float64Array.from(t),o=0;for(let s=0;s<e.length;s+=1){let c=e[s];if(i<=o)break;let l=r[c];a[c]=i>=o+l?n:t[c]+(n-t[c])*(i-o)/l,o+=l}return a}var Wl=1024,Gl=1e-13,Kl=0;function ql(e,t,n,r){let i=0;for(let a=0;a<e.length;a+=1){let o=e[a];i+=Math.abs(t[o]-n)*r[o]}return i}function Jl(e,t,n,r,i,a,o,s){let c=Wl,l=Ml(r,!1),u=e=>e/c*l,d=a=>(Kl+=1,ql(e,Fl(e,t,n,r,a,!1,o,s),n,i)),f=new Float64Array(1025).fill(NaN);f[0]=a,f[c]=0;let p=e=>{let t=f[e];return Number.isNaN(t)&&(t=d(u(e)),f[e]=t),t},m=Gl*a,h=0;return{stretches(i){for(;h>0&&p(h)<=i;)--h;let a=h+1;if(!(p(a)<=i)&&a<c){let e=!Number.isNaN(f[h+1]),t=c;for(let n=1;;n=e?n*2:1){let e=Math.min(a+n,c);if(p(e)<=i||e===c){t=e;break}a=e}for(;t-a>1;){let e=a+Math.floor((t-a)/2);p(e)<=i?t=e:a=e}h=t-1}else a>=c&&(h=1023);let l=u(h),g=u(h+1),_=p(h)-i,v=p(h+1)-i,y;if(!(_>0))y=l;else if(!(v<0))y=g;else{let e=0,t=_,n=v,r=l,a=_,o=p(h+1)===0?l:g,s=p(h+1)===0?_:v,c=p(h+1)===0;for(let u=0;u<12;u+=1){let u=s===a?NaN:o-s*(o-r)/(s-a);if(u>l&&u<g||(u=c?l+(g-l)/2:(l*v-g*_)/(v-_)),u>l&&u<g||(u=l+(g-l)/2),u<=l||u>=g)break;let f=d(u),p=f-i;if(f!==0&&(r=o,a=s,o=u,s=p),p<0?(g=u,v=p,n=p,c=f===0,e===-1&&(_/=2),e=-1):(l=u,_=p,t=p,e===1&&(v/=2),e=1),Math.abs(p)<=m)break}if(Math.min(t,-n)<=m)y=t<-n?l:g;else{for(;;){let e=l+(g-l)/2;if(e<=l||e>=g)break;d(e)-i>0?l=e:g=e}y=g}}return Fl(e,t,n,r,y,!1,o,s)}}}function Yl(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let s=t;if(!s)return;if(s.together){o(s,s.together,n);return}if(s.warp){a(s,s.warp,n);return}if(s.last!==null&&(s.driver.step(n-s.last),s.driver.idle)){r(s.from.length,s.to);return}s.last=n;let c=Ul(s.seq,s.from,s.to,s.ex,s.L0-s.driver.value);s.current=c,e.draw(c,Hl(c),!1),s.frame=requestAnimationFrame(i)},a=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s;if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}s=n.solver.stretches(e.value)}else s=Float64Array.from(t.from);t.current=s,e.draw(s,Hl(s),!1),t.frame=requestAnimationFrame(i)},o=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s=Float64Array.from(t.from);if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}let i=1-e.value/t.L0;if(i>=1)s.fill(t.to);else if(i>0)for(let e=0;e<s.length;e+=1)s[e]=t.from[e]+(t.to-t.from[e])*i}t.current=s,e.draw(s,Hl(s),!1),t.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=(n<Hl(c)?a:a.reverse()).filter(e=>e>=0&&e<s&&c[e]!==n),u=new Float64Array(s),d=0;for(let e of l)u[e]=Math.abs(c[e]-n)*o[e],d+=u[e];let f=zl(e.accel()),p=Bl(e.decay()),m=Vl(e.snap());if(e.together?.()===!0){let a=0;for(let e=0;e<s;e+=1)a+=Math.abs(c[e]-n)*o[e];let l=t!==null;if(t={seq:[],from:c,to:n,ex:new Float64Array(s),L0:a,driver:new Al(f,p,m,{value:0}),last:null,frame:null,current:c,warp:null,together:{probe:new Al(f,p,m,{value:0}),startedAt:null}},l||e.playing(!0),e.reducedMotion()||!(Number.isFinite(a)&&a>0)){r(s,n);return}t.frame=requestAnimationFrame(i);return}let h=new Al(f,p,m,{value:Number.isFinite(d)?d:0});h.to(0);let g=e.pull?.()??0,_=e.pullDelay?.()??0,v=(e.speed?.()??Z.stretchSpeed)*_/1e3,y=null;if(g>0&&v!==1/0){let e=Float64Array.from(c);for(let t of l)u[t]>0||(e[t]=n);y={solver:Jl(l,e,n,u,Float64Array.from(o),d,g,v>0?v:0),probe:new Al(f,p,m,{value:Number.isFinite(d)?d:0}),startedAt:null}}let b=t!==null;t={seq:l,from:c,to:n,ex:u,L0:d,driver:h,last:null,frame:null,current:c,warp:y,together:null},b||e.playing(!0),e.reducedMotion()||!(Number.isFinite(d)&&d>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var Xl=e=>Number.isFinite(e)&&e>0?e:Z.stretchSmoothAccel,Zl=e=>e>0&&e<1?e:Z.stretchSmoothDecay,Ql=e=>Number.isFinite(e)&&e>0?e:Z.stretchSmoothSnap,$l=e=>Number.isFinite(e)?e>0?e:0:Z.stretchSectionLag,eu=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:yl;function tu(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function nu(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function ru(e,t,n){for(let r=0;r<e.length;r+=1)n[e[r]]=t[r]}function iu(e,t,n){for(let r of e)n[r]=t}function au(e,t,n,r,i,a,o){let s=e.length;if(o.timing===`speed`){let s=jl(n,i,r,o.speed),c=Ml(s,o.together),l=Number.isFinite(c)&&c>0,u=o.together?0:o.pull,d=o.together?0:o.pullDelay;return{lines:e,start:a,frame(r,a){return!l||r>=c?(iu(e,i,a),!0):(ru(e,Fl(t,n,i,s,r,o.together,u,d),a),!1)}}}if(o.timing===`duration`&&!o.together){let r=o.lineDuration,c=0;for(let e=0;e<s;e+=1)n[e]!==i&&(c+=1);let l=Number.isFinite(r)&&r>0?c*r:0;return{lines:e,start:a,frame(a,s){return a>=l?(iu(e,i,s),!0):(ru(e,Tl(t,n,i,r,a,o.pull,o.pullDelay),s),!1)}}}if(o.timing===`duration`){let t=eu(o.duration);return{lines:e,start:a,frame(r,a){if(r>=t)return iu(e,i,a),!0;for(let o=0;o<s;o+=1)a[e[o]]=bl(r,{from:n[o],to:i,duration:t});return!1}}}if(o.together){let t=0;for(let e=0;e<s;e+=1)t+=Math.abs(n[e]-i)*r[e];let c=new Al(o.accel,o.decay,o.snap,{value:0});return{lines:e,start:a,frame(r,a){if(!(r>0))return ru(e,n,a),!1;if(c.jump(t),c.to(0),c.step(r),c.idle)return iu(e,i,a),!0;let o=1-c.value/t;for(let t=0;t<s;t+=1){let r=e[t],s=n[t];a[r]=o>=1?i:o>0?s+(i-s)*o:s}return!1}}}let c=t.filter(e=>n[e]!==i),l=new Float64Array(s),u=0;for(let e of c)l[e]=Math.abs(n[e]-i)*r[e],u+=l[e];let d=o.speed*o.pullDelay/1e3;if(o.pull>0&&d!==1/0){let t=Float64Array.from(n);for(let e of c)l[e]>0||(t[e]=i);let s=null,f=new Al(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});return{lines:e,start:a,frame(a,p){return a>0?(f.jump(u),f.to(0),f.step(a),f.idle?(iu(e,i,p),!0):(s??=Jl(c,t,i,l,r,u,o.pull,d>0?d:0),ru(e,s.stretches(f.value),p),!1)):(ru(e,n,p),!1)}}}let f=new Al(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});f.to(0);let p=0,m=!1;return{lines:e,start:a,frame(t,r){return m?(iu(e,i,r),!0):t>p&&(f.step(t-p),p=t,f.idle)?(m=!0,iu(e,i,r),!0):(ru(e,Ul(c,n,i,l,u-f.value),r),!1)}}}function ou(e,t,n,r,i,a){let o=t.length,s=Array.from(e.order),c=nu(e.starts,s.length)?Array.from(e.starts):Array.from({length:s.length+1},(e,t)=>t),l=n<tu(t),u=[];for(let e=0;e+1<c.length;e+=1)u.push(s.slice(c[e],c[e+1]).filter(e=>Number.isInteger(e)&&e>=0&&e<o));l||u.reverse();let d=[],f=[];for(let e of u){let o=[...e].sort((e,t)=>e-t),s=new Float64Array(o.length),c=new Float64Array(o.length),u=new Map,p=0;for(let e=0;e<o.length;e+=1){let i=o[e];u.set(i,e),s[e]=t[i],c[e]=r[i],p+=Math.abs(t[i]-n)*r[i]}if(!(Number.isFinite(p)&&p>0)){f.push(...e);continue}let m=(l?e:[...e].reverse()).map(e=>u.get(e));d.push(au(o,m,s,c,n,d.length*i,a))}return{runners:d,still:f}}function su(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt,s=Float64Array.from(a.from);o>0&&iu(a.plan.still,a.to,s);let c=!0;for(let e of a.plan.runners){let t=o-e.start;t<0?c=!1:e.frame(t,s)||(c=!1)}c?r(a.from.length,a.to):(a.current=s,e.draw(s,tu(s),!1),a.frame=requestAnimationFrame(i))};return{play(n){if(t?.to===n)return;let a=e.sections(),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=e.timing(),u={timing:l===`duration`||l===`smooth`?l:`speed`,together:e.together(),speed:e.speed(),duration:e.duration(),lineDuration:e.lineDuration(),pull:e.pull(),pullDelay:e.pullDelay(),accel:Xl(e.accel()),decay:Zl(e.decay()),snap:Ql(e.snap())},d=ou(a,c,n,o,$l(e.lag()),u),f=t!==null;t={plan:d,from:c,to:n,startedAt:null,frame:null,current:c},f||e.playing(!0),e.reducedMotion()||d.runners.length===0?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}function cu(e,t){let n=Number.isFinite(t)&&t>0?t:1;return Number.isInteger(n)?Math.round(e):Math.round(e*n)/n}function lu(e){let{zeroCenter:t,viewportWidth:n,viewportHeight:r,panX:i,panY:a,devicePixelRatio:o}=e,s=t!==void 0&&Number.isFinite(t.x)&&Number.isFinite(t.y),c=s?t.x:n/2,l=s?t.y:r/2,u=cu(n/2+i-c,o),d=cu(r/2+a-l,o);return{offsetX:u,offsetY:d,center:{x:u+c,y:d+l}}}function uu(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);for(let n=0;n<e.length;n+=1){let s=e[n];for(let e=0;e<s.center.length;e+=1){let c=t[n]+e;r[c*3]=s.center[e].x,r[c*3+1]=s.center[e].y,r[c*3+2]=s.center[e].z,i[c*2]=s.shadow[e].x,i[c*2+1]=s.shadow[e].y,a[c*2]=s.normal[e].x,a[c*2+1]=s.normal[e].y,o[c]=s.lightSide[e]}}return{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}var du=Math.PI/4,fu=.8,pu=-Math.SQRT1_2,mu=-Math.SQRT1_2;function hu(e){if(/^#[0-9a-f]{6}$/i.test(e))return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function gu(e,t){e.fillStyle=`#000000`,e.fillStyle=t.background;let n=String(e.fillStyle),r=hu(n),i=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(n),a=r??(i?[Number(i[1]),Number(i[2]),Number(i[3])]:[0,0,0]);return`rgb(${$t([a[0]/255,a[1]/255,a[2]/255,1],Qt(t)).slice(0,3).map(e=>Math.round(e*255)).join(`, `)})`}var _u=256,vu=1.25;function yu(e,t){if(t&&t.front===e)return t;let n=hu(e)??[255,255,255],r=[];for(let e=0;e<_u;e+=1){let t=e/255*vu,i=Math.min(255,Math.round(n[0]*t)),a=Math.min(255,Math.round(n[1]*t)),o=Math.min(255,Math.round(n[2]*t));r.push(`rgb(${i},${a},${o})`)}return{front:e,fills:r}}function bu(e,t,n,r,i){return e[r*3]+i*n*t[r*3]}function xu(e,t,n,r,i){return e[r*3+1]+i*n*t[r*3+1]}function Su(e,t,n,r,i,a){return Math.max(0,e[i*3+2]+a*n*t[i*3+2])/r}function Cu(e,t,n,r,i,a,o){return bu(e,t,n,a,o)-r*Su(e,t,n,i,a,o)}function wu(e,t,n,r,i,a,o){return xu(e,t,n,a,o)-r*Su(e,t,n,i,a,o)}function Tu(e,t,n,r,i){let a=t.band,o=t.bandNormal;if(!a||!o||!n.band)return;let s=t.center,c=Math.max(0,n.band.width)/2,l=n.light?.dir.x??pu,u=n.light?.dir.y??mu,d=n.light?.elevation??du,f=Math.tan(d),p=Math.cos(d),m=l*p,h=u*p,g=Math.sin(d),_=.9-.7*fu,v=.9*fu;e.globalAlpha=1,e.fillStyle=gu(e,n);for(let n=0;n<t.count;n+=1){let r=t.start[n],i=t.start[n+1];if(!(i-r<2)){e.beginPath();for(let t=r;t+1<i;t+=1)e.moveTo(Cu(s,a,c,l,f,t,1),wu(s,a,c,u,f,t,1)),e.lineTo(Cu(s,a,c,l,f,t,-1),wu(s,a,c,u,f,t,-1)),e.lineTo(Cu(s,a,c,l,f,t+1,-1),wu(s,a,c,u,f,t+1,-1)),e.lineTo(Cu(s,a,c,l,f,t+1,1),wu(s,a,c,u,f,t+1,1)),e.closePath();e.fill(`nonzero`)}}e.globalAlpha=1,e.lineWidth=.5;for(let n=0;n<t.count;n+=1){let l=t.start[n],u=t.start[n+1];for(let t=l;t+1<u;t+=1){let n=o[t*3]+o[(t+1)*3],l=o[t*3+1]+o[(t+1)*3+1],u=o[t*3+2]+o[(t+1)*3+2],d=Math.hypot(n,l,u)||1,f=u,p=f>=0?1/d:-1/d,y=_+v*Math.max(0,(n*m+l*h+u*g)*p),b=Math.min(255,Math.max(0,Math.round(y/vu*255))),x=(f>=0?r:i).fills[b];e.fillStyle=x,e.strokeStyle=x,e.beginPath(),e.moveTo(bu(s,a,c,t,1),xu(s,a,c,t,1)),e.lineTo(bu(s,a,c,t,-1),xu(s,a,c,t,-1)),e.lineTo(bu(s,a,c,t+1,-1),xu(s,a,c,t+1,-1)),e.lineTo(bu(s,a,c,t+1,1),xu(s,a,c,t+1,1)),e.closePath(),e.fill(),e.stroke()}}}function Eu(e,t){let n=e.getContext(`2d`);if(!n)throw Error(`Canvas 2D context is unavailable`);let r,i,a,o=t=>{let r=t.scale??1,i=Math.round(t.cssW*r*t.dpr),o=Math.round(t.cssH*r*t.dpr),s=t.cssW*r,c=t.cssH*r,l=t.dpr*r,u=n.getTransform();if(a&&a.bitmapW===i&&a.bitmapH===o&&a.cssW===s&&a.cssH===c&&a.transform===l&&e.width===i&&e.height===o&&e.style.width===a.styleW&&e.style.height===a.styleH&&u.a===a.matrix[0]&&u.b===a.matrix[1]&&u.c===a.matrix[2]&&u.d===a.matrix[3]&&u.e===a.matrix[4]&&u.f===a.matrix[5])return;e.width=i,e.height=o,e.style.width=`${s}px`,e.style.height=`${c}px`,n.setTransform(l,0,0,l,0,0);let d=n.getTransform();a={bitmapW:i,bitmapH:o,cssW:s,cssH:c,styleW:e.style.width,styleH:e.style.height,transform:l,matrix:[d.a,d.b,d.c,d.d,d.e,d.f]}},s=(e,t,n)=>{n?n.measure(`draw`,()=>c(e,t)):c(e,t)},c=(t,a)=>{if(n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.fillStyle=a.background,n.fillRect(0,0,e.width,e.height),n.restore(),n.lineCap=`round`,n.lineJoin=`round`,n.shadowBlur=0,a.band&&t.band&&t.bandNormal){r=yu(a.band.front,r);let e=a.band.back??a.band.front;i=e===a.band.front?r:yu(e,i),Tu(n,t,a,r,i)}else{n.globalAlpha=1,n.strokeStyle=gu(n,a),n.lineWidth=a.width;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2)){n.beginPath(),n.moveTo(t.shadow[r*2],t.shadow[r*2+1]);for(let e=r+1;e<i;e+=1)n.lineTo(t.shadow[e*2],t.shadow[e*2+1]);n.stroke()}}n.globalAlpha=1;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2))for(let e of a.layers){n.strokeStyle=e.color,n.lineWidth=a.width*e.widthRatio;let o=e.offsetRatio*a.width;n.beginPath();for(let e=r;e<i;e+=1){let i=o*t.lightSide[e],a=t.center[e*3]+i*t.normal[e*2],s=t.center[e*3+1]+i*t.normal[e*2+1];e===r?n.moveTo(a,s):n.lineTo(a,s)}n.stroke()}}}};return o(t),{draw(e,t){s(uu(e),t)},drawTyped:s,resize:o}}var Du=1e-6;function Ou(e,t){let n=e*t;return n>0?n:0}function ku(e,t,n){if(!(e>0))return 0;let r=Math.max(t,n),i=Math.ceil(3*e);return Number.isFinite(i)?Math.min(i,r):r}function Au(e,t){return e===0||t===1/0?1:Math.exp(-(e*e)/(2*t*t))}function ju(e){let t=Number.isFinite(e)?e:0;return{x:Math.cos(t),y:-Math.sin(t)}}function Mu(e){let t=Number.isFinite(e)?e:e>0?34e37:0,n=new Float32Array([t]);if(n[0]<t){let e=new Uint32Array(n.buffer);n[0]>0?e[0]+=1:n[0]<0?--e[0]:e[0]=1}return n[0]}function Nu(e){let t=e.x.length,n=new Float64Array(t);for(let r=1;r<t;r+=1)n[r]=n[r-1]+Math.hypot(e.x[r]-e.x[r-1],e.y[r]-e.y[r-1]);return n}function Pu(e){return Number.isNaN(e)||e<0?0:e}function Fu(e,t,n){let r=e.x.length,i=new Float64Array(r),a=new Int32Array(r);for(let o=0;o<r;o+=1){let s=e.r[o],c=t[o]-n*s,l=t[o]+n*s,u=0,d=r;for(;u<d;){let e=u+d>>1;t[e]<=c?u=e+1:d=e}let f=u-1;for(u=0,d=r;u<d;){let e=u+d>>1;t[e]>=l?d=e:u=e+1}let p=u<r&&t[u]>=l?u:-1;i[o]=f>=0&&p>=0?Math.min(s,Math.max(e.r[f],e.r[p])):s,a[o]=Math.round(i[o]*i[o])}return{rc:i,rc2:a}}function Iu(e,t){let n=e.x.length,r=new Float64Array(n),i=new Float64Array(n);if(n>=2)for(let t=0;t<n;t+=1)t===0?(r[t]=e.x[1]-e.x[0],i[t]=e.y[1]-e.y[0]):t===n-1?(r[t]=e.x[n-1]-e.x[n-2],i[t]=e.y[n-1]-e.y[n-2]):(r[t]=(e.x[t+1]-e.x[t-1])/2,i[t]=(e.y[t+1]-e.y[t-1])/2);let a=new Float64Array(n),o=new Float64Array(n);for(let s=0;s<n;s+=1){let c=e.r[s],l=0,u=0;for(let e=0;e<n;e+=1){let n=t[e]-t[s];if(Math.abs(n)>3*c)continue;let a=Math.exp(-(n*n)/(2*c*c));l+=a*r[e],u+=a*i[e]}let d=Math.hypot(l,u);d>0||(l=r[s],u=i[s],d=Math.hypot(l,u)),a[s]=d>0?l/d:1,o[s]=d>0?u/d:0}return{tx:a,ty:o}}function Lu(e,t){let n=Math.floor((e-1)/2),r=0;for(;r<e&&t(r);)r+=1;let i=0;for(;i<e&&t(e-1-i);)i+=1;return{lo:Math.min(r,n),hi:e-Math.min(i,e-1-n),trimHit:r>n||i>e-1-n}}function Ru(e,t){let n=Pu(t),r=e.map(e=>{let t=Nu(e);return{...Iu(e,t),...Fu(e,t,n)}});return e.map((t,n)=>{let i=t.x.length,a=i=>{let a=t.x[i],o=t.y[i];for(let t=0;t<e.length;t+=1){if(t===n)continue;let i=e[t],s=r[t].rc2;for(let e=0;e<i.x.length;e+=1){let t=a-i.x[e],n=o-i.y[e];if(t*t+n*n<s[e])return!0}}return!1};return{...r[n],...Lu(i,a)}})}function zu(e,t){return e<t||e<=1e-6}var Bu=64;function Vu(e,t,n,r,i=Bu){let a=[];for(let o=0;o<=i;o+=1){let s=o/i,c=s*s,l=c*s,u=2*l-3*c+1,d=l-2*c+s,f=-2*l+3*c,p=l-c;a.push([u*e[0]+d*t[0]+f*n[0]+p*r[0],u*e[1]+d*t[1]+f*n[1]+p*r[1]])}return a}function Hu(e){let{a:t,b:n}=e,r=Math.hypot(n.x-t.x,n.y-t.y),i=[t.tx*r,t.ty*r],a=[n.tx*r,n.ty*r];return{left:Vu([t.x-t.ty*t.w,t.y+t.tx*t.w],i,[n.x-n.ty*n.w,n.y+n.tx*n.w],a),right:Vu([t.x+t.ty*t.w,t.y-t.tx*t.w],i,[n.x+n.ty*n.w,n.y-n.tx*n.w],a)}}var Uu=e=>e.left.concat(e.right.slice().reverse());function Wu(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function Gu(e,t,n){let r=1/0;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[a],[c,l]=e[i],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((t-o)*u+(n-s)*d)/f:0;p=Math.max(0,Math.min(1,p)),r=Math.min(r,Math.hypot(t-o-p*u,n-s-p*d))}return r}function Ku(e,t){let n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);for(let r=0;r+1<e.length;r+=1)for(let i=0;i+1<t.length;i+=1){let a=n(t[i],t[i+1],e[r]),o=n(t[i],t[i+1],e[r+1]),s=n(e[r],e[r+1],t[i]),c=n(e[r],e[r+1],t[i+1]);if((a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0))return!0}return!1}function qu(e){if(!Number.isFinite(e))return 0;let t=e;for(;t>=Math.PI/2;)t-=Math.PI;for(;t<-Math.PI/2;)t+=Math.PI;return t}var Ju=e=>Math.acos(Math.max(-1,Math.min(1,e)))*180/Math.PI;function Yu(e,t){let n=Int32Array.from({length:e},(e,t)=>t),r=e=>{for(;n[e]!==e;)e=n[e];return e};for(let[e,i]of t){let t=r(e),a=r(i);t!==a&&(t<a?n[a]=t:n[t]=a)}return Int32Array.from({length:e},(e,t)=>r(t))}function Xu(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of e)for(let[e,n]of t)e<i&&(i=e),e>o&&(o=e),n<a&&(a=n),n>s&&(s=n);return{x0:Math.max(0,Math.floor(i-t)),y0:Math.max(0,Math.floor(a-t)),x1:Math.min(n-1,Math.ceil(o+t)),y1:Math.min(r-1,Math.ceil(s+t))}}function Zu(e,t){let{mask:n,graph:r,points:i}=e,a=Math.max(0,n.width|0),o=Math.max(0,n.height|0),s=a*o,c=n.data,l=r.strokes,u=l.length,d=t.strokeOverlap===`stack`,f=t.strokeOverlapBack,p=t.strokeOverlapBend,m=e=>{let[t,n]=e,r=l[t],a=i[t];if(!r||!a||r.x.length===0)return null;let o=r.x.length,s=Nu(r),c=n===0?a.lo:a.hi-1;if(c<0||c>o-1)return null;let u=n===0?1:-1,d=f*r.r[c],p=c;for(;p>=0&&p<=o-1&&Math.abs(s[p]-s[c])<d;)p+=u;if(p<0||p>o-1)return null;let m=n===0?-1:1;return{x:r.x[p],y:r.y[p],tx:m*a.tx[p],ty:m*a.ty[p],w:r.r[p]}},h=[];r.junctions.forEach((e,t)=>{if(e.kind!==`X`)return;let n=e.under.map(([e,t])=>[e,t]),r={junction:t,over:e.over[0],under:n,fallback:null,bend:null,lower:null,upper:null,trim:`off`,repOver:e.over[0],repUnder:-1};if(h.push(r),e.underMany?r.fallback=`many`:n.length===2?e.underSelf&&(r.fallback=`self`):r.fallback=`no-pair`,r.fallback!==null)return;let i=m(n[0]),a=m(n[1]);if(!i||!a){r.fallback=`section`;return}if(r.lower={a:i,b:{x:a.x,y:a.y,tx:-a.tx,ty:-a.ty,w:a.w}},r.bend=Ju(-(i.tx*a.tx+i.ty*a.ty)),r.bend>=p){r.fallback=`bend`;return}let o=Hu(r.lower);Ku(o.left,o.right)&&(r.fallback=`band`)});let g=Int32Array.from({length:u},(e,t)=>t);if(d){let e=h.map((e,t)=>t).filter(e=>h[e].fallback===null),t=e=>[h[e].under[0][0],h[e].under[1][0]],n=Yu(u,e.map(t)),r=new Set(e.filter(e=>n[h[e].over]===n[h[e].under[0][0]])),i=e.filter(e=>!r.has(e)),a=Yu(u,i.map(t)),o=new Set;for(let e of r){let t=h[e];(a[t.over]===a[t.under[0][0]]||a[t.over]===a[t.under[1][0]])&&o.add(a[t.over])}let s=new Set(i.filter(e=>o.has(a[h[e].under[0][0]])));g=Yu(u,i.filter(e=>!s.has(e)).map(t));for(let e of r)h[e].fallback=`transitive`;for(let e of s)h[e].fallback=`component`}for(let e of h)e.repOver=g[e.over],e.repUnder=e.under.length===2?g[e.under[0][0]]:-1;let _=(e,t,n)=>{let r=l[e],a=i[e],o=r.x.length,s=0,c=1/0;for(let e=0;e<o;e+=1){let i=(r.x[e]-t)**2+(r.y[e]-n)**2;i<c&&(c=i,s=e)}return Math.sign(-(t-r.x[s])*a.ty[s]+(n-r.y[s])*a.tx[s])},v=[];for(let e of h){if(!t.strokeOverTrim){e.trim=`off`;continue}if(e.fallback!==null||!e.lower){e.trim=`skip`;continue}let n=Uu(Hu(e.lower)),s=l[e.over],c=i[e.over],u=s.x.length,d=Nu(s),m=r.junctions[e.junction],h=0,g=1/0;for(let e=0;e<u;e+=1){let t=(s.x[e]-m.x)**2+(s.y[e]-m.y)**2;t<g&&(g=t,h=e)}let _=e=>{let t=h;for(;Wu(n,s.x[t],s.y[t]);){if(t+e<0||t+e>u-1)return-1;t+=e}let r=d[t],i=f*s.r[t];for(;t+e>=0&&t+e<=u-1&&Math.abs(d[t]-r)<i;)t+=e;return t},y=_(-1),b=_(1);if(y<0||b<0||y>=b){e.trim=`section`;continue}let x=e=>({x:s.x[e],y:s.y[e],tx:c.tx[e],ty:c.ty[e],w:s.r[e]});if(e.upper={a:x(y),b:x(b)},Ju(e.upper.a.tx*e.upper.b.tx+e.upper.a.ty*e.upper.b.ty)>=p){e.trim=`bend`;continue}let S=Uu(Hu(e.upper)),C=e.upper,w=1.5*Math.max(C.a.w,C.b.w,e.lower.a.w,e.lower.b.w),T=Xu([n,S],w,a,o);e.trim=`applied`,v.push({c:e,top:e.over,lowerPoly:n,upperPoly:S,box:T,inWin:(e,t)=>(e-C.a.x)*C.a.tx+(t-C.a.y)*C.a.ty>=0&&(e-C.b.x)*C.b.tx+(t-C.b.y)*C.b.ty<=0,overlapped:!1})}if(v.length>1){let e=new Int32Array(s).fill(-1);v.forEach((t,n)=>{for(let r=t.box.y0;r<=t.box.y1;r+=1)for(let i=t.box.x0;i<=t.box.x1;i+=1){let o=r*a+i;c[o]&&t.inWin(i,r)&&(e[o]>=0&&e[o]!==n?(t.overlapped=!0,v[e[o]].overlapped=!0):e[o]=n)}})}let y=[];return d&&h.forEach((e,t)=>{if(e.fallback!==null||!e.lower)return;let n=Hu(e.lower),r=Uu(n);y.push({ci:t,c:e,edges:n,poly:r,box:Xu([r],1,a,o)})}),{W:a,H:o,crosses:h,rep:g,plans:v,bands:y,sideOf:_}}function Qu(e,t){let n=t[e.under[0][0]]??t[e.under[1][0]]??[1,0],r=t[e.under[1][0]]??n,i=Math.atan2(n[1],n[0]);return{angA:i,delta:qu(Math.atan2(r[1],r[0])-i)}}var $u=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,ed=`
const ivec2 NB[8] = ivec2[8](ivec2(-1, -1), ivec2(0, -1), ivec2(1, -1), ivec2(-1, 0), ivec2(1, 0), ivec2(-1, 1), ivec2(0, 1), ivec2(1, 1));
bool inImg(ivec2 q) { return q.x >= 0 && q.y >= 0 && q.x < uSize.x && q.y < uSize.y; }
ivec2 pxAt(int i) { return ivec2(i % uSize.x, i / uSize.x); }
`,td=`
uniform highp sampler2D uPoly;
uniform int uPolyW;
uniform int uPolyN;
vec2 vtx(int g) { return texelFetch(uPoly, ivec2(g % uPolyW, g / uPolyW), 0).xy; }
bool inPoly(int st, vec2 q) {
  bool ins = false;
  int j = uPolyN - 1;
  for (int i = 0; i < uPolyN; i++) {
    vec2 a = vtx(st + i);
    vec2 b = vtx(st + j);
    if ((a.y > q.y) != (b.y > q.y) && q.x < (b.x - a.x) * (q.y - a.y) / (b.y - a.y) + a.x) ins = !ins;
    j = i;
  }
  return ins;
}
bool inBox(ivec2 c, ivec4 b) { return c.x >= b.x && c.y >= b.y && c.x <= b.z && c.y <= b.w; }
`,nd=`${$u}
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
${td}
uniform highp sampler2D uMask;
uniform highp sampler2D uTan;
uniform isampler2D uPlanI;
uniform highp sampler2D uPlanF;
uniform int uNPlan;
out int o;
float distPoly(int st, vec2 q) {
  float m = 3.0e38;
  int j = uPolyN - 1;
  for (int i = 0; i < uPolyN; i++) {
    vec2 a = vtx(st + j);
    vec2 v = vtx(st + i) - a;
    float qq = dot(v, v);
    float t = qq > 0.0 ? dot(q - a, v) / qq : 0.0;
    t = clamp(t, 0.0, 1.0);
    m = min(m, length(q - a - t * v));
    j = i;
  }
  return m;
}
int sideOf(int st, int n, ivec2 c) {
  int bi = 0;
  int bb = 0x7fffffff;
  for (int i = 0; i < n; i++) {
    ivec2 e = texelFetch(uPtI, ptAt(st + i), 0).xy - c;
    int d = e.x * e.x + e.y * e.y;
    if (d < bb) {
      bb = d;
      bi = i;
    }
  }
  ivec2 pt = texelFetch(uPtI, ptAt(st + bi), 0).xy;
  vec2 t = texelFetch(uTan, ptAt(st + bi), 0).xy;
  float v = -float(c.x - pt.x) * t.y + float(c.y - pt.y) * t.x;
  return v > 0.0 ? 1 : (v < 0.0 ? -1 : 0);
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int tp = -1;
  if (texelFetch(uMask, c, 0).r > 0.5) {
    vec2 q = vec2(c);
    for (int t = 0; t < uNPlan; t++) {
      if (!inBox(c, texelFetch(uPlanI, ivec2(0, t), 0))) continue;
      vec4 A = texelFetch(uPlanF, ivec2(0, t), 0);
      vec4 B = texelFetch(uPlanF, ivec2(1, t), 0);
      if (dot(q - A.xy, A.zw) < 0.0 || dot(q - B.xy, B.zw) > 0.0) continue;
      ivec4 J = texelFetch(uPlanI, ivec2(1, t), 0);
      int pi = texelFetch(uPlanI, ivec2(2, t), 0).x;
      bool inT = inPoly(J.x, q);
      bool inL = inPoly(J.y, q);
      bool cl = distPoly(J.y, q) < distPoly(J.x, q);
      int sd = sideOf(J.z, J.w, c);
      tp = (pi << 5) | (inT ? 1 : 0) | (inL ? 2 : 0) | (cl ? 4 : 0) | ((sd + 1) << 3);
      break;
    }
  }
  o = tp;
}`,rd=`${$u}
uniform isampler2D uProp;
out int o;
void main() { o = texelFetch(uProp, ivec2(gl_FragCoord.xy), 0).y; }`,id=`
uniform isampler2D uPlan;
uniform int uWave;
`,ad=`${$u}
uniform isampler2D uS;
uniform isampler2D uTp;
${id}
out ivec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int tp = texelFetch(uTp, c, 0).r;
  int cand = -1;
  if (tp >= 0) {
    int pi = tp >> 5;
    if (texelFetch(uPlan, ivec2(1, pi), 0).x == uWave) {
      ivec4 A = texelFetch(uPlan, ivec2(0, pi), 0);
      bool inT = (tp & 1) != 0;
      if (inT && (s == A.y || s == A.z)) s = A.x;
      else if (!inT && s == A.x && (tp & 6) != 0) cand = (((tp >> 3) & 3) - 1) == A.w ? A.y : A.z;
    }
  }
  o = ivec4(s, cand, 0, 0);
}`,od=`${$u}
uniform isampler2D uT;
uniform ivec2 uSize;
${ed}
out ivec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec4 v = texelFetch(uT, c, 0);
  if (v.y >= 0 && v.z == 0) {
    for (int i = 0; i < 8; i++) {
      ivec2 q = c + NB[i];
      if (!inImg(q)) continue;
      ivec4 w = texelFetch(uT, q, 0);
      if (w.x == v.y || (w.z != 0 && w.y == v.y)) {
        v.z = 1;
        break;
      }
    }
  }
  o = v;
}`,sd=`${$u}
uniform isampler2D uT;
out int o;
void main() {
  ivec4 v = texelFetch(uT, ivec2(gl_FragCoord.xy), 0);
  o = v.z != 0 ? v.y : v.x;
}`,cd=`${$u}
uniform isampler2D uS;
uniform isampler2D uFlag;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  o = s >= 0 && texelFetch(uFlag, ivec2(s, 0), 0).r != 0 ? c.y * uSize.x + c.x : -1;
}`,ld=`${$u}
uniform highp sampler2D uTiles;
uniform isampler2D uRows;
uniform ivec2 uSize;
uniform int uTile;
uniform int uTilesX;
uniform int uNTiles;
out ivec4 o;
void main() {
  int k = texelFetch(uRows, ivec2(int(gl_FragCoord.y), 0), 0).r;
  ivec4 b = ivec4(uSize, -1, -1);
  for (int t = 0; t < uNTiles; t++) {
    if (!(texelFetch(uTiles, ivec2(t, k), 0).z > 0.0)) continue;
    ivec2 lo = ivec2(t % uTilesX, t / uTilesX) * uTile;
    ivec2 hi = min(lo + uTile - 1, uSize - 1);
    b = ivec4(min(b.xy, lo), max(b.zw, hi));
  }
  o = b;
}`,ud=`float depthOf(int v) { return float(v) * (1.0 / 16777216.0); }`,dd=`${$u}
uniform isampler2D uC;
${ud}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  o = v;
  gl_FragDepth = v >= 0 ? depthOf(v) : 1.0;
}`,fd=`${$u}
uniform isampler2D uS;
uniform isampler2D uC;
uniform ivec2 uSize;
uniform ivec4 uRoi;
${ed}
flat out int vVal;
void main() {
  int w = uRoi.z - uRoi.x + 1;
  ivec2 c = uRoi.xy + ivec2(gl_VertexID % w, gl_VertexID / w);
  gl_PointSize = 1.0;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vVal = -1;
  int s = texelFetch(uS, c, 0).r;
  if (s < 0) return;
  int rp = texelFetch(uC, c, 0).r;
  if (rp < 0) return;
  int m = rp;
  for (int i = 0; i < 8; i++) {
    ivec2 q = c + NB[i];
    if (!inImg(q) || texelFetch(uS, q, 0).r != s) continue;
    m = min(m, texelFetch(uC, q, 0).r);
  }
  if (m >= rp) return;
  vVal = m;
  // viewport は roi なので、NDC は roi の内の座標で。
  gl_Position = vec4((vec2(pxAt(rp) - uRoi.xy) + 0.5) / vec2(uRoi.zw - uRoi.xy + 1) * 2.0 - 1.0, 0.0, 1.0);
}`,pd=`${$u}
${ud}
flat in int vVal;
out int o;
void main() {
  o = vVal;
  gl_FragDepth = depthOf(vVal);
}`,md=`${$u}
uniform isampler2D uC;
uniform ivec2 uSize;
${ed}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  for (int i = 0; i < 1024 && v >= 0; i++) {
    int w = texelFetch(uC, pxAt(v), 0).r;
    if (w == v) break;
    v = w;
  }
  o = v;
}`,hd=`${$u}
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
uniform isampler2D uS;
uniform isampler2D uC;
uniform isampler2D uRole;
uniform ivec2 uSize;
void main() {
  int g = gl_VertexID;
  ivec4 a = texelFetch(uPtI, ptAt(g), 0);
  gl_PointSize = 1.0;
  bool ok = a.x >= 0 && a.y >= 0 && a.x < uSize.x && a.y < uSize.y && texelFetch(uRole, ivec2(a.w, 0), 0).r != 0
    && texelFetch(uS, a.xy, 0).r == a.w;
  if (!ok) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  int r = texelFetch(uC, a.xy, 0).r;
  ivec2 rp = ivec2(r % uSize.x, r / uSize.x);
  gl_Position = vec4((vec2(rp) + 0.5) / vec2(uSize) * 2.0 - 1.0, 0.0, 1.0);
}`,gd=`${$u}
out int o;
void main() { o = 1; }`,_d=`${$u}
uniform isampler2D uS;
uniform isampler2D uC;
uniform isampler2D uReach;
uniform isampler2D uTp;
uniform ivec2 uSize;
${id}
${ed}
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int tp = texelFetch(uTp, c, 0).r;
  if (tp >= 0 && s >= 0) {
    int pi = tp >> 5;
    if (texelFetch(uPlan, ivec2(1, pi), 0).x == uWave) {
      ivec4 A = texelFetch(uPlan, ivec2(0, pi), 0);
      if (s == A.x && texelFetch(uReach, pxAt(texelFetch(uC, c, 0).r), 0).r == 0) s = (((tp >> 3) & 3) - 1) == A.w ? A.y : A.z;
    }
  }
  o = s;
}`,vd=`${$u}
uniform isampler2D uS;
uniform isampler2D uC;
uniform isampler2D uRows;
uniform ivec2 uSize;
uniform int uTile;
uniform int uTilesX;
out vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int k = texelFetch(uRows, ivec2(c.y, 0), 0).r;
  ivec2 base = ivec2(c.x % uTilesX, c.x / uTilesX) * uTile;
  float n = 0.0;
  for (int j = 0; j < uTile; j++) {
    for (int i = 0; i < uTile; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x >= uSize.x || q.y >= uSize.y) continue;
      if (texelFetch(uS, q, 0).r == k && texelFetch(uC, q, 0).r == q.y * uSize.x + q.x) n += 1.0;
    }
  }
  o = vec4(n, 0.0, 0.0, 0.0);
}`,yd=`${$u}
uniform isampler2D uS;
uniform isampler2D uTp;
uniform isampler2D uProp;
${id}
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int tp = texelFetch(uTp, c, 0).r;
  if (tp >= 0 && texelFetch(uPlan, ivec2(1, tp >> 5), 0).y != 0) s = texelFetch(uProp, c, 0).y;
  o = s;
}`,bd=`${$u}
uniform isampler2D uS;
uniform isampler2D uRep;
out int o;
void main() {
  int s = texelFetch(uS, ivec2(gl_FragCoord.xy), 0).r;
  o = s >= 0 ? texelFetch(uRep, ivec2(s, 0), 0).r : -1;
}`,xd=`
uniform isampler2D uBand;
uniform int uNBand;
`,Sd=`${$u}
uniform isampler2D uL;
uniform isampler2D uH;
uniform int uWave;
${td}
${xd}
out ivec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int l = texelFetch(uL, c, 0).r;
  int cl = -1;
  if (l >= 0 && texelFetch(uH, c, 0).r < 0) {
    vec2 q = vec2(c);
    for (int b = 0; b < uNBand; b++) {
      ivec4 B = texelFetch(uBand, ivec2(1, b), 0);
      if (B.w != uWave || B.y != l) continue;
      if (!inBox(c, texelFetch(uBand, ivec2(0, b), 0))) continue;
      if (!inPoly(B.x, q)) continue;
      cl = b;
      break;
    }
  }
  o = ivec4(cl, 0, 0, 0);
}`,Cd=`${$u}
uniform isampler2D uT;
uniform isampler2D uL;
uniform ivec2 uSize;
${xd}
${ed}
out ivec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec4 v = texelFetch(uT, c, 0);
  if (v.x >= 0 && v.y == 0) {
    int ru = texelFetch(uBand, ivec2(1, v.x), 0).z;
    for (int i = 0; i < 8; i++) {
      ivec2 q = c + NB[i];
      if (!inImg(q)) continue;
      ivec4 w = texelFetch(uT, q, 0);
      if (texelFetch(uL, q, 0).r == ru || (w.y != 0 && w.x == v.x)) {
        v.y = 1;
        break;
      }
    }
  }
  o = v;
}`,wd=`${$u}
uniform isampler2D uT;
uniform isampler2D uH;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec4 v = texelFetch(uT, c, 0);
  o = v.y != 0 ? v.x : texelFetch(uH, c, 0).r;
}`,Td=`${$u}
uniform isampler2D uH;
uniform highp sampler2D uCl;
uniform int uClW;
uniform int uClN;
out vec4 o;
vec2 cl(int g) { return texelFetch(uCl, ivec2(g % uClW, g / uClW), 0).xy; }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int h = texelFetch(uH, c, 0).r;
  float bu = 0.0;
  if (h >= 0) {
    vec2 q = vec2(c);
    int st = h * uClN;
    float best = 3.0e38;
    for (int i = 0; i + 1 < uClN; i++) {
      vec2 a = cl(st + i);
      vec2 v = cl(st + i + 1) - a;
      float qq = dot(v, v);
      float t = qq > 0.0 ? dot(q - a, v) / qq : 0.0;
      t = clamp(t, 0.0, 1.0);
      vec2 e = q - a - t * v;
      float d = dot(e, e);
      if (d < best) {
        best = d;
        bu = (float(i) + t) / float(uClN - 1);
      }
    }
  }
  o = vec4(bu, 0.0, 0.0, 0.0);
}`,Ed=`${$u}
uniform isampler2D uH;
uniform highp sampler2D uU;
${xd}
out vec4 o;
void main() {
  int b = int(gl_FragCoord.y);
  ivec4 box = texelFetch(uBand, ivec2(0, b), 0);
  float u0 = 3.0e38;
  float u1 = -3.0e38;
  for (int y = box.y; y <= box.w; y++) {
    for (int x = box.x; x <= box.z; x++) {
      if (texelFetch(uH, ivec2(x, y), 0).r != b) continue;
      float u = texelFetch(uU, ivec2(x, y), 0).r;
      u0 = min(u0, u);
      u1 = max(u1, u);
    }
  }
  o = vec4(u0, u1, 0.0, 0.0);
}`,Dd=`${$u}
uniform isampler2D uS;
uniform isampler2D uL;
uniform isampler2D uH;
uniform isampler2D uProp;
uniform highp sampler2D uU;
uniform highp sampler2D uRange;
out ivec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int h = texelFetch(uH, c, 0).r;
  float uu = 0.0;
  if (h >= 0) {
    float u = texelFetch(uU, c, 0).r;
    vec4 R = texelFetch(uRange, ivec2(0, h), 0);
    uu = R.y - R.x > 0.0 ? clamp((u - R.x) / (R.y - R.x), 0.0, 1.0) : clamp(u, 0.0, 1.0);
  }
  o = ivec4((s + 1) | ((h + 1) << 16), texelFetch(uProp, c, 0).y, texelFetch(uL, c, 0).r, floatBitsToInt(uu));
}`,Od=[[`pred`,null,nd],[`init`,null,rd],[`trimA`,null,ad],[`move`,null,od],[`moved`,null,sd],[`ccInit`,null,cd],[`bbox`,null,ld],[`ccCopy`,null,dd],[`ccHook`,fd,pd],[`ccJump`,null,md],[`reach`,hd,gd],[`island`,null,_d],[`count`,null,vd],[`restore`,null,yd],[`relabel`,null,bd],[`claim`,null,Sd],[`ok`,null,Cd],[`take`,null,wd],[`u`,null,Td],[`urange`,null,Ed],[`final`,null,Dd]];function kd(e){let t=Od,n={};for(let[r,i,a]of t){let t=e(i,a);if(!t)return null;n[r]=t}return n}function Ad(e,t){let n=[];return e.forEach((r,i)=>{let a=0;for(let o=0;o<i;o+=1)t(e[o],r)&&(a=Math.max(a,n[o]+1));n.push(a)}),n}var jd=e=>[e.c.over,e.c.under[0][0],e.c.under[1][0]];function Md(e,t){let{gl:n,passes:r,W:i,H:a,K:o,maxTex:s}=e;if(i*a>1<<24)return`隠れた層の段には mask が大きすぎる(${i}×${a})`;let{texture:c,bind:l}=e,u=n.createRenderbuffer();if(!u)return`renderbuffer が作れない`;e.onRelease(()=>n.deleteRenderbuffer(u)),n.bindRenderbuffer(n.RENDERBUFFER,u),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT32F,i,a),n.bindRenderbuffer(n.RENDERBUFFER,null);let d=new Map,f=()=>n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),p=(t,r,o)=>{if(r!==i||o!==a)return f(),e.target(t,r,o);let s=d.get(t);if(s)n.bindFramebuffer(n.FRAMEBUFFER,s);else{let r=n.createFramebuffer();if(!r)return`framebuffer が作れない`;s=r,e.onRelease(()=>n.deleteFramebuffer(r)),d.set(t,s),n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,u);let i=n.checkFramebufferStatus(n.FRAMEBUFFER);if(i!==n.FRAMEBUFFER_COMPLETE)return`framebuffer が COMPLETE でない(0x${i.toString(16)})`}return n.viewport(0,0,i,a),null},m=(t,n)=>(f(),e.changed(t,n)),h=()=>n.drawArrays(n.TRIANGLES,0,3),g=()=>c(n.R32I,i,a,n.RED_INTEGER,n.INT,null),_=()=>c(n.RGBA32I,i,a,n.RGBA_INTEGER,n.INT,null),v=(e,t,r)=>c(n.RGBA32I,e,t,n.RGBA_INTEGER,n.INT,r),y=e=>n.uniform2i(e.loc(`uSize`),i,a),b=t.plans;for(let e of b)e.overlapped&&(e.c.trim=`split`);let x=b.map((e,t)=>({pl:e,pi:t})).filter(({pl:e})=>!e.overlapped),S=t.bands,C=x.length?x[0].pl.lowerPoly.length:S.length?S[0].poly.length:1,w=2*x.length+S.length,T=Math.max(1,w*C),E=Math.min(1024,s),D=Math.ceil(T/E),O=Math.max(1,b.length),k=Math.max(1,S.length);if(D>s||O>s||k>s)return`隠れた層の段の帯が多すぎる`;let A=new Float32Array(4*E*D),j=0,M=e=>{if(e.length!==C)throw Error(`帯の多角形の頂点の数が揃わない`);let t=j;for(let[t,n]of e)A[4*j]=t,A[4*j+1]=n,j+=1;return t},N=Math.max(1,x.length),P=new Int32Array(12*N),F=new Float32Array(8*N);x.forEach(({pl:t,pi:n},r)=>{let i=M(t.upperPoly),a=M(t.lowerPoly),o=t.c.upper;P.set([t.box.x0,t.box.y0,t.box.x1,t.box.y1],12*r),P.set([i,a,e.starts[t.top],e.counts[t.top]],12*r+4),P.set([n,0,0,0],12*r+8),F.set([o.a.x,o.a.y,o.a.tx,o.a.ty],8*r),F.set([o.b.x,o.b.y,o.b.tx,o.b.ty],8*r+4)});let I=S.map(e=>M(e.poly)),ee=c(n.RGBA32F,E,D,n.RGBA,n.FLOAT,A),L=g(),R=p(L,i,a);if(R)return R;{let t=r.pred,i=v(3,N,P),a=c(n.RGBA32F,2,N,n.RGBA,n.FLOAT,F);n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uPoly`,ee),l(t,2,`uMask`,e.maskTex),l(t,3,`uTan`,e.tanTex),l(t,4,`uPlanI`,i),l(t,5,`uPlanF`,a),n.uniform1i(t.loc(`uPW`),e.PW),n.uniform1i(t.loc(`uPolyW`),E),n.uniform1i(t.loc(`uPolyN`),C),n.uniform1i(t.loc(`uNPlan`),x.length),h()}let z=[g(),g(),g()],B=z[0],V=(...e)=>z.find(t=>!e.includes(t));if(R=p(B,i,a),R)return R;n.useProgram(r.init.program),l(r.init,0,`uProp`,e.propTex),h();let H=[_(),_()],te=[g(),g(),g(),g()],U={x0:0,y0:0,x1:i-1,y1:a-1},W=e=>{let t={x0:i-1,y0:a-1,x1:0,y1:0};for(let n of e)t.x0=Math.min(t.x0,n.x0),t.y0=Math.min(t.y0,n.y0),t.x1=Math.max(t.x1,n.x1),t.y1=Math.max(t.y1,n.y1);return t.x0<=t.x1&&t.y0<=t.y1?t:U},ne=(e,t,r,o,s)=>{let c=e[0],l=e[1];for(let n of e){let e=t(n);if(e)return e}let u=Math.max(1,o);for(;;){for(let e=0;e<u;e+=1){let e=p(l,i,a);if(e)return e;n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),r(c);let t=c;c=l,l=t}let e=m(c,l);if(typeof e==`string`)return e;if(e===0)return c;u*=2}},G=new Int32Array(Math.max(1,o)),re=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,G),K=(e,t,s)=>{G.fill(0);for(let e of t)G[e]=1;n.bindTexture(n.TEXTURE_2D,re),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,G);let c=te[0],u=null,d=null;for(let t of te){if(d=p(t,i,a),d)return d;n.useProgram(r.ccInit.program),l(r.ccInit,0,`uS`,e),l(r.ccInit,1,`uFlag`,re),y(r.ccInit),h()}let f=()=>n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),g=(e,t)=>p(t,i,a)||(f(),n.useProgram(r.ccJump.program),l(r.ccJump,0,`uC`,e),y(r.ccJump),h(),null);for(;;){for(let t=0;t<6;t+=1){let[t,o]=te.filter(e=>e!==c&&e!==u);if(d=p(t,i,a),!d){f(),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.ALWAYS),n.useProgram(r.ccCopy.program),l(r.ccCopy,0,`uC`,c),h(),n.depthFunc(n.LESS);let t=r.ccHook;n.useProgram(t.program),l(t,0,`uS`,e),l(t,1,`uC`,c),y(t),n.uniform4i(t.loc(`uRoi`),s.x0,s.y0,s.x1,s.y1),n.drawArrays(n.POINTS,0,(s.x1-s.x0+1)*(s.y1-s.y0+1)),n.disable(n.DEPTH_TEST)}if(d||(d=g(t,o),d))return d;u=c,c=o}let t=m(u,c);if(typeof t==`string`)return t;if(t===0)return c}},ie=(t,i,a)=>{let o=a.length,s=c(n.R32I,o,1,n.RED_INTEGER,n.INT,Int32Array.from(a)),u=c(n.RGBA32F,e.nTiles,o,n.RGBA,n.FLOAT,null),d=c(n.RGBA32F,1,o,n.RGBA,n.FLOAT,null),f=p(u,e.nTiles,o);if(f||(n.useProgram(r.count.program),l(r.count,0,`uS`,t),l(r.count,1,`uC`,i),l(r.count,2,`uRows`,s),y(r.count),n.uniform1i(r.count.loc(`uTile`),e.tile),n.uniform1i(r.count.loc(`uTilesX`),e.tilesX),h(),f=p(d,1,o),f))return f;n.useProgram(e.sumAll.program),l(e.sumAll,0,`uSrc`,u),n.uniform1i(e.sumAll.loc(`uTiles`),e.nTiles),h();let m=new Float32Array(4*o);return n.readPixels(0,0,1,o,n.RGBA,n.FLOAT,m),n.isContextLost()?e.lostReason:Float32Array.from({length:o},(e,t)=>m[4*t])};if(x.length){let s=new Int32Array(8*O),u=Ad(x,(e,t)=>jd(e.pl).some(e=>jd(t.pl).includes(e)));for(let e=0;e<b.length;e+=1)s.set([0,0,0,0,-1,0,0,0],8*e);x.forEach(({pl:e,pi:n},r)=>{let i=e.c,a=t.sideOf(e.top,i.lower.a.x,i.lower.a.y);s.set([e.top,i.under[0][0],i.under[1][0],a,u[r],0,0,0],8*n)});let d=v(2,O,s),f=()=>{n.bindTexture(n.TEXTURE_2D,d),n.texSubImage2D(n.TEXTURE_2D,0,0,0,2,O,n.RGBA_INTEGER,n.INT,s)},m=()=>{f();let t=V(B),o=p(t,i,a);if(o)return o;let s=r.restore;return n.useProgram(s.program),l(s,0,`uS`,B),l(s,1,`uTp`,L),l(s,2,`uProp`,e.propTex),l(s,3,`uPlan`,d),h(),B=t,null},_=[...new Set(x.flatMap(({pl:e})=>jd(e)))].filter(e=>e>=0&&e<o),S=new Map;{let t=_.length,i=c(n.R32I,t,1,n.RED_INTEGER,n.INT,Int32Array.from(_)),a=p(c(n.RGBA32I,1,t,n.RGBA_INTEGER,n.INT,null),1,t);if(a)return a;let o=r.bbox;n.useProgram(o.program),l(o,0,`uTiles`,e.tileTex),l(o,1,`uRows`,i),y(o),n.uniform1i(o.loc(`uTile`),e.tile),n.uniform1i(o.loc(`uTilesX`),e.tilesX),n.uniform1i(o.loc(`uNTiles`),e.nTiles),h();let s=new Int32Array(4*t);if(n.readPixels(0,0,1,t,n.RGBA_INTEGER,n.INT,s),n.isContextLost())return e.lostReason;_.forEach((e,t)=>{let n=x.filter(({pl:t})=>jd(t).includes(e)).map(({pl:e})=>e.box);s[4*t+2]>=0&&n.push({x0:s[4*t],y0:s[4*t+1],x1:s[4*t+2],y1:s[4*t+3]}),S.set(e,W(n))})}let C=e=>W(e.map(e=>S.get(e))),w=new Map;{let e=K(B,_,C(_));if(typeof e==`string`)return e;let t=ie(B,e,_);if(typeof t==`string`)return t;_.forEach((e,n)=>w.set(e,t[n]))}let T=new Int32Array(Math.max(1,o)),E=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),D=g(),k=Math.max(...u)+1;for(let t=0;t<k;t+=1){let c=x.filter((e,n)=>u[n]===t),f=e=>{l(e,7,`uPlan`,d),n.uniform1i(e.loc(`uWave`),t)},g=1;for(let{pl:e}of c)g=Math.max(g,e.box.x1-e.box.x0+e.box.y1-e.box.y0+2);let _=B,v=ne(H,e=>{let t=p(e,i,a);if(t)return t;let o=r.trimA;return n.useProgram(o.program),l(o,0,`uS`,_),l(o,1,`uTp`,L),f(o),h(),null},e=>{n.useProgram(r.move.program),l(r.move,0,`uT`,e),y(r.move),h()},Math.min(g,24),W(c.map(({pl:e})=>e.box)));if(typeof v==`string`)return v;let b=V(B);if(R=p(b,i,a),R)return R;n.useProgram(r.moved.program),l(r.moved,0,`uT`,v),h();let S=[...new Set(c.map(({pl:e})=>e.top))].filter(e=>e>=0&&e<o),O=K(b,S,C(S));if(typeof O==`string`)return O;T.fill(0);for(let{pl:e}of c)e.top>=0&&e.top<o&&(T[e.top]=1);if(n.bindTexture(n.TEXTURE_2D,E),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),R=p(D,i,a),R)return R;n.clearBufferiv(n.COLOR,0,new Int32Array([0,0,0,0]));{let t=r.reach;n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uS`,b),l(t,2,`uC`,O),l(t,3,`uRole`,E),n.uniform1i(t.loc(`uPW`),e.PW),y(t),n.drawArrays(n.POINTS,0,e.P)}let k=V(B,b);if(R=p(k,i,a),R)return R;{let e=r.island;n.useProgram(e.program),l(e,0,`uS`,b),l(e,1,`uC`,O),l(e,2,`uReach`,D),l(e,3,`uTp`,L),y(e),f(e),h()}let A=[...new Set(c.flatMap(({pl:e})=>jd(e)))].filter(e=>e>=0&&e<o),j=K(k,A,C(A));if(typeof j==`string`)return j;let M=ie(k,j,A);if(typeof M==`string`)return M;let N=new Map(A.map((e,t)=>[e,M[t]]));B=k;let P=!1;for(let{pl:e,pi:t}of c){let n=jd(e).filter(e=>e>=0&&e<o);if(n.some(e=>N.get(e)>w.get(e)))e.c.trim=`split`,s[8*t+5]=1,P=!0;else for(let e of n)w.set(e,N.get(e))}if(P){let e=m();if(e)return e}}let A=new Set(b.filter(e=>e.c.trim===`split`).map(e=>e.c.over)),j=!1;for(let{pl:e,pi:t}of x)e.c.trim===`applied`&&A.has(e.c.over)&&(e.c.trim=`split`,s[8*t+5]=1,j=!0);if(j){let e=m();if(e)return e}}let q=g();{let e=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,o?Int32Array.from(t.rep):new Int32Array(1));if(R=p(q,i,a),R)return R;n.useProgram(r.relabel.program),l(r.relabel,0,`uS`,B),l(r.relabel,1,`uRep`,e),h()}let ae=[g(),g()],oe=ae[0];if(R=p(oe,i,a),R)return R;n.clearBufferiv(n.COLOR,0,new Int32Array([-1,-1,-1,-1]));let J=c(n.RGBA32F,i,a,n.RGBA,n.FLOAT,null),se=c(n.RGBA32F,1,k,n.RGBA,n.FLOAT,null);if(S.length){let e=Ad(S,(e,t)=>e.c.repOver===t.c.repOver&&e.box.x0<=t.box.x1&&t.box.x0<=e.box.x1&&e.box.y0<=t.box.y1&&t.box.y0<=e.box.y1),t=new Int32Array(8*k);S.forEach((n,r)=>{t.set([n.box.x0,n.box.y0,n.box.x1,n.box.y1],8*r),t.set([I[r],n.c.repOver,n.c.repUnder,e[r]],8*r+4)});let o=v(2,k,t),u=Math.max(...e)+1;for(let t=0;t<u;t+=1){let s=1;S.forEach((n,r)=>{e[r]===t&&(s=Math.max(s,n.box.x1-n.box.x0+n.box.y1-n.box.y0+2))});let c=oe,u=ne(H,e=>{let s=p(e,i,a);if(s)return s;let u=r.claim;return n.useProgram(u.program),l(u,0,`uL`,q),l(u,1,`uH`,c),l(u,2,`uPoly`,ee),l(u,3,`uBand`,o),n.uniform1i(u.loc(`uPolyW`),E),n.uniform1i(u.loc(`uPolyN`),C),n.uniform1i(u.loc(`uNBand`),S.length),n.uniform1i(u.loc(`uWave`),t),h(),null},e=>{let t=r.ok;n.useProgram(t.program),l(t,0,`uT`,e),l(t,1,`uL`,q),l(t,2,`uBand`,o),y(t),h()},Math.min(s,24),W(S.filter((n,r)=>e[r]===t).map(e=>e.box)));if(typeof u==`string`)return u;let d=oe===ae[0]?ae[1]:ae[0];if(R=p(d,i,a),R)return R;n.useProgram(r.take.program),l(r.take,0,`uT`,u),l(r.take,1,`uH`,oe),h(),oe=d}let d=S[0].edges.left.length,f=Math.min(1024,s),m=Math.ceil(Math.max(1,S.length*d)/f);if(m>s)return`隠れた層の段の帯が多すぎる`;let g=new Float32Array(4*f*m);S.forEach((e,t)=>{if(e.edges.left.length!==d)throw Error(`帯の中心線の点の数が揃わない`);for(let n=0;n<d;n+=1){let r=t*d+n;g[4*r]=(e.edges.left[n][0]+e.edges.right[n][0])/2,g[4*r+1]=(e.edges.left[n][1]+e.edges.right[n][1])/2}});let _=c(n.RGBA32F,f,m,n.RGBA,n.FLOAT,g);if(R=p(J,i,a),R||(n.useProgram(r.u.program),l(r.u,0,`uH`,oe),l(r.u,1,`uCl`,_),n.uniform1i(r.u.loc(`uClW`),f),n.uniform1i(r.u.loc(`uClN`),d),h(),R=p(se,1,S.length),R))return R;n.useProgram(r.urange.program),l(r.urange,0,`uH`,oe),l(r.urange,1,`uU`,J),l(r.urange,2,`uBand`,o),h()}let ce=H[0];if(R=p(ce,i,a),R)return R;{let t=r.final;n.useProgram(t.program),l(t,0,`uS`,B),l(t,1,`uL`,q),l(t,2,`uH`,oe),l(t,3,`uProp`,e.propTex),l(t,4,`uU`,J),l(t,5,`uRange`,se),h()}return f(),{tex:ce,bands:S}}var Nd=4096;function Pd(e,t,n,r){let i=Math.max(n-e,r-t)+1,a=16;for(;a>1&&i*a>16384;)a/=2;return a}function Fd(e){return e.map(e=>Int32Array.from(e.r,e=>Math.round(e*e)))}var Id=(e,t)=>{let n=e.x.length;return Math.hypot(e.x[0]-t.x,e.y[0]-t.y)<=Math.hypot(e.x[n-1]-t.x,e.y[n-1]-t.y)?0:1};function Ld(e,t){let{mask:n,strokes:r,junctions:i,points:a}=e,o=n.width,s=n.height,c=Number.isFinite(t.strokeTBack)&&t.strokeTBack>0?t.strokeTBack:t.strokeTBack===1/0?1/0:0,l=t.strokeCornerMinSep,u=t.strokeOverlapBend,d=[],f=[],p={verts:new Int32Array,ends:[],k0:-1,k1:-1,jx:0,jy:0,nx:0,ny:0};return i.forEach((e,t)=>{if(e.kind!==`T`)return;let n={junction:t,kind:e.over.length>0?`T`:`corner`,fallback:null},i=d.length;if(d.push(n),n.kind===`T`){if(e.over.length>1){n.fallback=`over-many`;return}let t=e.over[0],l=r[t],d=a[t],m=[...new Set(e.ending)].filter(e=>e!==t&&e>=0&&e<r.length);if(!l||!d||m.length===0){n.fallback=`section`;return}let h=l.x.length,g=Nu(l),_=0,v=1/0;for(let t=0;t<h;t+=1){let n=(l.x[t]-e.x)**2+(l.y[t]-e.y)**2;n<v&&(v=n,_=t)}let y=e=>e>=d.lo&&e<d.hi;if(!y(_)){n.fallback=`section`;return}let b=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`swallow`;return}let s=Id(i,e)===0?o.lo:o.hi-1;b.push({x:i.x[s],y:i.y[s],tx:o.tx[s],ty:o.ty[s],w:i.r[s]})}let x=e=>b.some(t=>Math.abs(-(l.x[e]-t.x)*t.ty+(l.y[e]-t.y)*t.tx)<t.w),S=e=>{let t=_;for(;x(t);){if(!y(t+e))return-1;t+=e}let n=g[t],r=c*l.r[t];for(;Math.abs(g[t]-n)<r;){if(!y(t+e))return-1;t+=e}return t},C=S(-1),w=S(1);if(C<0||w<0||C>=w){n.fallback=`section`;return}let T=e=>({x:l.x[e],y:l.y[e],tx:d.tx[e],ty:d.ty[e],w:l.r[e]}),E=T(C),D=T(w);if(Ju(E.tx*D.tx+E.ty*D.ty)>=u){n.fallback=`bend`;return}let O=Uu(Hu({a:E,b:D}));for(let e of m){let t=r[e],i=!1;for(let e=0;e<t.x.length&&!i;e+=1)!Wu(O,t.x[e],t.y[e])&&Gu(O,t.x[e],t.y[e])>=1&&(i=!0);if(!i){n.fallback=`swallow`;return}}let k=Xu([O],1,o,s);if(k.x0>k.x1||k.y0>k.y1){n.fallback=`section`;return}let A=Pd(k.x0,k.y0,k.x1,k.y1),j=new Int32Array(2*O.length);O.forEach(([e,t],n)=>{j[2*n]=Math.round((e-k.x0)*A),j[2*n+1]=Math.round((t-k.y0)*A)}),f.push({...p,ci:i,kind:`T`,...k,q:A,verts:j,ends:m});return}let m=e.ending;if(m.length!==2){n.fallback=`ending-many`;return}let[h,g]=m;if(h===g||!r[h]||!r[g]){n.fallback=`sep`;return}let _=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`sep`;return}let s=Id(i,e),c=s===0?o.lo:o.hi-1,l=s===0?1:-1,u=l*o.tx[c],d=l*o.ty[c],f=Math.hypot(u,d);if(!(f>0)){n.fallback=`sep`;return}_.push([u/f,d/f])}if(!(Ju(_[0][0]*_[1][0]+_[0][1]*_[1][1])/2>=l)){n.fallback=`sep`;return}let v=_[0][0]+_[1][0],y=_[0][1]+_[1][1],b=Math.hypot(v,y);b>1e-9||(v=-_[0][1],y=_[0][0],b=1);let x=-y/b,S=v/b,C=_[0][0]*x+_[0][1]*S>=0?1:-1,w=0;for(let e of m)for(let t of r[e].r)t>w&&(w=t);let T=2*w,E={x0:Math.max(0,Math.floor(e.x-T)),y0:Math.max(0,Math.floor(e.y-T)),x1:Math.min(o-1,Math.ceil(e.x+T)),y1:Math.min(s-1,Math.ceil(e.y+T))};if(E.x0>E.x1||E.y0>E.y1){n.fallback=`sep`;return}let D=Pd(E.x0,E.y0,E.x1,E.y1);f.push({...p,ci:i,kind:`corner`,...E,q:D,k0:h,k1:g,jx:Math.round((e.x-E.x0)*D),jy:Math.round((e.y-E.y0)*D),nx:Math.round(x*C*Nd),ny:Math.round(S*C*Nd)})}),{cuts:d,raster:f}}function Rd(e,t,n){let r=[],i=[],a=new Map;for(let t of e.crosses){if(t.fallback!==null||!(t.repUnder>=0)||t.repOver===t.repUnder)continue;let e=`${t.repOver},${t.repUnder}`;a.has(e)||(a.set(e,r.length),r.push(t.repOver),i.push(t.repUnder))}let o=e.width*e.height,s=new Int32Array(o).fill(-1);if(r.length>0)for(let t=0;t<o;t+=1){let n=t<e.hidden.length?e.hidden[t]:-1;if(n<0)continue;let r=a.get(`${e.label[t]},${n}`);r!==void 0&&(s[t]=r)}return{strokeOf:Int32Array.from(n),over:Int32Array.from(r),under:Int32Array.from(i),width:e.width,height:e.height,scale:t,pair:s}}function zd(e){return Number.isFinite(e)&&e>=0?e:1}function Bd(e){let{center:t,start:n,count:r}=e,i=e.candidates,a=r>0?n[r]:0,o=2*e.radius,s=new Int32Array(a),c=new Int32Array(a).fill(-1),l=new Int32Array(a),u=new Int32Array(a),d=new Int32Array(a).fill(-1),f=[];for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1;for(let a=n[e];a<n[e+1];a+=1){if(s[a]=e,r<0)continue;let n=Math.floor(t[a*3]*i.scale),o=Math.floor(t[a*3+1]*i.scale);if(!(n>=0&&o>=0&&n<i.width&&o<i.height))continue;let p=i.pair[o*i.width+n];p>=0&&p<i.over.length&&i.under[p]===r&&i.over[p]!==r&&(c[a]=p,l[a]=n,u[a]=o,d[a]=i.over[p],f.push(a))}}let p=o*o,m=o>1?o:1,h=new Map;for(let e of f){let n=`${Math.floor(t[e*3]/m)},${Math.floor(t[e*3+1]/m)}`,r=h.get(n);r||h.set(n,r=[]),r.push(e)}let g=new Int32Array(a+1),_=[],v=Array.from({length:r},()=>[]),y=new Int32Array(r).fill(-1),b=new Set;for(let e=0;e<a;e+=1)d[e]>=0&&b.add(d[e]);let x=Number.isFinite(p)&&p>=0;for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1,a=n[e],o=n[e+1]-1;for(let n=a;n<=o;n+=1){if(g[n]=_.length,r<0||!x||!b.has(r)||n===a||n===o)continue;let i=t[n*3],c=t[n*3+1];if(!Number.isFinite(i)||!Number.isFinite(c))continue;let l=Math.floor(i/m),u=Math.floor(c/m);for(let n=u-1;n<=u+1;n+=1)for(let a=l-1;a<=l+1;a+=1){let o=h.get(`${a},${n}`);if(o)for(let n of o){if(d[n]!==r)continue;let a=s[n];if(a===e)continue;let o=i-t[n*3],l=c-t[n*3+1];o*o+l*l>p||(_.push(n),y[a]!==e&&(y[a]=e,v[e].push(a)))}}}}g[a]=_.length;let S=new Int32Array(r),C=Vd(r,v),w=0;for(let e=0;e<r;e+=1)C[e]&&(w+=1);let T=new Int32Array(r),E=Array.from({length:r},()=>[]);for(let e=0;e<r;e+=1)if(!C[e])for(let t of v[e])C[t]||(T[e]+=1,E[t].push(e));let D=[];for(let e=0;e<r;e+=1)!C[e]&&T[e]===0&&D.push(e);let O=0;for(let e=0;e<D.length;e+=1){let t=D[e];for(let e of E[t])S[t]+1>S[e]&&(S[e]=S[t]+1),--T[e],T[e]===0&&D.push(e);S[t]>O&&(O=S[t])}for(let e=0;e<r;e+=1)C[e]&&(S[e]=-1);let k=new Int32Array(a+1),A=[];for(let e=0;e<a;e+=1)if(k[e]=A.length,!C[s[e]])for(let t=g[e];t<g[e+1];t+=1){let e=_[t];C[s[e]]||A.push(e)}return k[a]=A.length,{P:a,q:zd(e.press),twoR:o,stitchOf:s,candPair:c,candPx:l,candPy:u,nbrStart:k,nbr:Int32Array.from(A),layer:S,undetermined:w,maxLayer:O}}function Vd(e,t){let n=new Int32Array(e).fill(-1),r=new Int32Array(e),i=new Uint8Array(e),a=new Uint8Array(e),o=[],s=0;for(let c=0;c<e;c+=1){if(n[c]>=0)continue;let e=[[c,0]];for(n[c]=r[c]=s++,o.push(c),i[c]=1;e.length>0;){let c=e[e.length-1],l=c[0];if(c[1]<t[l].length){let a=t[l][c[1]];c[1]+=1,n[a]<0?(n[a]=r[a]=s++,o.push(a),i[a]=1,e.push([a,0])):i[a]&&n[a]<r[l]&&(r[l]=n[a])}else{if(e.pop(),e.length>0){let t=e[e.length-1][0];r[l]<r[t]&&(r[t]=r[l])}if(r[l]===n[l]){let e=[],t;do t=o.pop(),i[t]=0,e.push(t);while(t!==l);if(e.length>1)for(let t of e)a[t]=1}}}}return a}function Hd(e,t){let n=Math.ceil(e*t)+1;return Number.isFinite(n)&&n>0?Math.min(n,4096):1}var Ud=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,Wd=`
uniform highp sampler2D uPts;
uniform highp sampler2D uInfo;
vec4 infoOf(int row) { return texelFetch(uInfo, ivec2(row, 0), 0); }
vec4 ptOf(int i, int row) { return texelFetch(uPts, ivec2(i, row), 0); }
`,Gd=`${Ud}${Wd}${`
uniform highp sampler2D uSk;
uniform int uSkW;
uniform highp isampler2D uCell;
uniform ivec2 uGrid;
uniform float uMaxD;
uniform int uR;
uniform int uUseTan;
uniform float uTanCos;
bool nearest(vec2 p, vec2 t, out vec2 best) {
  float bd = uMaxD * uMaxD;
  bool found = false;
  best = vec2(0.0);
  int cx = int(floor(p.x / ${8 .toFixed(1)}));
  int cy = int(floor(p.y / ${8 .toFixed(1)}));
  int y0 = max(0, cy - uR);
  int y1 = min(uGrid.y - 1, cy + uR);
  int x0 = max(0, cx - uR);
  int x1 = min(uGrid.x - 1, cx + uR);
  for (int gy = y0; gy <= y1; gy++) {
    for (int gx = x0; gx <= x1; gx++) {
      ivec2 c = texelFetch(uCell, ivec2(gx, gy), 0).xy;
      for (int k = c.x; k < c.x + c.y; k++) {
        vec4 s = texelFetch(uSk, ivec2(k % uSkW, k / uSkW), 0);
        float ex = s.x - p.x;
        float ey = s.y - p.y;
        float d = ex * ex + ey * ey;
        if (d >= bd) continue;
        if (uUseTan == 1 && abs(t.x * s.z + t.y * s.w) < uTanCos) continue;
        bd = d;
        best = s.xy;
        found = true;
      }
    }
  }
  return found;
}
`}
out vec4 o;
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  if (float(q.x) >= infoOf(q.y).x) {
    o = vec4(0.0);
    return;
  }
  vec4 P = ptOf(q.x, q.y);
  vec2 b;
  o = nearest(P.xy, P.zw, b) ? vec4(b, 1.0, 0.0) : vec4(0.0);
}`,Kd=`${Ud}${Wd}
uniform highp sampler2D uNear;
uniform int uChunk;
out vec4 o;
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  int g = q.x % 3;
  int ch = q.x / 3;
  vec4 info = infoOf(q.y);
  int n = int(info.x);
  vec2 c = info.yz;
  vec4 acc = vec4(0.0);
  int i1 = min(n, (ch + 1) * uChunk);
  for (int i = ch * uChunk; i < i1; i++) {
    vec4 m = texelFetch(uNear, ivec2(i, q.y), 0);
    if (m.z < 0.5) continue;
    vec2 a = ptOf(i, q.y).xy - c;
    vec2 b = m.xy - c;
    if (g == 0) acc += vec4(1.0, a.x, a.y, a.x * a.x);
    else if (g == 1) acc += vec4(a.x * a.y, a.y * a.y, b.x, b.y);
    else acc += vec4(a.x * b.x, a.y * b.x, a.x * b.y, a.y * b.y);
  }
  o = acc;
}`,qd=`${Ud}${Wd}
uniform highp sampler2D uG;
uniform ivec2 uSize;
uniform int uTW;
uniform int uBase;
uniform int uTotal;
uniform int uNC;
uniform int uSide;
uniform int uRad;
uniform int uStep;
uniform float uH;
uniform float uRmed;
out vec4 o;
float gAt(int x, int y) {
  if (x < 0 || y < 0 || x >= uSize.x || y >= uSize.y) return 0.0;
  return texelFetch(uG, ivec2(x, y), 0).r;
}
bool inM(vec2 p) {
  vec2 f = floor(p);
  return gAt(int(f.x), int(f.y)) > 0.0;
}
float rAt(vec2 p) {
  vec2 f = p - 0.5;
  vec2 b = floor(f);
  vec2 t = f - b;
  int x0 = int(b.x);
  int y0 = int(b.y);
  return (1.0 - t.y) * ((1.0 - t.x) * gAt(x0, y0) + t.x * gAt(x0 + 1, y0)) + t.y * ((1.0 - t.x) * gAt(x0, y0 + 1) + t.x * gAt(x0 + 1, y0 + 1));
}
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  int L = uBase + q.y * uTW + q.x;
  if (L >= uTotal) {
    o = vec4(0.0);
    return;
  }
  int row = L / uNC;
  int ci = L - row * uNC;
  vec2 d = vec2(0.0);
  if (ci > 0) {
    int m = ci - 1;
    d = vec2(float(-uRad + (m % uSide) * uStep), float(-uRad + (m / uSide) * uStep));
  }
  int n = int(infoOf(row).x);
  float v = 0.0;
  for (int i = 0; i < n; i += 2) {
    vec4 P = ptOf(i, row);
    vec2 x = P.xy + d;
    if (!inM(x)) continue;
    float c = rAt(x);
    float ridge = c - 0.5 * (rAt(x + uH * P.zw) + rAt(x - uH * P.zw));
    v += 1.0 + max(0.0, ridge) / uRmed;
  }
  o = vec4(v, 0.0, 0.0, 0.0);
}`,Jd=`${Ud}${Wd}
uniform highp sampler2D uNear;
out vec4 o;
vec2 dispAt(int j, int row) {
  vec4 m = texelFetch(uNear, ivec2(j, row), 0);
  return m.z > 0.5 ? m.xy - ptOf(j, row).xy : vec2(0.0);
}
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  vec4 info = infoOf(q.y);
  int n = int(info.x);
  if (q.x >= n) {
    o = vec4(0.0);
    return;
  }
  float sig = info.w;
  int RR = min(n, int(ceil(3.0 * sig)));
  int i = q.x;
  vec2 w2 = vec2(0.0);
  float ws = 0.0;
  for (int j = max(0, i - RR); j <= min(n - 1, i + RR); j++) {
    float dj = float(i - j);
    float w = exp(-(dj * dj) / (2.0 * sig * sig));
    w2 += w * dispAt(j, q.y);
    ws += w;
  }
  vec2 dd = ws > 0.0 ? w2 / ws : vec2(0.0);
  o = vec4(ptOf(i, q.y).xy + dd, length(dd), 0.0);
}`,Yd=`
uniform int uTW;
uniform int uBase;
uniform int uTotal;
int linearIndex() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  return uBase + q.y * uTW + q.x;
}
vec4 linAt(highp sampler2D t, int w, int k) { return texelFetch(t, ivec2(k % w, k / w), 0); }
`,Xd=`
uniform highp sampler2D uGP;
uniform int uGPW;
uniform highp isampler2D uGC;
uniform ivec2 uGN;
uniform float uGCell;
vec4 gPt(int k) { return texelFetch(uGP, ivec2(k % uGPW, k / uGPW), 0); }
ivec4 gRange(vec2 q, float r) {
  vec2 top = vec2(uGN - 1);
  vec2 lo = clamp(floor((q - r) / uGCell), vec2(0.0), top);
  vec2 hi = clamp(floor((q + r) / uGCell), vec2(0.0), top);
  return ivec4(lo, hi);
}
`,Zd=`${Ud}${Yd}${Xd}
uniform highp sampler2D uQ;
uniform int uQW;
uniform float uR0;
uniform float uR1;
uniform float uW1;
uniform float uStop;
out vec4 o;
void main() {
  int L = linearIndex();
  if (L >= uTotal) {
    o = vec4(0.0);
    return;
  }
  vec4 Q = linAt(uQ, uQW, L);
  bool m1 = Q.z > 0.5;
  ivec4 g = gRange(Q.xy, m1 ? uR1 : uR0);
  float best = 3.0e38;
  // uStop(= −誤りの帯)より小さくなれば被うと決まるので、そこで止める。
  for (int gy = g.y; gy <= g.w && best >= uStop; gy++) {
    for (int gx = g.x; gx <= g.z && best >= uStop; gx++) {
      ivec2 c = texelFetch(uGC, ivec2(gx, gy), 0).xy;
      for (int k = c.x; k < c.x + c.y; k++) {
        vec4 p = gPt(k);
        vec2 e = p.xy - Q.xy;
        best = min(best, e.x * e.x + e.y * e.y - (m1 ? uW1 : p.z));
        if (best < uStop) break;
      }
    }
  }
  o = vec4(best, 0.0, 0.0, 0.0);
}`,Qd=`${Ud}${Yd}${Xd}
uniform highp sampler2D uQ;
uniform int uQW;
uniform float uR;
uniform highp sampler2D uJ;
uniform int uJW;
uniform int uJN;
out vec4 o;
void main() {
  int L = linearIndex();
  if (L >= uTotal) {
    o = vec4(0.0);
    return;
  }
  vec4 Q = linAt(uQ, uQW, L);
  ivec4 g = gRange(Q.xy, uR);
  float best = 3.0e38;
  for (int gy = g.y; gy <= g.w; gy++) {
    for (int gx = g.x; gx <= g.z; gx++) {
      ivec2 c = texelFetch(uGC, ivec2(gx, gy), 0).xy;
      for (int k = c.x; k < c.x + c.y; k++) {
        vec4 p = gPt(k);
        if (p.z == Q.z) continue;
        vec2 e = p.xy - Q.xy;
        best = min(best, e.x * e.x + e.y * e.y);
      }
    }
  }
  float bj = 3.0e38;
  for (int k = 0; k < uJN; k++) {
    vec2 e = linAt(uJ, uJW, k).xy - Q.xy;
    bj = min(bj, e.x * e.x + e.y * e.y);
  }
  o = vec4(best, bj, 0.0, 0.0);
}`,$d=[Gd,Kd,qd,Jd,`${Ud}${Yd}
uniform highp sampler2D uPl;
uniform highp sampler2D uPI;
uniform highp isampler2D uPr;
uniform int uPrW;
uniform int uPrN;
uniform float uGapLo;
uniform float uEps;
uniform float uM;
out vec4 o;
ivec4 prAt(int k) { return texelFetch(uPr, ivec2(k % uPrW, k / uPrW), 0); }
float l1(vec2 v) { return abs(v.x) + abs(v.y); }
float cr(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }
float tol(vec2 u, vec2 v) { return 4.0 * (uEps * (l1(u) + l1(v)) + 9.6e-7 * l1(u) * l1(v)) + 1e-30; }
bool sameSide(vec2 base, vec2 u, vec2 v) {
  float o1 = cr(base, u);
  float o2 = cr(base, v);
  float t1 = tol(base, u);
  float t2 = tol(base, v);
  return (o1 > t1 && o2 > t2) || (o1 < -t1 && o2 < -t2);
}
void main() {
  int L = linearIndex();
  if (L >= uTotal) {
    o = vec4(0.0, -1.0, -1.0, 0.0);
    return;
  }
  int lo = 0;
  int hi = uPrN - 1;
  while (lo < hi) {
    int mid = (lo + hi + 1) / 2;
    if (prAt(mid).z <= L) lo = mid;
    else hi = mid - 1;
  }
  ivec4 pr = prAt(lo);
  int pi = pr.x;
  int qi = pr.y;
  int i = L - pr.z;
  bool self = pi == qi;
  vec4 A = texelFetch(uPl, ivec2(i, pi), 0);
  vec4 B = texelFetch(uPl, ivec2(i + 1, pi), 0);
  vec4 qb = texelFetch(uPI, ivec2(qi, 0), 0);
  int nQ = int(texelFetch(uPI, ivec2(qi, 1), 0).x);
  vec2 amin = min(A.xy, B.xy) - uM;
  vec2 amax = max(A.xy, B.xy) + uM;
  if (amax.x < qb.x || amax.y < qb.y || amin.x > qb.z || amin.y > qb.w) {
    o = vec4(0.0, -1.0, -1.0, 0.0);
    return;
  }
  vec2 ab = B.xy - A.xy;
  float cnt = 0.0;
  int j0 = -1;
  int j1 = -1;
  int jb = self ? i + 2 : 0;
  vec4 C = texelFetch(uPl, ivec2(min(jb, max(nQ - 1, 0)), qi), 0);
  for (int j = jb; j + 1 < nQ; j++) {
    vec4 D = texelFetch(uPl, ivec2(j + 1, qi), 0);
    vec4 Cj = C;
    C = D;
    if (self && abs(Cj.z - A.z) < uGapLo) continue;
    vec2 cmin = min(Cj.xy, D.xy);
    vec2 cmax = max(Cj.xy, D.xy);
    if (cmax.x < amin.x || cmax.y < amin.y || cmin.x > amax.x || cmin.y > amax.y) continue;
    if (sameSide(ab, Cj.xy - A.xy, D.xy - A.xy)) continue;
    vec2 cd = D.xy - Cj.xy;
    if (sameSide(cd, A.xy - Cj.xy, B.xy - Cj.xy)) continue;
    cnt += 1.0;
    if (j0 < 0) j0 = j;
    j1 = j;
  }
  o = vec4(cnt, float(j0), float(j1), 0.0);
}`,Zd,Qd];function ef(e,t){let n=$d.map(e=>t(e)),r=e.createFramebuffer();if(n.some(e=>e===null)||!r){for(let t of n)t&&e.deleteProgram(t.program);return r&&e.deleteFramebuffer(r),null}let[i,a,o,s,c,l,u]=n;return{near:i,sum:a,search:o,smooth:s,seg:c,cover:l,dup:u,framebuffer:r}}var tf=64,nf=1024,rf=1024,af=1<<28,of=-1e6,sf=e=>Number.isFinite(e)?e:of,cf=15,lf=1024,uf=2**-24,df=(e,t,n)=>{let r=Math.max(0,e-1),i=Math.max(0,t-1);return n?r>=2?(r-2)*(r-1)/2:0:r*i};function ff(e,t,n){let r={quality:{queries:0,cpu:0},dup:{queries:0,cpu:0},intersect:{segPairs:0,cpu:0}},i=e.getParameter(e.MAX_TEXTURE_SIZE),a=[],o=0,s=0,c=null,l=null,u=null,d=1,f=1,p=1,m=new Float32Array,h=(t,n,r,a,o,s,c)=>{if(n<=0||r<=0||n>i||r>i)throw Error(`当てはめの texture が MAX_TEXTURE_SIZE(${i})を越える(${n}×${r})`);let l=e.createTexture();if(!l)throw Error(`当てはめの texture が作れない`);return c.push(l),e.activeTexture(e.TEXTURE0+cf),e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,a,o,s),l},g=(t,n,r,i)=>h(e.RGBA32F,t,n,e.RGBA,e.FLOAT,r,i),_=()=>{if(e.isContextLost())throw Error(`当てはめの WebGL の context を失った`)},v=(n,r,i)=>{e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let a=e.checkFramebufferStatus(e.FRAMEBUFFER);if(a!==e.FRAMEBUFFER_COMPLETE)throw Error(`当てはめの framebuffer が COMPLETE でない(0x${a.toString(16)})`);e.viewport(0,0,r,i)},y=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},b=()=>{e.bindVertexArray(n),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.drawArrays(e.TRIANGLES,0,3)},x=(t,n)=>{let r=new Float32Array(t*n*4);e.readPixels(0,0,t,n,e.RGBA,e.FLOAT,r),_();let i=e.getError();if(i!==e.NO_ERROR)throw Error(`当てはめの WebGL の誤り(0x${i.toString(16)})`);return r},S=(e,t,n,r)=>{let i=1;for(let t of e)i=Math.max(i,t.length);let a=Math.max(1,e.length),o=new Float32Array(4*i*a);e.forEach((e,n)=>{let r=t?t[n]:null;for(let t=0;t<e.length;t+=1){let a=4*(n*i+t);o[a]=sf(e[t][0]),o[a+1]=sf(e[t][1]),r&&(o[a+2]=Number.isFinite(r[t][0])?r[t][0]:0,o[a+3]=Number.isFinite(r[t][1])?r[t][1]:0)}});let s=new Float32Array(4*a);return e.forEach((e,t)=>s.set(n(t),4*t)),{pts:g(i,a,o,r),inf:g(a,1,s,r),pw:i}},C=(t,n,r,i)=>{let a=Math.min(n,o+s);y(t,2,`uSk`,l),y(t,3,`uCell`,u),e.uniform1i(t.loc(`uSkW`),d),e.uniform2i(t.loc(`uGrid`),f,p),e.uniform1f(t.loc(`uMaxD`),a),e.uniform1i(t.loc(`uR`),Math.ceil(a/8)),e.uniform1i(t.loc(`uUseTan`),+!!r),e.uniform1f(t.loc(`uTanCos`),r?i:0)},w=(n,r,i,a,o,s,c,l)=>{let u=g(i,a,null,l);return v(u,i,a),e.useProgram(t.near.program),y(t.near,0,`uPts`,n),y(t.near,1,`uInfo`,r),C(t.near,o,s,c),b(),u},T=(t,n,r,i)=>{let a=new Float32Array(4*n);if(n<=0)return a;let o=Math.min(rf,Math.ceil(n/nf)),s=g(nf,o,null,r);v(s,nf,o),e.useProgram(t.program),i(),e.uniform1i(t.loc(`uTW`),nf),e.uniform1i(t.loc(`uTotal`),n);let c=nf*o;for(let r=0;r<n;r+=c){e.uniform1i(t.loc(`uBase`),r),b();let i=x(nf,o),s=Math.min(c,n-r);a.set(i.subarray(0,4*s),4*r)}return a},E=(e,t,n)=>{let r=Math.max(1,Math.min(lf,t)),i=Math.max(1,Math.ceil(t/r)),a=new Float32Array(4*r*i);return a.set(e.subarray(0,4*t)),g(r,i,a,n)},D=e=>Math.max(1,Math.min(lf,e)),O=(t,n,r,a,o,s,c)=>{let l=0,u=0;for(let e=0;e<r;e+=1)l=Math.max(l,n[4*e]),u=Math.max(u,n[4*e+1]);let d=Math.max(1,a),f=Math.min(i,2048);for(;Math.floor(l/d)+1>f||Math.floor(u/d)+1>f;)d*=2;let p=Math.floor(l/d)+1,m=Math.floor(u/d)+1,g=new Int32Array(r),_=new Int32Array(p*m);for(let e=0;e<r;e+=1){let t=Math.min(p-1,Math.max(0,Math.floor(n[4*e]/d))),r=Math.min(m-1,Math.max(0,Math.floor(n[4*e+1]/d)));g[e]=r*p+t,_[g[e]]+=1}let v=new Int32Array(2*p*m),b=0;for(let e=0;e<_.length;e+=1)v[2*e]=b,v[2*e+1]=_[e],b+=_[e];let x=new Int32Array(p*m),S=new Float32Array(4*Math.max(1,r));for(let e=0;e<r;e+=1){let t=g[e];S.set(n.subarray(4*e,4*e+4),4*(v[2*t]+x[t])),x[t]+=1}y(t,o,`uGP`,E(S,Math.max(1,r),c)),y(t,s,`uGC`,h(e.RG32I,p,m,e.RG_INTEGER,e.INT,v,c)),e.uniform1i(t.loc(`uGPW`),D(Math.max(1,r))),e.uniform2i(t.loc(`uGN`),p,m),e.uniform1f(t.loc(`uGCell`),d)},k=t=>{let n=[];try{return t(n)}finally{if(!e.isContextLost())for(let t of n)e.deleteTexture(t)}};return{kernels:{begin(t,n,r,i){_(),o=t,s=n,e.pixelStorei(e.UNPACK_ALIGNMENT,1),m=i.slice(),c=h(e.R32F,o,s,e.RED,e.FLOAT,r,a),f=Math.ceil(o/8)+1,p=Math.ceil(s/8)+1;let v=i.length>>2,y=e=>{let t=Math.floor(i[4*e]/8),n=Math.floor(i[4*e+1]/8);return t>=0&&n>=0&&t<f&&n<p?n*f+t:-1},b=new Int32Array(f*p),x=new Int32Array(v);for(let e=0;e<v;e+=1)x[e]=y(e),x[e]>=0&&(b[x[e]]+=1);let S=new Int32Array(2*f*p),C=0;for(let e=0;e<b.length;e+=1)S[2*e]=C,S[2*e+1]=b[e],C+=b[e];d=Math.max(1,Math.min(1024,C));let w=Math.max(1,Math.ceil(C/d)),T=new Float32Array(4*d*w),E=new Int32Array(f*p);for(let e=0;e<v;e+=1){let t=x[e];if(t<0)continue;let n=S[2*t]+E[t];E[t]+=1,T.set(i.subarray(4*e,4*e+4),4*n)}l=g(d,w,T,a),u=h(e.RG32I,f,p,e.RG_INTEGER,e.INT,S,a)},icpSums(n,r,i,a,o){let s=new Float64Array(12*n.length);return!n.length||!(i>0)?s:k(c=>{let l=r!==null&&!Number.isNaN(a),{pts:u,inf:d,pw:f}=S(n,r,e=>[n[e].length,o[e][0],o[e][1],0],c),p=w(u,d,f,n.length,i,l,a,c),m=Math.ceil(f/tf),h=3*m,_=g(h,n.length,null,c);v(_,h,n.length),e.useProgram(t.sum.program),y(t.sum,0,`uPts`,u),y(t.sum,1,`uInfo`,d),y(t.sum,2,`uNear`,p),e.uniform1i(t.sum.loc(`uChunk`),tf),b();let C=x(h,n.length);for(let e=0;e<n.length;e+=1)for(let t=0;t<m;t+=1)for(let n=0;n<3;n+=1){let r=4*(e*h+t*3+n);for(let t=0;t<4;t+=1)s[12*e+4*n+t]+=C[r+t]}return s})},search(n,r,i,a,l,u){let d=Math.floor(2*i/a)+1,f=1+d*d,p=n.length*f,m=new Float64Array(p);if(!n.length)return m;if(!(p<=af))throw Error(`探索の候補が多すぎる(${n.length} 画 × ${f})`);return k(h=>{let{pts:_,inf:C}=S(n,r,e=>[n[e].length,0,0,0],h),w=Math.min(rf,Math.ceil(p/nf)),T=g(nf,w,null,h);v(T,nf,w),e.useProgram(t.search.program),y(t.search,0,`uPts`,_),y(t.search,1,`uInfo`,C),y(t.search,2,`uG`,c),e.uniform2i(t.search.loc(`uSize`),o,s),e.uniform1i(t.search.loc(`uTW`),nf),e.uniform1i(t.search.loc(`uTotal`),p),e.uniform1i(t.search.loc(`uNC`),f),e.uniform1i(t.search.loc(`uSide`),d),e.uniform1i(t.search.loc(`uRad`),i),e.uniform1i(t.search.loc(`uStep`),a),e.uniform1f(t.search.loc(`uH`),l),e.uniform1f(t.search.loc(`uRmed`),u);let E=nf*w;for(let n=0;n<p;n+=E){e.uniform1i(t.search.loc(`uBase`),n),b();let r=x(nf,w),i=Math.min(E,p-n);for(let e=0;e<i;e+=1)m[n+e]=r[4*e]}return m})},snap(n,r,i,a,o){return!n.length||!(i>0)?{rows:n.map(e=>e.map(e=>[e[0],e[1]])),moved:0}:k(s=>{let c=!Number.isNaN(a),{pts:l,inf:u,pw:d}=S(n,r,e=>[n[e].length,0,0,o[e]],s),f=w(l,u,d,n.length,i,c,a,s),p=g(d,n.length,null,s);v(p,d,n.length),e.useProgram(t.smooth.program),y(t.smooth,0,`uPts`,l),y(t.smooth,1,`uInfo`,u),y(t.smooth,2,`uNear`,f),b();let m=x(d,n.length),h=0;return{rows:n.map((e,t)=>e.map((e,n)=>{let r=4*(t*d+n);return m[r+2]>h&&(h=m[r+2]),[m[r],m[r+1]]})),moved:h}})},quality(n,i,a,s,c){return _(),k(l=>{let u=[],d=6*a,f=n.length,p=null,h=1;if(f&&d>0){let e=S(n,null,e=>[n[e].length,0,0,0],l);h=e.pw,w(e.pts,e.inf,e.pw,f,d,!1,0,l),p=x(e.pw,f)}n.forEach((e,t)=>{e.forEach((e,n)=>{let r=4*(t*h+n);u.push(p&&p[r+2]>.5?Math.hypot(p[r]-e[0],p[r+1]-e[1])/a:6)})});let g=[],_=[],v=[];n.forEach((e,t)=>{e.forEach((e,n)=>{Number.isFinite(e[0])&&Number.isFinite(e[1])&&(g.push(e[0]),_.push(e[1]),v.push(i[t][n]*cc+1))})});let b=g.length,[C,k,A,j]=c,M=(e,t)=>e>=C&&e<=A+1&&t>=k&&t<=j+1,N=[],P=[],F=0;for(let e=k;e<=j;e+=1)for(let t=C;t<=A;t+=1)s[e*o+t]&&(F+=1,N.push(t+.5),P.push(e+.5));let I=N.length,ee=0;for(let e=0;e<m.length>>2;e+=1){let t=m[4*e],n=m[4*e+1];M(t,n)&&(ee+=1,N.push(t),P.push(n))}let L=N.length;r.quality.queries+=L;let R=0,z=0;if(b===0)z=ee;else if(L>0){let n=1/0,i=1/0,o=1;for(let e=0;e<b;e+=1)n=Math.min(n,g[e]),i=Math.min(i,_[e]),v[e]>o&&(o=v[e]);let s=1,c=new Float32Array(4*b);for(let e=0;e<b;e+=1)c[4*e]=g[e]-n,c[4*e+1]=_[e]-i,c[4*e+2]=Number.isFinite(v[e])?v[e]*v[e]:-1,s=Math.max(s,c[4*e],c[4*e+1]);let u=new Float32Array(4*L);for(let e=0;e<L;e+=1)u[4*e]=N[e]-n,u[4*e+1]=P[e]-i,u[4*e+2]=e<I?0:1,s=Math.max(s,Math.abs(u[4*e]),Math.abs(u[4*e+1]));let d=Math.max(o,a),f=8*(4*s*uf*(d+1)+4*uf*(d*d+1))+1e-9,p=T(t.cover,L,l,()=>{O(t.cover,c,b,Math.max(8,o/2),1,2,l),y(t.cover,0,`uQ`,E(u,L,l)),e.uniform1i(t.cover.loc(`uQW`),D(L)),e.uniform1f(t.cover.loc(`uR0`),o+1),e.uniform1f(t.cover.loc(`uR1`),a+1),e.uniform1f(t.cover.loc(`uW1`),a*a),e.uniform1f(t.cover.loc(`uStop`),-f)}),m=(e,t,n)=>{for(let r=0;r<b;r+=1){let i=n?a:v[r];if((g[r]-e)**2+(_[r]-t)**2<=i*i)return!0}return!1};for(let e=0;e<L;e+=1){let t=p[4*e],n=e>=I,i;t<-f?i=!0:t>f?i=!1:(r.quality.cpu+=1,i=m(N[e],P[e],n)),n?i||(z+=1):i&&(R+=1)}}return hc(u,R,F,z,ee)})},intersect(n,a,o,s){let c=o.map(()=>[]);if(!o.length)return c;_();for(let[e,t]of o)r.intersect.segPairs+=df(n[e].length,n[t].length,e===t);let l=n.map((e,t)=>{let n=a[t];if(e.length>i||!n||n.length<e.length)return!1;for(let t=0;t<e.length;t+=1)if(!Number.isFinite(e[t][0])||!Number.isFinite(e[t][1])||!Number.isFinite(n[t]))return!1;return!0}),u=!(s<1/0),d=[];if(o.forEach(([e,t],i)=>{let o=e===t;o&&u||(!l[e]||!l[t]?(r.intersect.cpu+=df(n[e].length,n[t].length,o),c[i]=Nc(n[e],a[e],n[t],a[t],o,s)):n[e].length>=2&&n[t].length>=2&&d.push(i))}),!d.length)return c;if(n.length>i)throw Error(`交わりの折れ線が多すぎる(${n.length})`);return k(i=>{let u=1/0,f=1/0,p=2,m=0;n.forEach((e,t)=>{if(l[t]){p=Math.max(p,e.length);for(let n=0;n<e.length;n+=1)u=Math.min(u,e[n][0]),f=Math.min(f,e[n][1]),m=Math.max(m,Math.abs(a[t][n]))}}),Number.isFinite(u)||(u=0),Number.isFinite(f)||(f=0);let _=n.length,v=new Float32Array(4*p*_),b=new Float32Array(4*_*2),x=1;n.forEach((e,t)=>{if(!l[t])return;let n=1/0,r=1/0,i=-1/0,o=-1/0;for(let s=0;s<e.length;s+=1){let c=4*(t*p+s);v[c]=e[s][0]-u,v[c+1]=e[s][1]-f,v[c+2]=a[t][s],n=Math.min(n,v[c]),r=Math.min(r,v[c+1]),i=Math.max(i,v[c]),o=Math.max(o,v[c+1])}x=Math.max(x,i,o),b.set([n,r,i,o],4*t),b[4*(_+t)]=e.length});let S=16*x*uf+1e-6;for(let e=0;e<_;e+=1)b[4*e]-=S,b[4*e+1]-=S,b[4*e+2]+=S,b[4*e+3]+=S;let C=d.length,w=D(C),E=Math.max(1,Math.ceil(C/w)),O=new Int32Array(4*w*E),k=[],A=0;if(d.forEach((e,t)=>{let[r,i]=o[e];O[4*t]=r,O[4*t+1]=i,O[4*t+2]=A,k.push(A),A+=n[r].length-1}),!(A<2**31))throw Error(`交わりの線分が多すぎる(${A})`);let j=s===-1/0?-1e30:s-((m+Math.abs(s))*2**-18+1e-6),M=T(t.seg,A,i,()=>{y(t.seg,0,`uPl`,g(p,_,v,i)),y(t.seg,1,`uPI`,g(_,2,b,i)),y(t.seg,2,`uPr`,h(e.RGBA32I,w,E,e.RGBA_INTEGER,e.INT,O,i)),e.uniform1i(t.seg.loc(`uPrW`),w),e.uniform1i(t.seg.loc(`uPrN`),C),e.uniform1f(t.seg.loc(`uGapLo`),j),e.uniform1f(t.seg.loc(`uEps`),4*x*uf+1e-12),e.uniform1f(t.seg.loc(`uM`),S)});return d.forEach((e,t)=>{let[i,l]=o[e],u=i===l,d=n[i],f=n[l],p=[];for(let e=0;e+1<d.length;e+=1){let n=k[t]+e;if(!(M[4*n]>0))continue;let o=Math.max(u?e+2:0,M[4*n+1]),c=Math.min(f.length-2,M[4*n+2]);for(let t=o;t<=c;t+=1){r.intersect.cpu+=1;let n=Pc(d,a[i],f,a[l],e,t,u,s);n&&p.push(n)}}c[e]=p}),c})},dup(n,i,a,o){_();let s=[],c=[],l=[];n.forEach((e,t)=>{for(let n of e)Number.isFinite(n[0])&&Number.isFinite(n[1])&&(s.push(n[0]),c.push(n[1]),l.push(i[t]))});let u=s.length;return r.dup.queries+=u,u?k(d=>{let f=1/0,p=1/0;for(let e=0;e<u;e+=1)f=Math.min(f,s[e]),p=Math.min(p,c[e]);let m=1,h=new Float32Array(4*u);for(let e=0;e<u;e+=1)h[4*e]=s[e]-f,h[4*e+1]=c[e]-p,h[4*e+2]=l[e],m=Math.max(m,h[4*e],h[4*e+1]);let g=a.filter(e=>Number.isFinite(e[0])&&Number.isFinite(e[1])),_=new Float32Array(4*Math.max(1,g.length));g.forEach((e,t)=>{_[4*t]=e[0]-f,_[4*t+1]=e[1]-p,m=Math.max(m,Math.abs(_[4*t]),Math.abs(_[4*t+1]))});let v=.5*o,b=v**2,x=2*o,S=x*x,C=8*(4*m*uf*(x+1)+4*uf*(S+1))+1e-9,w=T(t.dup,u,d,()=>{O(t.dup,h,u,8,1,2,d),y(t.dup,0,`uQ`,E(h,u,d)),y(t.dup,3,`uJ`,E(_,Math.max(1,g.length),d)),e.uniform1i(t.dup.loc(`uQW`),D(u)),e.uniform1f(t.dup.loc(`uR`),Number.isFinite(v)?Math.max(0,v)+1:0),e.uniform1i(t.dup.loc(`uJW`),D(Math.max(1,g.length))),e.uniform1i(t.dup.loc(`uJN`),g.length)}),k=(e,t)=>a.some(n=>Math.hypot(n[0]-e,n[1]-t)<2*o),A=(e,t,r)=>{for(let a=0;a<n.length;a+=1)if(i[a]!==r){for(let r of n[a])if((r[0]-e)**2+(r[1]-t)**2<b)return!0}return!1},j=0;for(let e=0;e<u;e+=1){let t=w[4*e+1],n=!1,i;t<S-C?i=!0:t>S+C?i=!1:(n=!0,i=k(s[e],c[e]));let a=!1;if(!i){let t=w[4*e];t<b-C?a=!0:t>b+C?a=!1:(n=!0,a=A(s[e],c[e],l[e]))}n&&(r.dup.cpu+=1),a&&(j+=1)}return j}):0}},dispose:()=>{if(!e.isContextLost()){e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindVertexArray(null);for(let t of a)e.deleteTexture(t)}a.length=0},work:()=>({quality:{...r.quality},dup:{...r.dup},intersect:{...r.intersect}})}}function pf(e,t,n,r,i){let a=new Uint8Array(n.length),o=[];if(!(r>0))return{runs:o,remove:a};let s=e.width,c=e.height,l=e.scale,u=r*l,d=(t,n)=>t>=0&&n>=0&&t<s&&n<c&&e.data[n*s+t]===1,f=gf(s,c),p=(e,t,n)=>{let r=i[t*s+e];return r>=0?r:Number.isFinite(n)?2*n-1:1/0},m=(e,t,n,r)=>{let i=Math.floor(r),a=r*r;for(let r=-i;r<=i;r+=1){let o=n+r;if(!(o<0||o>=c))for(let n=-i;n<=i;n+=1){let i=t+n;i<0||i>=s||n*n+r*r>a||(e[o*s+i]=1)}}},h=new Uint8Array(s*c),g=(e,t)=>d(Math.floor(e*l),Math.floor(t*l)),_=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)*l,a=Math.max(1,Math.ceil(i/.25));for(let i=1;i<a;i+=1){let o=i/a;if(!g(e+(n-e)*o,t+(r-t)*o))return!1}return!0};if(t.forEach((e,t)=>{let n=e.x.length,r=t=>((e.x[t]|0)+.5)/l,i=t=>((e.y[t]|0)+.5)/l,a=new Uint8Array(n);for(let t=0;t<n;t+=1){let n=e.x[t]|0,r=e.y[t]|0;a[t]=d(n,r)&&p(n,r,e.r[t])<u?1:0}let s=(e,t)=>{let n=r(e),a=i(e),o=r(t),s=i(t),c=o-n,u=s-a,d=Math.hypot(c,u);if(!(d>0))return!1;let f=.5/l;for(let o=e+1;o<t;o+=1)if(Math.abs((r(o)-n)*u-(i(o)-a)*c)/d>f)return!1;return _(n,a,o,s)},c=t=>{if(n<2)return null;let r=t===0?0:n-1,i=t===0?Math.min(n-1,3):Math.max(0,n-1-3),a=(e.x[r]|0)+.5,o=(e.y[r]|0)+.5,s=a-((e.x[i]|0)+.5),c=o-((e.y[i]|0)+.5),m=Math.hypot(s,c);if(!(m>0)||!d(e.x[r]|0,e.y[r]|0))return null;let h=s/m,g=c/m,_=0;for(;_<f;){let e=(_+1)*hf,t=Math.floor(a+h*e),n=Math.floor(o+g*e);if(!d(t,n))break;if(!(p(t,n,NaN)<u))return null;_+=1}let v=_*hf;if(v<.5)return null;let y={x:a/l,y:o/l},b={x:(a+h*v)/l,y:(o+g*v)/l};return t===0?{a:b,b:y}:{a:y,b}},g=[c(0),c(1)],v=[!1,!1],y=0;for(;y<n;){if(!a[y]){y+=1;continue}let c=y;for(;c+1<n&&a[c+1];)c+=1;for(let t=y;t<=c;t+=1){let n=e.r[t];m(h,e.x[t]|0,e.y[t]|0,(Number.isFinite(n)?n:0)+1)}let l=[];y===0&&g[0]&&(l.push(g[0]),v[0]=!0);let u=y;for(;u<c;){let e=u+1;for(;e+1<=c&&s(u,e+1);)e+=1;(r(u)!==r(e)||i(u)!==i(e))&&l.push({a:{x:r(u),y:i(u)},b:{x:r(e),y:i(e)}}),u=e}c===n-1&&g[1]&&(l.push(g[1]),v[1]=!0),l.length>0&&o.push({stroke:t,stitches:l}),y=c+1}for(let e of[0,1]){let n=g[e];n&&!v[e]&&o.push({stroke:t,stitches:[n]})}}),o.length>0)for(let e=0;e<n.length;e+=1){let{a:t,b:i}=n[e];if(!(Math.hypot(i.x-t.x,i.y-t.y)<r))continue;let o=Math.floor((t.x+i.x)/2*l),u=Math.floor((t.y+i.y)/2*l);o<0||u<0||o>=s||u>=c||h[u*s+o]&&(a[e]=1)}return{runs:o,remove:a}}function mf(e,t){if(t.runs.length===0&&!t.remove.some(e=>e===1))return e;let n=e.stitches.length,r=new Int32Array(n).fill(-1),i=[],a=[];for(let o=0;o<n;o+=1)t.remove[o]||(r[o]=i.length,i.push(e.stitches[o]),e.strokeOf&&a.push(e.strokeOf[o]));let o=[],s=[0];for(let t=0;t+1<e.starts.length;t+=1){for(let n=e.starts[t];n<e.starts[t+1];n+=1){let t=r[e.order[n]];t>=0&&o.push(t)}o.length>s[s.length-1]&&s.push(o.length)}for(let n of t.runs){for(let t of n.stitches)o.push(i.length),i.push({a:{...t.a},b:{...t.b}}),e.strokeOf&&a.push(n.stroke);s.push(o.length)}return{stitches:i,order:Int32Array.from(o),starts:Int32Array.from(s),...e.strokeOf?{strokeOf:Int32Array.from(a)}:{}}}var hf=.25,gf=(e,t)=>Math.ceil((e+t)/hf)+1,_f=256/hf;function vf(e,t){let n=e.width*e.height,r=new Int32Array(2*n);for(let i=0;i<n;i+=1){if(e.data[i]===0)continue;let n=Number.isFinite(t[2*i])?t[2*i]:0,a=Number.isFinite(t[2*i+1])?t[2*i+1]:0,o=Math.hypot(n,a);o>0&&Number.isFinite(o)&&(r[2*i]=Math.round(n/o*256),r[2*i+1]=Math.round(a/o*256))}return r}function yf(e,t){let n=e.width,r=e.height,i=vf(e,t),a=new Float32Array(n*r).fill(-1),o=gf(n,r),s=e=>e<0?-1:Math.floor(e/_f),c=(t,i)=>t>=0&&i>=0&&t<n&&i<r&&e.data[i*n+t]!==0;for(let t=0;t<r;t+=1)for(let r=0;r<n;r+=1){let l=t*n+r,u=i[2*l],d=i[2*l+1];if(e.data[l]===0||u===0&&d===0)continue;let f=_f*r+_f/2,p=_f*t+_f/2,m=0;for(let e of[1,-1]){let t=0;for(;t<o&&c(s(f+e*u*(t+1)),s(p+e*d*(t+1)));)t+=1;m+=t*hf+hf/2}a[l]=m}return a}var bf=16384,xf=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Sf=[`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uMask;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = texelFetch(uMask, p, 0).r > 0.5 ? ivec2(-1) : p;
}`,`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uSeed;
uniform int uStep;
uniform ivec2 uSize;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 best = ivec2(-1);
  int bestD = 0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      ivec2 q = p + ivec2(i, j) * uStep;
      if (q.x < 0 || q.y < 0 || q.x >= uSize.x || q.y >= uSize.y) continue;
      ivec2 s = texelFetch(uSeed, q, 0).xy;
      if (s.x < 0) continue;
      ivec2 d = s - p;
      int dd = d.x * d.x + d.y * d.y;
      ivec2 bd = best - p;
      if (best.x < 0 || dd < bestD || (dd == bestD && (d.y < bd.y || (d.y == bd.y && d.x < bd.x)))) {
        best = s;
        bestD = dd;
      }
    }
  }
  o = best;
}`,`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform highp sampler2D uMask;
uniform isampler2D uSeed;
uniform ivec2 uSize;
out vec4 o;
bool closer(ivec2 e, int ee, ivec2 d, int dd) {
  return ee < dd || (ee == dd && (e.y < d.y || (e.y == d.y && e.x < d.x)));
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(uMask, p, 0).r <= 0.5) {
    o = vec4(0.0);
    return;
  }
  // 画像の枠の外(外として扱う)の最寄りは軸に沿う 4 つのどれか。
  ivec2 d = ivec2(-(p.x + 1), 0);
  int dd = (p.x + 1) * (p.x + 1);
  int r = uSize.x - p.x;
  if (closer(ivec2(r, 0), r * r, d, dd)) { d = ivec2(r, 0); dd = r * r; }
  int t = p.y + 1;
  if (closer(ivec2(0, -t), t * t, d, dd)) { d = ivec2(0, -t); dd = t * t; }
  int b = uSize.y - p.y;
  if (closer(ivec2(0, b), b * b, d, dd)) { d = ivec2(0, b); dd = b * b; }
  ivec2 s = texelFetch(uSeed, p, 0).xy;
  if (s.x >= 0) {
    ivec2 e = s - p;
    int ee = e.x * e.x + e.y * e.y;
    if (closer(e, ee, d, dd)) { d = e; dd = ee; }
  }
  vec2 f = vec2(d);
  float r2 = float(dd);
  o = vec4((f.x * f.x - f.y * f.y) / r2, 2.0 * f.x * f.y / r2, 1.0, 0.0);
}`,`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uSrc;
uniform highp sampler2D uWeights;
uniform int uRadius;
uniform ivec2 uSize;
out vec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int lo = max(0, p.x - uRadius);
  int hi = min(uSize.x - 1, p.x + uRadius);
  vec4 s = vec4(0.0);
  for (int q = lo; q <= hi; q++) {
    float k = texelFetch(uWeights, ivec2(abs(q - p.x), 0), 0).r;
    s += k * texelFetch(uSrc, ivec2(q, p.y), 0);
  }
  o = s;
}`,`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uSrc;
uniform highp sampler2D uWeights;
uniform highp sampler2D uMask;
uniform int uRadius;
uniform ivec2 uSize;
uniform float uEpsilon;
uniform float uZero;
uniform vec2 uFallback;
out vec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(uMask, p, 0).r <= 0.5) {
    o = vec4(uFallback, 0.0, 1.0);
    return;
  }
  int lo = max(0, p.y - uRadius);
  int hi = min(uSize.y - 1, p.y + uRadius);
  vec4 s = vec4(0.0);
  for (int q = lo; q <= hi; q++) {
    float k = texelFetch(uWeights, ivec2(abs(q - p.y), 0), 0).r;
    s += k * texelFetch(uSrc, ivec2(p.x, q), 0);
  }
  float len = length(s.xy);
  float c = s.z > 0.0 ? min(1.0, len / s.z) : 0.0;
  if (!(c >= uEpsilon) || !(c > uZero)) {
    o = vec4(uFallback, c > 0.0 ? c : 0.0, 1.0);
    return;
  }
  float t = 0.5 * atan(s.y, s.x);
  o = vec4(cos(t), sin(t), c, 1.0);
}`],Q=null;function Cf(){return typeof document<`u`?document.createElement(`canvas`):typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):null}var wf=(e,t)=>`${e}\u0000${t}`;function Tf(e,t,n){let r=wf(t,n),i=e.gl,a=Or(i,t,n,e=>i.linkProgram(e)),o=e.started.get(r);return o?o.push(a):e.started.set(r,[a]),a}function Ef(e,t,n){let r=e.gl,i=wf(t,n),a=e.started.get(i),o;if(a&&a.length>0){let t=a.shift();if(a.length===0&&e.started.delete(i),!t)return null;o=Ar(r,t).program}else a&&e.started.delete(i),o=e.sharedVs?kf(e,e.sharedVs,t,n):Df(r,Or(r,t,n,e=>r.linkProgram(e)));if(!o)return null;let s=new Map;return{program:o,loc:e=>(s.has(e)||s.set(e,r.getUniformLocation(o,e)),s.get(e)??null)}}function Df(e,t){return t?Ar(e,t).program:null}function Of(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function kf(e,t,n,r){let i=e.gl,a=t.get(n);if(a===void 0&&(a=Of(i,i.VERTEX_SHADER,n),t.set(n,a)),!a)return null;let o=Of(i,i.FRAGMENT_SHADER,r);if(!o)return null;let s=i.createProgram();return s?(i.attachShader(s,a),i.attachShader(s,o),i.linkProgram(s),i.deleteShader(o),i.getProgramParameter(s,i.LINK_STATUS)?s:(i.deleteProgram(s),null)):(i.deleteShader(o),null)}function Af(e,t){if(e.sharedVs)return t();let n=new Map;e.sharedVs=n;try{return t()}finally{e.sharedVs=null;for(let t of n.values())t&&e.gl.deleteShader(t)}}function jf(e){e.getExtension(`WEBGL_lose_context`)?.loseContext()}function Mf(){let e=Cf();if(!e)return`canvas が作れない`;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!t)return`WebGL2 の context が作れない`;if(!t.getExtension(`EXT_color_buffer_float`))return jf(t),`EXT_color_buffer_float が無い`;let n=t.createFramebuffer(),r=t.createVertexArray();if(!n||!r)return jf(t),`向きの場の shader が作れない`;let i={gl:t,lost:!1,flow:null,framebuffer:n,vao:r,skel:null,stroke:null,stack:null,fit:null,across:null,started:new Map,startedGroups:new Map,sharedVs:null};return e.addEventListener(`webglcontextlost`,()=>{i.lost=!0,Q===i&&(Q=null)}),i}function Nf(e){let t=Sf.map(t=>Ef(e,xf,t));if(t.some(e=>e===null)){for(let n of t)n&&e.gl.deleteProgram(n.program);return null}let[n,r,i,a,o]=t;return{seed:n,jfa:r,angle:i,blurH:a,blurV:o}}function $(e,t,n,r,i,a,o){let s=e.createTexture();return s?(e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,i,a,o),s):null}function Pf(e,t){let n=e=>e.map(e=>[xf,e]);switch(t){case`flow`:return e.flow?[]:n(Sf);case`skeleton`:return e.skel?[]:n(qf);case`stroke`:return e.stroke?[]:[...n(Cp),[np,rp]];case`hidden`:return e.stroke&&e.stroke.hidden!==void 0?[]:Od.map(([,e,t])=>[e??xf,t]);case`stack`:return e.stack?[]:n(jp);case`fit`:return e.fit?[]:n($d);case`across`:return e.across?[]:n([Lp])}}function Ff(){return new Promise(e=>{let t=globalThis.requestAnimationFrame,n=typeof document>`u`||document.visibilityState!==`hidden`;typeof t==`function`&&n?t.call(globalThis,()=>e()):setTimeout(e,16)})}async function If(e){let t;try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Mf();if(typeof e==`string`)return;Q=e}if(t=Q,!Er(t.gl))return}catch{return}let n=[];try{let r=!1;for(let i of e){let e=t.startedGroups.get(i);if(!e){e=[];for(let[n,a]of Pf(t,i)){let i=Tf(t,n,a);i&&e.push(i),r=!0}t.startedGroups.set(i,e)}n.push(...e)}if(n.length===0)return;r&&t.gl.flush()}catch{return}for(;;){if(t.lost||t.gl.isContextLost())return;let e=new Set;for(let n of t.started.values())for(let t of n)e.add(t);if(n.every(n=>!e.has(n)||kr(t.gl,n)))return;await Ff()}}function Lf(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,field:{width:n,height:r,scale:e.scale,dir:new Float32Array,coherence:new Float32Array}};if(n>bf||r>bf)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Mf();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let n=Q;if(!n.flow&&(n.flow=Af(n,()=>Nf(n)),!n.flow))return{ok:!1,reason:`向きの場の shader が作れない`};let r=Rf(n,n.flow,e,t);return n.gl.isContextLost()?(n.lost=!0,Q===n&&(Q=null),{ok:!1,reason:`向きの場の WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}function Rf(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=Ou(r.sigma,n.scale),l=ku(c,a,o),u=new Float32Array(l+1);for(let e=0;e<=l;e+=1)u[e]=Au(e,c);let d=[],f=e=>{if(!e)throw Error(`texture が作れない`);return d.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=f($(i,i.R8,a,o,i.RED,i.UNSIGNED_BYTE,zf(n))),c=f($(i,i.R32F,l+1,1,i.RED,i.FLOAT,u)),d=f($(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),p=f($(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),m=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),h=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),g=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.viewport(0,0,a,o),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let _=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=i.checkFramebufferStatus(i.FRAMEBUFFER);return t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},v=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},y=()=>i.drawArrays(i.TRIANGLES,0,3),b=_(d);if(b)return{ok:!1,reason:b};i.useProgram(t.seed.program),v(t.seed,0,`uMask`,s),y();let x=d,S=p,C=1;for(;C*2<Math.max(a,o);)C*=2;let w=[];for(let e=C;e>=1;e=Math.floor(e/2))w.push(e);w.push(1),i.useProgram(t.jfa.program),i.uniform2i(t.jfa.loc(`uSize`),a,o);for(let e of w){if(b=_(S),b)return{ok:!1,reason:b};v(t.jfa,0,`uSeed`,x),i.uniform1i(t.jfa.loc(`uStep`),e),y();let n=x;x=S,S=n}if(b=_(m),b||(i.useProgram(t.angle.program),v(t.angle,0,`uMask`,s),v(t.angle,1,`uSeed`,x),i.uniform2i(t.angle.loc(`uSize`),a,o),y(),b=_(h),b)||(i.useProgram(t.blurH.program),v(t.blurH,0,`uSrc`,m),v(t.blurH,1,`uWeights`,c),i.uniform1i(t.blurH.loc(`uRadius`),l),i.uniform2i(t.blurH.loc(`uSize`),a,o),y(),b=_(g),b))return{ok:!1,reason:b};let T=ju(r.angle);i.useProgram(t.blurV.program),v(t.blurV,0,`uSrc`,h),v(t.blurV,1,`uWeights`,c),v(t.blurV,2,`uMask`,s),i.uniform1i(t.blurV.loc(`uRadius`),l),i.uniform2i(t.blurV.loc(`uSize`),a,o),i.uniform1f(t.blurV.loc(`uEpsilon`),Mu(r.epsilon)),i.uniform1f(t.blurV.loc(`uZero`),Du),i.uniform2f(t.blurV.loc(`uFallback`),T.x,T.y),y();let E=new Float32Array(a*o*4);if(i.readPixels(0,0,a,o,i.RGBA,i.FLOAT,E),i.isContextLost())return{ok:!1,reason:`向きの場の WebGL の context を失った`};let D=i.getError();if(D!==i.NO_ERROR)return{ok:!1,reason:`向きの場の WebGL の誤り(0x${D.toString(16)})`};let O=a*o,k=new Float32Array(2*O),A=new Float32Array(O);for(let e=0;e<O;e+=1){let t=E[4*e],n=E[4*e+1],r=E[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r))return{ok:!1,reason:`向きの場に有限でない値がある`};k[2*e]=t,k[2*e+1]=n,A[e]=r}return{ok:!0,field:{width:a,height:o,scale:n.scale,dir:k,coherence:A}}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of d)i.deleteTexture(e)}}}function zf(e){let t=new Uint8Array(e.width*e.height),{data:n}=e;for(let e=0;e<t.length;e+=1)t[e]=n[e]===0?0:255;return t}var Bf=8,Vf=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uMask;
uniform ivec2 uSize;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = texelFetch(uMask, p, 0).r != 0u ? ivec2(-1, uSize.y) : ivec2(p.y, p.y);
}`,Hf=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uSrc;
uniform int uStep;
uniform ivec2 uSize;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 c = texelFetch(uSrc, p, 0).xy;
  if (p.y - uStep >= 0) c.x = max(c.x, texelFetch(uSrc, ivec2(p.x, p.y - uStep), 0).x);
  if (p.y + uStep < uSize.y) c.y = min(c.y, texelFetch(uSrc, ivec2(p.x, p.y + uStep), 0).y);
  o = c;
}`,Uf=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uCol;
uniform ivec2 uSize;
out int o;
int gAt(int x, int y) {
  ivec2 c = texelFetch(uCol, ivec2(x, y), 0).xy;
  return min(y - c.x, c.y - y);
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int g = gAt(p.x, p.y);
  if (g == 0) {
    o = 0;
    return;
  }
  int best = min(g * g, min((p.x + 1) * (p.x + 1), (uSize.x - p.x) * (uSize.x - p.x)));
  for (int dx = 1; dx * dx < best; dx++) {
    int l = p.x - dx;
    if (l >= 0) {
      int h = gAt(l, p.y);
      best = min(best, dx * dx + h * h);
    }
    int r = p.x + dx;
    if (r < uSize.x) {
      int h = gAt(r, p.y);
      best = min(best, dx * dx + h * h);
    }
  }
  o = best;
}`,Wf=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uSrc;
uniform int uStep;
uniform ivec2 uSize;
out uint o;
int at(ivec2 q) {
  if (q.x < 0 || q.y < 0 || q.x >= uSize.x || q.y >= uSize.y) return 0;
  return texelFetch(uSrc, q, 0).r != 0u ? 1 : 0;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (at(p) == 0) {
    o = 0u;
    return;
  }
  int p2 = at(p + ivec2(0, -1));
  int p3 = at(p + ivec2(1, -1));
  int p4 = at(p + ivec2(1, 0));
  int p5 = at(p + ivec2(1, 1));
  int p6 = at(p + ivec2(0, 1));
  int p7 = at(p + ivec2(-1, 1));
  int p8 = at(p + ivec2(-1, 0));
  int p9 = at(p + ivec2(-1, -1));
  int b = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
  int a = int(p2 == 0 && p3 == 1) + int(p3 == 0 && p4 == 1) + int(p4 == 0 && p5 == 1) + int(p5 == 0 && p6 == 1)
        + int(p6 == 0 && p7 == 1) + int(p7 == 0 && p8 == 1) + int(p8 == 0 && p9 == 1) + int(p9 == 0 && p2 == 1);
  bool c = uStep == 0 ? (p2 * p4 * p6 == 0 && p4 * p6 * p8 == 0) : (p2 * p4 * p8 == 0 && p2 * p6 * p8 == 0);
  o = (b >= 2 && b <= 6 && a == 1 && c) ? 0u : 1u;
}`,Gf=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uA;
uniform usampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Bf};
  int m = 0;
  for (int j = 0; j < ${Bf}; j++) {
    for (int i = 0; i < ${Bf}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0).r != texelFetch(uB, q, 0).r) m = 1;
    }
  }
  o = m;
}`,Kf=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uSrc;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Bf};
  int m = 0;
  for (int j = 0; j < ${Bf}; j++) {
    for (int i = 0; i < ${Bf}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y) m = max(m, texelFetch(uSrc, q, 0).r);
    }
  }
  o = m;
}`,qf=[Vf,Hf,Uf,Wf,Gf,Kf,`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
precision highp usampler2D;
uniform isampler2D uD2;
uniform usampler2D uSkel;
out ivec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = ivec4(texelFetch(uD2, p, 0).r, texelFetch(uSkel, p, 0).r != 0u ? 1 : 0, 0, 0);
}`];function Jf(e){let t=e.gl,n=qf.map(t=>Ef(e,xf,t));if(n.some(e=>e===null)){for(let e of n)e&&t.deleteProgram(e.program);return null}let[r,i,a,o,s,c,l]=n;return{colInit:r,colScan:i,row:a,zs:o,diff:s,reduce:c,pack:l}}function Yf(e){let{width:t,height:n}=e;if(t<=0||n<=0)return{ok:!0,field:{width:Math.max(0,t),height:Math.max(0,n),skeleton:new Uint8Array,d2:new Int32Array}};if(t>bf||n>bf)return{ok:!1,reason:`mask が大きすぎる(${t}×${n})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Mf();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let t=Q;if(!t.skel&&(t.skel=Af(t,()=>Jf(t)),!t.skel))return{ok:!1,reason:`骨格の shader が作れない`};let n=Xf(t,t.skel,e);return t.gl.isContextLost()?(t.lost=!0,Q===t&&(Q=null),{ok:!1,reason:`骨格の WebGL の context を失った`}):n}catch(e){return{ok:!1,reason:`骨格の計算に失敗した: ${String(e)}`}}}function Xf(e,t,n){let{gl:r}=e,{width:i,height:a}=n,o=r.getParameter(r.MAX_TEXTURE_SIZE);if(i>o||a>o)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${o})を越える`};let s=[],c=e=>{if(!e)throw Error(`texture が作れない`);return s.push(e),e},l=`骨格の WebGL の context を失った`;r.pixelStorei(r.UNPACK_ALIGNMENT,1);try{let o=new Uint8Array(i*a);for(let e=0;e<o.length;e+=1)o[e]=n.data[e]===0?0:1;let s=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,o)),u=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),d=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),f=c($(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),p=c($(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),m=c($(r,r.R32I,i,a,r.RED_INTEGER,r.INT,null));r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.bindVertexArray(e.vao),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.disable(r.SCISSOR_TEST);let h=(e,t,n)=>{r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER);return r.viewport(0,0,t,n),i===r.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},g=(e,t,n,i)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,i),r.uniform1i(e.loc(n),t)},_=()=>r.drawArrays(r.TRIANGLES,0,3),v=e=>{let n=Math.ceil(i/Bf),o=Math.ceil(a/Bf),s=c($(r,r.R32I,n,o,r.RED_INTEGER,r.INT,null)),u=e(s,n,o);if(u)return u;for(;n>1||o>1;){let e=Math.ceil(n/Bf),i=Math.ceil(o/Bf),a=c($(r,r.R32I,e,i,r.RED_INTEGER,r.INT,null)),l=h(a,e,i);if(l)return l;r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,s),r.uniform2i(t.reduce.loc(`uSize`),n,o),_(),s=a,n=e,o=i}let d=h(s,1,1);if(d)return d;let f=new Int32Array(4);return r.readPixels(0,0,1,1,r.RGBA_INTEGER,r.INT,f),r.isContextLost()?l:f[0]},y=h(f,i,a);if(y)return{ok:!1,reason:y};r.useProgram(t.colInit.program),g(t.colInit,0,`uMask`,s),r.uniform2i(t.colInit.loc(`uSize`),i,a),_();let b=f,x=p;r.useProgram(t.colScan.program),r.uniform2i(t.colScan.loc(`uSize`),i,a);for(let e=1;e<a;e*=2){if(y=h(x,i,a),y)return{ok:!1,reason:y};g(t.colScan,0,`uSrc`,b),r.uniform1i(t.colScan.loc(`uStep`),e),_();let n=b;b=x,x=n}if(y=h(m,i,a),y)return{ok:!1,reason:y};r.useProgram(t.row.program),g(t.row,0,`uCol`,b),r.uniform2i(t.row.loc(`uSize`),i,a),_();let S=v((e,n,o)=>h(e,n,o)||(r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,m),r.uniform2i(t.reduce.loc(`uSize`),i,a),_(),null));if(typeof S==`string`)return{ok:!1,reason:S};let C=s,w=d,T=()=>{for(let e=0;e<2;e+=1){let n=h(e===0?u:w,i,a);if(n)return n;r.useProgram(t.zs.program),g(t.zs,0,`uSrc`,e===0?C:u),r.uniform1i(t.zs.loc(`uStep`),e),r.uniform2i(t.zs.loc(`uSize`),i,a),_()}return null},E=Math.ceil(Math.sqrt(S))+1,D=0,O=!0;for(;;){for(let e=0;e<E;e+=1){if(!O){let e=C;C=w,w=e}if(O=!1,y=T(),y)return{ok:!1,reason:y}}D+=E;let e=C,n=w,o=v((o,s,c)=>h(o,s,c)||(r.useProgram(t.diff.program),g(t.diff,0,`uA`,e),g(t.diff,1,`uB`,n),r.uniform2i(t.diff.loc(`uSize`),i,a),_(),null));if(typeof o==`string`)return{ok:!1,reason:o};if(o===0)break;E=D}if(y=h(c($(r,r.RGBA32I,i,a,r.RGBA_INTEGER,r.INT,null)),i,a),y)return{ok:!1,reason:y};r.useProgram(t.pack.program),g(t.pack,0,`uD2`,m),g(t.pack,1,`uSkel`,w),_();let k=i*a,A=new Int32Array(4*k);if(r.readPixels(0,0,i,a,r.RGBA_INTEGER,r.INT,A),r.isContextLost())return{ok:!1,reason:l};let j=r.getError();if(j!==r.NO_ERROR)return{ok:!1,reason:`骨格の WebGL の誤り(0x${j.toString(16)})`};let M=new Uint8Array(k),N=new Int32Array(k);for(let e=0;e<k;e+=1)N[e]=A[4*e],M[e]=A[4*e+1];return{ok:!0,field:{width:i,height:a,skeleton:M,d2:N}}}finally{if(!r.isContextLost()){r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindVertexArray(null);for(let e of s)r.deleteTexture(e)}}}var Zf=1024,Qf=`
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,$f=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Qf}
uniform isampler2D uPtJ;
uniform int uP;
out int o;
bool hitIn(ivec2 a, int lo, int hi) {
  for (int q = lo; q < hi; q++) {
    ivec4 b = texelFetch(uPtI, ptAt(q), 0);
    ivec2 e = a - b.xy;
    if (e.x * e.x + e.y * e.y < b.z) return true;
  }
  return false;
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int g = c.y * uPW + c.x;
  if (g >= uP) {
    o = 0;
    return;
  }
  ivec2 a = texelFetch(uPtI, c, 0).xy;
  ivec4 J = texelFetch(uPtJ, c, 0);
  o = (hitIn(a, 0, J.y) || hitIn(a, J.y + J.z, uP)) ? 1 : 0;
}`,ep=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Qf}
uniform highp sampler2D uPtF;
uniform isampler2D uPtJ;
uniform isampler2D uInside;
uniform isampler2D uPtW;
uniform int uP;
out vec4 o;
int st;
int n;
vec2 pos(int l) { return texelFetch(uPtF, ptAt(st + l), 0).xy; }
float arcAt(int l) { return texelFetch(uPtF, ptAt(st + l), 0).w; }
vec2 dAt(int l) {
  if (n < 2) return vec2(0.0);
  if (l == 0) return pos(1) - pos(0);
  if (l == n - 1) return pos(n - 1) - pos(n - 2);
  return (pos(l + 1) - pos(l - 1)) * 0.5;
}
bool insideAt(int l) { return texelFetch(uInside, ptAt(st + l), 0).r != 0; }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int g = c.y * uPW + c.x;
  if (g >= uP) {
    o = vec4(1.0, 0.0, 0.0, 0.0);
    return;
  }
  ivec4 J = texelFetch(uPtJ, c, 0);
  int j = J.x;
  st = J.y;
  n = J.z;
  vec4 P = texelFetch(uPtF, c, 0);
  float sg = P.z;
  float sk = P.w;
  vec2 v = vec2(0.0);
  if (sg > 0.0) {
    float den = 2.0 * sg * sg;
    ivec2 win = texelFetch(uPtW, c, 0).xy;
    for (int l = win.x; l <= win.y; l++) {
      float ds = arcAt(l) - sk;
      v += exp(-(ds * ds) / den) * dAt(l);
    }
  }
  float len = length(v);
  if (!(len > 0.0)) {
    v = dAt(j);
    len = length(v);
  }
  vec2 t = len > 0.0 ? v / len : vec2(1.0, 0.0);
  int m = (n - 1) / 2;
  bool cut = false;
  if (j < m) {
    cut = true;
    for (int l = 0; l <= j; l++) {
      if (!insideAt(l)) {
        cut = false;
        break;
      }
    }
  } else if (j > m) {
    cut = true;
    for (int l = j; l < n; l++) {
      if (!insideAt(l)) {
        cut = false;
        break;
      }
    }
  }
  o = vec4(t, cut ? 0.0 : 1.0, 0.0);
}`,tp=`
uniform highp isampler2D uForbid;
uniform int uCut;
bool forbidden(ivec2 p, int k) {
  if (uCut == 0) return false;
  ivec4 f = texelFetch(uForbid, p, 0);
  return f.x == k || f.y == k || f.z == k || f.w == k;
}
`,np=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Qf}
${tp}
uniform highp sampler2D uTan;
uniform highp sampler2D uMask;
uniform ivec2 uSize;
uniform float uK;
flat out ivec4 vSeed;
void main() {
  int g = gl_VertexID;
  ivec2 c = ptAt(g);
  ivec4 a = texelFetch(uPtI, c, 0);
  gl_PointSize = 1.0;
  bool ok = texelFetch(uTan, c, 0).z > 0.5 && a.x >= 0 && a.y >= 0 && a.x < uSize.x && a.y < uSize.y
    && texelFetch(uMask, a.xy, 0).r > 0.5 && !forbidden(a.xy, a.w);
  if (!ok) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vSeed = ivec4(-1);
    return;
  }
  vec2 ndc = (vec2(a.xy) + 0.5) / vec2(uSize) * 2.0 - 1.0;
  gl_Position = vec4(ndc, (float(a.w) + 0.5) / uK * 2.0 - 1.0, 1.0);
  vSeed = ivec4(a.y * uSize.x + a.x, a.w, 0, g);
}`,rp=`#version 300 es
precision highp float;
precision highp int;
flat in ivec4 vSeed;
out ivec4 o;
void main() {
  o = vSeed;
}`,ip=`
${Qf}
uniform highp isampler2D uCutH;
uniform highp isampler2D uCutL;
uniform highp isampler2D uPtR2;
uniform highp sampler2D uMask;
uniform int uCutN;
uniform int uLW;
ivec4 gS;
bool gOver;
bool gHit;
ivec4 cutH(int c, int r) { return texelFetch(uCutH, ivec2(c, r), 0); }
ivec4 cutL(int i) { return texelFetch(uCutL, ivec2(i % uLW, i / uLW), 0); }
void put(int k) {
  gHit = true;
  if (gS.x == k || gS.y == k || gS.z == k || gS.w == k) return;
  if (gS.x < 0) gS.x = k;
  else if (gS.y < 0) gS.y = k;
  else if (gS.z < 0) gS.z = k;
  else if (gS.w < 0) gS.w = k;
  else gOver = true;
}
bool bandIn(int st, int n, ivec2 p) {
  int d = -1;
  int b = 0;
  for (int i = 0; i < n; i++) {
    ivec2 e = texelFetch(uPtI, ptAt(st + i), 0).xy - p;
    int dd = e.x * e.x + e.y * e.y;
    if (d < 0 || dd < d) {
      d = dd;
      b = i;
    }
  }
  return d >= 0 && d <= texelFetch(uPtR2, ptAt(st + b), 0).r;
}
void cutApply(int c, ivec2 p) {
  ivec4 h0 = cutH(c, 0);
  ivec4 h1 = cutH(c, 1);
  if (p.x < h0.y || p.x > h0.w || p.y < h0.z || p.y > h1.x) return;
  int X = (p.x - h0.y) * h1.y;
  int Y = (p.y - h0.z) * h1.y;
  ivec4 h2 = cutH(c, 2);
  if (h0.x == 0) {
    int v0 = h1.z;
    int n = h1.w;
    bool ins = false;
    ivec2 vj = cutL(v0 + n - 1).xy;
    for (int i = 0; i < n; i++) {
      ivec2 vi = cutL(v0 + i).xy;
      if ((vi.y > Y) != (vj.y > Y)) {
        int o = (vj.x - vi.x) * (Y - vi.y) - (X - vi.x) * (vj.y - vi.y);
        if (vj.y > vi.y ? o > 0 : o < 0) ins = !ins;
      }
      vj = vi;
    }
    if (ins) {
      for (int e = 0; e < h2.y; e++) put(cutL(h2.x + e).x);
    }
    return;
  }
  int side = (X - h2.x) * h2.z + (Y - h2.y) * h2.w;
  if (side == 0) return;
  ivec4 h3 = cutH(c, 3);
  if (!bandIn(h3.x, h3.y, p) || !bandIn(h3.z, h3.w, p)) return;
  put(side > 0 ? h1.w : h1.z);
}
`,ap=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${ip}
out int o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = 0;
  if (texelFetch(uMask, p, 0).r <= 0.5) return;
  gS = ivec4(-1);
  gOver = false;
  for (int c = 0; c < uCutN; c++) cutApply(c, p);
  o = gOver ? 1 : 0;
}`,op=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${ip}
uniform highp isampler2D uOver;
uniform int uFlagRow;
out vec4 o;
void main() {
  int c = int(gl_FragCoord.y) - uFlagRow;
  ivec4 h0 = cutH(c, 0);
  int y1 = cutH(c, 1).x;
  // 入れ子の loop の break・continue は避ける(ANGLE の d3d11 で外の節の旗が立たなかった)。
  bool f = false;
  for (int y = h0.z; y <= y1; y++) {
    for (int x = h0.y; x <= h0.w; x++) {
      ivec2 p = ivec2(x, y);
      if (!f && texelFetch(uOver, p, 0).r != 0) {
        gS = ivec4(-1);
        gOver = false;
        gHit = false;
        cutApply(c, p);
        f = gHit;
      }
    }
  }
  o = vec4(f ? 1.0 : 0.0, 0.0, 0.0, 0.0);
}`,sp=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${ip}
uniform highp sampler2D uFlags;
uniform int uFlagRow;
out ivec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  gS = ivec4(-1);
  gOver = false;
  if (texelFetch(uMask, p, 0).r > 0.5) {
    for (int c = 0; c < uCutN; c++) {
      if (texelFetch(uFlags, ivec2(0, uFlagRow + c), 0).r > 0.5) continue;
      cutApply(c, p);
    }
  }
  o = gS;
}`,cp=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${tp}
uniform isampler2D uSrc;
uniform highp sampler2D uMask;
uniform ivec2 uSize;
out ivec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(uMask, p, 0).r <= 0.5) {
    o = ivec4(-1);
    return;
  }
  ivec4 best = texelFetch(uSrc, p, 0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      ivec2 q = p + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= uSize.x || q.y >= uSize.y) continue;
      ivec4 v = texelFetch(uSrc, q, 0);
      if (v.y < 0 || forbidden(p, v.y)) continue;
      // 斜めの一歩は禁じの角を切らない(禁じの縁に沿って斜めにすり抜けると、帯の外に 4 連結で離れた屑ができる)。
      if (i != 0 && j != 0 && (forbidden(p + ivec2(i, 0), v.y) || forbidden(p + ivec2(0, j), v.y))) continue;
      int nd = v.z + ((i != 0 && j != 0) ? 7 : 5);
      if (best.y < 0 || nd < best.z || (nd == best.z && (v.y < best.y || (v.y == best.y && v.x < best.x)))) {
        best = ivec4(v.x, v.y, nd, v.w);
      }
    }
  }
  o = best;
}`,lp=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uA;
uniform isampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Bf};
  int m = 0;
  for (int j = 0; j < ${Bf}; j++) {
    for (int i = 0; i < ${Bf}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0) != texelFetch(uB, q, 0)) m = 1;
    }
  }
  o = m;
}`,up=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uProp;
uniform highp sampler2D uTan;
uniform ivec2 uSize;
uniform int uTile;
uniform int uTilesX;
uniform int uPW;
out vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int k = c.y;
  ivec2 base = ivec2(c.x % uTilesX, c.x / uTilesX) * uTile;
  vec4 s = vec4(0.0);
  for (int j = 0; j < uTile; j++) {
    for (int i = 0; i < uTile; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x >= uSize.x || q.y >= uSize.y) continue;
      ivec4 v = texelFetch(uProp, q, 0);
      if (v.y != k) continue;
      vec2 t = texelFetch(uTan, ivec2(v.w % uPW, v.w / uPW), 0).xy;
      vec2 nv = vec2(-t.y, t.x);
      s += vec4(nv.x * nv.x - nv.y * nv.y, 2.0 * nv.x * nv.y, 1.0, 0.0);
    }
  }
  o = s;
}`,dp=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uSrc;
uniform int uTiles;
out vec4 o;
void main() {
  int k = int(gl_FragCoord.y);
  vec4 s = vec4(0.0);
  for (int t = 0; t < uTiles; t++) s += texelFetch(uSrc, ivec2(t, k), 0);
  o = s;
}`,fp=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uSum;
uniform float uFc;
uniform float uZero;
out vec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 s = texelFetch(uSum, ivec2(0, p.y), 0);
  if (p.x == 0) {
    o = s;
    return;
  }
  float c = s.z > 0.0 ? min(1.0, length(s.xy) / s.z) : 0.0;
  if (c < uFc || c <= uZero) {
    o = vec4(c, 0.0, 0.0, 1.0);
    return;
  }
  float t = atan(s.y, s.x) * 0.5;
  o = vec4(c, cos(t), sin(t), 0.0);
}`,pp=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uLab;
uniform highp sampler2D uMask;
uniform highp sampler2D uDirK;
uniform highp sampler2D uMid;
uniform int uLabCh;
uniform int uK;
uniform ivec2 uSize;
uniform int uTile;
uniform int uTilesX;
uniform float uScale;
uniform float uCosT;
uniform float uSide;
uniform vec2 uFb;
out vec4 o;
int labAt(ivec2 q) {
  if (texelFetch(uMask, q, 0).r <= 0.5) return -1;
  ivec4 v = texelFetch(uLab, q, 0);
  int l = uLabCh == 2 ? v.z : v.y;
  return (l >= 0 && l < uK) ? l : -1;
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int k = c.y;
  vec4 dk = texelFetch(uDirK, ivec2(1, k), 0);
  vec2 d = dk.w > 0.5 ? uFb : dk.yz;
  float dl = length(d);
  vec2 n = dl > 0.0 ? vec2(-d.y, d.x) / dl : vec2(0.0);
  vec2 mid = texelFetch(uMid, ivec2(0, k), 0).xy;
  ivec2 base = ivec2(c.x % uTilesX, c.x / uTilesX) * uTile;
  const float RS = 0.70710678118654752;
  vec4 s = vec4(0.0);
  for (int j = 0; j < uTile; j++) {
    for (int i = 0; i < uTile; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x >= uSize.x || q.y >= uSize.y) continue;
      if (labAt(q) != k) continue;
      // 軸と斜めの寄与を整数で数える(打ち消しを厳密に 0 にする。f32 の和は残りを出す)。
      ivec2 ax = ivec2(0);
      ivec2 dg = ivec2(0);
      int cnt = 0;
      for (int dy = -1; dy <= 1; dy++) {
        for (int dx = -1; dx <= 1; dx++) {
          if (dx == 0 && dy == 0) continue;
          ivec2 r = q + ivec2(dx, dy);
          if (r.x < 0 || r.y < 0 || r.x >= uSize.x || r.y >= uSize.y) continue;
          int l = labAt(r);
          if (l < 0 || l == k) continue;
          if (dx != 0 && dy != 0) dg -= ivec2(dx, dy);
          else ax -= ivec2(dx, dy);
          cnt++;
        }
      }
      if (cnt == 0 || (ax == ivec2(0) && dg == ivec2(0))) continue;
      vec2 a = vec2(ax) + vec2(dg) * RS;
      float al = length(a);
      if (!(al > 1e-12)) continue;
      float dt = dot(a, n) / al;
      float ad = min(abs(dt), 1.0);
      if (!(ad > uCosT)) continue;
      float side = dt > 0.0 ? 1.0 : -1.0;
      if (side != uSide) continue;
      float t = dot((vec2(q) + 0.5) / uScale - mid, n);
      s += vec4(1.0, t, t * t, 0.0);
    }
  }
  o = s;
}`;function mp(e){let t=new Float32Array([e]);if(t[0]>e){let e=new Uint32Array(t.buffer);t[0]>0?--e[0]:t[0]<0?e[0]+=1:t[0]=-14e-46}return t[0]}var hp=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uProp;
uniform highp sampler2D uTan;
uniform int uPW;
out vec4 o;
void main() {
  ivec4 v = texelFetch(uProp, ivec2(gl_FragCoord.xy), 0);
  if (v.y < 0) {
    o = vec4(0.0, 0.0, -1.0, 0.0);
    return;
  }
  vec2 t = texelFetch(uTan, ivec2(v.w % uPW, v.w / uPW), 0).xy;
  vec2 nv = vec2(-t.y, t.x);
  o = vec4(nv.x * nv.x - nv.y * nv.y, 2.0 * nv.x * nv.y, float(v.y), 0.0);
}`,gp=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uVec;
uniform highp sampler2D uWeights;
uniform int uRadius;
uniform ivec2 uSize;
uniform float uK;
out vec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int lo = max(0, p.x - uRadius);
  int hi = min(uSize.x - 1, p.x + uRadius);
  vec3 s = vec3(0.0);
  for (int q = lo; q <= hi; q++) {
    vec4 v = texelFetch(uVec, ivec2(q, p.y), 0);
    if (v.z != uK) continue;
    float k = texelFetch(uWeights, ivec2(abs(q - p.x), 0), 0).r;
    s += k * vec3(v.xy, 1.0);
  }
  o = vec4(s, 0.0);
}`,_p=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uVec;
uniform highp sampler2D uH;
uniform highp sampler2D uWeights;
uniform int uRadius;
uniform ivec2 uRows;
uniform float uK;
out vec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(uVec, p, 0).z != uK) discard;
  int lo = max(uRows.x, p.y - uRadius);
  int hi = min(uRows.y, p.y + uRadius);
  vec3 s = vec3(0.0);
  for (int q = lo; q <= hi; q++) {
    float k = texelFetch(uWeights, ivec2(abs(q - p.y), 0), 0).r;
    s += k * texelFetch(uH, ivec2(p.x, q), 0).xyz;
  }
  o = vec4(s, 1.0);
}`;function vp(e){return{strokeOverlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,strokeOverTrim:e.strokeOverTrim===!0,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN,strokeOverlapBack:typeof e.strokeOverlapBack==`number`?e.strokeOverlapBack:NaN}}var yp=e=>e.strokeTCut===!0;function bp(e){return{strokeTBack:e.strokeTBack===void 0?2.5:e.strokeTBack,strokeCornerMinSep:e.strokeCornerMinSep===void 0?15:e.strokeCornerMinSep,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN}}var xp=e=>e.strokeOverlap===`stack`||e.strokeOverTrim===!0;function Sp(e,t,n,r,i){let a=e.label.length,o=new Float32Array(r.buffer,r.byteOffset,r.length),s=new Int32Array(i).fill(-1);for(let t=0;t<a;t+=1){let n=e.label[t];n>=0&&n<i&&s[n]<0&&(s[n]=t)}let c=Array.from({length:i},(t,n)=>s[n]>=0?[e.dir[2*s[n]],e.dir[2*s[n]+1]]:null),l=n.bands.map(e=>Qu(e.c,c)),u=n.bands.map(e=>e.c.repUnder),d=new Int32Array(a),f=new Int32Array(a),p=new Int32Array(a).fill(-1),m=new Float32Array(2*a),h=Float32Array.from(e.dir),g=Float32Array.from(e.coherence);for(let t=0;t<a;t+=1){let n=r[4*t],i=(n&65535)-1,a=(n>>>16)-1;if(d[t]=i,f[t]=r[4*t+2],a>=0){let{angA:e,delta:n}=l[a],r=e+n*o[4*t+3];p[t]=u[a],m[2*t]=Math.cos(r),m[2*t+1]=Math.sin(r)}i<0||i===e.label[t]||s[i]<0||(h[2*t]=e.dir[2*s[i]],h[2*t+1]=e.dir[2*s[i]+1],g[t]=e.coherence[s[i]])}return{width:e.width,height:e.height,scale:e.scale,label:f,dir:h,coherence:g,strokeCoherence:e.strokeCoherence,strokeDir:e.strokeDir,strokeOf:d,hidden:p,hiddenDir:m,crosses:t.crosses.map(e=>({junction:e.junction,fallback:e.fallback,trim:e.trim,repOver:e.repOver,repUnder:e.repUnder}))}}var Cp=[$f,ep,cp,lp,Kf,up,dp,fp,pp,hp,gp,_p,ap,op,sp];function wp(e){let t=e.gl,n=Cp.map(t=>Ef(e,xf,t)),r=Ef(e,np,rp),i=t.createFramebuffer();if(n.some(e=>e===null)||!r||!i){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteProgram(r.program),i&&t.deleteFramebuffer(i),null}let[a,o,s,c,l,u,d,f,p,m,h,g,_,v,y]=n;return{inside:a,tangent:o,seed:r,prop:s,diff:c,reduce:l,sumTile:u,sumAll:d,dirK:f,momTile:p,vec:m,blurH:h,blurV:g,cutOver:_,cutFlag:v,cutForbid:y,framebuffer:i}}function Tp(e,t,n){let r=Math.max(0,e.width|0),i=Math.max(0,e.height|0),a=r*i,o=ju(n),s=new Float32Array(2*a);for(let e=0;e<a;e+=1)s[2*e]=o.x,s[2*e+1]=o.y;let c=new Float32Array(2*t);for(let e=0;e<t;e+=1)c[2*e]=o.x,c[2*e+1]=o.y;return{width:r,height:i,scale:e.scale,label:new Int32Array(a).fill(-1),dir:s,coherence:new Float32Array(a),strokeCoherence:new Float32Array(t),strokeDir:c}}function Ep(e){let t=typeof e.strokePhaseAngle==`number`&&Number.isFinite(e.strokePhaseAngle)?e.strokePhaseAngle:20;return Math.cos(t*Math.PI/180)}function Dp(e,t,n,r){let{width:i,height:a}=e,o=t.length,s=0;for(let e of t)s+=e.x.length;if(i<=0||a<=0||s===0){let t=Tp(e,o,n.angle);if(t.strokeMoments=new Float32Array(7*o),xp(n)){let e=t.label.length;t.strokeOf=new Int32Array(e).fill(-1),t.hidden=new Int32Array(e).fill(-1),t.hiddenDir=new Float32Array(2*e),t.crosses=[]}return yp(n)&&(t.cuts=(r??[]).flatMap((e,t)=>e.kind===`T`?[{junction:t,kind:e.over.length>0?`T`:`corner`,fallback:`section`}]:[])),{ok:!0,field:t}}if(i>bf||a>bf)return{ok:!1,reason:`mask が大きすぎる(${i}×${a})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Mf();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let i=Q;if(!i.stroke&&(i.stroke=Af(i,()=>wp(i)),!i.stroke))return{ok:!1,reason:`画の場の shader が作れない`};let a=null;if(xp(n)&&(i.stroke.hidden===void 0&&(i.stroke.hidden=Af(i,()=>kd((e,t)=>Ef(i,e??xf,t)))),a=i.stroke.hidden,!a))return{ok:!1,reason:`隠れた層の段の shader が作れない`};let o=Op(i,i.stroke,e,t,s,n,a,r??[]);return i.gl.isContextLost()?(i.lost=!0,Q===i&&(Q=null),{ok:!1,reason:`画の場の WebGL の context を失った`}):o}catch(e){return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}function Op(e,t,n,r,i,a,o,s){let{gl:c}=e,{width:l,height:u}=n,d=r.length,f=c.getParameter(c.MAX_TEXTURE_SIZE);if(l>f||u>f)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${f})を越える`};let p=Math.min(Zf,f),m=Math.ceil(i/p);if(m>f||d>f)return{ok:!1,reason:`画の点が多すぎる(${d} 画・${i} 点)`};let h=32,g=Math.min(f,4096);for(;Math.ceil(l/h)*Math.ceil(u/h)>g;)h*=2;let _=Math.ceil(l/h),v=_*Math.ceil(u/h),y=Pu(a.strokeReach),b=new Float32Array(p*m*4),x=new Int32Array(p*m*4),S=new Int32Array(p*m*4),C=new Int32Array(p*m*2),w=new Int32Array(d),T=0,E=0;for(let e=0;e<d;e+=1){let t=r[e],n=t.x.length,i=Nu(t),{rc2:a}=Fu(t,i,y),o=E;w[e]=o;for(let r=0;r<n;r+=1,E+=1){let s=t.r[r];s>T&&(T=s),b[4*E]=t.x[r],b[4*E+1]=t.y[r],b[4*E+2]=s,b[4*E+3]=i[r],x[4*E]=t.x[r],x[4*E+1]=t.y[r],x[4*E+2]=a[r],x[4*E+3]=e,S[4*E]=r,S[4*E+1]=o,S[4*E+2]=n;let c=3*s,l=r;for(;l>0&&Math.abs(i[l-1]-i[r])<=c;)--l;let u=r;for(;u<n-1&&Math.abs(i[u+1]-i[r])<=c;)u+=1;C[2*E]=l,C[2*E+1]=u}}let D=[],O=e=>{if(!e)throw Error(`texture が作れない`);return D.push(e),e},k=null,A=[],j=`画の場の WebGL の context を失った`;c.pixelStorei(c.UNPACK_ALIGNMENT,1);try{let g=O($(c,c.R8,l,u,c.RED,c.UNSIGNED_BYTE,zf(n))),y=O($(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,b)),E=O($(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,x)),D=O($(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,S)),M=O($(c,c.RG32I,p,m,c.RG_INTEGER,c.INT,C)),N=O($(c,c.R32I,p,m,c.RED_INTEGER,c.INT,null)),P=O($(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,null)),F=O($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),I=O($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),ee=O($(c,c.RGBA32F,v,d,c.RGBA,c.FLOAT,null)),L=O($(c,c.RGBA32F,1,d,c.RGBA,c.FLOAT,null)),R=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=r[e],i=t.x.length-1>>1;R[2*e]=(t.x[i]+.5)/n.scale,R[2*e+1]=(t.y[i]+.5)/n.scale}let z=O($(c,c.RG32F,1,d,c.RG,c.FLOAT,R));c.bindFramebuffer(c.FRAMEBUFFER,t.framebuffer),c.bindVertexArray(e.vao),c.disable(c.BLEND),c.disable(c.DEPTH_TEST),c.disable(c.SCISSOR_TEST);let B=(e,t,n)=>{c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,e,0);let r=c.checkFramebufferStatus(c.FRAMEBUFFER);return c.viewport(0,0,t,n),r===c.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${r.toString(16)})`},V=(e,t,n,r)=>{c.activeTexture(c.TEXTURE0+t),c.bindTexture(c.TEXTURE_2D,r),c.uniform1i(e.loc(n),t)},H=()=>c.drawArrays(c.TRIANGLES,0,3),te=(e,n,i)=>{let a=e.raster,o=new Int32Array(4*n*4),s=(e,t)=>4*(t*n+e),h=0;for(let e of a)h+=e.kind===`T`?e.verts.length/2+e.ends.length:0;let _=Math.min(Zf,f),v=Math.max(1,Math.ceil(h/_));if(v>f)return`切りの表が大きすぎる`;let y=new Int32Array(4*_*v),b=0;a.forEach((e,t)=>{if(o.set([e.kind===`T`?0:1,e.x0,e.y0,e.x1],s(t,0)),e.kind===`T`){let n=e.verts.length/2;o.set([e.y1,e.q,b,n],s(t,1));for(let t=0;t<n;t+=1,b+=1)y[4*b]=e.verts[2*t],y[4*b+1]=e.verts[2*t+1];o.set([b,e.ends.length,0,0],s(t,2));for(let t of e.ends)y[4*b++]=t}else o.set([e.y1,e.q,e.k0,e.k1],s(t,1)),o.set([e.jx,e.jy,e.nx,e.ny],s(t,2)),o.set([w[e.k0],r[e.k0].x.length,w[e.k1],r[e.k1].x.length],s(t,3))});let x=new Int32Array(p*m);Fd(r).forEach((e,t)=>x.set(e,w[t]));let S=O($(c,c.RGBA32I,n,4,c.RGBA_INTEGER,c.INT,o)),C=O($(c,c.RGBA32I,_,v,c.RGBA_INTEGER,c.INT,y)),T=O($(c,c.R32I,p,m,c.RED_INTEGER,c.INT,x)),D=O($(c,c.R32I,l,u,c.RED_INTEGER,c.INT,null)),k=O($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),A=e=>{c.useProgram(e.program),V(e,0,`uPtI`,E),V(e,1,`uCutH`,S),V(e,2,`uCutL`,C),V(e,3,`uPtR2`,T),V(e,4,`uMask`,g),c.uniform1i(e.loc(`uPW`),p),c.uniform1i(e.loc(`uCutN`),n),c.uniform1i(e.loc(`uLW`),_)},j=B(D,l,u);return j||(A(t.cutOver),H(),j=B(i,4,d+n),j)||(c.viewport(0,d,1,n),A(t.cutFlag),V(t.cutFlag,5,`uOver`,D),c.uniform1i(t.cutFlag.loc(`uFlagRow`),d),H(),j=B(k,l,u),j)?j:(A(t.cutForbid),V(t.cutForbid,5,`uFlags`,i),c.uniform1i(t.cutForbid.loc(`uFlagRow`),d),H(),k)},U=B(N,p,m);if(U||(c.useProgram(t.inside.program),V(t.inside,0,`uPtI`,E),V(t.inside,1,`uPtJ`,D),c.uniform1i(t.inside.loc(`uPW`),p),c.uniform1i(t.inside.loc(`uP`),i),H(),U=B(P,p,m),U))return{ok:!1,reason:U};c.useProgram(t.tangent.program),V(t.tangent,0,`uPtI`,E),V(t.tangent,1,`uPtF`,y),V(t.tangent,2,`uPtJ`,D),V(t.tangent,3,`uInside`,N),V(t.tangent,4,`uPtW`,M),c.uniform1i(t.tangent.loc(`uPW`),p),c.uniform1i(t.tangent.loc(`uP`),i),H();let W=null;if(o||yp(a)){let e=new Float32Array(4*p*m);if(c.readPixels(0,0,p,m,c.RGBA,c.FLOAT,e),c.isContextLost())return{ok:!1,reason:j};W=r.map((t,n)=>{let r=t.x.length,i=new Float64Array(r),a=new Float64Array(r),o=-1,s=0;for(let t=0;t<r;t+=1){let r=4*(w[n]+t);i[t]=e[r],a[t]=e[r+1],e[r+2]>.5&&(o<0&&(o=t),s=t+1)}return{tx:i,ty:a,lo:Math.max(0,o),hi:s}})}let ne=null,G=null;yp(a)&&W&&(ne=Ld({mask:n,strokes:r,junctions:s,points:W},bp(a)));let re=ne?ne.raster.length:0;if(d+re>f)return{ok:!1,reason:`画と切りの節が多すぎる(${d} 画・${re} 節)`};let K=O($(c,c.RGBA32F,4,d+re,c.RGBA,c.FLOAT,null));if(ne&&re>0){let e=te(ne,re,K);if(typeof e==`string`)return{ok:!1,reason:e};G=e}let ie=(e,t)=>{V(e,t,`uForbid`,G??E),c.uniform1i(e.loc(`uCut`),+!!G)};if(k=c.createRenderbuffer(),!k)throw Error(`renderbuffer が作れない`);if(c.bindRenderbuffer(c.RENDERBUFFER,k),c.renderbufferStorage(c.RENDERBUFFER,c.DEPTH_COMPONENT32F,l,u),c.bindRenderbuffer(c.RENDERBUFFER,null),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,k),U=B(F,l,u),U)return c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null),{ok:!1,reason:U};c.clearBufferiv(c.COLOR,0,new Int32Array([-1,-1,-1,-1])),c.depthMask(!0),c.clearBufferfv(c.DEPTH,0,new Float32Array([1])),c.enable(c.DEPTH_TEST),c.depthFunc(c.LESS),c.useProgram(t.seed.program),V(t.seed,0,`uPtI`,E),V(t.seed,1,`uTan`,P),V(t.seed,2,`uMask`,g),c.uniform1i(t.seed.loc(`uPW`),p),c.uniform2i(t.seed.loc(`uSize`),l,u),c.uniform1f(t.seed.loc(`uK`),d),ie(t.seed,3),c.drawArrays(c.POINTS,0,i),c.disable(c.DEPTH_TEST),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null);let q=e=>{let n=Math.ceil(l/Bf),r=Math.ceil(u/Bf),i=O($(c,c.R32I,n,r,c.RED_INTEGER,c.INT,null)),a=e(i,n,r);if(a)return a;for(;n>1||r>1;){let e=Math.ceil(n/Bf),a=Math.ceil(r/Bf),o=O($(c,c.R32I,e,a,c.RED_INTEGER,c.INT,null)),s=B(o,e,a);if(s)return s;c.useProgram(t.reduce.program),V(t.reduce,0,`uSrc`,i),c.uniform2i(t.reduce.loc(`uSize`),n,r),H(),i=o,n=e,r=a}let o=B(i,1,1);if(o)return o;let s=new Int32Array(4);return c.readPixels(0,0,1,1,c.RGBA_INTEGER,c.INT,s),c.isContextLost()?j:s[0]},ae=F,oe=I,J=()=>B(oe,l,u)||(c.useProgram(t.prop.program),V(t.prop,0,`uSrc`,ae),V(t.prop,1,`uMask`,g),c.uniform2i(t.prop.loc(`uSize`),l,u),ie(t.prop,2),H(),null),se=Math.ceil(T*1.5)+2,ce=0,le=!0;for(;;){for(let e=0;e<se;e+=1){if(!le){let e=ae;ae=oe,oe=e}if(le=!1,U=J(),U)return{ok:!1,reason:U}}ce+=se;let e=ae,n=oe,r=q((r,i,a)=>B(r,i,a)||(c.useProgram(t.diff.program),V(t.diff,0,`uA`,e),V(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),H(),null));if(typeof r==`string`)return{ok:!1,reason:r};if(r===0)break;se=ce}let ue=oe;if(U=B(ee,v,d),U||(c.useProgram(t.sumTile.program),V(t.sumTile,0,`uProp`,ue),V(t.sumTile,1,`uTan`,P),c.uniform2i(t.sumTile.loc(`uSize`),l,u),c.uniform1i(t.sumTile.loc(`uTile`),h),c.uniform1i(t.sumTile.loc(`uTilesX`),_),c.uniform1i(t.sumTile.loc(`uPW`),p),H(),U=B(L,1,d),U)||(c.useProgram(t.sumAll.program),V(t.sumAll,0,`uSrc`,ee),c.uniform1i(t.sumAll.loc(`uTiles`),v),H(),U=B(K,2,d),U))return{ok:!1,reason:U};c.useProgram(t.dirK.program),V(t.dirK,0,`uSum`,L),c.uniform1f(t.dirK.loc(`uFc`),Mu(a.flowCoherence)),c.uniform1f(t.dirK.loc(`uZero`),mp(Du)),H();let de=null,fe=null,pe=ue;if(o&&W){de=Zu({mask:n,graph:{strokes:r,junctions:s},points:W},vp(a));let e=Md({gl:c,passes:o,sumAll:t.sumAll,W:l,H:u,K:d,P:i,PW:p,maxTex:f,tile:h,tilesX:_,nTiles:v,starts:w,counts:Int32Array.from(r,e=>e.x.length),maskTex:g,propTex:ue,tanTex:P,ptITex:E,tileTex:ee,texture:(e,t,n,r,i,a)=>O($(c,e,t,n,r,i,a)),target:B,bind:V,changed:(e,n)=>q((r,i,a)=>B(r,i,a)||(c.useProgram(t.diff.program),V(t.diff,0,`uA`,e),V(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),H(),null)),lostReason:j,framebuffer:t.framebuffer,onRelease:e=>A.push(e)},de);if(typeof e==`string`)return{ok:!1,reason:e};fe=e,pe=e.tex}let me=ju(a.angle),he=Ep(a);for(let[e,r]of[[-1,2],[1,3]]){if(U=B(ee,v,d),U||(c.useProgram(t.momTile.program),V(t.momTile,0,`uLab`,pe),V(t.momTile,1,`uMask`,g),V(t.momTile,2,`uDirK`,K),V(t.momTile,3,`uMid`,z),c.uniform1i(t.momTile.loc(`uLabCh`),fe?2:1),c.uniform1i(t.momTile.loc(`uK`),d),c.uniform2i(t.momTile.loc(`uSize`),l,u),c.uniform1i(t.momTile.loc(`uTile`),h),c.uniform1i(t.momTile.loc(`uTilesX`),_),c.uniform1f(t.momTile.loc(`uScale`),n.scale),c.uniform1f(t.momTile.loc(`uCosT`),he),c.uniform1f(t.momTile.loc(`uSide`),e),c.uniform2f(t.momTile.loc(`uFb`),me.x,me.y),H(),U=B(K,4,d),U))return{ok:!1,reason:U};c.viewport(r,0,1,d),c.useProgram(t.sumAll.program),V(t.sumAll,0,`uSrc`,ee),c.uniform1i(t.sumAll.loc(`uTiles`),v),H()}let Y=new Float32Array(16*(d+re));if(c.readPixels(0,0,4,d+re,c.RGBA,c.FLOAT,Y),c.isContextLost())return{ok:!1,reason:j};if(U=B(pe,l,u),U)return{ok:!1,reason:U};let ge=l*u,_e=new Int32Array(4*ge);if(c.readPixels(0,0,l,u,c.RGBA_INTEGER,c.INT,_e),c.isContextLost())return{ok:!1,reason:j};let ve=c.getError();if(ve!==c.NO_ERROR)return{ok:!1,reason:`画の場の WebGL の誤り(0x${ve.toString(16)})`};let ye=ju(a.angle),be=new Float32Array(d),xe=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=16*e;if(!Number.isFinite(Y[t])||!Number.isFinite(Y[t+1])||!Number.isFinite(Y[t+2]))return{ok:!1,reason:`画の場に有限でない値がある`};let n=Y[t+4];if(!Number.isFinite(n)||!Number.isFinite(Y[t+5])||!Number.isFinite(Y[t+6]))return{ok:!1,reason:`画の場に有限でない値がある`};be[e]=n,Y[t+7]>.5?(xe[2*e]=ye.x,xe[2*e+1]=ye.y):(xe[2*e]=Y[t+5],xe[2*e+1]=Y[t+6])}let Se=new Int32Array(ge),Ce=new Float32Array(2*ge),we=new Float32Array(ge);for(let e=0;e<ge;e+=1){let t=_e[4*e+1];t>=0&&t<d?(Se[e]=t,Ce[2*e]=xe[2*t],Ce[2*e+1]=xe[2*t+1],we[e]=be[t]):(Se[e]=-1,Ce[2*e]=ye.x,Ce[2*e+1]=ye.y)}if(a.strokeSigma!==1/0){let r=kp(c,t,e.vao,l,u,d,Se,ue,P,p,Ou(a.strokeSigma,n.scale),O);if(typeof r==`string`)return{ok:!1,reason:r};for(let e=0;e<ge;e+=1){if(Se[e]<0)continue;let t=r[4*e],n=r[4*e+1],i=r[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))return{ok:!1,reason:`画の場に有限でない値がある`};let o=Math.hypot(t,n),s=Math.fround(i>0&&Number.isFinite(o/i)?Math.min(1,o/i):0);if(we[e]=s,zu(s,a.flowCoherence))Ce[2*e]=ye.x,Ce[2*e+1]=ye.y;else{let r=Math.atan2(n,t)/2;Ce[2*e]=Math.cos(r),Ce[2*e+1]=Math.sin(r)}}}let Te=new Float32Array(7*d);for(let e=0;e<d;e+=1){let t=16*e,n=xe[2*e],r=xe[2*e+1],i=Math.hypot(n,r),a=i>0?-r/i:0,o=i>0?n/i:0,s=R[2*e]*a+R[2*e+1]*o,c=Math.fround(s),l=s-c;Te[7*e]=c;for(let[n,r]of[[1,t+8],[4,t+12]]){let t=Y[r],i=Y[r+1],a=Y[r+2];if(!Number.isFinite(t)||!Number.isFinite(i)||!Number.isFinite(a))return{ok:!1,reason:`画の場に有限でない値がある`};Te[7*e+n]=t,Te[7*e+n+1]=i+t*l,Te[7*e+n+2]=a+2*l*i+t*l*l}}let Ee={width:l,height:u,scale:n.scale,label:Se,dir:Ce,coherence:we,strokeCoherence:be,strokeDir:xe},De={...de&&fe?Sp(Ee,de,fe,_e,d):Ee,strokeMoments:Te};if(ne){let e=ne.cuts.map(e=>({...e}));ne.raster.forEach((t,n)=>{Y[16*(d+n)]>.5&&(e[t.ci].fallback=`crowded`)}),De.cuts=e}if(ne&&W&&a.strokeTCutProbe===!0){let e=new Int32Array(4*ge).fill(-1);if(G){if(U=B(G,l,u),U)return{ok:!1,reason:U};if(c.readPixels(0,0,l,u,c.RGBA_INTEGER,c.INT,e),c.isContextLost())return{ok:!1,reason:j}}De.cutForbid=e,De.cutPoints=W.map(e=>({tx:Array.from(e.tx),ty:Array.from(e.ty),lo:e.lo,hi:e.hi}))}return{ok:!0,field:De}}finally{if(!c.isContextLost()){c.disable(c.DEPTH_TEST),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindVertexArray(null);for(let e of D)c.deleteTexture(e);k&&c.deleteRenderbuffer(k);for(let e of A)e()}}}function kp(e,t,n,r,i,a,o,s,c,l,u,d){let f=ku(u,r,i),p=new Float32Array(f+1);for(let e=0;e<=f;e+=1)p[e]=Au(e,u);let m=new Int32Array(a).fill(r),h=new Int32Array(a).fill(i),g=new Int32Array(a).fill(-1),_=new Int32Array(a).fill(-1);for(let e=0;e<r*i;e+=1){let t=o[e];if(t<0)continue;let n=e%r,i=(e-n)/r;n<m[t]&&(m[t]=n),n>g[t]&&(g[t]=n),i<h[t]&&(h[t]=i),i>_[t]&&(_[t]=i)}let v=d($(e,e.R32F,f+1,1,e.RED,e.FLOAT,p)),y=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),b=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),x=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null));e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.bindVertexArray(n);let S=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let n=e.checkFramebufferStatus(e.FRAMEBUFFER);return n===e.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${n.toString(16)})`},C=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},w=()=>e.drawArrays(e.TRIANGLES,0,3),T=S(y);if(T||(e.viewport(0,0,r,i),e.useProgram(t.vec.program),C(t.vec,0,`uProp`,s),C(t.vec,1,`uTan`,c),e.uniform1i(t.vec.loc(`uPW`),l),w(),T=S(x),T))return T;e.clearBufferfv(e.COLOR,0,new Float32Array([0,0,0,0]));for(let n=0;n<a;n+=1){let a=m[n],o=g[n],s=h[n],c=_[n];if(o<0)continue;let l=Math.max(0,a-f),u=Math.min(r-1,o+f);if(T=S(b),T||(e.viewport(l,s,u-l+1,c-s+1),e.useProgram(t.blurH.program),C(t.blurH,0,`uVec`,y),C(t.blurH,1,`uWeights`,v),e.uniform1i(t.blurH.loc(`uRadius`),f),e.uniform2i(t.blurH.loc(`uSize`),r,i),e.uniform1f(t.blurH.loc(`uK`),n),w(),T=S(x),T))return T;e.viewport(a,s,o-a+1,c-s+1),e.useProgram(t.blurV.program),C(t.blurV,0,`uVec`,y),C(t.blurV,1,`uH`,b),C(t.blurV,2,`uWeights`,v),e.uniform1i(t.blurV.loc(`uRadius`),f),e.uniform2i(t.blurV.loc(`uRows`),s,c),e.uniform1f(t.blurV.loc(`uK`),n),w()}e.viewport(0,0,r,i);let E=new Float32Array(4*r*i);if(e.readPixels(0,0,r,i,e.RGBA,e.FLOAT,E),e.isContextLost())return`画の場の WebGL の context を失った`;let D=e.getError();return D===e.NO_ERROR?E:`画の場の WebGL の誤り(0x${D.toString(16)})`}var Ap=`
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,jp=[`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ap}
uniform highp sampler2D uPtF;
uniform isampler2D uPtI;
uniform isampler2D uPair;
uniform int uP;
uniform ivec2 uSize;
uniform float uScale;
uniform float uTwoR;
uniform float uQ;
uniform int uWin;
out vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int g = c.y * uPW + c.x;
  if (g >= uP) {
    o = vec4(1.0, 0.0, 0.0, 0.0);
    return;
  }
  ivec4 I = texelFetch(uPtI, c, 0);
  if (I.x < 0 || uQ == 1.0) {
    o = vec4(1.0, 0.0, 0.0, 0.0);
    return;
  }
  float m = 1.0;
  if (uTwoR > 0.0) {
    vec2 xy = texelFetch(uPtF, c, 0).xy;
    float d2 = 1e38;
    for (int dy = -uWin; dy <= uWin; dy++) {
      int qy = I.z + dy;
      for (int dx = -uWin; dx <= uWin; dx++) {
        int qx = I.y + dx;
        if (qx >= 0 && qy >= 0 && qx < uSize.x && qy < uSize.y && texelFetch(uPair, ivec2(qx, qy), 0).r == I.x) continue;
        vec2 e = (vec2(float(qx), float(qy)) + 0.5) / uScale - xy;
        d2 = min(d2, dot(e, e));
      }
    }
    m = min(1.0, sqrt(d2) / uTwoR);
  }
  o = vec4(1.0 - (1.0 - uQ) * m, 0.0, 0.0, 0.0);
}`,`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ap}
uniform highp sampler2D uPtF;
uniform isampler2D uPtI;
uniform isampler2D uPtJ;
uniform isampler2D uNbr;
uniform highp sampler2D uSL;
uniform int uP;
uniform int uLayer;
uniform float uClear;
out vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int g = c.y * uPW + c.x;
  o = vec4(0.0);
  if (g >= uP) return;
  if (texelFetch(uPtI, c, 0).w != uLayer) return;
  ivec4 J = texelFetch(uPtJ, c, 0);
  int j = g - J.x;
  if (j <= 0 || j >= J.y - 1) return;
  float best = 0.0;
  for (int at = J.z; at < J.z + J.w; at++) {
    int q = texelFetch(uNbr, ptAt(at), 0).r;
    ivec2 qc = ptAt(q);
    vec4 F = texelFetch(uPtF, qc, 0);
    if (F.w < 0.5) continue;
    vec2 sl = texelFetch(uSL, qc, 0).xy;
    float zl = F.z * sl.x + sl.y + uClear;
    if (zl > best) best = zl;
  }
  o = vec4(best, 0.0, 0.0, 0.0);
}`,`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ap}
uniform isampler2D uPtI;
uniform isampler2D uPtJ;
uniform highp sampler2D uSL;
uniform highp sampler2D uSample;
uniform int uP;
uniform int uLayer;
out vec4 o;
float vAt(int g) { return texelFetch(uSample, ptAt(g), 0).r; }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int g = c.y * uPW + c.x;
  if (g >= uP) {
    o = vec4(1.0, 0.0, 0.0, 0.0);
    return;
  }
  vec4 sl = texelFetch(uSL, c, 0);
  if (texelFetch(uPtI, c, 0).w != uLayer) {
    o = sl;
    return;
  }
  ivec4 J = texelFetch(uPtJ, c, 0);
  int st = J.x;
  int n = J.y;
  int j = g - st;
  if (j <= 0 || j >= n - 1) {
    o = vec4(sl.x, 0.0, 0.0, 0.0);
    return;
  }
  // 上側の凸包の値 = a ≤ j ≤ b の 2 点を結ぶ線の j での値の最大(端点の標本は 0)。
  float h = vAt(g);
  for (int a = 0; a <= j; a++) {
    float va = a == 0 ? 0.0 : vAt(st + a);
    for (int b = j; b < n; b++) {
      if (b == a) continue;
      float vb = b == n - 1 ? 0.0 : vAt(st + b);
      float t = va + (vb - va) * float(j - a) / float(b - a);
      if (t > h) h = t;
    }
  }
  o = vec4(sl.x, max(h, 0.0), 0.0, 0.0);
}`];function Mp(e){let t=e.gl,n=jp.map(t=>Ef(e,xf,t)),r=t.createFramebuffer();if(n.some(e=>e===null)||!r){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteFramebuffer(r),null}let[i,a,o]=n;return{squash:i,sample:a,hull:o,framebuffer:r}}function Np(e){try{let t=e.count>0?e.start[e.count]:0;if(t===0)return{ok:!0,s:new Float32Array,lift:new Float32Array,layer:new Int32Array(Math.max(0,e.count)),undetermined:0};let{width:n,height:r}=e.candidates;if(!(n>0&&r>0)||n>bf||r>bf)return{ok:!1,reason:`候補の場の大きさが扱えない(${n}×${r})`};if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Mf();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let i=Q;if(!i.stack&&(i.stack=Af(i,()=>Mp(i)),!i.stack))return{ok:!1,reason:`積みの shader が作れない`};let a=Pp(i,i.stack,e,t);return i.gl.isContextLost()?(i.lost=!0,Q===i&&(Q=null),{ok:!1,reason:`積みの WebGL の context を失った`}):a}catch(e){return{ok:!1,reason:`積みの計算に失敗した: ${String(e)}`}}}function Pp(e,t,n,r){let{gl:i}=e,a=n.candidates,{width:o,height:s}=a,c=i.getParameter(i.MAX_TEXTURE_SIZE);if(o>c||s>c)return{ok:!1,reason:`候補の場が MAX_TEXTURE_SIZE(${c})を越える`};let l=Bd(n),u=Math.min(Zf,c),d=Math.ceil(r/u),f=l.nbr.length,p=Math.max(1,Math.ceil(f/u));if(d>c||p>c)return{ok:!1,reason:`積みの点が多すぎる(${r} 点・近い点 ${f})`};let m=new Float32Array(u*d*4),h=new Int32Array(u*d*4),g=new Int32Array(u*d*4);for(let e=0;e<n.count;e+=1){let t=n.start[e],r=n.start[e+1]-t,i=l.layer[e];for(let e=t;e<t+r;e+=1){let a=n.center[e*3+2],o=Number.isFinite(a);m[4*e]=n.center[e*3],m[4*e+1]=n.center[e*3+1],m[4*e+2]=o?a:0,m[4*e+3]=+!!o,h[4*e]=l.candPair[e],h[4*e+1]=l.candPx[e],h[4*e+2]=l.candPy[e],h[4*e+3]=i,g[4*e]=t,g[4*e+1]=r,g[4*e+2]=l.nbrStart[e],g[4*e+3]=l.nbrStart[e+1]-l.nbrStart[e]}}let _=new Int32Array(u*p);_.set(l.nbr);let v=[],y=e=>{if(!e)throw Error(`texture が作れない`);return v.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let c=y($(i,i.R32I,o,s,i.RED_INTEGER,i.INT,a.pair)),f=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,m)),v=y($(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,h)),b=y($(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,g)),x=y($(i,i.R32I,u,p,i.RED_INTEGER,i.INT,_)),S=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),C=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),w=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,t.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let T=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=i.checkFramebufferStatus(i.FRAMEBUFFER);return i.viewport(0,0,u,d),t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},E=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},D=()=>i.drawArrays(i.TRIANGLES,0,3),O=T(S);if(O)return{ok:!1,reason:O};if(i.useProgram(t.squash.program),E(t.squash,0,`uPtF`,f),E(t.squash,1,`uPtI`,v),E(t.squash,2,`uPair`,c),i.uniform1i(t.squash.loc(`uPW`),u),i.uniform1i(t.squash.loc(`uP`),r),i.uniform2i(t.squash.loc(`uSize`),o,s),i.uniform1f(t.squash.loc(`uScale`),a.scale),i.uniform1f(t.squash.loc(`uTwoR`),Number.isFinite(l.twoR)?l.twoR:0),i.uniform1f(t.squash.loc(`uQ`),l.q),i.uniform1i(t.squash.loc(`uWin`),Hd(l.twoR,a.scale)),D(),Number.isFinite(n.clearance))for(let e=1;e<=l.maxLayer;e+=1){if(O=T(w),O||(i.useProgram(t.sample.program),E(t.sample,0,`uPtF`,f),E(t.sample,1,`uPtI`,v),E(t.sample,2,`uPtJ`,b),E(t.sample,3,`uNbr`,x),E(t.sample,4,`uSL`,S),i.uniform1i(t.sample.loc(`uPW`),u),i.uniform1i(t.sample.loc(`uP`),r),i.uniform1i(t.sample.loc(`uLayer`),e),i.uniform1f(t.sample.loc(`uClear`),n.clearance),D(),O=T(C),O))return{ok:!1,reason:O};i.useProgram(t.hull.program),E(t.hull,0,`uPtI`,v),E(t.hull,1,`uPtJ`,b),E(t.hull,2,`uSL`,S),E(t.hull,3,`uSample`,w),i.uniform1i(t.hull.loc(`uPW`),u),i.uniform1i(t.hull.loc(`uP`),r),i.uniform1i(t.hull.loc(`uLayer`),e),D();let a=S;S=C,C=a}if(O=T(S),O)return{ok:!1,reason:O};let k=new Float32Array(u*d*4);if(i.readPixels(0,0,u,d,i.RGBA,i.FLOAT,k),i.isContextLost())return{ok:!1,reason:`積みの WebGL の context を失った`};let A=i.getError();if(A!==i.NO_ERROR)return{ok:!1,reason:`積みの WebGL の誤り(0x${A.toString(16)})`};let j=new Float32Array(r),M=new Float32Array(r);for(let e=0;e<r;e+=1){let t=k[4*e],n=k[4*e+1];j[e]=Number.isFinite(t)?t:1,M[e]=Number.isFinite(n)&&n>0?n:0}for(let e=0;e<n.count;e+=1)n.start[e+1]<=n.start[e]||(M[n.start[e]]=0,M[n.start[e+1]-1]=0);return{ok:!0,s:j,lift:M,layer:l.layer,undetermined:l.undetermined}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of v)i.deleteTexture(e)}}}function Fp(e,t){let n=Math.max(0,Math.floor(e.width)||0),r=Math.max(0,Math.floor(e.height)||0);if(n>bf||r>bf)return{ok:!1,reason:`raster が大きすぎる(${n}×${r})`};let i=Ip();if(!i.ok)return{ok:!1,reason:i.reason};try{let n=gc(e,t,i.kernels);return i.lost()?{ok:!1,reason:`当てはめの WebGL の context を失った`}:n}finally{i.dispose()}}function Ip(){let e;try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Mf();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}if(e=Q,!e.fit){let t=e;if(e.fit=Af(t,()=>ef(t.gl,e=>Ef(t,xf,e))),!e.fit)return{ok:!1,reason:`当てはめの shader が作れない`}}}catch(e){return{ok:!1,reason:`当てはめの WebGL の用意に失敗した: ${String(e)}`}}let t=e,n=t.fit;if(!n)return{ok:!1,reason:`当てはめの shader が無い`};let r;try{r=ff(t.gl,n,t.vao)}catch(e){return{ok:!1,reason:`当てはめの kernels が作れない: ${String(e)}`}}return{ok:!0,kernels:r.kernels,dispose:r.dispose,lost:()=>t.gl.isContextLost()?(t.lost=!0,Q===t&&(Q=null),!0):!1,work:r.work}}var Lp=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
precision highp isampler2D;
uniform usampler2D uMask;
uniform isampler2D uDirQ;
uniform ivec2 uSize;
uniform int uMaxSteps;
out vec4 o;
bool inCell(ivec2 v) {
  if (v.x < 0 || v.y < 0) return false;
  ivec2 i = v / ${_f};
  return i.x < uSize.x && i.y < uSize.y && texelFetch(uMask, i, 0).r != 0u;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 k = texelFetch(uDirQ, p, 0).xy;
  if (texelFetch(uMask, p, 0).r == 0u || (k.x == 0 && k.y == 0)) { o = vec4(-1.0, 0.0, 0.0, 1.0); return; }
  ivec2 c = p * ${_f} + ${_f/2};
  float sum = 0.0;
  for (int side = 0; side < 2; side++) {
    int sg = side == 0 ? 1 : -1;
    int n = 0;
    for (int m = 0; m < uMaxSteps; m++) {
      if (!inCell(c + sg * k * (n + 1))) break;
      n++;
    }
    sum += float(n) * ${hf.toFixed(2)} + ${(hf/2).toFixed(3)};
  }
  o = vec4(sum, 0.0, 0.0, 1.0);
}`;function Rp(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,across:new Float32Array};if(n>bf||r>bf)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};if(t.length<2*n*r)return{ok:!1,reason:`向きの場の大きさが mask と合わない`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Mf();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let n=Q;if(!n.across&&(n.across=Ef(n,xf,Lp),!n.across))return{ok:!1,reason:`横切る長さの shader が作れない`};let r=zp(n,n.across,e,t);return n.gl.isContextLost()?(n.lost=!0,Q===n&&(Q=null),{ok:!1,reason:`横切る長さの WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`横切る長さの計算に失敗した: ${String(e)}`}}}function zp(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=[],l=e=>{if(!e)throw Error(`texture が作れない`);return c.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=a*o,c=new Uint8Array(s);for(let e=0;e<s;e+=1)c[e]=n.data[e]===0?0:1;let u=vf(n,r),d=l($(i,i.R8UI,a,o,i.RED_INTEGER,i.UNSIGNED_BYTE,c)),f=l($(i,i.RG32I,a,o,i.RG_INTEGER,i.INT,u)),p=l($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,p,0);let m=i.checkFramebufferStatus(i.FRAMEBUFFER);if(m!==i.FRAMEBUFFER_COMPLETE)return{ok:!1,reason:`framebuffer が COMPLETE でない(0x${m.toString(16)})`};i.viewport(0,0,a,o),i.useProgram(t.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,d),i.uniform1i(t.loc(`uMask`),0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,f),i.uniform1i(t.loc(`uDirQ`),1),i.uniform2i(t.loc(`uSize`),a,o),i.uniform1i(t.loc(`uMaxSteps`),gf(a,o)),i.drawArrays(i.TRIANGLES,0,3);let h=new Float32Array(4*s);if(i.readPixels(0,0,a,o,i.RGBA,i.FLOAT,h),i.isContextLost())return{ok:!1,reason:`横切る長さの WebGL の context を失った`};let g=i.getError();if(g!==i.NO_ERROR)return{ok:!1,reason:`横切る長さの WebGL の誤り(0x${g.toString(16)})`};let _=new Float32Array(s);for(let e=0;e<s;e+=1)_[e]=h[4*e];return{ok:!0,across:_}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of c)i.deleteTexture(e)}}}var Bp=/^[0-9a-f]{5}$/,Vp=/modif/i,Hp=e=>({ok:!1,reason:e}),Up=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Wp=e=>{if(!Up(e))return Hp(`not an object`);if(e.v!==1)return Hp(`v is not 1`);if(typeof e.cp!=`string`||!Bp.test(e.cp))return Hp(`cp is not 5 lowercase hex digits`);if(e.form!==`base`&&e.form!==`Insatsu`)return Hp(`bad form`);if(!Array.isArray(e.s)||e.s.length===0)return Hp(`s is not a non-empty array`);if(e.n!==e.s.length)return Hp(`n does not match s.length`);if(typeof e.license!=`string`)return Hp(`license is not a string`);if(!e.license.includes(`https://creativecommons.org/licenses/by-sa/3.0/`))return Hp(`license lacks the CC BY-SA 3.0 URI`);if(!e.license.includes(`KanjiVG, © Ulrich Apel, http://kanjivg.tagaini.net`))return Hp(`license lacks the KanjiVG attribution`);if(!Vp.test(e.license))return Hp(`license lacks the notice of modification`);let t=[];for(let n=0;n<e.s.length;n++){let r=e.s[n];if(!Up(r))return Hp(`s[${n}] is not an object`);if(typeof r.t!=`string`)return Hp(`s[${n}].t is not a string`);let i=r.c;if(!Array.isArray(i))return Hp(`s[${n}].c is not an array`);if(i.length<8||(i.length-2)%6!=0)return Hp(`s[${n}].c length ${i.length} is not 2+6k (k>=1)`);if(!i.every(e=>typeof e==`number`&&Number.isInteger(e)))return Hp(`s[${n}].c has a non-integer`);t.push({t:r.t,c:[...i]})}return{ok:!0,char:{v:1,cp:e.cp,form:e.form,n:t.length,s:t,license:e.license}}},Gp=e=>{let t=[];for(let[n,r]of e)for(let e=n;e<=r;e++)t.push(e);return t},Kp=`r20260714`,qp=e=>e>=65024&&e<=65039||e>=917760&&e<=917999,Jp;function Yp(e){Jp??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of Jp.segment(e)){let e=[...n].map(e=>e.codePointAt(0)).filter(e=>!qp(e));e.length!==0&&t.push(e.length===1?e[0]:null)}return t}var Xp=e=>e.toString(16).padStart(5,`0`),Zp=(e,t)=>{try{return Promise.resolve(e(t))}catch(e){return Promise.reject(e)}};async function Qp(e,t){try{let n=await Zp(e,`${t}index.json`);if(!n.ok)return null;let r=await n.json();if(typeof r!=`object`||!r)return null;let i=r.ranges;if(!Array.isArray(i))return null;for(let e of i)if(!Array.isArray(e)||e.length!==2||!e.every(e=>Number.isSafeInteger(e)))return null;return new Set(Gp(i))}catch{return null}}async function $p(e,t,n){try{let r=await Zp(e,`${t}${Xp(n)}.json`);if(!r.ok)return`load-failed`;let i=Wp(await r.json());return i.ok&&i.char.cp===Xp(n)?i.char:`load-failed`}catch{return`load-failed`}}function em(e,t=`./kanjivg/`){let n,r=new Map;return async i=>{let a=new Map;try{let o=[...new Set(i)],s=n??=Qp(e,t),c=await s;c===null&&n===s&&(n=void 0),await Promise.all(o.map(async n=>{if(c===null){a.set(n,`load-failed`);return}if(!c.has(n)){a.set(n,`no-data`);return}let i=r.get(n);if(!i){let a=$p(e,t,n);i=a,r.set(n,a),a.then(e=>{e===`load-failed`&&r.get(n)===a&&r.delete(n)})}a.set(n,await i)}))}catch{}for(let e of i)a.has(e)||a.set(e,`load-failed`);return a}}var tm=127;function nm(e){return{inside:()=>!1,bounds:{x:0,y:0,w:0,h:0},mask:{width:0,height:0,scale:e,data:new Uint8Array},alphaGrid:{width:0,height:0,scale:e,alpha:new Uint8Array}}}function rm(e,t){let n=e.canvas.width,r=e.canvas.height;if(n===0||r===0)return nm(t);let i=e.getImageData(0,0,n,r).data,a=new Uint8Array(n*r),o=new Uint8Array(n*r),s=n,c=r,l=-1,u=-1;for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;o[r]=i[r*4+3],o[r]<=tm||(a[r]=1,s=Math.min(s,t),c=Math.min(c,e),l=Math.max(l,t),u=Math.max(u,e))}let d=(e,a)=>{let o=Math.floor(e*t),s=Math.floor(a*t);return o<0||o>=n||s<0||s>=r?!1:i[(s*n+o)*4+3]>tm},f={width:n,height:r,scale:t,data:a},p={width:n,height:r,scale:t,alpha:o};return l<s||u<c?{inside:d,bounds:{x:0,y:0,w:0,h:0},mask:f,alphaGrid:p}:{inside:d,mask:f,alphaGrid:p,bounds:{x:s/t,y:c/t,w:(l-s+1)/t,h:(u-c+1)/t}}}function im(){let e=document.createElement(`canvas`),t=document.documentElement?.lang;return t&&(e.lang=t),e}var am;function om(e,t,n,r,i){am??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let a=e.canvas.width,o=e.canvas.height,s=[],c=``;for(let{segment:l}of am.segment(t)){let t=new Uint8Array(a*o),u=e.measureText(c).width;e.save(),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,a,o),e.restore(),e.fillText(l,n+u,r);let d=e.getImageData(0,0,a,o).data;for(let e=0;e<t.length;e+=1)d[e*4+3]>tm&&(t[e]=1);s.push({text:l,mask:{width:a,height:o,scale:i,data:t}}),c+=l}return s}async function sm(e,t,n,r){await document.fonts.load(t);let i=im(),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)throw Error(`2D canvas context is unavailable`);a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`;let o=a.measureText(e),s=o.actualBoundingBoxLeft,c=o.actualBoundingBoxAscent,l=s+o.actualBoundingBoxRight,u=c+o.actualBoundingBoxDescent;if(l===0||u===0){let t=nm(n);return r?.glyphs===!0&&(am??=new Intl.Segmenter(void 0,{granularity:`grapheme`}),t.glyphs=[...am.segment(e)].map(({segment:e})=>({text:e,mask:{width:0,height:0,scale:n,data:new Uint8Array}}))),t}i.width=Math.ceil(l*n),i.height=Math.ceil(u*n),a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`,a.scale(n,n),a.fillText(e,s,c);let d=rm(a,n);return r?.glyphs===!0&&(d.glyphs=om(a,e,s,c,n)),d}function cm(e,t,n,r=`machine`){let i=e.length,a=()=>({order:Int32Array.from({length:i},(e,t)=>t),starts:Int32Array.from({length:i+1},(e,t)=>t)});if(i<=1||!Number.isFinite(t)||!Number.isFinite(n)||!(n>0))return a();let o=Math.sin(t),s=Math.cos(t),c=Math.cos(t),l=-Math.sin(t),u=new Float64Array(i),d=1/0;for(let t=0;t<i;t+=1){let{a:n}=e[t];u[t]=o*n.x+s*n.y,u[t]<d&&(d=u[t])}if(!Number.isFinite(d))return a();let f=new Float64Array(i),p=new Float64Array(i),m=new Map,h=new Int32Array(i);for(let t=0;t<i;t+=1){let{a:r,b:i}=e[t],a=c*r.x+l*r.y,o=c*i.x+l*i.y;f[t]=Math.min(a,o),p[t]=Math.max(a,o);let s=Math.round((u[t]-d)/n);h[t]=s;let g=m.get(s);g?g.push(t):m.set(s,[t])}let g=Int32Array.from({length:i},(e,t)=>t),_=e=>{for(;g[e]!==e;)g[e]=g[g[e]],e=g[e];return e},v=Array.from({length:i},()=>[]),y=Array.from({length:i},()=>[]);for(let[e,t]of m){let n=m.get(e+1);if(n){for(let e of t)for(let t of n)if(f[e]<p[t]&&f[t]<p[e]){v[e].push(t),y[t].push(e);let n=_(e),r=_(t);n!==r&&(g[n]=r)}}}let b=new Map,x=[];for(let t=0;t<i;t+=1){let n=_(t),r=b.get(n);r||(r={members:[],x0:1/0,x1:-1/0,y0:1/0},b.set(n,r),x.push(r));let{a:i,b:a}=e[t];r.members.push(t),r.x0=Math.min(r.x0,i.x,a.x),r.x1=Math.max(r.x1,i.x,a.x),r.y0=Math.min(r.y0,i.y,a.y)}let S=x.length,C=Int32Array.from({length:S},(e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e};for(let e=0;e<S;e+=1)for(let t=e+1;t<S;t+=1){let n=x[e],r=x[t],[i,a]=n.x1-n.x0<=r.x1-r.x0?[n,r]:[r,n],o=(i.x0+i.x1)/2;if(o>=a.x0&&o<=a.x1){let n=w(e),r=w(t);n!==r&&(C[n]=r)}}let T=new Map;for(let e=0;e<S;e+=1){let t=w(e);T.set(t,Math.min(T.get(t)??1/0,x[e].x0))}let E=x.map((e,t)=>({c:e,p:t,g:w(t)}));E.sort((e,t)=>{if(e.g!==t.g){let n=T.get(e.g)-T.get(t.g);return n===0?e.g-t.g:n}return e.c.y0-t.c.y0||e.c.x0-t.c.x0||e.p-t.p});let D=um(i,v,y),O=new Int32Array(i),k=[0],A=0;for(let{c:e}of E)for(let t of dm(e.members,D,h,v,y))A=lm(t,r,O,A),k.push(A);return{order:O,starts:Int32Array.from(k)}}function lm(e,t,n,r){let i=e.length;if(t===`hand`){let t=Math.floor((i-1)/2);for(let i=t;i>=0;--i)n[r++]=e[i];for(let a=t+1;a<i;a+=1)n[r++]=e[a]}else for(let t of e)n[r++]=t;return r}function um(e,t,n){let r=new Int32Array(e).fill(-1),i=[],a=e=>n[e].length===1&&t[n[e][0]].length===1;for(let o=0;o<e;o+=1){if(r[o]>=0)continue;let e=o;for(;a(e);)e=n[e][0];let s=i.length,c=[],l=e;for(;r[l]=s,c.push(l),t[l].length===1;){let e=t[l][0];if(n[e].length!==1)break;l=e}i.push(c)}return{of:r,lines:i}}function dm(e,t,n,r,i){let a=[],o=new Set,s=[...new Set(e.map(e=>t.of[e]))],c=(e,n)=>i[e].some(e=>t.of[e]===n)||r[e].some(e=>t.of[e]===n),l=(e,n)=>{let r=t.lines[e];a.push(n===r[0]?r:[...r].reverse()),o.add(e)},u=e=>{let n=t.lines[e];return n.length===1?[n[0]]:[n[0],n[n.length-1]]},d=(e,t)=>{let r=e[0];for(let i of e){let e=Math.abs(n[i]-n[t]),a=Math.abs(n[r]-n[t]);(e<a||e===a&&i<r)&&(r=i)}return r},f=t.of[e[0]];for(l(f,e[0]);o.size<s.length;){let e=a[a.length-1],p=e[e.length-1],m=-1,h=-1;for(let e of t.lines[f])for(let n of[...i[e],...r[e]]){let e=t.of[n];if(e===f||o.has(e))continue;let r=d(u(e).filter(e=>c(e,f)),p);(m<0||r<h)&&(m=e,h=r)}if(m<0)for(let e of s){if(o.has(e))continue;let t=d(u(e),p);if(m<0){m=e,h=t;continue}let r=Math.abs(n[t]-n[p]),i=Math.abs(n[h]-n[p]);(r<i||r===i&&t<h)&&(m=e,h=t)}l(m,h),f=m}return a}var fm=1.5,pm=1-1e-9,mm=.5,hm=.05,gm=.02,_m=.1,vm=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);function ym(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(n+l*o),t-(r+l*s))}function bm(e,t){let n=(e,t)=>e.x===t.x&&e.y===t.y;if(n(e.a,t.a)||n(e.a,t.b)||n(e.b,t.a)||n(e.b,t.b))return!1;let r=vm(t.a.x,t.a.y,t.b.x,t.b.y,e.a.x,e.a.y),i=vm(t.a.x,t.a.y,t.b.x,t.b.y,e.b.x,e.b.y),a=vm(e.a.x,e.a.y,e.b.x,e.b.y,t.a.x,t.a.y),o=vm(e.a.x,e.a.y,e.b.x,e.b.y,t.b.x,t.b.y);if((r>0&&i<0||r<0&&i>0)&&(a>0&&o<0||a<0&&o>0))return!0;let s=1e-9,c=(e,t,n,r)=>Math.abs(r)<=s&&Math.min(t.x,n.x)-s<=e.x&&e.x<=Math.max(t.x,n.x)+s&&Math.min(t.y,n.y)-s<=e.y&&e.y<=Math.max(t.y,n.y)+s;return c(e.a,t.a,t.b,r)||c(e.b,t.a,t.b,i)||c(t.a,e.a,e.b,a)||c(t.b,e.a,e.b,o)}function xm(e,t){return bm(e,t)?0:Math.min(ym(e.a.x,e.a.y,t.a.x,t.a.y,t.b.x,t.b.y),ym(e.b.x,e.b.y,t.a.x,t.a.y,t.b.x,t.b.y),ym(t.a.x,t.a.y,e.a.x,e.a.y,e.b.x,e.b.y),ym(t.b.x,t.b.y,e.a.x,e.a.y,e.b.x,e.b.y))}var Sm=class{cell;gw;gh;cells;mark=[];stamp=0;constructor(e,t,n){this.cell=e,this.gw=t,this.gh=n,this.cells=Array.from({length:t*n},()=>[])}ix(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gw?this.gw-1:t}iy(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gh?this.gh-1:t}add(e,t,n,r,i){let a=this.ix(t),o=this.ix(r),s=this.iy(n),c=this.iy(i);for(let t=s;t<=c;t+=1)for(let n=a;n<=o;n+=1)this.cells[t*this.gw+n].push(e)}some(e,t,n,r,i){this.stamp+=1;let a=this.ix(e),o=this.ix(n),s=this.iy(t),c=this.iy(r);for(let e=s;e<=c;e+=1)for(let t=a;t<=o;t+=1)for(let n of this.cells[e*this.gw+t])if(this.mark[n]!==this.stamp&&(this.mark[n]=this.stamp,i(n)))return!0;return!1}};function Cm(e,t){let n=e.length,r=new Uint8Array(n);r[0]=1,r[n-1]=1;let i=[[0,n-1]];for(;i.length>0;){let[n,a]=i.pop(),o=-1,s=-1;for(let t=n+1;t<a;t+=1){let r=ym(e[t].x,e[t].y,e[n].x,e[n].y,e[a].x,e[a].y);r>s&&(s=r,o=t)}o>=0&&s>t&&(r[o]=1,i.push([o,a],[n,o]))}let a=[];for(let e=0;e<n;e+=1)r[e]&&a.push(e);return a}var wm=()=>({stitches:[],order:new Int32Array,starts:Int32Array.of(0)});function Tm(e,t,n){let{width:r,height:i,scale:a,data:o}=e,s=n.pitch;if(!(s>0)||!Number.isFinite(s)||!(r>0)||!(i>0)||!(a>0)||!Number.isFinite(a))return wm();let c=n.strokes;if(c===void 0)return Om(e,t,n,e=>o[e]===1,{x0:0,y0:0,x1:r-1,y1:i-1},null,!1,null);let l=n.hidden,u=n.hiddenDir,d=new Map,f=(e,t,n)=>{let r=d.get(e);r===void 0?d.set(e,{x0:t,y0:n,x1:t,y1:n}):(t<r.x0&&(r.x0=t),t>r.x1&&(r.x1=t),r.y1=n)};for(let e=0;e<i;e+=1)for(let t=0;t<r;t+=1){let n=e*r+t;if(o[n]!==1)continue;let i=c[n];if(i>=0&&f(i,t,e),l!==void 0){let r=l[n];r>=0&&r!==i&&f(r,t,e)}}let p=n.strokePhase;if(d.size===0)return{...wm(),strokeOf:new Int32Array,...p?{stitchKind:new Uint8Array,lattices:[]}:{}};let m=[],h=[],g=[0],_=[],v=[],y=[];for(let r of[...d.keys()].sort((e,t)=>e-t)){let i=l===void 0?e=>o[e]===1&&c[e]===r:e=>o[e]===1&&(c[e]===r||l[e]===r),a=l!==void 0&&u!==void 0?e=>o[e]===1&&l[e]===r:null,s=d.get(r),f=p&&n.strokeDir?Dm(e,t,n,p,n.strokeDir,c,l,r,s):null;f&&y.push(f.lattice);let b=Om(e,t,n,i,s,a===null?null:{dir:u,at:a},!0,f),x=m.length;for(let e of b.stitches)m.push(e),_.push(r);if(p)for(let e=0;e<b.stitches.length;e+=1)v.push(b.stitchKind?b.stitchKind[e]:0);for(let e=0;e<b.order.length;e+=1)h.push(b.order[e]+x);for(let e=1;e<b.starts.length;e+=1)g.push(b.starts[e]+x)}let b={stitches:m,order:Int32Array.from(h),starts:Int32Array.from(g),strokeOf:Int32Array.from(_)};return p&&(b.stitchKind=Uint8Array.from(v),b.lattices=y),b}var Em=e=>Number.isFinite(e)?e:NaN;function Dm(e,t,n,r,i,a,o,s,c){let{width:l,scale:u,data:d}=e;if(2*s+1>=i.length)return null;let f=i[2*s],p=i[2*s+1],m=Math.hypot(f,p);if(!(m>0)||!Number.isFinite(m))return null;let h={x:f/m,y:p/m},g={x:-h.y,y:h.x},_=-1,v=NaN,y=NaN;for(let e=c.y0;e<=c.y1;e+=1)for(let n=c.x0;n<=c.x1;n+=1){let r=e*l+n;if(d[r]!==1)continue;if(o!==void 0&&o[r]===s)return null;if(a[r]!==s)continue;if(n>=t.width||e>=t.height)return null;let i=2*(e*t.width+n),c=t.dir[i],u=t.dir[i+1];if(_<0){_=r,v=c,y=u;let e=Math.hypot(c,u);if(!(e>0)||!Number.isFinite(e)||Math.abs(c/e*g.x+u/e*g.y)>1e-6)return null}else if(!Object.is(c,v)||!Object.is(u,y))return null}if(_<0)return null;let b=n.pitch,x=r.edgeInset,S=r.spread,C=r.moments,w=7*s,T=e=>{if(w+6>=C.length)return null;let t=Em(C[w]),n=w+(e>0?4:1),r=Em(C[n]),i=Em(C[n+1]),a=Em(C[n+2]);if(!(r>0))return null;let o=i/r;if(!(Math.sqrt(Math.max(0,a/r-o*o))<=S*b))return null;let s=t+o-e*.5/u+e*x*b;return Number.isFinite(s)?{N:r,c:s}:null},E=T(1),D=T(-1),O=NaN,k=b;if(E&&D){let e=D.c-E.c;if(e>0){let t=e/Math.ceil(e/b);t>0&&Number.isFinite(t)&&1-t/b<=r.stretch&&(O=E.c,k=t)}}if(!Number.isFinite(O)&&(E||D)&&(O=(E&&D?E.N>=D.N?E:D:E??D).c),!Number.isFinite(O)){let e=_%l,t=(_-e)/l;O=(e+.5)/u*g.x+(t+.5)/u*g.y}return{lattice:{stroke:s,nx:g.x,ny:g.y,c0:O,pitch:k},d:h,phase:r}}function Om(e,t,n,r,i,a,o,s){let{width:c,height:l,scale:u}=e,d=n.pitch,f=s?s.lattice.pitch:d,p=n.style??`machine`,m=n.step>0&&Number.isFinite(n.step)?n.step:.5,h=n.tol>0?n.tol:0,g=n.stop*d>0?n.stop*d:0,_=n.turn,v=n.split>=0?n.split*d:n.split<0?0:1/0,y=Number.isFinite(n.angle)?{x:Math.cos(n.angle),y:-Math.sin(n.angle)}:{x:1,y:0},b=(e,t)=>{let n=Math.floor(e*u),i=Math.floor(t*u);return n>=0&&n<c&&i>=0&&i<l&&r(i*c+n)},x=s?s.d:null,S=(e,n,i)=>{if(x!==null)return x;let s=Math.floor(e*u),d=Math.floor(n*u);if(o&&!(s>=0&&s<c&&d>=0&&d<l&&s<t.width&&d<t.height&&r(d*c+s)))return i;if(s>=0&&s<t.width&&d>=0&&d<t.height){let e=2*(d*t.width+s),n=a!==null&&s<c&&d<l&&a.at(d*c+s)?a.dir:t.dir,r=n[e],i=n[e+1],o=Math.hypot(r,i);if(o>0&&Number.isFinite(o))return{x:r/o,y:i/o}}return y},C=(e,t)=>e.x*t.x+e.y*t.y<0?{x:-e.x,y:-e.y}:e,w=c/u,T=l/u,E=f,D=Math.max(1,Math.min(4096,Math.ceil(w/E)+1)),O=Math.max(1,Math.min(4096,Math.ceil(T/E)+1)),k=new Sm(Math.max(E,w/D,T/O),D,O),A=[],j=[],M=[],N=+!!s,P=e=>{let t=A.length;return A.push(e),j.push(-1),M.push(N),k.add(t,Math.min(e.a.x,e.b.x),Math.min(e.a.y,e.b.y),Math.max(e.a.x,e.b.x),Math.max(e.a.y,e.b.y)),t},F=(e,t,n)=>k.some(e-n,t-n,e+n,t+n,r=>{let{a:i,b:a}=A[r];return ym(e,t,i.x,i.y,a.x,a.y)<n}),I=(e,t)=>{let n=Math.hypot(t.x-e.x,t.y-e.y);if(!(n>0))return!1;let r=Math.ceil(n/m);for(let n=1;n<r;n+=1){let i=n/r;if(!b(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i))return!1}let i={a:e,b:t},a=1e-9;return!k.some(Math.min(e.x,t.x)-a,Math.min(e.y,t.y)-a,Math.max(e.x,t.x)+a,Math.max(e.y,t.y)+a,e=>bm(i,A[e]))},ee=Math.ceil(4*(w+T)/m)+16,L=Math.PI/2*g+2*m,R=new Sm(k.cell,D,O),z=[],B=[],V=[],H=(e,t)=>{let n=B.length;B.push(e),V.push(t);let r=Math.min(D-1,Math.max(0,Math.floor(e.x/R.cell))),i=Math.min(O-1,Math.max(0,Math.floor(e.y/R.cell)));R.cells[i*D+r].push(n),z.push(i*D+r)},te=()=>{for(let e of z)R.cells[e].length=0;z.length=0,B.length=0,V.length=0},U=(e,t)=>R.some(e.x-g,e.y-g,e.x+g,e.y+g,n=>{if(Math.abs(V[n]-t)<=L)return!1;let r=B[n];return Math.hypot(r.x-e.x,r.y-e.y)<g}),W=(e,t,n)=>{let r={x:n*t.x,y:n*t.y},i=[],a=e,o=r;for(let e=0;e<ee;e+=1){let t=C(S(a.x,a.y,o),o),s=a.x+.5*m*t.x,c=a.y+.5*m*t.y,l=C(S(s,c,t),t),u=Math.max(-1,Math.min(1,l.x*r.x+l.y*r.y));if(Math.acos(u)>_)break;let d={x:a.x+m*l.x,y:a.y+m*l.y};if(!b(d.x,d.y)){let e=0,t=1;for(let n=0;n<64&&(t-e)*m>h;n+=1){let n=(e+t)/2;b(a.x+m*l.x*n,a.y+m*l.y*n)?e=n:t=n}e>0&&i.push({x:a.x+m*l.x*e,y:a.y+m*l.y*e});break}let f=n*(e+1)*m;if(g>0&&(F(d.x,d.y,g)||U(d,f)))break;i.push(d),H(d,f),a=d,o=l}return i},ne=[],G=(e,t)=>{let n=A[e],r=fm*f;return k.some(Math.min(n.a.x,n.b.x)-r,Math.min(n.a.y,n.b.y)-r,Math.max(n.a.x,n.b.x)+r,Math.max(n.a.y,n.b.y)+r,i=>i!==e&&j[i]===t&&xm(n,A[i])<=r)},re=(e,t)=>{let n=ne.length-1,r=e;t||n<0?n=-1:G(e[0],n)||(G(e[e.length-1],n)?r=[...e].reverse():n=-1),n<0&&(ne.push([]),n=ne.length-1);for(let e of r)j[e]=n,ne[n].push(e)},K=(e,t)=>{let r=S(e.x,e.y,y);H(e,0);let i=W(e,r,1),a=W(e,r,-1);te();let o=[...a.reverse(),e,...i];if(o.length<2)return[];let s=o.length,c,l=I(o[0],o[s-1]);if(l)c=[[0,s-1]];else if(Number.isFinite(v)){let e=Cm(o,v);c=e.slice(1).map((t,n)=>[e[n],t])}else c=[];let u=[],d=[],f=t,p=()=>{d.length!==0&&(re(d,f),f=!1,d=[])};for(let[e,t]of c){let r=o[e],i=o[t];if(Math.hypot(i.x-r.x,i.y-r.y)<n.minLen||!(l||I(r,i))){p();continue}let a=P({a:r,b:i});u.push(a),d.push(a)}return p(),u};function*ie(e,t,n){let r=(e.length-1)/2,i=[...e.keys()].sort((e,t)=>Math.abs(e-r)-Math.abs(t-r)||e-t);for(let r of i){let{a:i,b:a}=A[e[r]],o=Math.hypot(a.x-i.x,a.y-i.y),s=-(a.y-i.y)/o,c=(a.x-i.x)/o,l=n?s*n.x+c*n.y<0?-1:1:t;s*=l,c*=l;let u=Math.max(m,o/64),d=Math.floor(o/2/u);for(let e=0;e<=2*d;e+=1){let t=.5+(e%2==1?1:-1)*Math.ceil(e/2)*u/o,n={x:i.x+(a.x-i.x)*t,y:i.y+(a.y-i.y)*t};yield{c:oe({x:n.x+f*s,y:n.y+f*c}),base:n}}}}let q=e=>b(e.x,e.y)&&!F(e.x,e.y,f*pm),ae=s?s.lattice:null,oe=e=>{if(ae===null)return e;let t=e.x*ae.nx+e.y*ae.ny,n=ae.c0+Math.round((t-ae.c0)/ae.pitch)*ae.pitch-t;return{x:e.x+n*ae.nx,y:e.y+n*ae.ny}},J=(e,t,n)=>{let r=e,i=null,a=0,o=n;for(;;){let e=[],n=null;for(let{c:a,base:s}of ie(r,t,i))if(q(a)&&(e=K(a,o),e.length>0)){n={x:a.x-s.x,y:a.y-s.y};break}if(e.length===0)return a;o=!1,a+=e.length,r=e,i=n}};function se(t){let n=t.lattice,a=n.nx,o=n.ny,s=1/0,f=-1/0;for(let e=0;e<A.length;e+=1){if(M[e]!==1)continue;let{a:t,b:n}=A[e],r=t.x*a+t.y*o,i=n.x*a+n.y*o;s=Math.min(s,r,i),f=Math.max(f,r,i)}if(!(f>=s))return;let p=t.phase.tipGap*d,m=t.phase.edgeInset*d,_=t.phase.tipStop*d;if(!(p>=0)||!Number.isFinite(m))return;let v=.5*d,y=Math.min(3*d,w+T),x=(t,n)=>{let r=Math.floor(t*u),i=Math.floor(n*u);return!(r>=0&&r<c&&i>=0&&i<l&&e.data[i*c+r]===1)},S=g;N=3;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=(t+.5)/u,i=(e+.5)/u,l=n*a+i*o,d=l>f+v?1:l<s-v?-1:0;if(d===0||F(n,i,p))continue;let C=NaN;for(let e=hm;e<=y;e+=hm){let t=n+d*e*a,r=i+d*e*o;if(!b(t,r)){x(t,r)&&(C=e);break}}if(!Number.isFinite(C))continue;let w=C-hm,T=C;for(let e=0;e<64&&T-w>Math.max(h,1e-9);e+=1){let e=(w+T)/2;b(n+d*e*a,i+d*e*o)?w=e:T=e}let E=!1;for(let e=hm;e<=y;e+=hm){let t=n-d*e*a,r=i-d*e*o;if(!b(t,r))break;if(F(t,r,gm)){E=!0;break}}if(!E)continue;let D=d>0?f:s,O=l+d*T;g=_>0?_:0;for(let e=0;;e+=1){let t=O-d*(m+e*_m);if(!(d*(t-D)>=v))break;let r={x:n+(t-l)*a,y:i+(t-l)*o};if(b(r.x,r.y)&&K(r,!0).length>0)break}g=S}}let ce=s?mm:pm;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=oe({x:(t+.5)/u,y:(e+.5)/u});if(s&&!b(n.x,n.y)||F(n.x,n.y,f*ce))continue;let i=K(n,!0);i.length!==0&&J(i,-1,J(i,1,!1)>0)}if(s){N=2;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n={x:(t+.5)/u,y:(e+.5)/u};F(n.x,n.y,d*pm)||K(n,!0)}s.phase.tipFill&&se(s)}let le=new Int32Array(A.length),ue=[0],de=0;for(let e of ne)de=lm(e,p,le,de),ue.push(de);let fe={stitches:A,order:le,starts:Int32Array.from(ue)};return s&&(fe.stitchKind=Uint8Array.from(M)),fe}function km(e,t,n,r,i,a,o){let s={x:e*n.x,y:e*n.y},c=-1/0,l=1/0;for(let[e,n,u,d]of[[s.x,t.x,r,a],[s.y,t.y,i,o]]){if(Math.abs(n)<1e-15){if(e<u||e>d)return;continue}let t=(u-e)/n,r=(d-e)/n;c=Math.max(c,Math.min(t,r)),l=Math.min(l,Math.max(t,r))}return l>c?{lo:c,hi:l}:void 0}function Am(e,t){let{bounds:n}=e;if(!(n.w>0)||!(n.h>0))return[];let r=t.angle,i=t.pitch,a=t.phase,o=t.step>0?t.step:.5,s=Math.max(0,t.tol),c={x:Math.cos(r),y:-Math.sin(r)},l={x:Math.sin(r),y:Math.cos(r)},u=n.x,d=n.y,f=u+n.w,p=d+n.h;if(!(i>0)||!Number.isFinite(i))return[];let m=[l.x*u+l.y*d,l.x*f+l.y*d,l.x*u+l.y*p,l.x*f+l.y*p],h=Math.min(...m),g=Math.max(...m),_=Math.ceil((h-a)/i),v=Math.floor((g-a)/i),y=[],b=(e,t)=>({x:e*l.x+t*c.x,y:e*l.y+t*c.y});for(let n=_;n<=v;n++){let r=a+n*i,m=km(r,c,l,u,d,f,p);if(!m)continue;let h=m.hi-m.lo,g=Math.max(1,Math.ceil(h/o)),_=h/g,v=[],x=m.lo,S=b(r,x),C=e.inside(S.x,S.y),w=C?m.lo:void 0;for(let t=1;t<=g;t++){let n=t===g?m.hi:m.lo+t*_,i=b(r,n),a=e.inside(i.x,i.y);if(a!==C){let t=x,i=n,o=C,c=s>0?2*s:2**-52*Math.max(1,Math.abs(t),Math.abs(i));for(;i-t>c;){let n=(t+i)/2;if(n===t||n===i)break;let a=b(r,n);e.inside(a.x,a.y)===o?t=n:i=n}let l=(t+i)/2;a?w=l:w!==void 0&&(l>w&&v.push({lo:w,hi:l}),w=void 0)}x=n,C=a}w!==void 0&&m.hi>w&&v.push({lo:w,hi:m.hi});let T=[];for(let e of v){let n=T[T.length-1];n&&e.lo-n.hi<t.mergeGap?n.hi=e.hi:T.push({...e})}for(let e of T)e.hi-e.lo<t.minLen||y.push({a:b(r,e.lo),b:b(r,e.hi)})}return y}var jm=32768;function Mm(e){return Math.floor(e.points.length/2)}function Nm(e,t){let n=[];for(let t=0;t+1<e.length;t+=2){let r=e[t],i=e[t+1],a=n.length;a>=2&&n[a-2]===r&&n[a-1]===i||n.push(r,i)}if(t&&n.length>=4){let e=n.length;n[e-2]===n[0]&&n[e-1]===n[1]&&(n.length-=2)}if(!t||n.length===0)return n;let r=0,i=n.length/2;for(let e=0;e<i;e++){let t=(e+1)%i;r+=n[2*e]*n[2*t+1]-n[2*t]*n[2*e+1]}if(r<0){let e=[];for(let t=i-1;t>=0;t--)e.push(n[2*t],n[2*t+1]);n.splice(0,n.length,...e)}let a=0;for(let e=1;e<i;e++){let t=n[2*e+1],r=n[2*a+1];(t<r||t===r&&n[2*e]<n[2*a])&&(a=e)}if(a===0)return n;let o=[];for(let e=0;e<i;e++){let t=(a+e)%i;o.push(n[2*t],n[2*t+1])}return o}function Pm(e){let t=1/0,n=1/0;for(let r=0;r+1<e.length;r+=2)t=Math.min(t,e[r]),n=Math.min(n,e[r+1]);return[t,n,e.length>=2?e[1]:1/0,e.length>=2?e[0]:1/0]}function Fm(e,t){for(let n=0;n<e.key.length;n++){let r=e.key[n]-t.key[n];if(r!==0&&!Number.isNaN(r))return r}return e.inputIndex-t.inputIndex}function Im(e,t){let n=e.map((e,t)=>{let n=Nm(e.points,e.closed);return{line:{points:n,closed:e.closed},inputIndex:t,hole:e.hole===!0,parent:e.parent,key:Pm(n)}});if(t===`document`)return n.map(e=>e.line);let r=n.filter(e=>!e.hole).sort(Fm),i=[],a=new Set;for(let e of r){i.push(e.line);let t=n.filter(t=>t.hole&&t.parent===e.inputIndex).sort(Fm);for(let e of t)a.add(e.inputIndex),i.push(e.line)}let o=n.filter(e=>e.hole&&!a.has(e.inputIndex)).sort(Fm);for(let e of o)i.push(e.line);return i}function Lm(e){let t=[],n=[];for(let r=0;r+1<e.points.length;r+=2)t.push(e.points[r]),n.push(e.points[r+1]);e.closed&&t.length>0&&(t.push(t[0]),n.push(n[0]));let r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e]-t[e-1],n[e]-n[e-1]));return{xs:t,ys:n,cumulative:r,length:r[r.length-1]??0}}function Rm(e,t,n){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let r=n.segment;for(;r<e.cumulative.length-1&&e.cumulative[r]<t;)r++;n.segment=r;let i=e.cumulative[r]-e.cumulative[r-1],a=i>0?(t-e.cumulative[r-1])/i:0;return{x:e.xs[r-1]+a*(e.xs[r]-e.xs[r-1]),y:e.ys[r-1]+a*(e.ys[r]-e.ys[r-1])}}function zm(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<t?r=n+1:i=n}return r}function Bm(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<=t?r=n+1:i=n}return r}function Vm(e,t){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let n=Math.max(1,zm(e.cumulative,t)),r=e.cumulative[n]-e.cumulative[n-1],i=r>0?(t-e.cumulative[n-1])/r:0;return{x:e.xs[n-1]+i*(e.xs[n]-e.xs[n-1]),y:e.ys[n-1]+i*(e.ys[n]-e.ys[n-1])}}function Hm(e,t,n,r){let i=Mm(e),a={x:t.xs[n],y:t.ys[n]},o,s;if(r===0){let r=e.closed?(n-1+i)%i:n-1,a=e.closed?(n+1)%i:n+1;o={x:t.xs[r],y:t.ys[r]},s={x:t.xs[a],y:t.ys[a]}}else if(e.closed){let e=e=>(e%t.length+t.length)%t.length,i=t.cumulative[n];o=Vm(t,e(i-r)),s=Vm(t,e(i+r))}else{let e=t.cumulative[n];o=Vm(t,Math.max(0,e-r)),s=Vm(t,Math.min(t.length,e+r))}let c=a.x-o.x,l=a.y-o.y,u=s.x-a.x,d=s.y-a.y;return c===0&&l===0||u===0&&d===0?0:Math.atan2(Math.abs(c*d-l*u),c*u+l*d)*180/Math.PI}function Um(e,t,n){if(Number.isNaN(t)||t>=180)return[];let r=Lm(e),i=Mm(e),a=Number.isNaN(n)||n<0?0:n,o=+!e.closed,s=e.closed?i:Math.max(1,i-1),c=[];for(let n=o;n<s;n++){let i=Hm(e,r,n,a);i>t&&c.push({vertex:n,angle:i})}c.sort((e,t)=>t.angle-e.angle||e.vertex-t.vertex);let l=new Int32Array(i+1),u=e=>{for(let t=e+1;t<l.length;t+=t&-t)l[t]++},d=e=>{let t=0;for(let n=e;n>0;n-=n&-n)t+=l[n];return t},f=(e,t)=>e<t&&d(t)>d(e),p=r.cumulative,m=[];for(let t of c){let n=p[t.vertex],o=f(Bm(p,n-a,i),zm(p,n+a,i));if(!o&&e.closed){let e=r.length-a,t=zm(p,n-e,i),s=Bm(p,n+e,i);o=f(0,t)||f(s,i)}o||(m.push(t.vertex),u(t.vertex))}return m.sort((e,t)=>e-t)}function Wm(e,t,n,r,i,a){if(a.left<=0){a.capped=!0;return}--a.left;let o=Rm(t,r,n),s=Rm(t,i,n);(s.x!==o.x||s.y!==o.y)&&[o.x,o.y,s.x,s.y].every(Number.isFinite)&&e.push({a:o,b:s})}function Gm(e,t,n,r){let i=Mm(e),a=[t.xs[n]],o=[t.ys[n]],s=n;do s=e.closed?(s+1)%i:s+1,a.push(t.xs[s]),o.push(t.ys[s]);while(s!==r);let c=[0];for(let e=1;e<a.length;e++)c.push(c[e-1]+Math.hypot(a[e]-a[e-1],o[e]-o[e-1]));return{xs:a,ys:o,cumulative:c,length:c[c.length-1]??0}}function Km(e){let t=e.length;for(let n=0;n<e.xs.length;n+=1)t=Math.max(t,Math.abs(e.xs[n]),Math.abs(e.ys[n]));return Number.isFinite(t)?t*2**-40:0}function qm(e,t,n,r,i,a){if(!(n>0))return;let o={segment:1},s=t.length,c=n<1/0?Km(t):0;n<c&&s>0&&(a.widened=!0);let l=Math.max(n,c);if(l!==1/0||r!==1/0){if(l===1/0){if(!i)Wm(e,t,o,0,s,a);else if(r===0)for(let n=0;n<3&&!a.capped;n++)Wm(e,t,o,n*s/3,n===2?s:(n+1)*s/3,a)}else if(r===1/0)i||Wm(e,t,o,0,s,a);else if(i){let n=Math.max(r===0?3:1,Math.round(s/(l+r)));for(let i=0;i<n&&!a.capped;i++){let c=i*s/n;Wm(e,t,o,c,r===0?i===n-1?s:(i+1)*s/n:c+l*s/(n*(l+r)),a)}}else{let n=Math.max(1,Math.round((s+r)/(l+r)));if(r===0)for(let r=0;r<n&&!a.capped;r++)Wm(e,t,o,r*s/n,r===n-1?s:(r+1)*s/n,a);else{let i=s/(n*l+(n-1)*r);for(let c=0;c<n&&!a.capped;c++){let u=c===0?0:c*(l+r)*i;Wm(e,t,o,u,c===n-1?s:u+l*i,a)}}}}}function Jm(e,t,n,r,i){let a=[],o=[0],s=Number.isNaN(n)||n<0?0:n,c=Number.isNaN(r)||r<0?0:r,l={left:jm,capped:!1,widened:!1};for(let n of e){if(l.capped)break;let e=Lm(n),r=e.length,u=a.length;if(i!==void 0&&r>0&&r>=c&&t>0){let r=Um(n,i.threshold,i.window);if(n.closed&&r.length===0)qm(a,e,t,s,!0,l);else if(n.closed&&r.length===1){let i=r[0];qm(a,Gm(n,e,i,i),t,s,!0,l)}else{let i=n.closed?[...r,r[0]]:[0,...r,Mm(n)-1];for(let r=0;r+1<i.length;r++)qm(a,Gm(n,e,i[r],i[r+1]),t,s,!1,l)}}else r>0&&r>=c&&t>0&&qm(a,e,t,s,n.closed,l);a.length>u&&o.push(a.length)}let u={stitches:a,order:Array.from({length:a.length},(e,t)=>t),starts:o};return l.capped&&(u.capped=!0),l.widened&&(u.widened=!0),u}var Ym=127.5;function Xm(e){try{return Zm(e)}catch{return[]}}function Zm(e){let t=e.width,n=e.height,r=e.scale,i=e.alpha;if(!Number.isSafeInteger(t)||!Number.isSafeInteger(n)||t<=0||n<=0||!Number.isFinite(r)||r<=0||!(i instanceof Uint8Array)||i.length!==t*n)return[];let a=(e,r)=>e<0||r<0||e>=t||r>=n?0:i[r*t+e],o=t+1,s=o*(n+2),c=t+2,l=s+c*(n+1),u=new Int32Array(l),d=new Float64Array(l),f=new Float64Array(l);u.fill(-1);let p=(e,t)=>(t+1)*o+e+1,m=(e,t)=>s+(t+1)*c+e+1,h=(e,t,n,i,a)=>{let o=(Ym-i)/(a-i);d[e]=(t+o+.5)/r,f[e]=(n+.5)/r},g=(e,t,n,i,a)=>{let o=(Ym-i)/(a-i);d[e]=(t+.5)/r,f[e]=(n+o+.5)/r};for(let e=-1;e<n;e+=1)for(let n=-1;n<t;n+=1){let t=a(n,e),r=a(n+1,e),i=a(n+1,e+1),o=a(n,e+1),s=(t>=128?8:0)|(r>=128?4:0)|(i>=128?2:0)|o>=128;if(s===0||s===15)continue;let c=p(n,e),l=m(n+1,e),d=p(n,e+1),f=m(n,e);t>=128!=r>=128&&h(c,n,e,t,r),r>=128!=i>=128&&g(l,n+1,e,r,i),o>=128!=i>=128&&h(d,n,e+1,o,i),t>=128!=o>=128&&g(f,n,e,t,o);let _=(e,t)=>{u[e]=t};switch(s){case 1:_(f,d);break;case 2:_(d,l);break;case 3:_(f,l);break;case 4:_(l,c);break;case 5:t+r+i+o>=510?(_(f,c),_(l,d)):(_(f,d),_(l,c));break;case 6:_(d,c);break;case 7:_(f,c);break;case 8:_(c,f);break;case 9:_(c,d);break;case 10:t+r+i+o>=510?(_(c,l),_(d,f)):(_(c,f),_(d,l));break;case 11:_(c,l);break;case 12:_(l,f);break;case 13:_(l,d);break;case 14:_(d,f)}}let _=new Uint8Array(l),v=[];for(let e=0;e<l;e+=1){if(u[e]<0||_[e]!==0)continue;let t=[],n=e;for(;n>=0&&_[n]===0;)_[n]=1,t.push(n),n=u[n];if(n!==e||t.length<3)continue;let r=new Float64Array(t.length*2),i=0;for(let e=0;e<t.length;e+=1){let n=t[e],a=t[(e+1)%t.length];r[e*2]=d[n],r[e*2+1]=f[n],i+=d[n]*f[a]-d[a]*f[n]}let a=i/2;a!==0&&Number.isFinite(a)&&v.push({points:r,closed:!0,hole:a<0,parent:-1,area:a})}for(let e=0;e<v.length;e+=1){let t=v[e];if(!t.hole)continue;let n=t.points[0],r=t.points[1],i=-1;for(let e=0;e<v.length;e+=1){let t=v[e];!t.hole&&Qm(t.points,n,r)&&(i<0||Math.abs(t.area)<Math.abs(v[i].area))&&(i=e)}t.parent=i}return v.map(({points:e,closed:t,hole:n,parent:r})=>({points:e,closed:t,hole:n,parent:r}))}function Qm(e,t,n){let r=!1,i=e.length/2;for(let a=0,o=i-1;a<i;o=a,a+=1){let i=e[a*2],s=e[a*2+1],c=e[o*2],l=e[o*2+1];s>n!=l>n&&t<(c-i)*(n-s)/(l-s)+i&&(r=!r)}return r}var $m=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];function eh(e,t){let n=Math.max(0,Math.floor(e.width)||0),r=Math.max(0,Math.floor(e.height)||0),i=n*r,a=e.r,o=e.skeleton;if(i===0)return{strokes:[],junctions:[]};let s=new Uint8Array(i),c=[];for(let e=0;e<i;e+=1)o[e]!==0&&a[e]>0&&(s[e]=1,c.push(e));if(c.length===0)return{strokes:[],junctions:[]};let l=(e,t)=>e>=0&&t>=0&&e<n&&t<r&&s[t*n+e]===1,u=new Map;for(let e of c){let t=e%n,r=(e-t)/n,i=[];for(let[e,a]of $m)l(t+a,r+e)&&(e===0||a===0||!l(t,r+e)&&!l(t+a,r))&&i.push((r+e)*n+t+a);u.set(e,i)}let d=e=>u.get(e).length,f=new Map,p=[];for(let e of c){if(d(e)===2||f.has(e))continue;let t=p.length,n=[],r=[e];for(f.set(e,t);r.length;){let e=r.pop();if(n.push(e),d(e)>=3)for(let n of u.get(e))d(n)>=3&&!f.has(n)&&(f.set(n,t),r.push(n))}p.push(n)}let m=[],h=new Uint8Array(i),g=new Set;for(let e=0;e<p.length;e+=1)for(let t of p[e])for(let n of u.get(t)){if(f.get(n)===e||g.has(`${t},${n}`))continue;let r=[t,n],i=t,a=n,o=!0;for(;!f.has(a);){let e=u.get(a).filter(e=>e!==i);if(e.length===0){o=!1;break}i=a,a=e[0],r.push(a)}if(g.add(`${t},${n}`),g.add(`${r[r.length-1]},${r[r.length-2]}`),o){for(let e of r)h[e]=1;m.push({a:e,b:f.get(a),path:r})}}let _=e=>{let t=0;for(let r=0;r+1<e.length;r+=1){let i=e[r]%n,a=e[r+1]%n,o=(e[r]-i)/n,s=(e[r+1]-a)/n;t+=Math.hypot(a-i,s-o)}return t},v=p.map(e=>{let t=0;for(let n of e)a[n]>t&&(t=a[n]);return t}),y=m.map(e=>_(e.path)),b=m.map(()=>!0),x=Array(p.length).fill(0);for(let e of m)x[e.a]+=1,x[e.b]+=1;let S=t.strokePrune;for(;;){let e=-1,t=1/0;for(let n=0;n<m.length;n+=1){let r=m[n];if(!b[n]||r.a===r.b)continue;let i=y[n];for(let[a,o]of[[r.a,r.b],[r.b,r.a]])x[a]===1&&x[o]>=3&&i<S*v[o]&&(e<0||i<t)&&(e=n,t=i)}if(e<0)break;b[e]=!1,--x[m[e].a],--x[m[e].b]}let C=p.map((e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e},T=t.strokeMerge;for(let e=0;e<m.length;e+=1){let t=m[e];!b[e]||t.a===t.b||x[t.a]<3||x[t.b]<3||y[e]<T*(v[t.a]+v[t.b])&&(b[e]=!1,--x[t.a],--x[t.b],C[w(t.a)]=w(t.b))}let E=[];for(let e=0;e<m.length;e+=1)b[e]&&E.push({a:w(m[e].a),b:w(m[e].b),path:m[e].path});let D=new Map,O=new Map;for(let e=0;e<p.length;e+=1){let t=w(e);D.set(t,Math.max(D.get(t)??0,v[e]));let n=O.get(t)??[];for(let t of p[e])n.push(t);O.set(t,n)}let k=new Map;E.forEach((e,t)=>{k.has(e.a)||k.set(e.a,[]),k.get(e.a).push([t,0]),k.has(e.b)||k.set(e.b,[]),k.get(e.b).push([t,1])});let A=t.strokeReach,j=t.strokeJoin,M=(e,t)=>{let r=e[0]%n,i=(e[0]-r)/n,a=0,o=1;for(;o<e.length;o+=1){let r=e[o-1]%n,i=e[o]%n;if(a+=Math.hypot(i-r,(e[o]-i)/n-(e[o-1]-r)/n),a>=A*t)break}o>=e.length&&(o=e.length-1);let s=e[o]%n,c=s-r,l=(e[o]-s)/n-i,u=Math.hypot(c,l);return u>0?[c/u,l/u]:[0,0]},N=(e,t)=>t===0?E[e].path:E[e].path.slice().reverse(),P=(e,t)=>e*2+t,F=new Map,I=new Set,ee=new Map;for(let[e,n]of k){if(n.length<2)continue;let r=D.get(e)??0,i=n.map(([e,t])=>M(N(e,t),r)),a=[];for(let e=0;e<n.length;e+=1)for(let t=e+1;t<n.length;t+=1){if(n[e][0]===n[t][0])continue;let r=i[e][0]*i[t][0]+i[e][1]*i[t][1],o=Math.acos(Math.max(-1,Math.min(1,-r)))*180/Math.PI;a.push([o,e,t])}a.sort((e,t)=>e[0]-t[0]||e[1]-t[1]||e[2]-t[2]);let o=new Set,s=[];for(let e of a){let[t,n,r]=e;t<j&&!o.has(n)&&!o.has(r)&&(o.add(n),o.add(r),s.push(e))}if(s.length>=2){I.add(e);let r=t.strokeOver?s[s.length-1]:s[0];if(s.length===2){let[,t,i]=s[0]===r?s[1]:s[0];ee.set(e,{arms:[P(n[t][0],n[t][1]),P(n[i][0],n[i][1])],many:!1})}else ee.set(e,{arms:null,many:!0});s=[r]}for(let[,e,t]of s)F.set(P(n[e][0],n[e][1]),n[t]),F.set(P(n[t][0],n[t][1]),n[e])}let L=(e,t)=>t===0?E[e].a:E[e].b,R=(e,t)=>{let n=L(e,t);return(k.get(n)?.length??0)<2?`tip`:I.has(n)?`cross`:`joint`},z=[],B=new Uint8Array(E.length),V=(e,t)=>{if(e.length===0){for(let n of t)e.push(n);return}let r=e[e.length-1],i=0;if(t[0]===r)i=1;else if(!th(r,t[0],n))for(let n of H(r,t[0]))e.push(n);for(let n=i;n<t.length;n+=1)e.push(t[n])},H=(e,t)=>{let r=e%n,i=(e-r)/n,o=t%n,c=(t-o)/n,l=Math.max(Math.abs(o-r),Math.abs(c-i)),u=[],d=!0;for(let e=1;e<l;e+=1){let t=Math.round(r+(o-r)*e/l),s=Math.round(i+(c-i)*e/l)*n+t;a[s]>0||(d=!1),u.push(s)}return d?u:te(e,t,e=>a[e]>0)??te(e,t,e=>s[e]===1)??u},te=(e,t,i)=>{let a=new Map;a.set(e,-1);let o=[e];for(let e=0;e<o.length;e+=1){let s=o[e];if(s===t)break;let c=s%n,l=(s-c)/n;for(let[e,t]of $m){let u=c+t,d=l+e;if(u<0||d<0||u>=n||d>=r)continue;let f=d*n+u;!a.has(f)&&i(f)&&(a.set(f,s),o.push(f))}}if(!a.has(t))return null;let s=[];for(let n=a.get(t);n!==e&&n!==-1;n=a.get(n))s.push(n);return s.reverse()};for(let e=0;e<E.length;e+=1){if(B[e])continue;let t=e,n=0,r=!1;for(let i=0;i<=E.length;i+=1){let i=F.get(P(t,n));if(!i)break;if(i[0]===e){r=!0;break}t=i[0],n=1-i[1]}r&&(t=e,n=0);let i=[],a=[],o=[],s=[],c=r?`closed`:R(t,n);!r&&c!==`tip`&&(a.push([L(t,n),0]),s.push([P(t,n),0]));let l=`closed`;for(;;){B[t]=1,V(i,N(t,n));let e=1-n,r=F.get(P(t,e));if(!r){l=R(t,e),l!==`tip`&&(a.push([L(t,e),1]),s.push([P(t,e),1]));break}if(o.push(L(t,e)),B[r[0]]){V(i,[i[0]]);break}t=r[0],n=r[1]}z.push({seq:i,ends:[c,r?`closed`:l],endAt:a,passes:o,endKey:s})}let U=new Uint8Array(i);for(let e of c){if(h[e]||f.has(e)||U[e])continue;let t=[e];U[e]=1;let n=e,r=u.get(e)[0];for(;r!==void 0&&r!==e&&!U[r];){U[r]=1,t.push(r);let e=u.get(r).filter(e=>e!==n);n=r,r=e[0]}z.push({seq:t,ends:[`closed`,`closed`],endAt:[],passes:[],endKey:[]})}let W=[];for(let e of z){let t=nh(e.seq,n),r=e.ends;if(t.length<2)continue;r[0]===`closed`&&!th(t[0],t[t.length-1],n)&&(r=[`tip`,`tip`]);let i=e.endAt,a=e.endKey;if(r[0]!==`closed`){let e=t[0],o=t[t.length-1],s=e%n,c=o%n;c+(o-c)/n<s+(e-s)/n&&(t=t.slice().reverse(),r=[r[1],r[0]],i=i.map(([e,t])=>[e,1-t]),a=a.map(([e,t])=>[e,1-t]))}W.push({seq:t,ends:r,endAt:i,passes:e.passes,endKey:a})}let ne=t.strokeRow,G=e=>{let t=1/0,r=1/0;for(let i of e){let e=i%n,a=(i-e)/n;a<t&&(t=a),e<r&&(r=e)}return[ne>0?Math.floor(t/ne):t,r]},re=W.map(e=>G(e.seq)),K=[],ie=new Map,q=e=>{let t=ie.get(e);return t||(t={cls:e,over:[],ending:[]},ie.set(e,t)),t};W.forEach((e,t)=>{for(let[n]of e.endAt)q(n).ending.push(t)}),W.forEach((e,t)=>{for(let n of e.passes){let e=ie.get(n);e&&!e.over.includes(t)&&e.over.push(t)}});for(let e of[...ie.keys()].sort((e,t)=>e-t)){let t=ie.get(e);t.ending.length>0&&K.push(t)}let ae=e=>I.has(e.cls)&&e.over.length===1?`X`:`T`,oe=W.length,J=rh(oe,re,K.filter(e=>ae(e)===`X`)),se=Array(oe);J.forEach((e,t)=>{se[e]=t});let ce=J.map(e=>{let t=W[e],r=t.seq.length,i=new Int32Array(r),o=new Int32Array(r),s=new Float32Array(r);for(let e=0;e<r;e+=1){let r=t.seq[e];i[e]=r%n,o[e]=(r-i[e])/n,s[e]=a[r]}return{x:i,y:o,r:s,ends:[t.ends[0],t.ends[1]]}}),le=new Map;return W.forEach((e,t)=>{for(let[n,r]of e.endKey)le.set(n,[t,r])}),{strokes:ce,junctions:K.map(e=>{let t=O.get(e.cls)??[],r=0,i=0;for(let e of t){let t=e%n;r+=t,i+=(e-t)/n}let a=ae(e),o=(a===`T`&&e.over.length>1?e.over.slice(0,1):e.over).map(e=>se[e]),s=[],c=!1,l=!1,u=a===`X`?ee.get(e.cls):void 0;if(u){l=u.many;let e=u.arms?le.get(u.arms[0]):void 0,t=u.arms?le.get(u.arms[1]):void 0;e&&t&&(s=[[se[e[0]],e[1]],[se[t[0]],t[1]]],c=s[0][0]===o[0]||s[1][0]===o[0]||s[0][0]===s[1][0])}return{x:t.length?r/t.length:0,y:t.length?i/t.length:0,kind:a,over:o,ending:e.ending.map(e=>se[e]),under:s,underSelf:c,underMany:l}})}}function th(e,t,n){let r=e%n,i=t%n;return Math.max(Math.abs(r-i),Math.abs((e-r)/n-(t-i)/n))===1}function nh(e,t){let n=e.slice();for(;;){if(n.length<2)return n;let e=n[n.length-1];if(n.indexOf(e)<n.length-1)n.pop();else break}for(;;){if(n.length<2)return n;if(n.lastIndexOf(n[0])>0)n.shift();else break}for(let t=0;t<e.length+2;t+=1){let e=new Map,t=null;for(let r=0;r<n.length;r+=1){let i=e.get(n[r]);if(i!==void 0){t=[i,r];break}e.set(n[r],r)}if(!t)break;n=n.slice(0,t[0]+1).concat(n.slice(t[1]+1))}for(let r=0;r<e.length+2;r+=1){let e=new Map,r=null;for(let i=0;i+1<n.length;i+=1){let a=n[i]%t,o=(n[i]-a)/t,s=n[i+1]%t,c=(n[i+1]-s)/t,l=s-a,u=c-o;if(Math.abs(l)!==1||Math.abs(u)!==1)continue;let d=l===u?0:1,f=`${Math.min(a,s)},${Math.min(o,c)}`,p=e.get(`${f},${1-d}`);if(p!==void 0){r=[p,i];break}e.set(`${f},${d}`,i)}if(!r)break;n=n.slice(0,r[0]+1).concat(n.slice(r[1]+1))}return n}function rh(e,t,n){let r=r=>{let i=Array.from({length:e},()=>[]),a=Array(e).fill(0);for(let e of n){let t=e.over[0];for(let n of new Set(e.ending))n!==t&&(i[n].push(t),a[t]+=1)}let o=(e,n)=>t[e][0]===t[n][0]?t[e][1]===t[n][1]?r[e]<r[n]:t[e][1]<t[n][1]:t[e][0]<t[n][0],s=[];for(let t=0;t<e;t+=1)a[t]===0&&s.push(t);let c=[];for(;s.length;){let e=0;for(let t=1;t<s.length;t+=1)o(s[t],s[e])&&(e=t);let t=s.splice(e,1)[0];c.push(t);for(let e of i[t])--a[e],a[e]===0&&s.push(e)}return c.length===e?c:null},i=Array.from({length:e},(e,t)=>t).sort((e,n)=>t[e][0]-t[n][0]||t[e][1]-t[n][1]||e-n),a=Array(e);i.forEach((e,t)=>{a[e]=t});let o=r(a);if(!o)return i;for(let t=0;t<8;t+=1){let t=Array(e);o.forEach((e,n)=>{t[e]=n});let n=r(t);if(!n)return i;if(n.every((e,t)=>e===o[t]))break;a=t,o=n}return o}var ih=2;function ah(e){if(e.line)return[];let t=e.stroke;if(t){let e=[`skeleton`,`stroke`];return(t.overlap===`stack`||t.trim)&&e.push(`hidden`),t.runLen>0&&e.push(`across`),t.source===`kanjivg`&&e.push(`fit`),t.overlap===`stack`&&e.push(`stack`),e}return e.flow?[`flow`]:[]}var oh=Object.keys(oc),sh=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split),ch=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:200,lh=e=>typeof e==`number`&&e>0?e:0,uh=(e,t)=>{if(e===t)return!0;if(e===null||t===null||!Object.is(e.width,t.width)||!Object.is(e.height,t.height)||e.lines.length!==t.lines.length)return!1;for(let n=0;n<e.lines.length;n+=1){let r=e.lines[n],i=t.lines[n];if(r!==i){if(r.closed!==i.closed||r.ops!==i.ops||r.pts.length!==i.pts.length)return!1;for(let e=0;e<r.pts.length;e+=1)if(!Object.is(r.pts[e],i.pts[e]))return!1}}return!0},dh=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.size,t.size)&&Object.is(e.flatten,t.flatten)&&Object.is(e.closeGap,t.closeGap)&&uh(e.q,t.q),fh=(e,t)=>e===void 0||t===void 0?e===t:e.source===t.source&&dh(e.svg,t.svg)&&Object.is(e.stitch,t.stitch)&&Object.is(e.gap,t.gap)&&Object.is(e.minLength,t.minLength)&&e.place===t.place&&(e.place===`even`||Object.is(e.cornerAngle,t.cornerAngle)&&Object.is(e.cornerWindow,t.cornerWindow)),ph=(e,t)=>e===void 0||t===void 0?e===t:oh.every(n=>Object.is(e[n],t[n]));function mh(e){let t={...oc};for(let n of oh){let r=e[n];typeof r==`number`&&!Number.isNaN(r)&&(t[n]=r)}return t}var hh=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.prune,t.prune)&&Object.is(e.merge,t.merge)&&Object.is(e.join,t.join)&&Object.is(e.reach,t.reach)&&e.over===t.over&&Object.is(e.row,t.row)&&Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split)&&e.overlap===t.overlap&&e.trim===t.trim&&Object.is(e.bend,t.bend)&&Object.is(e.back,t.back)&&e.phase===t.phase&&Object.is(e.phaseAngle,t.phaseAngle)&&Object.is(e.edgeInset,t.edgeInset)&&Object.is(e.spread,t.spread)&&Object.is(e.stretch,t.stretch)&&e.tipFill===t.tipFill&&Object.is(e.tipGap,t.tipGap)&&Object.is(e.tipStop,t.tipStop)&&e.tCut===t.tCut&&Object.is(e.tBack,t.tBack)&&Object.is(e.cornerMinSep,t.cornerMinSep)&&Object.is(e.runLen,t.runLen)&&e.source===t.source&&e.dataVersion===t.dataVersion&&ph(e.fit,t.fit),gh=(e,t)=>e.text===t.text&&e.font===t.font&&fh(e.line,t.line)&&e.options.angle===t.options.angle&&e.options.pitch===t.options.pitch&&e.options.phase===t.options.phase&&e.options.step===t.options.step&&e.options.tol===t.options.tol&&e.options.mergeGap===t.options.mergeGap&&e.options.minLen===t.options.minLen&&sh(e.flow,t.flow)&&hh(e.stroke,t.stroke),_h=e=>({text:e.text,font:e.font,options:{angle:e.stitchLayout===`line`?0:e.angle,pitch:e.stitchLayout===`line`?0:e.pitch,phase:0,step:e.stitchLayout===`line`?0:Math.min(e.step,1/ih),tol:.05,mergeGap:e.stitchLayout===`line`?0:e.mergeGap,minLen:e.stitchLayout===`line`?0:e.minLen},...e.stitchLayout===`line`?{line:{...e.lineSource===`svg`?{source:`svg`,svg:{q:e.lineSvg??null,size:ch(e.lineSvgSize),flatten:e.lineFlatten??NaN,closeGap:lh(e.lineCloseGap)}}:{source:`text`},stitch:e.lineStitch,gap:e.lineGap,minLength:e.lineMinLength,...e.linePlace===`corner`?{place:`corner`,cornerAngle:e.lineCornerAngle,cornerWindow:e.lineCornerWindow}:{place:`even`}}}:{},...e.stitchLayout===`flow`?{flow:{sigma:e.flowSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit}}:{},...e.stitchLayout===`stroke`?{stroke:{prune:e.strokePrune,merge:e.strokeMerge,join:e.strokeJoin,reach:e.strokeReach,over:e.strokeOver===`on`,row:e.strokeRow,sigma:e.strokeSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit,overlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,trim:e.strokeOverTrim!==`off`,bend:e.strokeOverlapBend,back:e.strokeOverlapBack,phase:e.strokePhase!==`off`,phaseAngle:e.strokePhaseAngle,edgeInset:e.strokeEdgeInset,spread:e.strokePhaseSpread,stretch:e.strokePhaseStretch,tipFill:e.strokeTipFill!==`off`,tipGap:e.strokeTipGap,tipStop:e.strokeTipStop,tCut:e.strokeTCut===`on`,tBack:e.strokeTBack,cornerMinSep:e.strokeCornerMinSep,runLen:e.strokeRunLen,...e.strokeSource===`kanjivg`?{source:`kanjivg`,dataVersion:e.strokeDataVersion,fit:mh(e)}:{source:`outline`}}}:{}}),vh=e=>e.stitchStyle===`hand`?`hand`:`machine`,yh=e=>e.map(({a:e,b:t})=>({a:{...e},b:{...t}}));function bh(e,t){return Am(e,t).filter(({a:e,b:t})=>Math.hypot(t.x-e.x,t.y-e.y)>0)}function xh(e,t,n,r,i,a,o,s,c){return Tm(n,r,{angle:e.options.angle,pitch:e.options.pitch,step:e.options.step,tol:e.options.tol,minLen:e.options.minLen,stop:t.stop,turn:t.turn,split:t.split,style:i,...a?{strokes:a}:{},...a&&o?{hidden:o.hidden,hiddenDir:o.hiddenDir}:{},...a&&s?{strokeDir:s}:{},...a&&s&&c?{strokePhase:c}:{}})}function Sh(e,t){if(e.phase&&e.overlap!==`stack`&&e.sigma===1/0&&t.strokeMoments&&t.strokeDir)return{moments:t.strokeMoments,edgeInset:e.edgeInset,spread:e.spread,stretch:e.stretch,tipFill:e.tipFill,tipGap:e.tipGap,tipStop:e.tipStop}}function Ch(e,t,n,r){if(!r)return{ok:!1,reason:`向きの場を計算できない`};let i=e.mask;if(!i)return{ok:!1,reason:`字の mask が無い`};try{let e=r(i,{sigma:n.sigma,epsilon:n.epsilon,angle:t.options.angle});return e.ok?{ok:!0,mask:i,field:e.field}:{ok:!1,reason:e.reason}}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}var wh=e=>`向きの場を作れないので平行で敷いた(${e||`理由は不明`})`,Th=e=>({strokePrune:e.prune,strokeMerge:e.merge,strokeJoin:e.join,strokeReach:e.reach,strokeOver:e.over,strokeRow:e.row*ih}),Eh=(e,t)=>({strokeReach:t.reach,strokeSigma:t.sigma,flowCoherence:t.epsilon,angle:e.options.angle,strokeOverlap:t.overlap,strokeOverTrim:t.trim,strokeOverlapBend:t.bend,strokeOverlapBack:t.back,strokePhaseAngle:t.phaseAngle,strokeTCut:t.tCut,strokeTBack:t.tBack,strokeCornerMinSep:t.cornerMinSep});function Dh(e,t,n,r){if(!r)return{ok:!1,reason:`画の場を計算できない`};let i=e.mask;if(!i)return{ok:!1,reason:`字の mask が無い`};try{let e=r.skeleton(i);if(!e.ok)return{ok:!1,reason:e.reason};let{width:a,height:o,skeleton:s,d2:c}=e.field,l=new Float32Array(c.length);for(let e=0;e<l.length;e+=1)l[e]=Math.sqrt(c[e]);let u=eh({width:a,height:o,skeleton:s,r:l},Th(n));if(u.strokes.length===0)return{ok:!1,reason:`画が 0 本`};let d=r.field(i,u.strokes,Eh(t,n),u.junctions);return d.ok?{ok:!0,mask:i,field:d.field,strokes:d.field.label,graph:u.strokes}:{ok:!1,reason:d.reason}}catch(e){return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}var Oh=e=>`画に分けられないので平行で敷いた(${e||`理由は不明`})`,kh=/^\s+$/u,Ah;function jh(e){Ah??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of Ah.segment(e)){let e=Yp(n);if(e.length===0)t.push({cp:null,blank:!0});else{let n=e[0];t.push({cp:n,blank:n!==null&&kh.test(String.fromCodePoint(n))})}}return t}async function Mh(e,t){let n=[...new Set(e.filter(e=>!e.blank&&e.cp!==null).map(e=>e.cp))],r;if(t&&n.length>0)try{r=await t(n)}catch{r=void 0}return e.map(e=>{if(e.blank)return null;if(e.cp===null)return{reason:`noData`};let t=r?.get(e.cp);return t===`no-data`?{reason:`noData`}:t===void 0||t===`load-failed`?{reason:`loadFailed`}:{char:t}})}var Nh=e=>{let t={};for(let n of e)n!==void 0&&(t[n]=(t[n]??0)+1);return t};function Ph(e,t,n){let r=new Uint8Array(t*n),i=new Map,a=[];for(let o=0;o<t*n;o+=1){let s=e[o];if(!(s<0||r[o]))for(i.set(s,(i.get(s)??0)+1),r[o]=1,a.push(o);a.length;){let i=a.pop(),o=i%t,c=(i-o)/t;for(let i=-1;i<=1;i+=1){let l=c+i;if(!(l<0||l>=n))for(let n=-1;n<=1;n+=1){let i=o+n;if(i<0||i>=t)continue;let c=l*t+i;e[c]===s&&!r[c]&&(r[c]=1,a.push(c))}}}}return i}var Fh=(e,t)=>Ru(e,t).reduce((t,n,r)=>t+e[r].x.length-(n.hi-n.lo),0),Ih=(e,t)=>({...e,over:e.over.map(e=>e+t),ending:e.ending.map(e=>e+t),under:e.under.map(([e,n])=>[e+t,n])}),Lh=(e,t)=>t(),Rh=e=>e?(t,n)=>e.measure(t,n):Lh,zh=e=>(t,n)=>e?e.measureAsync(t,n):n();function Bh(e,t){return t.place===`corner`?Jm(e,t.stitch,t.gap,t.minLength,{threshold:t.cornerAngle,window:t.cornerWindow}):Jm(e,t.stitch,t.gap,t.minLength)}var Vh=`縫い目の数が上限 ${jm} を越えたので、先の線を縫わない`,Hh=`縫い目の長さが座標の細かさより短いので、表せる最短の長さで縫う`;function Uh(e){return[...e.widened?[Hh]:[],...e.capped?[Vh]:[]]}function Wh(e,t,n=Lh){let r=t.q;if(!r)return{ok:!1,note:`SVG が無いので、字の輪郭で縫う`};let i=r.height>0?t.size/r.height:t.size/r.width;if(r.lines.length===0||!Number.isFinite(i)||!(i>0))return{ok:!1,note:`SVG に縫える線が無いので、字の輪郭で縫う`};if(!Number.isFinite(r.width*i)||!Number.isFinite(r.height*i))return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let a=n(`source`,()=>{let e=ml(r,i,t.flatten);return e.lines.every(e=>e.points.every(Number.isFinite))?{flattened:e,lines:Im(e.lines.map(e=>{let n=e.points.length/2;return e.closed||!(t.closeGap>0)||n<3?e:Math.hypot(e.points[2*n-2]-e.points[0],e.points[2*n-1]-e.points[1])<=t.closeGap?{points:e.points,closed:!0}:e}),`document`)}:null});if(a===null)return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let{flattened:o,lines:s}=a,c=n(`place`,()=>Bh(s,e));if(c.stitches.length===0)return{ok:!1,note:`SVG の線から縫い目ができないので、字の輪郭で縫う`};let l=[...o.note===null?[]:[o.note],...Uh(c)];return{ok:!0,built:{stitches:c.stitches,bounds:{x:0,y:0,w:r.width*i,h:r.height*i},line:{order:Int32Array.from(c.order),starts:Int32Array.from(c.starts)},printLines:s,...l.length>0?{lineSvgNote:l.join(`。`)}:{}}}}function Gh(e,t,n){let r={stitches:yh(e.stitches),bounds:{...e.bounds}};e.fallback!==void 0&&(r.fallback=e.fallback),e.lineSourceFallback!==void 0&&(r.lineSourceFallback=e.lineSourceFallback),e.lineSvgNote!==void 0&&(r.lineSvgNote=e.lineSvgNote),e.lineStitchNote!==void 0&&(r.lineStitchNote=e.lineStitchNote),e.printLines&&(r.printLines=e.printLines),e.line&&(r.flow={order:Int32Array.from(e.line.order),starts:Int32Array.from(e.line.starts)});let i=t.flow??t.stroke;if(!e.line&&e.flow&&i){let a=e.flow.sections[n];if(!a){let{hidden:r,hiddenDir:o,strokeDir:s,strokePhase:c}=e.flow,l=xh(t,i,e.flow.mask,e.flow.field,n,e.flow.strokes,r&&o?{hidden:r,hiddenDir:o}:void 0,s,c),{order:u,starts:d}=e.flow.run?mf(l,e.flow.run):l;a={order:u,starts:d},e.flow.sections[n]=a}r.flow={order:Int32Array.from(a.order),starts:Int32Array.from(a.starts)}}if(e.stack){let t=e.stack;r.stack={strokeOf:Int32Array.from(t.strokeOf),over:Int32Array.from(t.over),under:Int32Array.from(t.under),width:t.width,height:t.height,scale:t.scale,pair:Int32Array.from(t.pair)}}return e.crossFallbacks&&(r.crossFallbacks={...e.crossFallbacks}),e.dataFallbacks&&(r.dataFallbacks={...e.dataFallbacks}),e.dataGlyphs&&(r.dataGlyphs=e.dataGlyphs.map(e=>({...e,strokes:[e.strokes[0],e.strokes[1]]}))),e.dataObs&&(r.dataObs={...e.dataObs}),r}function Kh(e,t,n){if(n?.across)try{let r=n.across(e,t);if(r.ok&&r.across.length===e.width*e.height)return r.across}catch{}return yf(e,t)}function qh(e,t,n,r,i,a,o,s){let c=a.label,l=a.hidden&&a.hiddenDir?{hidden:a.hidden,hiddenDir:a.hiddenDir}:void 0,u=Sh(t,a),d=xh(e,t,i,a,n,c,l,a.strokeDir,u),f=pf(i,o,d.stitches,t.runLen,t.runLen>0?Kh(i,a.dir,s):[]),p=f.runs.length>0||f.remove.some(e=>e===1),m=p?mf(d,f):d,h={stitches:m.stitches,bounds:r,flow:{mask:i,field:a,strokes:c,sections:{[n]:{order:m.order,starts:m.starts}},...l??{},...a.strokeDir?{strokeDir:a.strokeDir}:{},...u?{strokePhase:u}:{},...p?{run:f}:{}}};if(t.overlap===`stack`&&a.hidden&&a.crosses){h.stack=Rd({width:a.width,height:a.height,label:a.label,hidden:a.hidden,crosses:a.crosses},i.scale,m.strokeOf??new Int32Array(m.stitches.length).fill(-1));let e={};for(let t of a.crosses)t.fallback!==null&&(e[t.fallback]=(e[t.fallback]??0)+1);h.crossFallbacks=e}return h}async function Jh(e,t,n,r,i,a){let o={...e.bounds},s=jh(t.text),c=await Mh(s,a),l=e.mask,u=e.glyphs;if(!(l&&u&&u.length===s.length&&u.every(e=>e.mask.width===l.width&&e.mask.height===l.height&&e.mask.data.length===l.data.length))||!i||!l){let a=Nh(c.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason)),s=Dh(e,t,n,i);return s.ok?{...qh(t,n,r,o,s.mask,s.field,s.graph,i),dataFallbacks:a}:{stitches:bh(e,t.options),bounds:o,fallback:Oh(s.reason),dataFallbacks:a}}let d=l.width,f=l.height,p=d*f,m=i.fit??mc,h={...n.fit??oc},g=0;for(let e=0;e<p;e+=1){let t=0;for(let n of u)n.mask.data[e]&&(t=1);t!==+!!l.data[e]&&(g+=1)}let _=[],v=(n,r={})=>({stitches:bh(e,t.options),bounds:o,fallback:Oh(n),...r}),y=(e,t)=>{let n=0,r=_.map(e=>{let t=e.graph.strokes.length,r={cp:e.cp,source:e.source,strokes:[n,n+t]};return e.reason!==void 0&&(r.reason=e.reason),e.detail!==void 0&&(r.detail=e.detail),n+=t,r});return{dataFallbacks:Nh(_.map(e=>e.reason)),dataGlyphs:r,dataObs:{maskMismatch:g,crossTrim:t,finalSplit:e}}};try{let e=i.skeleton(l);if(!e.ok)return v(e.reason,{dataFallbacks:Nh(c.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason))});let{skeleton:a,d2:g}=e.field,b=new Float32Array(g.length);for(let e=0;e<b.length;e+=1)b[e]=Math.sqrt(g[e]);let x=Th(n),S=e=>{let t=new Uint8Array(p);for(let n=0;n<p;n+=1)a[n]&&e[n]&&(t[n]=1);return t},C=e=>eh({width:d,height:f,skeleton:S(e),r:b},x);_=[],s.forEach((e,t)=>{let r=c[t];if(r===null)return;let i=u[t].mask.data;if(!(`char`in r)){_.push({at:t,cp:e.cp,source:`outline`,reason:r.reason,graph:C(i)});return}let a=d,o=f,s=-1,l=-1;for(let e=0;e<p;e+=1){if(!i[e])continue;let t=e%d,n=(e-t)/d;t<a&&(a=t),t>s&&(s=t),n<o&&(o=n),n>l&&(l=n)}let g=s<0?{x0:0,y0:0,x1:0,y1:0}:{x0:a,y0:o,x1:s+1,y1:l+1},v;try{let e={width:d,height:f,mask:i,skeleton:S(i),r:b,char:r.char,box:g};n.over&&(e.strokeOver=!0),v=m(e,h)}catch(e){v={ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}v.ok?_.push({at:t,cp:e.cp,source:`kanjivg`,graph:v.graph}):_.push({at:t,cp:e.cp,source:`outline`,reason:`fitFailed`,detail:v.reason,graph:C(i)})});let w=Eh(t,n);for(;;){let e=[],a=[],s=[];for(let t of _){let n=e.length;e.push(...t.graph.strokes);for(let e of t.graph.junctions)a.push(Ih(e,n));s.push([n,e.length])}if(e.length===0)return v(`画が 0 本`,y(0,0));let c=i.field(l,e,w,a);if(!c.ok)return v(c.reason,y(0,0));let d=c.field,f=Ph(d.strokeOf??d.label,d.width,d.height),p=0,m=[];if(_.forEach((e,t)=>{if(e.source!==`kanjivg`)return;let n=0;for(let e=s[t][0];e<s[t][1];e+=1)(f.get(e)??0)>=2&&(n+=1);n>0&&(p+=n,m.push(t))}),m.length>0){for(let e of m){let t=_[e];_[e]={at:t.at,cp:t.cp,source:`outline`,reason:`fieldSplit`,graph:C(u[t.at].mask.data)}}continue}let h=0;for(let[t,r]of s)h+=Fh(e.slice(t,r),n.reach);let g=Fh(e,n.reach)-h;return{...qh(t,n,r,o,l,d,e,i),...y(p,g)}}}catch(e){return v(`画の場の計算に失敗した: ${String(e)}`,y(0,0))}}function Yh(e,t,n,r,i){let a=0,o=0,s,c,l=[],u=[],d=(t,n)=>{let r=u.findIndex(e=>e.text===t&&e.font===n);if(r>=0){let[e]=u.splice(r,1);return u.push(e),e.promise}o+=1;let i,a=Promise.resolve().then(()=>e(t,n,ih)).then(e=>({contours:Xm(e.alphaGrid),bounds:{...e.bounds}})).catch(e=>{let t=u.indexOf(i);throw t>=0&&u.splice(t,1),e});return i={text:t,font:n,promise:a},u.push(i),u.length>4&&u.shift(),a};return{get builds(){return a},get outlineBuilds(){return o},outline:d,async get(o,u){let f=_h(o),p=vh(o);s=f;let m=Rh(u),h=zh(u);if(c&&gh(c.key,f)){let e=c;return m(`place`,()=>Gh(e.built,e.key,p))}let g=l.find(e=>gh(e.key,f));if(g){let e=await g.promise;return m(`place`,()=>Gh(e,g.key,p))}a+=1;let _=(async()=>{let a=f.line;if(a){let e;if(a.svg){let t=Wh(a,a.svg,m);if(t.ok)return t.built;e=t.note}let{contours:t,bounds:n}=await h(`source`,()=>d(f.text,f.font)),r=m(`source`,()=>Im(t,`outline`)),i=m(`place`,()=>Bh(r,a));return{stitches:i.stitches,bounds:{...n},line:{order:Int32Array.from(i.order),starts:Int32Array.from(i.starts)},...e===void 0?{}:{lineSourceFallback:e},...Uh(i).length>0?{lineStitchNote:Uh(i).join(`。`)}:{}}}let o=ah(f);i&&o.length>0&&await i(o);let s=f.stroke;if(s&&s.source===`kanjivg`){let t=await h(`source`,()=>e(f.text,f.font,ih,{glyphs:!0}));return h(`place`,()=>Jh(t,f,s,p,n,r))}let c=await h(`source`,()=>e(f.text,f.font,ih));return m(`place`,()=>{let e={...c.bounds};if(s){let t=Dh(c,f,s,n);return t.ok?qh(f,s,p,e,t.mask,t.field,t.graph,n):{stitches:bh(c,f.options),bounds:e,fallback:Oh(t.reason)}}let r=f.flow;if(!r)return{stitches:bh(c,f.options),bounds:e};let i=Ch(c,f,r,t);if(!i.ok)return{stitches:bh(c,f.options),bounds:e,fallback:wh(i.reason)};let a=xh(f,r,i.mask,i.field,p);return{stitches:a.stitches,bounds:e,flow:{mask:i.mask,field:i.field,sections:{[p]:{order:a.order,starts:a.starts}}}}})})(),v={key:f,promise:_};l.push(v);try{let e=await _;return s&&gh(s,f)&&(c={key:f,built:e}),m(`place`,()=>Gh(e,f,p))}finally{let e=l.indexOf(v);e>=0&&l.splice(e,1)}}}}function Xh(e,t){let n=Math.min(1,Math.max(0,e));return(4*n*(1-n))**t}function Zh(e,t){let{H:n,p:r,n:i}=t;return Array.from({length:i},(t,a)=>{let o=a/(i-1);return{x:e.a.x+(e.b.x-e.a.x)*o,y:e.a.y+(e.b.y-e.a.y)*o,z:a===0||a===i-1?0:n*Xh(o,r)}})}function Qh(e,t,n){return Math.min(t,n*e)}var $h=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),eg=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),tg=12,ng=2e-14;function rg(e,t,n,r){let i=0,a=0,o=1/n;for(let r=0;r<$h.length;r++){let s=$h[r],c=eg[r]*.5;for(let r=-1;r<=1;r+=2){let l=.5*(1+r*s),u=l**+o,d=.5*u,f=.5*o*u/l,p=4*d*(1-d),m=t*n*p**(n-1)*4*(1-2*d)*f,h=e*f,g=Math.hypot(h,m);i+=c*g,a+=c*(e*f*f/g)}}return r&&(r.quad+=16),[2*i,2*a]}function ig(e,t,n){if(n===0)return e;let[r,i]=rg(e,t.H,t.p,t.work),a=t.L0===void 0?r:t.L0,o=a*(1+n),s=Math.max(e+n*a/i,o-2*t.H);for(let n=0;n<tg;n++){let[n,r]=rg(s,t.H,t.p,t.work);t.work&&(t.work.newton+=1);let i=n-o;if(Math.abs(i)<=ng*o)break;let a=s-i/r;s=Number.isFinite(a)&&a>=e?a:(s+e)*.5}return s}function ag(e,t){let n=e-1;if(n<=1e-15)return Math.sqrt(Math.max(0,6*n));let r;if(e<1.5)r=Math.sqrt(6*n)*(1-3*n/20);else{let t=Math.log(2*e);r=t+Math.log(t)}for(let n=0;n<tg;n++){let n=Math.sinh(r),i=n/r-e;if(Math.abs(i)<=ng*e)break;let a=(r*Math.cosh(r)-n)/(r*r),o=r-i/a;r=Number.isFinite(o)&&o>0?o:r*.5,t&&(t.newton+=1)}return r}function og(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=e.b.x-e.a.x,i=e.b.y-e.a.y,a=Math.hypot(r,i),o=ig(a,t,n),s=t.n-1,c=Array(t.n),l=Math.abs(r),u=n===0||l===0?0:Math.sqrt(Math.max(0,o*o-i*i)),d=n===0||l===0?0:ag(u/l,t.work);if(n===0||l!==0&&!(d>0)){for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let a=n*2<=s?n/s:1-(s-n)/s;c[n]={x:e.a.x+r*a,y:e.a.y+i*a,z:t.H*Xh(a,t.p)}}return cg(e,c,t.tau)}if(l===0){let n=(o+i)/(2*o),r=e.a.y+(o+i)*.5;for(let i=0;i<t.n;i++)if(i===0)c[i]={x:e.a.x,y:e.a.y,z:0};else if(i===s)c[i]={x:e.b.x,y:e.b.y,z:0};else{let a=i*2<=s?i/s:1-(s-i)/s,l=a<=n?e.a.y+o*a:r-o*(a-n);c[i]={x:e.a.x,y:l,z:t.H*Xh(a,t.p)}}return cg(e,c,t.tau)}let f=Math.asinh(i/u)+d,p=Math.sinh(f),m=2*d*o/l,h=l/(2*d),g=Math.cosh(f);for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let o=n*2<=s?n/s:1-(s-n)/s,l,u,_;if(d>6||Math.abs(i)>.49*a){u=o;let e=p-m*u;l=(f-Math.asinh(e))/(2*d),_=Math.hypot(1,e)}else{l=o;let e=f-2*d*l,t=Math.exp(e),n=1/t,r=(t-n)*.5;_=(t+n)*.5,u=(p-r)/m}c[n]={x:e.a.x+r*l,y:e.a.y+h*(g-_),z:t.H*Xh(u,t.p)}}return cg(e,c,t.tau)}function sg(e,t,n,r,i,a,o){if(n===void 0||n>=0||n===0)return;let s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=Math.hypot(s,c);if(!(l>0))return;let u=s/l,d=c/l,f=-d,p=u;p<0&&(f=-f,p=-p);let m=Math.PI/2;for(let n=1;n<t-1;n++){let t=(r(n)-e.a.x)*f+(i(n)-e.a.y)*p;t>0&&(m=Math.min(m,Math.atan2(a(n),t)))}let h=Math.min(-n,m);if(!(h>0))return;let g=Math.sin(h),_=Math.cos(h);for(let n=1;n<t-1;n++){let t=r(n),s=i(n),c=a(n),l=t-e.a.x,m=s-e.a.y,h=l*u+m*d,v=l*f+m*p,y=v*_+c*g,b=c*_-v*g;o(n,e.a.x+h*u+y*f,e.a.y+h*d+y*p,Math.max(0,b))}}function cg(e,t,n){return sg(e,t.length,n,e=>t[e].x,e=>t[e].y,e=>t[e].z,(e,n,r,i)=>{t[e]={x:n,y:r,z:i}}),t}function lg(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=e.b.x-e.a.x,o=e.b.y-e.a.y,s=Math.hypot(a,o),c=ig(s,t,i),l=t.n-1,u=(e,t,i,a)=>{let o=r+e*3;n[o]=t,n[o+1]=i,n[o+2]=a},d=()=>{sg(e,t.n,t.tau,e=>n[r+e*3],e=>n[r+e*3+1],e=>n[r+e*3+2],u)},f=Math.abs(a),p=i===0||f===0?0:Math.sqrt(Math.max(0,c*c-o*o)),m=i===0||f===0?0:ag(p/f,t.work);if(i===0||f!==0&&!(m>0)){for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l;u(n,e.a.x+a*r,e.a.y+o*r,t.H*Xh(r,t.p))}d();return}if(f===0){let n=(c+o)/(2*c),r=e.a.y+(c+o)*.5;for(let i=0;i<t.n;i++)if(i===0)u(i,e.a.x,e.a.y,0);else if(i===l)u(i,e.b.x,e.b.y,0);else{let a=i*2<=l?i/l:1-(l-i)/l,o=a<=n?e.a.y+c*a:r-c*(a-n);u(i,e.a.x,o,t.H*Xh(a,t.p))}d();return}let h=Math.asinh(o/p)+m,g=Math.sinh(h),_=2*m*c/f,v=f/(2*m),y=Math.cosh(h);for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l,i,c,d;if(m>6||Math.abs(o)>.49*s){c=r;let e=g-_*c;i=(h-Math.asinh(e))/(2*m),d=Math.hypot(1,e)}else{i=r;let e=h-2*m*i,t=Math.exp(e),n=1/t,a=(t-n)*.5;d=(t+n)*.5,c=(g-a)/_}u(n,e.a.x+a*i,e.a.y+v*(y-d),t.H*Xh(c,t.p))}d()}var ug=64,dg=256,fg=4,pg=16,mg=Math.sin(Math.PI/18),hg=new Float64Array(ug),gg=new Float64Array(ug);function _g(){let e=ug/2;for(let t=0;t<e;t++){let e=Math.cos(Math.PI*(t+.75)/64.5),n=0;for(;;){let t=1,r=e;for(let n=2;n<=ug;n++){let i=((2*n-1)*e*r-(n-1)*t)/n;t=r,r=i}n=ug*(e*r-t)/(e*e-1);let i=e-r/n;if(i===e||Math.abs(i-e)<=2e-16){e=i;break}e=i}let r=1/((1-e*e)*n*n);hg[t]=(1-e)*.5,hg[63-t]=(1+e)*.5,gg[t]=r,gg[63-t]=r}}_g();function vg(e,t,n){let r=1,i=0,a=1/t;for(let n=0;n<ug;n++){let o=hg[n],s=.5*o**+a,c=4*s*(1-s),l=4*t*(1-2*s)*c**(t-1),u=.5*a*o**(a-1),d=Math.hypot(1,e*l),f=2*gg[n]*u;r+=f*(d-1),i+=f*(e*l*l/d)}return n&&(n.quad+=ug),[r,i]}var yg=new Map;function bg(e){let t=yg.get(e);if(t)return t;let n=new Float64Array(dg),r=new Float64Array(dg);for(let t=0;t<dg;t++){let i=t/255;n[t]=fg*i*i,r[t]=vg(n[t],e)[0]}let i={p:e,r:n,length:r};return yg.set(e,i),i}function xg(e,t){if(t>=e.length[255])return Math.max(e.r[255],t*.5);let n=0,r=255;for(;r-n>1;){let i=n+r>>>1;e.length[i]<t?n=i:r=i}let i=(t-e.length[n])/(e.length[r]-e.length[n]);return e.r[n]+(e.r[r]-e.r[n])*i}function Sg(e,t,n,r){let i=e.b.x-e.a.x,a=e.b.y-e.a.y,o=Math.hypot(i,a);if(!(o>0))return t.H;let s=t.H/o,c=(t.L0===void 0?vg(s,r,t.work)[0]:t.L0/o)*(1+n),l=xg(bg(r),c),u=t.L0===void 0?1:2;for(let e=0;e<Math.min(u,pg);e++){let[e,n]=vg(l,r,t.work);t.work&&(t.work.newton+=1);let i=l-(e-c)/n;if(!Number.isFinite(i)||i<s)break;l=i}return l*o}function Cg(e,t,n){let r=t.eRef>0?Math.min(1,e/t.eRef):1,i=Math.min(1,Math.abs(n)/mg),a=Math.min(p,t.phiMax)*r*i,o=t.tau===void 0?0:t.tau;return o===0?Math.min(p,a):Math.min(p,Math.max(0,a+o))}function wg(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=t.tau===void 0?0:t.tau;if(n===0&&r===0)return Zh(e,{H:t.H,p:t.p,n:t.n});let i=Number.isFinite(t.p)&&t.p>0?t.p:1,a=Sg(e,t,n,i),o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s);if(!(c>0))return Zh(e,{H:a,p:i,n:t.n});let l=o/c,u=-(s/c),d=l;d<0&&(u=-u,d=-d);let f=Cg(n,t,d),p=Math.sin(f),m=Math.cos(f),h=t.n-1,g=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)g[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)g[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n/h,r=a*Xh(t,i),c=r*p;g[n]={x:e.a.x+o*t+u*c,y:e.a.y+s*t+d*c,z:r*m}}return g}function Tg(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=t.tau===void 0?0:t.tau,o=Number.isFinite(t.p)&&t.p>0?t.p:1,s=i===0&&a===0?t.H:Sg(e,t,i,o),c=e.b.x-e.a.x,l=e.b.y-e.a.y,u=Math.hypot(c,l),d=0,f=0,p=0,m=1;if((i>0||a!==0)&&u>0){d=-(l/u),f=c/u,f<0&&(d=-d,f=-f);let e=Cg(i,t,f);p=Math.sin(e),m=Math.cos(e)}let h=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i/h,r=s*Xh(t,o),u=r*p;n[a]=e.a.x+c*t+d*u,n[a+1]=e.a.y+l*t+f*u,n[a+2]=r*m}}}var Eg={shape:N,shapeInto:P},Dg=new Map([[`bezier`,Eg],[`catenary`,{shape:og,shapeInto:lg}],[`arch`,{shape:wg,shapeInto:Tg}],[`wire`,{shape:st,shapeInto:ct,boundInto:vt,reserve:ne}]]);function Og(e){return Dg.get(e)??Eg}function kg(e){let t=Math.round(e.a.x*10),n=Math.round(e.a.y*10),r=Math.round(e.b.x*10),i=Math.round(e.b.y*10),a=Math.sin(t*12.9898+n*78.233+r*37.719+i*19.913)*43758.5453123;return 2*(a-Math.floor(a))-1}var Ag=1e-12;function jg(e,t,n,r,i,a){let o=r.b.x-r.a.x,s=r.b.y-r.a.y,c=Math.hypot(o,s),l=c>0?-s/c:0,u=c>0?o/c:1,d=l,f=u,p=0;for(let r=0;r<n;r+=1){let a=t+(r===0?0:r-1),o=t+(r===n-1?r:r+1),s=e[o*3]-e[a*3],c=e[o*3+1]-e[a*3+1],m=Math.hypot(s,c),h=d,g=f;m>Ag*Math.max(1,Math.abs(e[o*3+2]-e[a*3+2]))&&(h=-c/m,g=s/m,r>0&&h*d+g*f<0&&(h=-h,g=-g)),d=h,f=g,p+=h*l+g*u;let _=(t+r)*3;i[_]=h,i[_+1]=g,i[_+2]=0}let m=p<0?-1:1;for(let r=0;r<n;r+=1){let o=t+(r===0?0:r-1),s=t+(r===n-1?r:r+1),c=e[s*3]-e[o*3],l=e[s*3+1]-e[o*3+1],u=e[s*3+2]-e[o*3+2],d=(t+r)*3,f=m*i[d],p=m*i[d+1];i[d]=f,i[d+1]=p;let h=-u*p,g=u*f,_=c*p-l*f,v=Math.hypot(h,g,_);v>0?(h/=v,g/=v,_/=v):(h=0,g=0,_=1),a[d]=h,a[d+1]=g,a[d+2]=_}}var Mg=[`source`,`place`,`items`,`upload`,`draw`],Ng=e=>Mg.includes(e),Pg=()=>performance.now();function Fg(e=Pg){let t=NaN,n=null,r=[],i=t=>{if(!Ng(t))throw Error(`段の名が無い: ${String(t)}`);if(n!==null)throw Error(`段 ${n} の中で段 ${t} を始めた(区間は重ならない)`);n=t;let i=e(),a=!1;return()=>{a||(a=!0,r.push({stage:t,start:i,end:e()}),n=null)}};return{begin(){t=e(),r.length=0,n=null},measure:(e,t)=>{let n=i(e);try{return t()}finally{n()}},measureAsync:(e,t)=>{let n=i(e),r;try{r=t()}catch(e){return n(),Promise.reject(e)}return Promise.resolve(r).finally(n)},enter:i,finish(n){let i=e(),a=Number.isFinite(t)?t:i,o=Object.fromEntries(Mg.map(e=>[e,0]));for(let e of r)o[e.stage]+=e.end-e.start;return{start:a,end:i,total:i-a,stages:o,spans:r.map(e=>({...e})),stitches:n}}}}var Ig=33,Lg=.02,Rg=Yh(sm,Lf,{skeleton:Yf,field:Dp,fit:Fp,across:Rp},em(e=>fetch(e)),If),zg=null,Bg=0;function Vg(e,t){return e===null||t===null?e===t:Object.is(e[0],t[0])&&Object.is(e[1],t[1])}var Hg={"no-pair":`下の対が無い`,many:`下の対が多い`,self:`同じ画の交わり`,section:`断面が取れない`,bend:`折れが上限以上`,band:`帯が取れない`,transitive:`併せが自身と交わる`,component:`併せの成分が割れる`};function Ug(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(Hg)){let i=e[r]??0;i>0&&(t+=i,n.push(`${Hg[r]} ${i}`))}return t>0?`重ねられず、重ねないで縫った交わりが ${t} 個(${n.join(`・`)})`:null}var Wg={noData:`データが無い`,loadFailed:`データを読めない`,fitFailed:`当てはめられない`,fieldSplit:`場で画が割れる`};function Gg(e,t){let n=[...e===void 0?[]:[e],...t];return n.length>0?n.join(`。`):null}function Kg(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(Wg)){let i=e[r]??0;i>0&&(t+=i,n.push(`${Wg[r]} ${i}`))}return t>0?`書き順のデータを使えず、字の輪郭で分けた字が ${t} 個(${n.join(`・`)})`:null}function qg(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1){let r=e[n],i=t[n];if(!Object.is(r.a.x,i.a.x)||!Object.is(r.a.y,i.a.y)||!Object.is(r.b.x,i.b.x)||!Object.is(r.b.y,i.b.y))return!1}return!0}function Jg(e,t){if(e===void 0||t===void 0)return e===t;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}function Yg(e){return Z}function Xg(e,t){let n=e.view?{...t,view:e.view}:t;if(!e.mesh)return n;let{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}=e.resolved;return{...n,...e.printLines?{print:{contours:Zg,lines:e.printLines,width:e.resolved.printWidth,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:e.printContours?{print:{contours:e.printContours,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:{},mesh:{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}}}var Zg=Object.freeze([]),Qg=null;function $g(e){Qg=e}function e_(e,t){return t===`off`?{count:0,start:new Uint32Array(1),center:new Float64Array,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,...e.band===void 0?{}:{band:new Float64Array,bandNormal:new Float64Array}}:e}var t_=new WeakMap;function n_(e,t){let n=t/2,r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let t of e)for(let e of[...t.center,...t.shadow])r.minX=Math.min(r.minX,e.x-n),r.minY=Math.min(r.minY,e.y-n),r.maxX=Math.max(r.maxX,e.x+n),r.maxY=Math.max(r.maxY,e.y+n);if(Number.isFinite(r.minX+r.minY+r.maxX+r.maxY))return{x:(r.minX+r.maxX)/2,y:(r.minY+r.maxY)/2}}function r_(e){let t=e.getContext(`webgl2`);if(t){let e=t.getParameter(t.READ_FRAMEBUFFER_BINDING);t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.bindFramebuffer(t.READ_FRAMEBUFFER,e)}else e.getContext(`2d`)?.getImageData(0,0,1,1)}var i_;function a_(e){i_=e,window.__textweaving&&(window.__textweaving.setCamera=e)}var o_=(e,t,n)=>({x:e.x+t,y:e.y+n});function s_(e){return Number.isFinite(e)&&e>0?Math.min(e,2):1}function c_(e,t){return typeof e!=`number`||Number.isNaN(e)?0:Math.min(t,Math.max(0,e))}function l_(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?1:Math.min(e,2)}function u_(e,t){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:t}function d_(e,t,n){return typeof e!=`number`||!Number.isFinite(e)?n:Math.min(t,Math.max(0,e))}function f_(e){return{smax:d_(e.wireSmax,1,F),lref:u_(e.wireLref,80),alignScale:u_(e.alignScale,60)}}var p_=/^#[0-9a-f]{6}$/i;function m_(e){return u_(e.bandWidth,Z.bandWidth)}function h_(e){return e.section===`band`}function g_(e){return h_(e)?0:e.width}function __(e){return h_(e)?m_(e):e.width}function v_(e){return e.stretchMode!==`absolute`}function y_(e){return typeof e.stretchUnit==`number`&&Number.isFinite(e.stretchUnit)?e.stretchUnit:Z.stretchUnit}function b_(e,t,n,r){if(v_(r)||e===0)return e;let i=A(t,n),a=e*y_(r)/i;return Number.isFinite(a)&&a>0?a:0}function x_(e,t,n){return Math.max(2,b_(2,e,t,n))}function S_(e){return Math.max(0,a(e.pitch,g_(e),e.elevation,e.shadowRatio))}function C_(e,t,n){if(t.stitchLayout!==`line`&&t.heightMode!==`free`)return Qh(e,n,t.k);let r=t.k*e;if(!Number.isFinite(r)||!(r>0))return 0;let i=t.heightMax;return typeof i!=`number`||Number.isNaN(i)?r:Math.max(0,Math.min(r,i))}function w_(e,t){let n=new Float64Array(e.length);if(!v_(t)){let e=y_(t);return n.fill(e>0?e:0)}let r=S_(t);for(let i=0;i<e.length;i+=1){let a=e[i],o=Math.hypot(a.b.x-a.a.x,a.b.y-a.a.y);n[i]=A(a,C_(o,t,r))}return n}function T_(e){return e.stretchTiming===`section`?{...e,stretchTiming:`smooth`,stretchGroup:`section`,stretchOrder:`together`}:e}function E_(e){let t=Og(e.model)===Og(`bezier`)?`bezier`:e.model,n=Number.isFinite(e.gravityAlpha)?e.gravityAlpha:Z.gravityAlpha,r=Number.isFinite(e.gravityBeta)?e.gravityBeta:Z.gravityBeta,i=2*Math.PI,a=f_(e);return{...e,linePlace:e.linePlace===`corner`?`corner`:`even`,printShow:e.printShow===`on`?`on`:`off`,threadShow:e.threadShow===`off`?`off`:`on`,printColor:p_.test(e.printColor)?e.printColor:Z.printColor,printOpacity:Number.isFinite(e.printOpacity)?e.printOpacity:Z.printOpacity,printWidth:Number.isFinite(e.printWidth)?e.printWidth:Z.printWidth,stretch:c_(e.stretch,2),stretchMode:v_(e)?`ratio`:`absolute`,stretchUnit:y_(e),twist:c_(e.twist,f),cameraTilt:c_(e.cameraTilt,f),cameraTurn:Number.isFinite(e.cameraTurn)?e.cameraTurn:Z.cameraTurn,cameraZoom:u_(e.cameraZoom,Z.cameraZoom),cameraDragTilt:Number.isFinite(e.cameraDragTilt)?e.cameraDragTilt:Z.cameraDragTilt,cameraDragTurn:Number.isFinite(e.cameraDragTurn)?e.cameraDragTurn:Z.cameraDragTurn,cameraWheelZoom:Number.isFinite(e.cameraWheelZoom)?e.cameraWheelZoom:Z.cameraWheelZoom,cameraPanX:Number.isFinite(e.cameraPanX)?e.cameraPanX:Z.cameraPanX,cameraPanY:Number.isFinite(e.cameraPanY)?e.cameraPanY:Z.cameraPanY,cameraFov:Number.isFinite(e.cameraFov)?e.cameraFov:Z.cameraFov,threadWiden:Number.isFinite(e.threadWiden)?e.threadWiden:Z.threadWiden,threadMinRadius:Number.isFinite(e.threadMinRadius)?e.threadMinRadius:Z.threadMinRadius,tuckRatio:Number.isFinite(e.tuckRatio)?e.tuckRatio:Z.tuckRatio,gravityAlpha:(n%i+i)%i,gravityBeta:Math.min(Math.PI/2,Math.max(0,r)),align:c_(e.align,1),phiMax:c_(e.phiMax,p),phiRef:l_(e.phiRef),model:t,lightAzimuth:Number.isFinite(e.lightAzimuth)?e.lightAzimuth:Z.lightAzimuth,stretchDuration:u_(e.stretchDuration,Z.stretchDuration),stretchTiming:e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,stretchGroup:e.stretchGroup===`section`?`section`:`all`,stretchSpeed:u_(e.stretchSpeed,Z.stretchSpeed),stretchSmoothAccel:Number.isFinite(e.stretchSmoothAccel)?e.stretchSmoothAccel:Z.stretchSmoothAccel,stretchSmoothDecay:Number.isFinite(e.stretchSmoothDecay)?e.stretchSmoothDecay:Z.stretchSmoothDecay,stretchSmoothSnap:Number.isFinite(e.stretchSmoothSnap)?e.stretchSmoothSnap:Z.stretchSmoothSnap,stretchSectionLag:Number.isFinite(e.stretchSectionLag)?e.stretchSectionLag:Z.stretchSectionLag,stretchOrder:e.stretchOrder===`together`?`together`:`sequence`,stretchLineDuration:u_(e.stretchLineDuration,Z.stretchLineDuration),stitchStyle:e.stitchStyle===`hand`?`hand`:`machine`,stretchPull:Number.isFinite(e.stretchPull)?e.stretchPull:Z.stretchPull,stretchPullDelay:Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:Z.stretchPullDelay,wireSmax:a.smax,wireLref:a.lref,alignScale:a.alignScale,section:h_(e)?`band`:`round`,bandWidth:m_(e),bandFront:p_.test(e.bandFront)?e.bandFront:Z.bandFront,bandBack:p_.test(e.bandBack)?e.bandBack:Z.bandBack,bandThickness:Number.isFinite(e.bandThickness)?e.bandThickness:Z.bandThickness,material:e.material===`silk`||e.material===`rubber`||e.material===`glass`?e.material:`standard`,silkGloss:Number.isFinite(e.silkGloss)?e.silkGloss:Z.silkGloss,silkSharpness:Number.isFinite(e.silkSharpness)?e.silkSharpness:Z.silkSharpness,silkShift:Number.isFinite(e.silkShift)?e.silkShift:Z.silkShift,silkStreak:Number.isFinite(e.silkStreak)?Math.max(0,e.silkStreak):Z.silkStreak,silkDim:Number.isFinite(e.silkDim)?Math.min(1,Math.max(0,e.silkDim)):Z.silkDim,rubberGloss:Number.isFinite(e.rubberGloss)?e.rubberGloss:Z.rubberGloss,rubberSharpness:Number.isFinite(e.rubberSharpness)?e.rubberSharpness:Z.rubberSharpness,rubberRim:Number.isFinite(e.rubberRim)?e.rubberRim:Z.rubberRim,glassColor:p_.test(e.glassColor)?e.glassColor:Z.glassColor,glassTint:Number.isFinite(e.glassTint)?e.glassTint:Z.glassTint,glassMode:e.glassMode===`scatter`?`scatter`:`absorb`,glassHaze:Number.isFinite(e.glassHaze)?Math.max(0,e.glassHaze):Z.glassHaze,glassEdge:Number.isFinite(e.glassEdge)?e.glassEdge:Z.glassEdge,glassMirror:Number.isFinite(e.glassMirror)?e.glassMirror:Z.glassMirror,glassGloss:Number.isFinite(e.glassGloss)?e.glassGloss:Z.glassGloss,glassSharpness:Number.isFinite(e.glassSharpness)?e.glassSharpness:Z.glassSharpness,glassEta:Number.isFinite(e.glassEta)?e.glassEta:Z.glassEta,glassDispersion:Number.isFinite(e.glassDispersion)?e.glassDispersion:Z.glassDispersion,glassSecondGloss:Number.isFinite(e.glassSecondGloss)?e.glassSecondGloss:Z.glassSecondGloss,glassSecondWidth:Number.isFinite(e.glassSecondWidth)?e.glassSecondWidth:Z.glassSecondWidth,glassDispersionMode:e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,glassSecondShift:Number.isFinite(e.glassSecondShift)?e.glassSecondShift:Z.glassSecondShift,glassShadowClear:Number.isFinite(e.glassShadowClear)?e.glassShadowClear:Z.glassShadowClear,glassCausticGain:Number.isFinite(e.glassCausticGain)?e.glassCausticGain:Z.glassCausticGain,glassCausticSamples:Number.isFinite(e.glassCausticSamples)?Math.max(1,Math.round(e.glassCausticSamples)):Z.glassCausticSamples,glassCausticBend:Number.isFinite(e.glassCausticBend)?e.glassCausticBend:Z.glassCausticBend,fuzzAmount:Number.isFinite(e.fuzzAmount)?e.fuzzAmount:Z.fuzzAmount,fuzzLength:Number.isFinite(e.fuzzLength)?e.fuzzLength:Z.fuzzLength,fuzzCurl:Number.isFinite(e.fuzzCurl)?e.fuzzCurl:Z.fuzzCurl,fuzzLean:Number.isFinite(e.fuzzLean)?e.fuzzLean:Z.fuzzLean,fuzzWidth:Number.isFinite(e.fuzzWidth)?e.fuzzWidth:Z.fuzzWidth,fuzzOpacity:Number.isFinite(e.fuzzOpacity)?e.fuzzOpacity:Z.fuzzOpacity,fuzzGloss:Number.isFinite(e.fuzzGloss)?e.fuzzGloss:Z.fuzzGloss,fuzzSharpness:Number.isFinite(e.fuzzSharpness)?e.fuzzSharpness:Z.fuzzSharpness,fuzzRootDark:Number.isFinite(e.fuzzRootDark)?e.fuzzRootDark:Z.fuzzRootDark,fuzzTolerance:Number.isFinite(e.fuzzTolerance)?e.fuzzTolerance:Z.fuzzTolerance,shadowPenumbraDownscale:Number.isFinite(e.shadowPenumbraDownscale)?e.shadowPenumbraDownscale:Z.shadowPenumbraDownscale,shadowCoreDownscale:Number.isFinite(e.shadowCoreDownscale)?e.shadowCoreDownscale:Z.shadowCoreDownscale,fuzzShadow:Number.isFinite(e.fuzzShadow)?e.fuzzShadow:Z.fuzzShadow,fuzzShadowDownscale:Number.isFinite(e.fuzzShadowDownscale)?e.fuzzShadowDownscale:Z.fuzzShadowDownscale,fuzzShadowTolerance:Number.isFinite(e.fuzzShadowTolerance)?e.fuzzShadowTolerance:Z.fuzzShadowTolerance,fuzzShadowTaps:Number.isFinite(e.fuzzShadowTaps)?e.fuzzShadowTaps:Z.fuzzShadowTaps,fuzzFlowReach:Number.isFinite(e.fuzzFlowReach)?e.fuzzFlowReach:Z.fuzzFlowReach,fuzzHoleWindow:Number.isFinite(e.fuzzHoleWindow)?e.fuzzHoleWindow:Z.fuzzHoleWindow,plyMode:e.plyMode===`normal`?`normal`:`shade`,plyProfile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,plyGain:Number.isFinite(e.plyGain)?e.plyGain:Z.plyGain,plyNotch:Number.isFinite(e.plyNotch)?e.plyNotch:Z.plyNotch,light:{dir:s(e.lightAzimuth),elevation:e.elevation}}}function D_(e,t,n,r,i,a,o){let s={dir:n.light.dir,elevation:n.elevation},c=S_(n),l=c_(n.phiMax,p),u=c_(n.twist,f),d=c_(n.align,1),m=f_(n),h=2*Math.PI,g={alpha:(n.gravityAlpha%h+h)%h,beta:Math.min(Math.PI/2,Math.max(0,n.gravityBeta))};r.reserve?.(t.length);for(let f=0;f<t.length;f+=1){let p=t[f],h=c_(i===void 0?n.stretch:i[f],2);if(o){let e=f*4;if(o.valid[f]===1&&Object.is(o.e[f],h)&&Object.is(o.ends[e],p.a.x)&&Object.is(o.ends[e+1],p.a.y)&&Object.is(o.ends[e+2],p.b.x)&&Object.is(o.ends[e+3],p.b.y))continue;o.valid[f]=1,o.e[f]=h,o.ends[e]=p.a.x,o.ends[e+1]=p.a.y,o.ends[e+2]=p.b.x,o.ends[e+3]=p.b.y}let _=Math.hypot(p.b.x-p.a.x,p.b.y-p.a.y),v=e.start[f],y=C_(_,n,c),b=b_(h,p,y,n),x=v_(n)?void 0:x_(p,y,n);r.shapeInto(p,{e:b,H:y,p:n.p,n:Ig,phiMax:l,eRef:l_(n.phiRef),tau:a===void 0?u*kg(p):a,twist:u,gravity:g,align:d,...m,...x===void 0?{}:{eMax:x}},e.center,v*3);let S=e.start[f+1]-v,C=Math.tan(s.elevation);for(let t=0;t<S;t+=1){let n=v+t,r=v+(t===0?0:t-1),i=v+(t===S-1?t:t+1),a=e.center[i*3]-e.center[r*3],o=e.center[i*3+1]-e.center[r*3+1],c=Math.hypot(a,o),l=-o/c,u=a/c;e.normal[n*2]=l,e.normal[n*2+1]=u,O_(e,n,s.dir,C),e.lightSide[n]=s.dir.x*l+s.dir.y*u}e.band&&e.bandNormal&&jg(e.center,v,S,p,e.band,e.bandNormal)}}function O_(e,t,n,r){let i=e.center[t*3],a=e.center[t*3+1],o=e.center[t*3+2];if(o===0)e.shadow[t*2]=i,e.shadow[t*2+1]=a;else{let s=o/r;e.shadow[t*2]=i-n.x*s,e.shadow[t*2+1]=a-n.y*s}}function k_(e,t,n,r,i,a){let o=h_(r),s=(o?m_(r):r.width)/2,c=o?Math.max(0,Number.isFinite(r.bandThickness)?r.bandThickness:0)+Lg:2*s,l=a({center:e.center,start:e.start,count:e.count,candidates:i.candidates,press:i.press,radius:s,clearance:c});if(!l.ok)return;let u=e.start[e.count];if(l.s.length<u||l.lift.length<u)return;let{s:d,lift:f}=l,p=Math.tan(r.elevation),m=r.light.dir;for(let n=0;n<u;n+=1){let r=d[n],i=f[n];if(r===1&&i===0)continue;let a=e.center[n*3+2]*r+i;t.center[n*3+2]=a,O_(t,n,m,p)}if(t.band&&t.bandNormal)for(let e=0;e<t.count;e+=1){let r=t.start[e];jg(t.center,r,t.start[e+1]-r,n[e],t.band,t.bandNormal)}}function A_(e,t,n){let r=e.start[e.count];for(let i=0;i<r;i+=1)e.center[i*3]+=t,e.center[i*3+1]+=n,e.shadow[i*2]+=t,e.shadow[i*2+1]+=n;e.offsetX=t,e.offsetY=n}function j_(e){return[e.model,e.section,e.bandWidth,e.light.dir.x,e.light.dir.y,e.lightAzimuth,e.elevation,e.pitch,g_(e),e.shadowRatio,e.k,e.stitchLayout,e.heightMode,e.heightMax,e.p,e.phiMax,e.phiRef,e.twist,e.align,e.wireSmax,e.wireLref,e.alignScale,e.gravityAlpha,e.gravityBeta,e.stretchMode,e.stretchUnit]}function M_(e,t){if(!e||e.length!==t.length)return!1;for(let n=0;n<t.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}function N_(e=Np){let t,n,r,i,a=0,o=e=>{let t=e*Ig;return a+=5,{count:e,start:new Uint32Array(e+1),center:new Float64Array(t*3),shadow:new Float64Array(t*2),normal:new Float64Array(t*2),lightSide:new Float64Array(t)}};return{build(s,c,l,u){t&&n&&r&&t.count===s.length||(t=o(s.length),n=o(s.length),r={e:new Float64Array(s.length),ends:new Float64Array(s.length*4),valid:new Uint8Array(s.length)},i=void 0);let d=j_(c);M_(i,d)||r.valid.fill(0),i=d,h_(c)?(t.band&&t.bandNormal&&t.band.length===t.center.length||(t.band=new Float64Array(t.center.length),t.bandNormal=new Float64Array(t.center.length),a+=2,r.valid.fill(0)),n.band&&n.bandNormal&&n.band.length===n.center.length||(n.band=new Float64Array(n.center.length),n.bandNormal=new Float64Array(n.center.length),a+=2)):(t.band=void 0,t.bandNormal=void 0,n.band=void 0,n.bandNormal=void 0);for(let e=0;e<=s.length;e+=1)t.start[e]=e*Ig;return D_(t,s,c,Og(c.model),l,void 0,r),n.start.set(t.start),n.center.set(t.center),n.shadow.set(t.shadow),n.normal.set(t.normal),n.lightSide.set(t.lightSide),n.band&&n.bandNormal&&t.band&&t.bandNormal&&(n.band.set(t.band),n.bandNormal.set(t.bandNormal)),u&&u.overlap===`stack`&&k_(t,n,s,c,u,e),n},get allocations(){return a}}}function P_(e){let t=[];for(let n=0;n<e.count;n+=1){let r=[],i=[],a=[],o=[];for(let t=e.start[n];t<e.start[n+1];t+=1)r.push({x:e.center[t*3],y:e.center[t*3+1],z:e.center[t*3+2]}),i.push({x:e.shadow[t*2],y:e.shadow[t*2+1]}),a.push({x:e.normal[t*2],y:e.normal[t*2+1]}),o.push(e.lightSide[t]);t.push({center:r,shadow:i,normal:a,lightSide:o})}return t}function F_(e,t,n,r,i){let a=e.length*Ig,o={count:e.length,start:new Uint32Array(e.length+1),center:new Float64Array(a*3),shadow:new Float64Array(a*2),normal:new Float64Array(a*2),lightSide:new Float64Array(a)};for(let t=0;t<=e.length;t+=1)o.start[t]=t*Ig;return D_(o,e,t,n,r,i),P_(o)}async function I_(e,t,n){if(typeof document>`u`||typeof window>`u`)throw Error(`drawTextWeaving requires a browser DOM`);let r=t??document.querySelector(`canvas`);if(!r)throw Error(`The page needs a canvas element`);let i=Fg();i.begin();let a=E_(e),{light:o,...s}=a,{stitches:c,bounds:l,flow:d,fallback:f,stack:p,crossFallbacks:m,dataFallbacks:h,lineSourceFallback:g,lineSvgNote:_,lineStitchNote:v,printLines:y}=await Rg.get({...a,strokeDataVersion:Kp,lineSvg:Qg?.q??null},i),b=a.printShow===`on`?y:void 0,x=a.printShow===`on`&&!y?await i.measureAsync(`source`,()=>Rg.outline(a.text,a.font)):void 0,S=a.stitchLayout===`line`&&a.lineSource===`svg`,C=p&&a.strokeOverlap===`stack`?{overlap:`stack`,press:a.strokeOverlapPress,candidates:p}:void 0,w=C?[Rg.builds,C.press]:null,T=d;if(!T){zg?.builds!==Rg.builds&&(zg={builds:Rg.builds,orders:{}});let e=a.stitchStyle===`hand`?`hand`:`machine`;T=zg.orders[e],T||(T=i.measure(`items`,()=>cm(c,a.angle,a.pitch,e)),zg.orders[e]=T,Bg+=1)}let E=T.order,D=t_.get(r),O=D?.itemsStage??N_(),k=n!==void 0&&n.length===c.length?Float64Array.from(n,e=>c_(e,2)):void 0,A=j_(a),j=__(a),M=[...A,j],N=D?.zeroCache,P;P=N&&qg(N.stitches,c)&&M_(N.key,M)?N:i.measure(`items`,()=>{let e=F_(c,a,Og(a.model),c.map(()=>0),0);return{stitches:c,key:M,center:n_(e,j)}});let F=s_(window.devicePixelRatio),I=window.innerWidth,ee=window.innerHeight,L={cssW:I,cssH:ee,dpr:F,scale:1},R=a.cameraTilt,z=a.cameraTurn,B=a.cameraZoom,V=P.center,{offsetX:H,offsetY:te,center:U}=lu({zeroCenter:V,viewportWidth:I,viewportHeight:ee,panX:a.cameraPanX,panY:a.cameraPanY,devicePixelRatio:window.devicePixelRatio}),W=D?.itemsCache,ne;if(W&&qg(W.stitches,c)&&M_(W.key,A)&&Object.is(W.stretch,a.stretch)&&Jg(W.stretches,k)&&Object.is(W.offsetX,H)&&Object.is(W.offsetY,te)&&Vg(W.stackKey,w))ne=W;else{let e=i.measure(`items`,()=>{let e=O.build(c,a,k,C);return A_(e,H,te),e});ne={stitches:c,key:A,stretch:a.stretch,stretches:k,offsetX:H,offsetY:te,stackKey:w,typed:e,items:i.measure(`items`,()=>P_(e))}}let G=ne.typed,re=ne.items,K=D;if(!K){let e,t=!0,n=!1;try{let t=r;e=ac(r,{...L,nonBlockingPrograms:!0,onProgramsRedrawn:()=>t.dispatchEvent(new Event(U_))}),n=!0}catch{e=Eu(r,L),t=!1}K={renderer:e,webgl:t,viewportWidth:I,viewportHeight:ee,dpr:F,rendererBuilds:1,itemsStage:O,localStitches:c,resolved:a,typedItems:G,offsetX:0,offsetY:0,printContours:x?.contours,printLines:b,...n?{mesh:!0}:{}},t_.set(r,K)}let ie=K.webgl?R:0,q=K.webgl?z:0,ae=K.webgl?B:1,oe=ie!==0||q!==0||ae!==1,J=K.mesh!==void 0;K.renderer.resize(L),D&&(K.viewportWidth=I,K.viewportHeight=ee,K.dpr=F);let se=oe||J?{tilt:ie,turn:q,zoom:ae,center:U}:void 0,ce={x:l.x+H,y:l.y+te,w:l.w,h:l.h},le=K.stitchesCache,ue=le&&le.local===ne.stitches&&Object.is(le.offsetX,H)&&Object.is(le.offsetY,te)?le.stitches:i.measure(`items`,()=>c.map(({a:e,b:t})=>({a:o_(e,H,te),b:o_(t,H,te)})));K.stitchesCache={local:ne.stitches,offsetX:H,offsetY:te,stitches:ue},r.style.position=`fixed`,r.style.left=`0px`,r.style.top=`0px`,r.style.transform=`none`;let de={bounds:ce,offsetX:H,offsetY:te,params:s,stitches:ue,items:re,display:{scale:1,dpr:F,cssW:I,cssH:ee},view:{tilt:ie,turn:q,zoom:ae,center:U},stitchBuilds:Rg.builds,printShow:a.printShow,threadShow:a.threadShow,outlineBuilds:Rg.outlineBuilds,stitchOrder:E,stitchSectionStarts:T.starts,stitchOrderBuilds:Bg,stitchLayout:d?a.stitchLayout===`stroke`?`stroke`:a.stitchLayout===`line`?`line`:`flow`:`flat`,stitchLayoutNote:f??null,lineSource:d&&a.stitchLayout===`line`&&y?`svg`:`text`,lineSourceNote:a.stitchLayout===`line`?Gg(S?g:void 0,[..._===void 0?[]:[_],...v===void 0?[]:[v],...S?Qg?.notes??[]:[]]):null,strokeOverlapNote:C?Ug(m):null,strokeSourceNote:d&&a.stitchLayout===`stroke`&&a.strokeSource===`kanjivg`?Kg(h):null,rendererBuilds:K.rendererBuilds,animFrames:window.__textweaving?.animFrames??0,playing:window.__textweaving?.playing??!1,typedAllocations:O.allocations,wireClamps:De().clamps,wireUnconverged:De().unconverged,peek:()=>P_(G),stretches:()=>_v(K),...i_?{setCamera:i_}:{},stageTimes:void 0};K.stretches=k,K.stack=C,K.localStitches=c,K.resolved=a,K.typedItems=G,K.zeroCache=P,K.itemsCache=ne,K.offsetX=H,K.offsetY=te,K.printContours=x?.contours,K.printLines=b,K.view=se,K.snapshot=de;let fe=Xg(K,u(a));if(!(X_(K,de.stitchLayout)&&K.renderer.drawCamera?.(G,fe,ne,i)===!0)){let e=hv(K,G,k,E,T.starts);K.renderer.drawTyped(e_(e,a.threadShow),fe,i)}if(window.__textweavingStageSync===!0&&i.measure(`draw`,()=>r_(r)),de.stageTimes=i.finish(ue.length),window.__textweaving=de,yv(K)){let e=ev(K);e.gpu&&rv(K,e)}return Ov(K),de}function L_(e){let t=e??document.querySelector(`canvas`);if(t)return t_.get(t)?.webgl}function R_(e){let t=e??document.querySelector(`canvas`);return t?t_.get(t)?.snapshot?.strokeOverlapNote??null:null}function z_(e){let t=e??document.querySelector(`canvas`);return t?t_.get(t)?.snapshot?.strokeSourceNote??null:null}function B_(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));if(t)return t_.get(t)?.snapshot?.lineSource}function V_(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));return t?t_.get(t)?.snapshot?.lineSourceNote??null:null}function H_(e){let t=e??document.querySelector(`canvas`);return t?t_.get(t)?.snapshot?.stitchLayoutNote??null:null}var U_=`textweaving:programs-redrawn`;function W_(e){let t=e??document.querySelector(`canvas`);return t?t_.get(t)?.renderer.hairNote?.()??null:null}function G_(e){let t=e??document.querySelector(`canvas`);return t?t_.get(t)?.renderer.materialNote?.()??null:null}function K_(e,t){let n=t??document.querySelector(`canvas`);if(!n)return;let r=t_.get(n);r?.snapshot&&(r.snapshot.playing=e)}var q_=Float64Array.from({length:9},(e,t)=>t===8?2:2*(t/8)**2);function J_(e){if(!v_(e))return q_;let t=l_(e.phiRef);return!(t>0&&t<2)||q_.some(e=>Math.abs(e-t)<=1e-9)?q_:Float64Array.from([...q_,t].sort((e,t)=>e-t))}function Y_(e){return e.mesh===!0&&e.renderer.drawStretch!==void 0&&e.snapshot!==void 0&&e.stack===void 0&&e.resolved.threadShow!==`off`}function X_(e,t){return e.mesh===!0&&e.renderer.drawCamera!==void 0&&t===`line`&&e.stack===void 0&&e.resolved.threadShow!==`off`}var Z_=64,Q_=0;function $_(e){return e.resolved.model===`wire`&&e.renderer.stretchGpuUsable?.()===!0}function ev(e){let t=[...j_(e.resolved),$_(e)],n=e.stretchJob;if(n&&M_(n.key,t)&&Object.is(n.offsetX,e.offsetX)&&Object.is(n.offsetY,e.offsetY)&&qg(n.stitches,e.localStitches))return n.stitches=e.localStitches,n;let r={stitches:e.localStitches,key:t,offsetX:e.offsetX,offsetY:e.offsetY,steps:(function*(){})()};if(t[t.length-1]===!0)for(r.steps=iv(r,e.resolved);!r.steps.next().done;);else r.steps=av(r,e.resolved);return e.stretchJob=r,r}var tv=8;function nv(e,t){let n=e.stitches,r=n.length,i=S_(t),a=c_(t.align,1),{alignScale:o}=f_(t),s=new Float32Array(r*tv);for(let c=0;c<r;c+=1){let r=n[c],l=C_(Math.hypot(r.b.x-r.a.x,r.b.y-r.a.y),t,i),u=c*tv;s[u]=r.a.x+e.offsetX,s[u+1]=r.a.y+e.offsetY,s[u+2]=r.b.x-r.a.x,s[u+3]=r.b.y-r.a.y,s[u+4]=Pe(r,{align:a,alignScale:o}),s[u+5]=+!!ke(r),s[u+6]=l,s[u+7]=A(r,l)}return s}function rv(e,t){t.gpu&&t.inputsSent!==e.renderer&&e.renderer.stretchInputs?.(t.gpu.inputs,nv(t,e.resolved),t.stitches.length)===!0&&(t.inputsSent=e.renderer)}function*iv(e,t){let n=e.stitches,r=n.length,i=Ig,a=J_(t),o=new Float64Array(r*i*3);for(let t=0;t<r;t+=1){let{a:r,b:a}=n[t];o[t*i*3]=r.x+e.offsetX,o[t*i*3+1]=r.y+e.offsetY,o[(t*i+i-1)*3]=a.x+e.offsetX,o[(t*i+i-1)*3+1]=a.y+e.offsetY}let s={count:r,start:Uint32Array.from({length:r+1},(e,t)=>t*i),center:o,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,offsetX:e.offsetX,offsetY:e.offsetY},c=2*Math.PI,l=f_(t),u={model:`wire`,inputs:e,count:r,wire:{eRef:l_(t.phiRef),twist:c_(t.twist,f),alpha:(t.gravityAlpha%c+c)%c,beta:Math.min(Math.PI/2,Math.max(0,t.gravityBeta)),smax:l.smax,lref:l.lref,ratio:v_(t),unit:y_(t)},light:{x:t.light.dir.x,y:t.light.dir.y,tanElevation:Math.tan(t.elevation)},knots:!0};e.gpu=u;let d=Array.from(a,()=>s);e.grid=a,e.levels={levels:d,stretches:a,gpu:{...u,knots:!1}},e.table={levels:d,stretches:a,gpu:u}}function*av(e,t){let n=e.stitches,r=n.length,i=J_(t),a=i.length,o=Ig,{reserve:s,...c}=Og(t.model),l=Array.from(i,()=>({count:r,start:Uint32Array.from({length:r+1},(e,t)=>t*o),center:new Float64Array(r*o*3),shadow:new Float64Array(r*o*2),normal:new Float64Array(r*o*2),lightSide:new Float64Array(r*o),offsetX:e.offsetX,offsetY:e.offsetY})),u=Math.min(Z_,Math.max(1,r)),d={count:u,start:Uint32Array.from({length:u+1},(e,t)=>t*o),center:new Float64Array(u*o*3),shadow:new Float64Array(u*o*2),normal:new Float64Array(u*o*2),lightSide:new Float64Array(u*o)};for(let s=0;s<a;s+=1){let a={...t,stretch:i[s]},f=l[s];for(let t=0;t<r;t+=u){let i=Math.min(u,r-t),s={...d,count:i,start:d.start.subarray(0,i+1)};D_(s,n.slice(t,t+i),a,c),Q_+=i,A_(s,e.offsetX,e.offsetY),f.center.set(s.center.subarray(0,i*o*3),t*o*3),f.shadow.set(s.shadow.subarray(0,i*o*2),t*o*2),f.normal.set(s.normal.subarray(0,i*o*2),t*o*2),f.lightSide.set(s.lightSide.subarray(0,i*o),t*o),yield}}let f=new Float64Array(a*r);for(let e=0;e<a;e+=1){let t=l[e];for(let n=0;n<r;n+=1){let i=0;for(let e=t.start[n];e<t.start[n+1];e+=1)t.center[e*3+2]>i&&(i=t.center[e*3+2]);f[e*r+n]=i,(n+1)%Z_===0&&(yield)}}e.grid=i,e.tops=f,e.levels={levels:l,stretches:i},yield;let p=yield*lv(e,t,l,i);if(p){let t=p.items.length,n=new Float64Array(t*r);for(let e=0;e<t;e+=1){let t=p.items[e];for(let i=0;i<r;i+=1){let a=0;for(let e=t.start[i];e<t.start[i+1];e+=1)t.center[e*3+2]>a&&(a=t.center[e*3+2]);n[e*r+i]=a,(i+1)%Z_===0&&(yield)}yield}e.layerTops=n}e.table=p?{levels:l,stretches:i,layers:p}:e.levels}var ov=32,sv=.1;function cv(e,t){return e<=0?t/4:(e+t)/2}function*lv(e,t,n,r){let i=e.stitches,a=i.length,o=r.length;if(a===0||o<2||o>ov||h_(t)||n.some(e=>e.count!==a))return;let s=Ig;if(n.some(e=>e.start[a]!==a*s))return;let c,{reserve:l,...u}=Og(t.model),d=(n,r)=>{let a=n.length;if(a===0)return[];(!c||c.count<a)&&(c={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*s),center:new Float64Array(a*s*3),shadow:new Float64Array(a*s*2),normal:new Float64Array(a*s*2),lightSide:new Float64Array(a*s)});let o={...c,count:a,start:c.start.subarray(0,a+1)};if(D_(o,n.map(e=>i[e]),t,u,r),Q_+=a,o.start[a]!==a*s)throw Error(`stretchLayersSteps: 線の点の数が THREAD_POINTS でない`);return A_(o,e.offsetX,e.offsetY),n.map((e,t)=>({e:r[t],center:o.center.slice(t*s*3,(t+1)*s*3),shadow:o.shadow.slice(t*s*2,(t+1)*s*2),normal:o.normal.slice(t*s*2,(t+1)*s*2),lightSide:o.lightSide.slice(t*s,(t+1)*s)}))},f=(e,t)=>{let i=n[e],a=t*s;return{e:r[e],center:i.center.slice(a*3,(a+s)*3),shadow:i.shadow.slice(a*2,(a+s)*2),normal:i.normal.slice(a*2,(a+s)*2),lightSide:i.lightSide.slice(a,a+s)}},p=(e,t,n)=>{let r=0;for(let i=0;i<e.center.length;i+=1){let a=Math.abs((e.center[i]+t.center[i])/2-n.center[i]);a<=r||(r=Number.isFinite(a)?a:1/0)}return r},m=[],h=[];for(let e=0;e<a;e+=1){m.push(Array.from({length:o},(t,n)=>f(n,e)));for(let t=0;t+1<o;t+=1)h.push({line:e,left:m[e][t],right:m[e][t+1]});(e+1)%Z_===0&&(yield)}for(;h.length>0;){let e=new Map;for(let t=0;t<h.length;t+=Z_){let n=h.slice(t,t+Z_),r=d(n.map(e=>e.line),n.map(e=>cv(e.left.e,e.right.e)));n.forEach((t,n)=>{let i=p(t.left,t.right,r[n]);if(!(i>sv))return;let a=e.get(t.line)??[];a.push({q:t,mid:r[n],error:i}),e.set(t.line,a)}),yield}let t=[],n=0;for(let[r,i]of e){let e=m[r];i.sort((e,t)=>t.error-e.error);for(let{q:n,mid:a}of i){if(e.length>=ov)break;e.splice(e.indexOf(n.left)+1,0,a),t.push({line:r,left:n.left,right:a},{line:r,left:a,right:n.right})}n+=1,n%Z_===0&&(yield)}h=t}let g=o;for(let e of m)e.length>g&&(g=e.length);let _=g,v=new Float32Array(a*_),y=[];for(let t=0;t<_;t+=1){let r={count:a,start:n[0].start.slice(),center:new Float64Array(a*s*3),shadow:new Float64Array(a*s*2),normal:new Float64Array(a*s*2),lightSide:new Float64Array(a*s),offsetX:e.offsetX,offsetY:e.offsetY};for(let e=0;e<a;e+=1){let n=m[e],i=n[Math.min(t,n.length-1)],a=e*s;r.center.set(i.center,a*3),r.shadow.set(i.shadow,a*2),r.normal.set(i.normal,a*2),r.lightSide.set(i.lightSide,a),v[e*_+t]=i.e,(e+1)%Z_===0&&(yield)}y.push(r),yield}return{items:y,knots:v}}var uv=4,dv;function fv(e,t,n){let r=e.stretchJob,i=e.localStitches,a=i.length;if(!r||r.stitches!==i||a===0||n===r.levels&&r.table!==r.levels)return;if(n.gpu)return e.renderer.stretchTop?.(n,t,c_(e.resolved.stretch,2));let o=n.layers;if(o&&n===r.table&&r.layerTops)return pv(o,r.layerTops,a,t,c_(e.resolved.stretch,2));let s=r.grid,c=r.tops;if(!s||!c||c.length!==s.length*a)return;let l=s.length,u=c_(e.resolved.stretch,2),d=Math.min(uv,a),f=new Int32Array(d).fill(-1),p=new Float64Array(d).fill(-1/0);for(let e=0;e<a;e+=1){let n=t!==void 0&&t.length===a?t[e]:u,r=Math.min(s[l-1],Math.max(s[0],Number.isFinite(n)?n:s[0])),i=0;for(let e=1;e<l-1;e+=1)r>=s[e]&&(i=e);let o=s[i+1]-s[i],m=o>0?Math.min(1,Math.max(0,(r-s[i])/o)):0,h=c[i*a+e],g=h+(c[(i+1)*a+e]-h)*m;if(!(g>p[d-1]))continue;let _=d-1;for(;_>0&&g>p[_-1];)p[_]=p[_-1],f[_]=f[_-1],--_;p[_]=g,f[_]=e}dv||={count:1,start:Uint32Array.from([0,Ig]),center:new Float64Array(99),shadow:new Float64Array(66),normal:new Float64Array(66),lightSide:new Float64Array(Ig)};let m=dv,{reserve:h,...g}=Og(e.resolved.model),_=0;for(let n of f){if(n<0)continue;let r=t!==void 0&&t.length===a?t[n]:u;D_(m,[i[n]],e.resolved,g,[r]);for(let e=0;e<Ig;e+=1)m.center[e*3+2]>_&&(_=m.center[e*3+2])}return _}function pv(e,t,n,r,i){let a=e.items.length,o=e.knots,s=Math.min(uv,n),c=new Int32Array(s).fill(-1),l=new Float64Array(s).fill(-1/0),u=new Int32Array(s),d=new Float64Array(s);for(let e=0;e<n;e+=1){let f=r!==void 0&&r.length===n?r[e]:i,p=e*a,m=Math.min(o[p+a-1],Math.max(o[p],Number.isFinite(f)?f:o[p])),h=0;for(let e=1;e<a-1;e+=1)m>=o[p+e]&&o[p+e+1]>o[p+e]&&(h=e);let g=o[p+h],_=o[p+h+1],v=g<=0,y=v?Math.sqrt(Math.max(m,0)):m-g,b=v?Math.sqrt(Math.max(_,0)):_-g,x=b>0?Math.min(1,Math.max(0,y/b)):0,S=t[h*n+e],C=S+(t[(h+1)*n+e]-S)*x;if(!(C>l[s-1]))continue;let w=s-1;for(;w>0&&C>l[w-1];)l[w]=l[w-1],c[w]=c[w-1],u[w]=u[w-1],d[w]=d[w-1],--w;l[w]=C,c[w]=e,u[w]=h,d[w]=x}let f=0;for(let t=0;t<s;t+=1){let n=c[t];if(n<0)continue;let r=e.items[u[t]],i=e.items[u[t]+1],a=d[t];for(let e=r.start[n];e<r.start[n+1];e+=1){let t=r.center[e*3+2]+(i.center[e*3+2]-r.center[e*3+2])*a;t>f&&(f=t)}}return f}function mv(e){let t=e.resolved,n=S_(t),r=[n,t.k,t.heightMode,t.heightMax,t.stitchLayout],i=e.flowL0;if(i&&qg(i.stitches,e.localStitches)&&M_(i.key,r))return i.l0;let a=Float64Array.from(e.localStitches,e=>A(e,C_(Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y),t,n)));return e.flowL0={stitches:e.localStitches,key:r,l0:a},a}function hv(e,t,n,r,i){if(t.count!==e.localStitches.length)return t;let a=gv(e,n,r,i);return a?{...t,flow:a}:t}function gv(e,t,n,r){let i=e.resolved;if(!(Number.isFinite(i.fuzzAmount)&&i.fuzzAmount>0))return;let a=e.localStitches.length;return{stretches:t!==void 0&&t.length===a?t:new Float64Array(a).fill(c_(i.stretch,2)),l0:mv(e),mode:v_(i)?`ratio`:`absolute`,unit:y_(i),order:n,starts:r}}function _v(e){return e.stretches?Array.from(e.stretches):e.localStitches.map(()=>e.resolved.stretch)}function vv(e){let t=e.resolved.fuzzAmount;return e.snapshot?.stitchLayout===`line`&&!(Number.isFinite(t)&&t>0)}function yv(e){if(!Y_(e)||h_(e.resolved)||e.renderer.prepareStretch===void 0)return!1;let t=e.renderer.stretchStyleUsable;return t===void 0||t(Xg(e,u(e.resolved)))}function bv(e){if(!yv(e))return!1;let t=ev(e);return t.table!==void 0&&e.renderer.stretchReady?.(t.table,Xg(e,u(e.resolved)))===!0}function xv(e,t){let n=e.renderer;if(!yv(e)||!n.prepareStretch)return`refused`;let r=ev(e),i=Xg(e,u(e.resolved)),a=vv(e);if(rv(e,r),r.gpu&&r.table)return n.prepareStretch(r.table,i,t);for(;!r.table&&t();)if(a&&r.levels&&n.stretchReady?.(r.levels,i)!==!0){if(n.prepareStretch(r.levels,i,t)===`refused`)return`refused`}else if(r.steps.next().done&&!r.table)return`refused`;return r.table?n.prepareStretch(r.table,i,t):`pending`}var Sv=!1,Cv=!1;function wv(){if(Cv||typeof window>`u`||typeof window.addEventListener!=`function`)return;Cv=!0;let e=()=>{Sv=!0};for(let t of[`pointerdown`,`keydown`,`input`])window.addEventListener(t,e,{capture:!0,passive:!0})}function Tv(){let e=globalThis.navigator?.scheduling;return typeof e?.isInputPending==`function`&&e.isInputPending()===!0}var Ev=12,Dv=4;function Ov(e){if(e.stretchIdle||!yv(e))return;e.stretchIdle=!0,wv();let t=t=>{if(e.stretchIdle=!1,Sv){Sv=!1,Ov(e);return}let n=performance.now(),r=Q_,i=t&&!t.didTimeout?Ev:Dv,a=()=>{if(Sv||Tv()||Q_-r+Z_>512)return!1;let e=performance.now()-n;return e>=i?!1:!t||t.didTimeout||t.timeRemaining()>1||e===0},o;try{o=xv(e,a)}catch(e){console.error(e),o=`refused`}if(o===`pending`){Ov(e);return}let s=e.stretchWaiters;e.stretchWaiters=void 0;for(let t of s??[])t(o===`ready`&&bv(e))},n=globalThis.requestIdleCallback;typeof n==`function`?n.call(globalThis,t,{timeout:200}):setTimeout(()=>t(),16)}function kv(e,t,n,r){let i=n??document.querySelector(`canvas`);if(!i)return;let a=t_.get(i);if(!a?.snapshot)return;a.resolved={...a.resolved,stretch:c_(e,2)},a.stretches=!t&&r!==void 0&&r.length===a.localStitches.length?Float64Array.from(r,e=>c_(e,2)):void 0,a.itemsCache=void 0;let o=Xg(a,u(a.resolved)),s=a.snapshot,c=!1,l;if(!t&&Y_(a)&&yv(a)){let e=ev(a);if(e.table&&a.renderer.stretchReady?.(e.table,o)===!0)l=e.table;else if(vv(a)&&!e.gpu){for(;!e.levels&&!e.steps.next().done;);e.levels&&a.renderer.prepareStretch?.(e.levels,o,()=>!0,!0)===`ready`&&(l=e.levels)}(l===void 0||l!==e.table)&&Ov(a)}if(l){let e=a.stretches?Float32Array.from(a.stretches):void 0,t=gv(a,a.stretches,s.stitchOrder,s.stitchSectionStarts),n=fv(a,a.stretches,l);c=a.renderer.drawStretch?.(l,{e:a.resolved.stretch,lines:e,...t?{flow:t}:{},...n===void 0?{}:{zLimit:n}},o)===!0}if(c){let e=a.resolved,t=a.stretches;s.peek=()=>{let n=(a.levelStage??=N_()).build(a.localStitches,e,t,a.stack);return A_(n,a.offsetX,a.offsetY),P_(n)}}else{a.typedItems=a.itemsStage.build(a.localStitches,a.resolved,a.stretches,a.stack),A_(a.typedItems,a.offsetX,a.offsetY);let e=hv(a,a.typedItems,a.stretches,s.stitchOrder,s.stitchSectionStarts);a.renderer.drawTyped(e_(e,a.resolved.threadShow),o),s.peek=()=>P_(a.typedItems),t&&(s.items=P_(a.typedItems))}return s.params.stretch=a.resolved.stretch,s.animFrames+=1,s.playing=!t,s.typedAllocations=a.itemsStage.allocations,s}function Av(e){let t={};for(let n of Array.from(e.attributes))t[n.name]=n.value;return{tag:e.localName,attrs:t,children:Array.from(e.children,Av)}}function jv(e){if(typeof e!=`string`||e.trim()===``)return null;let t;try{t=new DOMParser().parseFromString(e,`image/svg+xml`)}catch{return null}if(t.getElementsByTagName(`parsererror`).length>0)return null;let n=t.documentElement;return!n||n.localName!==`svg`?null:Av(n)}function Mv(e){let t=jv(e);return t?{q:ul(t),notes:dl(t)}:{q:null,notes:[`SVG として読めなかった`]}}var Nv=1,Pv=2,Fv=class{bytes=[];unsigned(e){let t=e;for(;t>=128;)this.bytes.push(t%128|128),t=Math.floor(t/128);this.bytes.push(t)}signed(e){let t=e<0,n=Math.abs(e),r=n%64;n=Math.floor(n/64),this.bytes.push(r|(t?64:0)|(n>0?128:0)),n>0&&this.unsigned(n)}byte(e){this.bytes.push(e)}result(){return Uint8Array.from(this.bytes)}},Iv=class extends Error{},Lv=class{bytes;at=0;constructor(e){this.bytes=e}get remaining(){return this.bytes.length-this.at}byte(){if(this.at>=this.bytes.length)throw new Iv;return this.bytes[this.at++]}more(e,t){let n=e,r=t;for(;;){let e=this.byte();if(n+=(e&127)*r,!Number.isSafeInteger(n))throw new Iv;if(!(e&128))return n;if(r*=128,r>2**53-1)throw new Iv}}unsigned(){return this.more(0,1)}signed(){let e=this.byte(),t=e&128?this.more(e&63,64):e&63;return e&64?t===0?0:-t:t}done(){return this.at===this.bytes.length}};function Rv(e,t){let n=new Fv;n.byte(t.length>0?Pv:Nv),n.unsigned(e.width),n.unsigned(e.height),n.unsigned(e.lines.length);for(let t of e.lines){n.byte(+!!t.closed),n.unsigned(t.ops.length);for(let e of t.ops)n.byte(+(e===`C`));for(let e=0;e<t.pts.length;e+=1)n.signed(t.pts[e])}if(t.length>0){n.unsigned(t.length);for(let e of t)n.byte(e)}return n.result()}function zv(e){let t=new Lv(e),n=t.byte();if(n!==Nv&&n!==Pv)throw new Iv;let r=t.unsigned(),i=t.unsigned(),a=t.unsigned();if(a*4>t.remaining)throw new Iv;let o=[];for(let e=0;e<a;e+=1){let e=t.byte();if(e!==0&&e!==1)throw new Iv;let n=t.unsigned();if(n>t.remaining)throw new Iv;let r=``,i=2;for(let e=0;e<n;e+=1){let e=t.byte();if(e===0)r+=`L`,i+=2;else if(e===1)r+=`C`,i+=6;else throw new Iv}if(i>t.remaining)throw new Iv;let a=Array(i);for(let e=0;e<i;e+=1)a[e]=t.signed();o.push({closed:e===1,ops:r,pts:a})}let s=[];if(n===Pv){let e=t.unsigned();if(e===0||e>sl.length)throw new Iv;let n=new Set;for(let r=0;r<e;r+=1){let e=t.byte();if(e>=sl.length||n.has(e))throw new Iv;n.add(e),s.push(sl[e])}}if(!t.done())throw new Iv;return{q:{width:r,height:i,lines:o},notes:s}}var Bv=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,Vv=new Map(Array.from(Bv,(e,t)=>[e,t]));function Hv(e){let t=``;for(let n=0;n<e.length;n+=3){let r=e[n],i=n+1<e.length?e[n+1]:0,a=n+2<e.length?e[n+2]:0,o=r<<16|i<<8|a;t+=Bv[o>>18&63]+Bv[o>>12&63],n+1<e.length&&(t+=Bv[o>>6&63]),n+2<e.length&&(t+=Bv[o&63])}return t}function Uv(e){if(e.length%4==1)return null;let t=new Uint8Array(Math.floor(e.length*3/4)),n=0,r=0,i=0;for(let a of e){let e=Vv.get(a);if(e===void 0)return null;r=(r<<6|e)&16777215,n+=6,n>=8&&(n-=8,t[i++]=r>>n&255)}return i===t.length?t:null}async function Wv(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}async function Gv(e,t=[]){let n=[];for(let e of t){let t=sl.indexOf(e);t>=0&&!n.includes(t)&&n.push(t)}return Hv(await Wv(Rv(e,n),new CompressionStream(`deflate-raw`)))}async function Kv(e){try{if(typeof e!=`string`||e===``)return null;let t=Uv(e);return!t||t.length===0?null:zv(await Wv(t,new DecompressionStream(`deflate-raw`)))}catch{return null}}var qv=[[`bezier`,`ベジェ`],[`catenary`,`懸垂線`],[`arch`,`倒れるアーチ`],[`wire`,`張り`]],Jv=[[`する`,`し`],[`切る`,`切り`],[`足す`,`足し`],[`揃える`,`揃え`],[`削る`,`削り`],[`見せる`,`見せ`]];function Yv(e){for(let[t,n]of Jv)if(e.endsWith(t))return e.slice(0,e.length-t.length)+n;throw Error(`連用形の表に無い終わりの節: ${e}`)}var Xv=(e,t,n,r=[])=>({kind:e,end:t,joint:Yv(t),text:``,holds:n,selects:r}),Zv=(e,t,n=[])=>Xv(`config`,e,t,n),Qv=(e,t,n=[])=>Xv(`amount`,e,t,n),$v=(e,t)=>({kind:`dim`,end:``,joint:``,text:e,holds:t,selects:[]}),ey=e=>Number.isFinite(e)&&e>0;function ty(e){let t=Og(e.model);return qv.find(([e])=>Og(e)===t)?.[0]??`bezier`}var ny=e=>e.printShow===`on`?`on`:`off`,ry=e=>e.threadShow===`off`?`off`:`on`,iy=e=>e.section===`band`,ay=e=>e.material===`silk`,oy=e=>e.material===`rubber`,sy=e=>e.material===`glass`,cy=e=>ay(e)?`silk`:oy(e)?`rubber`:sy(e)?`glass`:`standard`,ly=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,uy=e=>e.glassMode===`scatter`?`scatter`:`absorb`,dy=e=>e.stitchLayout===`flow`?`flow`:e.stitchLayout===`stroke`?`stroke`:e.stitchLayout===`line`?`line`:`flat`,fy=e=>e.linePlace===`corner`?`corner`:`even`,py=e=>e.lineSource===`svg`?`svg`:`text`,my=e=>e.strokeOver===`on`?`on`:`off`,hy=e=>e.strokeOverlap===`stack`?`stack`:`exclusive`,gy=e=>e.strokeOverTrim===`off`?`off`:`on`,_y=e=>e.strokePhase===`off`?`off`:`on`,vy=e=>e.strokeTipFill===`off`?`off`:`on`,yy=e=>e.strokeTCut===`on`?`on`:`off`,by=e=>e.strokeSource===`kanjivg`?`kanjivg`:`outline`,xy=e=>e.heightMode===`free`?`free`:`gap`,Sy=e=>e.stretchOrder!==`together`,Cy=e=>Number.isFinite(e.stretchPull)?e.stretchPull:Z.stretchPull,wy=e=>Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:Z.stretchPullDelay,Ty=e=>e.stretchMode!==`absolute`,Ey=e=>e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,Dy=e=>Ey(e)===`speed`,Oy=e=>Ey(e)===`smooth`,ky=e=>e.stretchGroup===`section`,Ay=[$v(`WebGL で描くときだけ効く`,({webgl:e})=>e!==!1)],jy=Zv(`断面を帯にする`,({params:e})=>iy(e),[`section`]),My=Zv(`断面を丸にする`,({params:e})=>!iy(e),[`section`]),Ny=Zv(`素材をガラス以外にする`,({params:e})=>!sy(e),[`material`]),Py={kind:`config`,end:``,joint:``,text:`標準の素材には照りが無いので効かない(シルク・ゴムは素材の鋭さのつまみが効く)`,holds:()=>!1,selects:[]},Fy=Qv(`伸びを 0 より大きくする`,({params:e})=>ey(e.stretch)),Iy=[Zv(`形を張りにする`,({params:e})=>ty(e)===`wire`,[`model`]),Fy],Ly=Qv(`たわみの上限を 0 より大きくする`,({params:e})=>ey(e.wireSmax)),Ry=[...Iy,Ly],zy=[...Iy,Qv(`輪の傾きか重力と布の角を 0 より大きくする`,({params:e})=>ey(e.twist)||ey(e.gravityBeta)),Qv(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>ey(e.twist)||ey(e.wireSmax))],By=[...Iy,Qv(`重力と布の角を 90° より小さくする`,({params:e})=>e.gravityBeta<Math.PI/2-1e-9),Ly],Vy=[...Ay,Zv(`下絵を見せる`,({params:e})=>ny(e)===`on`,[`printShow`])],Hy=[Zv(`縫い目の敷き方を線に沿う以外にする`,({params:e})=>dy(e)!==`line`,[`stitchLayout`])],Uy=[Zv(`縫い目の敷き方を線に沿うにする`,({params:e})=>dy(e)===`line`,[`stitchLayout`])],Wy=[...Uy,Zv(`線の出どころを SVG の線にする`,({params:e})=>py(e)===`svg`,[`lineSource`])],Gy=[...Vy,...Wy,$v(`SVG の線で縫えたときだけ効く。今は字の輪郭で縫っている`,e=>e.lineSourceDrawn!==`text`)],Ky=[...Uy,Zv(`針の落とし方を角に合わせるにする`,({params:e})=>fy(e)===`corner`,[`linePlace`])],qy=[Zv(`縫い目の敷き方を流れにする`,({params:e})=>dy(e)===`flow`,[`stitchLayout`])],Jy=[Zv(`縫い目の敷き方を流れか画にする`,({params:e})=>{let t=dy(e);return t===`flow`||t===`stroke`},[`stitchLayout`])],Yy=[Zv(`縫い目の敷き方を画にする`,({params:e})=>dy(e)===`stroke`,[`stitchLayout`])],Xy=[...Yy,Zv(`交わりの重ねを重ねるにする`,({params:e})=>hy(e)===`stack`,[`strokeOverlap`])],Zy=[...Yy,Zv(`交わりの重ねを重ねるにするか交わりの上の画を削る`,({params:e})=>hy(e)===`stack`||gy(e)===`on`,[`strokeOverlap`,`strokeOverTrim`])],Qy=[...Yy,Zv(`交わりの重ねを重ねないにする`,({params:e})=>hy(e)!==`stack`,[`strokeOverlap`]),Qv(`画の向きのぼかしを Infinity にする`,({params:e})=>e.strokeSigma===1/0)],$y=[...Qy,Zv(`画の糸の並びを揃える`,({params:e})=>_y(e)===`on`,[`strokePhase`])],eb=[...$y,Zv(`先端に糸を足す`,({params:e})=>vy(e)===`on`,[`strokeTipFill`])],tb=[...Yy,Zv(`T 字・角で画の受け持ちを切る`,({params:e})=>yy(e)===`on`,[`strokeTCut`])],nb=[...Yy,Zv(`画の出どころを書き順のデータにする`,({params:e})=>by(e)===`kanjivg`,[`strokeSource`])],rb=e=>dy(e.params)===`stroke`&&by(e.params)===`kanjivg`?`書き順のデータの無い字にだけ効く`:null,ib=[Zv(`時間の決め方をなめらかにする`,({params:e})=>Oy(e),[`stretchTiming`])],ab=[My,...Ay],ob=[...ab,Qv(`撚りの濃さを 0 より大きくする`,({params:e})=>ey(e.ply))],sb=[...ob,Zv(`撚りの表し方を溝の凹凸にする`,({params:e})=>e.plyMode===`normal`,[`plyMode`])],cb=[...sb,Zv(`溝の形を切れ込みにする`,({params:e})=>e.plyProfile===`notch`,[`plyProfile`])],lb=[...Ay,Zv(`素材をゴムにする`,({params:e})=>oy(e),[`material`])],ub=[...Ay,Zv(`素材をガラスにする`,({params:e})=>sy(e),[`material`])],db=[...ub,Zv(`ガラスの分光の作り方を照りのずらしにする`,({params:e})=>ly(e)===`shift`,[`glassDispersionMode`])],fb=[...ub,jy],pb=[...fb,Zv(`ガラスの透け方を散乱にする`,({params:e})=>uy(e)===`scatter`,[`glassMode`])],mb=[jy,Zv(`素材をガラス以外にする`,e=>!(e.webgl!==!1&&sy(e.params)),[`material`])],hb=[...ub,My],gb=[...Ay,jy],_b=[...Ay,Zv(`素材をシルクにする`,({params:e})=>ay(e),[`material`])],vb=[...Ay,My,Ny],yb=[...vb,Qv(`毛羽の量を 0 より大きくする`,({params:e})=>ey(e.fuzzAmount))],bb=Qv(`影の強さを 0 より大きくする`,({params:e})=>ey(e.shadowStrength)),xb=Qv(`光源の大きさを 0 より大きくする`,({params:e})=>ey(e.lightSize)),Sb=[My,...Ay,Ny,bb],Cb=[...Sb,xb],wb=[...yb,Qv(`毛の影の強さを 0 より大きくする`,({params:e})=>ey(e.fuzzShadow)),bb],Tb=[...wb,xb],Eb=Ay,Db=`伸びの順を順番にする`,Ob=Zv(Db,({params:e})=>Sy(e),[`stretchOrder`]),kb=Zv(`時間の決め方を一定の時間にする`,({params:e})=>Ey(e)===`duration`,[`stretchTiming`]),Ab={printShow:Ay,printColor:Vy,printOpacity:Vy,angle:Hy,pitch:Hy,step:Hy,minLen:Hy,gravityBeta:Ry,twist:[Qv(`伸びを 0 より大きくする`,({params:e})=>ty(e)!==`wire`||ey(e.stretch),[`model`])],align:zy,gravityAlpha:By,wireSmax:Iy,wireLref:Ry,alignScale:[...zy,Qv(`向きの揃いを 0 より大きくする`,({params:e})=>ey(e.align))],phiMax:[Zv(`形をベジェか倒れるアーチにする`,({params:e})=>{let t=ty(e);return t===`bezier`||t===`arch`},[`model`]),Fy],p:[Zv(`形を懸垂線か倒れるアーチにする`,({params:e})=>{let t=ty(e);return t===`catenary`||t===`arch`},[`model`])],phiRef:[Zv(`形を懸垂線以外にする`,({params:e})=>ty(e)!==`catenary`,[`model`]),Fy,Qv(`倒れの上限を 0 より大きくする`,({params:e})=>ty(e)===`wire`||ey(e.phiMax),[`model`]),Qv(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>ty(e)!==`wire`||ey(e.twist)||ey(e.wireSmax),[`model`])],ply:ab,lightSize:Ay,lightAzimuth:[Qv(`光の高さを 90° より小さくする`,({params:e})=>e.elevation<Math.PI/2-1e-9)],shadowCoreDownscale:Sb,shadowPenumbraDownscale:Cb,plyPitch:ob,plySlope:ob,plyContrast:ob,plyMode:ob,plyProfile:sb,plyGain:sb,plyNotch:cb,shininess:[...Ay,Py],material:Ay,heightMode:Hy,heightMax:[Zv(`縫い目の敷き方を線に沿うにするか高さの決め方を上限で抑えるにする`,({params:e})=>dy(e)===`line`||xy(e)===`free`,[`stitchLayout`,`heightMode`])],flowSigma:qy,flowCoherence:Jy,flowStop:Jy,flowTurn:Jy,flowSplit:Jy,strokePrune:Yy,strokeMerge:Yy,strokeJoin:Yy,strokeReach:Yy,strokeOver:Yy,strokeRow:Yy,strokeSigma:Yy,strokeOverlap:Yy,strokeOverlapBend:Zy,strokeOverlapBack:Zy,strokeOverlapPress:Xy,strokeOverTrim:Yy,strokePhase:Qy,strokePhaseAngle:$y,strokeEdgeInset:$y,strokePhaseSpread:$y,strokePhaseStretch:$y,strokeTipFill:$y,strokeTipGap:eb,strokeTipStop:eb,strokeTCut:Yy,strokeTBack:tb,strokeCornerMinSep:tb,strokeRunLen:Yy,lineStitch:Uy,lineGap:Uy,lineMinLength:Uy,linePlace:Uy,lineCornerAngle:Ky,lineCornerWindow:Ky,lineSource:Uy,lineSvgSize:Wy,lineFlatten:Wy,lineCloseGap:Wy,printWidth:Gy,strokeSource:Yy,strokeFoldBend:nb,strokeTurnMax:nb,strokeFoldWindow:nb,strokeFoldMinBox:nb,strokeFitGlobalIter:nb,strokeFitGlobalReach:nb,strokeFitSearch:nb,strokeFitSearchCost:nb,strokeFitStrokeIter:nb,strokeFitStrokeReach:nb,strokeFitAngle:nb,strokeFitSnapIter:nb,strokeFitSnapReach:nb,strokeFitSmooth:nb,strokeFitTip:nb,strokeFitJoinReach:nb,strokeFitJoinBand:nb,strokeFitCrossTol:nb,mergeGap:[Zv(`縫い目の敷き方を平行にする`,({params:e})=>dy(e)===`flat`,[`stitchLayout`])],shadowRatio:[...Hy,Zv(`高さの決め方を隙間で抑えるにする`,({params:e})=>xy(e)===`gap`,[`heightMode`])],silkGloss:_b,silkSharpness:_b,silkShift:_b,silkStreak:_b,silkDim:_b,rubberGloss:lb,rubberSharpness:lb,rubberRim:lb,glassColor:fb,bandFront:mb,bandBack:mb,glassTint:ub,glassMode:fb,glassHaze:pb,glassEdge:ub,glassMirror:ub,glassGloss:ub,glassSharpness:ub,glassEta:ub,glassDispersion:ub,glassSecondGloss:ub,glassSecondWidth:ub,glassDispersionMode:ub,glassSecondShift:db,glassShadowClear:ub,glassCausticGain:hb,glassCausticSamples:hb,glassCausticBend:hb,fuzzAmount:vb,fuzzLength:yb,fuzzCurl:yb,fuzzLean:yb,fuzzWidth:yb,fuzzOpacity:yb,fuzzGloss:yb,fuzzSharpness:yb,fuzzRootDark:yb,fuzzTolerance:yb,fuzzShadow:yb,fuzzShadowDownscale:wb,fuzzShadowTolerance:wb,fuzzShadowTaps:Tb,fuzzFlowReach:yb,fuzzHoleWindow:yb,bandThickness:gb,width:[My],threadColor:[My],bandWidth:[jy],cameraDragTilt:Eb,cameraDragTurn:Eb,cameraWheelZoom:Eb,cameraFov:Ay,threadWiden:Ay,threadMinRadius:Ay,tuckRatio:Ay,stretchDuration:[kb,Zv(`伸びの順を同時にする`,({params:e})=>!Sy(e),[`stretchOrder`])],stretchLineDuration:[kb,Ob],stretchSpeed:[Zv(`時間の決め方を同じ速さにする`,({params:e})=>Ey(e)!==`duration`,[`stretchTiming`]),Zv(Db,({params:e})=>!Oy(e)||Sy(e),[`stretchTiming`,`stretchOrder`]),Qv(`引かれの強さを 0 より大きくする`,({params:e})=>!Oy(e)||Cy(e)>0),Qv(`引かれの遅れを 0 より大きくする`,({params:e})=>!Oy(e)||wy(e)>0)],stitchStyle:[...Hy,Ob],stretchPull:[Ob],stretchPullDelay:[Ob,Qv(`引かれの強さを 0 より大きくする`,({params:e})=>Cy(e)>0)],stretchSmoothAccel:ib,stretchSmoothDecay:ib,stretchSmoothSnap:ib,stretchSectionLag:[Zv(`再生の区切りを区画ごとにする`,({params:e})=>ky(e),[`stretchGroup`])],stretchUnit:[Zv(`伸びの測り方を絶対値にする`,({params:e})=>!Ty(e),[`stretchMode`])]};function jb(e,t){return Ab[e]?.find(e=>!e.holds(t))??null}function Mb(e){if(e.length===0)return``;let t=e[e.length-1];return[...e.slice(0,-1).map(e=>`${e.joint}、`),`${t.end}と`].join(``)}function Nb(e,t){let n=jb(e,t);if(n===null)return null;if(n.kind===`dim`)return n.text;let r=Ab[e].filter(e=>e.kind!==`dim`&&!e.holds(t)),i=r.find(e=>e.end===``);return i?i.text:`${Mb(r)}効く`}var Pb=new Set([`shininess`]),Fb=Object.keys(Ab);function Ib(e,t){let n={params:t,webgl:void 0};return(Ab[e]??[]).filter(e=>e.kind!==`dim`&&!e.holds(n))}function Lb(e,t,n){let r=new Set;for(let i of Fb){let a=Ib(i,e);a.length!==0&&(a.some(e=>e.kind===`config`)||n.kind===`all`||n.kind===`select`&&Ab[i].some(e=>e.selects.includes(n.key))||t.has(i))&&r.add(i)}return r}function Rb(e,t){let n=new Map;for(let r of Fb){if(!t.has(r)||Pb.has(r))continue;let i=Ib(r,e),a=i.map(e=>e.end).join(`\0`),o=n.get(a)??{missing:i,keys:[]};o.keys.push(r),n.set(a,o)}return[...n.values()].map(({missing:e,keys:t})=>({text:`${Mb(e)}、${t.length} 個出る`,keys:t}))}var zb={shade:e=>e.webgl!==!1&&sy(e.params)?`ガラスでは影にだけ効く`:null,material:e=>e.materialNote??null,fuzzAmount:e=>ey(e.params.fuzzAmount)?e.hairNote??null:null,stitchLayout:e=>dy(e.params)===`flat`?null:e.stitchLayoutNote??null,lineSource:e=>dy(e.params)===`line`?e.lineSourceNote??null:null,strokeOverlap:e=>dy(e.params)===`stroke`?e.strokeOverlapNote??null:null,strokeSource:e=>dy(e.params)===`stroke`&&by(e.params)===`kanjivg`?e.strokeSourceNote??null:null,strokePrune:rb,strokeMerge:rb,strokeJoin:rb,strokeRow:rb,glassDispersionMode:e=>e.webgl!==!1&&sy(e.params)&&!iy(e.params)&&ly(e.params)===`plate`?`平行な板は断面が帯のときだけ効く。断面が丸のときは跳ね返りの屈折で描く`:null,stretchSpeed:e=>Oy(e.params)?`なめらかでは、縫い目の動きの重なりにだけ効く`:null},Bb=`lineSvg`,Vb=`text.font.background.pitch.width.angle.stitchLayout.flowSigma.flowCoherence.flowStop.flowTurn.flowSplit.strokePrune.strokeMerge.strokeJoin.strokeReach.strokeOver.strokeRow.strokeSigma.strokeOverlap.strokeOverlapBend.strokeOverlapBack.strokeOverlapPress.strokeOverTrim.strokePhase.strokePhaseAngle.strokeEdgeInset.strokePhaseSpread.strokePhaseStretch.strokeTipFill.strokeTipGap.strokeTipStop.strokeTCut.strokeTBack.strokeCornerMinSep.strokeRunLen.lineStitch.lineGap.lineMinLength.linePlace.lineCornerAngle.lineCornerWindow.lineSource.lineSvgSize.lineFlatten.lineCloseGap.threadShow.printShow.printColor.printOpacity.printWidth.strokeSource.strokeFoldBend.strokeTurnMax.strokeFoldWindow.strokeFoldMinBox.strokeFitGlobalIter.strokeFitGlobalReach.strokeFitSearch.strokeFitSearchCost.strokeFitStrokeIter.strokeFitStrokeReach.strokeFitAngle.strokeFitSnapIter.strokeFitSnapReach.strokeFitSmooth.strokeFitTip.strokeFitJoinReach.strokeFitJoinBand.strokeFitCrossTol.threadColor.model.stretch.stretchMode.stretchUnit.stretchTiming.stretchSpeed.stretchSmoothAccel.stretchSmoothDecay.stretchSmoothSnap.stretchGroup.stretchSectionLag.stretchDuration.stretchOrder.stretchLineDuration.stitchStyle.stretchPull.stretchPullDelay.twist.align.p.phiMax.phiRef.gravityBeta.gravityAlpha.wireSmax.wireLref.lightAzimuth.elevation.shadowStrength.lightSize.shadowPenumbraDownscale.shadowCoreDownscale.heightMode.shadowRatio.k.heightMax.shade.ply.plyPitch.plySlope.shininess.plyContrast.plyMode.plyProfile.plyGain.plyNotch.step.mergeGap.minLen.alignScale.section.bandWidth.bandFront.bandBack.bandThickness.material.silkGloss.silkSharpness.silkShift.silkStreak.silkDim.rubberGloss.rubberSharpness.rubberRim.glassColor.glassTint.glassMode.glassHaze.glassEdge.glassMirror.glassGloss.glassSharpness.glassEta.glassDispersionMode.glassDispersion.glassSecondGloss.glassSecondWidth.glassSecondShift.glassShadowClear.glassCausticGain.glassCausticSamples.glassCausticBend.fuzzAmount.fuzzLength.fuzzCurl.fuzzLean.fuzzWidth.fuzzOpacity.fuzzGloss.fuzzSharpness.fuzzRootDark.fuzzTolerance.fuzzShadow.fuzzShadowDownscale.fuzzShadowTolerance.fuzzShadowTaps.fuzzFlowReach.fuzzHoleWindow.cameraDragTilt.cameraDragTurn.cameraWheelZoom.cameraFov.threadWiden.threadMinRadius.tuckRatio`.split(`.`),Hb=[[`together`,`同時`],[`sequence`,`順番`]],Ub=[[`on`,`見せる`],[`off`,`隠す`]],Wb=[[`absolute`,`絶対値`],[`ratio`,`割合`]],Gb=[[`speed`,`同じ速さ`],[`duration`,`一定の時間`],[`smooth`,`なめらか`]],Kb=[[`all`,`全体`],[`section`,`区画ごと`]],qb=[[`machine`,`端から`],[`hand`,`中ほどから`]],Jb=[[`flat`,`平行`],[`flow`,`流れ`],[`stroke`,`画`],[`line`,`線に沿う`]],Yb=[[`even`,`等間隔`],[`corner`,`角に合わせる`]],Xb=[[`text`,`字の輪郭`],[`svg`,`SVG の線`]],Zb=[[`off`,`折れの小さい方が上`],[`on`,`折れの大きい方が上`]],Qb=[[`exclusive`,`重ねない`],[`stack`,`重ねる`]],$b=[[`on`,`削る`],[`off`,`削らない`]],ex=[[`on`,`揃える`],[`off`,`揃えない`]],tx=[[`on`,`足す`],[`off`,`足さない`]],nx=[[`on`,`切る`],[`off`,`切らない`]],rx=[[`outline`,`字の輪郭`],[`kanjivg`,`書き順のデータ`]],ix=[[`gap`,`隙間で抑える`],[`free`,`上限で抑える`]],ax=[[`round`,`丸`],[`band`,`帯`]],ox=[[`standard`,`標準`],[`silk`,`シルク`],[`rubber`,`ゴム`],[`glass`,`ガラス`]],sx=[[`shade`,`明るさの縞`],[`normal`,`溝の凹凸`]],cx=[[`trt`,`跳ね返りの屈折`],[`shift`,`照りのずらし`],[`plate`,`平行な板`]],lx=[[`absorb`,`吸収`],[`scatter`,`散乱`]],ux=[[`wave`,`なだらか`],[`notch`,`切れ込み`],[`scallop`,`丸い膨らみ`]],dx=new Set([`gravityBeta`,`angle`,`lightAzimuth`,`elevation`,`phiMax`,`gravityAlpha`,`twist`,`cameraDragTilt`,`cameraDragTurn`,`lightSize`,`fuzzLean`,`flowTurn`,`glassSecondWidth`,`glassSecondShift`]),fx={width:`px`,bandWidth:`px`,bandThickness:`px`,threadWiden:`画素`,threadMinRadius:`画素`,tuckRatio:`× 糸の半径`,pitch:`px`,angle:`度`,step:`px`,mergeGap:`px`,minLen:`px`,flowSigma:`px`,flowStop:`× 糸の間隔`,flowTurn:`度`,flowSplit:`× 糸の間隔`,strokePrune:`× 画の半幅`,strokeMerge:`× 画の半幅`,strokeJoin:`度`,strokeReach:`× 画の半幅`,strokeRow:`px`,strokeSigma:`px`,strokeOverlapBend:`度`,strokeOverlapBack:`× 画の半幅`,strokeOverlapPress:`倍`,strokeTBack:`× 画の半幅`,strokeCornerMinSep:`度`,strokePhaseAngle:`度`,strokeEdgeInset:`× 糸の間隔`,strokePhaseSpread:`× 糸の間隔`,strokePhaseStretch:`割合`,strokeTipGap:`× 糸の間隔`,strokeTipStop:`× 糸の間隔`,strokeRunLen:`px`,strokeFoldBend:`度`,strokeTurnMax:`度`,strokeFoldWindow:`データの単位`,strokeFoldMinBox:`データの単位`,strokeFitGlobalIter:`回`,strokeFitGlobalReach:`× 半幅の中央値`,strokeFitSearch:`× 半幅の中央値`,strokeFitStrokeIter:`回`,strokeFitStrokeReach:`× 半幅の中央値`,strokeFitAngle:`度`,strokeFitSnapIter:`回`,strokeFitSnapReach:`× 半幅の中央値`,strokeFitSmooth:`× 半幅の中央値`,strokeFitTip:`× 半幅の中央値`,strokeFitJoinReach:`× 画の半幅`,strokeFitJoinBand:`× 相手の画の半幅`,strokeFitCrossTol:`個`,lineStitch:`px`,lineGap:`px`,lineMinLength:`px`,lineCornerAngle:`度`,lineCornerWindow:`px`,lineSvgSize:`px`,lineFlatten:`px`,lineCloseGap:`px`,printOpacity:`割合`,printWidth:`px`,silkDim:`割合`,glassSecondWidth:`度`,glassSecondShift:`度`,glassShadowClear:`割合`,glassCausticGain:`倍`,glassCausticSamples:`個`,lightAzimuth:`度`,elevation:`度`,lightSize:`度`,shadowPenumbraDownscale:`分の 1`,shadowCoreDownscale:`分の 1`,plyPitch:`× 糸の太さ`,plyNotch:`割合`,fuzzAmount:`本 / 糸の太さ`,fuzzLength:`× 糸の太さ`,fuzzLean:`度`,fuzzWidth:`× 糸の太さ`,fuzzOpacity:`割合`,fuzzRootDark:`割合`,fuzzTolerance:`画素`,fuzzShadow:`× 糸の影`,fuzzShadowDownscale:`分の 1`,fuzzShadowTolerance:`影の画素`,fuzzShadowTaps:`個`,fuzzFlowReach:`縫い目`,fuzzHoleWindow:`× 糸の太さ`,stretchUnit:`px`,stretchPullDelay:`ms`,stretchSpeed:`px/秒`,stretchDuration:`ms`,stretchLineDuration:`ms`,stretchSmoothAccel:`px/コマ²`,stretchSmoothDecay:`割合/コマ`,stretchSmoothSnap:`px`,stretchSectionLag:`ms`,shadowRatio:`倍`,k:`× 縫い目の長さ`,heightMax:`px`,phiMax:`度`,twist:`度`,gravityBeta:`度`,gravityAlpha:`度`,wireLref:`px`,alignScale:`px`,phiRef:`伸びと同じ`,cameraDragTilt:`度/px`,cameraDragTurn:`度/px`,cameraWheelZoom:`1/px`,cameraFov:`度`},px={glassDispersion:e=>e.glassDispersionMode===`shift`?`rad`:``,stretch:e=>e.stretchMode===`absolute`?`× 伸びの単位`:`割合`},mx=2*Math.PI,hx=5,gx=1e3,_x=e=>Math.min(Math.PI/2,Math.max(0,e)),vx=e=>{let t=(e%mx+mx)%mx;return t<mx?t:0};function yx(e,t){return dx.has(e)?String(Math.round(t*180/Math.PI*1e9)/1e9):String(t)}function bx(e,t){if(typeof Z[e]!=`number`)return t;if(t.trim()===``)return;let n=Number(t),i=dx.has(e)?n*Math.PI/180:n;return r(e,i)?i:void 0}function xx(e){let t=e.trim(),n=/e-(\d+)$/i.exec(t);if(n)return Number(n[1]);let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function Sx(e,t=e.value){return Number(t).toFixed(xx(e.step))}function Cx(e,t){let n=Math.max(Sx(e,e.min).length,Sx(e,e.max).length);t.style.setProperty(`--output-characters`,String(n))}function wx(e,t,n=e.value){t&&(t.textContent=Sx(e,n))}function Tx(){return i(``,Yg(window.location.search))}function Ex(e){return e.trim()?`${e} を糸で刺繍した図`:`糸で刺繍した図(空)`}function Dx(e){document.documentElement.style.backgroundColor=e,document.body.style.backgroundColor=`transparent`}function Ox(e,t){let n=null,r=!1,i=()=>{n&&=(typeof n.removeEventListener==`function`?n.removeEventListener(`change`,o):n.removeListener(o),null)},a=()=>{n=e.matchMedia(`(resolution: ${e.devicePixelRatio}dppx)`),typeof n.addEventListener==`function`?n.addEventListener(`change`,o):n.addListener(o)},o=()=>{i(),r||(t(e.devicePixelRatio),r||a())};return a(),()=>{r=!0,i()}}function kx(){for(let e of document.querySelectorAll(`form fieldset > legend > button[aria-expanded]`)){let t=e.closest(`fieldset`);if(!t)continue;let n=n=>{e.setAttribute(`aria-expanded`,String(n)),t.toggleAttribute(`data-collapsed`,!n)};n(e.getAttribute(`aria-expanded`)!==`false`),e.addEventListener(`click`,()=>n(e.getAttribute(`aria-expanded`)!==`true`))}}function Ax(){for(let e of document.querySelectorAll(`[data-build-version]`))e.textContent=`版 9e107c3 2026-12-05 02:54`}async function jx(e){let t=document.querySelector(`details`);t&&(t.open=window.innerWidth>=640),kx(),Ax();let n=e??document.querySelector(`canvas`)??void 0,r=Yg(window.location.search),a=i(window.location.search,r),o=T_(a),s=o!==a,c=null,l=new URLSearchParams(window.location.search).get(Bb);if(l!==null){let e=await Kv(l);e&&($g({q:e.q,notes:e.notes}),c=await Gv(e.q,e.notes).catch(()=>null))}let u=null,f=!1,p=!1,m=document.querySelector(`select[data-param="model"]`);if(!m)throw Error(`Missing control for model`);let h=Og(``);for(let[e,t]of qv)(e===`bezier`||Og(e)!==h)&&m.add(new Option(t,e));let g=document.querySelector(`select[data-param="section"]`);if(!g)throw Error(`Missing control for section`);for(let[e,t]of ax)g.add(new Option(t,e));let _=document.querySelector(`select[data-param="material"]`);if(!_)throw Error(`Missing control for material`);for(let[e,t]of ox)_.add(new Option(t,e));let v=document.querySelector(`select[data-param="plyMode"]`);if(!v)throw Error(`Missing control for plyMode`);for(let[e,t]of sx)v.add(new Option(t,e));let y=document.querySelector(`select[data-param="plyProfile"]`);if(!y)throw Error(`Missing control for plyProfile`);for(let[e,t]of ux)y.add(new Option(t,e));let b=document.querySelector(`select[data-param="glassDispersionMode"]`);if(!b)throw Error(`Missing control for glassDispersionMode`);for(let[e,t]of cx)b.add(new Option(t,e));let x=document.querySelector(`select[data-param="glassMode"]`);if(!x)throw Error(`Missing control for glassMode`);for(let[e,t]of lx)x.add(new Option(t,e));let S=document.querySelector(`select[data-param="stretchOrder"]`);if(!S)throw Error(`Missing control for stretchOrder`);for(let[e,t]of Hb)S.add(new Option(t,e));let C=document.querySelector(`select[data-param="stretchMode"]`);if(!C)throw Error(`Missing control for stretchMode`);for(let[e,t]of Wb)C.add(new Option(t,e));let w=document.querySelector(`select[data-param="stretchTiming"]`);if(!w)throw Error(`Missing control for stretchTiming`);for(let[e,t]of Gb)w.add(new Option(t,e));let T=document.querySelector(`select[data-param="stretchGroup"]`);if(!T)throw Error(`Missing control for stretchGroup`);for(let[e,t]of Kb)T.add(new Option(t,e));let E=document.querySelector(`select[data-param="stitchLayout"]`);if(!E)throw Error(`Missing control for stitchLayout`);for(let[e,t]of Jb)E.add(new Option(t,e));let D=document.querySelector(`select[data-param="linePlace"]`);if(!D)throw Error(`Missing control for linePlace`);for(let[e,t]of Yb)D.add(new Option(t,e));let O=document.querySelector(`select[data-param="lineSource"]`);if(!O)throw Error(`Missing control for lineSource`);for(let[e,t]of Xb)O.add(new Option(t,e));for(let e of[`threadShow`,`printShow`]){let t=document.querySelector(`select[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);for(let[e,n]of Ub)t.add(new Option(n,e))}let k=document.querySelector(`select[data-param="strokeOver"]`);if(!k)throw Error(`Missing control for strokeOver`);for(let[e,t]of Zb)k.add(new Option(t,e));let A=document.querySelector(`select[data-param="strokeOverlap"]`);if(!A)throw Error(`Missing control for strokeOverlap`);for(let[e,t]of Qb)A.add(new Option(t,e));let j=document.querySelector(`select[data-param="strokeOverTrim"]`);if(!j)throw Error(`Missing control for strokeOverTrim`);for(let[e,t]of $b)j.add(new Option(t,e));let M=document.querySelector(`select[data-param="strokePhase"]`);if(!M)throw Error(`Missing control for strokePhase`);for(let[e,t]of ex)M.add(new Option(t,e));let N=document.querySelector(`select[data-param="strokeTipFill"]`);if(!N)throw Error(`Missing control for strokeTipFill`);for(let[e,t]of tx)N.add(new Option(t,e));let P=document.querySelector(`select[data-param="strokeTCut"]`);if(!P)throw Error(`Missing control for strokeTCut`);for(let[e,t]of nx)P.add(new Option(t,e));let F=document.querySelector(`select[data-param="strokeSource"]`);if(!F)throw Error(`Missing control for strokeSource`);for(let[e,t]of rx)F.add(new Option(t,e));let I=document.querySelector(`select[data-param="heightMode"]`);if(!I)throw Error(`Missing control for heightMode`);for(let[e,t]of ix)I.add(new Option(t,e));let ee=document.querySelector(`select[data-param="stitchStyle"]`);if(!ee)throw Error(`Missing control for stitchStyle`);for(let[e,t]of qb)ee.add(new Option(t,e));let L=document.querySelector(`input[data-param="stretch"]`);if(!L)throw Error(`Missing control for stretch`);L.max=`2`;let R=document.querySelector(`input[data-param="cameraFov"]`);if(!R)throw Error(`Missing control for cameraFov`);R.max=`60`;let z=new Map,B=new Map;for(let e of Vb){let t=document.querySelector(`[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);z.set(e,t);let n=document.querySelector(`output[for~="${t.id}"]`);n&&(B.set(e,n),t instanceof HTMLInputElement&&t.type===`range`&&Cx(t,n))}let V=new Map;for(let e of Vb){let t=fx[e],n=px[e];if(t===void 0&&!n)continue;let r=z.get(e),i=document.createElement(`span`);i.className=`unit`,i.id=`${r.id}-unit`,t!==void 0&&(i.textContent=t),(B.get(e)??r).after(i),r.setAttribute(`aria-describedby`,i.id),n&&V.set(e,i)}let H=()=>{for(let[e,t]of V){let n=px[e](o);t.textContent!==n&&(t.textContent=n),t.hidden=n===``}},te=new Map;for(let e of Vb){if(!Ab[e]&&!zb[e])continue;let t=z.get(e),n=document.createElement(`button`);n.type=`button`,n.className=`note`,n.id=`${t.id}-note`,n.hidden=!0,n.setAttribute(`aria-expanded`,`false`),(zb[e]||(Ab[e]??[]).some(e=>e.kind!==`config`))&&(n.dataset.reserve=``),n.addEventListener(`click`,()=>{n.setAttribute(`aria-expanded`,n.getAttribute(`aria-expanded`)===`true`?`false`:`true`)}),(t.closest(`.control`)??t.parentElement)?.append(n),t.setAttribute(`aria-describedby`,[t.getAttribute(`aria-describedby`),n.id].filter(Boolean).join(` `)),te.set(e,n)}let U=new Map;for(let e of Vb){if(!(Ab[e]??[]).some(e=>e.kind!==`dim`))continue;let t=z.get(e);U.set(e,t.closest(`.control`)??t.parentElement)}let W=new Map,ne=e=>{let t=e.summary.getAttribute(`aria-expanded`)===`true`,n=t?JSON.stringify(e.bundles):``;n!==e.shown&&(e.shown=n,t?e.list.replaceChildren(...e.bundles.map(e=>{let t=document.createElement(`div`);t.className=`hidden-bundle`;let n=document.createElement(`p`);n.className=`hidden-bundle-text`,n.textContent=e.text;let r=document.createElement(`ul`);for(let t of e.keys){let e=document.createElement(`li`);e.textContent=q(t),r.append(e)}return t.append(n,r),t})):e.list.replaceChildren())};for(let e of U.values()){let t=e.closest(`fieldset`);if(!t||W.has(t))continue;let n=document.createElement(`div`);n.className=`hidden-controls`,n.hidden=!0;let r=document.createElement(`button`);r.type=`button`,r.className=`hidden-summary`,r.setAttribute(`aria-expanded`,`false`);let i=document.createElement(`div`);i.className=`hidden-list`,i.id=`hidden-list-${W.size}`,i.hidden=!0,r.setAttribute(`aria-controls`,i.id);let a={row:n,summary:r,list:i,bundles:[],shown:``};r.addEventListener(`click`,()=>{let e=r.getAttribute(`aria-expanded`)!==`true`;r.setAttribute(`aria-expanded`,e?`true`:`false`),i.hidden=!e,ne(a)}),n.append(r,i),t.append(n),W.set(t,a)}let G=new Map([...U].map(([e,t])=>[e,t.closest(`fieldset`)])),re=new Map;for(let e of W.keys())for(let t of e.querySelectorAll(`:scope > h3.group-heading`)){let e=[];for(let n=t.nextElementSibling;n&&!n.matches(`h3.group-heading`);n=n.nextElementSibling)n.matches(`.control`)&&e.push(n);re.set(t,e)}let K=document.querySelector(`[data-stroke-source-credit]`),ie=[`#line-svg-file-control`,`#line-svg-paste-control`].map(e=>{let t=document.querySelector(e);return t.closest(`.control`)??t.parentElement}),q=e=>{let t=z.get(e);return(document.querySelector(`label[for="${t.id}"]`)?.textContent??e).trim()},ae=new Set,oe=e=>{ae=Lb(o,ae,e);for(let[e,t]of U)t.hidden=ae.has(e);for(let e of ie)e.hidden=ae.has(`lineSvgSize`);for(let[e,t]of re)e.hidden=t.length>0&&t.every(e=>e.hidden);K&&(K.hidden=ae.has(`strokeSource`));for(let[e,t]of W){let n=Rb(o,new Set([...ae].filter(t=>G.get(t)===e))),r=n.reduce((e,t)=>e+t.keys.length,0);t.bundles=n,t.row.hidden=r===0,r===0&&(t.summary.setAttribute(`aria-expanded`,`false`),t.list.hidden=!0);let i=`隠れているつまみ ${r} 個`;t.summary.textContent!==i&&(t.summary.textContent=i),ne(t)}},J=(e={kind:`input`})=>{oe(e),H();let t={params:o,webgl:L_(n),materialNote:G_(n),stitchLayoutNote:H_(n),strokeOverlapNote:R_(n),strokeSourceNote:z_(n),hairNote:W_(n),lineSourceNote:V_(n),lineSourceDrawn:B_(n)};for(let[e,n]of te){let r=Nb(e,t),i=z.get(e);i.disabled=r!==null,i.closest(`.control`)?.classList.toggle(`is-off`,r!==null);let a=r??zb[e]?.(t)??null;n.hidden=a===null,a===null&&n.setAttribute(`aria-expanded`,`false`),n.textContent!==(a??``)&&(n.textContent=a??``)}},se=()=>{for(let e of Vb){let t=e===`threadShow`?ry(o):e===`printShow`?ny(o):e===`stretchOrder`?Sy(o)?`sequence`:`together`:e===`stretchMode`?Ty(o)?`ratio`:`absolute`:e===`stretchTiming`?Ey(o):e===`stretchGroup`?ky(o)?`section`:`all`:e===`material`?cy(o):e===`glassDispersionMode`?ly(o):e===`glassMode`?uy(o):e===`heightMode`?xy(o):e===`stitchLayout`?dy(o):e===`linePlace`?fy(o):e===`lineSource`?py(o):e===`strokeOver`?my(o):e===`strokeOverlap`?hy(o):e===`strokeOverTrim`?gy(o):e===`strokePhase`?_y(o):e===`strokeTipFill`?vy(o):e===`strokeTCut`?yy(o):e===`strokeSource`?by(o):yx(e,o[e]),n=z.get(e);n.value=t;let r=B.get(e);n instanceof HTMLInputElement&&n.type===`range`?wx(n,r):r&&(r.textContent=n.value)}},ce=null,le=[],ue=null,de=()=>{let e=d(o,r),t=c===null?``:`${Bb}=${c}`,n=e&&t?`${e}&${t}`:e||t,i=`${location.pathname}${n?`?${n}`:``}${location.hash}`;if(i===ue)return;let a=performance.now(),s=le.length<hx?a:le[0]+gx;if(s>a)ce===null&&(ce=setTimeout(()=>{ce=null,de()},s-a));else{ce!==null&&(clearTimeout(ce),ce=null),le.push(a),le.length>hx&&le.shift();try{history.replaceState(null,``,i),ue=i}catch{}}},fe=e=>{L.value=String(e),wx(L,B.get(`stretch`),e)},pe=null,me=xl({value:()=>o.stretch,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>K_(e,n),duration:()=>o.stretchDuration,draw:(e,t)=>{o={...o,stretch:e},fe(e),J(),kv(e,t,n)},finish:e=>{o={...o,stretch:e},de()}}),he=kl({value:()=>o.stretch,order:()=>window.__textweaving?.stitchOrder??[],lineDuration:()=>Number.isFinite(o.stretchLineDuration)&&o.stretchLineDuration>0?o.stretchLineDuration:Z.stretchLineDuration,pull:()=>Cy(o),pullDelay:()=>Number.isFinite(o.stretchPullDelay)?o.stretchPullDelay:Z.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(pe=null),K_(e,n)},draw:(e,t,r)=>{pe=r?null:e,o={...o,stretch:t},fe(t),J(),kv(t,r,n,r?void 0:e)},finish:e=>{pe=null,o={...o,stretch:e},de()}}),Y=Rl({value:()=>o.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?w_(e,E_(o)):[]},speed:()=>E_(o).stretchSpeed,together:()=>!Sy(o),pull:()=>Cy(o),pullDelay:()=>Number.isFinite(o.stretchPullDelay)?o.stretchPullDelay:Z.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(pe=null),K_(e,n)},draw:(e,t,r)=>{pe=r?null:e,o={...o,stretch:t},fe(t),J(),kv(t,r,n,r?void 0:e)},finish:e=>{pe=null,o={...o,stretch:e},de()}}),ge=Yl({value:()=>o.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?w_(e,E_(o)):[]},accel:()=>E_(o).stretchSmoothAccel,decay:()=>E_(o).stretchSmoothDecay,snap:()=>E_(o).stretchSmoothSnap,pull:()=>Cy(o),pullDelay:()=>wy(o),speed:()=>E_(o).stretchSpeed,together:()=>!Sy(o),reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(pe=null),K_(e,n)},draw:(e,t,r)=>{pe=r?null:e,o={...o,stretch:t},fe(t),J(),kv(t,r,n,r?void 0:e)},finish:e=>{pe=null,o={...o,stretch:e},de()}}),_e=su({value:()=>o.stretch,sections:()=>{let e=window.__textweaving;return{order:e?.stitchOrder??[],starts:e?.stitchSectionStarts??[0]}},rates:()=>{let e=window.__textweaving?.stitches;return e?w_(e,E_(o)):[]},timing:()=>Ey(o),together:()=>!Sy(o),speed:()=>E_(o).stretchSpeed,duration:()=>o.stretchDuration,lineDuration:()=>Number.isFinite(o.stretchLineDuration)&&o.stretchLineDuration>0?o.stretchLineDuration:Z.stretchLineDuration,pull:()=>Cy(o),pullDelay:()=>wy(o),accel:()=>E_(o).stretchSmoothAccel,decay:()=>E_(o).stretchSmoothDecay,snap:()=>E_(o).stretchSmoothSnap,lag:()=>E_(o).stretchSectionLag,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(pe=null),K_(e,n)},draw:(e,t,r)=>{pe=r?null:e,o={...o,stretch:t},fe(t),J(),kv(t,r,n,r?void 0:e)},finish:e=>{pe=null,o={...o,stretch:e},de()}}),ve={play(e){ky(o)?_e.play(e):Oy(o)?ge.play(e):Dy(o)?Y.play(e):Sy(o)?he.play(e):me.play(e)},stop(){me.stop(),he.stop(),Y.stop(),ge.stop(),_e.stop(),pe=null}},ye=e=>{ve.stop(),o={...o,...e},Ee(!1)},be=[];a_(e=>new Promise(t=>{let n={};for(let t of[`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`])e[t]!==void 0&&(n[t]=e[t]);be.push(t),ye(n)}));let xe=()=>{let e=L_(n);return e===!0&&jb(`cameraDragTilt`,{params:o,webgl:e})===null},Se=e=>{Number.isFinite(e)&&e>0&&ye({cameraZoom:e})},Ce=e=>{let t=new Map,n=null,r=null,i=null,a=()=>{let[e,n]=[...t.values()];return Math.hypot(n.x-e.x,n.y-e.y)},s=()=>{let[e,n]=[...t.values()];return{x:(e.x+n.x)/2,y:(e.y+n.y)/2}},c=t=>{try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>{let l=e.pointerType===`mouse`;if(l&&(e.button===2||e.button===0&&e.shiftKey)){if(i||t.size>0)return;i={id:e.pointerId,x:e.clientX,y:e.clientY,panX:o.cameraPanX,panY:o.cameraPanY},c(e)}else(!l||e.button===0&&xe())&&(i||t.size>=2||(t.set(e.pointerId,{x:e.clientX,y:e.clientY}),c(e),t.size===1?(n=xe()?{x:e.clientX,y:e.clientY,tilt:o.cameraTilt,turn:o.cameraTurn}:null,r=null):(n=null,r={distance:a(),zoom:o.cameraZoom,mid:s(),panX:o.cameraPanX,panY:o.cameraPanY})))}),e.addEventListener(`pointermove`,e=>{if(i&&e.pointerId===i.id){ye({cameraPanX:i.panX+(e.clientX-i.x),cameraPanY:i.panY+(e.clientY-i.y)});return}let c=t.get(e.pointerId);if(c){if(c.x=e.clientX,c.y=e.clientY,n&&t.size===1){if(!xe())return;ye({cameraTilt:_x(n.tilt+o.cameraDragTilt*(e.clientY-n.y)),cameraTurn:vx(n.turn+o.cameraDragTurn*(e.clientX-n.x))})}else if(r&&t.size===2){let e=s(),t={cameraPanX:r.panX+(e.x-r.mid.x),cameraPanY:r.panY+(e.y-r.mid.y)};if(xe()){let e=r.zoom*Math.exp(o.cameraWheelZoom*(a()-r.distance));Number.isFinite(e)&&e>0&&(t.cameraZoom=e)}ye(t)}}});let l=e=>{i&&e.pointerId===i.id?i=null:t.delete(e.pointerId)&&(t.size<2&&(r=null),t.size===0&&(n=null))};e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),e.addEventListener(`wheel`,e=>{if(!xe())return;e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:e.deltaMode===WheelEvent.DOM_DELTA_PAGE?window.innerHeight:1;Se(o.cameraZoom*Math.exp(-o.cameraWheelZoom*e.deltaY*t))},{passive:!1})},we=!1,Te=async e=>{p=!1,we=!1,f=!0;let t=o,r=be;be=[];try{e&&de(),await I_(t,n,pe??void 0),n?.setAttribute(`aria-label`,Ex(t.text)),J()}finally{f=!1;for(let e of r)e();p&&Ee(we)}},Ee=(e=!0)=>{p=!0,e&&(we=!0),u!==null||f||(u=requestAnimationFrame(async()=>{u=null,await Te(we)}))};for(let e of Vb)z.get(e).addEventListener(`input`,t=>{ve.stop();let n=t.currentTarget,r=bx(e,n.value);if(r===void 0)return;o={...o,[e]:r},e===`background`&&Dx(o.background);let i=B.get(e);n instanceof HTMLInputElement&&n.type===`range`?wx(n,i):i&&(i.textContent=n.value),J(),Ee()}),z.get(e).addEventListener(`change`,t=>{let n=t.currentTarget;if(bx(e,n.value)===void 0){n.value=yx(e,o[e]);let t=B.get(e);n instanceof HTMLInputElement&&n.type===`range`?wx(n,t):t&&(t.textContent=n.value)}n instanceof HTMLSelectElement&&J({kind:`select`,key:e}),de()});let De=0,Oe=e=>{ve.stop();let t=Mv(e);$g(t),c=null;let n=De+=1;t.q&&Gv(t.q,t.notes).then(e=>{n===De&&(c=e,de())},()=>void 0),o={...o,stitchLayout:`line`,lineSource:`svg`},se(),J({kind:`select`,key:`stitchLayout`}),Ee()},ke=document.querySelector(`#line-svg-file-control`),Ae=document.querySelector(`#line-svg-paste-control`);if(!ke||!Ae)throw Error(`Missing SVG controls`);ke.addEventListener(`change`,()=>{let e=ke.files?.[0];e&&e.text().then(e=>Oe(e),()=>Oe(``))}),Ae.addEventListener(`input`,()=>Oe(Ae.value));let je=document.querySelector(`[data-stretch-to="max"]`),Me=document.querySelector(`[data-stretch-to="min"]`);if(!je||!Me)throw Error(`Missing stretch animation buttons`);je.addEventListener(`click`,()=>ve.play(2)),Me.addEventListener(`click`,()=>ve.play(0));let Ne=document.querySelector(`[data-reset]`);if(!Ne)throw Error(`Missing reset button`);Ne.addEventListener(`click`,()=>{ve.stop(),o=Tx(),Dx(o.background),se(),J({kind:`all`}),Ee()}),n?.addEventListener(U_,()=>J()),n&&Ce(n),window.addEventListener(`resize`,()=>Ee()),Ox(window,()=>Ee()),Dx(o.background),se(),J({kind:`all`}),await Te(s)}await jx();