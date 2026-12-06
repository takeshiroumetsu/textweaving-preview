(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(t){return Array.isArray(t)?t.map(e):typeof t==`object`&&t?Object.fromEntries(Object.entries(t).map(([t,n])=>[t,e(n)])):t}var t=new Set([`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`]),n=new Set([`heightMax`,`flowTurn`,`flowSplit`,`lineStitch`,`lineGap`,`lineFlatten`,`lineCloseGap`,`strokeSigma`,`strokePrune`,`strokeRow`,`strokeOverlapBend`,`strokeTurnMax`,`strokeFitCrossTol`]);function r(e,t){return Number.isFinite(t)||t===1/0&&n.has(e)}function i(n,i){let a=e(i),o=new URLSearchParams(n.startsWith(`?`)?n.slice(1):n);for(let e of Object.keys(i)){if(t.has(String(e))||!o.has(String(e)))continue;let n=o.get(String(e));if(n===null)continue;let s=i[e];if(typeof s==`string`)a[e]=n;else if(typeof s==`number`&&n.trim()!==``){let t=Number(n);r(String(e),t)&&(a[e]=t)}}return a}function a(e,t,n,r){return r*(e-t)*Math.tan(n)}var o=[{x:1,y:0},{x:Math.SQRT1_2,y:Math.SQRT1_2},{x:0,y:1},{x:-Math.SQRT1_2,y:Math.SQRT1_2},{x:-1,y:0},{x:-Math.SQRT1_2,y:-Math.SQRT1_2},{x:0,y:-1},{x:Math.SQRT1_2,y:-Math.SQRT1_2}];function s(e){let t=Number.isFinite(e)?e:5*Math.PI/4,n=t/(Math.PI/4),r=Math.round(n);return Math.abs(n-r)<1e-9?{...o[(r%8+8)%8]}:{x:Math.cos(t),y:Math.sin(t)}}function c(e){return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function l(e,t,n){let r=c(e),i=c(t);return`#${r.map((e,t)=>Math.round(e+n*(i[t]-e))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function u(e){let t=e.threadColor.toLowerCase();return{background:e.background,width:e.width,ply:e.ply,shade:e.shade,plyPitch:e.plyPitch,plySlope:e.plySlope,shininess:e.shininess,plyContrast:e.plyContrast,...e.plyMode===`normal`?{plyNormal:{profile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,gain:e.plyGain,notch:e.plyNotch}}:{},light:{dir:s(e.lightAzimuth),elevation:e.elevation,...e.lightSize!==0&&e.lightSize!==void 0?{size:e.lightSize}:{}},...e.section===`band`?{band:{width:e.bandWidth,front:e.bandFront,back:e.bandBack,thickness:e.bandThickness,...e.material===`glass`?{glassColor:e.glassColor}:{},...e.material===`glass`&&e.glassMode===`scatter`?{glassMode:`scatter`,glassHaze:e.glassHaze}:{}}}:{},...e.material===`silk`?{material:{name:`silk`,gloss:e.silkGloss,sharpness:e.silkSharpness,shift:e.silkShift,dim:e.silkDim,streak:e.silkStreak}}:e.material===`rubber`?{material:{name:`rubber`,gloss:e.rubberGloss,sharpness:e.rubberSharpness,rim:e.rubberRim}}:e.material===`glass`?{material:{name:`glass`,tint:e.glassTint,edge:e.glassEdge,mirror:e.glassMirror,gloss:e.glassGloss,sharpness:e.glassSharpness,eta:e.glassEta,dispersion:e.glassDispersion,secondGloss:e.glassSecondGloss,secondWidth:e.glassSecondWidth,dispersionMode:e.glassDispersionMode,secondShift:e.glassSecondShift,shadowClear:e.glassShadowClear,causticGain:e.glassCausticGain,causticSamples:e.glassCausticSamples,causticBend:e.glassCausticBend}}:{},...Number.isFinite(e.fuzzAmount)&&e.fuzzAmount>0?{fuzz:{amount:e.fuzzAmount,length:e.fuzzLength,curl:e.fuzzCurl,lean:e.fuzzLean,width:e.fuzzWidth,opacity:e.fuzzOpacity,rootDark:e.fuzzRootDark,tolerance:e.fuzzTolerance,shadow:e.fuzzShadow,shadowDownscale:e.fuzzShadowDownscale,shadowTolerance:e.fuzzShadowTolerance,shadowTaps:e.fuzzShadowTaps,flowReach:e.fuzzFlowReach,holeWindow:e.fuzzHoleWindow}}:{},shadow:{strength:e.shadowStrength,penumbraDownscale:e.shadowPenumbraDownscale,coreDownscale:e.shadowCoreDownscale},layers:[{color:t,widthRatio:1,offsetRatio:0},{color:l(t,`#ffffff`,.3),widthRatio:.6,offsetRatio:.12},{color:l(t,`#ffffff`,.8),widthRatio:.22,offsetRatio:.22}]}}function d(e,n){let r=new URLSearchParams;for(let i of Object.keys(n)){let a=n[i];t.has(i)||typeof a!=`string`&&typeof a!=`number`||e[i]===a||r.set(i,String(e[i]))}return r.toString()}var f=Math.PI/2,p=Math.PI/2,m=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),h=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),g=12,_=2e-14,v=new Float64Array(2),y=1e8,b=.001;function x(e,t,n,r,i,a,o,s){let c=6*a*(1-a),l=3*(1-2*a),u=e*c,d=t*c+n*r*l,f=n*i*l,p=Math.hypot(u,d,f);v[0]+=o*p,s&&p>0&&(v[1]+=o*((t*c*r*l+n*l*l)/p))}var S=new Float64Array(16),C=new Float64Array(16);for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++)S[2*e+n]=.5*(1+t*m[e]),C[2*e+n]=h[e]*.5;var w=new Float64Array(16),T=new Float64Array(16),E=1e-4;function D(e,t,n,r,i){let a=n*r;if(!(a>0))return!1;let o=.5+t/(2*(a+Math.hypot(a,t))),s=Math.hypot(e*6*o*(1-o),n*i*3*(1-2*o)),c=Math.abs(6*t*(1-2*o)-6*a),l=Math.max(b,s/(c*r));if(!(l<y))return!1;let u=Math.asinh(-o/l),d=Math.asinh((1-o)/l)-u;for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++){let r=u+d*.5*(1+t*m[e]);w[2*e+n]=o+l*Math.sinh(r),T[2*e+n]=h[e]*.5*l*d*Math.cosh(r)}return!0}function O(e,t,n,r,i,a,o,s,c){v[0]=0,v[1]=0,c&&(c.quad+=16);for(let c=0;c<16;c++)x(e,t,n,r,i,o[c],s[c],a)}function k(e,t,n){return O(e.b.x-e.a.x,e.b.y-e.a.y,4*t/3,0,1,!1,S,C,n),v[0]}function A(e,t){return k(e,t)}function j(e,t,n,r,i){let a=4*t.H/3;if(n===0&&!(r>0))return a;let o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s),l=(t.L0===void 0?k(e,t.H,t.work):t.L0)*(1+n),u=Math.max(a,Math.sqrt(Math.max(0,l*l-c*c))),d=D(o,s,u,r,i),f=!1;for(let e=0;e<g;e++){O(o,s,u,r,i,!0,d?w:S,d?T:C,t.work),t.work&&(t.work.newton+=1);let e=v[0]-l;if(!f&&Math.abs(e)<=E*l)f=!0,d=D(o,s,u,r,i);else if(Math.abs(e)<=_*l)break;let n=u-e/v[1];u=Number.isFinite(n)&&n>=a?n:(u+a)*.5}return u}function M(e,t){let n=e===0?0:Math.min(p,t.phiMax)*Math.min(1,e/t.eRef);return t.tau===void 0||t.tau===0?Math.min(p,n):Math.min(p,Math.max(0,n+t.tau))}function N(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=M(n,t),i=Math.sin(r),a=Math.cos(r),o=j(e,t,n,i,a),s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=o*i,u=o*a,d=t.n-1,f=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)f[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)f[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n*2<=d?n/d:1-(d-n)/d,r=t*t,i=3*r-2*r*t,a=3*t*(1-t);f[n]={x:e.a.x+s*i,y:e.a.y+c*i+l*a,z:u*a}}return f}function P(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=M(i,t),o=Math.sin(a),s=Math.cos(a),c=j(e,t,i,o,s),l=e.b.x-e.a.x,u=e.b.y-e.a.y,d=c*o,f=c*s,p=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i*2<=p?i/p:1-(p-i)/p,r=t*t,o=3*r-2*r*t,s=3*t*(1-t);n[a]=e.a.x+l*o,n[a+1]=e.a.y+u*o+d*s,n[a+2]=f*s}}}var F=.45,I=.0025,L=.3,R=.1,z=1e-12,ee={alpha:Math.PI/2,beta:0},B=12,V=2e-13,H=1e-10,te=16384,U=1024,ne=te;function re(e){let t=Number.isFinite(e)&&e>0?Math.max(te,2*Math.ceil(e)):te;t!==ne&&(ne=t,ie($e,t),ie(dt,t))}function ie(e,t){for(;e.size>=t;){let t=e.keys().next().value;if(t===void 0)return;e.delete(t)}}var ae={light:{dir:{x:0,y:0},elevation:Math.PI/2},width:0},oe=[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],W=[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096],se=oe.length*2,G=new Float64Array(se),K=new Float64Array(se),ce=new Float64Array(se),le=new Float64Array(se);for(let e=0,t=0;e<oe.length;e++)for(let n of[-1,1]){let r=.5*(1+n*oe[e]);G[t]=W[e]*.5,K[t]=6*r*(1-r),ce[t]=3*(1-2*r),le[t]=32*r*(1-r)*(1-2*r),t+=1}var q=new Float64Array(33),ue=new Float64Array(33),de=new Float64Array(33);for(let e=0;e<=32;e++){let t=e/32,n=t*t;q[e]=3*n-2*n*t,ue[e]=3*t*(1-t),de[e]=16*n*(1-t)*(1-t)}var fe=new Int32Array(33);for(let e=0;e<=32;e++){let t=32-e;fe[e]=t<e&&Object.is(ue[t],ue[e])&&Object.is(de[t],de[e])?t:e}var J=new Float64Array(33),pe=new Float64Array(33),Y=new Float64Array(33),me=new Float64Array(33),he=new Float64Array(se),ge=new Float64Array(se),_e=new Float64Array(se),ve=new Float64Array(se),ye=new Float64Array(se),be=new Float64Array(se),X=new Float64Array(se),xe=new Float64Array(se),Se=0,Ce=0,we=0,Te=0;function Ee(){return{clamps:Se,unconverged:Ce,bounds:we,solutions:Te}}function De(e){return e.a.x<e.b.x||e.a.x===e.b.x&&e.a.y<=e.b.y?e:{a:e.b,b:e.a}}function Oe(e){return e.a.x>e.b.x||e.a.x===e.b.x&&e.a.y>e.b.y}function ke(e){let{a:t,b:n}=De(e);return Math.sin(t.x*12.9898+t.y*78.233+n.x*37.719+n.y*19.913)}function Ae(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return 2*(n-Math.floor(n))-1}var je=e=>e*e*e*(e*(e*6-15)+10);function Me(e,t){let n=Math.floor(e),r=Math.floor(t),i=je(e-n),a=je(t-r),o=Ae(n,r),s=Ae(n+1,r),c=Ae(n,r+1),l=Ae(n+1,r+1),u=o+(s-o)*i;return u+(c+(l-c)*i-u)*a}function Ne(e,t){let n=ke(e),r=t.align;if(r===void 0||!(r>0))return n;let i=Math.min(1,r),a=t.alignScale??60,o=(e.a.x+e.b.x)/2,s=(e.a.y+e.b.y)/2,c=Me(o/a,s/a),l=1-i;return l*l*n+2*i*l*c+i*i}var Pe=e=>Number.isFinite(e)&&e>0?e:0,Fe=e=>e.eMax!==void 0&&Number.isFinite(e.eMax)&&e.eMax>2?e.eMax:2;function Ie(e,t){let n=Pe(t.e);return n===0||t.twist===void 0||t.twist===0?0:Math.min(1,n/t.eRef)*t.twist*Ne(e,t)}var Le=e=>({...e,H:Math.abs(e.H),phiMax:0,tau:void 0,gravity:void 0});function Re(e,t,n,r){P(e,Le(t),n,r);let i=Ie(e,t);if(i===0)return;let a=De(e),o=a.b.x-a.a.x,s=a.b.y-a.a.y,c=Math.hypot(o,s),l=c===0?0:-s/c,u=c===0?0:o/c,d=Math.sin(i),f=Math.cos(i);for(let e=1;e<t.n-1;e++){let t=r+e*3,i=n[t+2];n[t]+=i*d*l,n[t+1]+=i*d*u,n[t+2]=i*f}}function ze(e){let t=De(e),n=t.b.x-t.a.x,r=t.b.y-t.a.y,i=Math.hypot(n,r);return{a:{x:t.a.x,y:t.a.y},dx:n,dy:r,D:i,cx:i===0?0:n/i,cy:i===0?0:r/i,nx:i===0?0:-r/i,ny:i===0?0:n/i}}function Be(e,t,n,r,i,a){return He(e,t,Math.sin(t),Math.cos(t),n,Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i),a)}var Ve=new Float64Array(8);function He(e,t,n,r,i,a,o,s,c,l){let u=Ve;return Ue(u,0,e,t,n,r,i,a,o,s,c,l),{ux:u[1],uy:u[2],uz:u[3],gx:u[4],gy:u[5],gz:u[6],c:u[7]}}function Ue(e,t,n,r,i,a,o,s,c,l,u,d){let f=i*n.nx,p=i*n.ny,m=a,h=a*n.nx,g=a*n.ny,_=-i,v=s*n.cx+c*n.cy,y=s*h+c*g,b=l*(v*n.cx+y*h)+u*d*h,x=l*(v*n.cy+y*g)+u*d*g,S=l*y*_+u*d*_,C=Math.hypot(b,x,S);if(C>1&&(b/=C,x/=C,S/=C),r!==0&&S<0)S=0;else if(r!==0&&S>0){let e=1-Math.abs(r)/L;if(e>0){let t=(1-e)*(b*h+x*g+S*_);b-=t*h,x-=t*g,S-=t*_}else{let e=b*n.nx+x*n.ny;b-=e*n.nx,x-=e*n.ny,S=0}}let w=r===0?o:Math.min(o,.75*a/Math.abs(i));e[t+1]=f,e[t+2]=p,e[t+3]=m,e[t+4]=b,e[t+5]=x,e[t+6]=S,e[t+7]=w}function We(e,t){for(let n=0;n<se;n++){let r=t.ux*ce[n]+t.c*t.gx*le[n],i=t.uy*ce[n]+t.c*t.gy*le[n],a=t.uz*ce[n]+t.c*t.gz*le[n],o=e.dx*K[n],s=e.dy*K[n];ve[n]=o,ye[n]=s,be[n]=r,X[n]=i,xe[n]=a,he[n]=o*o+s*s,ge[n]=o*r+s*i,_e[n]=r*r+i*i+a*a}}function Ge(e,t,n=!1){let r=0,i=0;for(let t=0;t<se;t++){let a=ve[t]+e*be[t],o=ye[t]+e*X[t],s=e*xe[t],c=n?Math.sqrt(he[t]+2*e*ge[t]+e*e*_e[t]):Math.hypot(a,o,s);r+=G[t]*c,i+=G[t]*(n?ge[t]+e*_e[t]:a*be[t]+o*X[t]+s*xe[t])/c}return t&&(t.quad+=16),[r,i]}function Ke(e,t,n){return 4/3*N(e,{...Le(t),e:n,n:3})[1].z}var qe=new Float64Array(se),Je=new Float64Array(se),Ye=new Float64Array(se);function Xe(e){for(let t=0;t<se;t++){let n=e.dx*K[t],r=e.dy*K[t];qe[t]=n,Je[t]=r,Ye[t]=n*n+r*r}}function Ze(e,t,n,r){let i=n[r+1],a=n[r+2],o=n[r+3],s=n[r+7],c=s*n[r+4],l=s*n[r+5],u=s*n[r+6],d=2*t,f=t*t,p=0,m=0;for(let e=0;e<se;e++){let n=i*ce[e]+c*le[e],r=a*ce[e]+l*le[e],s=o*ce[e]+u*le[e],h=qe[e],g=Je[e],_=Ye[e],v=h*n+g*r,y=n*n+r*r+s*s,b=Math.sqrt(_+d*v+f*y);p+=G[e]*b,m+=G[e]*(v+t*y)/b}let h=t-(p-e)/m;return!Number.isFinite(h)||h<0||h>=t?t:Math.min(t,h+1e-10*Math.max(1,t))}function Qe(e,t,n,r,i,a=n,o=!1){We(e,r);let s=a>0&&a<n,c=s?a:n,l=o?2:1;for(let e=0;e<l;e++){let r=o&&e===0,l=0,u=n;c=e===0&&s?a:n;for(let e=0;e<B;e++){let[e,n]=Ge(c,i,r);i&&(i.newton+=1);let a=e-t;if(Math.abs(a)<=(r?H:V)*t)return c;a>0?u=c:l=c;let o=c-a/n;c=Number.isFinite(o)&&o>l&&o<u?o:(l+u)/2}}return Ce+=1,c}var $e=new Map;function et(e,t,n,r){let i=De(e),a=t.gravity??ee;return[i.a.x,i.a.y,i.b.x,i.b.y,t.H,t.p,t.L0,n,t.eRef,t.twist??0,a.alpha,a.beta,r,t.align??0,t.alignScale??60,t.lref??80].join(`|`)}function tt(e,t){let n=Pe(t.e),r=t.smax??.45;if(n===0||r===0)return;let i=t.work===void 0?et(e,t,n,r):void 0;if(i!==void 0){let e=$e.get(i);if(e!==void 0)return e}let a=ze(e),o=(t.L0??A(e,t.H))*(1+n),s=Ie(e,t),c=Math.min(1,n/t.eRef)*r*Math.min(1,o/(t.lref??80));if(c===0)return;let l=t.gravity??ee,u=Math.min(1,Math.max(-1,Ne(e,t)/R)),d=Be(a,s,c,l.alpha,l.beta,u),f=Ke(e,t,n),p={frame:a,radius:Qe(a,o,f,d,t.work,f,!0),deflection:d};return Te+=1,i!==void 0&&(ie($e,ne),$e.set(i,p)),p}function nt(e,t,n,r,i){let{frame:a,radius:o,deflection:s}=i,c=t.n-1,l=Oe(e);for(let i=0;i<t.n;i++){let u=r+i*3;if(i===0||i===t.n-1){let t=i===0?e.a:e.b;n[u]=t.x,n[u+1]=t.y,n[u+2]=0;continue}let d=l?c-i:i,f=d*2<=c?d/c:1-(c-d)/c,p=f*f,m=3*p-2*p*f,h=3*f*(1-f),g=16*p*(1-f)*(1-f);n[u]=a.a.x+a.dx*m+o*(h*s.ux+s.c*g*s.gx),n[u+1]=a.a.y+a.dy*m+o*(h*s.uy+s.c*g*s.gy),n[u+2]=o*(h*s.uz+s.c*g*s.gz)}}function rt(e,t,n){let{frame:r,radius:i,deflection:a}=n,o=gt(e,t,Fe(t),ae),s=t.n-1,c=Oe(e),l=Array(t.n);for(let t=0;t<=s;t++){if(t===0||t===s){let n=t===0?e.a:e.b,r=n.x<o.minX?o.minX:n.x>o.maxX?o.maxX:n.x,i=n.y<o.minY?o.minY:n.y>o.maxY?o.maxY:n.y;(r!==n.x||i!==n.y)&&(Se+=1),l[t]={x:r,y:i,z:0};continue}let n=c?s-t:t,u=n*2<=s?n/s:1-(s-n)/s,d=u*u,f=3*d-2*d*u,p=3*u*(1-u),m=16*d*(1-u)*(1-u),h=r.a.x+r.dx*f+i*(p*a.ux+a.c*m*a.gx),g=r.a.y+r.dy*f+i*(p*a.uy+a.c*m*a.gy),_=i*(p*a.uz+a.c*m*a.gz),v=h<o.minX?o.minX:h>o.maxX?o.maxX:h,y=g<o.minY?o.minY:g>o.maxY?o.maxY:g,b=_<0?0:_>o.maxZ?o.maxZ:_;(v!==h||y!==g||b!==_)&&(Se+=1),l[t]={x:v,y,z:b}}return l}function it(e,t,n,r){let i=gt(e,t,Fe(t),ae);for(let e=0;e<t.n;e++){let t=r+e*3,a=Math.min(i.maxX,Math.max(i.minX,n[t])),o=Math.min(i.maxY,Math.max(i.minY,n[t+1])),s=Math.min(i.maxZ,Math.max(0,n[t+2]));(a!==n[t]||o!==n[t+1]||s!==n[t+2])&&(Se+=1),n[t]=a,n[t+1]=o,n[t+2]=s}}function at(e,t,n){let r=gt(e,t,Fe(t),ae);for(let e of n){let t=Math.min(r.maxX,Math.max(r.minX,e.x)),n=Math.min(r.maxY,Math.max(r.minY,e.y)),i=Math.min(r.maxZ,Math.max(0,e.z));(t!==e.x||n!==e.y||i!==e.z)&&(Se+=1),e.x=t,e.y=n,e.z=i}}function ot(e,t){let n=tt(e,t);if(!n){let n=N(e,Le(t)),r=Ie(e,t);if(r!==0){let t=ze(e),i=Math.sin(r),a=Math.cos(r);for(let e=1;e<n.length-1;e++){let r=n[e].z;n[e].x+=r*i*t.nx,n[e].y+=r*i*t.ny,n[e].z=r*a}}return at(e,t,n),n}return rt(e,t,n)}function st(e,t,n,r){let i=tt(e,t);i?nt(e,t,n,r,i):Re(e,t,n,r),it(e,t,n,r)}function ct(e,t,n,r){e.minX=Math.min(e.minX,t-r),e.minY=Math.min(e.minY,n-r),e.maxX=Math.max(e.maxX,t+r),e.maxY=Math.max(e.maxY,n+r)}function lt(e,t,n){let r=[-e*Math.sin(n)+t*Math.cos(n),e*Math.sin(n)+t*Math.cos(n)],i=Math.atan2(e,t);for(let a of[i-Math.PI,i,i+Math.PI])a>=-n&&a<=n&&r.push(e*Math.sin(a)+t*Math.cos(a));return[Math.min(...r),Math.max(...r)]}var ut=8,dt=new Map,ft=new Map;function pt(e,t,n){let r=ze(e);return[r.dx,r.dy,t.H,n,t.smax??.45,(t.gravity??ee).alpha,t.lref??80].join(`|`)}function mt(e,t,n,r){let i=ft.get(r);if(i!==void 0)return i;let a=ze(e),o=A(e,t.H)*(1+n),s=Ke(e,{...t,L0:void 0,work:void 0},n),c=Math.min(1,n)*f,l=Math.min(1,n)*(t.smax??.45)*Math.min(1,o/(t.lref??80)),u=(t.gravity??ee).alpha,d=c===0?0:2*c/30,p=Math.PI/2/6,m=new Float64Array(31*(l===0?1:14)*ut),h=0,g=Math.cos(u),_=Math.sin(u),v=Math.cos(0),y=Math.sin(0),b=new Float64Array(7),x=new Float64Array(7);for(let e=1;e<=6;e++)b[e]=Math.cos(e*p),x[e]=Math.sin(e*p);Xe(a);for(let e=0;e<=30;e++){let t=c===0?0:-c+e*d,n=Math.sin(t),r=Math.cos(t);if(Ue(m,h,a,t,n,r,0,g,_,v,y,1),m[h]=s,h+=ut,l!==0){Ue(m,h,a,t,n,r,l,g,_,v,y,1),m[h]=Ze(o,s,m,h),h+=ut;for(let e=1;e<=6;e++)for(let i=-1;i<=1;i+=2)Ue(m,h,a,t,n,r,l,g,_,b[e],x[e],i),m[h]=Ze(o,s,m,h),h+=ut}}let S={target:o,rigid:s,thetaMax:c,cMax:l,states:m};if(ft.size>=U){let e=ft.keys().next().value;e!==void 0&&ft.delete(e)}return ft.set(r,S),S}function ht(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0,c=e.length;for(let r=0;r<c;r+=ut){let c=e[r],l=e[r+7]*n,u=c*(t*e[r+1]+l*e[r+4]),d=c*(t*e[r+2]+l*e[r+5]);u<i&&(i=u),d<a&&(a=d),u>o&&(o=u),d>s&&(s=d)}J[r]=i,pe[r]=a,Y[r]=o,me[r]=s}function gt(e,t,n,r){let i=Pe(n),a=pt(e,t,i),o=`${e.a.x}|${e.a.y}|${e.b.x}|${e.b.y}|${a}|${r.light.dir.x}|${r.light.dir.y}|${r.light.elevation}|${r.width}`,s=dt.get(o);if(s)return s;let c=ze(e),{target:l,rigid:u,thetaMax:d,cMax:f,states:p}=mt(e,t,i,a),m={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0,maxZ:u*.75+z*Math.max(1,l)},h=r.width/2,g=Math.tan(r.light.elevation),_=r.light.dir.x/g,v=r.light.dir.y/g,y={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},b=_!==0||v!==0,x=p.length,S=Math.sin(d),[C,w]=lt(c.nx,-r.light.dir.x/g,d),[T,E]=lt(c.ny,-r.light.dir.y/g,d);for(let e=0;e<=32;e++){let t=q[e],n=ue[e],r=de[e],i=c.a.x+c.dx*t,a=c.a.y+c.dy*t,o=u*(n+f*r);ct(y,i-o,a-o,h),ct(y,i+o,a+o,h),ct(y,i-o-_*o,a-o-v*o,h),ct(y,i+o-_*o,a+o-v*o,h);let s=i,l=a,d=i,g=a;if(b)for(let e=0;e<x;e+=ut){let t=p[e],o=p[e+7]*r,c=i+t*(n*p[e+1]+o*p[e+4]),u=a+t*(n*p[e+2]+o*p[e+5]),f=t*(n*p[e+3]+o*p[e+6]);c<s&&(s=c),u<l&&(l=u),c>d&&(d=c),u>g&&(g=u);let m=c-_*f,h=u-v*f;m<s&&(s=m),h<l&&(l=h),m>d&&(d=m),h>g&&(g=h)}else{let t=fe[e];t===e&&ht(p,n,r,e);let o=i+J[t],c=a+pe[t],u=i+Y[t],f=a+me[t];o<s&&(s=o),c<l&&(l=c),u>d&&(d=u),f>g&&(g=f)}let D=u*n,O=i-D*S*Math.abs(c.nx),k=a-D*S*Math.abs(c.ny),A=i+D*S*Math.abs(c.nx),j=a+D*S*Math.abs(c.ny);O<s&&(s=O),k<l&&(l=k),A>d&&(d=A),j>g&&(g=j);let M=i+D*C,N=a+D*T,P=i+D*w,F=a+D*E;M<s&&(s=M),N<l&&(l=N),P>d&&(d=P),F>g&&(g=F),ct(m,s,l,h),ct(m,d,g,h)}let D=f===0?0:I*Math.max(1,l);return m.minX=Math.max(y.minX,m.minX-D),m.minY=Math.max(y.minY,m.minY-D),m.maxX=Math.min(y.maxX,m.maxX+D),m.maxY=Math.min(y.maxY,m.maxY+D),m.minX=Math.min(m.minX,e.a.x-h,e.b.x-h),m.minY=Math.min(m.minY,e.a.y-h,e.b.y-h),m.maxX=Math.max(m.maxX,e.a.x+h,e.b.x+h),m.maxY=Math.max(m.maxY,e.a.y+h,e.b.y+h),we+=1,ie(dt,ne),dt.set(o,m),m}function _t(e,t,n,r,i){let a=gt(e,t,n,i);r.minX=Math.min(r.minX,a.minX),r.minY=Math.min(r.minY,a.minY),r.maxX=Math.max(r.maxX,a.maxX),r.maxY=Math.max(r.maxY,a.maxY)}var vt=37297,yt=new WeakMap,bt=new WeakSet,xt=new WeakSet;function St(e){let t=yt.get(e);return t===void 0&&(t=e.getExtension(`KHR_parallel_shader_compile`)!==null,yt.set(e,t)),t}function Ct(e){return bt.has(e)?!1:St(e)||xt.has(e)}function wt(e){bt.add(e)}function Tt(e){return bt.has(e)}function Et(e){xt.add(e)}function Dt(e){return xt.has(e)&&!bt.has(e)&&!St(e)}var Ot=!1,kt;function At(){if(Ot)return!1;Ot=!0;let e=()=>{Ot=!1};return kt===void 0&&(kt=typeof MessageChannel==`function`?new MessageChannel:null,kt&&(kt.port1.onmessage=e)),kt?kt.port2.postMessage(0):setTimeout(e,0),!0}var jt=new WeakSet,Mt=new WeakMap,Nt=new WeakSet;function Pt(e,t){if(Dt(e)){if(jt.has(t))return!0;if(!At())return!1;if(e.getProgramParameter(t,e.LINK_STATUS)===!0)for(let n of Mt.get(t)??[])e.getShaderParameter(n,e.COMPILE_STATUS)||Nt.add(t);return jt.add(t),!0}return e.getProgramParameter(t,vt)===!0}function Ft(e,t,n,r){let i=e.createProgram();if(!i)return null;let a=[];for(let[r,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(r);if(!t)break;e.shaderSource(t,o),e.compileShader(t),a.push(t),e.attachShader(i,t)}if(a.length!==2){for(let t of a)e.deleteShader(t);return e.deleteProgram(i),null}return r(i),Mt.set(i,a),{program:i,shaders:a}}function It(e,t){return!Ct(e)||Pt(e,t.program)}function Lt(e,t){let{program:n,shaders:r}=t,i=``;if(!e.getProgramParameter(n,e.LINK_STATUS)){for(let t of r)e.getShaderParameter(t,e.COMPILE_STATUS)||(i||=`shader: ${e.getShaderInfoLog(t)??``}`);i||=`program: ${e.getProgramInfoLog(n)??``}`}else if(Nt.has(n)){for(let t of r)e.getShaderParameter(t,e.COMPILE_STATUS)||(i||=`shader: ${e.getShaderInfoLog(t)??``}`);i||=`shader: compile に失敗`}for(let t of r)e.deleteShader(t);return i?(e.deleteProgram(n),{program:null,error:i}):{program:n,error:i}}function Rt(e,t){let n,r,i=()=>r===void 0&&n!=null,a=()=>{if(r!==void 0)return r;if(!Ct(e))return r=t.sync(),r;if(n===void 0&&(n=t.start()),n===null)return r=null,r;if(!It(e,n))return;let{program:i,error:a}=Lt(e,n);return n=void 0,i?(r=t.adopt(i),r):(t.failed?.(a),r=null,r)};return{poll:a,pending:i,settle:()=>(i()&&a(),!i()),peek:()=>r,reset:()=>{n=void 0,r=void 0}}}var zt=.001,Bt=Math.sqrt(3)/2,Vt=1e-4;function Ht(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function Ut({z:e,elevation:t,size:n,dir:r,normal:i}){let a=Ht(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}var Wt=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},Gt=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${Wt(zt)};
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${Wt(Vt)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${Wt(Vt)}) {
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
`,Kt=1e-4,qt=.001,Jt=1e4,Yt=1e-6,Xt=1e-12,Zt=.25,Qt=1/64,$t=.001,en=1e-6,tn=1e-12,nn=`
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
`,rn=`
// P130: 集光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${Wt(Kt)};
const float CAUSTIC_LAND_MIN = ${Wt(qt)};
const float CAUSTIC_FAR = ${Wt(Jt)};
const float CAUSTIC_SPREAD_MIN = ${Wt(Yt)};
const float CAUSTIC_NORMAL_MIN2 = ${Wt(Xt)};
const float CAUSTIC_SPLIT_HALF = ${Wt(Zt)};
const float CAUSTIC_FAST_SPLIT_HALF = ${Wt(Qt)};
const float CAUSTIC_THIN = ${Wt(Vt)};
const float CAUSTIC_THIN_SMOOTH = ${Wt($t)};
const float CAUSTIC_ETA_MIN = ${Wt(en)};
const float CAUSTIC_LIGHT_Z_MIN = ${Wt(tn)};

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

`,an=`${rn}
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

`,on=`${rn}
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
`,sn=`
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
`,cn=1e30;function ln(e){return typeof e!=`number`||!Number.isFinite(e)||!(e>0)?0:Math.min(e,cn)}function un(e,t){let n=e.count>0?e.start[e.count]:0,r=t&&t.length>=n*3?t:new Float64Array(n*3),i=e.center,a=e.bandNormal;if(!a)return r.fill(0,0,n*3),r;for(let t=0;t<e.count;t+=1){let n=e.start[t],o=e.start[t+1]-1;for(let e=n;e<=o;e+=1){let t=e>n?e-1:e,s=e<o?e+1:e,c=Math.hypot(i[s*3]-i[t*3],i[s*3+1]-i[t*3+1],i[s*3+2]-i[t*3+2]),l=0,u=0,d=0;Number.isFinite(c)&&c>=1e-12&&(l=(a[s*3]-a[t*3])/c,u=(a[s*3+1]-a[t*3+1])/c,d=(a[s*3+2]-a[t*3+2])/c,Number.isFinite(l)&&Number.isFinite(u)&&Number.isFinite(d)||(l=0,u=0,d=0)),r[e*3]=l,r[e*3+1]=u,r[e*3+2]=d}}return r}var dn=`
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
`,fn=.5,pn=.5,mn=0,hn=1,gn=2,_n=3;function vn(e,t,n,r){let i=e.band,a=e.bandNormal,o=e.count>0&&i&&a?e.start[e.count]:0,s=Number.isFinite(t)?Math.max(0,t):0,c=ln(n),l=0;if(o>0)for(let t=0;t<e.count;t+=1)l+=Math.max(0,e.start[t+1]-e.start[t]-1);let u=2*l*6,d=2*l*6,f={points:o,thickness:r&&r.thickness.length>=o?r.thickness:new Float64Array(o),position:r&&r.position.length>=24*o?r.position:new Float64Array(24*o),normal:r&&r.normal.length>=24*o?r.normal:new Float64Array(24*o),tangent:r&&r.tangent.length>=24*o?r.tangent:new Float64Array(24*o),across:r&&r.across.length>=8*o?r.across:new Float64Array(8*o),index:r&&r.index.length>=u+d?r.index:new Uint32Array(u+d),faceIndexCount:u,wallIndexCount:d};if(o===0||!i||!a)return f;let p=e.center,{thickness:m,position:h,normal:g,tangent:_,across:v,index:y}=f;v.fill(0,0,8*o);let b=e=>_[(mn*o+e)*6],x=e=>_[(mn*o+e)*6+1],S=e=>_[(mn*o+e)*6+2];for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,i=e<r?e+1:e,a=p[i*3]-p[t*3],s=p[i*3+1]-p[t*3+1],c=p[i*3+2]-p[t*3+2],l=Math.hypot(a,s,c);l>1e-12&&Number.isFinite(l)?(a/=l,s/=l,c/=l):(a=1,s=0,c=0);let u=(mn*o+e)*6;_[u]=a,_[u+1]=s,_[u+2]=c}}for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=c;if(c>0){let i=e>n?e-1:e,o=e<r?e+1:e,s=Math.hypot(p[o*3]-p[i*3],p[o*3+1]-p[i*3+1],p[o*3+2]-p[i*3+2]);if(s>=1e-12&&Number.isFinite(s)){let n=((b(o)-b(i))*a[e*3]+(x(o)-x(i))*a[e*3+1]+(S(o)-S(i))*a[e*3+2])/s;Number.isFinite(n)&&n>0&&(t=Math.min(c,fn/n))}}m[e]=t}if(c>0){for(let e=n+1;e<=r;e+=1){let t=Math.hypot(p[e*3]-p[(e-1)*3],p[e*3+1]-p[(e-1)*3+1],p[e*3+2]-p[(e-1)*3+2]),n=m[e-1]+pn*t;n<m[e]&&(m[e]=n)}for(let e=r-1;e>=n;--e){let t=Math.hypot(p[(e+1)*3]-p[e*3],p[(e+1)*3+1]-p[e*3+1],p[(e+1)*3+2]-p[e*3+2]),n=m[e+1]+pn*t;n<m[e]&&(m[e]=n)}}}let C=(e,t,n,r,i)=>{e[t*3]=n,e[t*3+1]=r,e[t*3+2]=i},w=(e,t,n)=>{e[t*3]=e[n*3],e[t*3+1]=e[n*3+1],e[t*3+2]=e[n*3+2]},T=(e,t,n)=>(e*o+t)*2+n;for(let e=0;e<o;e+=1){let t=p[e*3],n=p[e*3+1],r=p[e*3+2],o=i[e*3]*s,c=i[e*3+1]*s,l=i[e*3+2]*s,u=a[e*3],d=a[e*3+1],f=a[e*3+2],v=m[e],y=b(e),E=x(e),D=S(e);for(let a=0;a<2;a+=1){let s=a===0?1:-1,p=T(hn,e,a),m=T(mn,e,a);C(h,p,t+s*o,n+s*c,Math.max(0,r+s*l)),C(h,m,t+s*o+v*u,n+s*c+v*d,Math.max(0,r+s*l+v*f)),C(g,p,u,d,f),C(g,m,u,d,f);let _=a===0?gn:_n;w(h,T(_,e,0),p),w(h,T(_,e,1),m);for(let t=0;t<2;t+=1)C(g,T(_,e,t),s*i[e*3],s*i[e*3+1],s*i[e*3+2])}for(let t=0;t<4;t+=1)for(let n=0;n<2;n+=1)C(_,T(t,e,n),y,E,D)}let E=0;for(let t of[mn,hn,gn,_n])for(let n=0;n<e.count;n+=1)for(let r=e.start[n];r+1<e.start[n+1];r+=1){let e=T(t,r,0),n=T(t,r,1),i=T(t,r+1,0),a=T(t,r+1,1);y[E]=e,y[E+1]=n,y[E+2]=i,y[E+3]=i,y[E+4]=n,y[E+5]=a,E+=6}return f}var yn=1e6,bn=e=>Number.isInteger(e)?`${e}.0`:String(e),xn=`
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
  return ${bn(Bt)} * shadowLightImage(z, n, penumbra);
}

float shadowBlurPx(float z, vec2 n, vec4 penumbra, float px) {
  return px > 0.0 ? min(shadowBoxHalfWidth(z, n, penumbra) * px, ${bn(yn)}) : 0.0;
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
`,Sn=`// P125: 影の被覆 = 硬い帯を画素の箱と光源の像の箱(半幅 vBlurPx)で畳んだ面積。w < PENUMBRA_W_MIN では edgeCoverage と同じ式。
float shadowCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return penumbraCoverage(vAcrossPx, vRadiusPx, vBlurPx, wide, thin);
}`,Cn=.2;function wn(e){let t=e.shade,n=typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):Cn,r=e.shadow?.strength,i=typeof r==`number`&&Number.isFinite(r)?Math.max(0,r):1,a=Math.min(1,i*n),o=e.material?.name===`glass`?e.material.shadowClear:void 0;return{k:n,sigma:i,kappa:a,kappaDark:Math.min(1,Math.max(0,a*(1-(typeof o==`number`&&Number.isFinite(o)?o:0))))}}function Tn(e,t){let n=1-t.kappaDark;return[e[0]*n,e[1]*n,e[2]*n,1]}var En=.001,Dn=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),On=e=>Number.isNaN(e)||!(e>0)?0:e,kn=e=>Number.isNaN(e)?En:Math.min(1,Math.max(e,En));function An(e,t){return!(e>0)||t===1/0?0:e===1/0?1:Dn(e/(e+Math.max(0,t)))}function jn(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}function Mn(e,t,n){let r=On(n),i=jn(e,t),a=r===0?1:Math.exp(-r),o=An(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function Nn(e,t,n){let r=kn(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+On(n);return Number.isNaN(a)?0:a}function Pn(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}function Fn(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float64Array([i,-a,0,n*a,n*i,-r,r*a,r*i,n])}function In(e){return e===void 0||e.tilt===0&&e.turn===0&&(e.zoom===void 0||e.zoom===1)}function Ln(e){let t=Math.log2(e);if(!Number.isInteger(e)||e<1||!Number.isInteger(t)||t>30)throw Error(`表の texture の幅は正の整数の 2 の冪であること: ${e}`);return{mask:e-1,shift:t}}var Rn=7,zn=Float32Array.BYTES_PER_ELEMENT,Bn=`#version 300 es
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
}`,Vn=`#version 300 es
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
}`,Hn=`#version 300 es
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
}`,Un=1024,{mask:Wn,shift:Gn}=Ln(Un),Kn=16384,qn=6,Jn=`#version 300 es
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
  return texelFetch(table, ivec2(texel & ${Wn}, texel >> ${Gn}), 0);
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
}`,Yn=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,Xn=`
const float BOX_FLOAT_MAX = 3.4e38;
out vec4 outColor;
vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${Wn}, texel >> ${Gn}), 0);
}
int boxFragmentTexel() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  return p.y * ${Un} + p.x;
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。成分に有限でない数があれば有限でない数か NaN を返す。
float boxLength(vec3 v) {
  float m = max(max(abs(v.x), abs(v.y)), abs(v.z));
  return m > 0.0 && m <= BOX_FLOAT_MAX ? m * length(v / m) : m;
}
bool boxFinite3(vec3 v) {
  return abs(v.x) <= BOX_FLOAT_MAX && abs(v.y) <= BOX_FLOAT_MAX && abs(v.z) <= BOX_FLOAT_MAX;
}
`,Zn=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform int uTexels;
uniform float uDepth;
uniform float uRho;
${Xn}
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
}`,Qn=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxSpan;
uniform int uCount;
uniform int uStride;
uniform float uSlope;
${Xn}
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
}`,$n=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxSpan;
uniform int uTexels;
uniform float uHalfWidth;
${Xn}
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
}`,er=32,tr=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxCorners;
uniform int uCount;
uniform vec4 uRow;
uniform int uFinal;
uniform float uSlotSign;
${Xn}
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${er}; dy++) {
    int row = (o.y * ${er} + dy) * ${Un} + o.x * ${er};
    if (row >= uCount) break;
    for (int dx = 0; dx < ${er}; dx++) {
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
}`,nr=`#version 300 es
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
  for (int dy = 0; dy < ${er}; dy++) {
    int y = o.y * ${er} + dy;
    if (y >= uSize.y) break;
    for (int dx = 0; dx < ${er}; dx++) {
      int x = o.x * ${er} + dx;
      if (x >= uSize.x) break;
      vec4 v = texelFetch(uBoxStage, ivec2(x, y), 0);
      if (v.x > z) z = v.x;
      if (v.y > hi) hi = v.y;
      if (v.z < lo) lo = v.z;
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,rr=`#version 300 es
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
}`,ir=`#version 300 es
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
}`,ar=`#version 300 es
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
}`,or=`#version 300 es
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
// (Δη, 内の照りの強さ, 幅, 1 = shift の形・0 = trt の形)。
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
}`,sr=`#version 300 es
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
// (Δη, 内の照りの強さ, 幅, 1 = shift の形・0 = trt の形)。
uniform vec4 uGlassC;
// P148: (厚み d〈≤ THICK_D_MAX〉, 帯の半幅, P149: 1 = 'plate'・0 = それ以外, P151: 1 = 箱の枝・0 = 今の面)。
// 箱の枝では厚み・半幅を属性 7(vPlate)から読み、x・y は使わない。
uniform vec4 uThick;

out vec4 outColor;
${dn}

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
}`,cr=`#version 300 es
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
}`,lr=cr.replace(`#version 300 es
`,`#version 300 es
#define SCATTER_BOX
`),ur=`#version 300 es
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
/** P73: 帯の裏の色(dot(N, 視線) < 0 の面)。 */
uniform vec4 uBack;
uniform vec3 uLight;
/** P52: 見る人の向き(世界の座標、V の 3 行目)。真上は (0, 0, 1)。 */
uniform vec3 uViewDir;
uniform float uAmbient;
uniform float uDiffuse;

out vec4 outColor;

// P126: 足跡の関数(src/render/footprint.ts の FOOTPRINT_GLSL をそのまま埋める)。
${Gt}
// P122: 板の透過(src/render/caustic.ts の PLATE_GLSL = plateTransmittance の写し)。
${nn}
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
// penumbraCoverage と同じ。w < PENUMBRA_W_MIN では pixelBelow(丸の今の影の縁)。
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
  // P73: 裏が見える所は帯の裏の色で塗る。
  vec4 surface = uFront;
  if (dot(normal, uViewDir) < 0.0) {
    normal = -normal;
    surface = uBack;
  }
  float diffuse = max(0.0, dot(normal, uLight));
  // 丸の標準と同じ形の明るさ(拡散だけ。P107 で照りを外した)。
  float brightness = uAmbient + uDiffuse * diffuse;
  float opacity = coverage * surface.a;
  outColor = vec4(surface.rgb * brightness * opacity, opacity);
}`;function dr(e,t=Bn,n=ur,r){let i=(t,n)=>{let i=e.createShader(t);if(!i)throw Error(`Unable to create WebGL band shader`);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)??`WebGL band shader compilation failed`;throw e.deleteShader(i),r?.add(n),Error(t)}return i},a=i(e.VERTEX_SHADER,t),o;try{o=i(e.FRAGMENT_SHADER,n)}catch(t){throw e.deleteShader(a),t}let s=e.createProgram();if(!s)throw e.deleteShader(a),e.deleteShader(o),Error(`Unable to create WebGL band program`);if(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.deleteShader(a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS)){let t=e.getProgramInfoLog(s)??`WebGL band program link failed`;throw e.deleteProgram(s),Error(t)}return s}function fr(e,t,n){let r=e.createShader(e.VERTEX_SHADER),i=e.createShader(e.FRAGMENT_SHADER),a=r&&i?e.createProgram():null;if(!r||!i||!a)throw r&&e.deleteShader(r),i&&e.deleteShader(i),Error(`Unable to create WebGL band program`);return e.shaderSource(r,t),e.compileShader(r),e.shaderSource(i,n),e.compileShader(i),e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),{program:a,vertex:r,fragment:i,vertexSource:t,fragmentSource:n}}function pr(e,t,n){let{program:r,vertex:i,fragment:a}=t,o=e.getProgramParameter(r,e.LINK_STATUS),s=``;if(!o){for(let[r,o]of[[i,t.vertexSource],[a,t.fragmentSource]])e.getShaderParameter(r,e.COMPILE_STATUS)||(n.add(o),s||=e.getShaderInfoLog(r)??``);s||=e.getProgramInfoLog(r)??``}if(e.deleteShader(i),e.deleteShader(a),!o)throw e.deleteProgram(r),Error(s||`WebGL band program link failed`);return r}function mr(e,t){e.deleteShader(t.vertex),e.deleteShader(t.fragment),e.deleteProgram(t.program)}var hr=1e6,gr=/^#[0-9a-f]{6}$/i,_r=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,vr=4,yr=4,br=5,xr=6,Sr=Math.PI/4,Cr=-Math.SQRT1_2,wr=-Math.SQRT1_2,Tr=1.5,Er=1e6,Dr=1e30,Or=e=>Number.isInteger(e)?`${e}.0`:String(e),kr=`#version 300 es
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
${xn}

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${Wn}, texel >> ${Gn}), 0);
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
  float fringe = ppw > 0.0 ? min(${Or(Tr)} / ppw, SHADOW_SHIFT_MAX) : 0.0;
  float blurLimit = ppw > 0.0 ? min(${Or(Er)} / ppw, SHADOW_SHIFT_MAX) : SHADOW_SHIFT_MAX;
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
}`,Ar=[Zn,Qn,$n,tr,nr];function jr(e,t=!1){let n=e.getExtension(`KHR_parallel_shader_compile`)!==null||Dt(e),r=(t,n)=>{let r=e.getUniformLocation(t,n);if(r===null)throw Error(`WebGL band uniform ${n} is unavailable`);return r},i=e=>{let t=t=>r(e,t);return{program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),fill:t(`uFill`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`)}},a=t?void 0:i(dr(e)),o=e.createVertexArray(),s=e.createBuffer(),c=e.createBuffer(),l=e.createBuffer(),u=null,d=new Float32Array;if(!o||!s||!c||!l)throw Error(`Unable to create WebGL band buffers`);e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,s),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c);for(let t=0;t<4;t+=1)e.enableVertexAttribArray(t);e.bindVertexArray(null);let f=new Float32Array,p=new Float32Array,m=new Float64Array,h=new Float64Array,g=new Float32Array(16),_=new Float32Array(16),v=0,y=-1,b=-1,x,S=t=>{let n=Rn*zn,r=t*n;e.bindBuffer(e.ARRAY_BUFFER,s),e.vertexAttribPointer(0,3,e.FLOAT,!1,n,r),e.vertexAttribPointer(1,3,e.FLOAT,!1,n,r+3*zn),e.vertexAttribPointer(2,1,e.FLOAT,!1,n,r+6*zn),e.bindBuffer(e.ARRAY_BUFFER,l),e.vertexAttribPointer(3,1,e.FLOAT,!1,zn,t*zn)},C=new Map,w=new Set,T=(e,t)=>`${e}\u0000${t}`,E=(t,n)=>{let r=T(t,n);if(!(C.has(r)||w.has(t)||w.has(n)))try{C.set(r,fr(e,t,n))}catch{}},D=(t,n)=>{let r=T(t,n),i=C.get(r);if(i)return C.delete(r),pr(e,i,w);if(w.has(t)||w.has(n))throw Error(`WebGL band shader compilation failed`);return dr(e,t,n,w)},O=(t,n)=>{let r=T(t,n),i=C.get(r);return i?(C.delete(r),pr(e,i,w)):dr(e,t,n)},k=()=>(a??=i(O(Bn,ur)),a),A=(t,n)=>{let r=T(t,n),i=C.get(r);i&&(C.delete(r),mr(e,i))},j,M=!1,N=new Float32Array,P=new Float32Array,F=new Float64Array,I=()=>{if(j||M)return j;let t;try{t=O(Vn,rr)}catch{M=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),M=!0;return}let i=e=>r(t,e);return j={program:t,view:i(`uView`),proj:i(`uProj`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),ambient:i(`uAmbient`),diffuse:i(`uDiffuse`),silk:i(`uSilk`),streak:i(`uStreak`),tangentBuffer:n},j},L,R=!1,z=()=>{if(L||R)return L;let e;try{e=O(ir,ar)}catch{R=!0;return}let t=t=>r(e,t);return L={program:e,view:t(`uView`),proj:t(`uProj`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),eye:t(`uEye`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),rubber:t(`uRubber`)},L},ee,B=!1,V=()=>{if(ee||B)return ee;let t;try{t=O(Vn,or)}catch{B=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),B=!0;return}let i=e=>r(t,e);return ee={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),tangentBuffer:n},ee},H,te=!1,U=!1,ne=()=>{if(H||te)return H;let t;try{t=D(Hn,sr)}catch{te=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),te=!0;return}let i=e=>r(t,e);try{H={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),thick:i(`uThick`),boxSpan:i(`uBoxSpan`),slopeBuffer:n}}catch{e.deleteProgram(t),e.deleteBuffer(n),te=!0;return}return H},re,ie=!1,ae=!1,oe=()=>{if(re||ie)return re;let t;try{t=O(Vn,cr)}catch{ie=!0;return}let n=e=>r(t,e);try{re={program:t,view:n(`uView`),proj:n(`uProj`),pass:n(`uPass`),light:n(`uLight`),eye:n(`uEye`),scatter:n(`uScatter`),scatterColor:n(`uScatterColor`),scatterB:n(`uScatterB`)}}catch{e.deleteProgram(t),ie=!0;return}return re},W=0,se=-1,G=new Float64Array,K=new Float64Array,ce=new Float64Array,le=new Float64Array,q=!1,ue=(e,t,n)=>{for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},de=(e,t,n)=>{let r=e.length>=n?e:new Float64Array(n);for(let e=0;e<n;e+=1)r[e]=t[e];return r},fe=e=>{let t=e.count>0?e.start[e.count]:0,n=e.band,r=e.bandNormal,i=n!==void 0&&r!==void 0;se===e.count&&q===i&&ue(G,e.start,e.count+1)&&ue(K,e.center,t*3)&&(!i||ue(ce,n,t*3)&&ue(le,r,t*3))||(W+=1,se=e.count,q=i,G=de(G,e.start,e.count+1),K=de(K,e.center,t*3),i&&(ce=de(ce,n,t*3),le=de(le,r,t*3)))},J=0,pe,Y=-1,me=e=>{Y!==J&&(Y=J,fe(e))},he=-1,ge=(e,t,n)=>(me(e),F.length<n*3&&(F=new Float64Array(n*3),he=-1),he!==W&&(un({count:e.count,start:e.start,center:e.center,bandNormal:t},F),he=W),F),_e=!1,ve,ye=!1,be,X=!1,xe,Se=!1,Ce,we=!1,Te=(t,n)=>{let i;try{i=D(Jn,t)}catch{return}try{return n(e=>r(i,e),i)}catch{e.deleteProgram(i);return}},Ee=e=>({faceBase:e(`uFaceBase`),points:e(`uBoxPoints`),values:e(`uBoxValues`),corners:e(`uBoxCorners`),range:e(`uBoxRange`)}),De=()=>(be||X||(be=Te(ur,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),shadow:e(`uShadow`),shadowColor:e(`uShadowColor`),shadowAlpha:e(`uShadowAlpha`),cloth:e(`uCloth`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),viewDir:e(`uViewDir`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),box:Ee(e)})),X=!be),be),Oe=()=>(xe||Se||(xe=Te(ar,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),rubber:e(`uRubber`),box:Ee(e)})),Se=!xe),xe),ke=()=>(Ce||we||(Ce=Te(rr,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),silk:e(`uSilk`),streak:e(`uStreak`),box:Ee(e)})),we=!Ce),Ce),Ae,je=!1,Me=!1,Ne=()=>(Ae||je||(Ae=Te(sr,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),glass:e(`uGlass`),glassB:e(`uGlassB`),glassC:e(`uGlassC`),thick:e(`uThick`),box:Ee(e)})),je=!Ae),Ae),Pe,Fe=!1,Ie=()=>{if(Pe||Fe)return Pe;let t;try{t=D(kr,ur)}catch{Fe=!0;return}let n=e=>r(t,e);try{Pe={program:t,view:n(`uView`),proj:n(`uProj`),shadow:n(`uShadow`),shadowColor:n(`uShadowColor`),shadowAlpha:n(`uShadowAlpha`),cloth:n(`uCloth`),front:n(`uFront`),back:n(`uBack`),light:n(`uLight`),viewDir:n(`uViewDir`),ambient:n(`uAmbient`),diffuse:n(`uDiffuse`),plate:n(`uPlate`),points:n(`uBoxPoints`),corners:n(`uBoxCorners`),range:n(`uBoxRange`),shadowLight:n(`uShadowLight`),shadowLens:n(`uShadowLens`)}}catch{e.deleteProgram(t),Fe=!0;return}return Pe},Le,Re=!1,ze=()=>(Le||Re||(Le=Te(lr,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),light:e(`uLight`),eye:e(`uEye`),scatter:e(`uScatter`),scatterColor:e(`uScatterColor`),scatterB:e(`uScatterB`),thick:e(`uThick`),box:Ee(e)})),Re=!Le),Le),Be=(e,t,n=!1)=>{let r=[],i=(e,t)=>{r.push([e,t])};if(e===`glass`?(!Ae&&!je&&i(Jn,sr),t&&!Le&&!Re&&i(Jn,lr)):(e===`silk`&&!Ce&&!we&&i(Jn,rr),e===`standard`&&!be&&!X&&i(Jn,ur),e===`silk`||n&&e!==`rubber`||xe||Se||i(Jn,ar)),!ve&&!ye)for(let e of Ar)i(Yn,e);return!Pe&&!Fe&&i(kr,ur),r},Ve=(e,t,n=!1)=>{for(let[r,i]of Be(e,t,n))E(r,i)},He=e=>{let t=[];if(e===`silk`&&!Ce&&!we&&t.push([Jn,rr]),e===`rubber`&&!xe&&!Se&&t.push([Jn,ar]),e===`standard`&&!be&&!X&&t.push([Jn,ur]),!ve&&!ye)for(let e of Ar)t.push([Yn,e]);return!Pe&&!Fe&&t.push([kr,ur]),t},Ue=e=>{for(let[t,n]of He(e))E(t,n)},We=(t,n)=>{let r=C.get(T(t,n));return r!==void 0&&!Pt(e,r.program)},Ge=e=>{for(let[t,n]of e)E(t,n);let t=!1;for(let[n,r]of e)We(n,r)&&(t=!0);return t},Ke=!1,qe,Je,Ye,Xe=(t,n,r)=>{if(!r||n?.name===`glass`||ye||Fe||X||Se||we||M||R||!e.getExtension(`EXT_color_buffer_float`)||r.forceAlphaShadow===!0||!t.background)return!0;let i=r.color(t.background),a=Tn(i,wn(t)),o=[0,1,2].every(e=>a[e]<=i[e]),s=[0,1,2].every(e=>a[e]>=i[e]);return!(i[3]>=1&&(o||s))},Ze=(e,t,n)=>{let r=t?.name,i=[],o=!a&&Xe(e,t,n);if(o&&i.push([Bn,ur]),r===`silk`&&!j&&!M&&i.push([Vn,rr]),r===`rubber`&&!L&&!R&&i.push([ir,ar]),r===`glass`&&!ee&&!B&&i.push([Vn,or]),Ge(i))return!1;o&&k(),r===`silk`&&I(),r===`rubber`&&z(),r===`glass`&&V();let s=!(ln(e.band?.thickness)>0),c=r===`glass`&&e.band?.glassMode===`scatter`,l=[];if(r===`glass`&&ee)s?(l.push(...He(`glass`)),t?.dispersionMode===`plate`&&!H&&!te&&l.push([Hn,sr]),c&&!re&&!ie&&l.push([Vn,cr])):l.push(...Be(`glass`,c));else if(r===`glass`)s&&l.push(...He(`standard`));else{let e=r===`silk`&&j?`silk`:r===`rubber`&&L?`rubber`:`standard`;l.push(...s?He(e):Be(e,!1))}return!Ge(l)},Qe=t=>{if(!n)return!1;let r=(t,n)=>{let r=C.get(T(t,n));return r!==void 0&&!Pt(e,r.program)};return t===`silk`&&!Ce&&!we&&r(Jn,rr)||t===`rubber`&&!xe&&!Se&&r(Jn,ar)||t===`standard`&&!be&&!X&&r(Jn,ur)||!ve&&!ye&&Ar.some(e=>r(Yn,e))?!0:!Pe&&!Fe&&r(kr,ur)},$e=()=>{if(ve||ye)return ve;if(!e.getExtension(`EXT_color_buffer_float`)){for(let e of Ar)A(Yn,e);ye=!0;return}let t=[],n=(n,r)=>{let i=D(Yn,n);return t.push(i),{program:i,u:Object.fromEntries(r.map(t=>[t,e.getUniformLocation(i,t)]))}},r;try{r={valuesPass:n(Zn,[`uBoxPoints`,`uTexels`,`uDepth`,`uRho`]),spanPass:n(Qn,[`uBoxPoints`,`uBoxValues`,`uBoxSpan`,`uCount`,`uStride`,`uSlope`]),cornerPass:n($n,[`uBoxPoints`,`uBoxSpan`,`uTexels`,`uHalfWidth`]),reduceFirst:n(tr,[`uBoxCorners`,`uCount`,`uRow`,`uFinal`,`uSlotSign`]),reduceNext:n(nr,[`uBoxStage`,`uSize`,`uFinal`,`uSlotSign`])}}catch{for(let n of t)e.deleteProgram(n);for(let e of Ar)A(Yn,e);ye=!0;return}let i=e.createVertexArray(),a=e.createVertexArray(),s=e.createFramebuffer(),l=Array.from({length:10},()=>e.createTexture());if(!i||!a||!s||l.some(e=>!e)){i&&e.deleteVertexArray(i),a&&e.deleteVertexArray(a),s&&e.deleteFramebuffer(s);for(let t of l)t&&e.deleteTexture(t);for(let n of t)e.deleteProgram(n);ye=!0;return}e.bindVertexArray(i),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c),e.activeTexture(et[0]);for(let t of l)e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(o);let u=l,d=e=>({texture:u[e],width:0,rows:0}),f=Number(e.getParameter(e.MAX_TEXTURE_SIZE));return ve={vao:i,points:{textures:u.slice(0,3),rows:[0,0,0],turn:2,texels:3,data:new Float32Array},values:d(3),corners:d(4),range:d(5),spans:[d(6),d(7)],stages:[d(8),d(9)],framebuffer:s,passVao:a,...r,maxRows:Number.isFinite(f)&&f>0?Math.min(f,Kn):Kn},ve},et=[e.TEXTURE6,e.TEXTURE7,e.TEXTURE8,e.TEXTURE9],tt=(t,n,r)=>{t.turn=(t.turn+1)%3;let i=t.texels===0?1:Un;e.activeTexture(et[n]),e.bindTexture(e.TEXTURE_2D,t.textures[t.turn]),t.rows[t.turn]!==r&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,i,r,0,e.RGBA,e.FLOAT,null),t.rows[t.turn]=r),e.texSubImage2D(e.TEXTURE_2D,0,0,0,i,r,e.RGBA,e.FLOAT,t.data,0)},nt=(e,t)=>Math.max(1,Math.ceil(e*t/Un)),rt=(e,t)=>{let n=4*Un*t;return e.data.length<n&&(e.data=new Float32Array(n)),e.data},it=(t,n,r)=>{(t.width!==n||t.rows!==r)&&(e.activeTexture(et[0]),e.bindTexture(e.TEXTURE_2D,t.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,null),t.width=n,t.rows=r)},at=-1,ot=NaN,st=NaN,ct=0,lt=e=>{let t=0;for(let n=0;n<e.count;n+=1)t=Math.max(t,e.start[n+1]-e.start[n]);let n=0;for(;2**n<t;)n+=1;return n},ut=(t,n,r,i,a,o,s,c)=>{me(n);let l=n.band,u=n.bandNormal,d=n.center,f=1/(n.count+1),p=at===W&&Object.is(ot,i)&&Object.is(st,a)&&ct===r,m=nt(1,r);if(!p){let e=rt(t.points,nt(3,r));for(let t=0;t<n.count;t+=1){let r=n.start[t],i=n.start[t+1]-1,a=1-(t+1)*f;for(let t=r;t<=i;t+=1){for(let n=0;n<3;n+=1)e[t*12+n]=d[t*3+n],e[t*12+4+n]=l[t*3+n],e[t*12+8+n]=u[t*3+n];e[t*12+3]=r,e[t*12+7]=i,e[t*12+11]=a}}tt(t.points,0,nt(3,r)),it(t.values,Un,nt(2,r)),it(t.corners,Un,nt(4,r)),it(t.spans[0],Un,m),it(t.spans[1],Un,m)}let h=[],g=Math.ceil(Un/er),_=Math.ceil(m/er);for(h.push([g,_]);g>1||_>1;)g=Math.ceil(g/er),_=Math.ceil(_/er),h.push([g,_]);let v=h.length-1,y=e=>e===v?t.range:t.stages[e&1];h.forEach(([e,t],n)=>it(y(n),e,t));let b=(t,n)=>{e.activeTexture(et[t]),e.bindTexture(e.TEXTURE_2D,n)},x=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.texture,0),e.viewport(0,0,t.width,t.rows)},S=(t,n,r)=>{e.useProgram(t.program),r(t.u),x(n),e.drawArrays(e.TRIANGLES,0,3)};e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.bindVertexArray(t.passVao);let C=t.points.textures[t.points.turn];if(!p){let o=ln(a);b(0,C),S(t.valuesPass,t.values,t=>{e.uniform1i(t.uBoxPoints,qn),e.uniform1i(t.uTexels,2*r),e.uniform1f(t.uDepth,o),e.uniform1f(t.uRho,fn)}),b(1,t.values.texture);let s=lt(n),c=1;for(let n=-1;n<s;n+=1){let i=1-c;b(2,t.spans[c].texture),S(t.spanPass,t.spans[i],t=>{e.uniform1i(t.uBoxPoints,qn),e.uniform1i(t.uBoxValues,7),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uCount,r),e.uniform1i(t.uStride,n<0?0:2**n),e.uniform1f(t.uSlope,pn)}),c=i}b(2,t.spans[c].texture),S(t.cornerPass,t.corners,t=>{e.uniform1i(t.uBoxPoints,qn),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uTexels,4*r),e.uniform1f(t.uHalfWidth,i)}),at=W,ot=i,st=a,ct=r}let w=o?f:-f;b(2,t.corners.texture),S(t.reduceFirst,y(0),t=>{e.uniform1i(t.uBoxCorners,8),e.uniform1i(t.uCount,r),e.uniform4f(t.uRow,s[2],s[6],s[10],s[14]),e.uniform1i(t.uFinal,+(v===0)),e.uniform1f(t.uSlotSign,w)});for(let n=1;n<=v;n+=1){let r=y(n-1);b(3,r.texture),S(t.reduceNext,y(n),t=>{e.uniform1i(t.uBoxStage,9),e.uniform2i(t.uSize,r.width,r.rows),e.uniform1i(t.uFinal,+(n===v)),e.uniform1f(t.uSlotSign,w)})}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.enable(e.BLEND),c&&e.enable(e.DEPTH_TEST),b(0,C),b(1,t.values.texture),b(2,t.corners.texture),b(3,t.range.texture),e.activeTexture(e.TEXTURE0),dt=[C,t.values.texture,t.corners.texture,t.range.texture]},dt=[],ft=()=>{dt.forEach((t,n)=>{e.activeTexture(et[n]),e.bindTexture(e.TEXTURE_2D,t)}),e.activeTexture(e.TEXTURE0)},pt=()=>{for(let t=0;t<4;t+=1)e.activeTexture(et[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},mt=(t,n)=>{e.uniform1i(t.points,qn),e.uniform1i(t.values,7),e.uniform1i(t.corners,8),e.uniform1i(t.range,9),e.uniform1i(t.faceBase,n)},ht=(e,t)=>{if(e.count!==y||t!==b||!x)return!1;if(x===e.start)return!0;for(let t=0;t<=e.count;t+=1)if(x[t]!==e.start[t])return!1;return!0},gt=(t,n)=>{let r=0;for(let e=0;e<t.count;e+=1)r+=Math.max(0,t.start[e+1]-t.start[e]-1);let i=new Uint32Array(r*6),a=0;for(let e=0;e<t.count;e+=1)for(let n=t.start[e];n+1<t.start[e+1];n+=1){let e=n*2;i[a]=e,i[a+1]=e+1,i[a+2]=e+2,i[a+3]=e+2,i[a+4]=e+1,i[a+5]=e+3,a+=6}e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW),v=a,y=t.count,b=n,x=Uint32Array.from(t.start.subarray(0,t.count+1))},_t=(t,n,r,i,a,o,s)=>{let c=n.light?.size??0,l={x:a,y:o},u=e.drawingBufferWidth,d=e.drawingBufferHeight,p=r.view,g=r.proj,_=(e,t,n,r)=>{let i=0;for(let a=0;a<4;a+=1){let o=g[a*4+e];o!==0&&(i+=o*(p[a]*t+p[4+a]*n+p[12+a]*r))}return i},v=(e,t,n,r)=>{let i=_(0,e,t,1),a=_(1,e,t,1),o=Math.max(_(3,e,t,1),1e-6),s=_(0,n,r,0),c=_(1,n,r,0),l=_(3,n,r,0),f=(s*o-i*l)/(o*o)*.5*u,p=(c*o-a*l)/(o*o)*.5*d,m=Math.hypot(f,p);return Number.isFinite(m)?m:0},y=e=>.5*(m[e*4]+m[e*4+2]),b=e=>.5*(m[e*4+1]+m[e*4+3]);for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,a=e<r?e+1:e,o=y(e),u=b(e),d=m[e*4],p=m[e*4+1],g=y(a)-y(t),_=b(a)-b(t),x=Math.hypot(g,_),S=0,C=1;if(x>1e-12)S=-_/x,C=g/x;else{let e=Math.hypot(d-o,p-u);e>1e-12&&(S=(d-o)/e,C=(p-u)/e)}let w=(d-o)*S+(p-u)*C,T=w<0?-1:1,E=T*S,D=T*C;w=Number.isFinite(w)?Math.abs(w):0;let O=v(o,u,E,D),k=O>0?Math.min(Tr/O,Dr):0,A=O>0?Math.min(Er/O,Dr):Dr,j=e=>{let t=Ut({z:h[e],elevation:i,size:c,dir:l,normal:{x:E,y:D}}),n=Math.min(Bt*t,A);return Number.isFinite(n)&&n>0?n:0},M=j(e*2),N=j(e*2+1),P=1/0,F=0;if(e>n&&e<r){let e=o-y(t),n=u-b(t),r=y(a)-o,i=b(a)-u;F=e*i-n*r,F!==0&&(P=Math.hypot(e,n)*Math.hypot(r,i)*x/(2*Math.abs(F)))}for(let t=0;t<2;t+=1){let n=t===0?1:-1,r=e*2+t,i=t===0?M:N,a=n*E,o=n*D,c=w+i+k;i>0&&(a*S+o*C)*F>0&&(c=Math.min(c,Math.max(w+k,P)));let l=c-w,u=s+r*Rn;f[u]=m[r*2]+a*l,f[u+1]=m[r*2+1]+o*l,f[u+3]=w,f[u+4]=M,f[u+5]=N,f[u+6]=n*c}}}},vt=(t,n,r,i)=>{let a=t.bandNormal,o=t.start[t.count];d.length<o*6&&(d=new Float32Array(o*6));for(let e=0;e<o;e+=1)for(let t=0;t<3;t+=1){let n=a?a[e*3+t]:0,r=Number.isFinite(n)?n:0;d[e*6+t]=r,d[e*6+3+t]=r}e.uniform4f(r,_r(n.eta,1),_r(n.dispersion,0),i??_r(n.tint,0),1),u??=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,d.subarray(0,o*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(br,3,e.FLOAT,!1,3*zn,0),e.enableVertexAttribArray(br)},yt=(t,n,r)=>{let i=n.proj[11];if(i!==0){let a=-r[12],o=-r[13],s=-n.proj[15]/i-r[14];e.uniform4f(t,r[0]*a+r[1]*o+r[2]*s,r[4]*a+r[5]*o+r[6]*s,r[8]*a+r[9]*o+r[10]*s,1)}else e.uniform4f(t,r[2],r[6],r[10],0)};return{silkUnavailable:()=>M,rubberUnavailable:()=>R,glassUnavailable:()=>B,thickUnavailable:()=>te&&U||Me,boxWallUnavailable:()=>_e,scatterUnavailable:()=>ae,provisional:()=>pe!==void 0,linkSettled:()=>pe===void 0||!Qe(pe),warm(t,n){let r=t?.name,i=C.size;r===`glass`?ee&&Ve(`glass`,n===!0,!0):r===`silk`?j?Ve(`silk`,!1,!0):M&&Ve(`standard`,!1,!0):r===`rubber`?L?Ve(`rubber`,!1,!0):R&&Ve(`standard`,!1,!0):Ve(`standard`,!1,!0),C.size>i&&e.flush()},ready(n,r,i){return!t||(qe=n,Je=r,Ye=i,Ke=!Ze(n,r,i),Ke&&e.flush(),!Ke)},pending:()=>Ke,settle(){return Ke&&qe&&(Ke=!Ze(qe,Je,Ye)),!Ke},draw(t,n,r,i,a,c,u){let d=ln(n.band?.thickness),y=c?.name===`glass`?d:0;_e=!1,Me=!1;let b=c?.name===`glass`&&c.dispersionMode===`plate`;U=y>0||b;let x=c?.name===`glass`&&n.band?.glassMode===`scatter`;ae=!1,pe=void 0;let C=t.band,w=t.bandNormal;if(!C||!w||!n.band)return;J+=1;let T=t.start[t.count],E=Math.max(0,n.band.width)/2,D=n.light?.dir.x??Cr,O=n.light?.dir.y??wr,A=n.light?.elevation??Sr,j=Math.tan(A);e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,s);let M=T*4*Rn;f.length<M&&(f=new Float32Array(M),e.bufferData(e.ARRAY_BUFFER,f.byteLength,e.DYNAMIC_DRAW)),ht(t,T)||gt(t,T);let L=a.view,R=n.view,ee=In(R)||R===void 0;p.length<T*4&&(p=new Float32Array(T*4)),m.length<T*4&&(m=new Float64Array(T*4)),h.length<T*2&&(h=new Float64Array(T*2));let B,H,te,re,ie=!(d>0);if(ie&&v>0){let e=c?.name===`glass`&&V()!==void 0;e||(B=c?.name===`silk`&&I()?`silk`:c?.name===`rubber`&&z()?`rubber`:`standard`),Ue(B??`glass`);let t=!1;Qe(B??`glass`)?pe=B??`glass`:t=e?!0:B===`silk`?ke()!==void 0:B===`rubber`?Oe()!==void 0:De()!==void 0;let n=t?$e():void 0,r=n&&nt(4,T)<=n.maxRows&&Ie()?n:void 0;e?re=r:H=r}if(d>0&&v>0){let e=!1,t=c?.name===`glass`&&V()!==void 0;if(c?.name!==`glass`&&(B=c?.name===`silk`&&I()?`silk`:c?.name===`rubber`&&z()?`rubber`:`standard`),t?Ve(`glass`,x):B&&Ve(B,!1),c?.name===`glass`?t&&(e=Ne()!==void 0,Me=!0):(e=B===`silk`?ke()!==void 0:(B===`rubber`||De()!==void 0)&&Oe()!==void 0,_e=!0),Me||_e){let t=e?$e():void 0,n=t&&nt(4,T)<=t.maxRows&&Ie()?t:void 0;Me?(te=n,Me=!n):(H=n,_e=!n)}}let W=H??te??re,se=!H&&!te;if(se){let r=0;for(let e=0;e<T;e+=1){let n=t.center[e*3+2]+E;n>r&&(r=n)}let i=1/(t.count+1),o=T*2*Rn,s=1/0,c=-1/0;for(let e=0;e<t.count;e+=1){let n=1-(e+1)*i;for(let a=t.start[e];a<t.start[e+1];a+=1){let e=t.center[a*3],l=t.center[a*3+1],u=t.center[a*3+2],d=C[a*3]*E,g=C[a*3+1]*E,_=C[a*3+2]*E;for(let t=0;t<2;t+=1){let v=t===0?1:-1,y=e+v*d,b=l+v*g,x=Math.max(0,u+v*_),S=(a*2+t)*Rn,C=o+S,E=x===0?0:x/j;f[S]=y,f[S+1]=b,f[S+2]=x;let k=a*2+t;if(ee)p[k]=n+i*(.5-.45*(r>0?x/r:0));else{let e=L[2]*y+L[6]*b+L[10]*x+L[14];p[k]=e,e<s&&(s=e),e>c&&(c=e)}p[T*2+k]=n+i*.5,m[k*2]=y-D*E,m[k*2+1]=b-O*E,h[k]=x,f[S+3]=w[a*3],f[S+4]=w[a*3+1],f[S+5]=w[a*3+2],f[S+6]=v,f[C+2]=0}}}if(W||_t(t,n,a,A,D,O,o),!ee&&T>0){let e=c-s,t=Number.isFinite(e)&&e>1e-9?.98/e:0;for(let e=0;e<T*2;e+=1)p[e]=t===0?.5:.01+(c-p[e])*t}M>0&&e.bufferSubData(e.ARRAY_BUFFER,0,f,0,M),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,p.subarray(0,T*4),e.DYNAMIC_DRAW)}let G=c?.name===`silk`?I():void 0,K=c?.name===`rubber`?z():void 0,ce=c?.name===`glass`?V():void 0,le=te?Ae:void 0,q=ce&&U&&!le?ne():void 0,ue=ce&&x&&!(y>0)?oe():void 0;ce&&x&&!(y>0)&&!ue&&(ae=!0);let de=ce&&x&&y>0&&le?ze():void 0;ce&&x&&y>0&&!de&&(ae=!0);let fe=ue??de;if((G||ce)&&se){N.length<T*6&&(N=new Float32Array(T*6));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let i=e>n?e-1:e,a=e<r?e+1:e,o=t.center[a*3]-t.center[i*3],s=t.center[a*3+1]-t.center[i*3+1],c=t.center[a*3+2]-t.center[i*3+2],l=Math.hypot(o,s,c);l>1e-12?(o/=l,s/=l,c/=l):(o=1,s=0,c=0);for(let t=0;t<2;t+=1){let n=(e*2+t)*3;N[n]=o,N[n+1]=s,N[n+2]=c}}}}for(let e=0;e<16;e+=1)g[e]=a.view[e],_[e]=a.proj[e];let Y=r(n.background),me=Tn(Y,wn(n)),he=[0,1,2].every(e=>me[e]<=Y[e]),ve=[0,1,2].every(e=>me[e]>=Y[e]),ye=u?.forceAlphaShadow!==!0&&Y[3]>=1&&(he||ve),X=ce?r(gr.test(n.band.glassColor??``)?n.band.glassColor:`#ffffff`):void 0,Se=X??r(n.band.front),we=X??(n.band.back===void 0?Se:r(n.band.back)),Te=n.band.glassHaze,Ee=typeof Te==`number`&&Number.isFinite(Te)?Math.max(0,Te):1,je=_r(c?.tint,0),Fe,Le;if(fe&&X){let e=e=>[e(X[0],je,Ee),e(X[1],je,Ee),e(X[2],je,Ee)];Fe=Pn(e(Mn)),Le=Pn(e(Nn))}let Re=Fe?[...Fe.color,1]:Se,Be=Fe?[...Fe.color,1]:we,He=Math.cos(A),We,Ge=()=>{let t=k();return e.useProgram(t.program),We!==t&&(We=t,e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.shadowColor,me[0],me[1],me[2],me[3]),e.uniform1f(t.shadowAlpha,1),e.uniform4f(t.cloth,Y[0],Y[1],Y[2],Y[3]),e.uniform4f(t.front,Re[0],Re[1],Re[2],Re[3]),e.uniform4f(t.back,Be[0],Be[1],Be[2],Be[3]),e.uniform3f(t.light,D*He,O*He,Math.sin(A)),e.uniform3f(t.viewDir,L[2],L[6],L[10]),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse)),t};if(e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.enable(e.DEPTH_TEST),e.depthMask(!0),v>0){e.disable(e.DEPTH_TEST);let r=ce!==void 0&&c?.name===`glass`&&u?.causticZero!==!0,s=W?Pe:void 0;if(W&&s){ut(W,t,T,E,d,ee,L,!1),e.bindVertexArray(W.vao);let a=s;e.useProgram(a.program),e.uniformMatrix4fv(a.view,!1,g),e.uniformMatrix4fv(a.proj,!1,_),e.uniform4f(a.shadowColor,me[0],me[1],me[2],me[3]),e.uniform1f(a.shadowAlpha,1),e.uniform4f(a.cloth,Y[0],Y[1],Y[2],Y[3]),e.uniform4f(a.front,Re[0],Re[1],Re[2],Re[3]),e.uniform4f(a.back,Be[0],Be[1],Be[2],Be[3]),e.uniform3f(a.light,D*He,O*He,Math.sin(A)),e.uniform3f(a.viewDir,L[2],L[6],L[10]),e.uniform1f(a.ambient,i.ambient),e.uniform1f(a.diffuse,i.diffuse),e.uniform1i(a.points,qn),e.uniform1i(a.corners,8),e.uniform1i(a.range,9),e.uniform4f(a.shadowLight,D,O,j,0),e.uniform4f(a.shadowLens,Ht(n.light?.size??0),Math.sin(A),e.drawingBufferWidth,e.drawingBufferHeight),e.uniform1i(a.shadow,ye?1:3),r&&vt(t,c,a.plate,Fe?.tint)}else{let n=Ge();e.uniform1i(n.shadow,ye?1:3),S(T*2),r&&vt(t,c,n.plate,Fe?.tint)}let l=(t,n)=>{let r=u?.joinShadow;r&&(r({alphaOnly:t,equation:n,cloth:Y,shadow:me}),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),W&&s?(e.useProgram(s.program),e.bindVertexArray(W.vao),ft()):(Ge(),e.bindVertexArray(o)),e.enable(e.BLEND),e.disable(e.DEPTH_TEST),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.blendEquation(n),e.colorMask(!t,!t,!t,!0))};if(ye)e.blendEquation(he?e.MIN:e.MAX),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),l(!1,he?e.MIN:e.MAX),e.blendEquation(e.FUNC_ADD);else{e.colorMask(!1,!1,!1,!0),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.blendEquation(e.MAX),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),l(!0,e.MAX),e.blendEquation(e.FUNC_ADD),e.colorMask(!0,!0,!0,!0),e.blendFuncSeparate(e.DST_ALPHA,e.ONE_MINUS_DST_ALPHA,u?.forceAlphaShadow?e.ZERO:e.ONE,u?.forceAlphaShadow?e.ONE:e.ZERO),s&&r&&e.uniform4f(s.plate,0,0,0,0);let t=Ge();e.uniform1i(t.shadow,2),e.uniform1i(t.fill,1),e.drawArrays(e.TRIANGLES,0,3),e.uniform1i(t.fill,0),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}r&&(e.disableVertexAttribArray(br),s?ye&&e.uniform4f(s.plate,0,0,0,0):e.uniform4f(Ge().plate,0,0,0,0)),re&&(pt(),e.bindVertexArray(o)),u?.afterShadow?.(),e.bindVertexArray(o),e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.depthFunc(e.LESS);let f=(t,n)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Se[0],Se[1],Se[2],Se[3]),e.uniform4f(t.back,we[0],we[1],we[2],we[3]),e.uniform3f(t.light,D*He,O*He,Math.sin(A)),yt(t.eye,a,L),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform4f(t.silk,_r(n.gloss,0),Math.max(0,_r(n.sharpness,0)),_r(n.shift,0),Math.min(1,Math.max(0,_r(n.dim,0)))),e.uniform1f(t.streak,Math.max(0,_r(n.streak,hr)))},p=(t,n,r,o)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Se[0],Se[1],Se[2],Se[3]),e.uniform4f(t.back,we[0],we[1],we[2],we[3]),e.uniform3f(t.light,D*He,O*He,Math.sin(A)),yt(t.eye,a,L),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform3f(t.rubber,n,r,o)},m=ie?1:4,h=(t,n)=>{ie&&(t.flatThick===void 0&&(t.flatThick=e.getUniformLocation(n,`uThick`)),e.uniform4f(t.flatThick,0,E,0,1))},x=t=>{ie&&t.flatThick&&e.uniform4f(t.flatThick,0,0,0,0)};if(H){if(e.bindVertexArray(H.vao),B===`silk`&&Ce&&c)f(Ce,c),mt(Ce.box,0),h(Ce.box,Ce.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,m),x(Ce.box);else if(B===`rubber`&&xe&&c)p(xe,_r(c.gloss,0),Math.max(0,_r(c.sharpness,0)),_r(c.rim,0)),mt(xe.box,0),h(xe.box,xe.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,m),x(xe.box);else if(be&&(ie||xe)){let t=be;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.shadowColor,me[0],me[1],me[2],me[3]),e.uniform1f(t.shadowAlpha,1),e.uniform4f(t.cloth,Y[0],Y[1],Y[2],Y[3]),e.uniform4f(t.front,Re[0],Re[1],Re[2],Re[3]),e.uniform4f(t.back,Be[0],Be[1],Be[2],Be[3]),e.uniform3f(t.light,D*He,O*He,Math.sin(A)),e.uniform3f(t.viewDir,L[2],L[6],L[10]),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform1i(t.shadow,0),mt(t.box,0),h(t.box,t.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,ie?1:2),x(t.box),!ie&&xe&&(p(xe,0,1,0),mt(xe.box,2),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,2))}pt()}else if(G&&c)f(G,c),S(0),e.bindBuffer(e.ARRAY_BUFFER,G.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,N.subarray(0,T*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(yr,3,e.FLOAT,!1,3*zn,0),e.enableVertexAttribArray(yr),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),e.disableVertexAttribArray(yr);else if(K&&c)p(K,_r(c.gloss,0),Math.max(0,_r(c.sharpness,0)),_r(c.rim,0)),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0);else if(ce&&c){let n=le??q??ce;e.useProgram(n.program),e.uniformMatrix4fv(n.view,!1,g),e.uniformMatrix4fv(n.proj,!1,_),e.uniform4f(n.front,Se[0],Se[1],Se[2],Se[3]),e.uniform4f(n.back,we[0],we[1],we[2],we[3]),e.uniform3f(n.light,D*He,O*He,Math.sin(A)),yt(n.eye,a,L),e.uniform4f(n.glass,_r(c.tint,0),_r(c.edge,1),_r(c.mirror,0),_r(c.gloss,0));let r=c.dispersionMode===`shift`;e.uniform4f(n.glassB,_r(c.sharpness,1),_r(c.eta,1),0,r?_r(c.secondShift,0):0),e.uniform4f(n.glassC,_r(c.dispersion,0),_r(c.secondGloss,0),_r(c.secondWidth,0),+!!r);let o=le??q;o&&e.uniform4f(o.thick,y,E,+!!b,+!!le);let s=v;if(le&&te)e.bindVertexArray(te.vao),mt(le.box,0);else if(S(0),e.bindBuffer(e.ARRAY_BUFFER,ce.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,N.subarray(0,T*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(yr,3,e.FLOAT,!1,3*zn,0),e.enableVertexAttribArray(yr),q){ge(t,w,T),P.length<T*6&&(P=new Float32Array(T*6));for(let e=0;e<T;e+=1)for(let t=0;t<2;t+=1){let n=(e*2+t)*3;P[n]=F[e*3],P[n+1]=F[e*3+1],P[n+2]=F[e*3+2]}e.bindBuffer(e.ARRAY_BUFFER,q.slopeBuffer),e.bufferData(e.ARRAY_BUFFER,P.subarray(0,T*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(xr,3,e.FLOAT,!1,3*zn,0),e.enableVertexAttribArray(xr)}e.disable(e.DEPTH_TEST),e.uniform1i(n.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.ONE);let l=()=>{le?e.drawElementsInstanced(e.TRIANGLES,s,e.UNSIGNED_INT,0,4):e.drawElements(e.TRIANGLES,s,e.UNSIGNED_INT,0)};if(l(),fe&&Le){let[t,r,i]=Le.color;e.uniform4f(n.front,t,r,i,1),e.uniform4f(n.back,t,r,i,1),e.uniform4f(n.glass,Le.tint,_r(c.edge,1),_r(c.mirror,0),_r(c.gloss,0))}if(e.uniform1i(n.pass,1),e.blendFuncSeparate(e.ONE,e.ONE,e.ZERO,e.ONE),l(),fe&&X){let t=fe;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform3f(t.light,D*He,O*He,Math.sin(A)),yt(t.eye,a,L),e.uniform4f(t.scatter,Ee,je,i.ambient,i.diffuse),e.uniform4f(t.scatterColor,X[0],X[1],X[2],Y[3]),e.uniform4f(t.scatterB,_r(c.eta,1),_r(c.edge,1),0,0),de&&(e.uniform4f(de.thick,y,E,+!!b,1),mt(de.box,0)),e.uniform1i(t.pass,2),e.enable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,vr),e.colorMask(!1,!1,!1,!0),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),l(),e.disable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,0),e.disable(e.DEPTH_TEST),e.colorMask(!0,!0,!0,!0),e.uniform1i(t.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA),l(),e.useProgram(n.program),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!1),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ZERO,e.ONE),l(),e.useProgram(t.program),e.uniform1i(t.pass,3),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ONE,e.ZERO),l(),Y[3]<1&&(e.disable(e.DEPTH_TEST),e.colorMask(!1,!1,!1,!0),e.uniform1i(t.pass,4),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),l(),e.colorMask(!0,!0,!0,!0)),e.disable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS)}le?pt():(e.disableVertexAttribArray(yr),q&&e.disableVertexAttribArray(xr)),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}else e.uniform1i(Ge().shadow,0),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0)}else u?.afterShadow?.(),e.bindVertexArray(o);e.disable(e.DEPTH_TEST),e.bindVertexArray(null)}}}var Mr=12,Nr=.2;function Pr(e,t,n,r){return Math.min(n,Math.max(t,typeof e==`number`&&Number.isFinite(e)?e:r))}function Fr(e,t){let{k:n}=wn(e),r=Pr(e.plyPitch,1,1/0,6),i=typeof e.width==`number`&&Number.isFinite(e.width)?Math.max(2**-52,e.width):1,a=t??{ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0};return a.ambient=1-n,a.diffuse=n,a.specular=0,a.shininess=Pr(e.shininess,1,256,Mr),a.ply=Pr(e.ply,0,1,0),a.plyPitch=r*i,a.plyContrast=Pr(e.plyContrast,0,1,Nr),a.plySlope=Pr(e.plySlope,-1,1,.35),a}var Ir=`この端末では素材の描き方を作れなかったので、標準で描いている`,Lr=3*Math.PI,Rr=.6,zr=65536;function Br(e,t,n){if(!(Number.isFinite(e)&&e>0)||!(Number.isFinite(t)&&t>0)||!(Number.isFinite(n)&&n>0))return 0;let r=e*t/n;return Number.isFinite(r)&&r>0?r:0}function Vr(e){if(!(Number.isFinite(e)&&e>0))return{count:0,fade:0};let t=Math.ceil(e);return{count:t,fade:e-(t-1)}}function Hr(e,t){let n=0;for(let r=0;r<e.length;r+=1)t[e[r]]>0&&(n+=1);let r=new Int32Array(n*4),i=0,a=0;for(let n=0;n<e.length;n+=1){let o=e[n],s=t[o];s>0&&(r[a*4]=i,r[a*4+1]=o,r[a*4+2]=s,r[a*4+3]=0,i+=s,a+=1)}return{table:r,total:i}}function Ur(e,t){let n=e.count,r=new Int32Array(n),i=new Float32Array(n),a=new Float64Array(n),o=new Float32Array(n*4),{offsetX:s,offsetY:c,amount:l,threadWidth:u}=t;for(let t=0;t<n;t+=1){let n=e.start[t],d=e.start[t+1]-1;o[t*4]=e.center[n*3]-s,o[t*4+1]=e.center[n*3+1]-c,o[t*4+2]=e.center[d*3]-s,o[t*4+3]=e.center[d*3+1]-c;let f=Br(l,Math.hypot(o[t*4+2]-o[t*4],o[t*4+3]-o[t*4+1]),u),p=Vr(f);a[t]=f,r[t]=p.count,i[t]=p.fade}let{table:d,total:f}=Hr(t.order,r);return{count:r,fade:i,expect:a,needles:o,table:d,total:f}}function Wr(e,t){let n=Rr*Math.max(0,e.curl)*3*Math.max(0,e.length)*t;return Number.isFinite(n)?n:0}function Gr(e,t){return 2*Wr(e,t)}function Kr(e,t,n,r){let i=Wr(e,t);if(!(i>0))return 0;let a=Math.min(i*Lr*Lr/(8*r*r),4*i)*n;return Number.isNaN(a)?1/0:a}function qr(e,t,n){let r=Wr(e,t);if(!(r>0))return 1;let i=e.tolerance;if(Kr(e,t,n,1)<=i)return 1;if(!(i>0)||!Number.isFinite(n))return zr;let a=Math.sqrt(r*Lr*Lr*n/(8*i));if(!Number.isFinite(a))return zr;let o=Math.max(2,Math.min(zr,Math.ceil(a)));for(;o>1&&Kr(e,t,n,o-1)<=i;)--o;for(;o<zr&&!(Kr(e,t,n,o)<=i);)o+=1;return o}var Jr=`
const float FUZZ_LENGTH_TAIL = ${3 .toFixed(1)};
const float FUZZ_CURL_OMEGA = ${Lr.toPrecision(9)};
const float FUZZ_CURL_GAIN = ${Rr.toFixed(2)};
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

// P218(issue #424): 帯の箱の断面の根元の、線の中心からの差(model.ts の bandRootOffset と同じ式)。n = 丸の根元の法線(単位)、
// t = 接線、across = 補間した帯の横(接線 × 横 が面の法線の側を向くように揃えた値)、extent = (半幅, 厚み)(有限で正でなければ 0)。
vec3 fuzzBandOffset(vec3 n, vec3 t, vec3 across, vec2 extent) {
  float hw = extent.x > 0.0 && extent.x < 3.0e38 ? extent.x : 0.0;
  float ht = extent.y > 0.0 && extent.y < 3.0e38 ? extent.y : 0.0;
  vec3 p = across - dot(across, t) * t;
  float l = length(p);
  vec3 a = l > 1e-6 && l < 3.0e38 ? p / l : normalize(cross(n, t));
  vec3 b = cross(t, a);
  return hw * dot(n, a) * a + 0.5 * ht * (1.0 + dot(n, b)) * b;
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
`,Yr=Math.PI/180,Xr=16,Zr=8;function Qr(e,t,n){return Math.max(0,e)+2*Math.max(0,t)+2*Math.max(0,n)+Xr}function $r(e,t,n){let r=Math.max(0,e),i=Math.max(0,t),a=Math.max(0,n);if(!(r>0))return 0;let o=i+a+Xr+Zr;return Math.min(60,2*Math.atan(r/(r+i+a+o))/Yr)}function ei(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.count;a+=1){let o=e.start[a],s=e.start[a+1];if(!(s<=o))for(let a of[o,s-1]){let o=e.center[a*3],s=e.center[a*3+1];o<t&&(t=o),o>r&&(r=o),s<n&&(n=s),s>i&&(i=s)}}return{minX:t,minY:n,maxX:r,maxY:i}}function ti(e,t){let{minX:n,minY:r,maxX:i,maxY:a}=e;if(!Number.isFinite(n+r+i+a))return 0;let o=Math.max(Math.abs(n-t.x),Math.abs(i-t.x)),s=Math.max(Math.abs(r-t.y),Math.abs(a-t.y));return Math.hypot(o,s)}function ni(e,t){return ti(ei(e),t)}function ri(e){let{cssW:t,cssH:n,center:r}=e,i=Number.isFinite(e.zoom)&&e.zoom>0?e.zoom:1,a=Fn(e.tilt,e.turn),o=r.x,s=r.y,c=new Float64Array(16);for(let e=0;e<3;e+=1)c[e]=a[e*3],c[4+e]=a[e*3+1],c[8+e]=a[e*3+2],c[12+e]=-(a[e*3]*o+a[e*3+1]*s);c[15]=1;let l=$r(e.rScene,e.zLimit,e.width),u=Number.isFinite(e.fov)?Math.max(0,e.fov):0,d=Math.min(u,l),f=Qr(e.rScene,e.zLimit,e.width),p=new Float64Array(16),m=2*o/t-1,h=1-2*s/n;if(d>0){let r=e.rScene/Math.tan(d*Yr/2),a=Math.max(Zr,r-f),o=r+f,s=(o+a)/(o-a),l=2*o*a/(o-a);return p[0]=2*i*r/t,p[5]=-2*i*r/n,p[8]=-m,p[9]=-h,p[10]=-s,p[11]=-1,p[12]=m*r,p[13]=h*r,p[14]=s*r-l,p[15]=r,{view:c,proj:p,fov:d,eye:r,near:a,far:o,depthExtent:f}}return p[0]=2*i/t,p[5]=-2*i/n,p[10]=-1/f,p[12]=m,p[13]=h,p[15]=1,{view:c,proj:p,fov:0,eye:0,near:-f,far:f,depthExtent:f}}var ii=1e-12;function ai(e,t,n,r,i){let a=Math.abs(e),o=Math.abs(t),s=Math.abs(n),c=0;o<a&&(c=1),s<(c===0?a:o)&&(c=2);let l=c===0?e:c===1?t:n,u=+(c===0)-l*e,d=+(c===1)-l*t,f=+(c===2)-l*n,p=Math.hypot(u,d,f);u/=p,d/=p,f/=p,r[i]=u,r[i+1]=d,r[i+2]=f}var oi=new Float64Array,si=new Uint8Array;function ci(e,t,n,r,i,a,o){if(n<=0)return;let s=Math.max(0,n-1);oi.length<s*3&&(oi=new Float64Array(s*3),si=new Uint8Array(s));let c=oi,l=si,u=-1,d=0;a[o]=0;for(let n=0;n<s;n+=1){let r=(t+n)*3,i=e[r+3]-e[r],s=e[r+4]-e[r+1],f=e[r+5]-e[r+2],p=Math.hypot(i,s,f);d+=p,a[o+n+1]=d,p>ii?(c[n*3]=i/p,c[n*3+1]=s/p,c[n*3+2]=f/p,l[n]=1,u<0&&(u=n)):l[n]=0}let f=u;for(let e=0;e<s;e+=1)l[e]?f=e:f>=0?(c[e*3]=c[f*3],c[e*3+1]=c[f*3+1],c[e*3+2]=c[f*3+2]):(c[e*3]=1,c[e*3+1]=0,c[e*3+2]=0);for(let e=0;e<n;e+=1){let t=(o+e)*3,a,l,u;if(s===0)a=1,l=0,u=0;else if(e===0||e===n-1){let t=(e===0?0:s-1)*3;a=c[t],l=c[t+1],u=c[t+2]}else{let t=(e-1)*3,n=e*3;a=c[t]+c[n],l=c[t+1]+c[n+1],u=c[t+2]+c[n+2];let r=Math.hypot(a,l,u);r>1e-9?(a/=r,l/=r,u/=r):(a=c[n],l=c[n+1],u=c[n+2])}if(r[t]=a,r[t+1]=l,r[t+2]=u,e===0){ai(a,l,u,i,t);continue}let d=t-3,f=i[d]*a+i[d+1]*l+i[d+2]*u,p=i[d]-f*a,m=i[d+1]-f*l,h=i[d+2]-f*u,g=Math.hypot(p,m,h);g>1e-6?(i[t]=p/g,i[t+1]=m/g,i[t+2]=h/g):ai(a,l,u,i,t)}}function li(e){if(!(e<0))return 2;let t=Math.sqrt(Math.max(0,1-e*e))/-e;return Math.min(2,t)}function ui(e,t,n){return!(t>0)||!(e>0)||!(n>0)?0:Math.min(t*e,.5*n)}function di(e,t,n){if(!(n>0)||!(t>0)||!(e<n))return 0;let r=Math.max(0,e)/n;return t*(1-r*r*(3-2*r))**4}var fi=`
// P212: 潜りの区間の長さ min(比·r, L / 2)(比・r・L のどれかが正でなければ 0)。src/render/mesh/frames.ts の tuckSpan と同じ式。
float tuckSpan(float r, float ratio, float total) {
  if (!(ratio > 0.0) || !(r > 0.0) || !(total > 0.0)) return 0.0;
  return min(ratio * r, 0.5 * total);
}

// P212: 潜りの量 r·(1 − s)^p(s = t²(3 − 2t)、t = d / span < 1、p = TUCK_POWER)。src/render/mesh/frames.ts の tuckDrop と同じ式。
float tuckDrop(float d, float r, float len) {
  if (!(len > 0.0) || !(r > 0.0) || !(d < len)) return 0.0;
  float t = max(d, 0.0) / len;
  return r * pow(1.0 - t * t * (3.0 - 2.0 * t), 4.0);
}
`;function pi(e,t,n){if(!(n>0)||!(t>0)||!(e<n)||!Number.isFinite(n))return 0;let r=Math.max(0,e)/n,i=t*4*(1-r*r*(3-2*r))**3*6*r*(1-r)/n;return i/Math.hypot(1,i)}function mi(e,t,n,r,i,a){let o=Math.sqrt(Math.max(0,1-r*r)),s=o*e,c=o*t,l=o*n+i*r,u=Math.hypot(s,c,l);u>1e-12?(s/=u,c/=u,l/=u):(s=e,c=t,l=n),a[0]=s,a[1]=c,a[2]=l}var hi=new Float64Array(3);function gi(e,t,n,r,i){return mi(e,t,n,r,i,hi),hi}function _i(e,t,n,r,i,a,o,s,c,l){let u=e[t]??0;for(let e=0;e<u*3;e+=1)s[e]=n[e],c[e]=r[e],l[e]=i[e];if(!(o>0)||!(a>0))return 0;let d=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(i-t<3)continue;vi.length<i-t&&(vi=new Float64Array(i-t));let u=0;vi[0]=0;for(let e=t+1;e<i;e+=1)u+=Math.hypot(n[e*3]-n[e*3-3],n[e*3+1]-n[e*3-2],n[e*3+2]-n[e*3-1]),vi[e-t]=u;let f=ui(a,o,u);if(f>0)for(let e=t;e<i;e+=1){let r=vi[e-t],o=u-r,p=r<=o?r:o,m=r<=o?1:-1,h=di(p,a,f);if(!(h>0))continue;d+=1,s[e*3+2]=n[e*3+2]-h;let g=e>t?e-1:e,_=e+1<i?e+1:e,v=n[_*3]-n[g*3],y=n[_*3+1]-n[g*3+1],b=n[_*3+2]-n[g*3+2],x=Math.hypot(v,y,b);if(x>0){mi(v/x,y/x,b/x,pi(p,a,f),m,hi),v=hi[0],y=hi[1],b=hi[2];for(let t of[c,l]){let n=t[e*3]*v+t[e*3+1]*y+t[e*3+2]*b,r=t[e*3]-n*v,i=t[e*3+1]-n*y,a=t[e*3+2]-n*b,o=Math.hypot(r,i,a);o>1e-9&&(t[e*3]=r/o,t[e*3+1]=i/o,t[e*3+2]=a/o)}}}}return d}var vi=new Float64Array,yi=new Float64Array,bi=new Float64Array,xi=new Float64Array;function Si(e,t){let n=e.start[e.count],r=t??new Float32Array(12*n);xi.length<n&&(yi=new Float64Array(n*3),bi=new Float64Array(n*3),xi=new Float64Array(n));let i=e.center;for(let t=0;t<e.count;t+=1){let n=e.start[t],a=e.start[t+1],o=a-n;ci(i,n,o,yi,bi,xi,n);for(let e=n;e<a;e+=1){let s=e*12;r[s]=i[e*3],r[s+1]=i[e*3+1],r[s+2]=i[e*3+2],r[s+3]=xi[e],r[s+4]=yi[e*3],r[s+5]=yi[e*3+1],r[s+6]=yi[e*3+2],r[s+7]=t,r[s+8]=bi[e*3],r[s+9]=bi[e*3+1],r[s+10]=bi[e*3+2];let c=0;o>=2&&e===n?c=-(1+li(-yi[e*3+2])):o>=2&&e===a-1&&(c=1+li(yi[e*3+2])),r[s+11]=c}}return r}var Ci={points:0,shadow:1,lines:2,glassWindow:3,glassAbsorb:4,glassReflect:5},wi={draw:[Ci.points,Ci.shadow,Ci.lines,Ci.glassWindow,Ci.glassAbsorb,Ci.glassReflect],hairTable:[6,7],hairPrecompute:[8,9,10,11],edgeStats:[12,13,14,15]};function Ti(e,t){return e[`TEXTURE${t}`]}var Ei=0,Di=1,Oi=2,ki=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function Ai(e,t,n,r){return`#version 300 es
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
  if (uKind == ${Ei}) {
    // markEdges の S・R: 端を沈めた軸の点の画面の位置と、画面の半径(r は沈める前の点の実効の半径)+ 帯の幅。
    vec3 at = fetchPoint(t * 3).xyz;
    float r = effectiveRadius(at);
    vec3 axis = axisAt(t);
    outValue = vec4(screenOf(axis), r * pixelsAt(axis) + uFringe, 0.0);
    return;
  }
  if (uKind == ${Di}) {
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
}`}function ji(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}if(i.length!==2){for(let t of i)e.deleteShader(t);return e.deleteProgram(r),null}return e.linkProgram(r),{program:r,shaders:i}}function Mi(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;for(let t of r)e.deleteShader(t);return i?n:(e.deleteProgram(n),null)}function Ni(e,t,n,r,i={}){let a=Math.log2(t),o=e.getExtension(`EXT_color_buffer_float`)!==null&&Number.isInteger(a),s=e.getExtension(`KHR_parallel_shader_compile`)!==null||Dt(e),c=o?ji(e,ki,Ai(r,t-1,a,n)):null,l=null,u=c===null,d=()=>{if(u||!c)return;let r=Mi(e,c);c=null,u=!0,l=r?Fi(e,r,t,n,i):null};return{ready:()=>u?!0:c&&s&&!Pt(e,c.program)?!1:(d(),!0),pass:()=>(d(),l)}}function Pi(e,t,n,r){return Ni(e,t,n,r).pass()}function Fi(e,t,n,r,i){let a=i.checkFramebuffer!==!1,o=e.createFramebuffer(),s=e.createVertexArray(),c=e.createTexture(),l=e.createTexture(),u=e.createTexture();if(!o||!s||!c||!l||!u)return e.deleteProgram(t),null;let[d,f,p]=wi.hairPrecompute,m=[d,f,p].map(t=>Ti(e,t)),h=n=>e.getUniformLocation(t,n),g={points:h(`uPoints`),lines:h(`uLines`),screen:h(`uScreen`),viewProj:h(`uViewProj`),pixelScale:h(`uPixelScale`),radius:h(`uRadius`),widen:h(`uWiden`),minRadius:h(`uMinRadius`),tuck:h(`uTuck`),fringe:h(`uFringe`),viewport:h(`uViewport`),kind:h(`uKind`),count:h(`uCount`)};for(let t of[c,l,u])e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);e.bindTexture(e.TEXTURE_2D,null);let _=0,v=0,y=0,b=new WeakSet,x=c,S=l,C=()=>{let t=Math.max(1,Math.ceil(_/n));t>y&&(y=t,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,t,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),b.delete(u))};return{setBase:(t,r,i,a,o,s)=>{_=o,v=s,x=c,S=l,e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,t),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,a,0,e.RGBA,e.FLOAT,i);let d=Math.max(1,Math.ceil(_/n));d>y&&(y=d,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,d,0,e.RGBA,e.FLOAT,null),b.delete(u)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)},setBaseTextures:(e,t,n,r)=>{_=n,v=r,x=e,S=t,C()},run:(i,c)=>{e.useProgram(t),e.uniform1i(g.points,d),e.uniform1i(g.lines,f),e.uniform1i(g.screen,p),e.uniformMatrix4fv(g.viewProj,!1,i.viewProj),e.uniform1f(g.pixelScale,i.pixelScale),e.uniform1f(g.radius,i.radius),e.uniform1f(g.widen,i.widen),e.uniform1f(g.minRadius,i.minRadius),e.uniform1f(g.tuck,i.tuck),e.uniform1f(g.fringe,i.fringe),e.uniform2f(g.viewport,i.viewportW,i.viewportH),e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(m[1]),e.bindTexture(e.TEXTURE_2D,S),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(s),e.bindFramebuffer(e.FRAMEBUFFER,o),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let l=[[Ei,u,y,_,void 0],[Di,c.points,c.pointRows,_*3,c.pointLayer],[Oi,c.lines,c.lineRows,v*r,c.lineLayer]];for(let[t,r,i,o,s]of l){if(s===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,r,0,s),a&&!b.has(r)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`edgePass: framebuffer が COMPLETE でない`);b.add(r)}e.viewport(0,0,n,i),e.uniform1i(g.kind,t),e.uniform1i(g.count,o),e.drawArrays(e.TRIANGLES,0,3),s!==void 0&&e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),t===Ei&&(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,u),e.activeTexture(e.TEXTURE0))}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t of m)e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}}}var Ii=.71,Li=new Float64Array,Ri=new Float64Array,zi=new Float64Array;function Bi(e,t,n,r,i,a){if(r<=0)return;let o=n[r];zi.length<o&&(Li=new Float64Array(o),Ri=new Float64Array(o),zi=new Float64Array(o));let s=Ii+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],d=l-i,f=u-c,p=t[n],m=t[r];Li[n]=.5*(i+l),Ri[n]=.5*(c+u),zi[n]=.5*Math.sqrt(d*d+f*f)+(p>m?p:m)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=Li[e],n=Ri[e],r=zi[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=Li[s]-t,c=Ri[s]-n,l=r+zi[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function Vi(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}function Hi(e){let t=e.material?.name;return t===`silk`||t===`rubber`||t===`glass`?t:`standard`}var Ui=`vec3 hairNormal(vec3 T, vec3 L, vec3 V) {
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

// 毛の先の陰り: 糸の標準の式 ambient + diffuse·max(0, N·L) を毛の法線で(4 素材で同じ。法線が決まらないときは ambient)。
float hairShade(vec3 T, vec3 L, vec3 V, vec2 shading) {
  vec3 N = hairNormal(T, L, V);
  return shading.x + shading.y * max(0.0, dot(N, L));
}
`,Wi=`${Ui}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  return vec4(0.0, 0.0, 0.0, 1.0);
}
`,Gi={standard:Wi,silk:`uniform vec4 uHairSilk;
uniform float uHairSilkStreak;
${Ui}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec3 N = hairNormal(T, L, V);
  if (dot(N, N) < 0.5) return vec4(0.0, 0.0, 0.0, 1.0);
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
`,rubber:`uniform vec3 uHairRubber;
${Ui}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec3 N = hairNormal(T, L, V);
  if (dot(N, N) < 0.5) return vec4(0.0, 0.0, 0.0, 1.0);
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
`,glass:`uniform vec4 uHairGlass;
uniform vec4 uHairGlassB;
uniform vec4 uHairGlassC;
${Ui}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec3 N = hairNormal(T, L, V);
  if (dot(N, N) < 0.5) return vec4(0.0, 0.0, 0.0, 1.0);
  float eta = max(uHairGlassB.y, 1e-3);
  float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uHairGlass.y, 1e-3)), 0.0, 1.0);
  vec3 halfway = L + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-9 ? halfway / halfwayLength : V;
  float lit = dot(N, L);
  float highlight = uHairGlass.w * pow(max(dot(N, halfway), 0.0), max(uHairGlassB.x, 1e-3)) * smoothstep(-0.05, 0.05, lit);
  vec3 tinted = pow(max(color, vec3(1e-3)), vec3(2.0 * uHairGlass.x));
  vec3 second = vec3(0.0);
  if (uHairGlassC.y != 0.0 && uHairGlassC.w > 0.5) {
    vec3 sideRaw = cross(T, N);
    float sideLength = length(sideRaw);
    if (sideLength > 1e-6) {
      vec3 sideN = sideRaw / sideLength;
      vec3 offs = vec3(uHairGlassB.w) + uHairGlassC.x * vec3(-1.0, 0.0, 1.0);
      vec3 cosH = dot(N, halfway) * cos(offs) + dot(sideN, halfway) * sin(offs);
      vec3 ang = acos(clamp(cosH, -1.0, 1.0));
      float width2 = max(uHairGlassC.z * uHairGlassC.z, 1e-8);
      vec3 lobe = exp(-ang * ang / width2);
      second = uHairGlassC.y * lobe * smoothstep(-0.05, 0.05, lit) * (1.0 - fresnel) * tinted;
    }
  } else if (uHairGlassC.y != 0.0) {
    vec3 vAcross = V - dot(V, T) * T;
    vec3 lAcross = L - dot(L, T) * T;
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
      float phiL = atan(dot(lp, sideP), dot(lp, vp));
      vec3 etaC = max(vec3(eta) + uHairGlassC.x * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
      vec3 gammaT = asin(clamp(vec3(h) / etaC, -1.0, 1.0));
      vec3 diff = vec3(phiL) - (vec3(2.0 * gammaI) - 4.0 * gammaT);
      diff = diff - 6.28318530718 * floor((diff + 3.14159265359) / 6.28318530718);
      float width2 = max(uHairGlassC.z * uHairGlassC.z, 1e-8);
      vec3 lobe = exp(-diff * diff / width2);
      float thetaV = asin(clamp(dot(V, T), -1.0, 1.0));
      float thetaL = asin(clamp(dot(L, T), -1.0, 1.0));
      float spread = 2.0 * uHairGlassC.z + 0.3;
      float spread2 = max(spread * spread, 1e-8);
      float sumTheta = thetaV + thetaL;
      float along = exp(-sumTheta * sumTheta / spread2);
      second = uHairGlassC.y * lobe * along * (1.0 - fresnel) * tinted;
    }
  }
  return vec4(vec3(highlight + fresnel * uHairGlass.z) + second, 1.0);
}
`};function Ki(e){return Gi[e]??Wi}var qi=1e6,Ji=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Yi(e){let t=e.material,n=Hi(e);if(!t||n===`standard`)return{};if(n===`silk`)return{uHairSilk:[Ji(t.gloss,0),Math.max(0,Ji(t.sharpness,0)),Ji(t.shift,0),Math.min(1,Math.max(0,Ji(t.dim,0)))],uHairSilkStreak:[Math.max(0,Ji(t.streak,qi))]};if(n===`rubber`)return{uHairRubber:[Ji(t.gloss,0),Math.max(0,Ji(t.sharpness,0)),Ji(t.rim,0)]};let r=t.dispersionMode===`shift`;return{uHairGlass:[Ji(t.tint,0),Ji(t.edge,1),Ji(t.mirror,0),Ji(t.gloss,0)],uHairGlassB:[Ji(t.sharpness,1),Ji(t.eta,1),0,r?Ji(t.secondShift,0):0],uHairGlassC:[Ji(t.dispersion,0),Ji(t.secondGloss,0),Ji(t.secondWidth,0),+!!r]}}var Xi={standard:[],silk:[`uHairSilk`,`uHairSilkStreak`],rubber:[`uHairRubber`],glass:[`uHairGlass`,`uHairGlassB`,`uHairGlassC`]};function Zi(e){let t=new Float64Array(e.count*6).fill(NaN);for(let n=0;n<e.count;n+=1){let r=e.start[n],i=e.start[n+1];if(!(i>r))continue;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=!0;for(let t=r;t<i;t+=1){let n=e.center[t*3],r=e.center[t*3+1],i=e.center[t*3+2];if(!(Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i))){d=!1;break}n<a&&(a=n),r<o&&(o=r),i<s&&(s=i),n>c&&(c=n),r>l&&(l=r),i>u&&(u=i)}d&&t.set([a,o,s,c,l,u],n*6)}return t}function Qi(e){let{items:t,slots:n}=e,r=e.boxes&&e.boxes.length===t.count*6?e.boxes:Zi(t),i=e.viewProj,a=Number.isFinite(e.pad)&&e.pad>0?e.pad:0,o=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[0]),s=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[1]),c=e.sections??null,l=new Uint8Array(t.count),u=!1;for(let e=0;e<t.count;e+=1){if(!c&&!(n[e]>0))continue;let t=e*6;if(!Number.isFinite(r[t]))continue;let d=0,f=0,p=0,m=0,h=0,g=!0;for(let e=0;e<8;e+=1){let n=e&1?r[t+3]+a:r[t]-a,c=e&2?r[t+4]+a:r[t+1]-a,l=e&4?r[t+5]+a:r[t+2]-a,u=i[0]*n+i[4]*c+i[8]*l+i[12],_=i[1]*n+i[5]*c+i[9]*l+i[13],v=i[3]*n+i[7]*c+i[11]*l+i[15];if(!(Number.isFinite(u)&&Number.isFinite(_)&&Number.isFinite(v))){g=!1;break}u<-o*v&&(d+=1),u>o*v&&(f+=1),_<-s*v&&(p+=1),_>s*v&&(m+=1),v>0||(h+=1)}!g||d<8&&f<8&&p<8&&m<8&&h<8||(l[e]=1,u=!0)}if(!u)return null;if(c){let e=c.starts;for(let n=0;n+1<e.length;n+=1){let r=Math.max(0,Math.floor(e[n])),i=Math.min(c.order.length,Math.floor(e[n+1])),a=!1;for(let e=r;e<i&&!a;e+=1){let n=c.order[e];n>=0&&n<t.count&&l[n]===0&&(a=!0)}if(a)for(let e=r;e<i;e+=1){let n=c.order[e];n>=0&&n<t.count&&(l[n]=0)}}}let d=null;for(let e=0;e<t.count;e+=1)l[e]!==0&&n[e]>0&&(d??=Int32Array.from(n),d[e]=0);return d}function $i(e){let t,n,r,i=()=>{let e=globalThis.requestAnimationFrame;return typeof e==`function`?e:void 0},a=()=>e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return{made:o=>{let s=i();if(Tt(e)||!s||!Ct(e)||Dt(e))return r=void 0,n=a(),n;if(t!==void 0)return r=void 0,n=t,n;let c={framebuffer:o,armed:!1};r=c,n=void 0,s.call(globalThis,()=>{c.armed=!0})},status:()=>n,pending:()=>r!==void 0,settle:()=>{let i=r;return i?i.armed?(r=void 0,e.bindFramebuffer(e.FRAMEBUFFER,i.framebuffer),t=a(),e.bindFramebuffer(e.FRAMEBUFFER,null),n=t,!0):!1:!0},reset:()=>{t=void 0,n=void 0,r=void 0}}}var ea=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,ta=(e,t)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
ivec2 texAt(int i) {
  return ivec2(i & ${e}, i >> ${t});
}
`,na=e=>`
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
`,ra=(e,t)=>`${ta(e,t)}${na(t)}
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
}`,ia=(e,t)=>`${ta(e,t)}${na(t)}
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
}`,aa=(e,t,n)=>`${ta(e,t)}${na(t)}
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
}`;function oa(e,t,n,r,i){let a=t=>{let n=new Map;return{program:t,loc:r=>(n.has(r)||n.set(r,e.getUniformLocation(t,r)),n.get(r)??null)}},o=t=>{let n=Ft(e,ea,t,t=>e.linkProgram(t));if(!n)return null;let r=!0;for(let t of n.shaders)e.getShaderParameter(t,e.COMPILE_STATUS)||(r=!1);r&&!e.getProgramParameter(n.program,e.LINK_STATUS)&&(r=!1),r||console.error(`hairOrderGpu: shader の compile に失敗`,e.getShaderInfoLog(n.shaders[1])??e.getProgramInfoLog(n.program));for(let t of n.shaders)e.deleteShader(t);return r?a(n.program):(e.deleteProgram(n.program),null)},s=t=>Rt(e,{start:()=>Ft(e,ea,t,t=>e.linkProgram(t)),adopt:a,sync:()=>o(t),failed:e=>console.error(`hairOrderGpu: shader の compile に失敗`,e)}),c={init:s(ra(n,r)),scan:s(ia(n,r)),table:s(aa(n,r,i))},l=[c.init,c.scan,c.table],u=()=>{let e=l.map(e=>e.poll());if(e.some(e=>e===null))return!1;if(!e.some(e=>e===void 0))return!0},d=null,f=[null,null],p=0,m=()=>wi.hairPrecompute.map(t=>Ti(e,t)),h=n=>{let r=e.createTexture();return r?(e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,t,n,0,e.RGBA_INTEGER,e.INT,null),r):null},g=(n,r)=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.viewport(0,0,t,r),e.drawArrays(e.TRIANGLES,0,3)},_=()=>{for(let t of m().slice(0,2))e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)};return{ready:u,pending:()=>l.some(e=>e.pending()),settle:()=>l.map(e=>e.settle()).every(Boolean),build:(n,r,a,o,s,l,v,y)=>{if(u()!==!0||s<=0||r<=0)return!1;let b=c.init.peek(),x=c.scan.peek(),S=c.table.peek(),[C,w]=m(),T=n.blockRows*r;if(!f[0]||!f[1]||T>p){for(let t of f)t&&e.deleteTexture(t);if(e.activeTexture(C),f=[h(T),h(T)],p=T,e.bindTexture(e.TEXTURE_2D,null),!f[0]||!f[1])return!1}if(d??=e.createFramebuffer(),!d)return!1;e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);try{e.useProgram(b.program),e.uniform1i(b.loc(`uBlockRows`),n.blockRows),e.uniform1i(b.loc(`uCount`),s),e.uniform1i(b.loc(`uLineTexels`),o),e.uniform1i(b.loc(`uOrders`),wi.hairPrecompute[0]),e.uniform1i(b.loc(`uLines`),wi.hairPrecompute[1]),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,n.texture),e.activeTexture(w),e.bindTexture(e.TEXTURE_2D,a),g(f[0],T),_();let c=0;e.useProgram(x.program),e.uniform1i(x.loc(`uBlockRows`),n.blockRows),e.uniform1i(x.loc(`uCount`),s),e.uniform1i(x.loc(`uIn`),wi.hairPrecompute[0]);for(let t=1;t<s;t*=2)e.uniform1i(x.loc(`uStep`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(f[1-c],T),e.bindTexture(e.TEXTURE_2D,null),c=1-c;let u=l+Math.ceil(v/(1<<i)),d=Math.max(1,Math.ceil(Math.max(1,u)/t));e.useProgram(S.program),e.uniform1i(S.loc(`uBlockRows`),n.blockRows),e.uniform1i(S.loc(`uCount`),s),e.uniform1i(S.loc(`uEntries`),l),e.uniform1i(S.loc(`uTotal`),v),e.uniform1i(S.loc(`uScan`),wi.hairPrecompute[0]);for(let t=0;t<r;t+=1){let n=y[t];if((!n.tex||d>n.rows)&&(n.tex&&e.deleteTexture(n.tex),e.activeTexture(w),n.tex=h(d),n.rows=d,e.bindTexture(e.TEXTURE_2D,null),!n.tex))return!1;e.uniform1i(S.loc(`uLevel`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(n.tex,n.rows)}return _(),!0}finally{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),_()}}}}function sa(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],h=e[13],g=e[14],_=e[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;if(!Number.isFinite(A)||A===0){t.fill(0),t[0]=t[5]=t[10]=t[15]=1;return}let j=1/A;t[0]=(s*k-c*O+l*D)*j,t[1]=(i*O-r*k-a*D)*j,t[2]=(h*C-g*S+_*x)*j,t[3]=(f*S-d*C-p*x)*j,t[4]=(c*E-o*k-l*T)*j,t[5]=(n*k-i*E+a*T)*j,t[6]=(g*b-m*C-_*y)*j,t[7]=(u*C-f*b+p*y)*j,t[8]=(o*O-s*E+l*w)*j,t[9]=(r*E-n*O-a*w)*j,t[10]=(m*S-h*b+_*v)*j,t[11]=(d*b-u*S-p*v)*j,t[12]=(s*T-o*D-c*w)*j,t[13]=(n*D-r*T+i*w)*j,t[14]=(h*y-m*x-g*v)*j,t[15]=(u*x-d*y+f*v)*j}var ca=Math.SQRT1_2,la=`この端末では毛羽の描き方を作れなかったので、毛羽を描いていない`;function ua(e,t){return`${e===`rgba16f`?`毛の影の層は 16F`:`毛の影の層は RGBA8 の退き`}、${t===`precompute`?`毛の本体は前計算の路`:`毛の本体は vertex の路`}で描いている`}var da=wi.hairTable[0],fa=wi.hairTable[1],pa=1024,{mask:ma,shift:ha}=Ln(pa),ga=2,_a=5,va=32,ya=.4,ba=4,xa=(e,t)=>`
uniform sampler2D uPoints;
uniform isampler2D uHairTable;
uniform sampler2D uHairLines;
uniform int uEntries;
// (長さ × 太さの比, 縮れ, 寝かせ)。
uniform vec3 uShape;
uniform float uThreadWidth;
uniform float uRadius;
// P237(issue #460): 素材の流れ(0 = 流れも窓もない。今の版と同じ値)と穴の近さ ℓ_win(px。0 以下は窓なし)。
uniform int uFlowOn;
uniform float uHoleWindow;
// P237: 素材の流れの表(unit HAIR_TARGET_UNIT 〜 +2。前計算の fill の時は target を束ねていない unit)。
// uFlowIn: 運針の位置 x の 2 texel = (L0, 0, 線, P の上位)・(P の下位, 区画の始まり, 区画の終わり, 0)(P = 区画の内で x より前の L0 の和)。
// uFlowLine: 線 i = (運針の位置(区画に属さなければ −1), 区画の内の L0 > 0 の最初の位置, 最後の位置 + 1, L0)。
// uFlowMat: 位置 x = (m − L0, m, 穴の変位 d の上位, d の下位)(線の素材の pass の出力。d = 上位 + 下位)。
uniform sampler2D uFlowIn;
uniform sampler2D uFlowLine;
uniform sampler2D uFlowMat;
// P239(issue #462、計画 c28 の §2 B7・§3 P8): 毛の根元の潜りの下ろし。uTuck = 潜りの比(0 = 切。管の uTuck と同じ値)、
// uTuckClipW = 写しの行列の 4 行目(clip の w)、uTuckRadius = (写しの倍率の分子 pixelScale, 上乗せ widen, 下限 minRadius)(管の実効の半径と同じ式)。
uniform float uTuck;
uniform vec4 uTuckClipW;
uniform vec3 uTuckRadius;
// P218(issue #424、計画 c26 の P5): 帯の箱の断面の根元 = (帯なら 1, 半幅, 厚み)。帯の frame の点の texture は、点の 3 つ目の texel の
// xyz に帯の横の向き(接線 × 横 が面の法線の側を向くように揃えた値)を持つ(丸の frame の点の texture の 3 つ目の texel は読まない)。
// x = 0 は丸(今の版と同じ値)。
uniform vec3 uBandRoot;
// P218: hairValues が最後に置いた毛の線(items の番号)。帯の frame の毛の深さ(真上は線の番号の slot)に使う。
int hairValuesLine = 0;

vec4 hairPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${e}, texel >> ${t}), 0);
}

${fi}

// P239: 点 p(点の texture の番号)の潜りの下ろし。管の VS の tuckDropAt と同じ式: r = 点の実効の半径(下ろす前の点で)、
// d = 近い方の端からの弧長、区間 = tuckSpan(r, uTuck, 全長)。切では 0(点が 3 つ未満の線は呼ぶ側が呼ばない)。
float hairTuckDropAt(int p, float total) {
  if (!(uTuck > 0.0)) return 0.0;
  vec4 at = hairPoint(3 * p);
  float w = dot(uTuckClipW, vec4(at.xyz, 1.0));
  float px = uTuckRadius.x / max(w, 1e-6);
  float r = px > 0.0 ? max(uRadius * px + uTuckRadius.y, uTuckRadius.z) / px : uRadius;
  float back = total - at.w;
  return tuckDrop(at.w <= back ? at.w : back, r, tuckSpan(r, uTuck, total));
}

ivec4 hairEntry(int e) {
  return texelFetch(uHairTable, ivec2(e & ${ma}, e >> ${ha}), 0);
}

vec4 hairLine(int texel) {
  return texelFetch(uHairLines, ivec2(texel & ${ma}, texel >> ${ha}), 0);
}

${Sa}

vec4 flowLineOf(int line) {
  return texelFetch(uFlowLine, ivec2(line & ${ma}, line >> ${ha}), 0);
}

vec4 flowMatAt(int x) {
  return texelFetch(uFlowMat, ivec2(x & ${ma}, x >> ${ha}), 0);
}

// P237(計画 c28 の §2 B5・B8、src/render/fuzz/flow.ts の hairPlace の写し): 静止の基準の縫い目 base・素材の割合 tr の毛の、
// 今の縫い目 line・素材の割合 t・穴の近さ w。差の形で書き、大きな座標を持たない(P の差は上位・下位の 2 つの float の差の和)。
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
  // 探す範囲は、毛 ${va} 本ごとの区画の索引(表の entry の後ろ、1 区画 1 texel = (区画の頭の毛の entry, 尾の毛の entry))で狭める。
  ivec4 bucket = hairEntry(uEntries + (hair >> ${_a}));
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
  vec4 needles = hairLine(${ga} * base);
  vec4 info = hairLine(${ga} * base + 1);
  float c = info.x;
  // P237: 毛の素性(種・長さ・向きの乱数・端数の薄め)は静止の基準 (base, k) のまま。根元・接線・弧の法線は今の縫い目 line の素材の割合 t の点。
  int line;
  float t;
  float w;
  hairPlace(base, fuzzHairT(needles, c, k), line, t, w);
  vec4 now = line == base ? info : hairLine(${ga} * line + 1);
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
  // P239(§2 B7): 根元の中心を、管の中心と同じ潜りの下ろしで沈める(管の中心は点ごとに下ろした中心の折れ線なので、
  // 挟む 2 点の下ろしを同じ f で混ぜる)。切・区間の外・点が 3 つ未満の線では何も変えない(今の版と bit で同じ)。
  if (uTuck > 0.0 && n >= 2) {
    float total = hairPoint(3 * (first + n)).w;
    float drop = mix(hairTuckDropAt(first + i, total), hairTuckDropAt(first + j, total), f);
    if (drop > 0.0) center.z -= drop;
  }
  tangent = n > 0 ? fuzzLineTangent(t0, t1, c0, c1, f) : fuzzSafeDir(t0, vec3(1.0, 0.0, 0.0));
  vec3 archN = n > 0
    ? fuzzArchNormal(hairPoint(3 * first).xyz, hairPoint(3 * (first + n / 2)).xyz, hairPoint(3 * (first + n)).xyz, uRadius)
    : vec3(0.0, -1.0, 0.0);
  if (uBandRoot.x > 0.5) {
    // P218: 帯の断面の根元(model.ts の hairSampleBand)。種・長さ・向き・縮れは丸と同じ値で、根元だけを断面の内へ移す。
    // 半径 1 で呼んで丸の根元の法線そのもの(rootN)を取り、帯の横を同じ区間・割合で補間して fuzzBandOffset で潰す。
    fuzzHairFrame(needles, c, k, center, tangent, archN, 1.0, uShape, uThreadWidth, root, lenDir, curlU, curlV, rootN);
    vec3 across = mix(hairPoint(3 * (first + i) + 2).xyz, hairPoint(3 * (first + j) + 2).xyz, f);
    root = center + fuzzBandOffset(rootN, tangent, across, uBandRoot.yz);
  } else {
    fuzzHairFrame(needles, c, k, center, tangent, archN, uRadius, uShape, uThreadWidth, root, lenDir, curlU, curlV, rootN);
  }
  // P237(§2 B8): 穴の近さを長さと縮れの半径に掛ける(窓なしは w = 1 で値が変わらない)。
  lenDir *= w;
  curlU *= w;
  curlV *= w;
  fade = k == entry.z - 1 ? info.y : 1.0;
  hairValuesLine = line;
}
`,Sa=`
vec4 flowIn(int texel) {
  return texelFetch(uFlowIn, ivec2(texel & ${ma}, texel >> ${ha}), 0);
}`,Ca=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,wa=`
uniform float uOne;
void flowAdd(inout vec2 acc, float v) {
  float y = v - acc.y;
  float t = acc.x + y;
  acc.y = (t * uOne - acc.x) - y;
  acc.x = t;
}
float flowSum(vec2 acc) {
  return acc.x - acc.y;
}`,Ta=`${Ca}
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
${Sa}
${wa}

// 位置の texel v(v.z = 線)の線の e。
float flowEOf(vec4 v) {
  if (uEUniform == 1) return uE;
  int line = int(v.z + 0.5);
  return texelFetch(uFlowE, ivec2(line & ${ma}, line >> ${ha}), 0).r;
}

// 線の歪み s(main の lineStretchOf と同じ式。割合 s = e、絶対値 s = e·U/L0、有限の正でなければ 0)。
float flowStrain(vec4 v) {
  float e = flowEOf(v);
  if (uRatio == 1 || e == 0.0) return e;
  float s = v.x > 0.0 ? e * uUnit / v.x : 0.0;
  return s > 0.0 && s < 3.0e38 ? s : 0.0;
}

void main() {
  int x = (int(gl_FragCoord.y) << ${ha}) + int(gl_FragCoord.x);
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
}`,Ea=`${Ca}
uniform sampler2D uFlowIn;
uniform sampler2D uFlowGain;
uniform int uCount;
uniform int uFlowMode;
out vec4 outColor;
${Sa}
${wa}

vec4 flowGainAt(int x) {
  return texelFetch(uFlowGain, ivec2(x & ${ma}, x >> ${ha}), 0);
}

void main() {
  int x = (int(gl_FragCoord.y) << ${ha}) + int(gl_FragCoord.x);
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
}`,Da=`
uniform int uNodes;
uniform mat4 uViewProj;
// P223: uViewProj の逆(frame に 1 度、CPU で求める)。
uniform mat4 uViewProjInv;
uniform vec2 uViewport;
// 毛の太さ(世界の太さ × 写しの倍率の分子。device px·clip.w。clip.w で割ると点の device px)と不透明。
uniform vec2 uHairWidth;
// P218(issue #424、計画 c26 の P5 のリスク): 帯の frame の毛の窓の深さ。帯の面と同じ写し(src/render/bandGl.ts の箱の VS)で置く。
// uBandDepth = (0 = 丸(clip の深さのまま)・1 = 真上(線の番号の slot と高さ)・2 = 傾き(深さの範囲を写す), zMax, 深さの最大, 深さの最小)、
// uBandSlot = 1 / (線の数 + 1)、uBandEye = 目の空間の z の行(view の 3 行目)。
uniform vec4 uBandDepth;
uniform float uBandSlot;
uniform vec4 uBandEye;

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

// P218: 帯の frame の毛の点 pos の窓の深さ(帯の箱の VS と同じ式)。真上は線 line の slot の内(高さは [0, zMax] に clamp。
// slot の外へ出ない = 奥の線の毛が手前の帯を突き抜けない)、傾きは帯の深さの範囲の写し([0, 1] に clamp)。
float hairBandDepth(vec3 pos, int line) {
  if (uBandDepth.x < 1.5) {
    float u = uBandDepth.y > 0.0 ? clamp(pos.z / uBandDepth.y, 0.0, 1.0) : 0.0;
    return 1.0 - float(line + 1) * uBandSlot + uBandSlot * (0.5 - 0.45 * u);
  }
  float span = uBandDepth.z - uBandDepth.w;
  float scale = span > 1e-9 && span <= 3.4e38 ? 0.98 / span : 0.0;
  float mapped = scale == 0.0 ? 0.5 : 0.01 + (uBandDepth.z - (dot(uBandEye.xyz, pos) + uBandEye.w)) * scale;
  return abs(mapped) <= 3.4e38 ? clamp(mapped, 0.0, 1.0) : 0.5;
}

// 毛 hair の節 node・側 side の頂点。along の退きは fallback(長さ 0 の毛だけ。そうした毛は画面に面積を持たない)。
// line = 毛の線(帯の frame の深さだけが読む)。
void hairEmit(int hair, int node, int side, vec3 root, vec3 lenDir, vec3 curlU, vec3 curlV, vec3 rootN, vec3 fallback, float fade, int line) {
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
  float widthPx = uHairWidth.x / max(clip.w, 1e-6) * mix(1.0, ${ya.toFixed(2)}, q);
  float drawn = max(widthPx, 1.0);
  clip.xy += vec2(-dir.y, dir.x) * float(side) * drawn / uViewport * clip.w;
  gl_Position = clip;
  if (uBandDepth.x > 0.5) gl_Position.z = (hairBandDepth(pos, line) * 2.0 - 1.0) * clip.w;
  vec4 edge = uViewProjInv * clip;
  vHeight = edge.z / edge.w;
  vAlpha = uHairWidth.y * min(widthPx, 1.0) * fade;
  vHairFlat = hair;
  vHairSmooth = float(hair);
}
`,Oa=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
`,ka=(e,t)=>`${Oa}
${Jr}
${xa(e,t)}
${Da}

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
  hairEmit(hv.x, hv.y, hv.z, root, lenDir, curlU, curlV, rootN, tangent, fade, hairValuesLine);
}`,Aa=`${Oa}
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

${Jr}
${Da}

void main() {
  ivec3 hv = hairInstanceVertex();
  ivec2 at = ivec2(hv.x & ${ma}, hv.x >> ${ha});
  vec4 a = texelFetch(uHairA, at, 0);
  vec4 b = texelFetch(uHairB, at, 0);
  vec4 c = texelFetch(uHairC, at, 0);
  vec4 d = texelFetch(uHairD, at, 0);
  vec3 rootN = vec3(b.w, c.w, d.w);
  // P218: 帯の frame は A.w = 2·線 + 端数の薄め(前計算の FS が詰める。薄めは (0, 1])。丸の frame は薄めのまま。
  int line = uBandDepth.x > 0.5 ? int(floor((a.w + 0.5) * 0.5)) : 0;
  float fade = uBandDepth.x > 0.5 ? a.w - 2.0 * float(line) : a.w;
  // 線の接線は持たない。along の退き(長さ 0 の毛だけ)は長さ·dir の向き → 根元の法線。
  hairEmit(hv.x, hv.y, hv.z, a.xyz, b.xyz, c.xyz, d.xyz, rootN, fuzzSafeDir(b.xyz, rootN), fade, line);
}`,ja=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Ma=(e,t)=>`${Oa}
uniform int uTotal;

layout(location = 0) out vec4 outA;
layout(location = 1) out vec4 outB;
layout(location = 2) out vec4 outC;
layout(location = 3) out vec4 outD;

${Jr}
${xa(e,t)}

void main() {
  int hair = (int(gl_FragCoord.y) << ${ha}) + int(gl_FragCoord.x);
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
  // P218: 帯の frame は毛の線も A.w に詰める(2·線 + 薄め。毛の VS が帯の深さの slot に使う)。
  outA = vec4(root, uBandRoot.x > 0.5 ? 2.0 * float(hairValuesLine) + fade : fade);
  outB = vec4(lenDir, rootN.x);
  outC = vec4(curlU, rootN.y);
  outD = vec4(curlV, rootN.z);
}`,Na=`
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

void hairPreValues(int hair, out vec3 root, out vec3 lenDir, out vec3 curlU, out vec3 curlV, out vec3 rootN, out vec3 tangent, out float fade) {
  ivec2 at = ivec2(hair & ${ma}, hair >> ${ha});
  vec4 a = texelFetch(uHairA, at, 0);
  vec4 b = texelFetch(uHairB, at, 0);
  vec4 c = texelFetch(uHairC, at, 0);
  vec4 d = texelFetch(uHairD, at, 0);
  root = a.xyz;
  // P329: 帯の frame の前計算は A.w = 2·線 + 端数の薄め(薄めは [0, 1])。丸の frame は薄めのまま(線 0 と読める)なので、
  // どちらも同じ式で薄めだけを取り出す。
  fade = a.w - 2.0 * floor((a.w + 0.5) * 0.5);
  lenDir = b.xyz;
  curlU = c.xyz;
  curlV = d.xyz;
  rootN = vec3(b.w, c.w, d.w);
  tangent = fuzzSafeDir(b.xyz, rootN);
}
`,Pa=(e,t,n=!1)=>`${Oa}
${Jr}
${n?Na:xa(e,t)}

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
  ${n?`hairPreValues`:`hairValues`}(hair, root, lenDir, curlU, curlV, rootN, tangent, fade);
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
  float r = uHairRadius.x * mix(1.0, ${ya.toFixed(2)}, q);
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
}`,Fa=`#version 300 es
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

${Gt}

void main() {
  float across = pixelBelow(vHalf - vAcross, vBox.x, vBox.y) - pixelBelow(-vHalf - vAcross, vBox.x, vBox.y);
  float along = pixelBelow(vLength - vAlong, vBox.x, vBox.y) - pixelBelow(-vAlong, vBox.x, vBox.y);
  float c = vShadowZ >= 0.0 ? max(across, 0.0) * max(along, 0.0) * vWeight : 0.0;
  float tau = c > 0.0 ? -log(1.0 - min(c, ${.999999.toFixed(7)})) * vRatio : 0.0;
  float u = uBand.y > 0.0 && vShadowZ > uBand.x ? clamp(log(vShadowZ / uBand.x) / uBand.y, 0.0, 3.0) : 0.0;
  outColor = max(vec4(0.0), 1.0 - abs(vec4(0.0, 1.0, 2.0, 3.0) - u)) * (tau * uTauInv);
}`,Ia=e=>`#version 300 es
precision highp float;
precision highp int;

uniform vec3 uLight;
uniform vec3 uColor;
// (ambient, diffuse)。
uniform vec2 uShading;
// (根元の暗さ, 継ぎ目の口 0/1)。
uniform vec2 uHairLook;
uniform vec4 uEye;
// P338(issue #654): 毛の本体の見え(1 − 透け)。ガラスの毛は 1 − clamp(ガラスの影の透け, 0, 1)、ほかの素材は 1(今の不透明な毛)。
uniform float uHairOpacity;
// P342(issue #661): 帯のガラス・散乱の型の毛の散乱(濁り h, 色の濃さ tint, 屈折率 η, 縁の冪)。h = 0 なら散乱なし(P338 の毛)。
uniform vec4 uHairScatter;

in vec3 vHairTangent;
in vec3 vRootNormal;
in vec3 vWorld;
in float vHeight;
in float vQ;
in float vAlpha;
flat in int vHairFlat;
in float vHairSmooth;
out vec4 outColor;

${Ki(e)}
void main() {
  if (uHairLook.y > 0.5) {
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
  // P341(issue #659): 先の陰りは糸の標準の式を毛の法線で(hairShade。P341 の前は Kajiya–Kay の拡散 ambient + diffuse·sinL)。
  float tipShade = hairShade(T, L, V, uShading);
  float shade = mix(rootShade, tipShade, smoothstep(0.0, 1.0, vQ));
  shade *= 1.0 - clamp(uHairLook.x, 0.0, 1.0) * (1.0 - vQ);
  // P341: 素材の照り(rgb = 足す項、a = 地の色の倍率。標準は (0, 0, 0, 1))。
  vec4 sheen = hairSheen(T, L, V, uColor, uShading);
  // P338: ガラスの毛は被覆に見え(1 − 透け)を掛ける(premultiplied の over で、下の布・糸が透けの割合で透ける)。
  float a = clamp(vAlpha, 0.0, 1.0) * clamp(uHairOpacity, 0.0, 1.0);
  vec3 color = clamp(uColor * shade * sheen.a + sheen.rgb, 0.0, 1.0);
  // P342(issue #661): 帯のガラス・散乱の型では、毛を抜ける光 t = 1 − 見え に帯の胴の散乱の式を当てる(透けの厚みは芯 = 1)。
  //   T = e^{−h}、α = 1 − t·T、color = (1 − t)·base + t·(1 − T)·G(TS の写しは src/render/glassScatter.ts の scatterHair)。
  float h = clamp(uHairScatter.x, 0.0, 3.0e38);
  if (h > 0.0) {
    float coverage = clamp(vAlpha, 0.0, 1.0);
    float t = 1.0 - clamp(uHairOpacity, 0.0, 1.0);
    float through = exp(-h);
    vec3 N = hairNormal(T, L, V);
    if (dot(N, N) < 0.5) N = V;
    float facing = clamp(abs(dot(N, V)), 0.0, 1.0);
    float eta = max(uHairScatter.z, 1e-3);
    float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
    float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uHairScatter.w, 1e-3)), 0.0, 1.0);
    vec3 C = clamp(uColor, vec3(1e-3), vec3(1.0));
    vec3 absorb = max(uHairScatter.y, 0.0) * -log(C);
    vec3 omega = 1.0 / (1.0 + absorb / h);
    float nl = dot(N, L);
    float E = uShading.x + uShading.y * (max(0.0, nl) + max(0.0, -nl) * exp(-h / max(abs(nl), 1e-3)));
    vec3 glow = clamp(C * omega * E * (1.0 - 0.5 * through) * (1.0 - fresnel), 0.0, 1.0);
    float alpha = coverage * (1.0 - t * through);
    outColor = vec4(coverage * ((1.0 - t) * color + t * (1.0 - through) * glow), alpha);
    return;
  }
  outColor = vec4(color * a, a);
}`,La=new WeakMap,Ra=e=>e.sheen?.material??`standard`,za=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Ba(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}var Va=[`uLight`,`uColor`,`uShading`,`uHairLook`,`uEye`,`uHairOpacity`,`uHairScatter`],Ha=[`uNodes`,`uViewProj`,`uViewProjInv`,`uViewport`,`uHairWidth`,`uBandDepth`,`uBandSlot`,`uBandEye`],Ua=[`uEntries`,`uShape`,`uThreadWidth`,`uRadius`,`uFlowOn`,`uHoleWindow`,`uTuck`,`uTuckClipW`,`uTuckRadius`,`uBandRoot`],Wa=[`uCount`,`uFlowMode`,`uReach`,`uCut`,`uRatio`,`uUnit`,`uOne`,`uEUniform`,`uE`],Ga=[`uNodes`,`uViewProj`,`uShadowShift`,`uLayerMap`,`uLayerShift`,`uLayerSize`,`uHairRadius`,`uLightDir`,`uBand`,`uTauInv`],Ka=wi.hairPrecompute[0],qa=wi.hairPrecompute.length,Ja=wi.hairPrecompute[0],Ya=wi.hairPrecompute[1],Xa=wi.hairPrecompute[2],Za=17,Qa=1<<30;function $a(e,t,n,r){let i=new Map,a=new Map,o,s,c,l=[],u=!1,d={tex:null,rows:0},f={tex:null,rows:0},p=null,m=null,h=0,g=new Int32Array,_=new Float32Array,v=null,y=$i(e),b=$i(e),x=[],S=0,C=()=>wi.hairPrecompute.map(t=>Ti(e,t)),w=()=>Ti(e,da),T=()=>Ti(e,fa),E=(t,n,r)=>{let i={};for(let r of n)i[r]=e.getUniformLocation(t,r);e.useProgram(t);for(let[n,i]of r)e.uniform1i(e.getUniformLocation(t,n),i);return{program:t,u:i}},D=(t,n,r,i)=>{let a=Ba(e,e.VERTEX_SHADER,t),o=a?Ba(e,e.FRAGMENT_SHADER,n):null,s=a&&o?e.createProgram():null;return s&&a&&o&&(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS))?E(s,r,i):(a&&e.deleteShader(a),o&&e.deleteShader(o),s&&e.deleteProgram(s),null)},O=(t,n,r,i)=>{let a=Rt(e,{start:()=>Ft(e,t,n,t=>e.linkProgram(t)),adopt:e=>E(e,r,i),sync:()=>D(t,n,r,i)});return l.push(a),a},k=[[`uPoints`,0],[`uHairTable`,da],[`uHairLines`,fa],[`uFlowIn`,Ja],[`uFlowLine`,Ya],[`uFlowMat`,Xa]],A=(t,n)=>(!t||t.sheen||(t.sheen=new Map(Xi[n].map(n=>[n,e.getUniformLocation(t.program,n)]))),t),j=e=>{let t=i.get(e);return t||(t=O(ka(n,r),Ia(e),[...Ua,...Ha,...Va],k),i.set(e,t)),A(t.poll(),e)},M=e=>{let t=a.get(e);return t||(t=O(Aa,Ia(e),[...Ha,...Va],N()),a.set(e,t)),A(t.poll(),e)},N=()=>[`uHairA`,`uHairB`,`uHairC`,`uHairD`].map((e,t)=>[e,Ka+t]),P=()=>(s??=O(Pa(n,r),Fa,[...Ua,...Ga],k),s.poll()),F=()=>(c??=O(Pa(n,r,!0),Fa,[...Ga],N()),c.poll()),I=()=>(o??=O(ja,Ma(n,r),[...Ua,`uTotal`],k),o.poll()),L=t=>{if(v&&t<=S)return y.status();if(!e.getExtension(`EXT_color_buffer_float`))return!1;for(let t of x)e.deleteTexture(t);x=[],S=t,e.activeTexture(C()[0]);for(let n=0;n<qa;n+=1){let n=e.createTexture();if(!n)break;x.push(n),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,pa,t,0,e.RGBA,e.FLOAT,null)}if(e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),x.length<qa||(v??=e.createFramebuffer(),!v))return!1;e.bindFramebuffer(e.FRAMEBUFFER,v);let n=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2,e.COLOR_ATTACHMENT3];for(let t=0;t<qa;t+=1)e.framebufferTexture2D(e.FRAMEBUFFER,n[t],e.TEXTURE_2D,x[t],0);e.drawBuffers(n);let r=y.made(v);return e.bindFramebuffer(e.FRAMEBUFFER,null),r},R=()=>{u=!0;for(let t of x)e.deleteTexture(t);x=[],S=0,v&&e.deleteFramebuffer(v),v=null},z=(t,n,r,i)=>{let a=Math.ceil(i/va),o=r+a,s=Math.max(1,Math.ceil(o/pa));e.activeTexture(w()),g.length<pa*s*4&&(g=new Int32Array(pa*s*4)),!t.tex||s>t.rows?(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),t.rows=s,e.bindTexture(e.TEXTURE_2D,t.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,pa,s,0,e.RGBA_INTEGER,e.INT,null)):e.bindTexture(e.TEXTURE_2D,t.tex),g.fill(0,0,pa*s*4),g.set(n.subarray(0,r*4));let c=0,l=e=>{for(;c+1<r&&n[(c+1)*4]<=e;)c+=1;return c};for(let e=0;e<a;e+=1){let t=(r+e)*4;g[t]=l(e*va),g[t+1]=l(Math.min((e+1)*va,i)-1)}e.texSubImage2D(e.TEXTURE_2D,0,0,0,pa,s,e.RGBA_INTEGER,e.INT,g.subarray(0,pa*s*4))},ee=t=>{let n=Math.max(1,Math.ceil(t/pa));e.activeTexture(T()),!m||n>h?(m&&e.deleteTexture(m),m=e.createTexture(),h=n,e.bindTexture(e.TEXTURE_2D,m),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,pa,n,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,m),e.texSubImage2D(e.TEXTURE_2D,0,0,0,pa,n,e.RGBA,e.FLOAT,_.subarray(0,pa*n*4))},B=(t,n,r,i,a)=>{let o=i.threadWidth;e.uniform1i(t.uEntries??null,Math.max(1,n)),e.uniform3f(t.uShape??null,r.length,r.curl,r.lean),e.uniform1f(t.uThreadWidth??null,o),e.uniform1f(t.uRadius??null,o/2),e.uniform1i(t.uFlowOn??null,+!!a.on),e.uniform1f(t.uHoleWindow??null,a.on?a.window:0);let s=i.tuck,c=s&&typeof s.ratio==`number`&&Number.isFinite(s.ratio)&&s.ratio>0?s.ratio:0;if(e.uniform1f(t.uTuck??null,c),c>0&&s){let n=i.viewProj;e.uniform4f(t.uTuckClipW??null,n[3],n[7],n[11],n[15]),e.uniform3f(t.uTuckRadius??null,za(i.pixelScale,i.transform),za(s.widen,0),za(s.minRadius,0))}let l=i.band;e.uniform3f(t.uBandRoot??null,+!!l,l?za(l.halfWidth,0):0,l?za(l.thickness,0):0)},V={on:!1,window:0},H=!1,te,U,ne=null,re=null,ie=null,ae=null,oe=0,W=0,se=0,G=null,K=new Float32Array,ce=new Float32Array,le=null,q=new Float32Array,ue=null,de=null,fe=0,J=null,pe=(t,n,r,i,a)=>{e.activeTexture(Ti(e,t));let o=n,s=r;return!o||a>s?(o&&e.deleteTexture(o),o=e.createTexture(),s=a,e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,pa,a,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,o),i&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,pa,a,e.RGBA,e.FLOAT,i.subarray(0,pa*a*4)),e.bindTexture(e.TEXTURE_2D,null),[o,s]},Y=(e,t)=>{if(!e||t<=0||e.stretches.length!==t||e.l0.length!==t)return!1;let n=e.order.length;if(n<=0||e.starts.length<2)return!1;for(let r=0;r<n;r+=1){let n=e.order[r];if(!Number.isInteger(n)||n<0||n>=t)return!1}for(let t=0;t<e.starts.length;t+=1){let r=e.starts[t];if(!Number.isInteger(r)||r<0||r>n||t>0&&r<e.starts[t-1])return!1}return!0},me=(t,n)=>{let r=le;if(r!==null&&r.n===n&&Oe(r.l0,t.l0,n)&&Oe(r.order,t.order,t.order.length)&&Oe(r.starts,t.starts,t.starts.length))return!1;let i=t.order.length,a=Float64Array.from(t.l0),o=Int32Array.from(t.order),s=Int32Array.from(t.starts);le={n,l0:a,order:o,starts:s};let c=Math.max(1,Math.ceil(2*i/pa));K.length<pa*c*4&&(K=new Float32Array(pa*c*4)),K.fill(0);let l=Math.max(1,Math.ceil(n/pa));ce.length<pa*l*4&&(ce=new Float32Array(pa*l*4)),ce.fill(0);for(let e=0;e<n;e+=1)ce[e*4]=-1,ce[e*4+3]=a[e];for(let e=0;e<i;e+=1){let t=e*8;K[t]=a[o[e]],K[t+2]=o[e],K[t+5]=e,K[t+6]=e+1}for(let e=0;e+1<s.length;e+=1){let t=s[e],n=s[e+1],r=t;for(;r<n&&!(a[o[r]]>0);)r+=1;let i=n-1;for(;i>=r&&!(a[o[i]]>0);)--i;let c=0;for(let e=t;e<n;e+=1){let s=o[e],l=Math.fround(c),u=e*8;K[u+3]=l,K[u+4]=c-l,K[u+5]=t,K[u+6]=n,ce[s*4]=e,ce[s*4+1]=r,ce[s*4+2]=i+1,c+=a[s]}}return[re,W]=pe(Ya,re,W,ce,l),[ne,oe]=pe(Ja,ne,oe,K,c),e.activeTexture(e.TEXTURE0),q=new Float32Array,ue=null,!0},he=(t,n,r)=>{let i=Math.fround(t.stretches[0]),a=!0;for(let e=1;e<n;e+=1)if(!Object.is(Math.fround(t.stretches[e]),i)){a=!1;break}if(a){let e=r||ue===null||!Object.is(ue,i);return ue=i,q=new Float32Array,e}let o=r||ue!==null||q.length!==n;ue=null,q.length!==n&&(q=new Float32Array(n));for(let e=0;e<n;e+=1){let n=Math.fround(t.stretches[e]);Object.is(q[e],n)||(q[e]=n,o=!0)}if(!o)return!1;let s=Math.max(1,Math.ceil(n/pa));e.activeTexture(Ti(e,Ya)),!de||s>fe?(de&&e.deleteTexture(de),de=e.createTexture(),fe=s,e.bindTexture(e.TEXTURE_2D,de),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.R32F,pa,s,0,e.RED,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,de);let c=Math.floor(n/pa),l=n-c*pa;return c>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,pa,c,e.RED,e.FLOAT,q,0),l>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,c,l,1,e.RED,e.FLOAT,q,c*pa),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),!0},ge=t=>{if(G&&ie&&ae&&t<=se)return b.status();if(!e.getExtension(`EXT_color_buffer_float`)||([ie]=pe(Xa,ie,0,null,t),[ae]=pe(Xa,ae,0,null,t),e.activeTexture(e.TEXTURE0),se=t,G??=e.createFramebuffer(),!ie||!ae||!G))return!1;e.bindFramebuffer(e.FRAMEBUFFER,G),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0),e.drawBuffers([e.COLOR_ATTACHMENT0]);let n=b.made(G);return e.bindFramebuffer(e.FRAMEBUFFER,null),n},_e=()=>{te??=O(ja,Ta,Wa,[[`uFlowIn`,Ja],[`uFlowE`,Ya]]);let e=te.poll();U??=O(ja,Ea,Wa,[[`uFlowIn`,Ja],[`uFlowGain`,Ya]]);let t=U.poll();if(e!==void 0&&t!==void 0)return e&&t?{gain:e,mat:t}:null},ve=(t,n)=>{let r=t.flow,i=t.items.count;if(H||!Y(r,i))return V;let a=_e();if(a===void 0)return V;let o=r.order.length,s=Math.max(1,Math.ceil(o/pa)),c=a?ge(s):!1;if(c===void 0)return e.activeTexture(e.TEXTURE0),V;if(!a||!c)return H=!0,e.activeTexture(e.TEXTURE0),V;let l=me(r,i),u=he(r,i,l),d=typeof t.flowReach==`number`?t.flowReach:NaN,f=d>0?d===1/0?2:1:0,p=f===1?Math.min(Qa,Math.floor(Za*d)):0,m=r.mode===`ratio`,h=r.unit,g={mode:f,reach:f===1?d:0,cut:p,ratio:m,unit:m?0:h},_=J;if(!(!u&&_!==null&&_.mode===g.mode&&Object.is(_.reach,g.reach)&&_.cut===g.cut&&_.ratio===g.ratio&&Object.is(_.unit,g.unit))){J=null,e.bindFramebuffer(e.FRAMEBUFFER,G),e.viewport(0,0,pa,s),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.activeTexture(Ti(e,Ja)),e.bindTexture(e.TEXTURE_2D,ne);let t=ue!==null;e.activeTexture(Ti(e,Ya)),e.bindTexture(e.TEXTURE_2D,t?null:de),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ie,0),e.useProgram(a.gain.program);let r=a.gain.u;e.uniform1i(r.uEUniform??null,+!!t),e.uniform1f(r.uE??null,t?ue:0),e.uniform1i(r.uCount??null,o),e.uniform1i(r.uFlowMode??null,f),e.uniform1f(r.uReach??null,f===1?d:1),e.uniform1i(r.uCut??null,p),e.uniform1i(r.uRatio??null,+!!m),e.uniform1f(r.uUnit??null,Number.isFinite(h)?h:0),e.uniform1f(r.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0),e.activeTexture(Ti(e,Ya)),e.bindTexture(e.TEXTURE_2D,ie),e.useProgram(a.mat.program);let i=a.mat.u;e.uniform1i(i.uCount??null,o),e.uniform1i(i.uFlowMode??null,f),e.uniform1f(i.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(Ti(e,Ja)),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),n||(J=g)}return e.activeTexture(e.TEXTURE0),{on:!0,window:typeof t.holeWindow==`number`&&Number.isFinite(t.holeWindow)&&t.holeWindow>0?t.holeWindow:0}},ye=t=>{t.on&&(e.activeTexture(Ti(e,Ja)),e.bindTexture(e.TEXTURE_2D,ne),e.activeTexture(Ti(e,Ya)),e.bindTexture(e.TEXTURE_2D,re),e.activeTexture(Ti(e,Xa)),e.bindTexture(e.TEXTURE_2D,ae),e.activeTexture(e.TEXTURE0))},be=t=>{if(t.on){for(let t of[Ja,Ya,Xa])e.activeTexture(Ti(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}},X=null,xe=null,Se=!!e.getExtension(`EXT_color_buffer_float`),Ce=null,we=null,Te=null,Ee=null,De=new Float32Array,Oe=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},ke=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;let r=new Uint32Array(e.buffer,e.byteOffset,n),i=new Uint32Array(t.buffer,t.byteOffset,n);for(let e=0;e<n;e+=1)if(r[e]!==i[e])return!1;return!0},Ae=(e,t)=>{let{items:n,fuzz:r}=e,i=n.count;De.length<i*4&&(De=new Float32Array(i*4));for(let t=0;t<i;t+=1){let r=n.start[t],i=n.start[t+1]-1;De[t*4]=n.center[r*3]-e.offsetX,De[t*4+1]=n.center[r*3+1]-e.offsetY,De[t*4+2]=n.center[i*3]-e.offsetX,De[t*4+3]=n.center[i*3+1]-e.offsetY}let a=Ce;return a!==null&&a.count===i&&Object.is(a.amount,r.amount)&&Object.is(a.threadWidth,t)&&Oe(a.start,n.start,i+1)&&ke(a.needles,De,i*4)},je=new Float32Array(16),Me=()=>{for(let t=0;t<qa;t+=1)e.activeTexture(C()[t]),e.bindTexture(e.TEXTURE_2D,x[t])},Ne=t=>{if(e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(T()),e.bindTexture(e.TEXTURE_2D,null),t)for(let t=0;t<qa;t+=1)e.activeTexture(C()[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},Pe=null,Fe=null,Ie,Le=()=>(Ie===void 0&&(Ie=e.getExtension(`EXT_color_buffer_float`)?oa(e,pa,n,r,_a):null),Ie),Re=!1,ze=(t,n,r,i)=>{let{orders:a,index:o}=t;if(!(Number.isInteger(o)&&o>=0&&o<a.length)||a.some(e=>e.length<r))return null;let s=Pe;if(!(s!==null&&s.n===r&&s.orders.length===a.length&&s.orders.every((e,t)=>e===a[t])&&Oe(s.slots,n,n.length))){let t=s?.tables??[];for(let n=a.length;n<t.length;n+=1)t[n].tex&&e.deleteTexture(t[n].tex);t.length=Math.min(t.length,a.length);for(let e=0;e<a.length;e+=1)t[e]??={tex:null,rows:0,entries:0,total:0};let o=`cpu`,c=Fe!==null&&Fe.orders===a&&Fe.orders.length===a.length?Fe.source:null,l=c&&i&&Re&&m&&r>0?Le():null;if(l){let e=l.ready();if(e===void 0)return`pending`;if(e){let e=0,i=0;for(let t=0;t<r;t+=1)n[t]>0&&(e+=1,i+=n[t]);if(l.build(c,a.length,m,ga,r,e,i,t)){for(let n of t)n.entries=e,n.total=i;o=`gpu`}}}if(o===`cpu`)for(let e=0;e<a.length;e+=1){let i=Hr(a[e].length===r?a[e]:Array.prototype.slice.call(a[e],0,r),n),o=i.table.length/4,s=t[e];z(s,i.table,Math.max(1,o),i.total),s.entries=o,s.total=i.total}e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),Pe={orders:a.slice(),n:r,slots:Int32Array.from(n),tables:t,built:o}}return Pe.tables[o]},Be=(t,n)=>{let{items:r,fuzz:i}=t,a=t.threadWidth,o=a/2+3*Math.max(0,za(i.length,0))*a+Gr({amount:i.amount,length:za(i.length,0),curl:za(i.curl,0),lean:za(i.lean,0),width:za(i.width,0),tolerance:za(i.tolerance,0)},a)+Math.max(0,za(i.width,0))*a,s=Y(t.flow,r.count)?t.flow:null,c=e.drawingBufferWidth,l=e.drawingBufferHeight,u=t.lineBoxes&&t.lineBoxes.length===r.count*6?t.lineBoxes:Zi(r),d=Ee;if(d&&Oe(d.boxes,u,u.length)&&Oe(d.slots,n,n.length)&&(s?d.order!==null&&d.starts!==null&&Oe(d.order,s.order,s.order.length)&&Oe(d.starts,s.starts,s.starts.length):d.order===null)&&d.width===c&&d.height===l&&Object.is(d.pad,o)&&Oe(d.viewProj,t.viewProj,16))return d.result;let f=Qi({sections:s?{order:s.order,starts:s.starts}:null,items:r,slots:n,viewProj:t.viewProj,pad:o,viewport:[c,l],marginPx:4,boxes:u});return Ee={boxes:Float64Array.from(u),slots:Int32Array.from(n),order:s?Float64Array.from(s.order):null,starts:s?Float64Array.from(s.starts):null,viewProj:Float32Array.from(t.viewProj),width:c,height:l,pad:o,result:f},f},Ve=(n,r,i=!1)=>{X=null;let{items:a,fuzz:o}=n,s=n.threadWidth,c=Ae(n,s)?null:Ur(a,{offsetX:n.offsetX,offsetY:n.offsetY,amount:o.amount,threadWidth:s,order:n.order}),l=c?c.count:Ce.slots,h=n.orderSet?ze(n.orderSet,l,a.count,c===null):null;if(h===`pending`)return null;let g=h,y=i&&!n.exact&&g===null&&!n.orderSet?Be(n,l):null,b=y??l,x=y?f:d,S=y?Te:we,C=g!==null||S!==null&&Oe(S.slots,b,b.length)&&Oe(S.order,n.order,n.order.length)?null:c&&!y?{table:c.table,total:c.total}:Hr(n.order,b),E=g?g.entries:C?C.table.length/4:S.entries,D=g?g.total:C?C.total:S.total,O=null,k=null;if((n.path??`precompute`)===`precompute`&&!u){let e=M(Ra(n)),t=e===null?null:I();if(e===void 0||t===void 0)return null;O=e,k=t,O&&k||(O=null,k=null,u=!0)}let A=Math.max(1,Math.ceil(Math.max(1,D)/pa)),N=!O||L(A);if(N===void 0)return null;O&&!N&&(R(),O=null,k=null);let P=O??j(Ra(n));if(!P)return null;let F={amount:o.amount,length:za(o.length,0),curl:za(o.curl,0),lean:za(o.lean,0),width:za(o.width,0),tolerance:za(o.tolerance,0)},V=n.probe?.nodes,H=typeof V==`number`&&Number.isInteger(V)&&V>0?V:Math.min(qr(F,s,n.nearScale),ba*qr(F,s,1)),te=2*H+2,U=a.count,ne=Math.max(1,ga*U);if(e.bindVertexArray(t),g)p=g.tex,e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,p);else if(C){z(x,C.table,Math.max(1,E),D);let e={order:Float64Array.from(n.order),slots:Int32Array.from(b),entries:E,total:D};y?Te=e:we=e,p=x.tex}else p=x.tex,e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,p);if(c){let e=Math.max(1,Math.ceil(ne/pa));_.length<pa*e*4&&(_=new Float32Array(pa*e*4)),_.fill(0,0,pa*e*4);for(let e=0;e<U;e+=1){let t=e*ga*4;_[t]=c.needles[e*4],_[t+1]=c.needles[e*4+1],_[t+2]=c.needles[e*4+2],_[t+3]=c.needles[e*4+3],_[t+4]=c.expect[e],_[t+5]=c.fade[e],_[t+6]=a.start[e],_[t+7]=a.start[e+1]-a.start[e]}ee(ne),Re=!0;for(let e=0;e<U;e+=1){let t=Math.fround(c.expect[e]);if((t>0&&Number.isFinite(t)?Math.ceil(t):0)!==c.count[e]){Re=!1;break}}Ce={count:U,start:Float64Array.from({length:U+1},(e,t)=>a.start[t]),needles:De.slice(0,U*4),amount:o.amount,threadWidth:s,slots:Int32Array.from(c.count)}}else e.activeTexture(T()),e.bindTexture(e.TEXTURE_2D,m);e.activeTexture(e.TEXTURE0);let re=ve(n,r);if(ye(re),O&&k&&v){e.useProgram(k.program),B(k.u,E,F,n,re),e.uniform1i(k.u.uTotal??null,D),e.bindFramebuffer(e.FRAMEBUFFER,v),e.viewport(0,0,pa,A),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);let t=!r&&D>0&&n.probe?.precompute!==!1;t&&e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),be(re),Me(),e.activeTexture(e.TEXTURE0),t&&n.onPrecompute&&n.onPrecompute({framebuffer:v,width:pa,rows:A,total:D,order:n.order})}return X={frame:n,hair:P,pre:O!==null,entries:E,total:D,shape:F,nodes:H,perHair:te,flow:re},X},He=(t,n,r)=>{let i=za(n.pixelScale,n.transform);e.uniform2f(t??null,Math.max(0,r.width)*n.threadWidth*i,Math.min(1,Math.max(0,za(n.fuzz.opacity,1))))};return{draw:(n,r)=>{let i;if(X&&X.frame===n?(i=X,e.bindVertexArray(t),e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,p),e.activeTexture(T()),e.bindTexture(e.TEXTURE_2D,m),i.pre?Me():ye(i.flow),e.activeTexture(e.TEXTURE0)):i=Ve(n,r,!0),X=null,xe=null,!i)return;let{hair:a,pre:o,shape:s,nodes:c,perHair:l,total:u}=i;xe=o?`precompute`:`vertex`;let{fuzz:d}=n,f=a.u;e.useProgram(a.program),o||B(f,i.entries,s,n,i.flow),e.uniform1i(f.uNodes??null,c),e.uniformMatrix4fv(f.uViewProj??null,!1,n.viewProj),sa(n.viewProj,je),e.uniformMatrix4fv(f.uViewProjInv??null,!1,je),e.uniform2f(f.uViewport??null,e.drawingBufferWidth,e.drawingBufferHeight),He(f.uHairWidth,n,s),e.uniform3f(f.uLight??null,n.light[0],n.light[1],n.light[2]),e.uniform3f(f.uColor??null,n.color[0],n.color[1],n.color[2]),e.uniform2f(f.uShading??null,n.ambient,n.diffuse),e.uniform2f(f.uHairLook??null,za(d.rootDark,0),+!!n.seam);for(let[t,r]of Object.entries(n.sheen?.uniforms??{})){let n=a.sheen?.get(t);n&&(r.length===1?e.uniform1f(n,r[0]):r.length===2?e.uniform2f(n,r[0],r[1]):r.length===3?e.uniform3f(n,r[0],r[1],r[2]):r.length===4&&e.uniform4f(n,r[0],r[1],r[2],r[3]))}e.uniform4f(f.uEye??null,n.eye[0],n.eye[1],n.eye[2],n.eye[3]),e.uniform1f(f.uHairOpacity??null,Math.min(1,Math.max(0,za(n.opacity,1))));let h=n.scatter,g=h?Number.isNaN(h.haze)||!(h.haze>0)?0:Math.min(h.haze,3e38):0,_=g>0?[g,za(h.tint,0),za(h.eta,1),za(h.edge,1)]:[0,0,0,0],v=_.join(`,`);(La.get(a.program)??`0,0,0,0`)!==v&&(La.set(a.program,v),e.uniform4f(f.uHairScatter??null,_[0],_[1],_[2],_[3]));let y=n.band?.depth;if(e.uniform4f(f.uBandDepth??null,y?y.top?1:2:0,y?y.zMax:0,y?y.hi:0,y?y.lo:0),e.uniform1f(f.uBandSlot??null,y?y.slot:0),e.uniform4f(f.uBandEye??null,y?y.row[0]:0,y?y.row[1]:0,y?y.row[2]:0,y?y.row[3]:0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.depthMask(!1),e.colorMask(!0,!0,!0,!0),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),!r&&u>0){let t=n.probe?.raster;t===`discard`&&e.enable(e.RASTERIZER_DISCARD),t===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,l,u),t===`discard`&&e.disable(e.RASTERIZER_DISCARD),t===`pixel`&&e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)}e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),Ne(o),o||be(i.flow),e.bindVertexArray(null)},drawLayer:(t,n)=>{let r=(t.path??`precompute`)===`precompute`&&!t.exact,i=r?F():null;if(i===void 0)return!1;let a=Ve(r&&i?t:{...t,path:`vertex`},!1);if(X=null,!a)return!1;let o=a.pre&&i?i:P();if(!o)return Ne(a.pre),a.pre||be(a.flow),e.bindVertexArray(null),!1;let s=o.u;e.useProgram(o.program),a.pre||B(s,a.entries,a.shape,t,a.flow);let c=Math.max(1,Math.floor(za(n.segments,1)));e.uniform1i(s.uNodes??null,c),e.uniformMatrix4fv(s.uViewProj??null,!1,t.viewProj);let[l,u,d]=t.light,f=Number.isFinite(d)&&d>0;e.uniform3f(s.uShadowShift??null,f?l/d:0,f?u/d:0,+!!f),e.uniform4f(s.uLayerMap??null,n.viewport[0],n.viewport[1],n.scale,n.margin),e.uniform2f(s.uLayerShift??null,za(n.shift?.[0],0),za(n.shift?.[1],0)),e.uniform2f(s.uLayerSize??null,n.width,n.height),e.uniform2f(s.uHairRadius??null,.5*Math.max(0,a.shape.width)*t.threadWidth,Math.min(1,Math.max(0,za(t.fuzz.opacity,1))));let p=Math.hypot(l,u);if(e.uniform2f(s.uLightDir??null,p>0?l/p:1,p>0?u/p:0),e.uniform2f(s.uBand??null,za(n.z0,0),za(n.logRho,0)),e.uniform1f(s.uTauInv??null,n.tauScale>0?1/n.tauScale:1),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,[0,0,0,0]),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),a.total>0){let r=t.probe?.shadowRaster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLES,0,6*c,a.total),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,n.width,n.height)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.disable(e.BLEND),Ne(a.pre),a.pre||be(a.flow),e.bindVertexArray(null),!0},failed:()=>[...i.values()].some(e=>e.peek()===null),pending:()=>l.some(e=>e.pending())||(Ie?.pending()??!1)||y.pending()||b.pending(),settle:()=>[...l.map(e=>e.settle()),Ie?.settle()??!0,y.settle(),b.settle()].every(Boolean),warm:(e,t)=>{let n=t??`standard`;(e??`precompute`)===`precompute`&&!u?M(n)!==null&&I():j(n)},bodyPath:()=>xe,layerFormat:()=>Se?`rgba16f`:`rgba8`,prepareOrderSet:(e,t,n)=>{n&&(Fe={orders:e,source:n});let r=Ce;if(r===null||r.count!==t||e.length===0)return!1;let i=ze({orders:e,index:0},r.slots,t,!0);return i!==null&&i!==`pending`},warmOrderSet:()=>{Le()?.ready()},orderTables:()=>{let t=Pe;if(t===null)return null;let n=t=>{let n=new Int32Array(pa*t.rows*4);if(!t.tex)return n;let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex,0),e.readPixels(0,0,pa,t.rows,e.RGBA_INTEGER,e.INT,n),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(r),n};return{built:t.built,slots:Int32Array.from(t.slots),orders:t.orders.map(e=>Int32Array.from(Array.prototype.slice.call(e,0,t.n))),tables:t.tables.map(e=>({entries:Math.max(1,e.entries),total:e.total,texels:n(e)})),bucketShift:_a}}}}var eo=1,to=65536;function no(e){let t=Bt*e.tanBeta*e.scale,n=e.downscale*e.sinElevation;if(!(t>0)||!(n>0))return 1/0;let r=n/t;return Number.isFinite(r)&&r>0?r:1/0}function ro(e){return e.zLimit+e.radius+3*e.length*(1+1.2*e.curl)}function io(e){let{lo:t,hi:n}=e.bounds,[r,i,a]=[e.light[0],e.light[1],e.light[2]],o=Math.max(0,e.zTop,n[2]),s=Number.isFinite(a)&&a>0,c=s?r/a*o:0,l=s?i/a*o:0,u=e.sinElevation,d=e.tanBeta>0?u>0?Bt*o*e.tanBeta/(u*u):1/0:0,f=Math.min(t[0],t[0]-c)-d,p=Math.max(n[0],n[0]-c)+d,m=Math.min(t[1],t[1]-l)-d,h=Math.max(n[1],n[1]-l)+d;if(![f,p,m,h,c,l].every(Number.isFinite))return null;let g=e.viewProj,[_,v]=e.viewport,y=[1/0,1/0,-1/0,-1/0];for(let e of[f,p])for(let t of[m,h]){let n=g[3]*e+g[7]*t+g[15];if(!(n>0))return null;let r=((g[0]*e+g[4]*t+g[12])/n+1)*.5*_,i=((g[1]*e+g[5]*t+g[13])/n+1)*.5*v;if(!Number.isFinite(r)||!Number.isFinite(i))return null;y[0]=Math.min(y[0],r),y[1]=Math.min(y[1],i),y[2]=Math.max(y[2],r),y[3]=Math.max(y[3],i)}return[y[0],y[1],y[2],y[3]]}function ao(e,t,n,r,i,a=[0,0]){let[o,s]=[a[0],a[1]],c=e[3]*o+e[7]*s+e[15],l=Number.isFinite(i)&&i>=1?i:1;if(!(c>0)||!(n>0)||!Number.isFinite(n))return[0,0];let u=e[0]*o+e[4]*s+e[12],d=e[1]*o+e[5]*s+e[13];return[(u/c+1)/2*t[0],(d/c+1)/2*t[1]].map(e=>{let t=e/n+r+l-1;if(!Number.isFinite(t))return 0;let i=t-l*Math.floor(t/l);return i>=0&&i<l?i-(l-1):0})}function oo(e){let t=e.sinElevation,n=t>0&&t<1?1/t:1,r=e.nearScale>0&&Number.isFinite(e.nearScale)&&e.scale>0?e.nearScale/e.scale:0,i=2*(Math.max(0,...e.halfWidths.filter(e=>Number.isFinite(e)))*n*r)/Math.max(1,e.taps),a=1,o=Math.min(e.maxTextureSize-Math.max(e.width,e.height),Math.min(e.width,e.height)/2)+2;for(;a<i&&4*a<=o&&a<1<<30;)a*=2;return a}var so=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,co=`#version 300 es
precision highp float;
uniform sampler2D uSource;
out vec4 outColor;
void main() { outColor = texelFetch(uSource, ivec2(gl_FragCoord.xy), 0); }
`,lo=256,uo=256;function fo(e){let t=e.viewProj,[n,r]=e.viewport,i=Math.max(1,Math.floor(e.taps)),a=new Float32Array(i),o=(e,i)=>{let a=t[3]*e+t[7]*i+t[15];return[((t[0]*e+t[4]*i+t[12])/a*.5+.5)*n,((t[1]*e+t[5]*i+t[13])/a*.5+.5)*r,a]},s=Math.max(0,e.halfWorld),[c,l]=e.anchor,[u,d]=e.axis,f=u*(2*s/i),p=d*(2*s/i),m=c-u*s,h=l-d*s,g=o(c,l),_=o(c+.5*f,l+.5*p),v=o(c-.5*f,l-.5*p),y=Math.hypot(_[0]-v[0],_[1]-v[1]);for(let t=0;t<i;t+=1){let n=o(m+f*t,h+p*t),r=o(m+f*(t+1),h+p*(t+1)),i=o(m+f*(t+.5),h+p*(t+.5));if(!(g[2]>0&&n[2]>0&&r[2]>0&&i[2]>0)){a[t]=-1;continue}let s=Math.hypot(r[0]-n[0],r[1]-n[1]),c=g[2]/i[2],l=y>1e-6?s/y:1,u=l>1e-6?c*c*c/l:1,d=Math.log2(Math.max(Math.max(s/e.scale,1),Math.max(l,u)));a[t]=Number.isFinite(d)?d:-1}return a}var po=`#version 300 es
precision highp float;
#define LOD_MASK 255
#define LOD_SHIFT ${Math.log2(lo)}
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
// P321(issue #621): 錨の点で求めた標本ごとの mip の段の表(R32F、幅 LOD_WIDTH の行に線形の番号 (uLodRow·4 + channel)·uTaps + i で詰める)。
// 段は描き先の画素に依らない(錨・軸・半幅・標本の番号だけで決まる)ので、CPU で frame に 1 度求める(hairShadowTapLods)。
// 負の値は錨がカメラの後ろ(描き先の点で求め直す)。
uniform highp sampler2D uLods;
uniform int uLodRow;
// P321: 1 なら段を表から読む(0 は workExact: 画素ごとに錨の点で求める今までの路)。
uniform int uLodTable;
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
    float lod;
    if (uLodTable == 1) {
      int idx = (uLodRow * 4 + channel) * uTaps + i;
      lod = texelFetch(uLods, ivec2(idx & LOD_MASK, idx >> LOD_SHIFT), 0).r;
    } else {
      lod = tapLod(uAnchor, stride, halfWorld, i);
    }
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
`,mo=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function ho(e){let t=e.frame.fuzz,n=e.frame.threadWidth,r=e.frame.nearScale,i=mo(t.shadowDownscale,4),a=mo(e.zoom,1),o=Math.max(1,(i>=1?i:1)*(a>0?a:1)),[s,c]=e.viewport,l=Math.max(1,Math.ceil(s/o)),u=Math.max(1,Math.ceil(c/o)),d=Math.max(0,mo(t.length,0)),f=Math.max(0,mo(t.curl,0)),p=ro({zLimit:e.zLimit,radius:n/2,length:d*n,curl:f}),m=no({downscale:o,tanBeta:e.tanBeta,sinElevation:e.sinElevation,scale:e.bandScale}),h=e.sinElevation,g=h>0&&e.tanBeta>0?Bt*p*e.tanBeta*r/(h*h*o):h>0&&e.tanBeta===0?0:1/0,_=Math.max(1,Math.min(Math.floor((e.maxTextureSize-l)/2),Math.floor((e.maxTextureSize-u)/2),Math.ceil(Math.max(l,u)/2))),v=g>=0&&Number.isFinite(g)?Math.ceil(g)+1:1/0,y=Math.min(v,_),b=Math.min(e.maxTextureSize,l+2*y),x=Math.min(e.maxTextureSize,u+2*y),S=mo(t.shadowTolerance,1),C=qr({amount:t.amount,length:mo(t.length,0),curl:mo(t.curl,0),lean:mo(t.lean,0),width:mo(t.width,0),tolerance:Math.max(mo(t.tolerance,0),S*o)},n,r),w=.5*Math.max(0,mo(t.width,0))*n,T=r>0&&Number.isFinite(r)?o*ca/r:0,E=3*d*n*(1+1.2*f),D=Math.floor(E/(2*(w+T))),O=D>=1?Math.min(D,to):1;return{scale:o,margin:y,width:b,height:x,z0:m,zTop:p,toleranceSegments:C,nofoldSegments:O,segments:Math.min(C,O)}}function go(e){let t=!!e.getExtension(`EXT_color_buffer_float`),n=Math.max(1,Number(e.getParameter(e.MAX_TEXTURE_SIZE))||4096),r=t?1:eo,i=null,a=[],o,s,c=[`uViewProj`,`uViewProjInv`,`uViewport`,`uGrid`,`uShift`,`uAxis`,`uHalfWorld`,`uTaps`,`uAnchor`,`uLodRow`,`uLodTable`],l={},u=new Float32Array(16),d=wi.hairTable[0],f=wi.hairTable[1],p=null,m=0,h=new Float32Array,g=t=>{e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uSource`),d);let n=e.getUniformLocation(t,`uLods`);return n&&e.uniform1i(n,f),t},_=t=>{let n=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},r=n(e.VERTEX_SHADER,so),i=r?n(e.FRAGMENT_SHADER,t):null,a=r&&i?e.createProgram():null;return a&&r&&i&&(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.getProgramParameter(a,e.LINK_STATUS))?g(a):(r&&e.deleteShader(r),i&&e.deleteShader(i),a&&e.deleteProgram(a),null)},v=t=>Rt(e,{start:()=>Ft(e,so,t,t=>e.linkProgram(t)),adopt:g,sync:()=>_(t)}),y=v(co),b=v(po),x=()=>{if(o===void 0){let e=y.poll();e!==void 0&&(o=e)}if(s===void 0){let t=b.poll();if(t!==void 0&&(s=t,t))for(let n of c)l[n]=e.getUniformLocation(t,n)}return o&&s?{copy:o,blur:s}:null},S=$i(e),C=[$i(e),$i(e),$i(e)],w=()=>S.pending()||C.some(e=>e.pending()),T=()=>y.pending()||b.pending()||w(),E=()=>{if(!T())return!0;(y.pending()||b.pending())&&x(),S.settle();for(let e of C)e.settle();return!T()},D=(n,r)=>{if(i&&i.width===n&&i.height===r){let t=S.status();return t===!0?i:(t===void 0||(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),i=null),null)}i&&=(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),null);let a=e.createTexture(),o=e.createFramebuffer();if(!a||!o)return null;e.activeTexture(Ti(e,wi.hairTable[0])),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,1,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);let s=S.made(o);return e.bindFramebuffer(e.FRAMEBUFFER,null),s===!1?(e.deleteTexture(a),e.deleteFramebuffer(o),null):(i={texture:a,framebuffer:o,width:n,height:r},s?i:null)},O=(n,r)=>{if(a.length===3&&a.every(e=>e.width===n&&e.height===r)){let e=C.map(e=>e.status());if(e.every(e=>e===!0))return a;if(e.some(e=>e===void 0))return null}for(let t of a)e.deleteTexture(t.texture),e.deleteFramebuffer(t.framebuffer);a=[];let i=Math.floor(Math.log2(Math.max(n,r)))+1;for(let o=0;o<3;o+=1){let s=e.createTexture(),c=e.createFramebuffer();if(!s||!c)return null;let l=o<2?i:1;e.activeTexture(Ti(e,d)),e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,l,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let u=C[o].made(c);if(e.bindFramebuffer(e.FRAMEBUFFER,null),u===!1)return e.deleteTexture(s),e.deleteFramebuffer(c),null;a.push({texture:s,framebuffer:c,width:n,height:r,levels:l})}return C.every(e=>e.status()===!0)?a:null},k=t=>{e.activeTexture(Ti(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE0)},A=t=>{e.activeTexture(Ti(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.generateMipmap(e.TEXTURE_2D),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};return{draw:(i,a)=>{let o=[e.drawingBufferWidth,e.drawingBufferHeight],s=ho({...a,viewport:o,maxTextureSize:n}),c=Number.isFinite(s.z0)&&s.z0>0&&Number.isFinite(s.zTop)&&s.zTop>s.z0?Math.log(s.zTop/s.z0)/3:0,g=Number.isFinite(s.z0)&&s.z0>0&&Number.isFinite(s.zTop)&&s.zTop>s.z0,_=g?Math.exp(c):1,v=a.sinElevation,y=v>0&&a.tanBeta>0?Bt*a.tanBeta/v:0,b=[0,1,2,3].map(e=>{let t=g?s.z0*_**e:0,n=y*t;return Number.isFinite(n)&&n>=0?Math.min(n,0x56bc75e2d63100000):0x56bc75e2d63100000}),S=mo(a.frame.fuzz.shadowTaps,8),C=Math.max(1,Math.floor(S)),w=a.bounds?.lo,T=a.bounds?.hi,E=w&&T?[.5*(w[0]+T[0]),.5*(w[1]+T[1])]:[0,0],j=E.every(Number.isFinite)?[E[0],E[1]]:[0,0],M=a.frame.viewProj,N=M[3]*j[0]+M[7]*j[1]+M[15],P=N>0?mo(a.frame.pixelScale,mo(a.frame.transform,1))/N:0,F=oo({halfWidths:b,sinElevation:v,nearScale:Number.isFinite(a.frame.nearScale)&&a.frame.nearScale>0?a.frame.nearScale:P,scale:s.scale,taps:C,width:s.width,height:s.height,maxTextureSize:n}),I=e=>Math.min(n,Math.ceil((e+F-1)/F)*F),L=D(I(s.width),I(s.height));if(!L)return null;let R=ao(a.frame.viewProj,o,s.scale,s.margin,F,j);if(!i.drawLayer(a.frame,{framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:R,viewport:o,segments:s.segments,z0:s.z0,logRho:c,tauScale:r}))return null;let z=x(),ee=O(L.width,L.height);if(!z||!ee)return null;let[B,V,H]=ee;e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0);let te=a.bounds?io({bounds:a.bounds,light:a.frame.light,zTop:s.zTop,tanBeta:a.tanBeta,sinElevation:a.sinElevation,viewProj:a.frame.viewProj,viewport:o}):null,U=(()=>{if(!te)return[0,0,L.width,L.height];let e=(e,t)=>Math.min(t,Math.max(0,e)),t=e(Math.floor(te[0]/s.scale+s.margin-R[0])-1,L.width),n=e(Math.floor(te[1]/s.scale+s.margin-R[1])-1,L.height),r=e(Math.ceil(te[2]/s.scale+s.margin-R[0])+1,L.width),i=e(Math.ceil(te[3]/s.scale+s.margin-R[1])+1,L.height);return[t,n,Math.max(1,r-t),Math.max(1,i-n)]})();e.disable(e.SCISSOR_TEST);for(let t of ee)e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.enable(e.SCISSOR_TEST),e.scissor(U[0],U[1],U[2],U[3]),e.useProgram(z.copy),k(L.texture),e.bindFramebuffer(e.FRAMEBUFFER,B.framebuffer),e.viewport(0,0,L.width,L.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(Ti(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),A(B.texture),sa(a.frame.viewProj,u);let[ne,re]=a.frame.light,ie=Math.hypot(ne,re),ae=ie>0?[ne/ie,re/ie]:[1,0],oe=[-ae[1],ae[0]],W=b.map(e=>v>0?Math.min(e/v,0x56bc75e2d63100000):0),se=Math.max(1,Math.ceil(8*C/lo)),G=!a.exact&&se<=Math.min(uo,n);G&&(h.length<se*lo&&(h=new Float32Array(se*lo)),[oe,ae].forEach((e,t)=>{let n=t===0?b:W;for(let r=0;r<4;r+=1)h.set(fo({viewProj:a.frame.viewProj,viewport:o,scale:s.scale,anchor:j,axis:e,halfWorld:n[r],taps:C}),(t*4+r)*C)})),e.activeTexture(Ti(e,f)),G?!p||se>m?(p&&e.deleteTexture(p),p=e.createTexture(),m=se,e.bindTexture(e.TEXTURE_2D,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,e.R32F,lo,m)):e.bindTexture(e.TEXTURE_2D,p):e.bindTexture(e.TEXTURE_2D,null),G&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,lo,se,e.RED,e.FLOAT,h,0),e.activeTexture(e.TEXTURE0);let K=(t,n,r,i,c)=>{e.useProgram(z.blur),e.uniform1i(l.uLodRow??null,c),e.uniform1i(l.uLodTable??null,+!!G),k(t),e.uniformMatrix4fv(l.uViewProj??null,!1,a.frame.viewProj),e.uniformMatrix4fv(l.uViewProjInv??null,!1,u),e.uniform2f(l.uViewport??null,o[0],o[1]),e.uniform4f(l.uGrid??null,s.scale,s.margin,L.width,L.height),e.uniform2f(l.uShift??null,R[0],R[1]),e.uniform2f(l.uAxis??null,r[0],r[1]),e.uniform4f(l.uHalfWorld??null,i[0],i[1],i[2],i[3]),e.uniform1i(l.uTaps??null,C),e.uniform2f(l.uAnchor??null,j[0],j[1]),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(Ti(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};if(K(B.texture,V,oe,b,0),A(V.texture),!a.exact){let t=(e,t)=>Math.min(t,Math.max(0,e)),n=t(Math.floor(s.margin-R[0])-1,L.width),r=t(Math.floor(s.margin-R[1])-1,L.height),i=t(Math.ceil(o[0]/s.scale+s.margin-R[0])+1,L.width),a=t(Math.ceil(o[1]/s.scale+s.margin-R[1])+1,L.height),c=Math.max(U[0],n),l=Math.max(U[1],r),u=Math.min(U[0]+U[2],i),d=Math.min(U[1]+U[3],a);e.scissor(c,l,Math.max(1,u-c),Math.max(1,d-l))}K(V.texture,H,ae,W,1),e.activeTexture(Ti(e,f)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o[0],o[1]),e.scissor(0,0,o[0],o[1]),e.disable(e.SCISSOR_TEST);let ce={framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:[R[0],R[1]],format:t?`rgba16f`:`rgba8`,tauScale:r,segments:s.segments,toleranceSegments:s.toleranceSegments,nofoldSegments:s.nofoldSegments,nearScale:a.frame.nearScale,z0:s.z0,zTop:s.zTop,viewProj:new Float32Array(a.frame.viewProj),viewport:o,blur:{framebuffer:H.framebuffer,width:H.width,height:H.height,scale:s.scale,margin:s.margin,shift:[R[0],R[1]],format:t?`rgba16f`:`rgba8`,tauScale:r},taps:C};return a.hook?.(ce),{texture:H.texture,width:H.width,height:H.height,scale:s.scale,margin:s.margin,shift:R,tauScale:r,box:te}},pending:T,settle:E}}function _o(e){return typeof e==`number`&&Number.isFinite(e)&&e>1?e:1}function vo(e,t,n){let r=_o(e),i=n?_o(t):1;return i>1?[{scale:r,cut:!0,shrink:i,weight:!1},{scale:i,cut:!1,shrink:0,weight:!0}]:r>1?[{scale:r,cut:!1,shrink:0,weight:!1}]:null}var yo=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,bo=`#version 300 es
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
}`,xo=wi.hairTable[0],So=wi.hairTable[1],Co=wi.hairPrecompute[0];function wo(e){let t=[],n=[],r,i={};e.canvas?.addEventListener?.(`webglcontextrestored`,()=>{t=[],n=[],r=void 0,i={},s.reset()});let a=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},o=t=>{for(let n of[`uShadowLowScale`,`uShadowLowUse`,`uHairUse`,`uHairMap`,`uCloth`,`uShadowColor`])i[n]=e.getUniformLocation(t,n);return e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uShadowLowA`),xo),e.uniform1i(e.getUniformLocation(t,`uShadowLowB`),So),e.uniform1i(e.getUniformLocation(t,`uHairShadow`),Co),t},s=Rt(e,{start:()=>Ft(e,yo,bo,t=>e.linkProgram(t)),adopt:o,sync:()=>{let t=a(e.VERTEX_SHADER,yo),n=t?a(e.FRAGMENT_SHADER,bo):null,r=t&&n?e.createProgram():null;return r&&t&&n&&(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS))?o(r):(t&&e.deleteShader(t),n&&e.deleteShader(n),r&&e.deleteProgram(r),null)}}),c=()=>{if(r!==void 0)return r;let e=s.poll();return e===void 0?null:(r=e,e)},l=(r,i,a)=>{let o=Math.max(1,Math.ceil(i/r)),s=Math.max(1,Math.ceil(a/r)),c=t.find(e=>e.scale===r);return c&&c.texture&&c.framebuffer&&c.width===o&&c.height===s?(c.complete||(c.complete=c.check.status()===!0),c.complete?c:null):(c||(t=t.filter(t=>{let r=n.includes(t);return r||(t.texture&&e.deleteTexture(t.texture),t.framebuffer&&e.deleteFramebuffer(t.framebuffer)),r}),c={scale:r,texture:null,framebuffer:null,width:0,height:0,complete:!1,check:$i(e)},t.push(c)),c.texture&&e.deleteTexture(c.texture),c.texture=e.createTexture(),c.framebuffer??=e.createFramebuffer(),c.width=o,c.height=s,c.complete=!1,!c.texture||!c.framebuffer?null:(e.activeTexture(Ti(e,xo)),e.bindTexture(e.TEXTURE_2D,c.texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c.texture,0),c.complete=c.check.made(c.framebuffer)===!0,e.bindFramebuffer(e.FRAMEBUFFER,null),c.complete?c:null))};return{pending:()=>s.pending()||t.some(e=>e.check.pending()),settle:()=>[s.settle(),...t.map(e=>e.check.settle())].every(Boolean),targets(t){if(n=[],!c())return null;let r=e.drawingBufferWidth,i=e.drawingBufferHeight,a=[];for(let e of t){let t=_o(e.scale);if(t<=1){a.push({...e,scale:1,framebuffer:null,width:r,height:i,kx:1,ky:1});continue}let o=l(t,r,i);if(!o)return n=[],null;n.includes(o)||n.push(o),a.push({...e,scale:t,framebuffer:o.framebuffer,width:o.width,height:o.height,kx:r/t/o.width,ky:i/t/o.height})}return a},clear(t){for(let r of n)e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),e.viewport(0,0,r.width,r.height),e.colorMask(!0,!0,!0,!0),t||e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},compose(t,r,a,o,s,l){let u=c();if(!u||n.length===0&&!s)return;let[d,f]=n;e.useProgram(u),d&&(e.activeTexture(Ti(e,xo)),e.bindTexture(e.TEXTURE_2D,d.texture)),f&&(e.activeTexture(Ti(e,So)),e.bindTexture(e.TEXTURE_2D,f.texture)),s&&(e.activeTexture(Ti(e,Co)),e.bindTexture(e.TEXTURE_2D,s.texture)),e.activeTexture(e.TEXTURE0);let p=f??d;e.uniform4f(i.uShadowLowScale??null,d?1/(d.scale*d.width):0,d?1/(d.scale*d.height):0,p?1/(p.scale*p.width):0,p?1/(p.scale*p.height):0),e.uniform2f(i.uShadowLowUse??null,f?2:+!!d,+!!t),e.uniform4f(i.uHairUse??null,+!!s,s?.strength??0,s?.tauScale??1,s?.margin??0),e.uniform4f(i.uHairMap??null,s?1/(s.scale*s.width):0,s?1/(s.scale*s.height):0,s?(s.margin-(s.shift?.[0]??0))/s.width:0,s?(s.margin-(s.shift?.[1]??0))/s.height:0),e.uniform3f(i.uCloth??null,r[0],r[1],r[2]),e.uniform4f(i.uShadowColor??null,a[0],a[1],a[2],a[3]),e.enable(e.SCISSOR_TEST),l?e.scissor(l[0],l[1],l[2],l[3]):e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),o||e.drawArrays(e.TRIANGLES,0,3),d&&(e.activeTexture(Ti(e,xo)),e.bindTexture(e.TEXTURE_2D,null)),f&&(e.activeTexture(Ti(e,So)),e.bindTexture(e.TEXTURE_2D,null)),s&&(e.activeTexture(Ti(e,Co)),e.bindTexture(e.TEXTURE_2D,null)),e.activeTexture(e.TEXTURE0),e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.SCISSOR_TEST)}}}function To(e,t,n){let r=0,i=0;for(let n=0;n<t;n+=1){let t=e[n+1]-e[n];t>=2&&(r+=t-1,i+=2)}let a=r*n*6,o=i*(n-2)*3,s=r*6,c=new Uint32Array(a+o+s),l=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];for(let e=t;e+1<i;e+=1)for(let t=0;t<n;t+=1){let r=t+1===n?0:t+1,i=e*n+t,a=e*n+r,o=(e+1)*n+t,s=(e+1)*n+r;c[l++]=i,c[l++]=o,c[l++]=a,c[l++]=a,c[l++]=o,c[l++]=s}}for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(!(i-t<2))for(let e of[t,i-1])for(let t=1;t+1<n;t+=1)c[l++]=e*n,c[l++]=e*n+t,c[l++]=e*n+t+1}for(let n=0;n<t;n+=1){let t=e[n],r=e[n+1];for(let e=t;e+1<r;e+=1){let t=2*e;c[l++]=t,c[l++]=t+1,c[l++]=t+2,c[l++]=t+1,c[l++]=t+3,c[l++]=t+2}}return{index:c,tubeCount:a,capCount:o,shadowCount:s}}function Eo(e){if(!(e>.25))return 6;if(e===1/0)return 24;let t=Math.acos(1-.5/e);return t>0?Math.min(24,Math.max(6,Math.ceil(Math.PI/t))):24}var Do=3,Oo=1<<20,ko=0,Ao=1,jo=2,Mo=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function No(e){return`#version 300 es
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
uniform int uLiftK;
uniform int uLiftBase;
uniform float uGrid[16];
uniform vec2 uShadowShift;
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

// P316: 点 p の段の持ち上げを e で線形に補間する(段の外は端の段)。
float liftAt(int base, float e) {
  float x = clamp(e, uGrid[0], uGrid[uLiftK - 1]);
  int k0 = 0;
  for (int k = 1; k < 16; k += 1) {
    if (k < uLiftK - 1 && x >= uGrid[k]) k0 = k;
  }
  int k1 = min(uLiftK - 1, k0 + 1);
  float span = uGrid[k1] - uGrid[k0];
  float f = span > 0.0 ? clamp((x - uGrid[k0]) / span, 0.0, 1.0) : 0.0;
  float a = texelFetch(uLineE, at(base + ${Do} + k0), 0).r;
  float b = texelFetch(uLineE, at(base + ${Do} + k1), 0).r;
  return a + (b - a) * f;
}

// P316: 点 p の持ち上げの補正 L_p(e_dep) − L_p(e_自分)(線ごとの e のコマだけ。他は 0)。
float liftFix(int p, float eOwn) {
  if (uLiftK < 2 || uPerLine != 1) return 0.0;
  int base = uLiftBase + p * (uLiftK + ${Do});
  float depL = texelFetch(uLineE, at(base), 0).r;
  if (depL < 0.0) return 0.0;
  float depR = texelFetch(uLineE, at(base + 1), 0).r;
  float w = texelFetch(uLineE, at(base + 2), 0).r;
  float own = liftAt(base, eOwn);
  float fixL = liftAt(base, texelFetch(uLineE, at(int(depL + 0.5)), 0).r) - own;
  float fixR = depR < 0.0 ? fixL : liftAt(base, texelFetch(uLineE, at(int(depR + 0.5)), 0).r) - own;
  return fixL + (fixR - fixL) * w;
}

// P316: 点 q の線の番号(段 0 の LINE_SLOT)。
int lineOf(int q) {
  float slot = texelFetch(uPoints, ivec3(at(q * 3 + 1), 0), 0)[3];
  return int(floor(slot * 0.5));
}

// P316: 持ち上げの補正で曲がった接線。T(長さ 1)に (0, 0, dΔ/ds) を足して長さ 1 へ戻す(Δ = liftFix、s = 弧長。
// 同じ線の両隣の点の差で取る。端は片側)。補正の無いコマ・点は T のまま。
vec3 bentTangent(int p, int line, vec3 T, int k0, float f, float eOwn) {
  if (uLiftK < 2 || uPerLine != 1) return T;
  int q0 = p > 0 && lineOf(p - 1) == line ? p - 1 : p;
  int q1 = (p + 1) * 3 < uCount && lineOf(p + 1) == line ? p + 1 : p;
  if (q0 == q1) return T;
  float s0 = mix(tableAt(q0 * 3, k0).w, tableAt(q0 * 3, k0 + 1).w, f);
  float s1 = mix(tableAt(q1 * 3, k0).w, tableAt(q1 * 3, k0 + 1).w, f);
  if (!(s1 - s0 > 1e-9)) return T;
  vec3 bent = T + vec3(0.0, 0.0, (liftFix(q1, eOwn) - liftFix(q0, eOwn)) / (s1 - s0));
  float l = length(bent);
  return l > 0.0 ? bent / l : T;
}

// P316: 持ち上げの補正で変わる弧長の差(線の頭から点 p までの区間の 3 次元の長さの差の和)。毛は弧長の割合で置くので、
// 補正した中心線の弧長を出す。補正の無いコマ・点は 0。
float bentArc(int p, int line, float fixP, int k0, float f, float eOwn) {
  if (uLiftK < 2 || uPerLine != 1) return 0.0;
  float sum = 0.0;
  int q = p;
  float fixQ = fixP;
  vec3 cq = mix(tableAt(q * 3, k0).xyz, tableAt(q * 3, k0 + 1).xyz, f);
  for (int i = 0; i < ${Oo}; i += 1) {
    if (q <= 0 || lineOf(q - 1) != line) break;
    vec3 cp = mix(tableAt((q - 1) * 3, k0).xyz, tableAt((q - 1) * 3, k0 + 1).xyz, f);
    float fixPrev = liftFix(q - 1, eOwn);
    vec3 d = cq - cp;
    sum += length(vec3(d.xy, d.z + fixQ - fixPrev)) - length(d);
    q -= 1;
    cq = cp;
    fixQ = fixPrev;
  }
  return sum;
}

void main() {
  int t = int(gl_FragCoord.y) * uWidth + int(gl_FragCoord.x);
  if (t >= uCount) {
    outValue = vec4(0.0);
    return;
  }
  int line;
  int p = 0;
  if (uKind == ${jo}) {
    line = t / LINE_TEXELS;
  } else {
    p = uKind == ${ko} ? t / 3 : t;
    // 点の線の番号: 段 0 の LINE_SLOT(= 2 × 線の番号 + きつく曲がる印)。
    float slot = texelFetch(uPoints, ivec3(at(p * 3 + 1), 0), 0)[3];
    line = int(floor(slot * 0.5));
  }
  float e = uPerLine == 1 ? texelFetch(uLineE, at(line), 0).r : uE;
  float eOwn = e;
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
  if (uKind == ${ko}) {
    int s = t - p * 3;
    if (s == 1) {
      // 接線(長さ 1 へ戻す)と LINE_SLOT(近い方の段)。
      float l = length(v.xyz);
      vec3 T = l > 0.0 ? v.xyz / l : a.xyz;
      outValue = vec4(bentTangent(p, line, T, k0, f, eOwn), f < 0.5 ? a.w : b.w);
    } else if (s == 2) {
      // u(接線に直交させて長さ 1 へ戻す)と END_SLOT(端の印 ±(1 + 沈め)。補間)。
      vec4 ta = tableAt(t - 1, k0);
      vec4 tb = tableAt(t - 1, k0 + 1);
      vec3 T = ta.xyz + (tb.xyz - ta.xyz) * f;
      float lt = length(T);
      T = lt > 0.0 ? T / lt : ta.xyz;
      T = bentTangent(p, line, T, k0, f, eOwn);
      vec3 U = v.xyz - dot(v.xyz, T) * T;
      float lu = length(U);
      outValue = vec4(lu > 1e-12 ? U / lu : a.xyz, v.w);
    } else {
      // 中心線の点(xyz, 弧長)。P316: 持ち上げの補正を z に足し、弧長も補正した中心線の長さにする。
      float fixP = liftFix(p, eOwn);
      outValue = vec4(v.xy, v.z + fixP, v.w + bentArc(p, line, fixP, k0, f, eOwn));
    }
  } else if (uKind == ${Ao}) {
    float l = length(v.zw);
    outValue = vec4(v.xy + uShadowShift * liftFix(p, eOwn), l > 0.0 ? v.zw / l : v.zw);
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
}`}function Po(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}i.length===2&&e.linkProgram(r);let a=i.length===2&&e.getProgramParameter(r,e.LINK_STATUS)===!0;for(let t of i)e.deleteShader(t);return a?r:(e.deleteProgram(r),null)}function Fo(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`))return null;let r=Po(e,Mo,No(n));return r?Lo(e,r,t,n):null}function Io(e,t,n){let r=e.getExtension(`EXT_color_buffer_float`)!==null;return Rt(e,{start:()=>r?Ft(e,Mo,No(n),t=>e.linkProgram(t)):null,adopt:r=>Lo(e,r,t,n),sync:()=>Fo(e,t,n)})}function Lo(e,t,n,r){let i=e.createFramebuffer(),a=e.createVertexArray();if(!i||!a)return e.deleteProgram(t),null;let[o,s,c,l]=wi.hairPrecompute,u=[o,s,c,l].map(t=>Ti(e,t)),d=n=>e.getUniformLocation(t,n),f={table:d(`uTable`),points:d(`uPoints`),lineE:d(`uLineE`),kind:d(`uKind`),width:d(`uWidth`),count:d(`uCount`),perLine:d(`uPerLine`),layers:d(`uLayers`),knotBase:d(`uKnotBase`),e:d(`uE`),liftK:d(`uLiftK`),liftBase:d(`uLiftBase`),grid:d(`uGrid`),shadowShift:d(`uShadowShift`)},p=t=>{e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)},m=new WeakSet;return{createSet:(t,r,i,a,o,s)=>{if(r<2||r>32)throw Error(`stretchPlay: 層の数 ${r}`);if(t.length!==r*o)throw Error(`stretchPlay: 節の数 ${t.length} ≠ 層 ${r} × 線 ${o}`);let c=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},l=c(),d=c(),f=c(),m=c();e.activeTexture(u[0]);for(let[t,a]of[[l,i.points],[d,i.shadow],[f,i.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,t),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,r);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let h=Math.max(1,Math.ceil(o/n)),g=Math.max(1,Math.ceil(t.length/n)),_=s&&s.grid.length>=2&&s.grid.length<=16&&s.depL.length===a&&s.depR.length===a&&s.weight.length===a&&s.lift.length===a*s.grid.length?s.grid.length:0,v=_>0?Math.ceil(a*(_+Do)/n):0,y=new Float32Array(n*(h+g+v));y.set(t,h*n);let b=(h+g)*n;if(s&&_>0)for(let e=0;e<a;e+=1){let t=b+e*(_+Do);y[t]=s.depL[e],y[t+1]=s.depR[e],y[t+2]=s.weight[e];for(let n=0;n<_;n+=1)y[t+Do+n]=s.lift[e*_+n]}e.bindTexture(e.TEXTURE_2D,m),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,h+g+v,0,e.RED,e.FLOAT,y),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let x=new Float32Array(16);return s&&_>0&&x.set(s.grid),{layers:r,pointCount:a,lineCount:o,rows:i,pointTable:l,shadowTable:d,lineTable:f,lineE:m,eRows:h,liftBase:b,liftK:_,liftGrid:x,shadowShift:s&&_>0?s.shadowShift:[0,0]}},createEmptySet:(t,r,i,a)=>{if(t<2||t>32)throw Error(`stretchPlay: 層の数 ${t}`);let o=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},s=o(),c=o(),l=o(),d=o();e.activeTexture(u[0]);for(let[i,a]of[[s,r.points],[c,r.shadow],[l,r.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,i),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,t);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let f=Math.max(1,Math.ceil(a/n)),m=Math.max(1,Math.ceil(t*a/n));return e.bindTexture(e.TEXTURE_2D,d),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,f+m,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),{layers:t,pointCount:i,lineCount:a,rows:r,pointTable:s,shadowTable:c,lineTable:l,lineE:d,eRows:f,liftBase:0,liftK:0,liftGrid:new Float32Array(16),shadowShift:[0,0]}},textures:e=>{let t=e;return{points:t.pointTable,shadow:t.shadowTable,lines:t.lineTable,lineE:t.lineE,eRows:t.eRows}},uploadRows:(t,r,i,a,o,s)=>{let c=t,l=r===`points`?c.pointTable:r===`shadow`?c.shadowTable:c.lineTable;e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,l),e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,a,i,n,o,1,e.RGBA,e.FLOAT,s,a*n*4),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.activeTexture(e.TEXTURE0)},deleteSet:t=>{let n=t;for(let t of[n.pointTable,n.shadowTable,n.lineTable,n.lineE])e.deleteTexture(t)},interpolate:(d,p,h,g)=>{let _=d,{pointTable:v,shadowTable:y,lineTable:b,lineE:x,pointCount:S,lineCount:C}=_,w=h!==void 0&&h.length===C;if(w){e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x);let t=Math.floor(C/n),r=C-t*n;t>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,t,e.RED,e.FLOAT,h,0),r>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,t,r,1,e.RED,e.FLOAT,h,t*n)}e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,v),e.activeTexture(u[1]),e.bindTexture(e.TEXTURE_2D_ARRAY,y),e.activeTexture(u[2]),e.bindTexture(e.TEXTURE_2D_ARRAY,b),e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(e.TEXTURE0),e.useProgram(t),e.uniform1i(f.layers,_.layers),e.uniform1i(f.knotBase,_.eRows*n),e.uniform1i(f.width,n),e.uniform1i(f.points,o),e.uniform1i(f.lineE,l),e.uniform1f(f.e,p),e.uniform1i(f.perLine,+!!w),e.uniform1i(f.liftK,_.liftK),e.uniform1i(f.liftBase,_.liftBase),e.uniform1fv(f.grid,_.liftGrid),e.uniform2f(f.shadowShift,_.shadowShift[0],_.shadowShift[1]),e.bindVertexArray(a),e.bindFramebuffer(e.FRAMEBUFFER,i),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let T=[[ko,o,g.points,g.pointRows,S*3],[Ao,s,g.shadow,g.shadowRows,S],[jo,c,g.lines,g.lineRows,C*r]];for(let[t,r,i,a,o]of T){if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),!m.has(i)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`stretchPlay: framebuffer が COMPLETE でない`);m.add(i)}e.viewport(0,0,n,a),e.uniform1i(f.kind,t),e.uniform1i(f.table,r),e.uniform1i(f.count,o),e.drawArrays(e.TRIANGLES,0,3)}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t=0;t<3;t+=1)e.activeTexture(u[t]),e.bindTexture(e.TEXTURE_2D_ARRAY,null);e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)}}}function Ro(e,t){let n=Math.min(1,Math.max(0,e));return(4*n*(1-n))**t}function zo(e,t){let{H:n,p:r,n:i}=t;return Array.from({length:i},(t,a)=>{let o=a/(i-1);return{x:e.a.x+(e.b.x-e.a.x)*o,y:e.a.y+(e.b.y-e.a.y)*o,z:a===0||a===i-1?0:n*Ro(o,r)}})}function Bo(e,t,n){return Math.min(t,n*e)}var Vo=64,Ho=256,Uo=4,Wo=16,Go=Math.sin(Math.PI/18),Ko=new Float64Array(Vo),qo=new Float64Array(Vo);function Jo(){let e=Vo/2;for(let t=0;t<e;t++){let e=Math.cos(Math.PI*(t+.75)/64.5),n=0;for(;;){let t=1,r=e;for(let n=2;n<=Vo;n++){let i=((2*n-1)*e*r-(n-1)*t)/n;t=r,r=i}n=Vo*(e*r-t)/(e*e-1);let i=e-r/n;if(i===e||Math.abs(i-e)<=2e-16){e=i;break}e=i}let r=1/((1-e*e)*n*n);Ko[t]=(1-e)*.5,Ko[63-t]=(1+e)*.5,qo[t]=r,qo[63-t]=r}}Jo();function Yo(e,t,n){let r=1,i=0,a=1/t;for(let n=0;n<Vo;n++){let o=Ko[n],s=.5*o**+a,c=4*s*(1-s),l=4*t*(1-2*s)*c**(t-1),u=.5*a*o**(a-1),d=Math.hypot(1,e*l),f=2*qo[n]*u;r+=f*(d-1),i+=f*(e*l*l/d)}return n&&(n.quad+=Vo),[r,i]}var Xo=new Map;function Zo(e){let t=Xo.get(e);if(t)return t;let n=new Float64Array(Ho),r=new Float64Array(Ho);for(let t=0;t<Ho;t++){let i=t/255;n[t]=Uo*i*i,r[t]=Yo(n[t],e)[0]}let i={p:e,r:n,length:r};return Xo.set(e,i),i}var Qo=Ko,$o=qo,es=Go;function ts(e){return Zo(e).length}function ns(e,t){if(t>=e.length[255])return Math.max(e.r[255],t*.5);let n=0,r=255;for(;r-n>1;){let i=n+r>>>1;e.length[i]<t?n=i:r=i}let i=(t-e.length[n])/(e.length[r]-e.length[n]);return e.r[n]+(e.r[r]-e.r[n])*i}function rs(e,t,n,r){let i=e.b.x-e.a.x,a=e.b.y-e.a.y,o=Math.hypot(i,a);if(!(o>0))return t.H;let s=t.H/o,c=(t.L0===void 0?Yo(s,r,t.work)[0]:t.L0/o)*(1+n),l=ns(Zo(r),c),u=t.L0===void 0?1:2;for(let e=0;e<Math.min(u,Wo);e++){let[e,n]=Yo(l,r,t.work);t.work&&(t.work.newton+=1);let i=l-(e-c)/n;if(!Number.isFinite(i)||i<s)break;l=i}return l*o}function is(e,t,n){let r=t.eRef>0?Math.min(1,e/t.eRef):1,i=Math.min(1,Math.abs(n)/Go),a=Math.min(p,t.phiMax)*r*i,o=t.tau===void 0?0:t.tau;return o===0?Math.min(p,a):Math.min(p,Math.max(0,a+o))}function as(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=t.tau===void 0?0:t.tau;if(n===0&&r===0)return zo(e,{H:t.H,p:t.p,n:t.n});let i=Number.isFinite(t.p)&&t.p>0?t.p:1,a=rs(e,t,n,i),o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s);if(!(c>0))return zo(e,{H:a,p:i,n:t.n});let l=o/c,u=-(s/c),d=l;d<0&&(u=-u,d=-d);let f=is(n,t,d),p=Math.sin(f),m=Math.cos(f),h=t.n-1,g=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)g[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)g[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n/h,r=a*Ro(t,i),c=r*p;g[n]={x:e.a.x+o*t+u*c,y:e.a.y+s*t+d*c,z:r*m}}return g}function os(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=t.tau===void 0?0:t.tau,o=Number.isFinite(t.p)&&t.p>0?t.p:1,s=i===0&&a===0?t.H:rs(e,t,i,o),c=e.b.x-e.a.x,l=e.b.y-e.a.y,u=Math.hypot(c,l),d=0,f=0,p=0,m=1;if((i>0||a!==0)&&u>0){d=-(l/u),f=c/u,f<0&&(d=-d,f=-f);let e=is(i,t,f);p=Math.sin(e),m=Math.cos(e)}let h=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i/h,r=s*Ro(t,o),u=r*p;n[a]=e.a.x+c*t+d*u,n[a+1]=e.a.y+l*t+f*u,n[a+2]=r*m}}}var ss=e=>{let t=String(e);return/[.eE]/.test(t)?t:`${t}.0`},cs=`
const float STRETCH_MAX_F = ${ss(2)};
const float TWIST_MAX_F = ${ss(f)};
const float GX[8] = float[8](${[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499].map(ss).join(`, `)});
const float GW[8] = float[8](${[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096].map(ss).join(`, `)});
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

// 点 i の t(sag.ts・wire.ts の両端から数えた値)。
float sampleT(int i) {
  int den = NP - 1;
  return i * 2 <= den ? float(i) / float(den) : 1.0 - float(den - i) / float(den);
}

`,ls=`${cs}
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
    float keep = 1.0 - abs(theta) / ${ss(L)};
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
  float side = clamp(L.sigma / ${ss(R)}, -1.0, 1.0);
  Deflection v = deflectionOf(F, theta, sn, cs, c, cos(uAlpha), sin(uAlpha), cos(uBeta), sin(uBeta), side);
  float rigid = rigidRadius(L, e);
  return Shape(1, solveRadius(F, target, rigid, v), v, sn, cs);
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
  float thetaStep = thetaMax == 0.0 ? 0.0 : 2.0 * thetaMax / ${ss(30)};
  float betaStep = 1.5707963267948966 / ${ss(6)};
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
        float t = float(ti) / ${ss(32)};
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
    float t = float(ti) / ${ss(32)};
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
  float pad = cMax == 0.0 ? 0.0 : ${ss(I)} * max(1.0, target);
  own = vec4(max(outer.xy, own.xy - pad), min(outer.zw, own.zw + pad));
  vec2 bEnd = L.a + L.d;
  own = vec4(min(own.xy, min(L.a, bEnd)), max(own.zw, max(L.a, bEnd)));
  box = own;
  return rigid * 0.75 + 1e-12 * max(1.0, target);
}

// P309: 模型の口(./stretchGpu.ts の pass が呼ぶ。4 つの模型で同じ名と引数)。
float modelBound(Line L, out vec4 box) {
  return wireBound(L, box);
}
void packShape(Shape S, float e, out vec4 s0, out vec4 s1, out vec4 s2) {
  s0 = vec4(float(S.kind), S.r, S.v.c, S.sn);
  s1 = vec4(S.v.u, S.cs);
  s2 = vec4(S.v.g, e);
}
Shape unpackShape(vec4 a, vec4 b, vec4 c) {
  return Shape(int(a.x + 0.5), a.y, Deflection(b.xyz, c.xyz, a.z), a.w, b.w);
}
`,us=`
const float PHI_LIMIT_F = ${ss(p)};
uniform float uPhiMax;
uniform float uP;

// 符号を保つ asinh(負の大きな引数で log の打ち消しを起こさない)。
float asinhF(float x) {
  float a = abs(x);
  float r = a > 1.0e18 ? log(a) + 0.6931471805599453 : log(a + sqrt(a * a + 1.0));
  return x < 0.0 ? -r : r;
}
// 小さな引数で相対の精度を保つ sinh。
float sinhF(float x) {
  if (abs(x) < 0.125) {
    float x2 = x * x;
    return x * (1.0 + x2 * (1.0 / 6.0 + x2 * (1.0 / 120.0 + x2 / 5040.0)));
  }
  float ex = exp(x);
  return (ex - 1.0 / ex) * 0.5;
}
// shape.ts の profile。
float profileOf(float u, float p) {
  float c = clamp(u, 0.0, 1.0);
  return pow(4.0 * c * (1.0 - c), p);
}
// 箱で切らない模型の箱。
float looseBound(Line L, out vec4 box) {
  box = vec4(-3.0e38, -3.0e38, 3.0e38, 3.0e38);
  return 3.0e38;
}
`,ds=`
struct Shape {
  float r;
  float sn;
  float cs;
};

float sagPhi(float e, float tau) {
  float basePhi = e == 0.0 ? 0.0 : min(PHI_LIMIT_F, uPhiMax) * min(1.0, e / uERef);
  return tau == 0.0 ? min(PHI_LIMIT_F, basePhi) : min(PHI_LIMIT_F, max(0.0, basePhi + tau));
}

// sag.ts の mapNodes(sinh の写し)。on = false なら平らな則。
struct NodeMap {
  bool on;
  float t0;
  float width;
  float alpha;
  float beta;
};

NodeMap mapNodes(vec2 d, float r, float sinPhi, float cosPhi) {
  NodeMap off = NodeMap(false, 0.0, 0.0, 0.0, 0.0);
  float rs = r * sinPhi;
  if (!(rs > 0.0)) return off;
  float t0 = 0.5 + d.y / (2.0 * (rs + length(vec2(rs, d.y))));
  float m = length(vec2(d.x * 6.0 * t0 * (1.0 - t0), r * cosPhi * 3.0 * (1.0 - 2.0 * t0)));
  float c = abs(6.0 * d.y * (1.0 - 2.0 * t0) - 6.0 * rs);
  float width = max(1e-3, m / (c * sinPhi));
  if (!(width < 1e8)) return off;
  float alpha = asinhF(-t0 / width);
  float beta = asinhF((1.0 - t0) / width) - alpha;
  return NodeMap(true, t0, width, alpha, beta);
}

// sag.ts の arcAndDerivative(16 点。写しがあれば写した節)。
float sagArc(vec2 d, float r, float sinPhi, float cosPhi, NodeMap mp, out float deriv) {
  float len = 0.0;
  float der = 0.0;
  for (int k = 0; k < 16; k += 1) {
    float t;
    float w;
    if (mp.on) {
      float x = GX[k >> 1];
      float arg = mp.alpha + mp.beta * 0.5 * (1.0 + ((k & 1) == 0 ? -x : x));
      float ea = exp(arg);
      t = mp.t0 + mp.width * sinhF(arg);
      w = GW[k >> 1] * 0.5 * mp.width * mp.beta * (ea + 1.0 / ea) * 0.5;
    } else {
      t = nodeT(k);
      w = nodeW(k);
    }
    float sp = 6.0 * t * (1.0 - t);
    float wp = 3.0 * (1.0 - 2.0 * t);
    vec3 v = vec3(d.x * sp, d.y * sp + r * sinPhi * wp, r * cosPhi * wp);
    float speed = length(v);
    len += w * speed;
    if (speed > 0.0) der += w * ((d.y * sp * sinPhi * wp + r * wp * wp) / speed);
  }
  deriv = der;
  return len;
}

// sag.ts の radiusOf(L0 は bezierL0(stitch, H) = 入力の L0)。
float sagRadius(Line L, float e, float sinPhi, float cosPhi) {
  float r0 = (4.0 * L.H) / 3.0;
  if (e == 0.0 && !(sinPhi > 0.0)) return r0;
  float D = length(L.d);
  float target = L.L0 * (1.0 + e);
  float r = max(r0, sqrt(max(0.0, target * target - D * D)));
  NodeMap mp = mapNodes(L.d, r, sinPhi, cosPhi);
  bool remapped = false;
  for (int it = 0; it < 12; it += 1) {
    float der;
    float len = sagArc(L.d, r, sinPhi, cosPhi, mp, der);
    float res = len - target;
    if (!remapped && abs(res) <= 1e-4 * target) {
      remapped = true;
      mp = mapNodes(L.d, r, sinPhi, cosPhi);
    } else if (abs(res) <= 2e-7 * target) {
      break;
    }
    float next = r - res / der;
    r = finiteF(next) && next >= r0 ? next : (r + r0) * 0.5;
  }
  return r;
}

Shape shapeOf(Line L, float userE) {
  float e = finiteStretch(lineStretch(L, userE));
  float phi = sagPhi(e, L.sigma);
  float sn = sin(phi);
  float cs = cos(phi);
  return Shape(sagRadius(L, e, sn, cs), sn, cs);
}

vec3 pointOf(Line L, Shape S, int i, vec4 box, float maxZ) {
  if (i == 0) return vec3(L.a, 0.0);
  if (i == NP - 1) return vec3(L.a + L.d, 0.0);
  float t = sampleT(i);
  float t2 = t * t;
  float s = 3.0 * t2 - 2.0 * t2 * t;
  float w = 3.0 * t * (1.0 - t);
  return vec3(L.a.x + L.d.x * s, L.a.y + L.d.y * s + S.r * S.sn * w, S.r * S.cs * w);
}

float modelBound(Line L, out vec4 box) {
  return looseBound(L, box);
}
void packShape(Shape S, float e, out vec4 s0, out vec4 s1, out vec4 s2) {
  s0 = vec4(S.r, S.sn, S.cs, 0.0);
  s1 = vec4(0.0);
  s2 = vec4(0.0, 0.0, 0.0, e);
}
Shape unpackShape(vec4 a, vec4 b, vec4 c) {
  return Shape(a.x, a.y, a.z);
}
`,fs=`
// kind 0 = 弦の上の e = 0 の形、1 = 縦(|dx| = 0)、2 = 懸垂線。tw = ねじれの角(0 ならねじらない)。
struct Shape {
  int kind;
  float S;
  float q;
  float tw;
};

// catenary.ts の arcAndDerivative(xy の長さ S の 3D の長さと、その S の微分)。
vec2 catArc(float S, float H, float p) {
  float hl = 0.0;
  float hd = 0.0;
  float inverseP = 1.0 / p;
  for (int k = 0; k < 16; k += 1) {
    float x = GX[k >> 1];
    float weight = GW[k >> 1] * 0.5;
    float r = 0.5 * (1.0 + ((k & 1) == 0 ? -x : x));
    float rPower = pow(r, inverseP);
    float t = 0.5 * rPower;
    float dt = 0.5 * inverseP * rPower / r;
    float w = 4.0 * t * (1.0 - t);
    float dz = H * p * pow(w, p - 1.0) * 4.0 * (1.0 - 2.0 * t) * dt;
    float ds = S * dt;
    float speed = length(vec2(ds, dz));
    hl += weight * speed;
    hd += weight * ((S * dt * dt) / speed);
  }
  return 2.0 * vec2(hl, hd);
}

// catenary.ts の xyLength。
float catLength(float D, float H, float e) {
  if (e == 0.0) return D;
  vec2 b = catArc(D, H, uP);
  float base = b.x;
  float target = base * (1.0 + e);
  float S = max(D + (e * base) / b.y, target - 2.0 * H);
  for (int it = 0; it < 12; it += 1) {
    vec2 ld = catArc(S, H, uP);
    float res = ld.x - target;
    if (abs(res) <= 2e-7 * target) break;
    float next = S - res / ld.y;
    S = finiteF(next) && next >= D ? next : (S + D) * 0.5;
  }
  return S;
}

// sinh(q)/q − 1 と、その q の微分(小さな q は級数。float32 で 1 との打ち消しを起こさない)。
vec2 sinhcExcess(float q) {
  if (q < 1.0) {
    float q2 = q * q;
    float v = q2 * (1.0 / 6.0 + q2 * (1.0 / 120.0 + q2 * (1.0 / 5040.0 + q2 * (1.0 / 362880.0 + q2 / 39916800.0))));
    float d = q * (1.0 / 3.0 + q2 * (1.0 / 30.0 + q2 * (1.0 / 840.0 + q2 * (1.0 / 45360.0 + q2 / 3991680.0))));
    return vec2(v, d);
  }
  float eq = exp(q);
  float sh = (eq - 1.0 / eq) * 0.5;
  float ch = (eq + 1.0 / eq) * 0.5;
  return vec2(sh / q - 1.0, (q * ch - sh) / (q * q));
}

// catenary.ts の catenaryQ(sinh(q)/q = ratio)。ratio − 1 = excess を渡す(打ち消しの無い式で求めた値)。
float catenaryQ(float excess) {
  float ratio = 1.0 + excess;
  if (excess <= 1e-15) return sqrt(max(0.0, 6.0 * excess));
  float q;
  if (ratio < 1.5) {
    q = sqrt(6.0 * excess) * (1.0 - (3.0 * excess) / 20.0);
  } else {
    float log2r = log(2.0 * ratio);
    q = log2r + log(log2r);
  }
  for (int it = 0; it < 12; it += 1) {
    vec2 vd = sinhcExcess(q);
    float res = vd.x - excess;
    if (abs(res) <= 2e-7 * ratio) break;
    float next = q - res / vd.y;
    q = finiteF(next) && next > 0.0 ? next : q * 0.5;
  }
  return q;
}

// ねじる前の点 i の、頭 a からの寄り(xy)と z。
vec3 catLocal(Line L, Shape S, int i) {
  float H = L.H;
  float p = uP;
  vec2 d = L.d;
  if (i == 0) return vec3(0.0);
  if (i == NP - 1) return vec3(d, 0.0);
  float smp = sampleT(i);
  if (S.kind == 0) return vec3(d * smp, H * profileOf(smp, p));
  if (S.kind == 1) {
    float turn = (S.S + d.y) / (2.0 * S.S);
    float y = smp <= turn ? S.S * smp : (S.S + d.y) * 0.5 - S.S * (smp - turn);
    return vec3(0.0, y, H * profileOf(smp, p));
  }
  float absDx = abs(d.x);
  float D = length(d);
  float q = S.q;
  float A = sqrt(max(0.0, (S.S - abs(d.y)) * (S.S + abs(d.y))));
  float w0 = asinhF(d.y / A) + q;
  float sinhSpan = (2.0 * q * S.S) / absDx;
  float hf;
  float t;
  float drop;
  if (q > 6.0 || abs(d.y) > 0.49 * D) {
    t = smp;
    float sinh0 = sinhF(w0);
    float sinhW = sinh0 - sinhSpan * t;
    float w = asinhF(sinhW);
    hf = (w0 - w) / (2.0 * q);
    // cosh0 − coshW = 2·sinh((w0 + w)/2)·sinh((w0 − w)/2)(打ち消しの無い形)。
    drop = 2.0 * sinhF((w0 + w) * 0.5) * sinhF((w0 - w) * 0.5);
  } else {
    hf = smp;
    float h = q * hf;
    // w = w0 − 2q·hf: cosh0 − coshW = 2·sinh(w0 − h)·sinh(h)、sinh0 − sinhW = 2·cosh(w0 − h)·sinh(h)。
    float sh = sinhF(h);
    float m = w0 - h;
    float em = exp(m);
    drop = 2.0 * sinhF(m) * sh;
    t = (2.0 * (em + 1.0 / em) * 0.5 * sh) / sinhSpan;
  }
  float c = absDx / (2.0 * q);
  return vec3(d.x * hf, c * drop, H * profileOf(t, p));
}

// 弦まわりのねじれの向き(catenary.ts の twistAroundChord の c・n)。
void chordFrame(vec2 d, out vec2 c, out vec2 n) {
  float D = length(d);
  c = d / D;
  n = vec2(-c.y, c.x);
  if (n.y < 0.0) n = -n;
}

Shape shapeOf(Line L, float userE) {
  float e = finiteStretch(lineStretch(L, userE));
  vec2 d = L.d;
  float D = length(d);
  float S = catLength(D, L.H, e);
  float absDx = abs(d.x);
  int kind;
  float q = 0.0;
  if (e == 0.0) {
    kind = 0;
  } else if (absDx == 0.0) {
    kind = 1;
  } else {
    // A/|dx| − 1 = (S² − D²)/((A + |dx|)·|dx|)(S² − dy² − dx² を、打ち消しの無い形で)。
    float A = sqrt(max(0.0, (S - abs(d.y)) * (S + abs(d.y))));
    float excess = ((S - D) * (S + D)) / ((A + absDx) * absDx);
    q = catenaryQ(excess);
    kind = q > 0.0 ? 2 : 0;
  }
  Shape sh = Shape(kind, S, q, 0.0);
  float tau = L.sigma;
  if (tau == 0.0 || tau >= 0.0 || !(D > 0.0)) return sh;
  vec2 c;
  vec2 n;
  chordFrame(d, c, n);
  float maximum = 1.5707963267948966;
  for (int i = 1; i < NP - 1; i += 1) {
    vec3 l = catLocal(L, sh, i);
    float qq = dot(l.xy, n);
    if (qq > 0.0) maximum = min(maximum, atan(l.z, qq));
  }
  float angle = min(-tau, maximum);
  if (angle > 0.0) sh.tw = angle;
  return sh;
}

vec3 pointOf(Line L, Shape S, int i, vec4 box, float maxZ) {
  if (i == 0) return vec3(L.a, 0.0);
  if (i == NP - 1) return vec3(L.a + L.d, 0.0);
  vec3 l = catLocal(L, S, i);
  if (S.tw > 0.0) {
    vec2 c;
    vec2 n;
    chordFrame(L.d, c, n);
    float sn = sin(S.tw);
    float cs = cos(S.tw);
    float along = dot(l.xy, c);
    float qq = dot(l.xy, n);
    float sideways = qq * cs + l.z * sn;
    float z = l.z * cs - qq * sn;
    return vec3(L.a + along * c + sideways * n, max(0.0, z));
  }
  return vec3(L.a + l.xy, l.z);
}

float modelBound(Line L, out vec4 box) {
  return looseBound(L, box);
}
void packShape(Shape S, float e, out vec4 s0, out vec4 s1, out vec4 s2) {
  s0 = vec4(float(S.kind), S.S, S.q, S.tw);
  s1 = vec4(0.0);
  s2 = vec4(0.0, 0.0, 0.0, e);
}
Shape unpackShape(vec4 a, vec4 b, vec4 c) {
  return Shape(int(a.x + 0.5), a.y, a.z, a.w);
}
`,ps=64,ms=`
#define AN ${Qo.length}
#define AT 256
const float AX[AN] = float[AN](${Array.from(Qo).map(ss).join(`, `)});
const float AW[AN] = float[AN](${Array.from($o).map(ss).join(`, `)});
uniform vec4 uArchTable[${ps}];

struct Shape {
  float height;
  vec2 n;
  float sn;
  float cs;
};

// arch.ts の lengthAndDerivative(r = H/D の無次元の長さ F(r) と dF/dr)。
vec2 archLength(float r, float p) {
  float len = 1.0;
  float der = 0.0;
  float inverseP = 1.0 / p;
  for (int i = 0; i < AN; i += 1) {
    float v = AX[i];
    float vp = pow(v, inverseP);
    float u = 0.5 * vp;
    float q = 4.0 * u * (1.0 - u);
    float fp = 4.0 * p * (1.0 - 2.0 * u) * pow(q, p - 1.0);
    float du = 0.5 * inverseP * pow(v, inverseP - 1.0);
    float x = r * fp;
    float speed = sqrt(1.0 + x * x);
    float weight = 2.0 * AW[i] * du;
    // speed − 1 = x²/(speed + 1)(1 との打ち消しを起こさない)。
    len += weight * ((x * x) / (speed + 1.0));
    der += weight * ((r * fp * fp) / speed);
  }
  return vec2(len, der);
}

float tableLength(int i) {
  return uArchTable[i >> 2][i & 3];
}
float tableR(int i) {
  float t = float(i) / float(AT - 1);
  return ${ss(4)} * t * t;
}

// arch.ts の interpolatedRadius。
float interpolatedRadius(float target) {
  int last = AT - 1;
  if (target >= tableLength(last)) return max(tableR(last), target * 0.5);
  int lo = 0;
  int hi = last;
  for (int it = 0; it < 16; it += 1) {
    if (hi - lo <= 1) break;
    int mid = (lo + hi) >> 1;
    if (tableLength(mid) < target) lo = mid; else hi = mid;
  }
  float fraction = (target - tableLength(lo)) / (tableLength(hi) - tableLength(lo));
  return tableR(lo) + (tableR(hi) - tableR(lo)) * fraction;
}

// arch.ts の raisedHeight(L0 は渡さない: Newton は 1 歩)。
float raisedHeight(Line L, float e, float p) {
  float D = length(L.d);
  if (!(D > 0.0)) return L.H;
  float r0 = L.H / D;
  float base = archLength(r0, p).x;
  float target = base * (1.0 + e);
  float r = interpolatedRadius(target);
  vec2 ld = archLength(r, p);
  float next = r - (ld.x - target) / ld.y;
  if (finiteF(next) && !(next < r0)) r = next;
  return r * D;
}

float archPhi(float e, float tau, float ny) {
  float stretchFraction = uERef > 0.0 ? min(1.0, e / uERef) : 1.0;
  float verticalFraction = min(1.0, abs(ny) / ${ss(es)});
  float basePhi = min(PHI_LIMIT_F, uPhiMax) * stretchFraction * verticalFraction;
  return tau == 0.0 ? min(PHI_LIMIT_F, basePhi) : min(PHI_LIMIT_F, max(0.0, basePhi + tau));
}

Shape shapeOf(Line L, float userE) {
  float e = finiteStretch(lineStretch(L, userE));
  float tau = L.sigma;
  float p = uP;
  float height = e == 0.0 && tau == 0.0 ? L.H : raisedHeight(L, e, p);
  float D = length(L.d);
  vec2 n = vec2(0.0);
  float sn = 0.0;
  float cs = 1.0;
  if ((e > 0.0 || tau != 0.0) && D > 0.0) {
    n = vec2(-L.d.y / D, L.d.x / D);
    if (n.y < 0.0) n = -n;
    float phi = archPhi(e, tau, n.y);
    sn = sin(phi);
    cs = cos(phi);
  }
  return Shape(height, n, sn, cs);
}

vec3 pointOf(Line L, Shape S, int i, vec4 box, float maxZ) {
  if (i == 0) return vec3(L.a, 0.0);
  if (i == NP - 1) return vec3(L.a + L.d, 0.0);
  float u = float(i) / float(NP - 1);
  float h = S.height * profileOf(u, uP);
  float sideways = h * S.sn;
  return vec3(L.a + L.d * u + S.n * sideways, h * S.cs);
}

float modelBound(Line L, out vec4 box) {
  return looseBound(L, box);
}
void packShape(Shape S, float e, out vec4 s0, out vec4 s1, out vec4 s2) {
  s0 = vec4(S.height, S.n, S.sn);
  s1 = vec4(S.cs, 0.0, 0.0, 0.0);
  s2 = vec4(0.0, 0.0, 0.0, e);
}
Shape unpackShape(vec4 a, vec4 b, vec4 c) {
  return Shape(a.x, a.yz, a.w, b.x);
}
`,hs=ps;function gs(e){return e===`wire`?ls:`${cs}${us}${e===`bezier`?ds:e===`catenary`?fs:ms}`}var _s=.1,vs=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function ys(e,t){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
ivec2 texAt(int i) {
  return ivec2(i & ${e}, i >> ${t});
}
uniform int uCount;
// P334(issue #648): 糸 1 本の点の数(頁の threadPoints。2 以上)。形の源と点ごと・線ごとの pass が読む。
uniform int uNP;
#define NP uNP
int texelIndex() {
  return (int(gl_FragCoord.y) << ${t}) + int(gl_FragCoord.x);
}
`}var bs=(e,t)=>`${e}
${t}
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
  float maxZ = modelBound(lineOf(line), box);
  outBox = box;
  outZ = vec4(maxZ, 0.0, 0.0, 0.0);
}`,xs=`
uniform highp sampler2D uBoxes;
uniform highp sampler2D uBoxZ;
vec4 boxOf(int line) {
  return texelFetch(uBoxes, texAt(line), 0);
}
float maxZOf(int line) {
  return texelFetch(uBoxZ, texAt(line), 0).x;
}
`,Ss=`
#define KMAX 32
float knotMid(float a, float b) {
  return a <= 0.0 ? b / 4.0 : (a + b) / 2.0;
}
`,Cs=e=>`${e}
${Ss}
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
}`,ws=(e,t)=>`${e}
${t}
${xs}
${Ss}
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
}`,Ts=e=>`${e}
${Ss}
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
    if (er[i] > ${_s.toFixed(1)}) candidates += 1;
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
    if (er[t] > ${_s.toFixed(1)} && m == candidates) {
      chosen = true;
    } else if (er[t] > ${_s.toFixed(1)}) {
      int rank = 0;
      for (int i = 0; i < KMAX; i += 1) {
        if (er[i] > ${_s.toFixed(1)} && (er[i] > er[t] || (er[i] == er[t] && i < t))) rank += 1;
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
}`,Es=e=>`${e}
${Ss}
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
}`,Ds=(e,t)=>`${e}
${t}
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
  packShape(shapeOf(lineOf(line), e), e, s0, s1, s2);
}`,Os=(e,t)=>`${e}
${t}
${xs}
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
  Shape S = unpackShape(a, b, c);
  outValue = vec4(pointOf(lineOf(line), S, i, boxOf(line), maxZOf(line)), 0.0);
}`,ks=(e,t)=>`${e}
${t}
${xs}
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
}`,As=e=>`${e}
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
}`,js=(e,t)=>`${e}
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
}`,Ms=e=>`${e}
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
}`,Ns=(e,t)=>`${e}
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
}`,Ps=(e,t)=>`${e}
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
}`,Fs=e=>`${e}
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
}`,Is=e=>`${e}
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
}`,Ls=e=>`${e}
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
}`,Rs=(e,t)=>`${e}
uniform highp sampler2D uPerm;
uniform int uRow0;
out vec4 outValue;
void main() {
  int i = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  outValue = i >= 0 && i < uCount ? texelFetch(uPerm, texAt(i), 0) : vec4(0.0);
}`,zs=(e,t)=>`${e}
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
}`,Bs=e=>`${e}
uniform highp sampler2D uSrc;
out vec4 outValue;
void main() {
  int i = texelIndex();
  outValue = i < uCount ? texelFetch(uSrc, texAt(i), 0) : vec4(0.0);
}`,Vs=[`bound`,`knotErr`,`solve`,`shape`,`probe`];function Hs(e,t){let n=e.createProgram();if(!n)return null;let r=[];for(let[i,a]of[[e.VERTEX_SHADER,vs],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(i);if(!t)break;e.shaderSource(t,a),e.compileShader(t),r.push(t),e.attachShader(n,t)}if(r.length!==2){for(let t of r)e.deleteShader(t);return e.deleteProgram(n),null}return e.linkProgram(n),{program:n,shaders:r}}function Us(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;if(!i){let t=e.getShaderInfoLog(r[1])??e.getProgramInfoLog(n);console.error(`stretchGpu: shader の compile に失敗`,t)}for(let t of r)e.deleteShader(t);if(!i)return e.deleteProgram(n),null;let a=new Map;return{program:n,loc:t=>(a.has(t)||a.set(t,e.getUniformLocation(n,t)),a.get(t)??null)}}function Ws(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`)||e.getParameter(e.MAX_DRAW_BUFFERS)<8||e.getParameter(e.MAX_COLOR_ATTACHMENTS)<8)return null;let r=Math.log2(t);if(!Number.isInteger(r))return null;let i=ys(t-1,r),a=e=>{let t=gs(e);return{bound:bs(i,t),knotErr:ws(i,t),solve:Ds(i,t),shape:Os(i,t),probe:ks(i,t)}},o={knotInit:Cs(i),knotSplit:Ts(i),knotFinal:Es(i),pack:As(i),baseLines:js(i,n),shadow:Ms(i),zpack:Ns(i,r),tops:Ps(i,r),reduce:Fs(i),keys:Is(i),sort:Ls(i),copy:Rs(i,r),knotWrite:zs(i,r),copyInput:Bs(i)},s=e.getExtension(`KHR_parallel_shader_compile`)!==null||Dt(e),c=new Map,l=!1,u=()=>{if(!l){l=!0;for(let t of Object.keys(o))c.set(t,Hs(e,o[t]))}},d=new Map,f=new Set,p=t=>{if(u(),f.has(t))return;f.add(t);let n=a(t);for(let r of Vs)c.set(`${r}:${t}`,Hs(e,n[r]))},m=t=>{let n=c.get(t);c.delete(t),d.set(t,n?Us(e,n):null)},h=(e,t)=>!e.includes(`:`)||e.endsWith(`:${t}`),g=t=>{p(t);let n=!1;for(let[r,i]of[...c])h(r,t)&&(i&&s&&!Pt(e,i.program)?n=!0:m(r));return!n},_=`wire`,v=e=>{u();let t=Vs.includes(e)?`${e}:${_}`:e;t!==e&&p(_),c.has(t)&&m(t);let n=d.get(t);if(!n)throw Error(`stretchGpu: program ${t} を作れない`);return n},y=e.createFramebuffer(),b=e.createVertexArray();if(!y||!b)return null;let x=[...wi.edgeStats,...wi.hairPrecompute],S=x.map(t=>Ti(e,t)),C=e=>Math.max(1,Math.ceil(e/t)),w=()=>{let t=e.createTexture();if(!t)throw Error(`stretchGpu: texture を作れない`);return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},T=(n,r)=>{if(n&&n.rows>=r)return n;let i=n?.texture??w();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,t,r,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),{texture:i,rows:r}},E,D,O=0,k={},A=0,j,M=null,N,P=(t,n)=>{n.forEach(([n,r],i)=>{e.activeTexture(S[i]),e.bindTexture(e.TEXTURE_2D,r),e.uniform1i(t.loc(n),x[i])}),e.activeTexture(e.TEXTURE0)},F=t=>{for(let n=0;n<t;n+=1)e.activeTexture(S[n]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},I=new WeakMap,L=(t,n)=>{if(e.uniform1f(t.loc(`uPhiMax`),n.phiMax),e.uniform1f(t.loc(`uP`),n.p),n.model===`arch`&&n.archTable&&I.get(t)!==n.archTable){if(n.archTable.length!==hs*4)throw Error(`stretchGpu: アーチの長さの表の大きさが違う`);e.uniform4fv(t.loc(`uArchTable`),n.archTable),I.set(t,n.archTable)}e.uniform1f(t.loc(`uERef`),n.eRef),e.uniform1f(t.loc(`uTwist`),n.twist),e.uniform1f(t.loc(`uAlpha`),n.alpha),e.uniform1f(t.loc(`uBeta`),n.beta),e.uniform1f(t.loc(`uSmax`),n.smax),e.uniform1f(t.loc(`uLref`),n.lref),e.uniform1f(t.loc(`uUnit`),n.unit),e.uniform1i(t.loc(`uRatio`),+!!n.ratio)},R=(n,r,i=0,a)=>{e.bindFramebuffer(e.FRAMEBUFFER,y),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,t.texture,0,t.layer):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,t,0)}),e.drawBuffers(n.map((t,n)=>e.COLOR_ATTACHMENT0+n)),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let o=C(r);if(e.viewport(0,i,t,o),a){let n=Math.floor(a[0]/t),r=Math.ceil(a[1]/t);e.enable(e.SCISSOR_TEST),e.scissor(0,i+n,t,Math.max(1,r-n))}else e.disable(e.SCISSOR_TEST);e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,null,0,0):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,null,0)}),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},z=e=>{let t=k[e];if(!t)throw Error(`stretchGpu: ${e} が無い`);return t.texture},ee=(n,r,i)=>{let a=new Float32Array(t*i*4);return e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,r,t,i,e.RGBA,e.FLOAT,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),a},B=new Map,V=new Map,H=()=>{for(let{buffer:t}of B.values())e.deleteBuffer(t);B.clear(),V.clear()},te=(n,r,i,a)=>{let o=B.get(n);o&&e.deleteBuffer(o.buffer),B.delete(n),V.delete(n);let s=e.createBuffer();if(!s)throw Error(`stretchGpu: buffer を作れない`);let c=t*a*4;e.bindBuffer(e.PIXEL_PACK_BUFFER,s),e.bufferData(e.PIXEL_PACK_BUFFER,c*4,e.STREAM_READ),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,i,t,a,e.RGBA,e.FLOAT,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),B.set(n,{buffer:s,floats:c})},U=t=>{let n=V.get(t);if(n)return V.delete(t),n;let r=B.get(t);if(!r)throw Error(`stretchGpu: ${t} の写しを投げていない`);if(M)throw Error(`stretchGpu: ${t} の写しの終わりを見ていない`);let i=new Float32Array(r.floats);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,i),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(r.buffer),B.delete(t),i},ne=()=>{let e=B.keys().next();return!e.done&&(V.set(e.value,U(e.value)),!0)},re=(n,r,i)=>{let a=C(i*2);E=T(E,a),e.bindTexture(e.TEXTURE_2D,E.texture);let o=Math.floor(i*2/t),s=i*2-o*t;o>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,o,e.RGBA,e.FLOAT,r,0),s>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,o,s,1,e.RGBA,e.FLOAT,r,o*t*4),e.bindTexture(e.TEXTURE_2D,null),D=n,O=i},ie=()=>C(A),ae=0,oe=e=>{if(!Number.isInteger(e.points)||e.points<2)throw Error(`stretchGpu: 糸 1 本の点の数 ${e.points} は 2 以上の整数でない`);return e.points},W=()=>A*ae,se=(t,r)=>{if(!E||O!==t)throw Error(`stretchGpu: 線ごとの入力が無い`);A=t,j=r,ae=oe(r),_=r.model;let i=ie();k.in=T(k.in,C(t*2));for(let e of[`box`,`boxZ`,`sol0`,`sol1`,`sol2`,`keys`,`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`])k[e]=T(k[e],i);for(let e of[`kvA`,`kvB`,`kerr`])k[e]=T(k[e],C(t*32));k.center=T(k.center,C(W())),k.packed=T(k.packed,C(W()*3)),k.lines=T(k.lines,C(t*n));let a=v(`copyInput`);G(a),e.uniform1i(a.loc(`uCount`),t*2),P(a,[[`uSrc`,E.texture]]),R([z(`in`)],t*2),F(1)},G=t=>{e.useProgram(t.program),e.uniform1i(t.loc(`uNP`),ae)},K=e=>{let t=v(e);return G(t),j&&L(t,j),t},ce=(t,n)=>{let r=K(`bound`);e.uniform1i(r.loc(`uCount`),A),P(r,[[`uIn`,z(`in`)]]),R([z(`box`),z(`boxZ`)],A,0,[t,n]),F(1)},le=(t,n,r,i)=>{let a=A*32,o=[n*32,r*32],s=v(`knotInit`);G(s),e.uniform1i(s.loc(`uCount`),a),e.uniform1i(s.loc(`uSplit`),+!!i);let c=new Float32Array(16);c.set(Array.from(t).slice(0,16)),e.uniform1fv(s.loc(`uGrid`),c),e.uniform1i(s.loc(`uK`),Math.min(16,t.length));let l=`kvA`,u=`kvB`;if(R([z(l)],a,0,o),i)for(let t=0;t<32;t+=1){let t=K(`knotErr`);e.uniform1i(t.loc(`uCount`),a),P(t,[[`uIn`,z(`in`)],[`uBoxes`,z(`box`)],[`uBoxZ`,z(`boxZ`)],[`uKv`,z(l)]]),R([z(`kerr`)],a,0,o),F(4);let n=v(`knotSplit`);G(n),e.uniform1i(n.loc(`uCount`),a),P(n,[[`uKv`,z(l)],[`uErr`,z(`kerr`)]]),R([z(u)],a,0,o),F(2),[l,u]=[u,l]}let d=v(`knotFinal`);G(d),e.uniform1i(d.loc(`uCount`),A),P(d,[[`uKv`,z(l)]]),R([`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map(z),A,0,[n,r]),F(1)},q=(t,n)=>{let r=K(`solve`);e.uniform1i(r.loc(`uCount`),A),e.uniform1f(r.loc(`uE`),t),e.uniform1i(r.loc(`uKnot`),n),P(r,[[`uIn`,z(`in`)],[`uKnots`,z(`k${Math.max(0,n)>>2}`)]]),R([z(`sol0`),z(`sol1`),z(`sol2`)],A),F(2)},ue=()=>{let t=K(`shape`);e.uniform1i(t.loc(`uCount`),W()),P(t,[[`uIn`,z(`in`)],[`uBoxes`,z(`box`)],[`uBoxZ`,z(`boxZ`)],[`uSol0`,z(`sol0`)],[`uSol1`,z(`sol1`)],[`uSol2`,z(`sol2`)]]),R([z(`center`)],W()),F(6)},de=n=>{let r=v(`reduce`);k.boxes=T(k.boxes,1);for(let i of[0,1]){let a=z(`center`),o=W(),s=0;for(;;){let c=Math.ceil(o/16);if(G(r),e.uniform1i(r.loc(`uSrcCount`),o),e.uniform1i(r.loc(`uMax`),i),P(r,[[`uSrc`,a]]),c>1){let t=`red${i}${s}`;k[t]=T(k[t],C(c)),e.uniform1i(r.loc(`uCount`),c),e.uniform1i(r.loc(`uOutBase`),0),R([z(t)],c),F(1),a=z(t),o=c,s=1-s;continue}let l=2*n+i;e.uniform1i(r.loc(`uCount`),1),e.uniform1i(r.loc(`uOutBase`),l),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,z(`boxes`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.colorMask(!0,!0,!0,!0),e.viewport(0,0,t,1),e.enable(e.SCISSOR_TEST),e.scissor(l,0,1,1),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1);break}}},fe=()=>{let e=1;for(;e<A;)e*=2;return e},J=()=>C(A),pe=(n,r,i)=>{let a=v(`keys`);G(a),e.uniform1i(a.loc(`uCount`),A),e.uniform3f(a.loc(`uViewRow`),i[2],i[6],i[10]),P(a,[[`uCenter`,z(`center`)]]),R([z(`keys`)],A),F(1);let o=fe();k.permA=T(k.permA,C(o)),k.permB=T(k.permB,C(o));let s=v(`sort`);G(s),e.uniform1i(s.loc(`uCount`),o),e.uniform1i(s.loc(`uLines`),A),e.uniform1i(s.loc(`uInit`),1),R([z(`permA`)],o),e.uniform1i(s.loc(`uInit`),0);let c=`permA`,l=`permB`;for(let t=2;t<=o;t*=2)for(let n=t/2;n>=1;n/=2)G(s),e.uniform1i(s.loc(`uStage`),t),e.uniform1i(s.loc(`uStep`),n),P(s,[[`uPerm`,z(c)],[`uKeys`,z(`keys`)],[`uIn`,z(`in`)]]),R([z(l)],o),F(3),[c,l]=[l,c];let u=J();k.orders=T(k.orders,u*r);let d=v(`copy`);G(d),e.uniform1i(d.loc(`uCount`),A),e.uniform1i(d.loc(`uRow0`),n*u),P(d,[[`uPerm`,z(c)]]),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,z(`orders`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.viewport(0,n*u,t,u),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1)},Y=()=>C(Math.ceil(W()/4));return{setInputs:re,inputsOwner:()=>D,programsReady:g,warm:p,begin:se,bound:ce,knots:le,solve:q,shape:ue,reduceBox:de,sort:pe,pack:(t,r,i,a,o)=>{let s=v(`pack`);G(s),e.uniform1i(s.loc(`uCount`),W()*3),P(s,[[`uCenter`,z(`center`)]]),R([z(`packed`)],W()*3),F(1);let c=v(`baseLines`);G(c),e.uniform1i(c.loc(`uCount`),A*n),e.uniform1f(c.loc(`uTuck`),t),P(c,[[`uPacked`,z(`packed`)]]),R([z(`lines`)],A*n),F(1);let l=v(`shadow`);G(l),e.uniform1i(l.loc(`uCount`),W()),e.uniform2f(l.loc(`uLightDir`),r.x,r.y),e.uniform1f(l.loc(`uTanElevation`),r.tanElevation),P(l,[[`uCenter`,z(`center`)]]),R([{texture:i.texture,layer:i.layer}],W()),F(1);let u=Y(),d=ie();k.z=T(k.z,u*o),k.tops=T(k.tops,d*o);let f=v(`zpack`);G(f),e.uniform1i(f.loc(`uCount`),Math.ceil(W()/4)),e.uniform1i(f.loc(`uPoints`),W()),e.uniform1i(f.loc(`uRow0`),a*u),P(f,[[`uCenter`,z(`center`)]]),R([z(`z`)],Math.ceil(W()/4),a*u),F(1);let p=v(`tops`);G(p),e.uniform1i(p.loc(`uCount`),A),e.uniform1i(p.loc(`uRow0`),a*d),P(p,[[`uCenter`,z(`center`)]]),R([z(`tops`)],A,a*d),F(1)},basePoints:()=>z(`packed`),baseLines:()=>z(`lines`),writeKnots:(t,n,r)=>{let i=v(`knotWrite`);G(i);let a=A*r;e.uniform1i(i.loc(`uCount`),a),e.uniform1i(i.loc(`uRow0`),n),e.uniform1i(i.loc(`uLayers`),r),P(i,[`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map((e,t)=>[`uKnot${t}`,z(e)])),R([t],a,n),F(8)},fence:()=>{M&&e.deleteSync(M),M=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},fenceDone:()=>{if(!M)return!0;let t=e.getSyncParameter(M,e.SYNC_STATUS)===e.SIGNALED;return t&&(e.deleteSync(M),M=null),t},pullNext:ne,stageBoxes:()=>te(`boxes`,z(`boxes`),0,1),stageKnots:()=>{let e=ie();for(let t=0;t<8;t+=1)te(`k${t}`,z(`k${t}`),0,e)},stageOrders:e=>te(`orders`,z(`orders`),0,J()*e),stageZ:e=>{te(`z`,z(`z`),0,Y()*e),te(`tops`,z(`tops`),0,ie()*e)},readBoxes:e=>{let t=U(`boxes`),n=new Float32Array(6*e);for(let r=0;r<e;r+=1)for(let e=0;e<3;e+=1)n[6*r+e]=t[2*r*4+e],n[6*r+3+e]=t[(2*r+1)*4+e];return n},readKnots:()=>{let e=new Float32Array(A*32);for(let t=0;t<8;t+=1){let n=U(`k${t}`);for(let r=0;r<A;r+=1)for(let i=0;i<4;i+=1)e[r*32+4*t+i]=n[r*4+i]}return e},readOrders:e=>{let n=J(),r=U(`orders`),i=[];for(let a=0;a<e;a+=1){let e=new Int32Array(A),o=a*n*t;for(let t=0;t<A;t+=1)e[t]=Math.round(r[(o+t)*4]);i.push(e)}return i},readZ:e=>{let n=Y(),r=ie(),i=W(),a=U(`z`),o=new Float32Array(i*e);for(let r=0;r<e;r+=1)o.set(a.subarray(r*n*t*4,r*n*t*4+i),r*i);let s=U(`tops`),c=new Float32Array(A*e);for(let n=0;n<e;n+=1){let e=n*r*t;for(let t=0;t<A;t+=1)c[n*A+t]=s[(e+t)*4]}return{z:o,tops:c}},takeOrders:()=>{let e=z(`orders`);return k.orders=void 0,e},orderRows:J,probe:(n,r,i,a)=>{if(!E||O!==a)throw Error(`stretchGpu: 線ごとの入力が無い`);let o={count:A,wire:j,points:ae,model:_,in:k.in,box:k.box,boxZ:k.boxZ};A=a,j=i,ae=oe(i),_=i.model,k.in=T(k.probeIn,C(a*2)),k.box=T(k.probeBox,ie()),k.boxZ=T(k.probeBoxZ,ie());try{let i=v(`copyInput`);G(i),e.uniform1i(i.loc(`uCount`),a*2),P(i,[[`uSrc`,E.texture]]),R([z(`in`)],a*2),F(1),ce(0,a);let o=n.length;N=T(N,C(o));let s=new Float32Array(t*C(o)*4);n.forEach((e,t)=>{s[t*4]=e,s[t*4+1]=r[t]}),e.bindTexture(e.TEXTURE_2D,N.texture),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,C(o),e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null);let c=o*ae;k.probeOut=T(k.probeOut,C(c));let l=K(`probe`);e.uniform1i(l.loc(`uCount`),c),P(l,[[`uIn`,z(`in`)],[`uBoxes`,z(`box`)],[`uBoxZ`,z(`boxZ`)],[`uProbe`,N.texture]]),R([z(`probeOut`)],c),F(4);let u=ee(z(`probeOut`),0,C(c)),d=new Float32Array(c*3);for(let e=0;e<c;e+=1)for(let t=0;t<3;t+=1)d[e*3+t]=u[e*4+t];return d}finally{k.probeIn=k.in,k.probeBox=k.box,k.probeBoxZ=k.boxZ,k.in=o.in,k.box=o.box,k.boxZ=o.boxZ,A=o.count,j=o.wire,ae=o.points,_=o.model}},end:()=>{for(let t of Object.keys(k)){if(t===`orders`)continue;let n=k[t];n&&e.deleteTexture(n.texture),k[t]=void 0}M&&=(e.deleteSync(M),null),H()}}}var Gs=.7,Ks=.75,qs=1.5,Js=.1,Ys=Math.SQRT1_2;function Xs(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}var Zs=5,Qs=1e6,$s=4294967295,ec=1024,{mask:tc,shift:nc}=Ln(ec),rc=4,ic=1.5,ac=e=>Number.isInteger(e)?`${e}.0`:String(e),oc=`
bool needleGateOfLine(int line, int k, vec3 c, float reach, out vec4 plane) {
  plane = vec4(0.0);
  if (!(reach > 0.0)) return false;
  int lt = ${Zs} * line + 2;
  vec4 info = texelFetch(uLines, ivec2(lt & ${tc}, lt >> ${nc}), 0);
  if (!(info.w > 0.5) || !(info.x > 0.0)) return false;
  int pt = lt + 1 + k;
  plane = texelFetch(uLines, ivec2(pt & ${tc}, pt >> ${nc}), 0);
  if (!(dot(plane.zw, plane.zw) > 0.5)) return false;
  vec2 rel = c.xy - plane.xy;
  float h = -dot(rel, plane.zw);
  return h < reach && h > -2.0 * reach && abs(rel.x * plane.w - rel.y * plane.z) < 2.0 * reach;
}

// 点の実効の半径 r からの門の届き(管・帯・ガラスで同じ)。
float needleReach(float r) {
  return r * ${ac(1.0001)};
}

// 世界の点が面の外(端の外の向き)へ出た量(> 0 なら針の点の外)。
float beyondFace(vec4 plane, vec3 world) {
  return dot(world.xy - plane.xy, plane.zw);
}
`,sc=0,cc=1,lc=2,uc=3,dc=4,fc=5,pc=7,mc=`
vec4 fetchPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${tc}, texel >> ${nc}), 0);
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
  int lt = ${Zs} * tuckLineOf(q) + 2;
  vec4 lineEnds = texelFetch(uLines, ivec2(lt & ${tc}, lt >> ${nc}), 0);
  float total = lineEnds.z - lineEnds.y >= 1.5 ? lineEnds.x : 0.0;
  float back = total - arc;
  return arc <= back ? vec3(arc, 1.0, total) : vec3(back, -1.0, total);
}

// P212・P239: 潜りの区間の長さ tuckSpan と量 tuckDrop(1 か所の GLSL。毛の値の GLSL と共有)。
${fi}
// P212: 潜りの区間の接線の傾きの sin(|drop′| = r·p(1 − s)^(p−1)·6t(1 − t) / span)。frames.ts の tuckSine と同じ式。
float tuckSine(float d, float r, float len) {
  if (!(len > 0.0) || !(r > 0.0) || !(d < len)) return 0.0;
  float t = max(d, 0.0) / len;
  float slope = r * ${ac(4)} * pow(1.0 - t * t * (3.0 - 2.0 * t), ${ac(3)}) * 6.0 * t * (1.0 - t) / len;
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
      int lt = ${Zs} * tuckLineOf(q) + 2;
      if (texelFetch(uLines, ivec2(lt & ${tc}, lt >> ${nc}), 0).x > 0.0) mq = mq < 0.0 ? -1.0 : 1.0;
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
`,hc=`#version 300 es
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
// P212(issue #413): 線の表(線ごとに 3 texel。3 つ目 = (線の中心線の 3 次元の弧長の全長, 頭の点の番号, 尾の点の番号, 0))と、糸の端の潜りの比(r に対する。0 = 切)。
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

${mc}
// P289: strip の頂点の番号(点 = v / 2、側 = v % 2)。uRemapP > 0 なら頂点の番号 id は三角形の列の番号。
int stripVertex(int id) {
  if (uRemapP <= 0) return id;
  int tri = id / 3;
  int c = id - tri * 3;
  int per = 2 * uRemapP - 2;
  int j = tri / per;
  int local = tri - j * per + c;
  int line = int(texelFetch(uOrderTex, ivec2(j & ${tc}, (j >> ${nc}) + uOrderRow0), 0).r + 0.5);
  return 2 * (line * uRemapP + (local >> 1)) + (local & 1);
}

// P125・P234: 影の帯の式(光源の像の半幅・半影の箱の半幅・帯の半幅と曲がりの内側の抑え)。src/render/shadowBand.ts の
// SHADOW_BAND_GLSL をそのまま埋める(毛の影の VS と 1 か所の式)。
${xn}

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
${oc}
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
  if (uMode == ${cc}) {
    int k = gl_VertexID;
    vec2 corner = vec2((k == 0 || k == 2) ? -1.0 : 1.0, k < 2 ? -1.0 : 1.0);
    gl_Position = clipOf(vec3(uPlane.xy + corner * uPlane.z, 0.0));
    return;
  }
  if (uMode == ${lc} || uMode == ${pc}) {
    int sv = stripVertex(gl_VertexID);
    int p = sv >> 1;
    float side = (sv & 1) == 0 ? 1.0 : -1.0;
    vec4 s = texelFetch(uShadowPoints, ivec2(p & ${tc}, p >> ${nc}), 0);
    float r = effectiveRadius(vec3(s.xy, 0.0));
    float shadowZ = fetchPoint(p * 3).z;
    // P125・P130: 帯の前後の点(線の端では自分。CPU の packShadow の法線と、集光の縁の均しと同じ選び)。
    float shadowMark = fetchPoint(p * 3 + 2).w;
    int shadowPrev = shadowMark < 0.0 ? p : p - 1;
    int shadowNext = shadowMark > 0.0 ? p : p + 1;
    vec2 shadowA = texelFetch(uShadowPoints, ivec2(shadowPrev & ${tc}, shadowPrev >> ${nc}), 0).xy;
    vec2 shadowC = texelFetch(uShadowPoints, ivec2(shadowNext & ${tc}, shadowNext >> ${nc}), 0).xy;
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
  if (uMode == ${fc}) {
    // P87: 画面いっぱいの三角形(影の被覆の最大で、影の色を 1 度だけ混ぜる)。
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  bool ribbon = uMode == ${dc};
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
  // P212(issue #413): 糸の端の潜り(中心線を下ろし、端の沈めを潜りの傾きの接線で取り直す)。切・区間の外では何も変えない。
  // 環の向き(t・u)は潜りで傾けない(中心だけを下ろし、環は元の向きのまま立てる)。潜りの急な下りで環を傾けると、外周が針の点の
  // 外へ倒れ、面へ寄せると布より高い薄い壁が胴と離れて孤立した画素になった(解像度)。集光・影の接線は潜りの傾きのまま(tuckFrame)。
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
    // 届きは環と同じ r(中心が面から r より遠い点は畳まない。解像度では帯の幅が世界の単位で大きく、r + 帯の幅 を届きにすると
    // 端から遠い弧の帯まで畳んで孤立した画素を作った。帯の幅の分のはみ出しは AA の裾)。
    vec3 sidePoint = tuckClampEnd(p, center, needleReach(r), sideBase, r, t);
    vec3 world = sidePoint + (r + fringe) * eyeDir;
    vAcrossPx = (side * (r + fringe) + dot(sidePoint - sideBase, across)) * px;
    if (mark != 0.0 && px > 0.0) {
      // P220(issue #429): 線の端の点の帯の 2 頂点を、軸の外向きに画面で ${ac(qs)} px 延ばす(断片が生まれるのは画素の中心が
      // strip の内の画素だけなので、端の面が画素の中を通る画素にも断片を作る。延ばした分は FS の端の面の被覆が 0 にする)。
      // 交点の判定・端の面(vSegment・vEndFace)は延ばす前のまま。延ばす向きは軸の画面の写しの長さで割り、画面で一定の幅にする。
      vec2 alongScreen = screenOf(world + t / px) - screenOf(world);
      float alongPx = length(alongScreen);
      world += outward * (${ac(qs)} / max(alongPx, ${ac(Js)})) * (t / px);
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
  vNormal = uMode == ${uc} ? outward * t : n;
  vWorld = world;
  vHeight = world.z;
}`,gc=`  float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN));
  float ply = 1.0 - uPly.x * uPly.z * plyWave;
  outColor = vec4(shadeThread(N, T, V, ply) * alpha, alpha);`,_c={wave:0,notch:1,scallop:2},vc=`// P110: 溝の凹凸: (溝の深さ plyGain, 溝の形 0 なだらか・1 切れ込み・2 丸い膨らみ, 切れ込みの幅, 未使用)。
uniform vec4 uPlyNormal;
// P208: 継ぎ目からの位置 t ≤ x(1 周 = 1)のうち、周の中の区間 [start, start + width) に入る長さ(x について単調・連続)。
// 区間 [a, b] に入る長さは plyRun(b, …) − plyRun(a, …)。
float plyRun(float x, float start, float width) {
  return floor(x) * width + clamp(fract(x) - start, 0.0, width);
}
`,yc=`0.001`,bc=`  float plyStep = 6.28318530718 * (fwidth(vArc) / max(uPly.y, 1e-6) + abs(uPly.w) * fwidth(vAcrossPx) / max(vRadiusPx, 1e-6));
`,xc=`2.0`,Sc=`  float plyPhase = 6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN);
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
    float plyHalfU = 0.5 * max(plyStep, ${yc}) / 6.28318530718;
    float plyU0 = fract(plyPhase / 6.28318530718 - 0.25);
    float plyA = plyU0 - plyHalfU;
    float plyB = plyU0 + plyHalfU;
    float plyUp = clamp((plyRun(plyB, 0.0, plyWidth) - plyRun(plyA, 0.0, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0);
    float plyDown = clamp((plyRun(plyB, 1.0 - plyWidth, plyWidth) - plyRun(plyA, 1.0 - plyWidth, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0 - plyUp);
    float plyFlat = 1.0 - plyUp - plyDown;
    float plyTilt = clamp(plyAmp * plyRise, -${xc}, ${xc});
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
  float plyTilt = clamp(plyAmp * plySlopeH, -${xc}, ${xc});
  N = normalize(N - plyTilt * grooveDir);
  outColor = vec4(shadeThread(N, T, V, 1.0) * alpha, alpha);`,Cc=(e,t=!1,n=!1)=>`#version 300 es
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
${n?vc:``}uniform vec4 uEye;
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
${Gt}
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

${Sn}

void main() {
#ifdef RIBBON_DEPTH
  gl_FragDepth = gl_FragCoord.z;
#endif
${n?bc:``}  if (uMode == ${cc}) {
    outColor = vec4(0.0);
    return;
  }
  // P106: 被覆(edgeCoverage)は、使う所(影の帯・縁の帯)でだけ求める(管・蓋は使わない)。uMode は uniform なので、
  // 分岐の中の dFdx も画素の組でそろう。
  if (uMode == ${lc}) {
    float coverage = shadowCoverage();
    if (uShadowPiece.z > 0.5) coverage *= min(1.0, vBlurPx);
    // 影の暗さ × 被覆を alpha だけに出す(MAX で、画素ごとに被覆の最大を残す)。
    // P104: discard しない(被覆 0 は MAX で効かない。管・蓋と同じ program の深さの検査を後回しにしない)。
    outColor = vec4(0.0, 0.0, 0.0, uShadowColor.a * max(coverage, 0.0));
    return;
  }
  if (uMode == ${pc}) {
    float coverage = shadowCoverage();
    // 布の色の上で、影の色を「濃さ × 被覆」の割合で混ぜた色。被覆が大きいほど影の色へ単調に寄るので、重なる帯を MIN(影が布より
    // 暗いとき)か MAX(明るいとき)で合わせると、画素ごとに被覆の最大の 1 度だけの混ぜになる(重なっても 2 度は暗くならない)。
    outColor = vec4(mix(uCloth, uShadowColor.rgb, uShadowColor.a * max(coverage, 0.0)), 1.0);
    return;
  }
  if (uMode == ${fc}) {
    outColor = vec4(uShadowColor.rgb, uFillAlpha);
    return;
  }
  bool ribbon = uMode == ${dc};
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
    vec4 head = texelFetch(uLines, ivec2((${Zs} * line) & ${tc}, (${Zs} * line) >> ${nc}), 0);
    vec4 tail = texelFetch(uLines, ivec2((${Zs} * line + 1) & ${tc}, (${Zs} * line + 1) >> ${nc}), 0);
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
        (endBitsF & 1) != 0 ? -dot(axisNear - vSegment0, vSegmentTangent0) : ${ac(-1e6)},
        (endBitsF & 2) != 0 ? dot(axisNear - vSegment1, vSegmentTangent1) : ${ac(-1e6)},
        (endBitsF & 4) != 0 ? dot(axisNear.xy - vEndFace0.xy, vEndFace0.zw) : ${ac(-1e6)},
        (endBitsF & 8) != 0 ? dot(axisNear.xy - vEndFace1.xy, vEndFace1.zw) : ${ac(-1e6)}) / max(endLength, vec4(1e-9));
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
          (endBitsF & 1) != 0 ? -dot(surface - vSegment0, vSegmentTangent0) : ${ac(-1e6)},
          (endBitsF & 2) != 0 ? dot(surface - vSegment1, vSegmentTangent1) : ${ac(-1e6)},
          (endBitsF & 4) != 0 ? dot(surface.xy - vEndFace0.xy, vEndFace0.zw) : ${ac(-1e6)},
          (endBitsF & 8) != 0 ? dot(surface.xy - vEndFace1.xy, vEndFace1.zw) : ${ac(-1e6)}) / max(endLength, vec4(1e-9));
        if (any(greaterThanEqual(endPx, vec4(${ac(Ys)})))) discard;
        if (any(greaterThan(endPx, vec4(${ac(-Ys)})))) {
          vec2 acrossDir = length(acrossGrad) > 1e-6 ? normalize(acrossGrad) : vec2(1.0, 0.0);
          vec2 axisDir0 = axisGradLength0 > 1e-12 ? vAxisGrad0 / axisGradLength0 : vec2(1.0, 0.0);
          vec2 axisDir1 = axisGradLength1 > 1e-12 ? vAxisGrad1 / axisGradLength1 : vec2(1.0, 0.0);
          vec4 dirSign = sign(vEndScale);
          float nearFace = ${ac(-Ys)};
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
${n?Sc:gc}
}`,wc=`vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float diffuse = max(0.0, dot(N, uLight));
  float brightness = uShading.x + uShading.y * diffuse;
  return uColor * brightness * ply;
}`,Tc=`uniform vec4 uSilk;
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
}`,Ec=`uniform vec3 uRubber;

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
}`,Dc=Cc(wc),Oc=`#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}`,kc=Cc(Tc),Ac=Cc(wc,!0),jc=Cc(Tc,!0),Mc=Cc(Ec),Nc=Cc(Ec,!0),Pc=3,Fc=.25,Ic=1.42,Lc=`#version 300 es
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
  return texelFetch(uWin, ivec2(i & ${tc}, i >> ${nc}), 0);
}

void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  int k = int(winAt(${Pc} * slot + 1).z + 0.5);
  vec4 a0 = winAt(${Pc} * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(${Pc} * k + ${Pc});
  float h = max(a0.z, a1.z) + ${Ic.toFixed(2)};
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
}`,Rc=`#version 300 es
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
// 溝の凹凸: (溝の深さ, 溝の形, 切れ込みの幅, 1 = 溝の凹凸)。
uniform vec4 uPlyNormal;
// ガラス: (色の濃さ tint, 縁の冪, 映り込み, 照りの強さ)。
uniform vec4 uGlass;
// ガラス: (照りの鋭さ, 屈折率 η, 線の数, P120: shift の形のずれの角 rad。trt では 0)。
uniform vec4 uGlassB;
// P118(issue #213、計画 c9 の D6): 分光 (Δη, 内の照りの強さ, 幅, P120: 1 = shift の形・0 = trt の形)。
uniform vec4 uGlassC;
flat in int vSegment;
layout(location = 0) out vec4 outAbsorb;
layout(location = 1) out vec4 outReflect;

vec4 winAt(int i) {
  return texelFetch(uWin, ivec2(i & ${tc}, i >> ${nc}), 0);
}

vec4 pointAt(int i) {
  return texelFetch(uPoints, ivec2(i & ${tc}, i >> ${nc}), 0);
}

bool lastPoint(vec4 texel0) {
  return (int(texel0.w + 0.5) & 1) == 1;
}

${oc}
// P212・P229(issue #413・#446): 交点 entry が、交点の区間 (i, j)(点・端の球なら i = j)の線の端の針の点の面の外にあるか。
// 門と面は管の VS・縁の帯と同じ needleGateOfLine: 中心は潜りと端の沈めの後の軸の点(窓の texel 2 の xyz。管の VS の center・
// axisAt と同じ点)、届きは needleReach(実効の半径。帯と同じく区間の後の点 j の r)。i か j の中心が門の内の端の面で切る。
bool beyondNeedle(int i, int j, vec3 entry) {
  int line = int(pointAt(3 * i + 1).w + 0.5) >> 1;
  vec4 ci = winAt(${Pc} * i + 2);
  vec4 cj = winAt(${Pc} * j + 2);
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
  vec4 k0 = winAt(${Pc} * k);
  int code = int(k0.w + 0.5);
  vec4 k1 = (code & 1) == 1 ? k0 : winAt(${Pc} * k + ${Pc});
  // 自分の区間で d > r(t) + 0.71 なら捨てる(布の下・被覆 0 も discard に統一)。
  if (reachGap(k0, k1, q) > 0.0) discard;
  vec4 range = winAt(${Pc} * k + 1);
  int lo = int(range.x + 0.5);
  int hi = int(range.y + 0.5);
  // P139(issue #255): 画素の持ち主は、この線の区間のうち画素が r(t) + 0.71 の内に入る区間の番号の最小。持ち主でない
  // fragment は、安い距離の判定だけで捨てる(重い窓の loop を、区間の長方形の重なりの数だけ回さない)。値は D2 により
  // どの区間の fragment でも同じなので、持ち主が描いても先着が描いても画素は変わらない。画素に入る 2 つの区間は互いの窓に
  // 入る(中点の距離 ≤ 半長 + r + 0.71 の和)ので、持ち主の候補は窓の [lo, k) を見れば足りる。深さの NOTEQUAL は残す。
  // 近い区間ほど画素に入りやすいので、k − 1 から lo へ向けて見る(「k より小さい番号で入るものがあるか」は向きに依らない)。
  for (int j = k - 1; j >= lo; j--) {
    vec4 a = winAt(${Pc} * j);
    vec4 b = lastPoint(a) ? a : winAt(${Pc} * j + ${Pc});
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
  vec4 aNext = winAt(${Pc} * lo);
  vec4 paNext = winAt(${Pc} * lo + 2);
  for (int j = lo; j <= hi; j++) {
    vec4 a = aNext;
    vec4 pa = paNext;
    bool jLast = lastPoint(a);
    vec4 b = jLast ? a : winAt(${Pc} * j + ${Pc});
    vec4 pb = jLast ? pa : winAt(${Pc} * j + ${Pc} + 2);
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
  vec4 m0 = winAt(${Pc} * m);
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
    vec4 ae = winAt(${Pc} * hitPoint + 2);
    rw = ae.w;
    entry = origin + hitAlong * ray;
    axisPoint = ae.xyz;
    T = pointAt(3 * hitPoint + 1).xyz;
    arc = pointAt(3 * hitPoint).w;
    bool isLast = lastPoint(winAt(${Pc} * hitPoint));
    bool isFirst = hitPoint == 0 || lastPoint(winAt(${Pc} * hitPoint - ${Pc}));
    if (isFirst && isLast) {
      capWhole = true;
    } else if (isFirst || isLast) {
      vec3 inner = winAt(${Pc} * (isLast ? hitPoint - 1 : hitPoint + 1) + 2).xyz;
      capOut = dot(T, ae.xyz - inner) < 0.0 ? -T : T;
    }
  } else if (hitSegment >= 0) {
    vec4 a0 = winAt(${Pc} * hitSegment + 2);
    vec4 a1 = winAt(${Pc} * hitSegment + ${Pc} + 2);
    rw = mix(a0.w, a1.w, hitT);
    entry = origin + hitAlong * ray;
    axisPoint = mix(a0.xyz, a1.xyz, hitT);
    T = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitSegment + 4).xyz, hitT);
    arc = mix(pointAt(3 * hitSegment).w, pointAt(3 * hitSegment + 3).w, hitT);
  } else if (endPoint >= 0) {
    // 端: 点を中心にした半径 r の球と視線の交点(目に近い方)。T・弧長・r はその点のもの。
    vec4 ae = winAt(${Pc} * endPoint + 2);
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
    vec4 a0 = winAt(${Pc} * m + 2);
    vec4 a1 = winAt(${Pc} * m + ${Pc} + 2);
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
  int needleJ = hitPoint >= 0 || endPoint >= 0 && hitSegment < 0 || lastPoint(winAt(${Pc} * needleI)) ? needleI : needleI + 1;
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
    float plyTilt = clamp(uPly.x * uPly.z * uPlyNormal.x * plySlopeH, -${xc}, ${xc});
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
  // P118(D6): 内の照り(TRT。円柱の中で 1 回反射して戻る光)。軸に垂直な面へ V・L・N を射影し、
  // 衝突係数 h = sin γi、光へ向かう方位 2γi − 4γt(sin γt = h / η_c)を channel ごとの η_c でずらす。1 次の照りは白のまま。
  vec3 second = vec3(0.0);
  if (uGlassC.y != 0.0 && uGlassC.w > 0.5) {
    // P120(issue #217、c7 の D6 の形): 内の照りの山を断面の向き(T × N)に角 shift だけずらし、R・G・B で
    // shift − Δ・shift・shift + Δ(Δ = 分光を rad として読む)。山は halfway との角の Gauss(幅 = 内の照りの幅)。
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
}`,zc=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,Bc=`#version 300 es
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
}`,Vc=`precision highp sampler2D;
`,Hc=`    vBlurPx = blurPx;
    return;
  }`,Uc=(()=>{if(hc.split(Vc).length!==2||hc.split(Hc).length!==2)throw Error(`mesh: the caustic vertex shader anchors are missing`);return hc.replace(Vc,`${Vc}invariant gl_Position;
// P130: 縁の均しのつまみ c。
uniform float uCausticBend;
out vec3 vCausticCenter;
out vec3 vCausticTangent;
out vec2 vCausticNormal;
out float vCausticRadius;
out float vCausticBend;
${sn}`).replace(Hc,`    vBlurPx = blurPx;
    // P130: 集光の varying(点の中心・接線・帯の法線・世界の半径・縁の均しの重み)。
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
  }`)})(),Wc=0,Gc=1,Kc=`// P133: channel ごとの η_c。
vec3 causticEtaRGB() {
  return vec3(uCausticOptics.x) + uCausticDispersion * vec3(-1.0, 0.0, 1.0);
}
vec3 causticExposureRGB(float bend, float wide, float thin) {
  return causticExposureFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
vec3 causticUntouchedRGB(float wide, float thin) {
  return causticUntouchedFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}`,qc=`// P131: 帯の画素の光の倍率 E を η で 1 度数える(P130 の路)。
vec3 causticExposureEta(float eta, float bend, float wide, float thin) {
  return causticExposure(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, eta, uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
// P131: MIN の target に書かれなかった画素の一様の値を η で 1 度数える。
vec3 causticUntouchedEta(float eta, float wide, float thin) {
  return causticUntouched(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, eta, uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
// P131: 集光の分光。Δη = 0 は η の 1 度(uniform の分岐)、Δη ≠ 0 は channel c を η_c = η + Δη·(−1, 0, 1)_c で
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
}`,Jc=e=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
// P130: 0 = MIN(光の倍率を target へ)、1 = COMPOSE(target を読んで既定の framebuffer へ)。
uniform int uCausticPhase;
// 光源への向き。
uniform vec3 uCausticLight;
// (η, tint, 集光の強さ g, τ ≡ 0 の口)。
uniform vec4 uCausticOptics;
// 糸の色(τ の吸収)。
uniform vec3 uCausticColor;
// 標本数 K。
uniform int uCausticSamples;
// (κ, κ′)。明るい側は κ、暗い側は κ′。
uniform vec2 uCausticKappa;
// 布の色(rgba)。
uniform vec4 uCausticCloth;
/** P247: stencil 内へ下絵の布色を重ねるときの不透明度。通常の COMPOSE は 1。 */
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

${Gt}
${e?an:on}
${e?qc:Kc}
void main() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  if (uCausticPhase == ${Gc}) {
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
}`,Yc=new Float32Array([1,1,1,1]),Xc=new Float32Array([-1,-1,-1,-1]),Zc=new Map;function Qc(e){return{material:Hi(e),uniforms:Yi(e)}}function $c(e){if(e.material?.name!==`glass`)return;let t=e.material.shadowClear;return 1-Math.min(1,Math.max(0,typeof t==`number`&&Number.isFinite(t)?t:0))}function el(e){let t=e.material;if(t?.name!==`glass`||e.band?.glassMode!==`scatter`)return;let n=e.band.glassHaze;return{haze:typeof n==`number`&&Number.isFinite(n)?Math.max(0,n):1,tint:Z(t.tint,0),eta:Z(t.eta,1),edge:Z(t.edge,1)}}var tl=/^#[0-9a-f]{6}$/i;function nl(e){let t=Zc.get(e);if(t)return t;let n,r=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(r)n=[Number.parseInt(r[1],16)/255,Number.parseInt(r[2],16)/255,Number.parseInt(r[3],16)/255,1];else{let t=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i.exec(e);if(t)n=[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255,t[4]===void 0?1:Number(t[4])];else if(typeof document<`u`){let t=document.createElement(`canvas`).getContext(`2d`);if(t){t.fillStyle=`#000000`,t.fillStyle=e;let r=String(t.fillStyle);r!==e&&(n=nl(r))}}}let i=n??[0,0,0,1];return Zc.set(e,i),i}function rl(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Unable to create a WebGL shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`mesh shader: ${t??``}`)}return r}function il(e,t,n,r=hc){let i=e.createProgram();if(!i)throw Error(`Unable to create a WebGL program`);let a=[];try{if(a.push(rl(e,e.VERTEX_SHADER,r)),e.attachShader(i,a[0]),a.push(rl(e,e.FRAGMENT_SHADER,t)),e.attachShader(i,a[1]),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`mesh program: ${e.getProgramInfoLog(i)??``}`);n?.push(...a)}catch(t){for(let t of a)e.deleteShader(t);throw e.deleteProgram(i),t}return i}function al(e,t){let n=[],r=[];try{for(let i of t)n.push(il(e,i,r));return n}catch{for(let t of r)e.deleteShader(t);for(let t of n)e.deleteProgram(t);return null}}function ol(e,t,n=hc){return Ft(e,n,t,t=>e.linkProgram(t))}function sl(e,t,n,r){let i,a,o=``,s=()=>i===void 0&&a!==void 0,c=()=>{if(i!==void 0)return i;if(!Ct(e))return i=r(),i;a??=t.map(([t,n])=>Rt(e,{start:()=>ol(e,t,n),adopt:e=>e,sync:()=>null,failed:e=>{o||=e}}));let s=a.map(e=>e.poll());if(!s.some(e=>e===void 0)){if(s.some(e=>e===null)){for(let t of s)t&&e.deleteProgram(t);return i=null,i}return i=n(s),i}};return{poll:c,pending:s,settle:()=>(s()&&c(),!s()),error:()=>o}}var cl={points:`uPoints`,shadowPoints:`uShadowPoints`,lines:`uLines`,texWidth:`uTexWidth`,sides:`uSides`,mode:`uMode`,viewProj:`uViewProj`,pixelScale:`uPixelScale`,radius:`uRadius`,widen:`uWiden`,minRadius:`uMinRadius`,plane:`uPlane`,light:`uLight`,color:`uColor`,shading:`uShading`,shadowColor:`uShadowColor`,fillAlpha:`uFillAlpha`,ply:`uPly`,eye:`uEye`,fringe:`uFringe`,viewport:`uViewport`,ribbonPass:`uRibbonPass`,cloth:`uCloth`,silk:`uSilk`,streak:`uStreak`,penumbra:`uPenumbra`,tuck:`uTuck`,shadowSplit:`uShadowSplit`,shadowPiece:`uShadowPiece`,orderTex:`uOrderTex`,orderRow0:`uOrderRow0`,remapP:`uRemapP`};function ll(e,t){let n={};for(let r of Object.keys(cl))n[r]=e.getUniformLocation(t,cl[r]);return{program:t,u:n}}function Z(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function ul(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);return e.forEach((e,n)=>{e.center.forEach((s,c)=>{let l=t[n]+c;r[l*3]=s.x,r[l*3+1]=s.y,r[l*3+2]=s.z,i[l*2]=e.shadow[c].x,i[l*2+1]=e.shadow[c].y,a[l*2]=e.normal[c].x,a[l*2+1]=e.normal[c].y,o[l]=e.lightSide[c]})}),{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}function dl(e,t,n,r,i,a){let o=e.fov>0?e.eye/e.near:1;return Eo(Math.max(n/2*t*o*r+i,a))}var fl=new Float64Array;function pl(e,t,n){let r=e.center;fl.length<e.count&&(fl=new Float64Array(e.count));for(let i=0;i<e.count;i+=1){let a=e.start[i],o=e.start[i+1],s=0;for(let e=a;e<o;e+=1)s+=t[2]*r[e*3]+t[6]*r[e*3+1]+t[10]*r[e*3+2];fl[i]=o>a?s/(o-a):0,n[i]=i}let i=(t,n)=>{let i=e.start[t],a=e.start[t+1]-1;return n<3?r[i*3+n]:n<6?r[a*3+n-3]:a-i};n.subarray(0,e.count).sort((e,t)=>{let n=fl[e]-fl[t];if(n!==0)return n;for(let n=0;n<7;n+=1){let r=i(e,n)-i(t,n);if(r!==0)return r}return 0})}var ml=new Float64Array,hl=new Float64Array,gl=new Float64Array,_l=new Uint8Array,vl=new Uint8Array,yl=new Float64Array(16);function bl(e,t,n,r,i,a,o,s,c){let l=n-e,u=r-t,d=i-n,f=a-r,p=Math.sqrt(l*l+u*u),m=Math.sqrt(d*d+f*f);if(s||c)return(s?m:p)<.5;if(p<.5||m<.5)return!0;let h=Math.abs(l*f-u*d)/(p*m);return(l*d+u*f)/(p*m)<0||o*h>.5*Math.min(p,m)}function xl(e,t,n,r,i,a){let o=e.start[e.count]??0;hl.length<o&&(ml=new Float64Array(o*2),hl=new Float64Array(o),gl=new Float64Array(o),_l=new Uint8Array(o),vl=new Uint8Array(o));let s=r.view,c=r.proj,l=yl;for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=c[r*4+t]*s[e*4+r];l[e*4+t]=n}let u=l[0],d=l[1],f=l[3],p=l[4],m=l[5],h=l[7],g=l[8],_=l[9],v=l[11],y=l[12],b=l[13],x=l[15],S=i.pixelScale,C=i.radius,w=i.widen,T=i.minRadius,E=i.fringe,D=.5*i.viewportW,O=.5*i.viewportH,k=ml,A=hl,j=i.tuck!==void 0&&i.tuck>0?i.tuck:0;for(let n=0,r=0;n<o;n+=1,r+=12){let i=t[r],o=t[r+1],s=t[r+2],c=f*i+h*o+v*s+x,l=S/(c>1e-6?c:1e-6),M=l>0?Math.max(C*l+w,T)/l:C,N=t[r+11],P=t[r+4],F=t[r+5],I=t[r+6];if(j>0){let n=t[r+7],i=t[r+3],a=e.start[n+1],o=a-e.start[n]>=3?t[(a-1)*12+3]:0,c=o-i,l=i<=c?i:c,u=i<=c?1:-1,d=ui(M,j,o),f=di(l,M,d);if(f>0){s-=f;let e=gi(P,F,I,pi(l,M,d),u);P=e[0],F=e[1],I=e[2],N!==0&&(N=N<0?-1:1)}else N!==0&&t[(a-1)*12+3]>0&&(N=N<0?-1:1)}if(N!==0){let e=(N<0?1-Math.abs(N):Math.abs(N)-1)*M;i+=e*P,o+=e*F,s+=e*I}a&&(a[n*4]=i,a[n*4+1]=o,a[n*4+2]=s,a[n*4+3]=M);let L=f*i+h*o+v*s+x,R=L>1e-6?L:1e-6;k[n*2]=((u*i+p*o+g*s+y)/R+1)*D,k[n*2+1]=((d*i+m*o+_*s+b)/R+1)*O,A[n]=S/R*M+E}let M=gl,N=_l,P=vl;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1],o=a-i>=2;for(let e=i;e<a;e+=1){let t=e===i,n=e===a-1,r=t?e:e-1,s=n?e:e+1;N[e]=o&&bl(k[r*2],k[r*2+1],k[e*2],k[e*2+1],k[s*2],k[s*2+1],A[e],t,n)?1:0,M[e]=t?0:M[e-1]+Math.hypot(k[e*2]-k[r*2],k[e*2+1]-k[r*2+1])}let s=-1/0;for(let e=i;e<a;e+=1)N[e]&&(s=Math.max(s,M[e]+A[e])),P[e]=+(M[e]<=s);let c=1/0;for(let e=a-1;e>=i;--e){let n=e===a-1?e:e+1;N[n]&&(c=Math.min(c,M[n]-A[n]));let i=P[e]===1||M[n]>=c;t[e*12+7]=2*r+ +!!i}let l=r*4*Zs;if(o){n[l]=k[i*2],n[l+1]=k[i*2+1],n[l+2]=k[(i+1)*2],n[l+3]=k[(i+1)*2+1],n[l+4]=k[(a-1)*2],n[l+5]=k[(a-1)*2+1],n[l+6]=k[(a-2)*2],n[l+7]=k[(a-2)*2+1],n[l+8]=t[(a-1)*12+3],n[l+9]=i,n[l+10]=a-1,n[l+11]=+(j>0);for(let e=0;e<2;e+=1){let r=e===0?i:a-1,o=e===0?i+1:a-2,s=t[r*12],c=t[r*12+1],u=s-t[o*12],d=c-t[o*12+1],f=Math.hypot(u,d),p=l+12+4*e;j>0&&f>0?(n[p]=s,n[p+1]=c,n[p+2]=u/f,n[p+3]=d/f):n.fill(0,p,p+4)}}else n.fill(0,l,l+20)}}function Sl(e,t){let n=typeof t==`number`&&Number.isFinite(t)&&t>0?t/2:0;if(n===0)return new Float32Array;let r=Math.max(8,Math.min(64,Math.ceil(Math.PI/Math.acos(Math.max(-1,1-.05/n))))),i=[],a=[];for(let e=0;e<=r;e+=1)a.push(Math.cos(2*Math.PI*e/r),Math.sin(2*Math.PI*e/r));for(let t of e){let e=t.points,o=Math.floor(e.length/2);for(let t=0;t<o;t+=1){let o=e[2*t],s=e[2*t+1];if(Number.isFinite(o)&&Number.isFinite(s))for(let e=0;e<r;e+=1)i.push(o,s,o+n*a[2*e],s+n*a[2*e+1],o+n*a[2*e+2],s+n*a[2*e+3])}let s=t.closed&&o>2?o:o-1;for(let t=0;t<s;t+=1){let r=(t+1)%o,a=e[2*t],s=e[2*t+1],c=e[2*r],l=e[2*r+1],u=Math.hypot(c-a,l-s);if(!(u>0)||!Number.isFinite(u))continue;let d=-(l-s)/u*n,f=(c-a)/u*n;i.push(a+d,s+f,c+d,l+f,c-d,l-f,a+d,s+f,c-d,l-f,a-d,s-f)}}return Float32Array.from(i)}var Cl=[`KHR_parallel_shader_compile`,`EXT_color_buffer_float`,`EXT_color_buffer_half_float`,`EXT_depth_clamp`];function wl(e,t){let n=e.getContext(`webgl2`,{antialias:!0,depth:!0,stencil:!0,preserveDrawingBuffer:!0});if(!n)throw Error(`WebGL2 context is unavailable`);let r=Ti(n,Ci.points),i=Ti(n,Ci.shadow),a=Ti(n,Ci.lines),o=Ti(n,Ci.glassWindow),s=Ti(n,Ci.glassAbsorb),c=Ti(n,Ci.glassReflect),l=t.nonBlockingPrograms===!0;if(l?Et(n):wt(n),l)for(let e of Cl)n.getExtension(e);let u=[],d=!l,f,p=!1,m,h=!1,g=!l,_=()=>d||g,v=(e,t,r)=>{let i=sl(n,e,t,r);return u.push(i),i},y=v([[Dc],[Ac],[Oc]],e=>e.map(e=>ll(n,e)),()=>[ll(n,il(n,Dc)),ll(n,il(n,Ac)),ll(n,il(n,Oc))]),b,x,S,C=!1,w=()=>{if(C)return!0;let e=y.poll();if(e===void 0)return!1;if(e===null)throw Error(`mesh ${y.error()}`);return[b,x,S]=e,C=!0,!0};l||w();let T,E=`#version 300 es
precision highp float;
uniform vec4 uColor;
out vec4 outColor;
void main() {
  outColor = vec4(uColor.rgb * uColor.a, uColor.a);
}`,D=`#version 300 es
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
    // P263(issue #504): 下絵の点は糸と同じ世界の座標(頁の CSS px)の布の面 z = 0 に置き、糸と同じ写しで clip へ。
    // 布の面は場面の深さの範囲(糸の見積もり)を越えて広がる。深さの検査は切っているので、z で切らない(depth clamp か、無ければ寄せる)。
    vec4 clip = uViewProj * vec4(aPosition + uOffset, 0.0, 1.0);
    if (uClampZ == 1) clip.z = clamp(clip.z, -clip.w, clip.w);
    gl_Position = clip;
  }
}`,O=v([[E,D]],e=>e[0],()=>il(n,E,void 0,D)),k=()=>{if(T)return T;let e=O.poll();if(e===void 0)return;if(e===null)throw Error(`mesh ${O.error()}`);let t=n.createVertexArray(),r=n.createBuffer();if(!t||!r)throw Error(`Unable to create print buffers`);return n.bindVertexArray(t),n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindVertexArray(null),T={program:e,vao:t,buffer:r,viewProj:n.getUniformLocation(e,`uViewProj`),offset:n.getUniformLocation(e,`uOffset`),clampZ:n.getUniformLocation(e,`uClampZ`),depthClamp:(()=>{let e=n.getExtension(`EXT_depth_clamp`);return typeof e?.DEPTH_CLAMP_EXT==`number`?e.DEPTH_CLAMP_EXT:void 0})(),cover:n.getUniformLocation(e,`uCover`),color:n.getUniformLocation(e,`uColor`)},T};n.STATIC_DRAW,n.ARRAY_BUFFER,n.FLOAT,n.FRAMEBUFFER,n.DEPTH_TEST,n.CULL_FACE,n.SAMPLE_ALPHA_TO_COVERAGE,n.TRIANGLE_FAN,n.TRIANGLES,n.STENCIL_TEST,n.ALWAYS,n.NOTEQUAL,n.EQUAL,n.KEEP,n.REPLACE,n.INVERT,n.STENCIL_BUFFER_BIT,n.BLEND,n.FUNC_ADD,n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE_MINUS_DST_ALPHA,n.DST_ALPHA,n.ZERO;let A,j=[],M,N,P={first:0,count:0},F=new Float32Array(16),I=(e,t)=>{for(let n=0;n<4;n+=1)for(let r=0;r<4;r+=1){let i=0;for(let t=0;t<4;t+=1)i+=e.proj[t*4+r]*e.view[n*4+t];t[n*4+r]=i}return t},L=(e,t,r,i=!1)=>{let a=e.print;if(!a)return;let o=k();if(!o)return;if(Re(`print`),A!==a.contours||M!==a.lines||!Object.is(N,a.width)){A=a.contours,M=a.lines,N=a.width;let e=0;j=[];for(let t of a.contours){let n=Math.floor(t.points.length/2);n<3||(j.push({first:e/2,count:n}),e+=n*2)}let t=a.lines?Sl(a.lines,a.width):new Float32Array;P={first:e/2,count:t.length/2};let r=new Float32Array(e+t.length),i=0;for(let e of a.contours){let t=Math.floor(e.points.length/2);if(!(t<3))for(let n=0;n<t*2;n+=1)r[i++]=e.points[n]}r.set(t,i),n.bindBuffer(n.ARRAY_BUFFER,o.buffer),n.bufferData(n.ARRAY_BUFFER,r,n.STATIC_DRAW)}let s=Number.isFinite(a.opacity)?Math.min(1,Math.max(0,a.opacity)):0,c=nl(a.color);n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.useProgram(o.program),n.bindVertexArray(o.vao),n.uniformMatrix4fv(o.viewProj,!1,t),n.uniform2f(o.offset,Z(a.offsetX,0),Z(a.offsetY,0)),n.enable(n.STENCIL_TEST),n.stencilMask(1),n.stencilFunc(n.ALWAYS,0,1),n.stencilOp(n.KEEP,n.KEEP,n.INVERT),n.colorMask(!1,!1,!1,!1),n.uniform1i(o.cover,0),n.uniform1i(o.clampZ,+(o.depthClamp===void 0)),o.depthClamp!==void 0&&n.enable(o.depthClamp);for(let e of j)Le||n.drawArrays(n.TRIANGLE_FAN,e.first,e.count);if(P.count>0&&(n.stencilFunc(n.ALWAYS,1,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),Le||n.drawArrays(n.TRIANGLES,P.first,P.count)),o.depthClamp!==void 0&&n.disable(o.depthClamp),n.colorMask(!0,!0,!0,!0),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(o.cover,1),n.uniform4f(o.color,c[0],c[1],c[2],s),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),i)s>=1?(n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),Le||n.drawArrays(n.TRIANGLES,0,3),r?.(s,o)):r?.(s,o)||(n.uniform4f(o.color,c[0],c[1],c[2],s),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),Le||n.drawArrays(n.TRIANGLES,0,3));else{n.blendFuncSeparate(n.ONE_MINUS_DST_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),Le||n.drawArrays(n.TRIANGLES,0,3);let t=1-wn(e).kappaDark;n.uniform4f(o.color,c[0]*t,c[1]*t,c[2]*t,s),n.blendFuncSeparate(n.DST_ALPHA,n.ONE,n.ZERO,n.ONE),Le||n.drawArrays(n.TRIANGLES,0,3)}n.stencilMask(255),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.colorMask(!1,!1,!1,!0),n.uniform4f(o.color,0,0,0,nl(e.background)[3]),Le||n.drawArrays(n.TRIANGLES,0,3),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.depthMask(!0),n.enable(n.DEPTH_TEST),n.bindVertexArray(Je),ze(`print`)},R,z,ee=!1,B=!1,V=!1,H,te,U=!1,ne=!1,re=v([[Mc],[Nc]],e=>e,()=>al(n,[Mc,Nc])),ie=()=>{if(H||U)return H;let e=re.poll();if(e!==void 0){if(!e)U=!0;else return H={...ll(n,e[0]),rubber:n.getUniformLocation(e[0],`uRubber`)},te={...ll(n,e[1]),rubber:n.getUniformLocation(e[1],`uRubber`)},H}},ae=new Map,oe=new Map,W=e=>{let t=oe.get(e);if(!t){let r=e===`silk`?Tc:e===`rubber`?Ec:wc,i=[Cc(r,!1,!0),Cc(r,!0,!0)];t=v(i.map(e=>[e]),e=>e,()=>al(n,i)),oe.set(e,t)}return t},se=e=>{let t=ae.get(e);if(t!==void 0)return t;let r=W(e).poll();if(r===void 0)return null;let i=r?r.map(t=>({...ll(n,t),rubber:e===`rubber`?n.getUniformLocation(t,`uRubber`):void 0,plyNormal:n.getUniformLocation(t,`uPlyNormal`)})):null;return ae.set(e,i),i},G=v([[kc],[jc]],e=>e,()=>al(n,[kc,jc])),K=()=>{if(R||ee)return R;let e=G.poll();if(e!==void 0){if(!e)ee=!0;else return R=ll(n,e[0]),z=ll(n,e[1]),R}},ce=t.glassReverse===!0,le=!1,q=!1,ue,de=()=>{q=!0},fe=e=>{let t=n.drawingBufferWidth,r=n.drawingBufferHeight;if(e.width===t&&e.height===r)return!0;e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.activeTexture(s);let i=[n.createTexture(),n.createTexture()],a=[n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1];i.forEach((e,i)=>{n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,a[i],n.TEXTURE_2D,e,0)}),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0);let o=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,t,r),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.bindRenderbuffer(n.RENDERBUFFER,null);let c=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.bindFramebuffer(n.FRAMEBUFFER,null),e.absorb=i[0],e.reflect=i[1],e.depth=o,e.width=t,e.height=r,c},J=v([[Rc,Lc],[Bc,zc]],e=>({programs:e,shaders:[]}),()=>{let e=[],t=[];try{t.push(il(n,Rc,e,Lc)),t.push(il(n,Bc,e,zc))}catch{for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return null}return{programs:t,shaders:e}}),pe=()=>{if(q)return;if(!ue){let e=J.poll();if(e===void 0)return;if(!e)return de();let{programs:t,shaders:r}=e,i=n.getExtension(`EXT_color_buffer_float`),a=n.getExtension(`EXT_color_buffer_half_float`),o=i||a?n.createFramebuffer():null;if(!o){for(let e of r)n.deleteShader(e);for(let e of t)n.deleteProgram(e);return de()}let[s,c]=t,l=e=>n.getUniformLocation(s,e);ue={line:s,compose:c,framebuffer:o,absorb:null,reflect:null,depth:null,width:-1,height:-1,u:{texWidth:l(`uTexWidth`),viewport:l(`uViewport`),invViewProj:l(`uInvViewProj`),eye:l(`uEye`),light:l(`uLight`),color:l(`uColor`),ply:l(`uPly`),plyNormal:l(`uPlyNormal`),glass:l(`uGlass`),glassB:l(`uGlassB`),glassC:l(`uGlassC`)},which:n.getUniformLocation(c,`uWhich`)},n.useProgram(s),n.uniform1i(l(`uWin`),Ci.glassWindow),n.uniform1i(l(`uPoints`),Ci.points),n.uniform1i(l(`uLines`),Ci.lines),n.useProgram(c),n.uniform1i(n.getUniformLocation(c,`uAbsorb`),Ci.glassAbsorb),n.uniform1i(n.getUniformLocation(c,`uReflect`),Ci.glassReflect),n.useProgram(null)}if(fe(ue))return ue;let e=ue;return e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.deleteFramebuffer(e.framebuffer),n.deleteProgram(e.line),n.deleteProgram(e.compose),ue=void 0,de()},Y=[null,null,null],me=[0,0,0],he=2,ge=new Float32Array,_e=new Float64Array,ve=new Float64Array,ye=new Int32Array,be=new Int32Array,X=new Float32Array(16),xe=new Float64Array(16),Se=t.causticZero===!0,Ce=t.causticExact===!0,we=t.passProbe,Te=t.hairSeam===!0,Ee=t.hairPath,De=t.hairProbe,Oe=t.shadowLowRes!==!1,ke=t.workExact===!0,Ae=new Float64Array,je,Me,Ne,Pe=t.hairShadowLayer,Fe=t.hairPrecompute,Ie=!1,Le=!1,Re=e=>{we&&(Le=we.begin(e)===!1&&e!==`prepare`)},ze=e=>{we&&(Le=!1,we.end(e))},Be,Ve,He=(e,t)=>{if(!e||Be)return t();Be=e,Ve=e.enter(`draw`);try{return t()}finally{Ve?.(),Ve=void 0,Be=void 0}},Ue=(e,t)=>{let n=Be;if(!n)return t();Ve?.(),Ve=void 0;try{return n.measure(e,t)}finally{Ve=n.enter(`draw`)}},We=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],Ge=()=>{let e=Ke();if(!e.set){let t=Jc(Ce);e.set=v([[t,Uc]],e=>e[0],()=>{try{return il(n,t,void 0,Uc)}catch{return null}})}return e.set.poll()},Ke=()=>We[+!!Ce],qe=()=>{let e=Ke();if(e.gpu||e.failed)return e.gpu;let t=Ge();if(t===void 0)return;if(t===null){e.failed=!0;return}let r=e=>n.getUniformLocation(t,e),i={...ll(n,t),c:{phase:r(`uCausticPhase`),light:r(`uCausticLight`),optics:r(`uCausticOptics`),color:r(`uCausticColor`),samples:r(`uCausticSamples`),kappa:r(`uCausticKappa`),cloth:r(`uCausticCloth`),bend:r(`uCausticBend`),dispersion:r(`uCausticDispersion`),opacity:r(`uCausticOpacity`)}};return n.useProgram(t),n.uniform1i(r(`uCausticDark`),Ci.glassAbsorb),n.uniform1i(r(`uCausticBright`),Ci.glassReflect),n.useProgram(null),e.gpu=i,i},Je=n.createVertexArray(),Ye=n.createBuffer(),Xe=n.createTexture(),Ze=n.createTexture(),Qe=n.createTexture();if(!Je||!Ye||!Xe||!Ze||!Qe)throw Error(`Unable to create WebGL mesh buffers`);n.bindVertexArray(Je),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bindVertexArray(null);for(let e of[Xe,Ze,Qe])n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);n.bindTexture(n.TEXTURE_2D,null);let $e,et=new Float32Array,tt=0,nt=new Float32Array,rt=0,it=new Float32Array,at=0,ot,st=0,ct=0,lt=0,ut=0,dt=0,ft=new Int32Array,pt=new Int32Array,mt=0,ht=new Uint32Array,gt=0,_t=null,vt=-1,yt=(e,t,n,r)=>{let i=r;for(let a=0;a<e.count;a+=1){let o=t[a],s=e.start[o],c=e.start[o+1];if(!(c-s<2)){i>r&&(n[i++]=$s);for(let e=2*s;e<2*c;e+=1)n[i++]=e}}},bt=(e,t)=>{pl(e,t,pt);let r=!1;for(let t=0;t<e.count;t+=1)if(pt[t]!==ft[t]){r=!0;break}r&&(ft.set(pt.subarray(0,e.count)),yt(e,ft,ht,0),n.bindVertexArray(Je),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bufferSubData(n.ELEMENT_ARRAY_BUFFER,mt*Uint32Array.BYTES_PER_ELEMENT,ht),n.bindVertexArray(null),gt+=1)},xt,St,Tt,Dt={ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0},Ot=new Float32Array(16),kt=t=>{let r=t.scale??1,i=Math.max(1,Math.round(t.cssW*r*t.dpr)),a=Math.max(1,Math.round(t.cssH*r*t.dpr)),o=t.cssW*r,s=t.cssH*r,c=t.dpr*r;$e&&$e.bitmapW===i&&$e.bitmapH===a&&$e.cssW===o&&$e.cssH===s&&$e.transform===c&&e.width===i&&e.height===a||(e.width=i,e.height=a,e.style.width=`${o}px`,e.style.height=`${s}px`,n.scissor(0,0,i,a),$e={bitmapW:i,bitmapH:a,cssW:o,cssH:s,transform:c})},At=e=>{e.glassReverse!==void 0&&(ce=e.glassReverse===!0),e.causticZero!==void 0&&(Se=e.causticZero===!0),e.causticExact!==void 0&&(Ce=e.causticExact===!0),e.passProbe!==void 0&&(we=e.passProbe),e.hairSeam!==void 0&&(Te=e.hairSeam===!0),e.hairPath!==void 0&&(Ee=e.hairPath),e.hairProbe!==void 0&&(De=e.hairProbe),e.hairShadowLayer!==void 0&&(Pe=e.hairShadowLayer),e.hairPrecompute!==void 0&&(Fe=e.hairPrecompute),e.shadowLowRes!==void 0&&(Oe=e.shadowLowRes!==!1),e.workExact!==void 0&&(ke=e.workExact===!0),kt(e)},jt=(e,t,n,r)=>{let i=n.count;if(!e||t!==r||e.length!==i+1)return!1;for(let t=0;t<=i;t+=1)if(e[t]!==n.start[t])return!1;return!0},Mt=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0},Nt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Pt,Ft=()=>{if(!Pt){let e=n.createBuffer();if(!e)throw Error(`Unable to create WebGL mesh buffers`);Pt={buffer:e,start:void 0,sides:0,tubeCount:0,capCount:0,shadowCount:0,ribbonCount:0,lineOrder:new Int32Array,nextOrder:new Int32Array,stripBase:0,stripIndex:new Uint32Array}}let e=Pt,t={buffer:e.buffer,start:e.start,sides:e.sides,tubeCount:e.tubeCount,capCount:e.capCount,shadowCount:e.shadowCount,ribbonCount:e.ribbonCount,lineOrder:e.lineOrder,nextOrder:e.nextOrder,stripBase:e.stripBase,stripIndex:e.stripIndex};Pt={buffer:Ye,start:ot,sides:st,tubeCount:ct,capCount:lt,shadowCount:ut,ribbonCount:dt,lineOrder:ft,nextOrder:pt,stripBase:mt,stripIndex:ht},Ye=t.buffer,ot=t.start,st=t.sides,ct=t.tubeCount,lt=t.capCount,ut=t.shadowCount,dt=t.ribbonCount,ft=t.lineOrder,pt=t.nextOrder,mt=t.stripBase,ht=t.stripIndex,gt+=1,St=void 0,n.bindVertexArray(Je),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bindVertexArray(null)},It,Lt=0,Rt=(e,t,n)=>{for(let e=0;e<16;e+=1)Nt[e]=n[e];jt(ot,st,e,t)||(Pt&&jt(Pt.start,Pt.sides,e,t)?Ft():(It&&ot&&st===Lt&&Mt(ot,It)&&Ft(),Bt(e,t,n)))},zt=(e,t,n)=>{let r=It!==void 0&&ot!==void 0&&st===Lt&&Mt(ot,It);It=e.start.slice(0,e.count+1),Lt=t,jt(ot,st,e,t)||Pt&&jt(Pt.start,Pt.sides,e,t)||(r?Bt(e,t,n):(Ft(),Bt(e,t,n),Ft()))},Bt=(e,t,r)=>{let i=e.count;St=void 0;let a=To(e.start,i,t);ct=a.tubeCount,lt=a.capCount,ut=a.shadowCount,dt=0;for(let t=0;t<i;t+=1){let n=e.start[t+1]-e.start[t];n>=2&&(dt+=+(dt>0)+2*n)}let o=new Uint32Array(a.index.length+dt);o.set(a.index);for(let e=0;e<a.tubeCount;e+=3){let n=Math.floor(o[e]/t),r=Math.floor(o[e+1]/t),i=Math.floor(o[e+2]/t),a=Math.min(n,r,i);if(i===a)continue;let[s,c,l]=[o[e],o[e+1],o[e+2]];n===a?(o[e]=c,o[e+1]=l,o[e+2]=s):(o[e]=l,o[e+1]=s,o[e+2]=c)}ft.length<i&&(ft=new Int32Array(i),pt=new Int32Array(i)),pl(e,r,ft),mt=a.index.length,yt(e,ft,o,mt),ht=new Uint32Array(dt),ht.set(o.subarray(mt)),gt+=1,n.bindVertexArray(Je),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bufferData(n.ELEMENT_ARRAY_BUFFER,o,n.STATIC_DRAW),n.bindVertexArray(null),ot=e.start.slice(0,i+1),st=t},Vt=(e,t)=>{let n=e.shadow;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1];for(let e=i;e<a;e+=1){let r=e>i?e-1:e,o=e+1<a?e+1:e,s=n[o*2]-n[r*2],c=n[o*2+1]-n[r*2+1],l=Math.hypot(s,c),u=e*rc;t[u]=n[e*2],t[u+1]=n[e*2+1],t[u+2]=l>0?-c/l:0,t[u+3]=l>0?s/l:0}}},Ut=(e,t,r,i)=>{n.bindTexture(n.TEXTURE_2D,e),i&&n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,ec,r,0,n.RGBA,n.FLOAT,null),n.texSubImage2D(n.TEXTURE_2D,0,0,0,ec,r,n.RGBA,n.FLOAT,t)},Wt=(e,t=!1)=>{let r=nl(e.background);n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.disable(n.SCISSOR_TEST),n.clearColor(r[0],r[1],r[2],t?0:r[3]),n.clearDepth(1),Le||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT|(e.print?n.STENCIL_BUFFER_BIT:0))},Gt=(e,t,n,r,i,a)=>{let o=Z((t.mesh??{}).cameraFov,45),s=t.view,c=Z(s?.tilt,0),l=Z(s?.turn,0),u=Z(s?.zoom,1)>0?Z(s?.zoom,1):1,d=s?.center??{x:n/2,y:r/2},f=Math.max(0,Z(t.width,1)),p=0;if(i!==void 0)p=i;else for(let t=2;t<e.center.length;t+=3)e.center[t]>p&&(p=e.center[t]);return{camera:ri({tilt:c,turn:l,zoom:u,center:d,cssW:n,cssH:r,fov:o,rScene:a?ti(a,d):ni(e,d),zLimit:p,width:f}),zoom:u,center:d,width:f,zLimit:p}},Kt=new Float64Array,qt=new Float64Array,Jt=new Float64Array,Yt=(e,t)=>{let n=Xs(t.mesh?.tuckRatio),r=e.band,i=e.bandNormal,a=Math.max(0,Z(t.band?.width,0))/2;if(!(n>0)||!(a>0)||!r||!i)return e;let o=(e.start[e.count]??0)*3;Kt.length<o&&(Kt=new Float64Array(o),qt=new Float64Array(o),Jt=new Float64Array(o));let s=Kt.subarray(0,o),c=qt.subarray(0,o),l=Jt.subarray(0,o);return _i(e.start,e.count,e.center,r,i,a,n,s,c,l)===0?e:{...e,center:s,band:c,bandNormal:l}},Xt=null,Zt=0,Qt=new Float32Array,$t=new Int32Array,en=new Float32Array(16),tn=(e,t)=>{let n=t.fuzz?.amount;return typeof n==`number`&&Number.isFinite(n)&&n>0&&!!t.band&&!!e.band&&e.count>0&&(e.start[e.count]??0)>0},nn=null,rn=(e,t,{camera:i,zoom:a,center:o,width:s,transform:c})=>{let l=t.fuzz,u=t.band,d=e.start[e.count]??0,f=Math.max(1,Math.ceil(d*3/ec)),p=f>Zt||!Xt;p&&(Zt=Math.max(f,Zt),Qt=new Float32Array(ec*Zt*4)),Si(e,Qt);let m=e.band,h=e.bandNormal;for(let e=0;e<d;e+=1){let t=e*12,n=m[e*3],r=m[e*3+1],i=m[e*3+2],a=Qt[t+4],o=Qt[t+5],s=Qt[t+6],c=h&&(o*i-s*r)*h[e*3]+(s*n-a*i)*h[e*3+1]+(a*r-o*n)*h[e*3+2]<0?-1:1;Qt[t+8]=c*n,Qt[t+9]=c*r,Qt[t+10]=c*i}n.activeTexture(r),Xt||(Xt=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Xt),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),Xt&&Ut(Xt,Qt,Zt,p),n.activeTexture(n.TEXTURE0),$t.length<e.count&&($t=new Int32Array(e.count)),pl(e,i.view,$t),I(i,en);let g=a*(i.fov>0?i.eye:1)*c,_=Ln(e,l,s,en,g),v=Fr(t,Dt),y=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},b=t.light?.elevation??Math.PI/4,x=i.view;return{frame:{items:e,order:$t.subarray(0,e.count),fuzz:l,threadWidth:s,offsetX:Z(e.offsetX,0),offsetY:Z(e.offsetY,0),viewProj:en,nearScale:_.scale,pixelScale:g,transform:c,eye:i.fov>0?[o.x+x[2]*i.eye,o.y+x[6]*i.eye,x[10]*i.eye,1]:[x[2],x[6],x[10],0],light:[y.x*Math.cos(b),y.y*Math.cos(b),Math.sin(b)],color:t.material?.name===`glass`?nl(tl.test(u.glassColor??``)?u.glassColor:`#ffffff`):nl(u.front),ambient:v.ambient,diffuse:v.diffuse,...$c(t)===void 0?{}:{opacity:$c(t)},...el(t)?{scatter:el(t)}:{},sheen:Qc(t),seam:Te,path:Ee??`precompute`,probe:De,flow:e.flow,flowReach:typeof l.flowReach==`number`?l.flowReach:NaN,holeWindow:(typeof l.holeWindow==`number`?l.holeWindow:NaN)*s,onPrecompute:Fe,exact:ke,lineBoxes:cn(e.count,t),band:{halfWidth:Math.max(0,Z(u.width,0))/2,thickness:ln(u.thickness),depth:sn(e,t,i.view)}},bounds:_.bounds}},an=(e,t,i)=>{let a=nn;if(nn=null,!t.fuzz||!t.band||!e.band||!tn(e,t))return;Ie=!0,Re(`hair`);let o;a?(o=a.frame,n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,Xt),n.activeTexture(n.TEXTURE0)):o=rn(e,t,i).frame,Me??=$a(n,Je,tc,nc),Me.draw(o,Le),n.enable(n.BLEND),n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),ze(`hair`)},on,sn=(e,t,n)=>{let r=e.band,i=e.bandNormal,a=Math.max(0,Z(t.band?.width,0))/2,o=ln(t.band?.thickness),s=e.start[e.count]??0,c=o>0&&i?(on=vn(e,a,o,on)).thickness:void 0,l=0,u=-1/0,d=1/0;for(let t=0;t<s;t+=1){let o=c?c[t]:0;for(let s=0;s<4&&!(s>=2&&!c);s+=1){let c=s&1?-1:1,f=e.center[t*3]+c*r[t*3]*a+(s>=2?o*i[t*3]:0),p=e.center[t*3+1]+c*r[t*3+1]*a+(s>=2?o*i[t*3+1]:0),m=Math.max(0,e.center[t*3+2]+c*r[t*3+2]*a+(s>=2?o*i[t*3+2]:0));m>l&&(l=m);let h=n[2]*f+n[6]*p+n[10]*m+n[14];h>u&&(u=h),h<d&&(d=h)}}return{top:In(t.view)||t.view===void 0,slot:1/(e.count+1),zMax:l,hi:u,lo:d,row:[n[2],n[6],n[10],n[14]]}},cn=(e,t)=>{let n=Ae.subarray(0,e*6),r=Math.hypot(Math.max(0,Z(t.band?.width,0))/2,ln(t.band?.thickness))-Math.max(0,Z(t.width,0))/2;if(r>0&&Number.isFinite(r))for(let t=0;t<e*6;t+=1)n[t]+=t%6<3?-r:r;return n},un=(e,t)=>{let n=t.fuzz?.shadow;return tn(e,t)&&typeof n==`number`&&Number.isFinite(n)&&n>0&&wn(t).kappaDark>0},dn=(e,t,i,a,o)=>{Ie=!0;let s=rn(t,i,a);nn=s,Me??=$a(n,Je,tc,nc),Ne??=go(n),je??=wo(n);let c=je.targets([]),l=i.light?.elevation??Math.PI/4,u=Le?null:Ne.draw(Me,{frame:s.frame,zLimit:o,tanBeta:Ht(Z(i.light?.size,0)),sinElevation:Z(Math.sin(l),0),bandScale:a.zoom*a.transform,zoom:a.zoom,bounds:s.bounds,hook:Pe,exact:ke});if(n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),!u||!c)return;n.enable(n.BLEND),n.blendEquation(e.equation),n.colorMask(!e.alphaOnly,!e.alphaOnly,!e.alphaOnly,!0);let d=fn(e.cloth,e.shadow,wn(i),e.alphaOnly,i.fuzz.shadow);je.compose(e.alphaOnly,e.cloth,d.color,Le,{...u,strength:d.strength},pn(u,[]))},fn=(e,t,n,r,i)=>{if(r)return{color:t,strength:i};let a=1-n.kappaDark;return{color:[e[0]*a,e[1]*a,e[2]*a,1],strength:i}},pn=(e,t)=>{let r=e?.box;if(!r)return null;let i=2.5*Math.max(e.scale,...t.map(e=>e.scale))+1,a=n.drawingBufferWidth,o=n.drawingBufferHeight,s=Math.min(a,Math.max(0,Math.floor(r[0]-i))),c=Math.min(o,Math.max(0,Math.floor(r[1]-i))),l=Math.min(a,Math.max(0,Math.ceil(r[2]+i))),u=Math.min(o,Math.max(0,Math.ceil(r[3]+i)));return[s,c,Math.max(1,l-s),Math.max(1,u-c)]},mn=(e,t)=>{if(nn=null,Tt??=jr(n,l&&Ct(n)),!Tt.ready(t,t.material,{color:nl,forceAlphaShadow:t.print!==void 0})){tn(e,t)&&(Ie=!0,Me??=$a(n,Je,tc,nc),Me.warm(Ee??`precompute`,Hi(t)));return}Wt(t,t.print!==void 0);let r=$e?.transform??1,i=n.drawingBufferWidth/r,a=n.drawingBufferHeight/r,{camera:o,zoom:s,center:c,width:u,zLimit:d}=Gt(e,t,i,a),f={camera:o,zoom:s,center:c,width:u,transform:r},m=Yt(e,t);Tt.draw(m,t,nl,Fr(t,Dt),o,t.material,{causticZero:Se,forceAlphaShadow:t.print!==void 0,afterShadow:t.print?()=>L(t,I(o,F)):void 0,...un(m,t)?{joinShadow:e=>dn(e,m,t,f,d)}:{}}),p=!0,an(m,t,f),Cn(t),Tt.provisional()&&(hn=e,gn=t,yn())},hn,gn,_n=!1,yn=()=>{if(_n)return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(_n=!0,e.call(globalThis,bn))},bn=()=>{_n=!1;let e=hn,t=gn;!e||!t||!Tt?.provisional()||n.isContextLost?.()?(hn=void 0,gn=void 0):Tt.linkSettled()?(hn=void 0,gn=void 0,Hn(e,t)):yn()},xn=``,Sn=!1,Cn=e=>{let t=e.material,n=t?.name===`glass`&&e.band?.glassMode===`scatter`,r=`${t?.name??`standard`}|${n}`;if(r===xn||Sn)return;let i=globalThis.requestIdleCallback;typeof i==`function`&&(xn=r,Sn=!0,i.call(globalThis,()=>{Sn=!1,Tt?.warm(t,n)},{timeout:100}))},En=(e,t,r,i,a,l,u)=>{Re(`glass-target`);let d=t.start[t.count],f=n.drawingBufferWidth,p=n.drawingBufferHeight;ve.length<d&&(ve=new Float64Array(d),ye=new Int32Array(d*2),be=new Int32Array(d));let m=ml,h=hl;for(let e=0;e<d;e+=1)ve[e]=h[e]-ic;Bi(m,ve,t.start,t.count,Fc,ye),Vi(t.start,t.count,ce,be);let g=Math.max(1,Math.ceil(d*Pc/ec));ge.length<ec*g*4&&(ge=new Float32Array(ec*g*4));let _=ge,v=1/0,y=1/0,b=-1/0,x=-1/0;for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1];for(let t=n;t<r;t+=1){let n=t===r-1,i=n?t:t+1,a=t*Pc*4;_[a]=m[t*2],_[a+1]=m[t*2+1],_[a+2]=ve[t],_[a+3]=2*e+ +!!n,_[a+4]=ye[t*2],_[a+5]=ye[t*2+1],_[a+6]=be[t],_[a+7]=0,_[a+8]=_e[t*4],_[a+9]=_e[t*4+1],_[a+10]=_e[t*4+2],_[a+11]=_e[t*4+3];let o=(Math.max(ve[t],ve[i])+Ic)*Math.SQRT2;for(let e of[t,i]){let t=m[e*2],n=m[e*2+1];t-o<v&&(v=t-o),t+o>b&&(b=t+o),n-o<y&&(y=n-o),n+o>x&&(x=n+o)}}}let S=Math.max(0,Math.floor(v)),C=Math.max(0,Math.floor(y)),w=Math.min(f,Math.ceil(b)),T=Math.min(p,Math.ceil(x));he=(he+1)%3,n.activeTexture(o);let E=Y[he];if(E?n.bindTexture(n.TEXTURE_2D,E):(E=n.createTexture(),Y[he]=E,n.bindTexture(n.TEXTURE_2D,E),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),g>me[he]&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,ec,g,0,n.RGBA,n.FLOAT,null),me[he]=g),n.texSubImage2D(n.TEXTURE_2D,0,0,0,ec,g,n.RGBA,n.FLOAT,_),n.activeTexture(n.TEXTURE0),w>S&&T>C){let s=w-S,c=T-C;n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,f,p),n.enable(n.SCISSOR_TEST),n.scissor(S,C,s,c),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(0,0,0,0),n.clearDepth(1),Le||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.useProgram(e.line);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=i.proj[r*4+t]*i.view[e*4+r];xe[e*4+t]=n}sa(xe,X);let m=i.view,h=r.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},g=r.light?.elevation??Math.PI/4,_=r.material,v=r.plyNormal;n.uniform1i(e.u.texWidth,ec),n.uniform2f(e.u.viewport,f,p),n.uniformMatrix4fv(e.u.invViewProj,!1,X),i.fov>0?n.uniform4f(e.u.eye,u.x+m[2]*i.eye,u.y+m[6]*i.eye,m[10]*i.eye,1):n.uniform4f(e.u.eye,m[2],m[6],m[10],0),n.uniform3f(e.u.light,h.x*Math.cos(g),h.y*Math.cos(g),Math.sin(g)),n.uniform3f(e.u.color,a[0],a[1],a[2]),n.uniform4f(e.u.ply,l.ply,l.plyPitch,l.plyContrast,l.plySlope),n.uniform4f(e.u.plyNormal,v?Z(v.gain,0):0,v?_c[v.profile]??_c.wave:0,v?Z(v.notch,0):0,+!!v),n.uniform4f(e.u.glass,Z(_?.tint,0),Z(_?.edge,1),Z(_?.mirror,0),Z(_?.gloss,0));let y=_?.dispersionMode===`shift`;n.uniform4f(e.u.glassB,Z(_?.sharpness,1),Z(_?.eta,1),t.count,y?Z(_?.secondShift,0):0),n.uniform4f(e.u.glassC,Z(_?.dispersion,0),Z(_?.secondGloss,0),Z(_?.secondWidth,0),+!!y),n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,E),n.activeTexture(n.TEXTURE0),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.enable(n.DEPTH_TEST),n.depthFunc(n.NOTEQUAL),n.depthMask(!0),Le||n.drawArrays(n.TRIANGLES,0,6*d)}ze(`glass-target`),Re(`glass-compose`),w>S&&T>C&&(n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.DEPTH_TEST),n.useProgram(e.compose),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,e.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,e.reflect),n.uniform1i(e.which,0),n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.ONE),Le||n.drawArrays(n.TRIANGLES,0,3),n.uniform1i(e.which,1),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE),Le||n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.SCISSOR_TEST),n.viewport(0,0,f,p);for(let e of[c,s,o])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),ze(`glass-compose`)},Dn=(e,t,r,i,a,o,l,u,d,f)=>{Re(`caustic-min`);let p=r.material,m=d(e);n.uniform1i(m.mode,lc),n.uniform3f(e.c.light,l.x*Math.cos(u),l.y*Math.cos(u),Math.sin(u)),n.uniform4f(e.c.optics,Z(p?.eta,1),Z(p?.tint,0),Z(p?.causticGain,1),+!!Se),n.uniform3f(e.c.color,o[0],o[1],o[2]);let h=Z(p?.causticSamples,8);n.uniform1i(e.c.samples,Math.min(2147483647,Math.max(1,Math.round(h)))),n.uniform2f(e.c.kappa,i.kappa,i.kappaDark),n.uniform4f(e.c.cloth,a[0],a[1],a[2],a[3]),n.uniform1f(e.c.opacity,1),n.uniform1f(e.c.bend,Z(p?.causticBend,1)),n.uniform1f(e.c.dispersion,Z(p?.dispersion,0)),n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),Le||(n.clearBufferfv(n.COLOR,0,Yc),n.clearBufferfv(n.COLOR,1,Xc)),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendEquation(n.MIN),n.uniform1i(e.c.phase,Wc),Le||n.drawElements(n.TRIANGLE_STRIP,dt,n.UNSIGNED_INT,f),n.blendEquation(n.FUNC_ADD),ze(`caustic-min`),Re(`caustic-compose`),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.BLEND),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,t.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,t.reflect),n.uniform1i(e.c.phase,Gc),Le||n.drawElements(n.TRIANGLE_STRIP,dt,n.UNSIGNED_INT,f),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),ze(`caustic-compose`)},On=e=>{if(!l)return!0;let t=e=>e!==void 0,n=w(),r=e.material?.name,i=r===`silk`?`silk`:r===`rubber`?`rubber`:`standard`,a=e.plyNormal?W(i).poll():null;if(a===void 0?n=!1:a===null&&(r===`silk`&&!t(G.poll())&&(n=!1),r===`rubber`&&!t(re.poll())&&(n=!1)),r===`glass`){let r=J.poll();(r===void 0||r&&wn(e).kappa>0&&!t(Ge()))&&(n=!1)}return e.print&&!t(O.poll())&&(n=!1),n},kn,An=!1,jn=()=>u.some(e=>e.pending())||(Me?.pending()??!1)||(Ne?.pending()??!1)||(je?.pending()??!1)||(Tt?.pending()??!1),Mn=()=>[...u.map(e=>e.settle()),Me?.settle()??!0,Ne?.settle()??!0,je?.settle()??!0,Tt?.settle()??!0].every(Boolean),Nn=()=>{if(!l||An||!jn())return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(An=!0,e.call(globalThis,Pn))},Pn=()=>{An=!1,n.isContextLost?.()||(t.inputPending?.()===!0?Nn():Mn()?(kn?.(),t.onProgramsRedrawn?.()):Nn())},Fn=()=>new Promise(e=>{if(!l){e();return}let r=globalThis.MessageChannel,i=typeof r==`function`?new r:void 0,a=()=>{i?i.port2.postMessage(0):setTimeout(s,0)},o=()=>{i?.port1.close(),e()},s=()=>{try{if(n.isContextLost?.()){o();return}if(jn()){Mn()&&(kn?.(),t.onProgramsRedrawn?.()),a();return}if(hn&&gn&&Tt?.provisional()){Tt.linkSettled()&&bn(),a();return}o()}catch(t){i?.port1.close(),console.error(t),e()}};i&&(i.port1.onmessage=s),s()}),Ln=(e,t,n,r,i,a)=>{let o=null,s=1,c={amount:t.amount,length:Z(t.length,0),curl:Z(t.curl,0),lean:Z(t.lean,0),width:Z(t.width,0),tolerance:Z(t.tolerance,0)},l=n/2+3*Math.max(0,c.length)*n+Gr(c,n),u=a?Array.from(a.lo):[1/0,1/0,1/0],d=a?Array.from(a.hi):[-1/0,-1/0,-1/0];a||(Ae.length<e.count*6&&(Ae=new Float64Array(e.count*6)),Ae.fill(NaN,0,e.count*6));for(let t=0;!a&&t<e.count;t+=1){let n=e.start[t],r=e.start[t+1],i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0,f=r>n;for(let t=n;t<r;t+=1){let n=e.center[t*3],r=e.center[t*3+1],p=e.center[t*3+2];Number.isFinite(n)?(u[0]=Math.min(u[0],n),d[0]=Math.max(d[0],n),n<i&&(i=n),n>s&&(s=n)):f=!1,Number.isFinite(r)?(u[1]=Math.min(u[1],r),d[1]=Math.max(d[1],r),r<a&&(a=r),r>c&&(c=r)):f=!1,Number.isFinite(p)?(u[2]=Math.min(u[2],p),d[2]=Math.max(d[2],p),p<o&&(o=p),p>l&&(l=p)):f=!1}if(f){let e=t*6;Ae[e]=i,Ae[e+1]=a,Ae[e+2]=o,Ae[e+3]=s,Ae[e+4]=c,Ae[e+5]=l}}[...u,...d,l].every(Number.isFinite)&&(o={lo:u.map(e=>e-l),hi:d.map(e=>e+l)}),s=0;for(let e of[u[0]-l,d[0]+l])for(let t of[u[1]-l,d[1]+l])for(let n of[u[2]-l,d[2]+l]){let a=i/(r[3]*e+r[7]*t+r[11]*n+r[15]);!(a>=0)||!Number.isFinite(a)?s=1/0:s!==1/0&&(s=Math.max(s,a))}return{scale:s,bounds:o}},Rn=(e,t,n)=>{p=!1,Vn(e,t,n),p&&!d&&(d=!0,zn())},zn=()=>{let e=f;f=void 0,e&&(je??=wo(n),je.targets(e),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight)),Bn()},Bn=()=>{let e=m;m=void 0;let t=h;if(h=!1,!(e===void 0&&!t||!Ct(n)||n.isContextLost?.())){if(e!==void 0){let t=Yn();t&&(t.warm(e),Jn??=Ni(n,ec,Zs,mc,qn))}Gn()}},Vn=(e,t,l)=>{if(Ie=!1,hn=void 0,gn=void 0,t.band&&e.band&&e.bandNormal){B=t.material?.name===`silk`,ne=t.material?.name===`rubber`,le=t.material?.name===`glass`,V=!0,mn(e,t);return}if(g||(g=!0,Bn()),!On(t))return;p=!0;let u=t.material;B=u?.name===`silk`,ne=u?.name===`rubber`,le=u?.name===`glass`,V=!1;let m=e.start[e.count]??0;if(e.count===0||m===0){if(Re(`clear`),Wt(t,t.print!==void 0),ze(`clear`),t.print){let r=$e?.transform??1,{camera:i}=Gt(e,t,n.drawingBufferWidth/r,n.drawingBufferHeight/r);L(t,I(i,F))}return}let h=le?pe():void 0,_=wn(t),v=_.kappaDark>0,y=h&&_.kappa>0?qe():void 0,C=nl(t.background),w=Tn(C,_),T=[0,1,2].every(e=>w[e]<=C[e]),E=[0,1,2].every(e=>w[e]>=C[e]),D=t.print===void 0&&C[3]>=1&&(T||E);Re(`clear`),Wt(t,t.print!==void 0||!y&&v&&!D),ze(`clear`),Re(`prepare`);let O=$e?.transform??1,k=n.drawingBufferWidth/O,A=n.drawingBufferHeight/O,j=t.mesh??{},M=Z(j.threadWiden,0),N=Z(j.threadMinRadius,Gs),P=Xs(j.tuckRatio),{camera:R,zoom:ee,center:H,width:U,zLimit:re}=Gt(e,t,k,A,l?.zLimit,l?.box),ae=ee*(R.fov>0?R.eye:1)*O,oe=l?.sides??dl(R,ee,U,O,M,N),W=!1,G=!1,ce=!1;l?l.prepare(R.view,{camera:R,sides:oe,pixelScale:ae,width:U,widen:M,minRadius:N,tuck:P}):Ue(`items`,()=>{let t=Math.max(1,Math.ceil(m*3/ec));W=t>tt,W&&(tt=t,et=new Float32Array(ec*t*4)),Si(e,et);let r=Math.max(1,Math.ceil(m/ec));G=r>rt,G&&(rt=r,nt=new Float32Array(ec*r*rc)),Vt(e,nt);let i=Math.max(1,Math.ceil(Zs*e.count/ec));ce=i>at,ce&&(at=i,it=new Float32Array(ec*i*4)),h&&_e.length<m*4&&(_e=new Float64Array(m*4)),xl(e,et,it,R,{pixelScale:ae,radius:U/2,widen:M,minRadius:N,fringe:ic,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:P},h?_e:void 0),Rt(e,oe,R.view),bt(e,R.view)});let q=()=>{if(_t??=n.createBuffer(),!_t)throw Error(`Unable to create reverse strip buffer`);if(n.bindVertexArray(Je),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,_t),vt!==gt){let e=new Uint32Array(dt);for(let t=0;t<dt;t+=1)e[t]=ht[dt-1-t];n.bufferData(n.ELEMENT_ARRAY_BUFFER,e,n.STATIC_DRAW),vt=gt}},ue=t.plyNormal,de=ue?se(B?`silk`:ne?`rubber`:`standard`):null,fe=de?void 0:B?K():void 0,J=de||fe?void 0:ne?ie():void 0,Y=de?.[0]??fe??J??b,me=de?.[1]??(fe?z:J?te:void 0)??x,he=de!==null&&B,ge=de!==null&&ne;n.bindVertexArray(Je),l?(n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,Xe),n.activeTexture(i),n.bindTexture(n.TEXTURE_2D,Ze),n.activeTexture(a),n.bindTexture(n.TEXTURE_2D,Qe)):(Ue(`upload`,()=>{n.activeTexture(r),Ut(Xe,et,tt,W),n.activeTexture(i),Ut(Ze,nt,rt,G),n.activeTexture(a),Ut(Qe,it,at,ce)}),xt=void 0),n.activeTexture(n.TEXTURE0),I(R,Ot);let ve=2*R.depthExtent,ye=Fr(t,Dt),be=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},X=t.light?.elevation??Math.PI/4,xe=nl(t.layers[0]?.color??`#ffffff`),Se=R.view,Ce=Ht(Z(t.light?.size,0)),we=Z(Math.sin(X),0),Be=({program:e,u:t,rubber:r,plyNormal:i})=>(n.useProgram(e),n.uniform1i(t.points,Ci.points),n.uniform1i(t.shadowPoints,Ci.shadow),n.uniform1i(t.lines,Ci.lines),n.uniform1i(t.texWidth,ec),n.uniform1i(t.sides,oe),n.uniformMatrix4fv(t.viewProj,!1,Ot),n.uniform1f(t.pixelScale,ae),n.uniform1f(t.radius,U/2),n.uniform1f(t.widen,M),n.uniform1f(t.minRadius,N),n.uniform3f(t.plane,H.x,H.y,ve),n.uniform4f(t.shading,ye.ambient,ye.diffuse,ye.specular,ye.shininess),n.uniform3f(t.light,be.x*Math.cos(X),be.y*Math.cos(X),Math.sin(X)),n.uniform3f(t.color,xe[0],xe[1],xe[2]),n.uniform4f(t.ply,ye.ply,ye.plyPitch,ye.plyContrast,ye.plySlope),R.fov>0?n.uniform4f(t.eye,H.x+Se[2]*R.eye,H.y+Se[6]*R.eye,Se[10]*R.eye,1):n.uniform4f(t.eye,Se[2],Se[6],Se[10],0),ue&&i&&n.uniform4f(i,Z(ue.gain,0),_c[ue.profile]??_c.wave,Z(ue.notch,0),0),(fe||he)&&u&&(n.uniform4f(t.silk,Z(u.gloss,0),Math.max(0,Z(u.sharpness,0)),Z(u.shift,0),Math.min(1,Math.max(0,Z(u.dim,0)))),n.uniform1f(t.streak,Math.max(0,Z(u.streak,Qs)))),(J||ge)&&u&&r&&n.uniform3f(r,Z(u.gloss,0),Math.max(0,Z(u.sharpness,0)),Z(u.rim,0)),n.uniform4f(t.shadowColor,w[0],w[1],w[2],w[3]),n.uniform1f(t.fringe,ic),n.uniform4f(t.penumbra,Ce,we,be.x,be.y),n.uniform1f(t.tuck,P),n.uniform3f(t.cloth,C[0],C[1],C[2]),n.uniform2f(t.viewport,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform1i(t.orderTex,Ci.glassWindow),n.uniform1i(t.remapP,l?.remap?l.remap.points:0),n.uniform1i(t.orderRow0,l?.remap?l.remap.row0:0),t);l?.remap&&(n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,l.remap.texture),n.activeTexture(n.TEXTURE0));let Ve=Be(me),He=Be(Y);n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);let We=Uint32Array.BYTES_PER_ELEMENT,Ge=(ct+lt+ut)*We,Ke=l?.remap?e.count*(2*l.remap.points-2)*3:0,ot=()=>{l?.remap?n.drawArrays(n.TRIANGLES,0,Ke):n.drawElements(n.TRIANGLE_STRIP,dt,n.UNSIGNED_INT,Ge)},st=t.fuzz,pt=st!==void 0&&Number.isFinite(st.amount)&&st.amount>0&&!t.band,mt=st&&pt?Ln(e,st,U,Ot,ae,l?.centerBox):null,yt=mt?mt.scale:1,St=mt?mt.bounds:null,Ct=st&&pt?{items:e,order:ft.subarray(0,e.count),fuzz:st,threadWidth:U,offsetX:Z(e.offsetX,0),offsetY:Z(e.offsetY,0),viewProj:Ot,nearScale:yt,pixelScale:ae,transform:O,eye:R.fov>0?[H.x+Se[2]*R.eye,H.y+Se[6]*R.eye,Se[10]*R.eye,1]:[Se[2],Se[6],Se[10],0],light:[be.x*Math.cos(X),be.y*Math.cos(X),Math.sin(X)],color:xe,ambient:ye.ambient,diffuse:ye.diffuse,...h&&$c(t)!==void 0?{opacity:$c(t)}:{},sheen:Qc(t),seam:Te,path:Ee??`precompute`,probe:De,flow:l?.flow??e.flow,flowReach:typeof st.flowReach==`number`?st.flowReach:NaN,holeWindow:(typeof st.holeWindow==`number`?st.holeWindow:NaN)*U,onPrecompute:Fe,tuck:{ratio:P,widen:M,minRadius:N},...l?.orderSet?{orderSet:l.orderSet}:{},exact:ke,...l?.centerBox?{}:{lineBoxes:Ae.subarray(0,e.count*6)}}:null,wt=Ct&&_.kappaDark>0&&typeof st?.shadow==`number`&&Number.isFinite(st.shadow)&&st.shadow>0?st.shadow:0;if(ze(`prepare`),y&&h){if(Dn(y,h,t,_,C,xe,be,X,Be,Ge),Ct&&wt>0&&!Le){Ie=!0,Me??=$a(n,Je,tc,nc),Ne??=go(n),je??=wo(n),Re(`shadow`);let e=je.targets([]),t=Ne.draw(Me,{frame:Ct,zLimit:re,tanBeta:Ce,sinElevation:we,bandScale:ee*O,zoom:ee,bounds:St,hook:Pe,exact:ke});if(t&&e){n.enable(n.BLEND),n.blendEquation(E&&!T?n.MAX:n.MIN),n.colorMask(!0,!0,!0,!0);let e=fn(C,w,_,!1,wt);je.compose(!1,C,e.color,Le,{...t,strength:e.strength},pn(t,[]))}n.useProgram(y.program),n.bindVertexArray(Je),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.blendEquation(n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),ze(`shadow`)}}else if(v){let e=Oe&&!h?vo(t.shadow?.coreDownscale,t.shadow?.penumbraDownscale,Ce>0&&we>0):null,r=!!Ct&&wt>0&&!Le,i=!!(e||r);i&&!d&&(f=e??[]);let a=i&&d;a&&(je??=wo(n));let o=!!je&&a,s=o?je.targets(e??[]):null,c=s&&s.length>0?s:null;o&&n.useProgram(Y.program);let l=!D,u=D&&T?n.MIN:n.MAX;Re(`shadow`),n.disable(n.DEPTH_TEST),l&&n.colorMask(!1,!1,!1,!0),n.blendEquation(u);let p=D?pc:lc;if(!c)n.uniform1i(He.mode,p),Le||ot();else{let e=e=>{n.uniform4f(He.shadowSplit,e.scale,e.kx,e.ky,0),n.uniform4f(He.shadowPiece,+!!e.cut,e.shrink,+!!e.weight,0),n.uniform1f(He.fringe,ic*e.scale),Le||ot()};n.uniform1i(He.mode,p);for(let t of c)t.framebuffer===null&&e(t);je.clear(Le),n.uniform1i(He.mode,lc),n.blendEquation(n.MAX);for(let t of c)t.framebuffer!==null&&(n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.viewport(0,0,t.width,t.height),n.colorMask(!0,!0,!0,!0),e(t));n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform4f(He.shadowSplit,0,0,0,0),n.uniform4f(He.shadowPiece,0,0,0,0),n.uniform1f(He.fringe,ic)}let m=null;if(r&&Ct&&!Le&&(Ie=!0,Me??=$a(n,Je,tc,nc),Ne??=go(n),m=Ne.draw(Me,{frame:Ct,zLimit:re,tanBeta:Ce,sinElevation:we,bandScale:ee*O,zoom:ee,bounds:St,hook:Pe,exact:ke}),n.useProgram(Y.program),n.bindVertexArray(Je),n.enable(n.BLEND),n.blendEquation(u),n.colorMask(!l,!l,!l,!0)),(c||m)&&je){n.enable(n.BLEND),n.blendEquation(u),n.colorMask(!l,!l,!l,!0);let e=pn(m,c??[]),t=fn(C,w,_,l,wt);je.compose(l,C,m?t.color:w,Le,m?{...m,strength:t.strength}:void 0,e),n.useProgram(Y.program),n.bindVertexArray(Je)}n.blendEquation(n.FUNC_ADD),l&&(n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.DST_ALPHA,n.ONE_MINUS_DST_ALPHA,t.print?n.ZERO:n.ONE,t.print?n.ONE:n.ZERO),n.uniform1f(He.fillAlpha,C[3]),n.uniform1i(He.mode,fc),Le||n.drawArrays(n.TRIANGLES,0,3),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE)),n.enable(n.DEPTH_TEST),ze(`shadow`)}let Tt=y&&h&&t.print?(e,r)=>{let i=nl(t.print.color);return n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,h.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,h.reflect),n.activeTexture(n.TEXTURE0),n.useProgram(y.program),n.bindVertexArray(Je),n.uniform1i(y.c.phase,Gc),n.uniform4f(y.c.cloth,i[0],i[1],i[2],i[3]),n.uniform1f(y.c.opacity,e),n.enable(n.STENCIL_TEST),e<1?(n.stencilMask(2),n.stencilFunc(n.EQUAL,3,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),n.colorMask(!1,!1,!1,!1),n.disable(n.BLEND),Le||ot(),n.colorMask(!0,!0,!0,!0),n.useProgram(r.program),n.bindVertexArray(r.vao),n.stencilMask(0),n.stencilFunc(n.EQUAL,1,3),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(r.cover,1),n.uniform4f(r.color,i[0],i[1],i[2],e),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),Le||n.drawArrays(n.TRIANGLES,0,3),n.useProgram(y.program),n.bindVertexArray(Je),n.stencilMask(2),n.stencilFunc(n.NOTEQUAL,0,2),n.stencilOp(n.KEEP,n.KEEP,n.ZERO),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),q(),Le||n.drawElements(n.TRIANGLE_STRIP,dt,n.UNSIGNED_INT,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye)):(n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),Le||ot()),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.bindVertexArray(r.vao),n.useProgram(r.program),!0}:void 0;L(t,Ot,Tt,Tt!==void 0),h?(En(h,e,t,R,xe,ye,H),Ct&&(Ie=!0,Re(`hair`),n.bindVertexArray(Je),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!1,!1,!1,!1),Le||n.clear(n.DEPTH_BUFFER_BIT),n.useProgram(S.program),n.uniform1i(S.u.mode,cc),n.uniformMatrix4fv(S.u.viewProj,!1,Ot),n.uniform3f(S.u.plane,H.x,H.y,ve),Le||n.drawArrays(n.TRIANGLE_STRIP,0,4),n.useProgram(Y.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(He.mode,sc),Le||n.drawElements(n.TRIANGLES,ct,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),lt>0&&(n.uniform1i(He.mode,uc),Le||n.drawElements(n.TRIANGLES,lt,n.UNSIGNED_INT,ct*We)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.colorMask(!0,!0,!0,!0),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),Me??=$a(n,Je,tc,nc),Me.draw(Ct,Le),ze(`hair`))):(Re(`cloth`),n.useProgram(S.program),n.uniform1i(S.u.mode,cc),n.uniformMatrix4fv(S.u.viewProj,!1,Ot),n.uniform3f(S.u.plane,H.x,H.y,ve),n.depthMask(!0),n.depthFunc(n.LESS),Le||n.clear(n.DEPTH_BUFFER_BIT),n.colorMask(!1,!1,!1,!1),Le||n.drawArrays(n.TRIANGLE_STRIP,0,4),n.colorMask(!0,!0,!0,!0),ze(`cloth`),Re(`tube`),n.useProgram(Y.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(He.mode,sc),Le||n.drawElements(n.TRIANGLES,ct,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),lt>0&&(n.uniform1i(He.mode,uc),Le||n.drawElements(n.TRIANGLES,lt,n.UNSIGNED_INT,ct*We)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),ze(`tube`),Re(`ribbon`),n.useProgram(me.program),n.uniform1i(Ve.mode,dc),n.uniform1i(Ve.ribbonPass,0),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!0,!0,!0,!0),Le||ot(),n.uniform1i(Ve.ribbonPass,3),((e,t)=>{n.depthFunc(e),n.colorMask(t,t,t,t),n.depthMask(!1),Le||ot()})(n.LESS,!0),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),ze(`ribbon`),Ct&&(Ie=!0,Re(`hair`),Me??=$a(n,Je,tc,nc),Me.draw(Ct,Le),ze(`hair`)))},Hn=(e,t,n)=>{kn=()=>Hn(e,t),He(n,()=>Rn(e,t)),Nn()},Un,Wn,Gn=()=>{if(Un!==void 0)return Un;if(!_())return h=!0,`wait`;Wn??=Io(n,ec,Zs);let e=Wn.poll();return e===void 0?`wait`:(Un=e,e)},Kn,qn={checkFramebuffer:!1},Jn,Yn=()=>{if(Kn===void 0)try{Kn=Ws(n,ec,Zs),Kn&&!Jn&&_()&&(Jn=Ni(n,ec,Zs,mc,qn))}catch(e){console.error(e),Kn=null}return Kn},Xn,Zn,Qn=(e,t,r)=>{let i=(e,t)=>{n.bindTexture(n.TEXTURE_2D,e),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,ec,t,0,n.RGBA,n.FLOAT,null),n.bindTexture(n.TEXTURE_2D,null)};e>tt&&(tt=e,et=new Float32Array(ec*e*4),i(Xe,e)),t>rt&&(rt=t,nt=new Float32Array(ec*t*rc),i(Ze,t)),r>at&&(at=r,it=new Float32Array(ec*r*4),i(Qe,r))},$n=(e,t,r)=>{let i=t.mesh??{},a=t.view;return[e,n.drawingBufferWidth,n.drawingBufferHeight,r,a?.tilt,a?.turn,a?.zoom,a?.center?.x,a?.center?.y,i.cameraFov,i.threadWiden,i.threadMinRadius,i.tuckRatio,t.width]},er=function*(e,t,r,i,a){let o=e.levels,s=o.length,c=o[0],l=c.start[c.count]??0,u=c.count,d=n.drawingBufferWidth/i,f=n.drawingBufferHeight/i,p=t.mesh??{},m=Z(p.threadWiden,0),h=Z(p.threadMinRadius,Gs),g=Xs(p.tuckRatio),_=[];for(let e of o)_.push(Gt(e,t,d,f)),yield;let v=Float64Array.from(_,e=>e.zLimit),y=0;for(let e=1;e<s;e+=1)v[e]>v[y]&&(y=e);let b=dl(_[y].camera,_[y].zoom,_[y].width,i,m,h),x=0;for(let e=0;e<u;e+=1){let t=c.start[e+1]-c.start[e];t>=2&&(x+=+(x>0)+2*t)}let S=Math.max(1,Math.ceil(l*3/ec)),C=Math.max(1,Math.ceil(l/ec)),w=Math.max(1,Math.ceil(Zs*u/ec)),T=ec*S*4,E=ec*C*rc,D=ec*w*4,O=new Uint32Array(x*s),k=[],A=new Float64Array(6*s);for(let e=0;e<s;e+=1){let t=o[e];A.fill(1/0,6*e,6*e+3),A.fill(-1/0,6*e+3,6*e+6);for(let n=0;n<l;n+=1)for(let r=0;r<3;r+=1){let i=t.center[n*3+r];Number.isFinite(i)&&(i<A[6*e+r]&&(A[6*e+r]=i),i>A[6*e+3+r]&&(A[6*e+3+r]=i))}let n=new Int32Array(t.count);pl(t,_[e].camera.view,n),k.push(n),yt(t,n,O,e*x),yield}let j=e.layers?.items??o,M=j.length,N=e.layers?.knots;if(!N){N=new Float32Array(M*u);for(let t=0;t<u;t+=1)for(let n=0;n<M;n+=1)N[t*M+n]=e.stretches[n]}let P=new Int32Array(u);for(let e=0;e<u;e+=1){let t=1;for(;t<M&&N[e*M+t]>N[e*M+t-1];)t+=1;P[e]=t}let F=u>0?c.start[1]-c.start[0]:0,I=F>0;for(let e=0;I&&e<u;e+=1)c.start[e]!==e*F&&(I=!1);I&&c.start[u]!==u*F&&(I=!1);let L=a.createSet(N,M,{points:S,shadow:C,lines:w},l,u,e.stackLift),R=!1;try{let t=new Float32Array(T),o=new Float32Array(E),c=new Float32Array(D);for(let e=0;e<M;e+=1){yield;let r=j[e],{camera:l,zoom:d,width:f}=_[Math.min(e,s-1)],p={pixelScale:d*(l.fov>0?l.eye:1)*i,radius:f/2,widen:m,minRadius:h,fringe:ic,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:g};if(t.fill(0),o.fill(0),c.fill(0),!I)Si(r,t),Vt(r,o),xl(r,t,c,l,p);else{let n=[];for(let t=0;t<u;t+=1)P[t]>e&&n.push(t);for(let e=0;e<n.length;e+=128){let i=n.slice(e,e+128),a=i.length,s={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*F),center:new Float64Array(a*F*3),shadow:new Float64Array(a*F*2),normal:new Float64Array(a*F*2),lightSide:new Float64Array(a*F)};i.forEach((e,t)=>{let n=e*F;s.center.set(r.center.subarray(n*3,(n+F)*3),t*F*3),s.shadow.set(r.shadow.subarray(n*2,(n+F)*2),t*F*2),s.normal.set(r.normal.subarray(n*2,(n+F)*2),t*F*2),s.lightSide.set(r.lightSide.subarray(n,n+F),t*F)});let u=new Float32Array(a*F*12),d=new Float32Array(a*F*rc),f=new Float32Array(a*Zs*4);Si(s,u),Vt(s,d),xl(s,u,f,l,p),i.forEach((e,n)=>{let r=(e-n)*F;t.set(u.subarray(n*F*12,(n+1)*F*12),e*F*12);for(let r=0;r<F;r+=1)t[(e*F+r)*12+7]+=2*(e-n);o.set(d.subarray(n*F*rc,(n+1)*F*rc),e*F*rc);let i=e*Zs*4;c.set(f.subarray(n*Zs*4,(n+1)*Zs*4),i),c[i+9]+=r,c[i+10]+=r}),yield}}for(let[n,r,i]of[[`points`,S,t],[`shadow`,C,o],[`lines`,w,c]])for(let t=0;t<r;t+=16)a.uploadRows(L,n,e,t,Math.min(16,r-t),i),yield}yield;let l=n.createBuffer();if(!l)throw Error(`Unable to create stretch strip buffer`);let d=n.getParameter(n.VERTEX_ARRAY_BINDING);n.bindVertexArray(null);let f=n.getParameter(n.ELEMENT_ARRAY_BUFFER_BINDING);return n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,l),n.bufferData(n.ELEMENT_ARRAY_BUFFER,O,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,f),n.bindVertexArray(d),R=!0,{key:r,levels:e.stretches,zLimits:v,sides:b,orders:k,boxes:A,strips:O,ribbon:x,stripBuffer:l,set:L,pointRows:S,shadowRows:C,lineRows:w,orderLevel:-1,generation:-1}}finally{R||a.deleteSet(L)}},tr=ec,nr=function*(e,t,r,i,a,o,s){let c=e.gpu,l=c.count,u=c.wire.points,d=l*u,f=e.stretches,p=f.length,m=e.levels[0],h=n.drawingBufferWidth/i,g=n.drawingBufferHeight/i,v=t.mesh??{},y=Z(v.threadWiden,0),b=Z(v.threadMinRadius,Gs),x=Xs(v.tuckRatio),S=ei(m),C=function*(){let e=globalThis.requestAnimationFrame;if(typeof e!=`function`)return;let t=!1;for(e.call(globalThis,()=>{t=!0});!t;)yield`wait`},w=function*(){for(o.fence();!o.fenceDone();)yield`wait`;for(yield*C();o.pullNext();)yield`wait`};if(o.inputsOwner()!==c.inputs)throw Error(`stretchGpu: 線ごとの入力がこの表のものでない`);for(;!_();)yield`wait`;Jn||=Ni(n,ec,Zs,mc,qn);let T=Jn;for(;;){let e=o.programsReady(c.wire.model),t=T.ready();if(e&&t)break;yield`wait`}o.begin(l,c.wire);let E,D=!1;try{for(let e=0;e<l;e+=tr)o.bound(e,Math.min(l,e+tr));yield;for(let e=0;e<l;e+=tr)o.knots(f,e,Math.min(l,e+tr),c.knots),yield;let e=Gt(m,t,h,g,0,S).camera.view;for(let t=0;t<p;t+=1)o.solve(f[t],-1),o.shape(),o.reduceBox(t),o.sort(t,p,e),yield;o.stageBoxes(),o.stageKnots(),yield*w();let s=Float64Array.from(o.readBoxes(p)),_=[];for(let e=0;e<p;e+=1){let n=s[6*e+5];_.push(Gt(m,t,h,g,Number.isFinite(n)&&n>0?n:0,S))}let v=Float64Array.from(_,e=>e.zLimit),C=0;for(let e=1;e<p;e+=1)v[e]>v[C]&&(C=e);let O=dl(_[C].camera,_[C].zoom,_[C].width,i,y,b),k=o.readKnots(),A=p;for(let e=0;e<l;e+=1){let t=1;for(;t<32&&k[e*32+t]>k[e*32+t-1];)t+=1;t>A&&(A=t)}A=Math.min(A,32);let j=new Float32Array(l*A);for(let e=0;e<l;e+=1)for(let t=0;t<A;t+=1)j[e*A+t]=k[e*32+Math.min(t,31)];let M=Math.max(1,Math.ceil(d*3/ec)),N=Math.max(1,Math.ceil(d/ec)),P=Math.max(1,Math.ceil(Zs*l/ec));E=a.createEmptySet(A,{points:M,shadow:N,lines:P},d,l);let F=a.textures(E),L=T.pass();if(!L)throw Error(`stretchGpu: 縁の印の pass を作れない`);let R=new Float32Array(16);for(let e=0;e<A;e+=1){let{camera:t,zoom:r,width:a}=_[Math.min(e,p-1)];o.solve(0,e),o.shape(),o.pack(x,c.light,{texture:F.shadow,layer:e,rows:N},e,A),L.setBaseTextures(o.basePoints(),o.baseLines(),d,l),L.run({viewProj:I(t,R),pixelScale:r*(t.fov>0?t.eye:1)*i,radius:a/2,widen:y,minRadius:b,tuck:x,fringe:ic,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:F.points,pointRows:M,lines:F.lines,lineRows:P,pointLayer:e,lineLayer:e}),yield}o.writeKnots(F.lineE,F.eRows,A),o.stageOrders(p),o.stageZ(A),yield*w();let z=o.readOrders(p),{z:ee,tops:B}=o.readZ(A),V=o.orderRows(),H=o.takeOrders();return o.end(),D=!0,{key:r,levels:f,zLimits:v,sides:O,orders:z,boxes:s,strips:new Uint32Array,ribbon:0,stripBuffer:null,set:E,pointRows:M,shadowRows:N,lineRows:P,orderLevel:-1,generation:-1,gpu:{orders:H,orderRows:V,knots:j,layers:A,count:l,points:u,z:ee,tops:B}}}finally{D||(E&&a.deleteSet(E),o.end())}},rr=e=>{let t=Xn;t&&t!==e&&(Un?.deleteSet(t.set),t.stripBuffer&&n.deleteBuffer(t.stripBuffer),t.gpu&&n.deleteTexture(t.gpu.orders)),Qn(e.pointRows,e.shadowRows,e.lineRows),Xn=e},ir=()=>{let e=Zn;Zn=void 0,e&&e.steps.return(void 0)},ar=e=>!e.band&&e.material?.name!==`glass`,or=(e,t)=>{if(!ar(t))return;let n=e.levels,r=n.length;if(r<2||r>16||e.stretches.length!==r)return;if(e.gpu){let r=Yn(),i=n[0];if(!r||e.gpu.count!==i.count||i.count===0||i.start[i.count]!==i.count*e.gpu.wire.points)return;let a=Gn();if(a===`wait`)return`wait`;if(!a)return;let o=$e?.transform??1;return{pass:a,key:$n(e,t,o),transform:o,gpu:r}}let i=e.layers;if(i&&(i.items.length<2||i.items.length>32||i.knots.length!==i.items.length*n[0].count||i.items.some(e=>e.count!==n[0].count))||!i&&r>32)return;let a=n[0];if(a.count===0||(a.start[a.count]??0)===0)return;let o=Gn();if(o===`wait`)return`wait`;if(!o)return;let s=$e?.transform??1;return{pass:o,key:$n(e,t,s),transform:s}},sr=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n])),cr=(e,t,r,i=!1)=>{if(n.isContextLost?.())return`refused`;let a=or(e,t);if(!a)return`refused`;if(a===`wait`)return`pending`;let{pass:o,key:s,transform:c,gpu:l}=a;if(Xn&&sr(Xn.key,s))return lr(Xn,e,t),`ready`;if(Zn&&!sr(Zn.key,s)&&ir(),!Zn){if(l&&l.inputsOwner()!==e.gpu?.inputs)return`refused`;l&&Me&&t.fuzz!==void 0&&t.fuzz.amount>0&&Me.warmOrderSet();let n={block:i};Zn={key:s,mode:n,steps:l?nr(e,t,s,c,o,l,n):er(e,t,s,c,o)}}let u=Zn;for(u.mode.block=i;r();){let n;try{n=u.steps.next()}catch(e){throw Zn=void 0,e}if(n.done)return Zn=void 0,rr(n.value),lr(n.value,e,t),zt(e.levels[0],n.value.sides,Nt),`ready`;if(n.value===`wait`)return`pending`}return`pending`},lr=(e,t,n)=>{let r=n.fuzz;if(!Me||r===void 0||!(Number.isFinite(r.amount)&&r.amount>0))return;let i=e.gpu;Me.prepareOrderSet(e.orders,t.levels[0].count,i?{texture:i.orders,blockRows:i.orderRows}:void 0)},ur=(e,t)=>{let n=or(e,t);return n!==void 0&&n!==`wait`&&Xn!==void 0&&sr(Xn.key,n.key)},dr=(e,t)=>{let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=e[i+1]-e[i];return{k0:i,f:a>0?Math.min(1,Math.max(0,(r-e[i])/a)):0}},fr=(e,t,n)=>{if(!On(n))return!1;kn=()=>fr(e,t,n);try{return pr(e,t,n)}finally{Nn()}},pr=(e,t,r)=>{let i=or(e,r);if(!i||i===`wait`||!Xn||!sr(Xn.key,i.key))return!1;let a=i.pass,o=e.levels[0],s=Xn,c=t.e;if(t.lines){c=-1/0;for(let e=0;e<t.lines.length;e+=1)t.lines[e]>c&&(c=t.lines[e])}let l=dr(s.levels,c),u=s.zLimits[l.k0]+(s.zLimits[l.k0+1]-s.zLimits[l.k0])*l.f;typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(u=t.zLimit);let d,f=r.fuzz;if(f!==void 0&&Number.isFinite(f.amount)&&f.amount>0){let e=t.e;if(t.lines){e=1/0;for(let n=0;n<t.lines.length;n+=1)t.lines[n]<e&&(e=t.lines[n])}let n=dr(s.levels,e),r=dr(s.levels,c),i=n.k0,a=r.f>0?r.k0+1:r.k0,o=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let e=i;e<=a;e+=1)for(let t=0;t<3;t+=1)o[t]=Math.min(o[t],s.boxes[6*e+t]),l[t]=Math.max(l[t],s.boxes[6*e+3+t]);typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(l[2]=t.zLimit),d={lo:o,hi:l}}let p=dr(s.levels,t.e),m=p.f<.5?p.k0:p.k0+1,h=s.gpu;return Rn(o,r,{zLimit:u,sides:s.sides,...d?{centerBox:d,orderSet:{orders:s.orders,index:m}}:{},...t.flow?{flow:t.flow}:{},...h?{remap:{texture:h.orders,row0:m*h.orderRows,points:h.points}}:{},prepare:e=>{if(Rt(o,s.sides,e),!h&&s.stripBuffer&&s.ribbon===dt&&(s.orderLevel!==m||s.generation!==gt)){n.bindVertexArray(Je),n.bindBuffer(n.COPY_READ_BUFFER,s.stripBuffer);let e=Uint32Array.BYTES_PER_ELEMENT;n.copyBufferSubData(n.COPY_READ_BUFFER,n.ELEMENT_ARRAY_BUFFER,m*dt*e,mt*e,dt*e),n.bindBuffer(n.COPY_READ_BUFFER,null),n.bindVertexArray(null),ft.set(s.orders[m]),ht.set(s.strips.subarray(m*dt,(m+1)*dt)),gt+=1,s.orderLevel=m,s.generation=gt}xt=void 0,a.interpolate(s.set,t.e,t.lines,{points:Xe,pointRows:s.pointRows,shadow:Ze,shadowRows:s.shadowRows,lines:Qe,lineRows:s.lineRows})}}),!0},mr=(e,t,r)=>{if(n.isContextLost?.())return!1;let i=Yn();if(!i)return!1;if(t.length<r*2*4)throw Error(`stretchInputs: 入力が短い`);return i.setInputs(e,t,r),!0},hr=(e,t,n)=>{let r=Xn,i=r?.gpu;if(!r||!i||r.key[0]!==e)return;let a=i.layers,o=i.count,s=i.points,c=i.knots,l=Math.min(4,o),u=new Int32Array(l).fill(-1),d=new Float64Array(l).fill(-1/0),f=new Int32Array(l),p=new Float64Array(l);for(let e=0;e<o;e+=1){let r=t!==void 0&&t.length===o?t[e]:n,s=e*a,m=Math.min(c[s+a-1],Math.max(c[s],Number.isFinite(r)?r:c[s])),h=0;for(let e=1;e<a-1;e+=1)m>=c[s+e]&&c[s+e+1]>c[s+e]&&(h=e);let g=c[s+h],_=c[s+h+1],v=g<=0,y=v?Math.sqrt(Math.max(m,0)):m-g,b=v?Math.sqrt(Math.max(_,0)):_-g,x=b>0?Math.min(1,Math.max(0,y/b)):0,S=i.tops[h*o+e],C=S+(i.tops[(h+1)*o+e]-S)*x;if(!(C>d[l-1]))continue;let w=l-1;for(;w>0&&C>d[w-1];)d[w]=d[w-1],u[w]=u[w-1],f[w]=f[w-1],p[w]=p[w-1],--w;d[w]=C,u[w]=e,f[w]=h,p[w]=x}let m=0;for(let e=0;e<l;e+=1){let t=u[e];if(t<0)continue;let n=f[e]*o*s+t*s,r=n+o*s,a=p[e];for(let e=0;e<s;e+=1){let t=i.z[n+e]+(i.z[r+e]-i.z[n+e])*a;t>m&&(m=t)}}return m},gr=(e,t,n)=>{let r=Yn();if(r&&r.inputsOwner()===e.inputs)return r.probe(t,n,e.wire,e.count)},_r,vr,yr=new Float32Array(16),br=(e,t,r,i,a)=>{let o=e.start[e.count]??0,s=$e?.transform??1,c=n.drawingBufferWidth/s,l=n.drawingBufferHeight/s,u=t.mesh??{},d=Z(u.threadWiden,0),f=Z(u.threadMinRadius,Gs),{camera:p,zoom:m,width:h,zLimit:g}=Gt(e,t,c,l),_=Math.max(1,Math.ceil(o*3/ec)),v=Math.max(1,Math.ceil(o/ec)),y=Math.max(1,Math.ceil(Zs*e.count/ec)),b=new Float32Array(ec*_*4),x=new Float32Array(ec*y*4),S=new Float32Array(ec*v*rc);return Ue(`items`,()=>{Si(e,b),Vt(e,S),xl(e,b,x,p,{pixelScale:m*(p.fov>0?p.eye:1)*s,radius:h/2,widen:d,minRadius:f,fringe:ic,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:i});for(let e=0,t=7;e<o;e+=1,t+=12)b[t]=2*Math.floor(b[t]/2)}),Ue(`upload`,()=>{a.setBase(b,_,x,y,o,e.count),Qn(_,v,y)}),{key:r,items:e,tuck:i,zLimit:g,box:ei(e),shadow:S,pointRows:_,shadowRows:v,lineRows:y,orderView:void 0,orderGeneration:-1}},xr=(e,t,n,r)=>{if(!On(t))return!1;let i=He(r,()=>Cr(e,t,n));return i&&(kn=()=>xr(e,t,n)),Nn(),i},Sr,Cr=(e,t,r)=>{if(t.band||t.material?.name===`glass`)return!1;let a=t.fuzz;if(a!==void 0&&Number.isFinite(a.amount)&&a.amount>0||e.count===0||(e.start[e.count]??0)===0)return!1;if(_r===void 0){if(l){if(Sr??=Ni(n,ec,Zs,mc),!Sr.ready())return!1;_r=Sr.pass()}else _r=Pi(n,ec,Zs,mc)}let o=_r;if(!o)return!1;let s=Xs(t.mesh?.tuckRatio),c=vr;c&&c.key===r&&c.items===e&&Object.is(c.tuck,s)||(c=br(e,t,r,s,o),vr=c);let u=c;return Rn(e,t,{zLimit:u.zLimit,box:u.box,prepare:(t,r)=>{Ue(`items`,()=>{(St!==u||st!==r.sides)&&(Rt(e,r.sides,t),St=u);let n=u.orderView;n&&u.orderGeneration===gt&&Object.is(n[0],t[2])&&Object.is(n[1],t[6])&&Object.is(n[2],t[10])||(bt(e,t),u.orderView=[t[2],t[6],t[10]],u.orderGeneration=gt)}),xt!==u&&(Ue(`upload`,()=>{n.activeTexture(i),n.bindTexture(n.TEXTURE_2D,Ze),n.texSubImage2D(n.TEXTURE_2D,0,0,0,ec,u.shadowRows,n.RGBA,n.FLOAT,u.shadow),n.activeTexture(n.TEXTURE0)}),xt=u),o.run({viewProj:I(r.camera,yr),pixelScale:r.pixelScale,radius:r.width/2,widen:r.widen,minRadius:r.minRadius,tuck:r.tuck,fringe:ic,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:Xe,pointRows:u.pointRows,lines:Qe,lineRows:u.lineRows})}}),!0};return kt(t),{draw(e,t){Hn(ul(e),t)},drawTyped:Hn,drawStretch:fr,prepareStretch:cr,whenProgramsSettled:Fn,stretchReady:ur,stretchInputs:mr,stretchGpuUsable:e=>{let t=Yn();return t&&e&&_()?(t.warm(e),Ct(n)&&!n.isContextLost?.()&&Gn()):t&&e&&(m=e),t!==null},stretchTop:hr,stretchShapeProbe:gr,hairOrderTables:()=>Me?.orderTables()??null,stretchKnots:()=>{let e=Xn,t=e?.gpu;return e&&t?{grid:e.levels,layers:t.layers,count:t.count,knots:t.knots}:void 0},stretchStyleUsable:ar,drawCamera:xr,resize:At,materialNote:()=>B&&(V?Tt?.silkUnavailable()??!1:ee)||ne&&(V?Tt?.rubberUnavailable()??!1:U)||le&&(V?Tt?.glassUnavailable()??!1:q||Ke().failed)||le&&V&&(Tt?.thickUnavailable()??!1)||le&&V&&(Tt?.scatterUnavailable()??!1)||V&&(Tt?.boxWallUnavailable()??!1)?Ir:null,hairNote:()=>Ie&&(Me?.failed()??!1)?la:null,hairPathNote:()=>{let e=Ie&&Me?Me.bodyPath():null;return Me&&e?ua(Me.layerFormat(),e):null}}}var Tl=Object.freeze({strokeFoldBend:75,strokeTurnMax:120,strokeFoldWindow:3,strokeFoldMinBox:10,strokeFitGlobalIter:6,strokeFitGlobalReach:3,strokeFitSearch:5,strokeFitSearchCost:.3,strokeFitStrokeIter:4,strokeFitStrokeReach:2,strokeFitAngle:37,strokeFitSnapIter:6,strokeFitSnapReach:1,strokeFitSmooth:1,strokeFitTip:.5,strokeFitJoinReach:2,strokeFitJoinBand:1.5,strokeFitCrossTol:2}),El=64,Dl=1.25,Ol=Dl,kl=e=>Number.isFinite(e)?Math.max(0,Math.floor(e)):e===1/0?El:0,Al=e=>{if(!e.length)return 0;let t=Float64Array.from(e).sort(),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2},jl=(e,t)=>{if(!e.length)return 0;let n=Float64Array.from(e).sort();return n[Math.min(n.length-1,Math.floor(t*n.length))]},Ml=(e,t)=>{let n=10**t;return Math.round(e*n)/n};function Nl(e,t){try{return Rl(Hl(e,t,null))}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}function Pl(e,t,n,r,i){let a=Al(e);return{offMed:Ml(a,3),offP90:Ml(Math.max(a,jl(e,.9)),3),cover:Ml(t/Math.max(1,n),3),skelUnexplained:Ml(r/Math.max(1,i),3)}}function*Fl(e,t,n){try{return yield*Hl(e,t,n)}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}var Il=[`begin`,`icpSums`,`search`,`snap`,`quality`,`intersect`,`dup`];function Ll(e,t){let n={};for(let r of Il){let i=e[r];typeof i==`function`&&(n[r]=(...n)=>t(i.apply(e,n)))}return n}function Rl(e){let t=e.next();if(!t.done)throw Error(`同期の当てはめが GPU の読みを求めた`);return t.value}function zl(e,t){if(!(e[0]>=6))return null;let n=[[e[3],e[4],e[1]],[e[4],e[5],e[2]],[e[1],e[2],e[0]]],r=$l(n,[e[8],e[9],e[6]]),i=$l(n,[e[10],e[11],e[7]]);if(!r||!i)return null;let a=[r[0],r[1],r[2]+t[0]-r[0]*t[0]-r[1]*t[1],i[0],i[1],i[2]+t[1]-i[0]*t[0]-i[1]*t[1]];return a.every(Number.isFinite)?a:null}function Bl(e,t){let n=e[0];if(!(n>0))return null;let r=e[1]/n,i=e[2]/n,a=e[6]/n,o=e[7]/n,s=e[3]+e[5]-n*(r*r+i*i),c=e[8]+e[11]-n*(r*a+i*o),l=e[10]-e[9]-n*(r*o-i*a);if(!(s>=1e-9))return null;let u=c/s,d=l/s,f=a-(u*r-d*i),p=o-(d*r+u*i),m={a:u,b:d,tx:f+t[0]-u*t[0]+d*t[1],ty:p+t[1]-d*t[0]-u*t[1]};return Number.isFinite(m.a+m.b+m.tx+m.ty)?m:null}var Vl=e=>{let t=0,n=0,r=0;for(let i of e)for(let e of i)t+=e[0],n+=e[1],r+=1;return r>0&&Number.isFinite(t+n)?[t/r,n/r]:[0,0]};function*Hl(e,t,n){let r=Math.max(0,Math.floor(e.width)||0),i=Math.max(0,Math.floor(e.height)||0),a=r*i,o=Math.max(0,Math.floor(e.origin?.x??0)||0),s=Math.max(0,Math.floor(e.origin?.y??0)||0),c=Math.max(o+r,Math.floor(e.whole?.width??0)||0),l=Math.max(s+i,Math.floor(e.whole?.height??0)||0),u=e.mask,d=e.r,f=e.skeleton,p=e.char;if(a===0)return{ok:!1,reason:`empty raster`};if(!p||!Array.isArray(p.s)||p.s.length===0)return{ok:!1,reason:`no strokes in data`};let m=(e,t)=>{let n=e-o,a=t-s;return n>=0&&a>=0&&n<r&&a<i?a*r+n:-1},h=e=>{let t=e%c;return m(t,(e-t)/c)},g=e=>u[e]!==0&&d[e]>0,_=(e,t)=>{let n=Math.floor(e),r=Math.floor(t);if(!(n>=0&&r>=0&&n<c&&r<l))return!1;let i=m(n,r);return i>=0&&g(i)},v=(e,t)=>{if(!(e>=0&&t>=0&&e<c&&t<l))return 0;let n=m(e,t);return n>=0&&u[n]!==0?d[n]:0},y=(e,t)=>{let n=e-.5,r=t-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;return(1-s)*((1-o)*v(i,a)+o*v(i+1,a))+s*((1-o)*v(i,a+1)+o*v(i+1,a+1))},b=Math.cos(t.strokeFitAngle*Math.PI/180),x=[];for(let e=0;e<a;e+=1){if(!f[e]||!g(e))continue;let t=e%r,n=t+o,i=(e-t)/r+s,a=0,u=0,p=0;for(let e=-3;e<=3;e+=1)for(let t=-3;t<=3;t+=1){let r=n+t,o=i+e;if(r<0||o<0||r>=c||o>=l)continue;let s=m(r,o);s<0||!f[s]||(a+=t*t,u+=e*e,p+=t*e)}let h=.5*Math.atan2(2*p,a-u);x.push({x:n+.5,y:i+.5,ox:Math.cos(h),oy:Math.sin(h),r:d[e]})}let S=Math.ceil(c/8)+1,C=new Map;x.forEach((e,t)=>{let n=Math.floor(e.y/8)*S+Math.floor(e.x/8),r=C.get(n);r||C.set(n,r=[]),r.push(t)});let w=c+l;if(n?.begin){let e=new Float32Array(a);for(let t=0;t<a;t+=1)e[t]=g(t)?d[t]:0;let t=new Float32Array(4*x.length);x.forEach((e,n)=>{t[4*n]=e.x,t[4*n+1]=e.y,t[4*n+2]=e.ox,t[4*n+3]=e.oy}),o===0&&s===0&&c===r&&l===i?yield*n.begin(r,i,e,t):yield*n.begin(r,i,e,t,{ox:o,oy:s,width:c,height:l})}let T=(e,t,n,r)=>{if(!(n>0))return-1;let i=Math.min(n,w),a=-1,o=i*i,s=Math.ceil(i/8),c=Math.floor(e/8),l=Math.floor(t/8);for(let n=l-s;n<=l+s;n+=1)for(let i=c-s;i<=c+s;i+=1){if(i<-1||i>S)continue;let s=C.get(n*S+i);if(s)for(let n of s){let i=x[n],s=(i.x-e)**2+(i.y-t)**2;s>=o||r&&Math.abs(r[0]*i.ox+r[1]*i.oy)<b||(o=s,a=n)}}return a},E={x0:e.box.x0+o,y0:e.box.y0+s,x1:e.box.x1+o,y1:e.box.y1+s},D=Math.max(0,Math.floor(E.x0)),O=Math.min(c-1,Math.ceil(E.x1)),k=Math.max(0,Math.floor(E.y0)),A=Math.min(l-1,Math.ceil(E.y1)),j=c,M=l,N=-1,P=-1;for(let e=k;e<=A;e+=1)for(let t=D;t<=O;t+=1){let n=m(t,e);n<0||!u[n]||(t<j&&(j=t),t>N&&(N=t),e<M&&(M=e),e>P&&(P=e))}if(N<0)return{ok:!1,reason:`no glyph pixels in the box`};let F=(e,t)=>e>=j&&e<=N+1&&t>=M&&t<=P+1,I=Al(x.filter(e=>F(e.x,e.y)).map(e=>e.r))||2,L=[];for(let e of p.s){let t=e.c;if(!Array.isArray(t)||t.length<8||!t.every(e=>Number.isFinite(e)))return{ok:!1,reason:`bad stroke data`};L.push(Jl(ql(t),1))}let R=1/0,z=1/0,ee=-1/0,B=-1/0;for(let e of L)for(let[t,n]of e)R=Math.min(R,t),ee=Math.max(ee,t),z=Math.min(z,n),B=Math.max(B,n);let V=j+I,H=N+1-I,te=M+I,U=P+1-I,ne=(H-V)/Math.max(1e-6,ee-R),re=(U-te)/Math.max(1e-6,B-z);ee-R<.25*(B-z)&&(ne=re),B-z<.25*(ee-R)&&(re=ne);let ie=Math.sqrt(Math.abs(ne*re))||1,ae=e=>e/ie,oe=t.strokeFoldWindow,W=Number.isFinite(oe)?Math.max(0,oe):oe===1/0?1/0:0,se=t.strokeFoldMinBox,G=e=>{let n=Yl(e),r=n[n.length-1];if(!(r>0))return[];let i=t=>{let i=Math.max(0,Math.min(r,t)),a=Zl(n,i),o=Math.min(e.length-1,a+1),s=n[o]>n[a]?(i-n[a])/(n[o]-n[a]):0;return[e[a][0]+(e[o][0]-e[a][0])*s,e[a][1]+(e[o][1]-e[a][1])*s]},a=(e,t)=>{let n=i(e-t-.5),r=i(e-t),a=i(e+t),o=i(e+t+.5),s=r[0]-n[0],c=r[1]-n[1],l=o[0]-a[0],u=o[1]-a[1],d=Math.hypot(s,c)*Math.hypot(l,u);return d>1e-9?Math.acos(Math.max(-1,Math.min(1,(s*l+c*u)/d)))*180/Math.PI:0},o=[];if(Number.isFinite(W)){let e=[];for(let t=W;t<=r-W;t+=.25)e.push([t,a(t,W)]);for(let n=0;n<e.length;n+=1){let[r,i]=e[n];if(!(i>=t.strokeFoldBend))continue;let a=!0;for(let t=0;t<e.length;t+=1)if(!(Math.abs(e[t][0]-r)>W)&&(e[t][1]>i||e[t][1]===i&&t<n)){a=!1;break}a&&(!o.length||r-o[o.length-1].a>2*W)&&o.push({a:r,deg:i})}}let s=t.strokeTurnMax;if(!Number.isNaN(s)&&s!==1/0){let e=Number.isFinite(W)?W:0,t=0,n=null,a=0,c=[];for(let l=0;l+1<=r;l+=1){let r=i(l),u=i(l+1),d=Math.atan2(u[1]-r[1],u[0]-r[0]);if(n!==null&&!o.some(t=>Math.abs(t.a-l)<2*e)){let e=Math.abs(d-n);e>Math.PI&&(e=2*Math.PI-e),t+=e*180/Math.PI}o.some(e=>Math.abs(e.a-l)<1)&&(t=0),n=d,t>s&&l-a>2*e&&(c.push({a:l,deg:t}),t=0,a=l)}o.push(...c),o.sort((e,t)=>e.a-t.a)}let c=[],l=0;for(let e of o)e.a-l>=se&&r-e.a>=se&&(c.push({f:e.a/r,deg:e.deg}),l=e.a);return c},K=L.map((e,t)=>({data:t,pts:Jl(e.map(([e,t])=>[V+(e-R)*ne,te+(t-z)*re]),1),cusps:G(e),cuspPts:[]})),ce=kl(t.strokeFitGlobalIter);for(let e=0;e<ce;e+=1){if(n?.icpSums){let e=K.map(e=>e.pts),r=Vl(e),i=yield*n.icpSums(e,null,t.strokeFitGlobalReach*I,NaN,e.map(()=>r)),a=new Float64Array(12);for(let t=0;t<e.length;t+=1)for(let e=0;e<12;e+=1)a[e]+=i[12*t+e];let o=zl(a,r);if(!o)break;let s=0;for(let e of K)e.pts=e.pts.map(([e,t])=>{let n=o[0]*e+o[1]*t+o[2],r=o[3]*e+o[4]*t+o[5];return s=Math.max(s,Math.hypot(n-e,r-t)),[n,r]});if(s<1e-4)break;continue}let e=[],r=[];for(let n of K)for(let i of n.pts){let n=T(i[0],i[1],t.strokeFitGlobalReach*I);n>=0&&(e.push(i),r.push([x[n].x,x[n].y]))}let i=Ql(e,r);if(!i)break;let a=0;for(let e of K)e.pts=e.pts.map(([e,t])=>{let n=i[0]*e+i[1]*t+i[2],r=i[3]*e+i[4]*t+i[5];return a=Math.max(a,Math.hypot(n-e,r-t)),[n,r]});if(a<1e-4)break}{let e=Math.round(t.strokeFitSearch*I),r=Number.isFinite(e)?Math.min(Math.max(0,e),Math.max(c,l)):e===1/0?Math.max(c,l):0;if(r>0){let e=I,i=Math.max(1,Math.round(I/4)),a=t.strokeFitSearchCost;if(n?.search){let t=Math.floor(2*r/i)+1,o=1+t*t,s=K.map(e=>e.pts.map((t,n)=>{let r=Xl(e.pts,n,3);return[-r[1],r[0]]})),c=yield*n.search(K.map(e=>e.pts),s,r,i,e,I);K.forEach((e,t)=>{let n=e.pts.length,s=t*o,l=[0,0],u=c[s],d=1;for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i,d+=1){let i=Math.hypot(t,e),o=i===0?c[s+d]:c[s+d]-a*n*.5*i/Math.max(1,r);o>u&&(u=o,l=[t,e])}(l[0]||l[1])&&(e.pts=e.pts.map(([e,t])=>[e+l[0],t+l[1]]))})}for(let t of n?.search?[]:K){let n=t.pts.length,o=t.pts.map((e,n)=>{let r=Xl(t.pts,n,3);return[-r[1],r[0]]}),s=(i,s)=>{let c=0;for(let r=0;r<n;r+=2){let n=t.pts[r][0]+i,a=t.pts[r][1]+s;if(!_(n,a))continue;let l=y(n,a)-.5*(y(n+e*o[r][0],a+e*o[r][1])+y(n-e*o[r][0],a-e*o[r][1]));c+=1+Math.max(0,l)/I}let l=Math.hypot(i,s);return l===0?c:c-a*n*.5*l/Math.max(1,r)},c=[0,0],l=s(0,0);for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i){let n=s(t,e);n>l&&(l=n,c=[t,e])}(c[0]||c[1])&&(t.pts=t.pts.map(([e,t])=>[e+c[0],t+c[1]]))}}}let le=kl(t.strokeFitStrokeIter);if(n?.icpSums){let e=K.slice();for(let r=0;r<le&&e.length;r+=1){let r=e.map(e=>e.pts),i=r.map(e=>e.map((t,n)=>Xl(e,n,3))),a=r.map(e=>Vl([e])),o=yield*n.icpSums(r,i,t.strokeFitStrokeReach*I,b,a),s=[];e.forEach((e,t)=>{let n=o.subarray(12*t,12*t+12);if(n[0]<Math.max(5,.3*e.pts.length))return;let r=Bl(n,a[t]);if(!r)return;let i=0;e.pts=e.pts.map(([e,t])=>{let n=r.a*e-r.b*t+r.tx,a=r.b*e+r.a*t+r.ty;return i=Math.max(i,Math.hypot(n-e,a-t)),[n,a]}),i<1e-4||s.push(e)}),e=s}}for(let e of n?.icpSums?[]:K)for(let n=0;n<le;n+=1){let n=[],r=[],i=e.pts.length;for(let a=0;a<i;a+=1){let i=Xl(e.pts,a,3),o=T(e.pts[a][0],e.pts[a][1],t.strokeFitStrokeReach*I,i);o>=0&&(n.push(e.pts[a]),r.push([x[o].x,x[o].y]))}if(n.length<Math.max(5,.3*i))break;let a=eu(n,r);if(!a)break;let o=0;if(e.pts=e.pts.map(([e,t])=>{let n=a.a*e-a.b*t+a.tx,r=a.b*e+a.a*t+a.ty;return o=Math.max(o,Math.hypot(n-e,r-t)),[n,r]}),o<1e-4)break}{let e=kl(t.strokeFitSnapIter),r=t.strokeFitSmooth;for(let i=0;i<e;i+=1){let e=0;if(n?.snap){let i=K.map(e=>e.pts),a=i.map(e=>Number.isFinite(r)?Math.max(1,r*I):r===1/0?Math.max(1,e.length):1),o=yield*n.snap(i,i.map(e=>e.map((t,n)=>Xl(e,n,2))),t.strokeFitSnapReach*I,b,a);if(e=o.moved,K.forEach((e,t)=>{e.pts=Jl(o.rows[t],1)}),e<.001)break}else{for(let n of K){let i=n.pts.length,a=Array(i);for(let e=0;e<i;e+=1){let r=Xl(n.pts,e,2),[i,o]=n.pts[e],s=T(i,o,t.strokeFitSnapReach*I,r);a[e]=s>=0?[x[s].x-i,x[s].y-o]:[0,0]}let o=Number.isFinite(r)?Math.max(1,r*I):r===1/0?Math.max(1,i):1,s=Math.min(i,Math.ceil(3*o)),c=[];for(let t=0;t<i;t+=1){let r=0,l=0,u=0;for(let e=Math.max(0,t-s);e<=Math.min(i-1,t+s);e+=1){let n=Math.exp(-((t-e)**2)/(2*o*o));r+=n*a[e][0],l+=n*a[e][1],u+=n}let d=u>0?r/u:0,f=u>0?l/u:0;e=Math.max(e,Math.hypot(d,f)),c.push([n.pts[t][0]+d,n.pts[t][1]+f])}n.pts=Jl(c,1)}if(e<.001)break}}}for(let e of K){let t=Yl(e.pts),n=t[t.length-1];e.cuspPts=e.cusps.map(r=>{let i=Zl(t,r.f*n);return{x:e.pts[i][0],y:e.pts[i][1],deg:r.deg}})}let q=K.map(()=>[0,0]);{let e=t.strokeFitJoinBand,n=c+l;for(let r of K)for(let i of[0,1]){let a=i===0?r.pts.slice().reverse():r.pts.slice();for(;a.length>2&&!_(a[a.length-1][0],a[a.length-1][1]);)a.pop();let o=Xl(a,a.length-1,3),s=K.filter(e=>e!==r),c=0;if(_(a[a.length-1][0],a[a.length-1][1])&&(o[0]!==0||o[1]!==0))for(let r=0;r<n;r+=1){let[n,r]=a[a.length-1],i=n+o[0],l=r+o[1];if(!_(i,l)||y(i,l)<t.strokeFitTip*I)break;let u=e*Math.max(y(i,l),1),d=!1;if(u>0)for(let e of s){for(let t=0;t<e.pts.length;t+=2){let n=e.pts[t];if((n[0]-i)**2+(n[1]-l)**2<u*u){d=!0;break}}if(d)break}if(d)break;a.push([i,l]),c+=1}q[r.data][i]=Ml(ae(c),2),r.pts=i===0?a.reverse():a}}let ue=[];for(let e of K){let t=e.pts.map(e=>_(e[0],e[1])),n=[],r=-1;for(let e=0;e<=t.length;e+=1)e<t.length&&t[e]?r<0&&(r=e):r>=0&&(n.push([r,e]),r=-1);if(!n.length)continue;let i=([t,n])=>{let r=0;for(let i=t+1;i<n;i+=1)r+=Math.hypot(e.pts[i][0]-e.pts[i-1][0],e.pts[i][1]-e.pts[i-1][1]);return ae(r)},a=n.filter(e=>e[1]-e[0]>=2&&i(e)>=se);if(!a.length){let e=0;for(let t=1;t<n.length;t+=1)n[t][1]-n[t][0]>n[e][1]-n[e][0]&&(e=t);a=[n[e]]}let o=e.cuspPts.map(t=>{let n=-1,r=1/0;return e.pts.forEach((e,i)=>{let a=(e[0]-t.x)**2+(e[1]-t.y)**2;a<r&&(r=a,n=i)}),n});a.forEach(([t,n],r)=>{ue.push({data:e.data,run:r,pts:e.pts.slice(t,n),cuspPts:e.cuspPts.filter((e,r)=>o[r]>t&&o[r]<n-1)})})}if(!ue.length)return{ok:!1,reason:`no centreline inside the glyph`};let de=n?.quality?yield*n.quality(ue.map(e=>e.pts),ue.map(e=>e.pts.map(e=>Math.max(1,y(e[0],e[1])))),I,u,[j,M,N,P]):qe(ue.map(e=>e.pts)),fe=[],J=[],pe=[];{let e=new Map;for(let t of ue){let n=t.pts,r=n.length,i=t.cuspPts.map(e=>{let t=0,r=1/0;return n.forEach((n,i)=>{let a=(n[0]-e.x)**2+(n[1]-e.y)**2;a<r&&(r=a,t=i)}),{i:t,deg:e.deg}}).sort((e,t)=>e.i-t.i),a=[];for(let e of i){let t=a.length?a[a.length-1].i:0;e.i-t>=2&&r-1-e.i>=2&&a.push(e)}let o=0,s=e.get(t.data)??0;for(let e of[...a,{i:r-1,deg:NaN}]){let i=e.i;J.push({data:t.data,run:t.run,sub:s,pts:n.slice(o,i+1)}),i<r-1&&pe.push({a:J.length-1,b:J.length,x:n[i][0],y:n[i][1],deg:e.deg}),o=i,s+=1}e.set(t.data,s);for(let e of a)fe.push({stroke:t.data,deg:Ml(Math.abs(e.deg),1)})}}let Y=J.map(e=>Yl(e.pts)),me=e=>Y[e][Y[e].length-1],he=t.strokeFitJoinReach,ge=.5*he,_e=t.strokeFitJoinBand,ve=(e,t,n)=>t<n||t>me(e)-n,ye=(e,t)=>J[e].data===J[t].data&&J[e].run===J[t].run&&Math.abs(J[e].sub-J[t].sub)===1,be=(e,t)=>J[e].data===J[t].data&&J[e].run!==J[t].run,X=[];for(let e of pe)X.push({kind:`C`,i:e.a,j:e.b,x:e.x,y:e.y,fold:e.deg,ends:[[e.a,1/0],[e.b,0]]});let xe=1.5*he*I,Se=[];for(let e=0;e<J.length;e+=1)for(let t=e;t<J.length;t+=1)e!==t&&be(e,t)||Se.push([e,t]);let Ce=yield*Ul(n,J.map(e=>e.pts),Y,Se,xe);for(let t=0;t<Se.length;t+=1){let[n,r]=Se[t];{let i=ye(n,r),a=Ce[t];for(let t of a){if(i){let e=J[Math.min(n,r)].pts,i=e[e.length-1];if(Math.hypot(t.x-i[0],t.y-i[1])<2*I)continue}if(X.some(e=>e.i===n&&e.j===r&&Math.hypot(e.x-t.x,e.y-t.y)<2*I))continue;if(n===r){X.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:Math.min(t.ai,t.aj),over:r,ao:Math.max(t.ai,t.aj),self:!0});continue}let a=Math.max(y(t.x,t.y),1),o=ge*a,s=_e*a,c=Gl(J[n].pts,Y[n],t.ai,J[r].pts,Y[r],s),l=Gl(J[r].pts,Y[r],t.aj,J[n].pts,Y[n],s),u=ve(n,t.ai,o)||c!==null,d=ve(r,t.aj,o)||l!==null;!u&&!d?e.strokeOver===!0?X.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:r,au:t.aj,over:n,ao:t.ai,self:!1}):X.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:t.ai,over:r,ao:t.aj,self:!1}):u&&!d?X.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:n,ae:t.ai,side:c,pass:r,ap:t.aj,extend:!1}):!u&&d?X.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:r,ae:t.aj,side:l,pass:n,ap:t.ai,extend:!1}):X.push({kind:`C`,i:n,j:r,x:t.x,y:t.y,ends:[[n,t.ai],[r,t.aj]],fold:null})}}}{let e=e=>e.side===null?e.ae<me(e.end)/2?0:1:e.side,t=new Map;for(let n of X){if(n.kind!==`T`)continue;let r=e(n),i=`${n.end},${r}`,a=t.get(i);(!a||(r===1?n.ae<a.ae:n.ae>a.ae))&&t.set(i,n)}for(let n=X.length-1;n>=0;--n){let r=X[n];r.kind===`T`&&t.get(`${r.end},${e(r)}`)!==r&&X.splice(n,1)}}for(let e=0;e<J.length;e+=1)for(let t of[0,1]){let n=J[e].pts,r=t===0?n[0]:n[n.length-1],i=Math.max(y(r[0],r[1]),1),a=he*i+2;if(X.some(t=>t.kind===`T`&&t.end===e&&Math.hypot(t.x-r[0],t.y-r[1])<a||t.kind===`C`&&t.ends.some(([t])=>t===e)&&Math.hypot(t.x-r[0],t.y-r[1])<a))continue;let o=null;for(let t=0;t<J.length;t+=1){if(t===e||ye(e,t)||be(e,t))continue;let n=ru(J[t].pts,Y[t],r[0],r[1]);n.d<he*i&&(!o||n.d<o.d)&&(o={...n,b:t})}if(!o)continue;let s=!0,c=Math.max(1,Math.ceil(o.d*2));for(let e=0;e<=c;e+=1)if(!_(r[0]+(o.x-r[0])*e/c,r[1]+(o.y-r[1])*e/c)){s=!1;break}if(!s)continue;let l=ge*Math.max(y(o.x,o.y),1),u=t===0?0:me(e);ve(o.b,o.a,l)?X.push({kind:`C`,i:e,j:o.b,x:(r[0]+o.x)/2,y:(r[1]+o.y)/2,ends:[[e,u],[o.b,o.a]],fold:null}):(X.push({kind:`T`,i:e,j:o.b,x:o.x,y:o.y,end:e,ae:u,side:null,pass:o.b,ap:o.a,extend:!0}),J[e].pts=Jl(t===0?[[o.x,o.y],...n]:[...n,[o.x,o.y]],1),Y[e]=Yl(J[e].pts))}let we=(e,t,n,r,i)=>{let a=me(e),o=J[e].pts,s=i===0||i!==1&&t<a/2,c=ru(o,Y[e],n,r).a,l=Zl(Y[e],c);if(s){if(l+1>=o.length)return;J[e].pts=[[n,r],...o.slice(l+1)]}else{if(l<1)return;J[e].pts=[...o.slice(0,l+1),[n,r]]}J[e].pts=Jl(J[e].pts,1),Y[e]=Yl(J[e].pts)};for(let e of X)if(e.kind===`T`&&!e.extend)we(e.end,e.ae,e.x,e.y,e.side);else if(e.kind===`C`&&e.fold===null)for(let[t,n]of e.ends)we(t,n,e.x,e.y,null);for(let e=X.length-1;e>=0;--e){let t=X[e];(t.kind===`X`?[t.under,t.over]:t.kind===`T`?[t.end,t.pass]:t.ends.map(([e])=>e)).some(e=>J[e].pts.length<2||ru(J[e].pts,Y[e],t.x,t.y).d>2*I)&&X.splice(e,1)}for(let e of X)if(e.kind===`X`){if(e.self){let t=iu(J[e.under].pts,Y[e.under],e.x,e.y,xe);t&&(e.au=t[0],e.ao=t[1])}else e.au=ru(J[e.under].pts,Y[e.under],e.x,e.y).a,e.ao=ru(J[e.over].pts,Y[e.over],e.x,e.y).a}else e.kind===`T`&&(e.ap=ru(J[e.pass].pts,Y[e.pass],e.x,e.y).a,e.ae=ru(J[e.end].pts,Y[e.end],e.x,e.y).a<me(e.end)/2?0:me(e.end));let Te=0;if(n?.dup)Te=yield*n.dup(J.map(e=>e.pts),J.map(e=>e.data),X.map(e=>[e.x,e.y]),I);else{let e=(e,t)=>X.some(n=>Math.hypot(n.x-e,n.y-t)<2*I),t=(.5*I)**2;for(let n=0;n<J.length;n+=1)for(let r of J[n].pts){if(e(r[0],r[1]))continue;let i=!1;for(let e=0;e<J.length&&!i;e+=1)if(J[e].data!==J[n].data){for(let n of J[e].pts)if((n[0]-r[0])**2+(n[1]-r[1])**2<t){i=!0;break}}i&&(Te+=1)}}let Ee=J.map(()=>[]);for(let e of X)e.kind===`X`&&Ee[e.under].push({a:e.au});let De=[],Oe=[];J.forEach((e,t)=>{if(Oe[t]=[],e.pts.length<1)return;let n=au(e.pts,Y[t],c,l),r=new Set;for(let e of Ee[t]){let t=-1,i=1/0;n.forEach((n,a)=>{let o=Math.abs(n.a-e.a);o<i&&(i=o,t=a),o<.75&&r.add(a)}),t>=0&&r.add(t)}let i=[],a=[];n.forEach((e,t)=>{let n=r.has(t),o=e.p>=0?h(e.p):-1,s=o>=0&&g(o);n||!s?(a.length&&i.push({pts:a,endCut:n?`cross`:`out`}),a=[]):a.push(e)}),a.length&&i.push({pts:a,endCut:`end`});let o=[],s=[],u=()=>{if(!s.length)return;let e=s[0];for(let t of s)t.length>e.length&&(e=t);o.push(e),s=[]};for(let e of i)s.push(e.pts),e.endCut!==`out`&&u();u();for(let n of o){let r=su(ou(n));if(r.length<2)continue;let i=De.length;De.push({data:e.data,pix:r}),Oe[t].push({idx:i,a0:r[0].a,a1:r[r.length-1].a})}});let ke=(e,t)=>{let n=Oe[e];if(!n||!n.length)return-1;if(t===1/0)return n[n.length-1].idx;let r=n[0],i=1/0;for(let e of n){let n=t<e.a0?e.a0-t:t>e.a1?t-e.a1:0;n<i&&(i=n,r=e)}return r.idx},Ae=(e,t)=>{let n=(Oe[e]||[]).filter(e=>e.a1<=t+1e-6);return n.length?n[n.length-1].idx:-1},je=(e,t)=>{let n=(Oe[e]||[]).filter(e=>e.a0>=t-1e-6);return n.length?n[0].idx:-1},Me=(e,t,n)=>{let r=De[e].pix,i=r.length;return(r[0].x+.5-t)**2+(r[0].y+.5-n)**2<(r[i-1].x+.5-t)**2+(r[i-1].y+.5-n)**2?0:1},Ne=new Set,Pe=[],Fe=De.map(()=>[`tip`,`tip`]),Ie=new Map,Le=[...X.filter(e=>e.kind===`C`&&e.fold!==null),...X.filter(e=>e.kind===`X`),...X.filter(e=>e.kind===`T`||e.kind===`C`&&e.fold===null)],Re=e=>{let t=e.map(([e,t])=>e*2+t);if(new Set(t).size!==t.length||t.some(e=>Ne.has(e)))return!1;for(let e of t)Ne.add(e);return!0};for(let e of Le)if(e.kind===`X`){let t=ke(e.over,e.ao),n=Ae(e.under,e.au),r=je(e.under,e.au);if(t<0||n<0||r<0||n===r)continue;let i=[[n,Me(n,e.x,e.y)],[r,Me(r,e.x,e.y)]];if(!Re(i))continue;for(let[e,t]of i)Fe[e][t]=`cross`;Pe.push({x:e.x-.5,y:e.y-.5,kind:`X`,over:[t],ending:[n,r],under:i,underSelf:n===t||r===t||e.self,underMany:!1});let a=[J[e.under].data,J[e.over].data].sort((e,t)=>e-t).join(`,`);Ie.set(a,(Ie.get(a)??0)+1)}else if(e.kind===`T`){let t=ke(e.pass,e.ap),n=ke(e.end,e.ae);if(t<0||n<0||t===n)continue;let r=Me(n,e.x,e.y);if(!Re([[n,r]]))continue;Fe[n][r]=`joint`,Pe.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[t],ending:[n],under:[],underSelf:!1,underMany:!1})}else{let t=e.ends.map(([e,t])=>ke(e,t)).filter(e=>e>=0);if(t.length<2||t[0]===t[1])continue;let n=[[t[0],Me(t[0],e.x,e.y)],[t[1],Me(t[1],e.x,e.y)]];if(!Re(n))continue;for(let[e,t]of n)Fe[e][t]=`joint`;Pe.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[],ending:[t[0],t[1]],under:[],underSelf:!1,underMany:!1})}let ze={strokes:De.map((e,t)=>{let n=e.pix.length,r=new Int32Array(n),i=new Int32Array(n),a=new Float32Array(n);return e.pix.forEach((e,t)=>{r[t]=e.x,i[t]=e.y,a[t]=d[h(e.p)]}),{x:r,y:i,r:a,ends:[Fe[t][0],Fe[t][1]]}}),junctions:Pe},Be=Kl(e,c,l,ze,o,s);if(Be)return{ok:!1,reason:Be};let Ve=ae(I),He=yield*Wl(n,L,ge*Ve,_e*Ve,1.5*he*Ve,2*Ve),Ue=0,We=0;for(let e of new Set([...Ie.keys(),...He.keys()])){let t=(Ie.get(e)??0)-(He.get(e)??0);t>0?Ue+=t:We-=t}let Ge=Number.isNaN(t.strokeFitCrossTol)?Tl.strokeFitCrossTol:t.strokeFitCrossTol;if(Ue>=Ge)return{ok:!1,reason:`X pairs differ from the data: +${Ue} / -${We} (strokeFitCrossTol ${Ge})`};let Ke={offMed:de.offMed,offP90:de.offP90,cover:de.cover,skelUnexplained:de.skelUnexplained,dup:Ml(Te/I,2),crossDiffPlus:Ue,crossDiffMinus:We,folds:fe,tipExtend:q};return{ok:!0,graph:o===0&&s===0?ze:{strokes:ze.strokes.map(e=>({x:Int32Array.from(e.x,e=>e-o),y:Int32Array.from(e.y,e=>e-s),r:e.r,ends:e.ends})),junctions:ze.junctions.map(e=>({...e,x:e.x-o,y:e.y-s}))},quality:Ke};function qe(e){let t=[];for(let n of e)for(let e of n){let n=T(e[0],e[1],6*I);t.push(n>=0?Math.hypot(x[n].x-e[0],x[n].y-e[1])/I:6)}let n=[];for(let t of e)for(let e of t)n.push([e[0],e[1],Math.max(1,y(e[0],e[1]))]);let r=new Map;n.forEach((e,t)=>{let n=Math.floor(e[1]/8)*S+Math.floor(e[0]/8),i=r.get(n);i||r.set(n,i=[]),i.push(t)});let i=1;for(let e of n)e[2]>i&&(i=e[2]);let a=(e,t,i,a)=>{let o=Math.ceil(a/8),s=Math.floor(e/8),c=Math.floor(t/8);for(let a=c-o;a<=c+o;a+=1)for(let c=s-o;c<=s+o;c+=1){if(c<-1||c>S)continue;let o=r.get(a*S+c);if(o)for(let r of o){let a=n[r],o=i(a);if((a[0]-e)**2+(a[1]-t)**2<=o*o)return!0}}return!1},o=0,s=0;for(let e=M;e<=P;e+=1)for(let t=j;t<=N;t+=1){let n=m(t,e);n<0||!u[n]||(o+=1,a(t+.5,e+.5,e=>e[2]*Ol+1,i*Ol+1)&&(s+=1))}let c=0,l=0;for(let e of x)F(e.x,e.y)&&(c+=1,a(e.x,e.y,()=>I,I)||(l+=1));return Pl(t,s,o,l,c)}}function*Ul(e,t,n,r,i){if(e?.intersect){let a=yield*e.intersect(t,n,r,i);if(!Array.isArray(a)||a.length!==r.length)throw Error(`intersect の返りの長さ ${Array.isArray(a)?a.length:typeof a} ≠ 対の数 ${r.length}`);return a}return r.map(([e,r])=>tu(t[e],n[e],t[r],n[r],e===r,i))}function*Wl(e,t,n,r,i,a){let o=new Map,s=t.map(e=>Yl(e)),c=[];for(let e=0;e<t.length;e+=1)for(let n=e;n<t.length;n+=1)c.push([e,n]);let l=yield*Ul(e,t,s,c,i),u=0;for(let e=0;e<t.length;e+=1)for(let i=e;i<t.length;i+=1){let c=l[u];u+=1;let d=[];for(let l of c){if(d.some(e=>Math.hypot(e.x-l.x,e.y-l.y)<a))continue;d.push(l);let c;if(e===i)c=!0;else{let a=s[e][s[e].length-1],o=s[i][s[i].length-1],u=l.ai<n||l.ai>a-n||Gl(t[e],s[e],l.ai,t[i],s[i],r)!==null,d=l.aj<n||l.aj>o-n||Gl(t[i],s[i],l.aj,t[e],s[e],r)!==null;c=!u&&!d}if(!c)continue;let u=`${e},${i}`;o.set(u,(o.get(u)??0)+1)}}return o}function Gl(e,t,n,r,i,a){if(!(a>0))return null;let o=t=>ru(r,i,e[t][0],e[t][1]).d<=a,s=!0,c=!0;for(let r=0;r<e.length&&(t[r]<n?s&&!o(r)&&(s=!1):c&&!o(r)&&(c=!1),s||c);r+=1);return c?1:s?0:null}function Kl(e,t,n,r,i=0,a=0){let{mask:o,r:s}=e,c=Math.max(0,Math.floor(e.width)||0),l=Math.max(0,Math.floor(e.height)||0),u=(e,t)=>{let n=e-i,r=t-a;return n>=0&&r>=0&&n<c&&r<l?r*c+n:-1},d=r.strokes.length;if(d===0)return`no strokes`;let f=0,p=0;for(let e=0;e<d;e+=1){let i=r.strokes[e],a=i.x.length;if(a<2)return`stroke ${e}: ${a} points`;let c=new Set,l=new Set;for(let r=0;r<a;r+=1){let a=i.x[r],d=i.y[r];if(a<0||d<0||a>=t||d>=n)return`stroke ${e}: point outside the raster`;let f=d*t+a,p=u(a,d);if(p<0||!(s[p]>0)||o[p]===0)return`stroke ${e}: point outside the glyph`;if(c.has(f))return`stroke ${e}: pixel visited twice`;if(c.add(f),r>0){let t=a-i.x[r-1],n=d-i.y[r-1];if(Math.max(Math.abs(t),Math.abs(n))!==1)return`stroke ${e}: not 8-connected`;if(Math.abs(t)===1&&Math.abs(n)===1){let o=Math.min(a,i.x[r-1]),s=Math.min(d,i.y[r-1]),c=t===n?0:1;if(l.add(`${o},${s},${c}`),l.has(`${o},${s},${1-c}`))return`stroke ${e}: diagonal steps cross`}}}for(let e of i.ends)e===`cross`&&(f+=1),e===`joint`&&(p+=1)}let m=0,h=0;for(let e=0;e<r.junctions.length;e+=1){let i=r.junctions[e];if(!Number.isFinite(i.x)||!Number.isFinite(i.y)||i.x<0||i.y<0||i.x>t-1||i.y>n-1)return`junction ${e}: outside`;for(let t of[...i.over,...i.ending])if(!Number.isInteger(t)||t<0||t>=d)return`junction ${e}: stroke index out of range`;if(i.kind===`X`){if(m+=i.ending.length,i.over.length!==1)return`junction ${e}: X without one over`}else if(h+=i.ending.length,i.over.length>1)return`junction ${e}: T with many over`;let a=0;for(let e=-3;e<=3;e+=1)for(let r=-3;r<=3;r+=1){let o=Math.round(i.y)+e,c=Math.round(i.x)+r;if(c>=0&&o>=0&&c<t&&o<n){let e=u(c,o);e>=0&&s[e]>a&&(a=s[e])}}let o=2*a+2;for(let t of i.over){let n=r.strokes[t],a=!1;for(let e=1;e<n.x.length-1&&!a;e+=1)Math.hypot(n.x[e]-i.x,n.y[e]-i.y)<=o&&(a=!0);if(!a)return`junction ${e}: over stroke does not pass`}for(let t of i.ending){let n=r.strokes[t],a=n.x.length;if(Math.hypot(n.x[0]-i.x,n.y[0]-i.y)>o&&Math.hypot(n.x[a-1]-i.x,n.y[a-1]-i.y)>o)return`junction ${e}: ending stroke end is far`}}if(f!==m||p!==h)return`end marks do not match junctions`;let g=c*l,_=new Int32Array(g).fill(-1),v=[],y=0;for(let e=0;e<g;e+=1){if(!o[e]||_[e]>=0)continue;let r=[e];for(_[e]=y;r.length;){let e=r.pop(),s=e%c,l=s+i,d=(e-s)/c+a;for(let e=-1;e<=1;e+=1)for(let i=-1;i<=1;i+=1){let a=l+i,s=d+e;if(a<0||s<0||a>=t||s>=n)continue;let c=u(a,s);c>=0&&o[c]&&_[c]<0&&(_[c]=y,r.push(c))}}v.push(!1),y+=1}for(let e of r.strokes)for(let t=0;t<e.x.length;t+=1)v[_[u(e.x[t],e.y[t])]]=!0;let b=v.filter(e=>!e).length;return b>0?`unseeded glyph components: ${b}`:null}function ql(e){let t=[[e[0]/10,e[1]/10]];for(let n=2;n+6<=e.length;n+=6){let r=e[n-2]/10,i=e[n-1]/10,a=e[n]/10,o=e[n+1]/10,s=e[n+2]/10,c=e[n+3]/10,l=e[n+4]/10,u=e[n+5]/10;for(let e=1;e<=48;e+=1){let n=e/48,d=1-n;t.push([d*d*d*r+3*d*d*n*a+3*d*n*n*s+n*n*n*l,d*d*d*i+3*d*d*n*o+3*d*n*n*c+n*n*n*u])}}return t}function Jl(e,t){if(e.length<2)return e.map(e=>[e[0],e[1]]);let n=[[e[0][0],e[0][1]]],r=0;for(let i=1;i<e.length;i+=1){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o);if(!(l>0))continue;let u=t-r;for(;u<=l;)n.push([a+(s-a)*u/l,o+(c-o)*u/l]),u+=t;r=l-(u-t)}let i=e[e.length-1],a=n[n.length-1];return Math.hypot(i[0]-a[0],i[1]-a[1])>.25*t&&n.push([i[0],i[1]]),n}function Yl(e){let t=new Float64Array(Math.max(1,e.length));for(let n=1;n<e.length;n+=1)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function Xl(e,t,n){let r=e.length;if(r<2)return[0,0];let i=Math.max(0,t-n),a=Math.min(r-1,t+n),o=e[a][0]-e[i][0],s=e[a][1]-e[i][1],c=Math.hypot(o,s);return c>0?[o/c,s/c]:[0,0]}function Zl(e,t){let n=0,r=e.length-1;if(!(t>=e[0]))return 0;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function Ql(e,t){if(e.length<6)return null;let n=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0],i=[0,0,0];for(let a=0;a<e.length;a+=1){let o=[e[a][0],e[a][1],1];for(let e=0;e<3;e+=1){for(let t=0;t<3;t+=1)n[e][t]+=o[e]*o[t];r[e]+=o[e]*t[a][0],i[e]+=o[e]*t[a][1]}}let a=$l(n,r),o=$l(n,i);if(!a||!o)return null;let s=[a[0],a[1],a[2],o[0],o[1],o[2]];return s.every(Number.isFinite)?s:null}function $l(e,t){let n=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<3;e+=1){let t=e;for(let r=e+1;r<3;r+=1)Math.abs(n[r][e])>Math.abs(n[t][e])&&(t=r);if(!(Math.abs(n[t][e])>=1e-9))return null;[n[e],n[t]]=[n[t],n[e]];for(let t=0;t<3;t+=1){if(t===e)continue;let r=n[t][e]/n[e][e];for(let i=e;i<4;i+=1)n[t][i]-=r*n[e][i]}}return[n[0][3]/n[0][0],n[1][3]/n[1][1],n[2][3]/n[2][2]]}function eu(e,t){let n=e.length;if(n===0)return null;let r=0,i=0,a=0,o=0;for(let s=0;s<n;s+=1)r+=e[s][0],i+=e[s][1],a+=t[s][0],o+=t[s][1];r/=n,i/=n,a/=n,o/=n;let s=0,c=0,l=0;for(let u=0;u<n;u+=1){let n=e[u][0]-r,d=e[u][1]-i,f=t[u][0]-a,p=t[u][1]-o;s+=n*f+d*p,c+=n*p-d*f,l+=n*n+d*d}if(!(l>=1e-9))return null;let u=s/l,d=c/l,f={a:u,b:d,tx:a-(u*r-d*i),ty:o-(d*r+u*i)};return Number.isFinite(f.a+f.b+f.tx+f.ty)?f:null}function tu(e,t,n,r,i,a){let o=[];for(let s=0;s+1<e.length;s+=1)for(let c=i?s+2:0;c+1<n.length;c+=1){let l=nu(e,t,n,r,s,c,i,a);l&&o.push(l)}return o}function nu(e,t,n,r,i,a,o,s){if(o&&!(Math.abs(r[a]-t[i])>=s))return null;let[c,l]=e[i],[u,d]=e[i+1],[f,p]=n[a],[m,h]=n[a+1],g=(u-c)*(h-p)-(d-l)*(m-f);if(Math.abs(g)<1e-12)return null;let _=((f-c)*(h-p)-(p-l)*(m-f))/g,v=((f-c)*(d-l)-(p-l)*(u-c))/g;return _<0||_>=1||v<0||v>=1?null:{x:c+_*(u-c),y:l+_*(d-l),ai:t[i]+_*(t[i+1]-t[i]),aj:r[a]+v*(r[a+1]-r[a])}}function ru(e,t,n,r){if(e.length===1)return{d:Math.hypot(n-e[0][0],r-e[0][1]),x:e[0][0],y:e[0][1],a:0};let i={d:1/0,x:0,y:0,a:0};for(let a=0;a+1<e.length;a+=1){let[o,s]=e[a],[c,l]=e[a+1],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((n-o)*u+(r-s)*d)/f:0;p=Math.max(0,Math.min(1,p));let m=o+p*u,h=s+p*d,g=Math.hypot(n-m,r-h);g<i.d&&(i={d:g,x:m,y:h,a:t[a]+p*(t[a+1]-t[a])})}return i}function iu(e,t,n,r,i){let a=tu(e,t,e,t,!0,i),o=null,s=1/0;for(let e of a){let t=Math.hypot(e.x-n,e.y-r);t<s&&(s=t,o=[Math.min(e.ai,e.aj),Math.max(e.ai,e.aj)])}return o}function au(e,t,n,r){let i=[],a=(e,t,a)=>{let o=e>=0&&t>=0&&e<n&&t<r?t*n+e:-1,s=i[i.length-1];s&&s.x===e&&s.y===t||i.push({x:e,y:t,p:o,a})},o=Math.floor(e[0][0]),s=Math.floor(e[0][1]);a(o,s,0);for(let n=1;n<e.length;n+=1){let r=Math.floor(e[n][0]),i=Math.floor(e[n][1]),c=t[n-1]+(t[n]-t[n-1])*.5,l=0;for(;(o!==r||s!==i)&&l<65536;)o+=Math.sign(r-o),s+=Math.sign(i-s),a(o,s,c),l+=1}return i}function ou(e){let t=[],n=new Map;for(let r of e){let e=n.get(r.p);if(e!==void 0){for(let r=e+1;r<t.length;r+=1)n.delete(t[r].p);t.length=e+1}else n.set(r.p,t.length),t.push(r)}return t}function su(e){let t=e;for(let n=0;n<e.length+2;n+=1){let e=new Map,n=null;for(let r=0;r+1<t.length;r+=1){let i=t[r+1].x-t[r].x,a=t[r+1].y-t[r].y;if(Math.abs(i)!==1||Math.abs(a)!==1)continue;let o=i===a?0:1,s=`${Math.min(t[r].x,t[r+1].x)},${Math.min(t[r].y,t[r+1].y)}`,c=e.get(`${s},${1-o}`);if(c!==void 0){n=[c,r];break}e.set(`${s},${o}`,r)}if(!n)break;t=t.slice(0,n[0]+1).concat(t.slice(n[1]+1))}return t}var cu=65536,lu=[1,0,0,1,0,0],uu=new Set([`defs`,`clipPath`,`mask`,`marker`,`pattern`,`symbol`,`text`,`style`,`title`]),du=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;function fu(e,t){return[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]]}function pu(e,t,n){return[e[0]*t+e[2]*n+e[4],e[1]*t+e[3]*n+e[5]]}var mu={"":1,px:1,in:96,cm:96/2.54,mm:96/25.4,pt:96/72,pc:16},hu=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*([A-Za-z%]*)$/;function gu(e){let t=e.trim().match(hu);if(!t)return;let n=mu[t[2].toLowerCase()];if(n===void 0)return;let r=Number(t[1])*n;return Number.isFinite(r)?r:void 0}function _u(e){if(!e)return[];let t=[],n=0;for(;n<e.length;){for(;n<e.length&&/[\s,]/.test(e[n]);)n+=1;if(n>=e.length)break;let r=e.slice(n).match(du);if(!r)break;let i=Number(r[0]);if(!Number.isFinite(i))break;t.push(i),n+=r[0].length}return t}function vu(e){if(!e||!e.trim())return lu;let t=0,n=lu;for(;t<e.length;){for(;t<e.length&&/[\s,]/.test(e[t]);)t+=1;if(t>=e.length)return n;let r=e.slice(t).match(/^[A-Za-z]+/);if(!r)return lu;for(t+=r[0].length;t<e.length&&/\s/.test(e[t]);)t+=1;if(e[t]!==`(`)return lu;let i=e.indexOf(`)`,t+1);if(i<0)return lu;let a=e.slice(t+1,i),o=_u(a);if(a.replace(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g,``).replace(/[\s,]/g,``))return lu;let s=null,c=o[0],l=c*Math.PI/180;switch(r[0]){case`matrix`:o.length===6&&(s=o);break;case`translate`:(o.length===1||o.length===2)&&(s=[1,0,0,1,c,o[1]??0]);break;case`scale`:(o.length===1||o.length===2)&&(s=[c,0,0,o[1]??c,0,0]);break;case`rotate`:if(o.length===1||o.length===3){let e=[Math.cos(l),Math.sin(l),-Math.sin(l),Math.cos(l),0,0];s=o.length===1?e:fu([1,0,0,1,o[1],o[2]],fu(e,[1,0,0,1,-o[1],-o[2]]))}break;case`skewX`:o.length===1&&(s=[1,0,Math.tan(l),1,0,0]);break;case`skewY`:o.length===1&&(s=[1,Math.tan(l),0,1,0,0])}if(!s||s.some(e=>!Number.isFinite(e)))return lu;n=fu(n,s),t=i+1}return n}function yu(e,t){let n=[];for(let r=0;r<e.pts.length;r+=2)n.push(...pu(t,e.pts[r],e.pts[r+1]));return{closed:e.closed,ops:e.ops,pts:n}}var bu=class{s;i=0;constructor(e){this.s=e}sep(){for(;this.i<this.s.length&&/[\s,]/.test(this.s[this.i]);)this.i+=1}command(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)?this.s[this.i++]:null}peekCommand(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)}number(){this.sep();let e=this.s.slice(this.i).match(du);if(!e)return null;let t=Number(e[0]);return Number.isFinite(t)?(this.i+=e[0].length,t):null}flag(){this.sep();let e=this.s[this.i];return e!==`0`&&e!==`1`?null:(this.i+=1,Number(e))}done(){return this.sep(),this.i>=this.s.length}};function xu(e,t,n,r,i,a,o,s,c){let l=Math.abs(n),u=Math.abs(r);if(!(l>0)||!(u>0)||e===s&&t===c)return[];let d=i*Math.PI/180,f=Math.cos(d),p=Math.sin(d),m=(e-s)/2,h=(t-c)/2,g=f*m+p*h,_=-p*m+f*h,v=g*g/(l*l)+_*_/(u*u);if(v>1){let e=Math.sqrt(v);l*=e,u*=e}let y=Math.max(0,l*l*u*u-l*l*_*_-u*u*g*g),b=l*l*_*_+u*u*g*g,x=b===0?0:(a===o?-1:1)*Math.sqrt(y/b),S=x*(l*_/u),C=x*(-(u*g)/l),w=f*S-p*C+(e+s)/2,T=p*S+f*C+(t+c)/2,E=(e,t,n,r)=>Math.atan2(e*r-t*n,e*n+t*r),D=(g-S)/l,O=(_-C)/u,k=(-g-S)/l,A=(-_-C)/u,j=Math.atan2(O,D),M=E(D,O,k,A);!o&&M>0&&(M-=2*Math.PI),o&&M<0&&(M+=2*Math.PI);let N=Math.max(1,Math.ceil(Math.abs(M)/(Math.PI/2)));M/=N;let P=e=>[w+l*f*Math.cos(e)-u*p*Math.sin(e),T+l*p*Math.cos(e)+u*f*Math.sin(e)],F=e=>[-l*f*Math.sin(e)-u*p*Math.cos(e),-l*p*Math.sin(e)+u*f*Math.cos(e)],I=[];for(let e=0;e<N;e+=1){let e=j+M,t=P(j),n=P(e),r=F(j),i=F(e),a=4/3*Math.tan(M/4);I.push([t[0]+a*r[0],t[1]+a*r[1],n[0]-a*i[0],n[1]-a*i[1],n[0],n[1]]),j=e}return I[I.length-1][4]=s,I[I.length-1][5]=c,I}function Su(e){if(!e||!e.trim())return[];let t=new bu(e),n=t.command();if(n!==`M`&&n!==`m`)return[];let r=[],i=0,a=0,o=0,s=0,c=null,l=n,u=``,d=[0,0],f=[0,0],p=(e=!1)=>{c&&c.ops.length>0&&(c.closed=e,r.push(c)),c=null},m=()=>c??={closed:!1,ops:``,pts:[i,a]},h=(e,t)=>{let n=m();(e!==i||t!==a)&&(n.ops+=`L`,n.pts.push(e,t)),i=e,a=t},g=(e,t,n,r,o,s)=>{let c=m();(e!==i||t!==a||n!==i||r!==a||o!==i||s!==a)&&(c.ops+=`C`,c.pts.push(e,t,n,r,o,s)),i=o,a=s},_=!0;outer:for(;l;){let e=l.toLowerCase(),n=l===e;if(!`mzlhvcsqta`.includes(e))break;if(e===`z`){if(p(!0),i=o,a=s,u=`z`,t.done())break;let e=t.command();if(e)l=e;else break;continue}let r=!1;for(;;){let m=i,v=a,y=()=>t.number(),b;if(e===`a`)b=[y(),y(),y(),t.flag(),t.flag(),y(),y()];else{let t=e===`h`||e===`v`?1:e===`c`?6:e===`s`||e===`q`?4:2;b=Array.from({length:t},y)}if(b.some(e=>e===null))break outer;let x=b;if(e===`m`){let e=x[0]+(n?i:0),t=x[1]+(n?a:0);r?h(e,t):(_||p(!1),i=e,a=t,o=i,s=a,c=null,_=!1,l=n?`l`:`L`)}else if(e===`l`)h(x[0]+(n?i:0),x[1]+(n?a:0));else if(e===`h`)h(x[0]+(n?i:0),a);else if(e===`v`)h(i,x[0]+(n?a:0));else if(e===`c`){let e=[x[0]+(n?i:0),x[1]+(n?a:0)],t=[x[2]+(n?i:0),x[3]+(n?a:0)],r=[x[4]+(n?i:0),x[5]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`s`){let e=u===`c`||u===`s`?[2*i-d[0],2*a-d[1]]:[i,a],t=[x[0]+(n?i:0),x[1]+(n?a:0)],r=[x[2]+(n?i:0),x[3]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`q`||e===`t`){let t=e===`q`?[x[0]+(n?i:0),x[1]+(n?a:0)]:u===`q`||u===`t`?[2*i-f[0],2*a-f[1]]:[i,a],r=e===`q`?2:0,o=[x[r]+(n?i:0),x[r+1]+(n?a:0)];g(i+2/3*(t[0]-i),a+2/3*(t[1]-a),o[0]+2/3*(t[0]-o[0]),o[1]+2/3*(t[1]-o[1]),o[0],o[1]),f=t}else if(e===`a`){let e=[x[5]+(n?i:0),x[6]+(n?a:0)];if(e[0]!==i||e[1]!==a){if(x[0]===0||x[1]===0)h(e[0],e[1]);else{let t=xu(i,a,x[0],x[1],x[2],x[3],x[4],e[0],e[1]);for(let e of t)g(e[0],e[1],e[2],e[3],e[4],e[5])}}}if(u=e===`m`?`m`:e,i===m&&a===v&&e===`m`&&(u=`m`),r=!0,t.done()){l=``;break}if(t.peekCommand()){l=t.command()??``;break}}}return p(!1),r}function Cu(e,t){if(e.length<4)return[];let n=e.slice(0,e.length-e.length%2),r=``,i=n.slice(0,2),a=n[0],o=n[1];for(let e=2;e<n.length;e+=2)(n[e]!==a||n[e+1]!==o)&&(r+=`L`,i.push(n[e],n[e+1])),a=n[e],o=n[e+1];return r?[{closed:t,ops:r,pts:i}]:[]}var wu=class{notes=new Set;length(e,t,n=0){let r=e?.[t];if(r===void 0||r.trim()===``)return n;let i=gu(r);return i===void 0?(this.notes.add(ku[0]),n):i}};function Tu(e,t){let n=e.attrs,r=(e,r=0)=>t.length(n,e,r);switch(e.tag){case`path`:return Su(n.d);case`line`:return Cu([r(`x1`),r(`y1`),r(`x2`),r(`y2`)],!1);case`polyline`:return Cu(_u(n.points),!1);case`polygon`:return Cu(_u(n.points),!0);case`rect`:{let e=r(`x`),t=r(`y`),i=r(`width`),a=r(`height`);if(!(i>0)||!(a>0))return[];let o=n.rx===void 0?r(`ry`):r(`rx`),s=n.ry===void 0?o:r(`ry`);return!(o>0)||!(s>0)?Cu([e,t,e+i,t,e+i,t+a,e,t+a],!0):(o=Math.min(o,i/2),s=Math.min(s,a/2),Su(`M${e+o} ${t} H${e+i-o} A${o} ${s} 0 0 1 ${e+i} ${t+s} V${t+a-s} A${o} ${s} 0 0 1 ${e+i-o} ${t+a} H${e+o} A${o} ${s} 0 0 1 ${e} ${t+a-s} V${t+s} A${o} ${s} 0 0 1 ${e+o} ${t} Z`))}case`circle`:{let e=r(`r`);return e>0?Su(`M${r(`cx`)+e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)+e} A${e} ${e} 0 0 1 ${r(`cx`)-e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)-e} A${e} ${e} 0 0 1 ${r(`cx`)+e} ${r(`cy`)} Z`):[]}case`ellipse`:{let e=r(`rx`),t=r(`ry`),n=r(`cx`),i=r(`cy`);return e>0&&t>0?Su(`M${n+e} ${i} A${e} ${t} 0 0 1 ${n} ${i+t} A${e} ${t} 0 0 1 ${n-e} ${i} A${e} ${t} 0 0 1 ${n} ${i-t} A${e} ${t} 0 0 1 ${n+e} ${i} Z`):[]}default:return[]}}function Eu(e,t,n,r,i){let a=_u(i);if(a.length<4||!(a[2]>0)||!(a[3]>0)||!(n>0)||!(r>0))return[1,0,0,1,e,t];let o=Math.min(n/a[2],r/a[3]);return[o,0,0,o,e+(n-a[2]*o)/2-a[0]*o,t+(r-a[3]*o)/2-a[1]*o]}function Du(e,t){let n=t.length(e.attrs,`x`),r=t.length(e.attrs,`y`),i=_u(e.attrs.viewBox);return i.length<4||!(i[2]>0)||!(i[3]>0)?[1,0,0,1,n,r]:Eu(n,r,t.length(e.attrs,`width`),t.length(e.attrs,`height`),e.attrs.viewBox)}var Ou=16384,ku=Object.freeze([`読めない単位の長さ(em・ex・% など)は 0 として読んだ`,`CSS(style 属性)の transform・display は読まない`,`use の展開が多いので ${Ou} 回で打ち切った`,`text(文字の要素)は縫わない`]),Au=/(?:^|;)\s*(?:transform|display)\s*:/i;function ju(e){let t=new wu;try{let n=new Map,r=e=>{e.attrs?.id&&n.set(e.attrs.id,e);for(let t of e.children??[])r(t)};r(e);let i=[],a=new Set,o=0,s=(r,c,l=!1)=>{if(r&&!a.has(r)){a.add(r);try{r.attrs?.style!==void 0&&Au.test(r.attrs.style)&&t.notes.add(ku[1]);let a=fu(c,vu(r.attrs?.transform));if(r.tag===`use`){let e=r.attrs.href??r.attrs[`xlink:href`];if(e?.startsWith(`#`)){let i=n.get(e.slice(1));if(i){if(o>=Ou){t.notes.add(ku[2]);return}o+=1;let e=t.length(r.attrs,`x`),n=t.length(r.attrs,`y`),c=i.tag===`symbol`?Eu(e,n,t.length(r.attrs,`width`),t.length(r.attrs,`height`),i.attrs?.viewBox):[1,0,0,1,e,n];s(i,fu(a,c),!0)}}return}if(r.tag===`text`){t.notes.add(ku[3]);return}if(uu.has(r.tag)&&!(l&&r.tag===`symbol`))return;r!==e&&r.tag===`svg`&&(a=fu(a,Du(r,t)));for(let e of Tu(r,t))i.push(yu(e,a));for(let e of r.children??[])s(e,a,l)}finally{a.delete(r)}}};s(e,lu);let c=_u(e.attrs?.viewBox),l=0,u=0,d=0,f=0;if(c.length>=4&&c[2]>0&&c[3]>0)[l,u,d,f]=c;else{let n=t.length(e.attrs,`width`),r=t.length(e.attrs,`height`);if(n>0&&r>0)d=n,f=r;else if(i.length>0){let e=1/0,t=1/0,n=-1/0,r=-1/0;for(let a of i)for(let i=0;i<a.pts.length;i+=2)e=Math.min(e,a.pts[i]),t=Math.min(t,a.pts[i+1]),n=Math.max(n,a.pts[i]),r=Math.max(r,a.pts[i+1]);l=e,u=t,d=n-e,f=r-t}}let p=Math.max(d,f),m=p>0&&Number.isFinite(p)?cu/p:1,h=e=>{let t=Math.round(e);return Number.isFinite(t)?Math.max(-(2**53-1),Math.min(2**53-1,t)):t<0?-(2**53-1):2**53-1},g=i.map(e=>({closed:e.closed,ops:e.ops,pts:e.pts.map((e,t)=>h((e-(t%2==0?l:u))*m))}));return{q:{width:p>0?Math.round(d*m):0,height:p>0?Math.round(f*m):0,lines:g},notes:[...t.notes]}}catch{return{q:{width:0,height:0,lines:[]},notes:[...t.notes]}}}function Mu(e){return ju(e).q}function Nu(e){return ju(e).notes}function Pu(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c===0)return Math.hypot(e-n,t-r);let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+l*o),t-(r+l*s))}var Fu=65536;function Iu(e,t,n){let r=n===1/0?1/0:Number.isFinite(n)&&n>0?n:.1,i=Number.isFinite(t)?t:0,a=0,o=!1,s=e.lines.reduce((e,t)=>e+1+t.ops.length,0),c=[];for(let t of e.lines){if(a>=65536){o=!0;break}--s;let e=Array.from(t.pts,e=>e*i),n=[],l=(e,t)=>{(n.length<2||n[n.length-2]!==e||n[n.length-1]!==t)&&(n.push(e,t),a+=1)},u=e[0],d=e[1];l(u,d);let f=2;for(let n of t.ops){if(a>=65536){o=!0;break}if(--s,n===`L`){u=e[f],d=e[f+1],f+=2,l(u,d);continue}let t=[u,d,e[f],e[f+1],e[f+2],e[f+3],e[f+4],e[f+5]];if(f+=6,u=t[6],d=t[7],r===1/0){l(u,d);continue}let i=Math.max(1,Fu-a-s),c=0,p=[t];for(;p.length>0;){let e=p.pop(),t=Math.max(Pu(e[2],e[3],e[0],e[1],e[6],e[7]),Pu(e[4],e[5],e[0],e[1],e[6],e[7]))<=r*.75;if(t||c+p.length+2>i){t||(o=!0),c+=1,l(e[6],e[7]);continue}let n=(e[0]+e[2])/2,a=(e[1]+e[3])/2,s=(e[2]+e[4])/2,u=(e[3]+e[5])/2,d=(e[4]+e[6])/2,f=(e[5]+e[7])/2,m=(n+s)/2,h=(a+u)/2,g=(s+d)/2,_=(u+f)/2,v=(m+g)/2,y=(h+_)/2;p.push([v,y,g,_,d,f,e[6],e[7]],[e[0],e[1],n,a,m,h,v,y])}}c.push({points:Float64Array.from(n),closed:t.closed})}return{lines:c,note:o?`SVG の線の点の数が上限 ${Fu} を越えたので、先の曲線を細かく分けない`:null}}var Lu=1.1868238913561442,Ru=1.2566370614359172,Q={text:`1234567890`,font:`bold 200px sans-serif`,printShow:`off`,threadShow:`on`,printColor:`#000000`,printOpacity:.3,printWidth:2,angle:Math.PI/4,stitchLayout:`flat`,lineSource:`text`,lineSvgSize:200,lineFlatten:.1,lineCloseGap:0,lineStitch:8,lineGap:0,lineMinLength:0,linePlace:`corner`,lineCornerAngle:45,lineCornerWindow:4,flowSigma:12,flowCoherence:.05,flowStop:.5,flowTurn:Math.PI/3,flowSplit:.25,strokePrune:3,strokeMerge:1,strokeJoin:75,strokeReach:1.5,strokeOver:`off`,strokeRow:20,strokeSigma:1/0,strokeOverlap:`exclusive`,strokeOverlapBend:40,strokeOverlapBack:1,strokeOverlapPress:1,strokeOverTrim:`on`,strokePhase:`on`,strokePhaseAngle:20,strokeEdgeInset:.5,strokePhaseSpread:.25,strokePhaseStretch:.15,strokeTipFill:`on`,strokeTipGap:.6,strokeTipStop:.25,strokeTCut:`off`,strokeTBack:2.5,strokeCornerMinSep:15,strokeRunLen:2,strokeSource:`outline`,...Tl,pitch:8,width:2,shadowRatio:1,lightAzimuth:Ru,elevation:Lu,p:.4,k:.07,heightMode:`gap`,heightMax:1/0,stretch:1.042,stretchMode:`ratio`,stretchUnit:36,stretchTiming:`speed`,stretchSpeed:1350,stretchSmoothAccel:.5,stretchSmoothDecay:.15,stretchSmoothSnap:.5,stretchSectionLag:300,stretchGroup:`all`,stretchDuration:700,stretchOrder:`sequence`,stretchLineDuration:30,stitchStyle:`machine`,stretchPull:.9,stretchPullDelay:35,twist:0,gravityAlpha:4.363323129985823,gravityBeta:1.5707963267948966,align:0,wireSmax:.4,wireLref:300,alignScale:60,ply:.55,phiMax:Math.PI/3,phiRef:1,model:`wire`,step:.5,mergeGap:1,minLen:2,threadColor:`#ffffff`,background:`#6fcee2`,shadowStrength:1,lightSize:10*Math.PI/180,shadowPenumbraDownscale:4,shadowCoreDownscale:1,shade:Cn,plyPitch:6,plySlope:.5,shininess:1,plyContrast:.15,plyMode:`shade`,plyProfile:`wave`,plyGain:10,plyNotch:.15,section:`round`,bandWidth:6,bandFront:`#ffffff`,bandBack:`#ffffff`,bandThickness:0,material:`standard`,silkGloss:.8,silkSharpness:12,silkShift:.15,silkStreak:.5,silkDim:0,rubberGloss:.3,rubberSharpness:4,rubberRim:.2,glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1,fuzzAmount:0,fuzzLength:.35,fuzzCurl:.5,fuzzLean:.7,fuzzWidth:.12,fuzzOpacity:.9,fuzzRootDark:0,fuzzTolerance:.25,fuzzShadow:1,fuzzShadowDownscale:4,fuzzShadowTolerance:1,fuzzShadowTaps:8,fuzzFlowReach:1,fuzzHoleWindow:.5,cameraTilt:.5846852994181003,cameraTurn:0,cameraZoom:1,cameraDragTilt:.25*Math.PI/180,cameraDragTurn:-(.4*Math.PI)/180,cameraWheelZoom:.002,cameraPanX:0,cameraPanY:0,cameraFov:45,threadWiden:0,threadMinRadius:Gs,tuckRatio:Ks,threadPoints:33,light:{dir:s(Ru),elevation:Lu}},{width:zu,...Bu}=u(Q),Vu=3e3;function Hu(e,{from:t,to:n,duration:r}){if(e<0)return t;if(r<=0||e>=r)return n;if(t===n)return t;let i=e/r,a=i*i*(3-2*i);return t+(n-t)*a}function Uu(e){let t=null,n=()=>{let t=e.duration?.();return typeof t==`number`&&Number.isFinite(t)&&t>0?t:Vu},r=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},i=n=>{let r=t;if(!r)return;r.startedAt===null&&(r.startedAt=n);let a=n-r.startedAt,o=a>=r.duration,s=Hu(a,{from:r.from,to:r.to,duration:r.duration});e.draw(s,o),o?(t=null,e.finish(r.to)):r.frame=requestAnimationFrame(i)};return{play(r){if(t?.to===r)return;let a=e.value();if(!t&&a===r)return;let o=t;o?.frame!==null&&o?.frame!==void 0&&cancelAnimationFrame(o.frame),t={from:a,to:r,duration:n(),startedAt:null,frame:null},e.playing(!0),e.reducedMotion()?(e.draw(r,!0),t=null,e.finish(r)):t.frame=requestAnimationFrame(i)},stop:r}}var Wu=4,Gu=2**-53;function Ku(e,t,n,r,i,a){let o=e.length;if(o===0)return;let s=(n,r)=>{let i=t[n];return i>0?Math.min(1,Math.max(0,(r-e[n])/i)):+(r>=e[n])},c=new Float64Array(o);for(let t=1;t<o;t+=1)c[t]=Math.min(e[t],c[t-1]+i);let l=1;for(;l<o;)l*=2;let u=null,d=(t,n)=>{if(t<0)return-1;if(!u){u=new Float64Array(2*l).fill(1/0);for(let t=0;t<o;t+=1)u[l+t]=e[t]-t*i;for(let e=l-1;e>=1;--e)u[e]=Math.min(u[2*e],u[2*e+1])}let r=l+t;if(u[r]<=n)return t;for(;;){if(r===1)return-1;if(r%2==1&&u[r-1]<=n){--r;break}r=Math.floor(r/2)}for(;r<l;)r=u[2*r+1]<=n?2*r+1:2*r;return r-l},f=[];for(let t=0;t<o&&!(n<c[t]);t+=1){let o=n-t*i;f.length=0;let l=t,u;for(;;){let e=n-(t-l)*i;if(e<0||e<c[l]){u=0;break}let r=s(l,e);if(l===0){u=r;break}if(r>=1){u=1;break}if(r>0){f.push(l),--l;continue}let a=n-(t-l+1)*i;if(a<0||a<c[l-1]){u=0;break}let p=d(l-1,o);for(;p>=0&&s(p,n-(t-p)*i)<=0;)p=d(p-1,o);if(p<0){u=0;break}f.push(-(l-p)),l=p}let p=u;for(let e=f.length-1;e>=0;--e){let a=f[e];if(a>=0)p=Math.min(1,1-(1-r*p)*(1-s(a,n-(t-a)*i)));else if(-a<=Wu)for(let e=0;e<-a;e+=1)p=Math.min(1,1-(1-r*p));else p=Math.min(1,p*r**+-a),p<Gu&&(p=0)}if(p>0)a(t,p);else if(n<=e[t])break}}function qu(e,t,n,r,i,a=0,o=0){let s=Float64Array.from(t),c=Number.isFinite(r)&&r>0;if(c&&a>0&&o>0)return Yu(s,e,t,n,r,i,a,o);if(c&&a>0)return Ju(s,e,t,n,r,i,a);let l=c?Math.floor(Math.max(0,i)/r):1/0,u=0;for(let a=0;a<e.length;a+=1){let o=e[a],c=t[o];if(c===n)s[o]=n;else{if(u<l)s[o]=n;else if(u===l)s[o]=Hu(i-u*r,{from:c,to:n,duration:r});else break;u+=1}}return s}function Ju(e,t,n,r,i,a,o){let s=Math.max(0,a),c=Math.floor(s/i),l=0,u=0;for(let a=0;a<t.length;a+=1){let d=t[a],f=n[d];if(f===r){e[d]=r;continue}let p=Math.min(1,Math.max(0,(s-u*i)/i)),m=u===0?p:Math.min(1,1-(1-o*l)*(1-p));if(m<=0&&u>c)break;m>=1?e[d]=r:m>0&&(e[d]=f+(r-f)*(m*m*(3-2*m))),l=m,u+=1}return e}function Yu(e,t,n,r,i,a,o,s){let c=[];for(let i=0;i<t.length;i+=1){let a=t[i];n[a]===r?e[a]=r:c.push(a)}let l=c.length,u=new Float64Array(l);for(let e=0;e<l;e+=1)u[e]=e*i;return Ku(u,new Float64Array(l).fill(i),Math.max(0,a),o,s,(t,i)=>{let a=c[t],o=n[a];e[a]=i>=1?r:o+(r-o)*(i*i*(3-2*i))}),e}function Xu(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Zu(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=n=>{let i=t;if(!i)return;i.startedAt===null&&(i.startedAt=n);let a=n-i.startedAt;if(a>=i.total){let n=new Float64Array(i.from.length).fill(i.to);i.current=n,t=null,e.draw(n,i.to,!0),e.finish(i.to);return}let o=qu(i.order,i.from,i.to,i.lineMs,a,i.pull,i.delay);i.current=o,e.draw(o,Xu(o),!1),i.frame=requestAnimationFrame(r)};return{play(n){if(t?.to===n)return;let i=Array.from(e.order()),a=i.length,o=t?Float64Array.from(t.current):new Float64Array(a).fill(e.value());if(!t&&o.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let s=n<Xu(o)?i:i.reverse(),c=0;for(let e=0;e<o.length;e+=1)o[e]!==n&&(c+=1);let l=e.lineDuration(),u=e.pull?.()??0,d=e.pullDelay?.()??0,f=Number.isFinite(l)&&l>0?c*l:0,p=t!==null;if(t={order:s,from:o,to:n,lineMs:l,pull:u,delay:d,total:f,startedAt:null,frame:null,current:o},p||e.playing(!0),e.reducedMotion()){let r=new Float64Array(a).fill(n);t=null,e.draw(r,n,!0),e.finish(n)}else t.frame=requestAnimationFrame(r)},stop:n}}var Qu=class e extends EventTarget{static fps=60;snap;_accel=0;_decay=0;_brake=0;scalar;n;pos;tgt;vel;dir;perp;active=!1;_phase=`idle`;d0=0;constructor(e,t,n,r={}){super();let i=r.value??0;this.scalar=typeof i==`number`;let a=this.scalar?1:Array.isArray(i)?i.length:0;if(!(a>=1))throw RangeError(`SmoothInOut: value must be a number or a non-empty number[]`);if(this.n=a,this.pos=new Float64Array(a),this.tgt=new Float64Array(a),this.vel=new Float64Array(a),this.dir=new Float64Array(a),this.perp=new Float64Array(a),this.read(i,this.pos,`value`),this.tgt.set(this.pos),this.accel=e,this.decay=t,!(n>=0)||!Number.isFinite(n))throw RangeError(`SmoothInOut: snap must be >= 0 (got ${n})`);this.snap=n,this.brake=r.brake??2}get axes(){return this.n}get accel(){return this._accel}set accel(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: accel must be > 0 (got ${e})`);this._accel=e}get decay(){return this._decay}set decay(e){if(!(e>0&&e<1))throw RangeError(`SmoothInOut: decay must be in (0, 1) (got ${e})`);this._decay=e}get brake(){return this._brake}set brake(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: brake must be > 0 (got ${e})`);this._brake=e}get value(){return this.out(this.pos,1)}get target(){return this.out(this.tgt,1)}get velocity(){return this.out(this.vel,1/e.fps)}get speed(){let t=0;for(let e=0;e<this.n;e++)t+=this.vel[e]*this.vel[e];return Math.sqrt(t)/e.fps}get idle(){return!this.active}get phase(){return this._phase}get progress(){return!this.active||!(this.d0>0)?1:Math.min(1,Math.max(0,1-this.dist()/this.d0))}get eta(){if(!this.active)return 0;if(!(this.snap>0))return 1/0;let t=e.fps,n=this._accel*t*t,r=-Math.log(1-this._decay)*t,i=this._brake*n,a=0;for(let e=0;e<this.n;e++)a+=(this.tgt[e]-this.pos[e])**2;a=Math.sqrt(a);let o=0;if(a>0)for(let e=0;e<this.n;e++)o+=this.vel[e]*(this.tgt[e]-this.pos[e])/a;let s=0;if(o<0){let e=-o/i;s+=e,a+=-o*e/2,o=0}if(a<=this.snap)return s*1e3;let c=0,l=o-r*a;if(l<0){let e=.5*r*n,t=n+r*o;c=-2*l/(t+Math.sqrt(t*t-4*e*l))}let u=a-o*c-.5*n*c*c;return u<=this.snap?(s+c)*1e3:(s+c+Math.log(u/this.snap)/r)*1e3}to(e){return this.read(e,this.tgt,`target`),this.active=!0,this.d0=this.dist(),this}jump(e){return this.read(e,this.pos,`value`),this.tgt.set(this.pos),this.vel.fill(0),this.active=!1,this._phase=`idle`,this}stop(){return this.active&&(this.jump(this.value),this.dispatchEvent(new Event(`stop`))),this}step(t){if(!this.active)return this.value;let n=t/1e3;if(!(n>0))return this.value;let r=e.fps,i=this._accel*r*r,a=-Math.log(1-this._decay)*r,o=this._brake*i,s=this.n,c=this.pos,l=this.tgt,u=this.vel,d=this.dir,f=this.perp,p=0;for(let e=0;e<s;e++){let t=l[e]-c[e];d[e]=t,p+=t*t}p=Math.sqrt(p);let m=0;if(p>0){for(let e=0;e<s;e++)d[e]/=p;for(let e=0;e<s;e++)m+=u[e]*d[e]}else d.fill(0);let h=0;for(let e=0;e<s;e++)f[e]=u[e]-m*d[e],h+=f[e]*f[e];h=Math.sqrt(h);let g=0,_=0;if(h>0){let e=h/o;e>=n?(_=(h-.5*o*n)*n,g=h-o*n):_=.5*h*e}let v=n,y=0,b=`brake`;if(m<0){let e=-m/o;e>=n?(y=m*n+.5*o*n*n,m+=o*n,v=0):(y=.5*m*e,m=0,v-=e),p-=y}if(v>0&&p>0){let e=0,t=m-a*p;if(t<0){let n=.5*a*i,r=i+a*m;e=-2*t/(r+Math.sqrt(r*r-4*n*t))}let n,r;e>=v?(n=p-m*v-.5*i*v*v,r=m+i*v,n<0&&(n=0),b=`in`):(n=Math.max(0,p-m*e-.5*i*e*e)*Math.exp(-a*(v-e)),r=a*n,b=`out`),y+=p-n,m=r}let x=h>0?_/h:0,S=h>0?g/h:0;for(let e=0;e<s;e++)c[e]+=y*d[e]+x*f[e],u[e]=m*d[e]+S*f[e];this._phase=b;let C=0;for(let e=0;e<s;e++){let t=l[e]-c[e];C+=t*t}return Math.sqrt(C)<=this.snap&&g===0&&m>=0&&(c.set(l),u.fill(0),this.active=!1,this._phase=`idle`,this.dispatchEvent(new Event(`done`))),this.value}dist(){let e=0;for(let t=0;t<this.n;t++)e+=(this.tgt[t]-this.pos[t])**2;return Math.sqrt(e)}out(e,t){return this.scalar?e[0]*t:Array.from(e,e=>e*t)}read(e,t,n){if(this.scalar){if(typeof e!=`number`||!Number.isFinite(e))throw TypeError(`SmoothInOut: ${n} must be a finite number`);t[0]=e}else{if(!Array.isArray(e)||e.length!==this.n)throw RangeError(`SmoothInOut: ${n} must be a number[] of length ${this.n}`);for(let r=0;r<this.n;r++){let i=e[r];if(typeof i!=`number`||!Number.isFinite(i))throw TypeError(`SmoothInOut: ${n}[${r}] must be a finite number`);t[r]=i}}}};function $u(e,t,n,r){let i=new Float64Array(e.length);for(let a=0;a<e.length;a+=1)i[a]=e[a]===t?0:1e3*Math.abs(t-e[a])*n[a]/r;return i}function ed(e,t){let n=0,r=0;for(let t=0;t<e.length;t+=1)n=Math.max(n,e[t]),r+=e[t];return t?n:r}var td=e=>Math.min(1,Math.max(0,e)),nd=(e,t,n)=>n>=1?t:n<=0?e:e+(t-e)*n;function rd(e,t,n,r,i,a,o=0,s=0){let c=Float64Array.from(t);if(i>=ed(r,a))return c.fill(n);let l=Math.max(0,i);if(a){for(let e=0;e<t.length;e+=1){let i=t[e];if(i===n)continue;let a=r[e];c[e]=nd(i,n,a>0?td(l/a):1)}return c}let u=o>0;if(u&&s>0)return id(c,e,t,n,r,l,o,s);let d=0,f=0,p=0;for(let i=0;i<e.length;i+=1){let a=e[i],s=t[a];if(s===n)continue;let m=r[a],h=m>0?td((l-d)/m):+(l>=d),g=p===0||!u?h:Math.min(1,1-(1-o*f)*(1-h));if(g<=0)break;c[a]=nd(s,n,g),f=g,d+=m,p+=1}return c}function id(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<t.length;e+=1)n[t[e]]!==r&&c.push(t[e]);let l=c.length,u=new Float64Array(l),d=new Float64Array(l),f=0;for(let e=0;e<l;e+=1)u[e]=f,d[e]=i[c[e]],f+=d[e];return Ku(u,d,a,o,s,(t,i)=>{let a=c[t];e[a]=nd(n[a],r,i)}),e}function ad(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function od(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt;if(o>=a.total){r(a.from.length,a.to);return}let s=rd(a.order,a.from,a.to,a.durations,o,a.together,a.pull,a.delay);a.current=s,e.draw(s,ad(s),!1),a.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=n<ad(c)?a:a.reverse(),u=e.together(),d=u?0:e.pull?.()??0,f=u?0:e.pullDelay?.()??0,p=$u(c,n,o,e.speed()),m=ed(p,u),h=t!==null;t={order:l,from:c,to:n,durations:p,together:u,pull:d,delay:f,total:m,startedAt:null,frame:null,current:c},h||e.playing(!0),e.reducedMotion()||!(Number.isFinite(m)&&m>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var sd=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothAccel,cd=e=>e>0&&e<1?e:Q.stretchSmoothDecay,ld=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothSnap;function ud(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function dd(e,t,n,r,i){let a=Float64Array.from(t),o=0;for(let s=0;s<e.length;s+=1){let c=e[s];if(i<=o)break;let l=r[c];a[c]=i>=o+l?n:t[c]+(n-t[c])*(i-o)/l,o+=l}return a}var fd=1024,pd=1e-13,md=0;function hd(e,t,n,r){let i=0;for(let a=0;a<e.length;a+=1){let o=e[a];i+=Math.abs(t[o]-n)*r[o]}return i}function gd(e,t,n,r,i,a,o,s){let c=fd,l=ed(r,!1),u=e=>e/c*l,d=a=>(md+=1,hd(e,rd(e,t,n,r,a,!1,o,s),n,i)),f=new Float64Array(1025).fill(NaN);f[0]=a,f[c]=0;let p=e=>{let t=f[e];return Number.isNaN(t)&&(t=d(u(e)),f[e]=t),t},m=pd*a,h=0;return{stretches(i){for(;h>0&&p(h)<=i;)--h;let a=h+1;if(!(p(a)<=i)&&a<c){let e=!Number.isNaN(f[h+1]),t=c;for(let n=1;;n=e?n*2:1){let e=Math.min(a+n,c);if(p(e)<=i||e===c){t=e;break}a=e}for(;t-a>1;){let e=a+Math.floor((t-a)/2);p(e)<=i?t=e:a=e}h=t-1}else a>=c&&(h=1023);let l=u(h),g=u(h+1),_=p(h)-i,v=p(h+1)-i,y;if(!(_>0))y=l;else if(!(v<0))y=g;else{let e=0,t=_,n=v,r=l,a=_,o=p(h+1)===0?l:g,s=p(h+1)===0?_:v,c=p(h+1)===0;for(let u=0;u<12;u+=1){let u=s===a?NaN:o-s*(o-r)/(s-a);if(u>l&&u<g||(u=c?l+(g-l)/2:(l*v-g*_)/(v-_)),u>l&&u<g||(u=l+(g-l)/2),u<=l||u>=g)break;let f=d(u),p=f-i;if(f!==0&&(r=o,a=s,o=u,s=p),p<0?(g=u,v=p,n=p,c=f===0,e===-1&&(_/=2),e=-1):(l=u,_=p,t=p,e===1&&(v/=2),e=1),Math.abs(p)<=m)break}if(Math.min(t,-n)<=m)y=t<-n?l:g;else{for(;;){let e=l+(g-l)/2;if(e<=l||e>=g)break;d(e)-i>0?l=e:g=e}y=g}}return rd(e,t,n,r,y,!1,o,s)}}}function _d(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let s=t;if(!s)return;if(s.together){o(s,s.together,n);return}if(s.warp){a(s,s.warp,n);return}if(s.last!==null&&(s.driver.step(n-s.last),s.driver.idle)){r(s.from.length,s.to);return}s.last=n;let c=dd(s.seq,s.from,s.to,s.ex,s.L0-s.driver.value);s.current=c,e.draw(c,ud(c),!1),s.frame=requestAnimationFrame(i)},a=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s;if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}s=n.solver.stretches(e.value)}else s=Float64Array.from(t.from);t.current=s,e.draw(s,ud(s),!1),t.frame=requestAnimationFrame(i)},o=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s=Float64Array.from(t.from);if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}let i=1-e.value/t.L0;if(i>=1)s.fill(t.to);else if(i>0)for(let e=0;e<s.length;e+=1)s[e]=t.from[e]+(t.to-t.from[e])*i}t.current=s,e.draw(s,ud(s),!1),t.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=(n<ud(c)?a:a.reverse()).filter(e=>e>=0&&e<s&&c[e]!==n),u=new Float64Array(s),d=0;for(let e of l)u[e]=Math.abs(c[e]-n)*o[e],d+=u[e];let f=sd(e.accel()),p=cd(e.decay()),m=ld(e.snap());if(e.together?.()===!0){let a=0;for(let e=0;e<s;e+=1)a+=Math.abs(c[e]-n)*o[e];let l=t!==null;if(t={seq:[],from:c,to:n,ex:new Float64Array(s),L0:a,driver:new Qu(f,p,m,{value:0}),last:null,frame:null,current:c,warp:null,together:{probe:new Qu(f,p,m,{value:0}),startedAt:null}},l||e.playing(!0),e.reducedMotion()||!(Number.isFinite(a)&&a>0)){r(s,n);return}t.frame=requestAnimationFrame(i);return}let h=new Qu(f,p,m,{value:Number.isFinite(d)?d:0});h.to(0);let g=e.pull?.()??0,_=e.pullDelay?.()??0,v=(e.speed?.()??Q.stretchSpeed)*_/1e3,y=null;if(g>0&&v!==1/0){let e=Float64Array.from(c);for(let t of l)u[t]>0||(e[t]=n);y={solver:gd(l,e,n,u,Float64Array.from(o),d,g,v>0?v:0),probe:new Qu(f,p,m,{value:Number.isFinite(d)?d:0}),startedAt:null}}let b=t!==null;t={seq:l,from:c,to:n,ex:u,L0:d,driver:h,last:null,frame:null,current:c,warp:y,together:null},b||e.playing(!0),e.reducedMotion()||!(Number.isFinite(d)&&d>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var vd=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothAccel,yd=e=>e>0&&e<1?e:Q.stretchSmoothDecay,bd=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothSnap,xd=e=>Number.isFinite(e)?e>0?e:0:Q.stretchSectionLag,Sd=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:Vu;function Cd(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function wd(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function Td(e,t,n){for(let r=0;r<e.length;r+=1)n[e[r]]=t[r]}function Ed(e,t,n){for(let r of e)n[r]=t}function Dd(e,t,n,r,i,a,o){let s=e.length;if(o.timing===`speed`){let s=$u(n,i,r,o.speed),c=ed(s,o.together),l=Number.isFinite(c)&&c>0,u=o.together?0:o.pull,d=o.together?0:o.pullDelay;return{lines:e,start:a,frame(r,a){return!l||r>=c?(Ed(e,i,a),!0):(Td(e,rd(t,n,i,s,r,o.together,u,d),a),!1)}}}if(o.timing===`duration`&&!o.together){let r=o.lineDuration,c=0;for(let e=0;e<s;e+=1)n[e]!==i&&(c+=1);let l=Number.isFinite(r)&&r>0?c*r:0;return{lines:e,start:a,frame(a,s){return a>=l?(Ed(e,i,s),!0):(Td(e,qu(t,n,i,r,a,o.pull,o.pullDelay),s),!1)}}}if(o.timing===`duration`){let t=Sd(o.duration);return{lines:e,start:a,frame(r,a){if(r>=t)return Ed(e,i,a),!0;for(let o=0;o<s;o+=1)a[e[o]]=Hu(r,{from:n[o],to:i,duration:t});return!1}}}if(o.together){let t=0;for(let e=0;e<s;e+=1)t+=Math.abs(n[e]-i)*r[e];let c=new Qu(o.accel,o.decay,o.snap,{value:0});return{lines:e,start:a,frame(r,a){if(!(r>0))return Td(e,n,a),!1;if(c.jump(t),c.to(0),c.step(r),c.idle)return Ed(e,i,a),!0;let o=1-c.value/t;for(let t=0;t<s;t+=1){let r=e[t],s=n[t];a[r]=o>=1?i:o>0?s+(i-s)*o:s}return!1}}}let c=t.filter(e=>n[e]!==i),l=new Float64Array(s),u=0;for(let e of c)l[e]=Math.abs(n[e]-i)*r[e],u+=l[e];let d=o.speed*o.pullDelay/1e3;if(o.pull>0&&d!==1/0){let t=Float64Array.from(n);for(let e of c)l[e]>0||(t[e]=i);let s=null,f=new Qu(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});return{lines:e,start:a,frame(a,p){return a>0?(f.jump(u),f.to(0),f.step(a),f.idle?(Ed(e,i,p),!0):(s??=gd(c,t,i,l,r,u,o.pull,d>0?d:0),Td(e,s.stretches(f.value),p),!1)):(Td(e,n,p),!1)}}}let f=new Qu(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});f.to(0);let p=0,m=!1;return{lines:e,start:a,frame(t,r){return m?(Ed(e,i,r),!0):t>p&&(f.step(t-p),p=t,f.idle)?(m=!0,Ed(e,i,r),!0):(Td(e,dd(c,n,i,l,u-f.value),r),!1)}}}function Od(e,t,n,r,i,a){let o=t.length,s=Array.from(e.order),c=wd(e.starts,s.length)?Array.from(e.starts):Array.from({length:s.length+1},(e,t)=>t),l=n<Cd(t),u=[];for(let e=0;e+1<c.length;e+=1)u.push(s.slice(c[e],c[e+1]).filter(e=>Number.isInteger(e)&&e>=0&&e<o));l||u.reverse();let d=[],f=[];for(let e of u){let o=[...e].sort((e,t)=>e-t),s=new Float64Array(o.length),c=new Float64Array(o.length),u=new Map,p=0;for(let e=0;e<o.length;e+=1){let i=o[e];u.set(i,e),s[e]=t[i],c[e]=r[i],p+=Math.abs(t[i]-n)*r[i]}if(!(Number.isFinite(p)&&p>0)){f.push(...e);continue}let m=(l?e:[...e].reverse()).map(e=>u.get(e));d.push(Dd(o,m,s,c,n,d.length*i,a))}return{runners:d,still:f}}function kd(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt,s=Float64Array.from(a.from);o>0&&Ed(a.plan.still,a.to,s);let c=!0;for(let e of a.plan.runners){let t=o-e.start;t<0?c=!1:e.frame(t,s)||(c=!1)}c?r(a.from.length,a.to):(a.current=s,e.draw(s,Cd(s),!1),a.frame=requestAnimationFrame(i))};return{play(n){if(t?.to===n)return;let a=e.sections(),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=e.timing(),u={timing:l===`duration`||l===`smooth`?l:`speed`,together:e.together(),speed:e.speed(),duration:e.duration(),lineDuration:e.lineDuration(),pull:e.pull(),pullDelay:e.pullDelay(),accel:vd(e.accel()),decay:yd(e.decay()),snap:bd(e.snap())},d=Od(a,c,n,o,xd(e.lag()),u),f=t!==null;t={plan:d,from:c,to:n,startedAt:null,frame:null,current:c},f||e.playing(!0),e.reducedMotion()||d.runners.length===0?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}function Ad(e,t){let n=Number.isFinite(t)&&t>0?t:1;return Number.isInteger(n)?Math.round(e):Math.round(e*n)/n}function jd(e){let{zeroCenter:t,viewportWidth:n,viewportHeight:r,panX:i,panY:a,devicePixelRatio:o}=e,s=t!==void 0&&Number.isFinite(t.x)&&Number.isFinite(t.y),c=s?t.x:n/2,l=s?t.y:r/2,u=Ad(n/2+i-c,o),d=Ad(r/2+a-l,o);return{offsetX:u,offsetY:d,center:{x:u+c,y:d+l}}}function Md(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);for(let n=0;n<e.length;n+=1){let s=e[n];for(let e=0;e<s.center.length;e+=1){let c=t[n]+e;r[c*3]=s.center[e].x,r[c*3+1]=s.center[e].y,r[c*3+2]=s.center[e].z,i[c*2]=s.shadow[e].x,i[c*2+1]=s.shadow[e].y,a[c*2]=s.normal[e].x,a[c*2+1]=s.normal[e].y,o[c]=s.lightSide[e]}}return{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}var Nd=Math.PI/4,Pd=.8,Fd=-Math.SQRT1_2,Id=-Math.SQRT1_2;function Ld(e){if(/^#[0-9a-f]{6}$/i.test(e))return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function Rd(e,t){e.fillStyle=`#000000`,e.fillStyle=t.background;let n=String(e.fillStyle),r=Ld(n),i=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(n),a=r??(i?[Number(i[1]),Number(i[2]),Number(i[3])]:[0,0,0]);return`rgb(${Tn([a[0]/255,a[1]/255,a[2]/255,1],wn(t)).slice(0,3).map(e=>Math.round(e*255)).join(`, `)})`}var zd=256,Bd=1.25;function Vd(e,t){if(t&&t.front===e)return t;let n=Ld(e)??[255,255,255],r=[];for(let e=0;e<zd;e+=1){let t=e/255*Bd,i=Math.min(255,Math.round(n[0]*t)),a=Math.min(255,Math.round(n[1]*t)),o=Math.min(255,Math.round(n[2]*t));r.push(`rgb(${i},${a},${o})`)}return{front:e,fills:r}}function Hd(e,t,n,r,i){return e[r*3]+i*n*t[r*3]}function Ud(e,t,n,r,i){return e[r*3+1]+i*n*t[r*3+1]}function Wd(e,t,n,r,i,a){return Math.max(0,e[i*3+2]+a*n*t[i*3+2])/r}function Gd(e,t,n,r,i,a,o){return Hd(e,t,n,a,o)-r*Wd(e,t,n,i,a,o)}function Kd(e,t,n,r,i,a,o){return Ud(e,t,n,a,o)-r*Wd(e,t,n,i,a,o)}function qd(e,t,n,r,i){let a=t.band,o=t.bandNormal;if(!a||!o||!n.band)return;let s=t.center,c=Math.max(0,n.band.width)/2,l=n.light?.dir.x??Fd,u=n.light?.dir.y??Id,d=n.light?.elevation??Nd,f=Math.tan(d),p=Math.cos(d),m=l*p,h=u*p,g=Math.sin(d),_=.9-.7*Pd,v=.9*Pd;e.globalAlpha=1,e.fillStyle=Rd(e,n);for(let n=0;n<t.count;n+=1){let r=t.start[n],i=t.start[n+1];if(!(i-r<2)){e.beginPath();for(let t=r;t+1<i;t+=1)e.moveTo(Gd(s,a,c,l,f,t,1),Kd(s,a,c,u,f,t,1)),e.lineTo(Gd(s,a,c,l,f,t,-1),Kd(s,a,c,u,f,t,-1)),e.lineTo(Gd(s,a,c,l,f,t+1,-1),Kd(s,a,c,u,f,t+1,-1)),e.lineTo(Gd(s,a,c,l,f,t+1,1),Kd(s,a,c,u,f,t+1,1)),e.closePath();e.fill(`nonzero`)}}e.globalAlpha=1,e.lineWidth=.5;for(let n=0;n<t.count;n+=1){let l=t.start[n],u=t.start[n+1];for(let t=l;t+1<u;t+=1){let n=o[t*3]+o[(t+1)*3],l=o[t*3+1]+o[(t+1)*3+1],u=o[t*3+2]+o[(t+1)*3+2],d=Math.hypot(n,l,u)||1,f=u,p=f>=0?1/d:-1/d,y=_+v*Math.max(0,(n*m+l*h+u*g)*p),b=Math.min(255,Math.max(0,Math.round(y/Bd*255))),x=(f>=0?r:i).fills[b];e.fillStyle=x,e.strokeStyle=x,e.beginPath(),e.moveTo(Hd(s,a,c,t,1),Ud(s,a,c,t,1)),e.lineTo(Hd(s,a,c,t,-1),Ud(s,a,c,t,-1)),e.lineTo(Hd(s,a,c,t+1,-1),Ud(s,a,c,t+1,-1)),e.lineTo(Hd(s,a,c,t+1,1),Ud(s,a,c,t+1,1)),e.closePath(),e.fill(),e.stroke()}}}function Jd(e,t){let n=e.getContext(`2d`);if(!n)throw Error(`Canvas 2D context is unavailable`);let r,i,a,o=t=>{let r=t.scale??1,i=Math.round(t.cssW*r*t.dpr),o=Math.round(t.cssH*r*t.dpr),s=t.cssW*r,c=t.cssH*r,l=t.dpr*r,u=n.getTransform();if(a&&a.bitmapW===i&&a.bitmapH===o&&a.cssW===s&&a.cssH===c&&a.transform===l&&e.width===i&&e.height===o&&e.style.width===a.styleW&&e.style.height===a.styleH&&u.a===a.matrix[0]&&u.b===a.matrix[1]&&u.c===a.matrix[2]&&u.d===a.matrix[3]&&u.e===a.matrix[4]&&u.f===a.matrix[5])return;e.width=i,e.height=o,e.style.width=`${s}px`,e.style.height=`${c}px`,n.setTransform(l,0,0,l,0,0);let d=n.getTransform();a={bitmapW:i,bitmapH:o,cssW:s,cssH:c,styleW:e.style.width,styleH:e.style.height,transform:l,matrix:[d.a,d.b,d.c,d.d,d.e,d.f]}},s=(e,t,n)=>{n?n.measure(`draw`,()=>c(e,t)):c(e,t)},c=(t,a)=>{if(n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.fillStyle=a.background,n.fillRect(0,0,e.width,e.height),n.restore(),n.lineCap=`round`,n.lineJoin=`round`,n.shadowBlur=0,a.band&&t.band&&t.bandNormal){r=Vd(a.band.front,r);let e=a.band.back??a.band.front;i=e===a.band.front?r:Vd(e,i),qd(n,t,a,r,i)}else{n.globalAlpha=1,n.strokeStyle=Rd(n,a),n.lineWidth=a.width;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2)){n.beginPath(),n.moveTo(t.shadow[r*2],t.shadow[r*2+1]);for(let e=r+1;e<i;e+=1)n.lineTo(t.shadow[e*2],t.shadow[e*2+1]);n.stroke()}}n.globalAlpha=1;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2))for(let e of a.layers){n.strokeStyle=e.color,n.lineWidth=a.width*e.widthRatio;let o=e.offsetRatio*a.width;n.beginPath();for(let e=r;e<i;e+=1){let i=o*t.lightSide[e],a=t.center[e*3]+i*t.normal[e*2],s=t.center[e*3+1]+i*t.normal[e*2+1];e===r?n.moveTo(a,s):n.lineTo(a,s)}n.stroke()}}}};return o(t),{draw(e,t){s(Md(e),t)},drawTyped:s,resize:o}}var Yd=1e-6;function Xd(e,t){let n=e*t;return n>0?n:0}function Zd(e,t,n){if(!(e>0))return 0;let r=Math.max(t,n),i=Math.ceil(3*e);return Number.isFinite(i)?Math.min(i,r):r}function Qd(e,t){return e===0||t===1/0?1:Math.exp(-(e*e)/(2*t*t))}function $d(e){let t=Number.isFinite(e)?e:0;return{x:Math.cos(t),y:-Math.sin(t)}}function ef(e){let t=Number.isFinite(e)?e:e>0?34e37:0,n=new Float32Array([t]);if(n[0]<t){let e=new Uint32Array(n.buffer);n[0]>0?e[0]+=1:n[0]<0?--e[0]:e[0]=1}return n[0]}function tf(e){let t=e.x.length,n=new Float64Array(t);for(let r=1;r<t;r+=1)n[r]=n[r-1]+Math.hypot(e.x[r]-e.x[r-1],e.y[r]-e.y[r-1]);return n}function nf(e){return Number.isNaN(e)||e<0?0:e}function rf(e,t,n){let r=e.x.length,i=new Float64Array(r),a=new Int32Array(r);for(let o=0;o<r;o+=1){let s=e.r[o],c=t[o]-n*s,l=t[o]+n*s,u=0,d=r;for(;u<d;){let e=u+d>>1;t[e]<=c?u=e+1:d=e}let f=u-1;for(u=0,d=r;u<d;){let e=u+d>>1;t[e]>=l?d=e:u=e+1}let p=u<r&&t[u]>=l?u:-1;i[o]=f>=0&&p>=0?Math.min(s,Math.max(e.r[f],e.r[p])):s,a[o]=Math.round(i[o]*i[o])}return{rc:i,rc2:a}}function af(e,t){let n=e.x.length,r=new Float64Array(n),i=new Float64Array(n);if(n>=2)for(let t=0;t<n;t+=1)t===0?(r[t]=e.x[1]-e.x[0],i[t]=e.y[1]-e.y[0]):t===n-1?(r[t]=e.x[n-1]-e.x[n-2],i[t]=e.y[n-1]-e.y[n-2]):(r[t]=(e.x[t+1]-e.x[t-1])/2,i[t]=(e.y[t+1]-e.y[t-1])/2);let a=new Float64Array(n),o=new Float64Array(n);for(let s=0;s<n;s+=1){let c=e.r[s],l=0,u=0;for(let e=0;e<n;e+=1){let n=t[e]-t[s];if(Math.abs(n)>3*c)continue;let a=Math.exp(-(n*n)/(2*c*c));l+=a*r[e],u+=a*i[e]}let d=Math.hypot(l,u);d>0||(l=r[s],u=i[s],d=Math.hypot(l,u)),a[s]=d>0?l/d:1,o[s]=d>0?u/d:0}return{tx:a,ty:o}}function of(e,t){let n=Math.floor((e-1)/2),r=0;for(;r<e&&t(r);)r+=1;let i=0;for(;i<e&&t(e-1-i);)i+=1;return{lo:Math.min(r,n),hi:e-Math.min(i,e-1-n),trimHit:r>n||i>e-1-n}}function sf(e,t){let n=nf(t),r=e.map(e=>{let t=tf(e);return{...af(e,t),...rf(e,t,n)}});return e.map((t,n)=>{let i=t.x.length,a=i=>{let a=t.x[i],o=t.y[i];for(let t=0;t<e.length;t+=1){if(t===n)continue;let i=e[t],s=r[t].rc2;for(let e=0;e<i.x.length;e+=1){let t=a-i.x[e],n=o-i.y[e];if(t*t+n*n<s[e])return!0}}return!1};return{...r[n],...of(i,a)}})}function cf(e,t){return e<t||e<=1e-6}var lf=64;function uf(e,t,n,r,i=lf){let a=[];for(let o=0;o<=i;o+=1){let s=o/i,c=s*s,l=c*s,u=2*l-3*c+1,d=l-2*c+s,f=-2*l+3*c,p=l-c;a.push([u*e[0]+d*t[0]+f*n[0]+p*r[0],u*e[1]+d*t[1]+f*n[1]+p*r[1]])}return a}function df(e){let{a:t,b:n}=e,r=Math.hypot(n.x-t.x,n.y-t.y),i=[t.tx*r,t.ty*r],a=[n.tx*r,n.ty*r];return{left:uf([t.x-t.ty*t.w,t.y+t.tx*t.w],i,[n.x-n.ty*n.w,n.y+n.tx*n.w],a),right:uf([t.x+t.ty*t.w,t.y-t.tx*t.w],i,[n.x+n.ty*n.w,n.y-n.tx*n.w],a)}}var ff=e=>e.left.concat(e.right.slice().reverse());function pf(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function mf(e,t,n){let r=1/0;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[a],[c,l]=e[i],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((t-o)*u+(n-s)*d)/f:0;p=Math.max(0,Math.min(1,p)),r=Math.min(r,Math.hypot(t-o-p*u,n-s-p*d))}return r}function hf(e,t){let n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);for(let r=0;r+1<e.length;r+=1)for(let i=0;i+1<t.length;i+=1){let a=n(t[i],t[i+1],e[r]),o=n(t[i],t[i+1],e[r+1]),s=n(e[r],e[r+1],t[i]),c=n(e[r],e[r+1],t[i+1]);if((a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0))return!0}return!1}function gf(e){if(!Number.isFinite(e))return 0;let t=e;for(;t>=Math.PI/2;)t-=Math.PI;for(;t<-Math.PI/2;)t+=Math.PI;return t}var _f=e=>Math.acos(Math.max(-1,Math.min(1,e)))*180/Math.PI;function vf(e,t){let n=Int32Array.from({length:e},(e,t)=>t),r=e=>{for(;n[e]!==e;)e=n[e];return e};for(let[e,i]of t){let t=r(e),a=r(i);t!==a&&(t<a?n[a]=t:n[t]=a)}return Int32Array.from({length:e},(e,t)=>r(t))}function yf(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of e)for(let[e,n]of t)e<i&&(i=e),e>o&&(o=e),n<a&&(a=n),n>s&&(s=n);return{x0:Math.max(0,Math.floor(i-t)),y0:Math.max(0,Math.floor(a-t)),x1:Math.min(n-1,Math.ceil(o+t)),y1:Math.min(r-1,Math.ceil(s+t))}}function bf(e,t){let{mask:n,graph:r,points:i}=e,a=Math.max(0,n.width|0),o=Math.max(0,n.height|0),s=a*o,c=n.data,l=r.strokes,u=l.length,d=t.strokeOverlap===`stack`,f=t.strokeOverlapBack,p=t.strokeOverlapBend,m=e=>{let[t,n]=e,r=l[t],a=i[t];if(!r||!a||r.x.length===0)return null;let o=r.x.length,s=tf(r),c=n===0?a.lo:a.hi-1;if(c<0||c>o-1)return null;let u=n===0?1:-1,d=f*r.r[c],p=c;for(;p>=0&&p<=o-1&&Math.abs(s[p]-s[c])<d;)p+=u;if(p<0||p>o-1)return null;let m=n===0?-1:1;return{x:r.x[p],y:r.y[p],tx:m*a.tx[p],ty:m*a.ty[p],w:r.r[p]}},h=[];r.junctions.forEach((e,t)=>{if(e.kind!==`X`)return;let n=e.under.map(([e,t])=>[e,t]),r={junction:t,over:e.over[0],under:n,fallback:null,bend:null,lower:null,upper:null,trim:`off`,repOver:e.over[0],repUnder:-1};if(h.push(r),e.underMany?r.fallback=`many`:n.length===2?e.underSelf&&(r.fallback=`self`):r.fallback=`no-pair`,r.fallback!==null)return;let i=m(n[0]),a=m(n[1]);if(!i||!a){r.fallback=`section`;return}if(r.lower={a:i,b:{x:a.x,y:a.y,tx:-a.tx,ty:-a.ty,w:a.w}},r.bend=_f(-(i.tx*a.tx+i.ty*a.ty)),r.bend>=p){r.fallback=`bend`;return}let o=df(r.lower);hf(o.left,o.right)&&(r.fallback=`band`)});let g=Int32Array.from({length:u},(e,t)=>t);if(d){let e=h.map((e,t)=>t).filter(e=>h[e].fallback===null),t=e=>[h[e].under[0][0],h[e].under[1][0]],n=vf(u,e.map(t)),r=new Set(e.filter(e=>n[h[e].over]===n[h[e].under[0][0]])),i=e.filter(e=>!r.has(e)),a=vf(u,i.map(t)),o=new Set;for(let e of r){let t=h[e];(a[t.over]===a[t.under[0][0]]||a[t.over]===a[t.under[1][0]])&&o.add(a[t.over])}let s=new Set(i.filter(e=>o.has(a[h[e].under[0][0]])));g=vf(u,i.filter(e=>!s.has(e)).map(t));for(let e of r)h[e].fallback=`transitive`;for(let e of s)h[e].fallback=`component`}for(let e of h)e.repOver=g[e.over],e.repUnder=e.under.length===2?g[e.under[0][0]]:-1;let _=(e,t,n)=>{let r=l[e],a=i[e],o=r.x.length,s=0,c=1/0;for(let e=0;e<o;e+=1){let i=(r.x[e]-t)**2+(r.y[e]-n)**2;i<c&&(c=i,s=e)}return Math.sign(-(t-r.x[s])*a.ty[s]+(n-r.y[s])*a.tx[s])},v=[];for(let e of h){if(!t.strokeOverTrim){e.trim=`off`;continue}if(e.fallback!==null||!e.lower){e.trim=`skip`;continue}let n=ff(df(e.lower)),s=l[e.over],c=i[e.over],u=s.x.length,d=tf(s),m=r.junctions[e.junction],h=0,g=1/0;for(let e=0;e<u;e+=1){let t=(s.x[e]-m.x)**2+(s.y[e]-m.y)**2;t<g&&(g=t,h=e)}let _=e=>{let t=h;for(;pf(n,s.x[t],s.y[t]);){if(t+e<0||t+e>u-1)return-1;t+=e}let r=d[t],i=f*s.r[t];for(;t+e>=0&&t+e<=u-1&&Math.abs(d[t]-r)<i;)t+=e;return t},y=_(-1),b=_(1);if(y<0||b<0||y>=b){e.trim=`section`;continue}let x=e=>({x:s.x[e],y:s.y[e],tx:c.tx[e],ty:c.ty[e],w:s.r[e]});if(e.upper={a:x(y),b:x(b)},_f(e.upper.a.tx*e.upper.b.tx+e.upper.a.ty*e.upper.b.ty)>=p){e.trim=`bend`;continue}let S=ff(df(e.upper)),C=e.upper,w=1.5*Math.max(C.a.w,C.b.w,e.lower.a.w,e.lower.b.w),T=yf([n,S],w,a,o);e.trim=`applied`,v.push({c:e,top:e.over,lowerPoly:n,upperPoly:S,box:T,inWin:(e,t)=>(e-C.a.x)*C.a.tx+(t-C.a.y)*C.a.ty>=0&&(e-C.b.x)*C.b.tx+(t-C.b.y)*C.b.ty<=0,overlapped:!1})}if(v.length>1){let e=new Int32Array(s).fill(-1);v.forEach((t,n)=>{for(let r=t.box.y0;r<=t.box.y1;r+=1)for(let i=t.box.x0;i<=t.box.x1;i+=1){let o=r*a+i;c[o]&&t.inWin(i,r)&&(e[o]>=0&&e[o]!==n?(t.overlapped=!0,v[e[o]].overlapped=!0):e[o]=n)}})}let y=[];return d&&h.forEach((e,t)=>{if(e.fallback!==null||!e.lower)return;let n=df(e.lower),r=ff(n);y.push({ci:t,c:e,edges:n,poly:r,box:yf([r],1,a,o)})}),{W:a,H:o,crosses:h,rep:g,plans:v,bands:y,sideOf:_}}function xf(e,t){let n=t[e.under[0][0]]??t[e.under[1][0]]??[1,0],r=t[e.under[1][0]]??n,i=Math.atan2(n[1],n[0]);return{angA:i,delta:gf(Math.atan2(r[1],r[0])-i)}}function Sf(e,t,n,r,i,a,o,s){return{gl:e,x:t,y:n,w:r,h:i,format:a,type:o,out:s}}var Cf=e=>typeof e==`object`&&!!e&&`gl`in e&&`out`in e;function wf(e){return{gl:e,error:!0}}var Tf=e=>typeof e==`object`&&!!e&&`gl`in e&&`error`in e,Ef=class extends Error{constructor(){super(`場の計算を取り消した`),this.name=`CancelledError`}};function Df(e){return e instanceof Ef||e instanceof Error&&e.name===`CancelledError`}function Of(e){if(e?.aborted)throw new Ef}function kf(e){let t=e.next();for(;!t.done;){let n=t.value;if(Tf(n))t=e.next(n.gl.getError());else{if(!Cf(n))throw Error(`場の計算の読みの求めでない`);try{n.gl.readPixels(n.x,n.y,n.w,n.h,n.format,n.type,n.out)}catch(n){t=e.throw(n);continue}t=e.next()}}return t.value}function Af(){let e=globalThis.MessageChannel;return typeof e==`function`?new Promise(t=>{let n=new e;n.port1.onmessage=()=>{n.port1.close(),t()},n.port2.postMessage(0)}):new Promise(e=>setTimeout(e,0))}var jf=new WeakMap;function Mf(e,t){let n=jf.get(e);if(n&&n.bytes>=t)return n.buffer;n&&e.deleteBuffer(n.buffer);let r=e.createBuffer();if(!r)throw Error(`読み戻しの buffer が作れない`);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r),e.bufferData(e.PIXEL_PACK_BUFFER,t,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),jf.set(e,{buffer:r,bytes:t}),r}var Nf=16;function Pf(e){let t=e.getParameter(e.ACTIVE_TEXTURE),n=[];for(let t=0;t<Nf;t+=1)e.activeTexture(e.TEXTURE0+t),n.push(e.getParameter(e.TEXTURE_BINDING_2D));return e.activeTexture(t),{fb:e.getParameter(e.FRAMEBUFFER_BINDING),vao:e.getParameter(e.VERTEX_ARRAY_BINDING),program:e.getParameter(e.CURRENT_PROGRAM),viewport:e.getParameter(e.VIEWPORT),active:t,units:n}}function Ff(e,t){e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.bindVertexArray(t.vao),e.useProgram(t.program),e.viewport(t.viewport[0],t.viewport[1],t.viewport[2],t.viewport[3]);for(let n=0;n<Nf;n+=1)e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,t.units[n]);e.activeTexture(t.active)}async function If(e,t){for(;;)if(await Af(),e.isContextLost()||e.getSyncParameter(t,e.SYNC_STATUS)===e.SIGNALED)return}async function Lf(e){let{gl:t,out:n}=e;if(t.isContextLost())return;let r=Mf(t,n.byteLength);t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.readPixels(e.x,e.y,e.w,e.h,e.format,e.type,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null);let i=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!i)throw Error(`読み戻しの fence が作れない`);t.flush();let a=Pf(t);try{await If(t,i)}finally{t.isContextLost()||(t.deleteSync(i),Ff(t,a))}t.isContextLost()||(t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,n,0,n.length),t.bindBuffer(t.PIXEL_PACK_BUFFER,null))}function Rf(e){throw e.return(void 0),new Ef}async function zf(e,t){t?.aborted&&Rf(e);let n=e.next();for(;!n.done;){let r=n.value;if(Tf(r))n=e.next(r.gl.NO_ERROR);else{if(!Cf(r))throw Error(`場の計算の読みの求めでない`);try{await Lf(r)}catch(t){n=e.throw(t);continue}t?.aborted&&Rf(e),n=e.next()}}return n.value}async function Bf(e){let t=e.length,n=Array(t),r=new Map,i=(e,t,n)=>{let i=r.get(t);if(i&&i.gl===e&&i.bytes>=n)return i.buffer;i&&!i.gl.isContextLost()&&i.gl.deleteBuffer(i.buffer),r.delete(t);let a=e.createBuffer();if(!a)throw Error(`読み戻しの buffer が作れない`);let o=Math.max(4,n);return e.bindBuffer(e.PIXEL_PACK_BUFFER,a),e.bufferData(e.PIXEL_PACK_BUFFER,o,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),r.set(t,{gl:e,buffer:a,bytes:o}),a},a=t=>{try{e[t].job.return(void 0)}catch{}n[t]={ok:!1,error:new Ef}},o=(t,r)=>{let a=e[t].job;try{let e=r();for(;;){if(e.done)return n[t]={ok:!0,value:e.value},null;let r=e.value;if(Tf(r)){e=a.next(r.gl.NO_ERROR);continue}if(!Cf(r))throw Error(`場の計算の読みの求めでない`);let{gl:o}=r;if(o.isContextLost())return{i:t,req:r,buffer:null,saved:null};let s;try{s=i(o,t,r.out.byteLength),o.bindBuffer(o.PIXEL_PACK_BUFFER,s),o.readPixels(r.x,r.y,r.w,r.h,r.format,r.type,0),o.bindBuffer(o.PIXEL_PACK_BUFFER,null)}catch(t){e=a.throw(t);continue}return{i:t,req:r,buffer:s,saved:Pf(o)}}}catch(e){return n[t]={ok:!1,error:e},null}},s=async()=>{let n=[];for(let r=0;r<t;r+=1){if(r>0&&await Af(),e[r].signal?.aborted){a(r);continue}let t=o(r,()=>e[r].job.next());t&&n.push(t)}for(;n.length>0;){for(let e of new Set(n.map(e=>e.req.gl))){if(e.isContextLost())continue;let t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(t){e.flush();try{await If(e,t)}finally{e.isContextLost()||e.deleteSync(t)}}else{let t=Error(`読み戻しの fence が作れない`);for(let r of n)r.req.gl===e&&(r.error=t)}}let t=[];for(let[r,i]of n.entries()){r>0&&await Af();let{gl:n,out:s}=i.req,c=e[i.i].job,l;if(i.error!==void 0){let e=i.error;l=()=>c.throw(e)}else{if(!n.isContextLost()&&i.buffer&&(n.bindBuffer(n.PIXEL_PACK_BUFFER,i.buffer),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,s,0,s.length),n.bindBuffer(n.PIXEL_PACK_BUFFER,null)),e[i.i].signal?.aborted){a(i.i);continue}l=()=>c.next()}i.saved&&!n.isContextLost()&&Ff(n,i.saved);let u=o(i.i,l);u&&t.push(u)}n=t}};try{await s()}finally{for(let{gl:e,buffer:t}of r.values())e.isContextLost()||e.deleteBuffer(t)}return n.map(e=>e??{ok:!1,error:Error(`場の計算が終わらなかった`)})}var Vf=Promise.resolve();function Hf(e,t){let n=()=>t?.aborted?Promise.reject(new Ef):e(),r=Vf.then(n,n);return Vf=r.catch(()=>void 0),r}var Uf=new WeakMap;function Wf(e,t){e&&Uf.set(e,t)}var Gf=new WeakMap;function Kf(e,t,n=``){let r=Uf.get(t);if(r===void 0)return e.checkFramebufferStatus(e.FRAMEBUFFER);let i=`${r}|${n}`,a=Gf.get(e);if(a?.has(i))return e.FRAMEBUFFER_COMPLETE;let o=e.checkFramebufferStatus(e.FRAMEBUFFER);return o===e.FRAMEBUFFER_COMPLETE&&(a||Gf.set(e,a=new Set),a.add(i)),o}var qf=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,Jf=`
const ivec2 NB[8] = ivec2[8](ivec2(-1, -1), ivec2(0, -1), ivec2(1, -1), ivec2(-1, 0), ivec2(1, 0), ivec2(-1, 1), ivec2(0, 1), ivec2(1, 1));
bool inImg(ivec2 q) { return q.x >= 0 && q.y >= 0 && q.x < uSize.x && q.y < uSize.y; }
ivec2 pxAt(int i) { return ivec2(i % uSize.x, i / uSize.x); }
`,Yf=`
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
`,Xf=`${qf}
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
${Yf}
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
}`,Zf=`${qf}
uniform isampler2D uProp;
out int o;
void main() { o = texelFetch(uProp, ivec2(gl_FragCoord.xy), 0).y; }`,Qf=`
uniform isampler2D uPlan;
uniform int uWave;
`,$f=`${qf}
uniform isampler2D uS;
uniform isampler2D uTp;
${Qf}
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
}`,ep=`${qf}
uniform isampler2D uT;
uniform ivec2 uSize;
${Jf}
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
}`,tp=`${qf}
uniform isampler2D uT;
out int o;
void main() {
  ivec4 v = texelFetch(uT, ivec2(gl_FragCoord.xy), 0);
  o = v.z != 0 ? v.y : v.x;
}`,np=`${qf}
uniform isampler2D uS;
uniform isampler2D uFlag;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  o = s >= 0 && texelFetch(uFlag, ivec2(s, 0), 0).r != 0 ? c.y * uSize.x + c.x : -1;
}`,rp=`${qf}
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
}`,ip=`float depthOf(int v) { return float(v) * (1.0 / 16777216.0); }`,ap=`${qf}
uniform isampler2D uC;
${ip}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  o = v;
  gl_FragDepth = v >= 0 ? depthOf(v) : 1.0;
}`,op=`${qf}
uniform isampler2D uS;
uniform isampler2D uC;
uniform ivec2 uSize;
uniform ivec4 uRoi;
${Jf}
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
}`,sp=`${qf}
${ip}
flat in int vVal;
out int o;
void main() {
  o = vVal;
  gl_FragDepth = depthOf(vVal);
}`,cp=`${qf}
uniform isampler2D uC;
uniform ivec2 uSize;
${Jf}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  for (int i = 0; i < 1024 && v >= 0; i++) {
    int w = texelFetch(uC, pxAt(v), 0).r;
    if (w == v) break;
    v = w;
  }
  o = v;
}`,lp=`${qf}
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
}`,up=`${qf}
out int o;
void main() { o = 1; }`,dp=`${qf}
uniform isampler2D uS;
uniform isampler2D uC;
uniform isampler2D uReach;
uniform isampler2D uTp;
uniform ivec2 uSize;
${Qf}
${Jf}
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
}`,fp=`${qf}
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
}`,pp=`${qf}
uniform isampler2D uS;
uniform isampler2D uTp;
uniform isampler2D uProp;
${Qf}
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int tp = texelFetch(uTp, c, 0).r;
  if (tp >= 0 && texelFetch(uPlan, ivec2(1, tp >> 5), 0).y != 0) s = texelFetch(uProp, c, 0).y;
  o = s;
}`,mp=`${qf}
uniform isampler2D uS;
uniform isampler2D uRep;
out int o;
void main() {
  int s = texelFetch(uS, ivec2(gl_FragCoord.xy), 0).r;
  o = s >= 0 ? texelFetch(uRep, ivec2(s, 0), 0).r : -1;
}`,hp=`
uniform isampler2D uBand;
uniform int uNBand;
`,gp=`${qf}
uniform isampler2D uL;
uniform isampler2D uH;
uniform int uWave;
${Yf}
${hp}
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
}`,_p=`${qf}
uniform isampler2D uT;
uniform isampler2D uL;
uniform ivec2 uSize;
${hp}
${Jf}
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
}`,vp=`${qf}
uniform isampler2D uT;
uniform isampler2D uH;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec4 v = texelFetch(uT, c, 0);
  o = v.y != 0 ? v.x : texelFetch(uH, c, 0).r;
}`,yp=`${qf}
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
}`,bp=`${qf}
uniform isampler2D uH;
uniform highp sampler2D uU;
${hp}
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
}`,xp=`${qf}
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
}`,Sp=[[`pred`,null,Xf],[`init`,null,Zf],[`trimA`,null,$f],[`move`,null,ep],[`moved`,null,tp],[`ccInit`,null,np],[`bbox`,null,rp],[`ccCopy`,null,ap],[`ccHook`,op,sp],[`ccJump`,null,cp],[`reach`,lp,up],[`island`,null,dp],[`count`,null,fp],[`restore`,null,pp],[`relabel`,null,mp],[`claim`,null,gp],[`ok`,null,_p],[`take`,null,vp],[`u`,null,yp],[`urange`,null,bp],[`final`,null,xp]];function Cp(e){let t=Sp,n={};for(let[r,i,a]of t){let t=e(i,a);if(!t)return null;n[r]=t}return n}function wp(e,t){let n=[];return e.forEach((r,i)=>{let a=0;for(let o=0;o<i;o+=1)t(e[o],r)&&(a=Math.max(a,n[o]+1));n.push(a)}),n}var Tp=e=>[e.c.over,e.c.under[0][0],e.c.under[1][0]];function*Ep(e,t){let{gl:n,passes:r,W:i,H:a,K:o,maxTex:s}=e;if(i*a>1<<24)return`隠れた層の段には mask が大きすぎる(${i}×${a})`;let{texture:c,bind:l}=e,u=n.createRenderbuffer();if(!u)return`renderbuffer が作れない`;e.onRelease(()=>n.deleteRenderbuffer(u)),n.bindRenderbuffer(n.RENDERBUFFER,u),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT32F,i,a),n.bindRenderbuffer(n.RENDERBUFFER,null);let d=new Map,f=()=>n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),p=(t,r,o)=>{if(r!==i||o!==a)return f(),e.target(t,r,o);let s=d.get(t);if(s)n.bindFramebuffer(n.FRAMEBUFFER,s);else{let r=n.createFramebuffer();if(!r)return`framebuffer が作れない`;s=r,e.onRelease(()=>n.deleteFramebuffer(r)),d.set(t,s),n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,u);let i=Kf(n,t,`depth32f`);if(i!==n.FRAMEBUFFER_COMPLETE)return`framebuffer が COMPLETE でない(0x${i.toString(16)})`}return n.viewport(0,0,i,a),null},m=function*(t,n){return f(),yield*e.changed(t,n)},h=()=>n.drawArrays(n.TRIANGLES,0,3),g=()=>c(n.R32I,i,a,n.RED_INTEGER,n.INT,null),_=()=>c(n.RGBA32I,i,a,n.RGBA_INTEGER,n.INT,null),v=(e,t,r)=>c(n.RGBA32I,e,t,n.RGBA_INTEGER,n.INT,r),y=e=>n.uniform2i(e.loc(`uSize`),i,a),b=t.plans;for(let e of b)e.overlapped&&(e.c.trim=`split`);let x=b.map((e,t)=>({pl:e,pi:t})).filter(({pl:e})=>!e.overlapped),S=t.bands,C=x.length?x[0].pl.lowerPoly.length:S.length?S[0].poly.length:1,w=2*x.length+S.length,T=Math.max(1,w*C),E=Math.min(1024,s),D=Math.ceil(T/E),O=Math.max(1,b.length),k=Math.max(1,S.length);if(D>s||O>s||k>s)return`隠れた層の段の帯が多すぎる`;let A=new Float32Array(4*E*D),j=0,M=e=>{if(e.length!==C)throw Error(`帯の多角形の頂点の数が揃わない`);let t=j;for(let[t,n]of e)A[4*j]=t,A[4*j+1]=n,j+=1;return t},N=Math.max(1,x.length),P=new Int32Array(12*N),F=new Float32Array(8*N);x.forEach(({pl:t,pi:n},r)=>{let i=M(t.upperPoly),a=M(t.lowerPoly),o=t.c.upper;P.set([t.box.x0,t.box.y0,t.box.x1,t.box.y1],12*r),P.set([i,a,e.starts[t.top],e.counts[t.top]],12*r+4),P.set([n,0,0,0],12*r+8),F.set([o.a.x,o.a.y,o.a.tx,o.a.ty],8*r),F.set([o.b.x,o.b.y,o.b.tx,o.b.ty],8*r+4)});let I=S.map(e=>M(e.poly)),L=c(n.RGBA32F,E,D,n.RGBA,n.FLOAT,A),R=g(),z=p(R,i,a);if(z)return z;{let t=r.pred,i=v(3,N,P),a=c(n.RGBA32F,2,N,n.RGBA,n.FLOAT,F);n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uPoly`,L),l(t,2,`uMask`,e.maskTex),l(t,3,`uTan`,e.tanTex),l(t,4,`uPlanI`,i),l(t,5,`uPlanF`,a),n.uniform1i(t.loc(`uPW`),e.PW),n.uniform1i(t.loc(`uPolyW`),E),n.uniform1i(t.loc(`uPolyN`),C),n.uniform1i(t.loc(`uNPlan`),x.length),h()}let ee=[g(),g(),g()],B=ee[0],V=(...e)=>ee.find(t=>!e.includes(t));if(z=p(B,i,a),z)return z;n.useProgram(r.init.program),l(r.init,0,`uProp`,e.propTex),h();let H=[_(),_()],te=[g(),g(),g(),g()],U={x0:0,y0:0,x1:i-1,y1:a-1},ne=e=>{let t={x0:i-1,y0:a-1,x1:0,y1:0};for(let n of e)t.x0=Math.min(t.x0,n.x0),t.y0=Math.min(t.y0,n.y0),t.x1=Math.max(t.x1,n.x1),t.y1=Math.max(t.y1,n.y1);return t.x0<=t.x1&&t.y0<=t.y1?t:U},re=function*(e,t,r,o,s){let c=e[0],l=e[1];for(let n of e){let e=t(n);if(e)return e}let u=Math.max(1,o);for(;;){for(let e=0;e<u;e+=1){let e=p(l,i,a);if(e)return e;n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),r(c);let t=c;c=l,l=t}let e=yield*m(c,l);if(typeof e==`string`)return e;if(e===0)return c;u*=2}},ie=new Int32Array(Math.max(1,o)),ae=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,ie),oe=function*(e,t,s){ie.fill(0);for(let e of t)ie[e]=1;n.bindTexture(n.TEXTURE_2D,ae),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,ie);let c=te[0],u=null,d=null;for(let t of te){if(d=p(t,i,a),d)return d;n.useProgram(r.ccInit.program),l(r.ccInit,0,`uS`,e),l(r.ccInit,1,`uFlag`,ae),y(r.ccInit),h()}let f=()=>n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),g=(e,t)=>p(t,i,a)||(f(),n.useProgram(r.ccJump.program),l(r.ccJump,0,`uC`,e),y(r.ccJump),h(),null);for(;;){for(let t=0;t<6;t+=1){let[t,o]=te.filter(e=>e!==c&&e!==u);if(d=p(t,i,a),!d){f(),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.ALWAYS),n.useProgram(r.ccCopy.program),l(r.ccCopy,0,`uC`,c),h(),n.depthFunc(n.LESS);let t=r.ccHook;n.useProgram(t.program),l(t,0,`uS`,e),l(t,1,`uC`,c),y(t),n.uniform4i(t.loc(`uRoi`),s.x0,s.y0,s.x1,s.y1),n.drawArrays(n.POINTS,0,(s.x1-s.x0+1)*(s.y1-s.y0+1)),n.disable(n.DEPTH_TEST)}if(d||(d=g(t,o),d))return d;u=c,c=o}let t=yield*m(u,c);if(typeof t==`string`)return t;if(t===0)return c}},W=function*(t,i,a){let o=a.length,s=c(n.R32I,o,1,n.RED_INTEGER,n.INT,Int32Array.from(a)),u=c(n.RGBA32F,e.nTiles,o,n.RGBA,n.FLOAT,null),d=c(n.RGBA32F,1,o,n.RGBA,n.FLOAT,null),f=p(u,e.nTiles,o);if(f||(n.useProgram(r.count.program),l(r.count,0,`uS`,t),l(r.count,1,`uC`,i),l(r.count,2,`uRows`,s),y(r.count),n.uniform1i(r.count.loc(`uTile`),e.tile),n.uniform1i(r.count.loc(`uTilesX`),e.tilesX),h(),f=p(d,1,o),f))return f;n.useProgram(e.sumAll.program),l(e.sumAll,0,`uSrc`,u),n.uniform1i(e.sumAll.loc(`uTiles`),e.nTiles),h();let m=new Float32Array(4*o);return yield Sf(n,0,0,1,o,n.RGBA,n.FLOAT,m),n.isContextLost()?e.lostReason:Float32Array.from({length:o},(e,t)=>m[4*t])};if(x.length){let s=new Int32Array(8*O),u=wp(x,(e,t)=>Tp(e.pl).some(e=>Tp(t.pl).includes(e)));for(let e=0;e<b.length;e+=1)s.set([0,0,0,0,-1,0,0,0],8*e);x.forEach(({pl:e,pi:n},r)=>{let i=e.c,a=t.sideOf(e.top,i.lower.a.x,i.lower.a.y);s.set([e.top,i.under[0][0],i.under[1][0],a,u[r],0,0,0],8*n)});let d=v(2,O,s),f=()=>{n.bindTexture(n.TEXTURE_2D,d),n.texSubImage2D(n.TEXTURE_2D,0,0,0,2,O,n.RGBA_INTEGER,n.INT,s)},m=()=>{f();let t=V(B),o=p(t,i,a);if(o)return o;let s=r.restore;return n.useProgram(s.program),l(s,0,`uS`,B),l(s,1,`uTp`,R),l(s,2,`uProp`,e.propTex),l(s,3,`uPlan`,d),h(),B=t,null},_=[...new Set(x.flatMap(({pl:e})=>Tp(e)))].filter(e=>e>=0&&e<o),S=new Map;{let t=_.length,i=c(n.R32I,t,1,n.RED_INTEGER,n.INT,Int32Array.from(_)),a=p(c(n.RGBA32I,1,t,n.RGBA_INTEGER,n.INT,null),1,t);if(a)return a;let o=r.bbox;n.useProgram(o.program),l(o,0,`uTiles`,e.tileTex),l(o,1,`uRows`,i),y(o),n.uniform1i(o.loc(`uTile`),e.tile),n.uniform1i(o.loc(`uTilesX`),e.tilesX),n.uniform1i(o.loc(`uNTiles`),e.nTiles),h();let s=new Int32Array(4*t);if(yield Sf(n,0,0,1,t,n.RGBA_INTEGER,n.INT,s),n.isContextLost())return e.lostReason;_.forEach((e,t)=>{let n=x.filter(({pl:t})=>Tp(t).includes(e)).map(({pl:e})=>e.box);s[4*t+2]>=0&&n.push({x0:s[4*t],y0:s[4*t+1],x1:s[4*t+2],y1:s[4*t+3]}),S.set(e,ne(n))})}let C=e=>ne(e.map(e=>S.get(e))),w=new Map;{let e=yield*oe(B,_,C(_));if(typeof e==`string`)return e;let t=yield*W(B,e,_);if(typeof t==`string`)return t;_.forEach((e,n)=>w.set(e,t[n]))}let T=new Int32Array(Math.max(1,o)),E=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),D=g(),k=Math.max(...u)+1;for(let t=0;t<k;t+=1){let c=x.filter((e,n)=>u[n]===t),f=e=>{l(e,7,`uPlan`,d),n.uniform1i(e.loc(`uWave`),t)},g=1;for(let{pl:e}of c)g=Math.max(g,e.box.x1-e.box.x0+e.box.y1-e.box.y0+2);let _=B,v=yield*re(H,e=>{let t=p(e,i,a);if(t)return t;let o=r.trimA;return n.useProgram(o.program),l(o,0,`uS`,_),l(o,1,`uTp`,R),f(o),h(),null},e=>{n.useProgram(r.move.program),l(r.move,0,`uT`,e),y(r.move),h()},Math.min(g,24),ne(c.map(({pl:e})=>e.box)));if(typeof v==`string`)return v;let b=V(B);if(z=p(b,i,a),z)return z;n.useProgram(r.moved.program),l(r.moved,0,`uT`,v),h();let S=[...new Set(c.map(({pl:e})=>e.top))].filter(e=>e>=0&&e<o),O=yield*oe(b,S,C(S));if(typeof O==`string`)return O;T.fill(0);for(let{pl:e}of c)e.top>=0&&e.top<o&&(T[e.top]=1);if(n.bindTexture(n.TEXTURE_2D,E),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),z=p(D,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([0,0,0,0]));{let t=r.reach;n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uS`,b),l(t,2,`uC`,O),l(t,3,`uRole`,E),n.uniform1i(t.loc(`uPW`),e.PW),y(t),n.drawArrays(n.POINTS,0,e.P)}let k=V(B,b);if(z=p(k,i,a),z)return z;{let e=r.island;n.useProgram(e.program),l(e,0,`uS`,b),l(e,1,`uC`,O),l(e,2,`uReach`,D),l(e,3,`uTp`,R),y(e),f(e),h()}let A=[...new Set(c.flatMap(({pl:e})=>Tp(e)))].filter(e=>e>=0&&e<o),j=yield*oe(k,A,C(A));if(typeof j==`string`)return j;let M=yield*W(k,j,A);if(typeof M==`string`)return M;let N=new Map(A.map((e,t)=>[e,M[t]]));B=k;let P=!1;for(let{pl:e,pi:t}of c){let n=Tp(e).filter(e=>e>=0&&e<o);if(n.some(e=>N.get(e)>w.get(e)))e.c.trim=`split`,s[8*t+5]=1,P=!0;else for(let e of n)w.set(e,N.get(e))}if(P){let e=m();if(e)return e}}let A=new Set(b.filter(e=>e.c.trim===`split`).map(e=>e.c.over)),j=!1;for(let{pl:e,pi:t}of x)e.c.trim===`applied`&&A.has(e.c.over)&&(e.c.trim=`split`,s[8*t+5]=1,j=!0);if(j){let e=m();if(e)return e}}let se=g();{let e=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,o?Int32Array.from(t.rep):new Int32Array(1));if(z=p(se,i,a),z)return z;n.useProgram(r.relabel.program),l(r.relabel,0,`uS`,B),l(r.relabel,1,`uRep`,e),h()}let G=[g(),g()],K=G[0];if(z=p(K,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([-1,-1,-1,-1]));let ce=c(n.RGBA32F,i,a,n.RGBA,n.FLOAT,null),le=c(n.RGBA32F,1,k,n.RGBA,n.FLOAT,null);if(S.length){let e=wp(S,(e,t)=>e.c.repOver===t.c.repOver&&e.box.x0<=t.box.x1&&t.box.x0<=e.box.x1&&e.box.y0<=t.box.y1&&t.box.y0<=e.box.y1),t=new Int32Array(8*k);S.forEach((n,r)=>{t.set([n.box.x0,n.box.y0,n.box.x1,n.box.y1],8*r),t.set([I[r],n.c.repOver,n.c.repUnder,e[r]],8*r+4)});let o=v(2,k,t),u=Math.max(...e)+1;for(let t=0;t<u;t+=1){let s=1;S.forEach((n,r)=>{e[r]===t&&(s=Math.max(s,n.box.x1-n.box.x0+n.box.y1-n.box.y0+2))});let c=K,u=yield*re(H,e=>{let s=p(e,i,a);if(s)return s;let u=r.claim;return n.useProgram(u.program),l(u,0,`uL`,se),l(u,1,`uH`,c),l(u,2,`uPoly`,L),l(u,3,`uBand`,o),n.uniform1i(u.loc(`uPolyW`),E),n.uniform1i(u.loc(`uPolyN`),C),n.uniform1i(u.loc(`uNBand`),S.length),n.uniform1i(u.loc(`uWave`),t),h(),null},e=>{let t=r.ok;n.useProgram(t.program),l(t,0,`uT`,e),l(t,1,`uL`,se),l(t,2,`uBand`,o),y(t),h()},Math.min(s,24),ne(S.filter((n,r)=>e[r]===t).map(e=>e.box)));if(typeof u==`string`)return u;let d=K===G[0]?G[1]:G[0];if(z=p(d,i,a),z)return z;n.useProgram(r.take.program),l(r.take,0,`uT`,u),l(r.take,1,`uH`,K),h(),K=d}let d=S[0].edges.left.length,f=Math.min(1024,s),m=Math.ceil(Math.max(1,S.length*d)/f);if(m>s)return`隠れた層の段の帯が多すぎる`;let g=new Float32Array(4*f*m);S.forEach((e,t)=>{if(e.edges.left.length!==d)throw Error(`帯の中心線の点の数が揃わない`);for(let n=0;n<d;n+=1){let r=t*d+n;g[4*r]=(e.edges.left[n][0]+e.edges.right[n][0])/2,g[4*r+1]=(e.edges.left[n][1]+e.edges.right[n][1])/2}});let _=c(n.RGBA32F,f,m,n.RGBA,n.FLOAT,g);if(z=p(ce,i,a),z||(n.useProgram(r.u.program),l(r.u,0,`uH`,K),l(r.u,1,`uCl`,_),n.uniform1i(r.u.loc(`uClW`),f),n.uniform1i(r.u.loc(`uClN`),d),h(),z=p(le,1,S.length),z))return z;n.useProgram(r.urange.program),l(r.urange,0,`uH`,K),l(r.urange,1,`uU`,ce),l(r.urange,2,`uBand`,o),h()}let q=H[0];if(z=p(q,i,a),z)return z;{let t=r.final;n.useProgram(t.program),l(t,0,`uS`,B),l(t,1,`uL`,se),l(t,2,`uH`,K),l(t,3,`uProp`,e.propTex),l(t,4,`uU`,ce),l(t,5,`uRange`,le),h()}return f(),{tex:q,bands:S}}var Dp=4096;function Op(e,t,n,r){let i=Math.max(n-e,r-t)+1,a=16;for(;a>1&&i*a>16384;)a/=2;return a}function kp(e){return e.map(e=>Int32Array.from(e.r,e=>Math.round(e*e)))}var Ap=(e,t)=>{let n=e.x.length;return Math.hypot(e.x[0]-t.x,e.y[0]-t.y)<=Math.hypot(e.x[n-1]-t.x,e.y[n-1]-t.y)?0:1};function jp(e,t){let{mask:n,strokes:r,junctions:i,points:a}=e,o=n.width,s=n.height,c=Number.isFinite(t.strokeTBack)&&t.strokeTBack>0?t.strokeTBack:t.strokeTBack===1/0?1/0:0,l=t.strokeCornerMinSep,u=t.strokeOverlapBend,d=[],f=[],p={verts:new Int32Array,ends:[],k0:-1,k1:-1,jx:0,jy:0,nx:0,ny:0};return i.forEach((e,t)=>{if(e.kind!==`T`)return;let n={junction:t,kind:e.over.length>0?`T`:`corner`,fallback:null},i=d.length;if(d.push(n),n.kind===`T`){if(e.over.length>1){n.fallback=`over-many`;return}let t=e.over[0],l=r[t],d=a[t],m=[...new Set(e.ending)].filter(e=>e!==t&&e>=0&&e<r.length);if(!l||!d||m.length===0){n.fallback=`section`;return}let h=l.x.length,g=tf(l),_=0,v=1/0;for(let t=0;t<h;t+=1){let n=(l.x[t]-e.x)**2+(l.y[t]-e.y)**2;n<v&&(v=n,_=t)}let y=e=>e>=d.lo&&e<d.hi;if(!y(_)){n.fallback=`section`;return}let b=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`swallow`;return}let s=Ap(i,e)===0?o.lo:o.hi-1;b.push({x:i.x[s],y:i.y[s],tx:o.tx[s],ty:o.ty[s],w:i.r[s]})}let x=e=>b.some(t=>Math.abs(-(l.x[e]-t.x)*t.ty+(l.y[e]-t.y)*t.tx)<t.w),S=e=>{let t=_;for(;x(t);){if(!y(t+e))return-1;t+=e}let n=g[t],r=c*l.r[t];for(;Math.abs(g[t]-n)<r;){if(!y(t+e))return-1;t+=e}return t},C=S(-1),w=S(1);if(C<0||w<0||C>=w){n.fallback=`section`;return}let T=e=>({x:l.x[e],y:l.y[e],tx:d.tx[e],ty:d.ty[e],w:l.r[e]}),E=T(C),D=T(w);if(_f(E.tx*D.tx+E.ty*D.ty)>=u){n.fallback=`bend`;return}let O=ff(df({a:E,b:D}));for(let e of m){let t=r[e],i=!1;for(let e=0;e<t.x.length&&!i;e+=1)!pf(O,t.x[e],t.y[e])&&mf(O,t.x[e],t.y[e])>=1&&(i=!0);if(!i){n.fallback=`swallow`;return}}let k=yf([O],1,o,s);if(k.x0>k.x1||k.y0>k.y1){n.fallback=`section`;return}let A=Op(k.x0,k.y0,k.x1,k.y1),j=new Int32Array(2*O.length);O.forEach(([e,t],n)=>{j[2*n]=Math.round((e-k.x0)*A),j[2*n+1]=Math.round((t-k.y0)*A)}),f.push({...p,ci:i,kind:`T`,...k,q:A,verts:j,ends:m});return}let m=e.ending;if(m.length!==2){n.fallback=`ending-many`;return}let[h,g]=m;if(h===g||!r[h]||!r[g]){n.fallback=`sep`;return}let _=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`sep`;return}let s=Ap(i,e),c=s===0?o.lo:o.hi-1,l=s===0?1:-1,u=l*o.tx[c],d=l*o.ty[c],f=Math.hypot(u,d);if(!(f>0)){n.fallback=`sep`;return}_.push([u/f,d/f])}if(!(_f(_[0][0]*_[1][0]+_[0][1]*_[1][1])/2>=l)){n.fallback=`sep`;return}let v=_[0][0]+_[1][0],y=_[0][1]+_[1][1],b=Math.hypot(v,y);b>1e-9||(v=-_[0][1],y=_[0][0],b=1);let x=-y/b,S=v/b,C=_[0][0]*x+_[0][1]*S>=0?1:-1,w=0;for(let e of m)for(let t of r[e].r)t>w&&(w=t);let T=2*w,E={x0:Math.max(0,Math.floor(e.x-T)),y0:Math.max(0,Math.floor(e.y-T)),x1:Math.min(o-1,Math.ceil(e.x+T)),y1:Math.min(s-1,Math.ceil(e.y+T))};if(E.x0>E.x1||E.y0>E.y1){n.fallback=`sep`;return}let D=Op(E.x0,E.y0,E.x1,E.y1);f.push({...p,ci:i,kind:`corner`,...E,q:D,k0:h,k1:g,jx:Math.round((e.x-E.x0)*D),jy:Math.round((e.y-E.y0)*D),nx:Math.round(x*C*Dp),ny:Math.round(S*C*Dp)})}),{cuts:d,raster:f}}function Mp(e,t,n){let r=[],i=[],a=new Map;for(let t of e.crosses){if(t.fallback!==null||!(t.repUnder>=0)||t.repOver===t.repUnder)continue;let e=`${t.repOver},${t.repUnder}`;a.has(e)||(a.set(e,r.length),r.push(t.repOver),i.push(t.repUnder))}let o=e.width*e.height,s=new Int32Array(o).fill(-1);if(r.length>0)for(let t=0;t<o;t+=1){let n=t<e.hidden.length?e.hidden[t]:-1;if(n<0)continue;let r=a.get(`${e.label[t]},${n}`);r!==void 0&&(s[t]=r)}return{strokeOf:Int32Array.from(n),over:Int32Array.from(r),under:Int32Array.from(i),width:e.width,height:e.height,scale:t,pair:s}}function Np(e){return Number.isFinite(e)&&e>=0?e:1}function Pp(e){let{center:t,start:n,count:r}=e,i=e.candidates,a=r>0?n[r]:0,o=2*e.radius,s=new Int32Array(a),c=new Int32Array(a).fill(-1),l=new Int32Array(a),u=new Int32Array(a),d=new Int32Array(a).fill(-1),f=[];for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1;for(let a=n[e];a<n[e+1];a+=1){if(s[a]=e,r<0)continue;let n=Math.floor(t[a*3]*i.scale),o=Math.floor(t[a*3+1]*i.scale);if(!(n>=0&&o>=0&&n<i.width&&o<i.height))continue;let p=i.pair[o*i.width+n];p>=0&&p<i.over.length&&i.under[p]===r&&i.over[p]!==r&&(c[a]=p,l[a]=n,u[a]=o,d[a]=i.over[p],f.push(a))}}let p=o*o,m=o>1?o:1,h=new Map;for(let e of f){let n=`${Math.floor(t[e*3]/m)},${Math.floor(t[e*3+1]/m)}`,r=h.get(n);r||h.set(n,r=[]),r.push(e)}let g=new Int32Array(a+1),_=[],v=Array.from({length:r},()=>[]),y=new Int32Array(r).fill(-1),b=new Set;for(let e=0;e<a;e+=1)d[e]>=0&&b.add(d[e]);let x=Number.isFinite(p)&&p>=0;for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1,a=n[e],o=n[e+1]-1;for(let n=a;n<=o;n+=1){if(g[n]=_.length,r<0||!x||!b.has(r)||n===a||n===o)continue;let i=t[n*3],c=t[n*3+1];if(!Number.isFinite(i)||!Number.isFinite(c))continue;let l=Math.floor(i/m),u=Math.floor(c/m);for(let n=u-1;n<=u+1;n+=1)for(let a=l-1;a<=l+1;a+=1){let o=h.get(`${a},${n}`);if(o)for(let n of o){if(d[n]!==r)continue;let a=s[n];if(a===e)continue;let o=i-t[n*3],l=c-t[n*3+1];o*o+l*l>p||(_.push(n),y[a]!==e&&(y[a]=e,v[e].push(a)))}}}}g[a]=_.length;let S=new Int32Array(r),C=Fp(r,v),w=0;for(let e=0;e<r;e+=1)C[e]&&(w+=1);let T=new Int32Array(r),E=Array.from({length:r},()=>[]);for(let e=0;e<r;e+=1)if(!C[e])for(let t of v[e])C[t]||(T[e]+=1,E[t].push(e));let D=[];for(let e=0;e<r;e+=1)!C[e]&&T[e]===0&&D.push(e);let O=0;for(let e=0;e<D.length;e+=1){let t=D[e];for(let e of E[t])S[t]+1>S[e]&&(S[e]=S[t]+1),--T[e],T[e]===0&&D.push(e);S[t]>O&&(O=S[t])}for(let e=0;e<r;e+=1)C[e]&&(S[e]=-1);let k=new Int32Array(a+1),A=[];for(let e=0;e<a;e+=1)if(k[e]=A.length,!C[s[e]])for(let t=g[e];t<g[e+1];t+=1){let e=_[t];C[s[e]]||A.push(e)}return k[a]=A.length,{P:a,q:Np(e.press),twoR:o,stitchOf:s,candPair:c,candPx:l,candPy:u,nbrStart:k,nbr:Int32Array.from(A),layer:S,undetermined:w,maxLayer:O}}function Fp(e,t){let n=new Int32Array(e).fill(-1),r=new Int32Array(e),i=new Uint8Array(e),a=new Uint8Array(e),o=[],s=0;for(let c=0;c<e;c+=1){if(n[c]>=0)continue;let e=[[c,0]];for(n[c]=r[c]=s++,o.push(c),i[c]=1;e.length>0;){let c=e[e.length-1],l=c[0];if(c[1]<t[l].length){let a=t[l][c[1]];c[1]+=1,n[a]<0?(n[a]=r[a]=s++,o.push(a),i[a]=1,e.push([a,0])):i[a]&&n[a]<r[l]&&(r[l]=n[a])}else{if(e.pop(),e.length>0){let t=e[e.length-1][0];r[l]<r[t]&&(r[t]=r[l])}if(r[l]===n[l]){let e=[],t;do t=o.pop(),i[t]=0,e.push(t);while(t!==l);if(e.length>1)for(let t of e)a[t]=1}}}}return a}function Ip(e,t){let n=Math.ceil(e*t)+1;return Number.isFinite(n)&&n>0?Math.min(n,4096):1}var Lp=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,Rp=`
uniform highp sampler2D uPts;
uniform highp sampler2D uInfo;
vec4 infoOf(int row) { return texelFetch(uInfo, ivec2(row, 0), 0); }
vec4 ptOf(int i, int row) { return texelFetch(uPts, ivec2(i, row), 0); }
`,zp=`${Lp}${Rp}${`
uniform highp sampler2D uSk;
uniform int uSkW;
uniform highp isampler2D uCell;
uniform ivec2 uGrid;
uniform ivec2 uCellO;
uniform float uMaxD;
uniform int uR;
uniform int uUseTan;
uniform float uTanCos;
bool nearest(vec2 p, vec2 t, out vec2 best) {
  float bd = uMaxD * uMaxD;
  bool found = false;
  best = vec2(0.0);
  int cx = int(floor(p.x / ${8 .toFixed(1)})) - uCellO.x;
  int cy = int(floor(p.y / ${8 .toFixed(1)})) - uCellO.y;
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
}`,Bp=`${Lp}${Rp}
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
}`,Vp=`${Lp}${Rp}
uniform highp sampler2D uG;
uniform ivec2 uSize;
uniform ivec2 uOrigin;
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
float gAt(int x0, int y0) {
  int x = x0 - uOrigin.x;
  int y = y0 - uOrigin.y;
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
}`,Hp=`${Lp}${Rp}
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
}`,Up=`
uniform int uTW;
uniform int uBase;
uniform int uTotal;
int linearIndex() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  return uBase + q.y * uTW + q.x;
}
vec4 linAt(highp sampler2D t, int w, int k) { return texelFetch(t, ivec2(k % w, k / w), 0); }
`,Wp=`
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
`,Gp=`${Lp}${Up}${Wp}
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
}`,Kp=`${Lp}${Up}${Wp}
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
}`,qp=[zp,Bp,Vp,Hp,`${Lp}${Up}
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
}`,Gp,Kp];function Jp(e,t){let n=qp.map(e=>t(e)),r=e.createFramebuffer();if(n.some(e=>e===null)||!r){for(let t of n)t&&e.deleteProgram(t.program);return r&&e.deleteFramebuffer(r),null}let[i,a,o,s,c,l,u]=n;return{near:i,sum:a,search:o,smooth:s,seg:c,cover:l,dup:u,framebuffer:r}}var Yp=64,Xp=1024,Zp=1024,Qp=1<<28,$p=-1e6,em=e=>Number.isFinite(e)?e:$p,tm=15,nm=1024,rm=2**-24,im=(e,t,n)=>{let r=Math.max(0,e-1),i=Math.max(0,t-1);return n?r>=2?(r-2)*(r-1)/2:0:r*i};function am(e,t,n){let r={quality:{queries:0,cpu:0},dup:{queries:0,cpu:0},intersect:{segPairs:0,cpu:0}},i=e.getParameter(e.MAX_TEXTURE_SIZE),a=[],o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=null,h=null,g=null,_=1,v=1,y=1,b=new Float32Array,x=(t,n,r,a,o,s,c)=>{if(n<=0||r<=0||n>i||r>i)throw Error(`当てはめの texture が MAX_TEXTURE_SIZE(${i})を越える(${n}×${r})`);let l=e.createTexture();if(!l)throw Error(`当てはめの texture が作れない`);return c.push(l),e.activeTexture(e.TEXTURE0+tm),e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,a,o,s),Wf(l,t),l},S=(t,n,r,i)=>x(e.RGBA32F,t,n,e.RGBA,e.FLOAT,r,i),C=()=>{if(e.isContextLost())throw Error(`当てはめの WebGL の context を失った`)},w=(n,r,i)=>{e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let a=Kf(e,n);if(a!==e.FRAMEBUFFER_COMPLETE)throw Error(`当てはめの framebuffer が COMPLETE でない(0x${a.toString(16)})`);e.viewport(0,0,r,i)},T=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},E=()=>{e.bindVertexArray(n),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.drawArrays(e.TRIANGLES,0,3)},D=function*(t,n){let r=new Float32Array(t*n*4);yield Sf(e,0,0,t,n,e.RGBA,e.FLOAT,r),C();let i=yield wf(e);if(i!==e.NO_ERROR)throw Error(`当てはめの WebGL の誤り(0x${i.toString(16)})`);return r},O=(e,t,n,r)=>{let i=1;for(let t of e)i=Math.max(i,t.length);let a=Math.max(1,e.length),o=new Float32Array(4*i*a);e.forEach((e,n)=>{let r=t?t[n]:null;for(let t=0;t<e.length;t+=1){let a=4*(n*i+t);o[a]=em(e[t][0]),o[a+1]=em(e[t][1]),r&&(o[a+2]=Number.isFinite(r[t][0])?r[t][0]:0,o[a+3]=Number.isFinite(r[t][1])?r[t][1]:0)}});let s=new Float32Array(4*a);return e.forEach((e,t)=>s.set(n(t),4*t)),{pts:S(i,a,o,r),inf:S(a,1,s,r),pw:i}},k=(t,n,r,i)=>{let a=Math.min(n,u+d);T(t,2,`uSk`,h),T(t,3,`uCell`,g),e.uniform1i(t.loc(`uSkW`),_),e.uniform2i(t.loc(`uGrid`),v,y),e.uniform2i(t.loc(`uCellO`),f,p),e.uniform1f(t.loc(`uMaxD`),a),e.uniform1i(t.loc(`uR`),Math.ceil(a/8)),e.uniform1i(t.loc(`uUseTan`),+!!r),e.uniform1f(t.loc(`uTanCos`),r?i:0)},A=(n,r,i,a,o,s,c,l)=>{let u=S(i,a,null,l);return w(u,i,a),e.useProgram(t.near.program),T(t.near,0,`uPts`,n),T(t.near,1,`uInfo`,r),k(t.near,o,s,c),E(),u},j=function*(t,n,r,i){let a=new Float32Array(4*n);if(n<=0)return a;let o=Math.min(Zp,Math.ceil(n/Xp)),s=S(Xp,o,null,r),c=Xp*o;for(let r=0;r<n;r+=c){w(s,Xp,o),e.useProgram(t.program),i(),e.uniform1i(t.loc(`uTW`),Xp),e.uniform1i(t.loc(`uTotal`),n),e.uniform1i(t.loc(`uBase`),r),E();let l=yield*D(Xp,o),u=Math.min(c,n-r);a.set(l.subarray(0,4*u),4*r)}return a},M=(e,t,n)=>{let r=Math.max(1,Math.min(nm,t)),i=Math.max(1,Math.ceil(t/r)),a=new Float32Array(4*r*i);return a.set(e.subarray(0,4*t)),S(r,i,a,n)},N=e=>Math.max(1,Math.min(nm,e)),P=(t,n,r,a,o,s,c)=>{let l=0,u=0;for(let e=0;e<r;e+=1)l=Math.max(l,n[4*e]),u=Math.max(u,n[4*e+1]);let d=Math.max(1,a),f=Math.min(i,2048);for(;Math.floor(l/d)+1>f||Math.floor(u/d)+1>f;)d*=2;let p=Math.floor(l/d)+1,m=Math.floor(u/d)+1,h=new Int32Array(r),g=new Int32Array(p*m);for(let e=0;e<r;e+=1){let t=Math.min(p-1,Math.max(0,Math.floor(n[4*e]/d))),r=Math.min(m-1,Math.max(0,Math.floor(n[4*e+1]/d)));h[e]=r*p+t,g[h[e]]+=1}let _=new Int32Array(2*p*m),v=0;for(let e=0;e<g.length;e+=1)_[2*e]=v,_[2*e+1]=g[e],v+=g[e];let y=new Int32Array(p*m),b=new Float32Array(4*Math.max(1,r));for(let e=0;e<r;e+=1){let t=h[e];b.set(n.subarray(4*e,4*e+4),4*(_[2*t]+y[t])),y[t]+=1}T(t,o,`uGP`,M(b,Math.max(1,r),c)),T(t,s,`uGC`,x(e.RG32I,p,m,e.RG_INTEGER,e.INT,_,c)),e.uniform1i(t.loc(`uGPW`),N(Math.max(1,r))),e.uniform2i(t.loc(`uGN`),p,m),e.uniform1f(t.loc(`uGCell`),d)},F=function*(t){let n=[];try{return yield*t(n)}finally{if(!e.isContextLost())for(let t of n)e.deleteTexture(t)}},I={*begin(t,n,r,i,w){C(),o=t,s=n,c=w?w.ox:0,l=w?w.oy:0,u=w?w.width:t,d=w?w.height:n,f=Math.floor(c/8),p=Math.floor(l/8),e.pixelStorei(e.UNPACK_ALIGNMENT,1),b=i.slice(),m=x(e.R32F,o,s,e.RED,e.FLOAT,r,a),v=Math.ceil(o/8)+1,y=Math.ceil(s/8)+1;let T=i.length>>2,E=e=>{let t=Math.floor(i[4*e]/8)-f,n=Math.floor(i[4*e+1]/8)-p;return t>=0&&n>=0&&t<v&&n<y?n*v+t:-1},D=new Int32Array(v*y),O=new Int32Array(T);for(let e=0;e<T;e+=1)O[e]=E(e),O[e]>=0&&(D[O[e]]+=1);let k=new Int32Array(2*v*y),A=0;for(let e=0;e<D.length;e+=1)k[2*e]=A,k[2*e+1]=D[e],A+=D[e];_=Math.max(1,Math.min(1024,A));let j=Math.max(1,Math.ceil(A/_)),M=new Float32Array(4*_*j),N=new Int32Array(v*y);for(let e=0;e<T;e+=1){let t=O[e];if(t<0)continue;let n=k[2*t]+N[t];N[t]+=1,M.set(i.subarray(4*e,4*e+4),4*n)}h=S(_,j,M,a),g=x(e.RG32I,v,y,e.RG_INTEGER,e.INT,k,a)},*icpSums(n,r,i,a,o){let s=new Float64Array(12*n.length);return!n.length||!(i>0)?s:yield*F(function*(c){let l=r!==null&&!Number.isNaN(a),{pts:u,inf:d,pw:f}=O(n,r,e=>[n[e].length,o[e][0],o[e][1],0],c),p=A(u,d,f,n.length,i,l,a,c),m=Math.ceil(f/Yp),h=3*m,g=S(h,n.length,null,c);w(g,h,n.length),e.useProgram(t.sum.program),T(t.sum,0,`uPts`,u),T(t.sum,1,`uInfo`,d),T(t.sum,2,`uNear`,p),e.uniform1i(t.sum.loc(`uChunk`),Yp),E();let _=yield*D(h,n.length);for(let e=0;e<n.length;e+=1)for(let t=0;t<m;t+=1)for(let n=0;n<3;n+=1){let r=4*(e*h+t*3+n);for(let t=0;t<4;t+=1)s[12*e+4*n+t]+=_[r+t]}return s})},*search(n,r,i,a,u,d){let f=Math.floor(2*i/a)+1,p=1+f*f,h=n.length*p,g=new Float64Array(h);if(!n.length)return g;if(!(h<=Qp))throw Error(`探索の候補が多すぎる(${n.length} 画 × ${p})`);return yield*F(function*(_){let{pts:v,inf:y}=O(n,r,e=>[n[e].length,0,0,0],_),b=Math.min(Zp,Math.ceil(h/Xp)),x=S(Xp,b,null,_),C=Xp*b;for(let n=0;n<h;n+=C){w(x,Xp,b),e.useProgram(t.search.program),T(t.search,0,`uPts`,v),T(t.search,1,`uInfo`,y),T(t.search,2,`uG`,m),e.uniform2i(t.search.loc(`uSize`),o,s),e.uniform2i(t.search.loc(`uOrigin`),c,l),e.uniform1i(t.search.loc(`uTW`),Xp),e.uniform1i(t.search.loc(`uTotal`),h),e.uniform1i(t.search.loc(`uNC`),p),e.uniform1i(t.search.loc(`uSide`),f),e.uniform1i(t.search.loc(`uRad`),i),e.uniform1i(t.search.loc(`uStep`),a),e.uniform1f(t.search.loc(`uH`),u),e.uniform1f(t.search.loc(`uRmed`),d),e.uniform1i(t.search.loc(`uBase`),n),E();let r=yield*D(Xp,b),_=Math.min(C,h-n);for(let e=0;e<_;e+=1)g[n+e]=r[4*e]}return g})},*snap(n,r,i,a,o){return!n.length||!(i>0)?{rows:n.map(e=>e.map(e=>[e[0],e[1]])),moved:0}:yield*F(function*(s){let c=!Number.isNaN(a),{pts:l,inf:u,pw:d}=O(n,r,e=>[n[e].length,0,0,o[e]],s),f=A(l,u,d,n.length,i,c,a,s),p=S(d,n.length,null,s);w(p,d,n.length),e.useProgram(t.smooth.program),T(t.smooth,0,`uPts`,l),T(t.smooth,1,`uInfo`,u),T(t.smooth,2,`uNear`,f),E();let m=yield*D(d,n.length),h=0;return{rows:n.map((e,t)=>e.map((e,n)=>{let r=4*(t*d+n);return m[r+2]>h&&(h=m[r+2]),[m[r],m[r+1]]})),moved:h}})},*quality(n,i,a,u,d){return C(),yield*F(function*(f){let p=[],m=6*a,h=n.length,g=null,_=1;if(h&&m>0){let e=O(n,null,e=>[n[e].length,0,0,0],f);_=e.pw,A(e.pts,e.inf,e.pw,h,m,!1,0,f),g=yield*D(e.pw,h)}n.forEach((e,t)=>{e.forEach((e,n)=>{let r=4*(t*_+n);p.push(g&&g[r+2]>.5?Math.hypot(g[r]-e[0],g[r+1]-e[1])/a:6)})});let v=[],y=[],x=[];n.forEach((e,t)=>{e.forEach((e,n)=>{Number.isFinite(e[0])&&Number.isFinite(e[1])&&(v.push(e[0]),y.push(e[1]),x.push(i[t][n]*Dl+1))})});let S=v.length,[C,w,E,k]=d,F=(e,t)=>e>=C&&e<=E+1&&t>=w&&t<=k+1,I=[],L=[],R=0;for(let e=w;e<=k;e+=1)for(let t=C;t<=E;t+=1){let n=t-c,r=e-l;n<0||r<0||n>=o||r>=s||!u[r*o+n]||(R+=1,I.push(t+.5),L.push(e+.5))}let z=I.length,ee=0;for(let e=0;e<b.length>>2;e+=1){let t=b[4*e],n=b[4*e+1];F(t,n)&&(ee+=1,I.push(t),L.push(n))}let B=I.length;r.quality.queries+=B;let V=0,H=0;if(S===0)H=ee;else if(B>0){let n=1/0,i=1/0,o=1;for(let e=0;e<S;e+=1)n=Math.min(n,v[e]),i=Math.min(i,y[e]),x[e]>o&&(o=x[e]);let s=1,c=new Float32Array(4*S);for(let e=0;e<S;e+=1)c[4*e]=v[e]-n,c[4*e+1]=y[e]-i,c[4*e+2]=Number.isFinite(x[e])?x[e]*x[e]:-1,s=Math.max(s,c[4*e],c[4*e+1]);let l=new Float32Array(4*B);for(let e=0;e<B;e+=1)l[4*e]=I[e]-n,l[4*e+1]=L[e]-i,l[4*e+2]=e<z?0:1,s=Math.max(s,Math.abs(l[4*e]),Math.abs(l[4*e+1]));let u=Math.max(o,a),d=8*(4*s*rm*(u+1)+4*rm*(u*u+1))+1e-9,p=yield*j(t.cover,B,f,()=>{P(t.cover,c,S,Math.max(8,o/2),1,2,f),T(t.cover,0,`uQ`,M(l,B,f)),e.uniform1i(t.cover.loc(`uQW`),N(B)),e.uniform1f(t.cover.loc(`uR0`),o+1),e.uniform1f(t.cover.loc(`uR1`),a+1),e.uniform1f(t.cover.loc(`uW1`),a*a),e.uniform1f(t.cover.loc(`uStop`),-d)}),m=(e,t,n)=>{for(let r=0;r<S;r+=1){let i=n?a:x[r];if((v[r]-e)**2+(y[r]-t)**2<=i*i)return!0}return!1};for(let e=0;e<B;e+=1){let t=p[4*e],n=e>=z,i;t<-d?i=!0:t>d?i=!1:(r.quality.cpu+=1,i=m(I[e],L[e],n)),n?i||(H+=1):i&&(V+=1)}}return Pl(p,V,R,H,ee)})},*intersect(n,a,o,s){let c=o.map(()=>[]);if(!o.length)return c;C();for(let[e,t]of o)r.intersect.segPairs+=im(n[e].length,n[t].length,e===t);let l=n.map((e,t)=>{let n=a[t];if(e.length>i||!n||n.length<e.length)return!1;for(let t=0;t<e.length;t+=1)if(!Number.isFinite(e[t][0])||!Number.isFinite(e[t][1])||!Number.isFinite(n[t]))return!1;return!0}),u=!(s<1/0),d=[];if(o.forEach(([e,t],i)=>{let o=e===t;o&&u||(!l[e]||!l[t]?(r.intersect.cpu+=im(n[e].length,n[t].length,o),c[i]=tu(n[e],a[e],n[t],a[t],o,s)):n[e].length>=2&&n[t].length>=2&&d.push(i))}),!d.length)return c;if(n.length>i)throw Error(`交わりの折れ線が多すぎる(${n.length})`);return yield*F(function*(i){let u=1/0,f=1/0,p=2,m=0;n.forEach((e,t)=>{if(l[t]){p=Math.max(p,e.length);for(let n=0;n<e.length;n+=1)u=Math.min(u,e[n][0]),f=Math.min(f,e[n][1]),m=Math.max(m,Math.abs(a[t][n]))}}),Number.isFinite(u)||(u=0),Number.isFinite(f)||(f=0);let h=n.length,g=new Float32Array(4*p*h),_=new Float32Array(4*h*2),v=1;n.forEach((e,t)=>{if(!l[t])return;let n=1/0,r=1/0,i=-1/0,o=-1/0;for(let s=0;s<e.length;s+=1){let c=4*(t*p+s);g[c]=e[s][0]-u,g[c+1]=e[s][1]-f,g[c+2]=a[t][s],n=Math.min(n,g[c]),r=Math.min(r,g[c+1]),i=Math.max(i,g[c]),o=Math.max(o,g[c+1])}v=Math.max(v,i,o),_.set([n,r,i,o],4*t),_[4*(h+t)]=e.length});let y=16*v*rm+1e-6;for(let e=0;e<h;e+=1)_[4*e]-=y,_[4*e+1]-=y,_[4*e+2]+=y,_[4*e+3]+=y;let b=d.length,C=N(b),w=Math.max(1,Math.ceil(b/C)),E=new Int32Array(4*C*w),D=[],O=0;if(d.forEach((e,t)=>{let[r,i]=o[e];E[4*t]=r,E[4*t+1]=i,E[4*t+2]=O,D.push(O),O+=n[r].length-1}),!(O<2**31))throw Error(`交わりの線分が多すぎる(${O})`);let k=s===-1/0?-1e30:s-((m+Math.abs(s))*2**-18+1e-6),A=yield*j(t.seg,O,i,()=>{T(t.seg,0,`uPl`,S(p,h,g,i)),T(t.seg,1,`uPI`,S(h,2,_,i)),T(t.seg,2,`uPr`,x(e.RGBA32I,C,w,e.RGBA_INTEGER,e.INT,E,i)),e.uniform1i(t.seg.loc(`uPrW`),C),e.uniform1i(t.seg.loc(`uPrN`),b),e.uniform1f(t.seg.loc(`uGapLo`),k),e.uniform1f(t.seg.loc(`uEps`),4*v*rm+1e-12),e.uniform1f(t.seg.loc(`uM`),y)});return d.forEach((e,t)=>{let[i,l]=o[e],u=i===l,d=n[i],f=n[l],p=[];for(let e=0;e+1<d.length;e+=1){let n=D[t]+e;if(!(A[4*n]>0))continue;let o=Math.max(u?e+2:0,A[4*n+1]),c=Math.min(f.length-2,A[4*n+2]);for(let t=o;t<=c;t+=1){r.intersect.cpu+=1;let n=nu(d,a[i],f,a[l],e,t,u,s);n&&p.push(n)}}c[e]=p}),c})},*dup(n,i,a,o){C();let s=[],c=[],l=[];n.forEach((e,t)=>{for(let n of e)Number.isFinite(n[0])&&Number.isFinite(n[1])&&(s.push(n[0]),c.push(n[1]),l.push(i[t]))});let u=s.length;return r.dup.queries+=u,u?yield*F(function*(d){let f=1/0,p=1/0;for(let e=0;e<u;e+=1)f=Math.min(f,s[e]),p=Math.min(p,c[e]);let m=1,h=new Float32Array(4*u);for(let e=0;e<u;e+=1)h[4*e]=s[e]-f,h[4*e+1]=c[e]-p,h[4*e+2]=l[e],m=Math.max(m,h[4*e],h[4*e+1]);let g=a.filter(e=>Number.isFinite(e[0])&&Number.isFinite(e[1])),_=new Float32Array(4*Math.max(1,g.length));g.forEach((e,t)=>{_[4*t]=e[0]-f,_[4*t+1]=e[1]-p,m=Math.max(m,Math.abs(_[4*t]),Math.abs(_[4*t+1]))});let v=.5*o,y=v**2,b=2*o,x=b*b,S=8*(4*m*rm*(b+1)+4*rm*(x+1))+1e-9,C=yield*j(t.dup,u,d,()=>{P(t.dup,h,u,8,1,2,d),T(t.dup,0,`uQ`,M(h,u,d)),T(t.dup,3,`uJ`,M(_,Math.max(1,g.length),d)),e.uniform1i(t.dup.loc(`uQW`),N(u)),e.uniform1f(t.dup.loc(`uR`),Number.isFinite(v)?Math.max(0,v)+1:0),e.uniform1i(t.dup.loc(`uJW`),N(Math.max(1,g.length))),e.uniform1i(t.dup.loc(`uJN`),g.length)}),w=(e,t)=>a.some(n=>Math.hypot(n[0]-e,n[1]-t)<2*o),E=(e,t,r)=>{for(let a=0;a<n.length;a+=1)if(i[a]!==r){for(let r of n[a])if((r[0]-e)**2+(r[1]-t)**2<y)return!0}return!1},D=0;for(let e=0;e<u;e+=1){let t=C[4*e+1],n=!1,i;t<x-S?i=!0:t>x+S?i=!1:(n=!0,i=w(s[e],c[e]));let a=!1;if(!i){let t=C[4*e];t<y-S?a=!0:t>y+S?a=!1:(n=!0,a=E(s[e],c[e],l[e]))}n&&(r.dup.cpu+=1),a&&(D+=1)}return D}):0}};return{kernels:Ll(I,kf),steps:I,dispose:()=>{if(!e.isContextLost()){e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindVertexArray(null);for(let t of a)e.deleteTexture(t)}a.length=0},work:()=>({quality:{...r.quality},dup:{...r.dup},intersect:{...r.intersect}})}}function om(e,t,n,r,i){let a=new Uint8Array(n.length),o=[];if(!(r>0))return{runs:o,remove:a};let s=e.width,c=e.height,l=e.scale,u=r*l,d=(t,n)=>t>=0&&n>=0&&t<s&&n<c&&e.data[n*s+t]===1,f=lm(s,c),p=(e,t,n)=>{let r=i[t*s+e];return r>=0?r:Number.isFinite(n)?2*n-1:1/0},m=(e,t,n,r)=>{let i=Math.floor(r),a=r*r;for(let r=-i;r<=i;r+=1){let o=n+r;if(!(o<0||o>=c))for(let n=-i;n<=i;n+=1){let i=t+n;i<0||i>=s||n*n+r*r>a||(e[o*s+i]=1)}}},h=new Uint8Array(s*c),g=(e,t)=>d(Math.floor(e*l),Math.floor(t*l)),_=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)*l,a=Math.max(1,Math.ceil(i/.25));for(let i=1;i<a;i+=1){let o=i/a;if(!g(e+(n-e)*o,t+(r-t)*o))return!1}return!0};if(t.forEach((e,t)=>{let n=e.x.length,r=t=>((e.x[t]|0)+.5)/l,i=t=>((e.y[t]|0)+.5)/l,a=new Uint8Array(n);for(let t=0;t<n;t+=1){let n=e.x[t]|0,r=e.y[t]|0;a[t]=d(n,r)&&p(n,r,e.r[t])<u?1:0}let s=(e,t)=>{let n=r(e),a=i(e),o=r(t),s=i(t),c=o-n,u=s-a,d=Math.hypot(c,u);if(!(d>0))return!1;let f=.5/l;for(let o=e+1;o<t;o+=1)if(Math.abs((r(o)-n)*u-(i(o)-a)*c)/d>f)return!1;return _(n,a,o,s)},c=t=>{if(n<2)return null;let r=t===0?0:n-1,i=t===0?Math.min(n-1,3):Math.max(0,n-1-3),a=(e.x[r]|0)+.5,o=(e.y[r]|0)+.5,s=a-((e.x[i]|0)+.5),c=o-((e.y[i]|0)+.5),m=Math.hypot(s,c);if(!(m>0)||!d(e.x[r]|0,e.y[r]|0))return null;let h=s/m,g=c/m,_=0;for(;_<f;){let e=(_+1)*cm,t=Math.floor(a+h*e),n=Math.floor(o+g*e);if(!d(t,n))break;if(!(p(t,n,NaN)<u))return null;_+=1}let v=_*cm;if(v<.5)return null;let y={x:a/l,y:o/l},b={x:(a+h*v)/l,y:(o+g*v)/l};return t===0?{a:b,b:y}:{a:y,b}},g=[c(0),c(1)],v=[!1,!1],y=0;for(;y<n;){if(!a[y]){y+=1;continue}let c=y;for(;c+1<n&&a[c+1];)c+=1;for(let t=y;t<=c;t+=1){let n=e.r[t];m(h,e.x[t]|0,e.y[t]|0,(Number.isFinite(n)?n:0)+1)}let l=[];y===0&&g[0]&&(l.push(g[0]),v[0]=!0);let u=y;for(;u<c;){let e=u+1;for(;e+1<=c&&s(u,e+1);)e+=1;(r(u)!==r(e)||i(u)!==i(e))&&l.push({a:{x:r(u),y:i(u)},b:{x:r(e),y:i(e)}}),u=e}c===n-1&&g[1]&&(l.push(g[1]),v[1]=!0),l.length>0&&o.push({stroke:t,stitches:l}),y=c+1}for(let e of[0,1]){let n=g[e];n&&!v[e]&&o.push({stroke:t,stitches:[n]})}}),o.length>0)for(let e=0;e<n.length;e+=1){let{a:t,b:i}=n[e];if(!(Math.hypot(i.x-t.x,i.y-t.y)<r))continue;let o=Math.floor((t.x+i.x)/2*l),u=Math.floor((t.y+i.y)/2*l);o<0||u<0||o>=s||u>=c||h[u*s+o]&&(a[e]=1)}return{runs:o,remove:a}}function sm(e,t){if(t.runs.length===0&&!t.remove.some(e=>e===1))return e;let n=e.stitches.length,r=new Int32Array(n).fill(-1),i=[],a=[];for(let o=0;o<n;o+=1)t.remove[o]||(r[o]=i.length,i.push(e.stitches[o]),e.strokeOf&&a.push(e.strokeOf[o]));let o=[],s=[0];for(let t=0;t+1<e.starts.length;t+=1){for(let n=e.starts[t];n<e.starts[t+1];n+=1){let t=r[e.order[n]];t>=0&&o.push(t)}o.length>s[s.length-1]&&s.push(o.length)}for(let n of t.runs){for(let t of n.stitches)o.push(i.length),i.push({a:{...t.a},b:{...t.b}}),e.strokeOf&&a.push(n.stroke);s.push(o.length)}return{stitches:i,order:Int32Array.from(o),starts:Int32Array.from(s),...e.strokeOf?{strokeOf:Int32Array.from(a)}:{}}}var cm=.25,lm=(e,t)=>Math.ceil((e+t)/cm)+1,um=256/cm;function dm(e,t){let n=e.width*e.height,r=new Int32Array(2*n);for(let i=0;i<n;i+=1){if(e.data[i]===0)continue;let n=Number.isFinite(t[2*i])?t[2*i]:0,a=Number.isFinite(t[2*i+1])?t[2*i+1]:0,o=Math.hypot(n,a);o>0&&Number.isFinite(o)&&(r[2*i]=Math.round(n/o*256),r[2*i+1]=Math.round(a/o*256))}return r}function fm(e,t){let n=e.width,r=e.height,i=dm(e,t),a=new Float32Array(n*r).fill(-1),o=lm(n,r),s=e=>e<0?-1:Math.floor(e/um),c=(t,i)=>t>=0&&i>=0&&t<n&&i<r&&e.data[i*n+t]!==0;for(let t=0;t<r;t+=1)for(let r=0;r<n;r+=1){let l=t*n+r,u=i[2*l],d=i[2*l+1];if(e.data[l]===0||u===0&&d===0)continue;let f=um*r+um/2,p=um*t+um/2,m=0;for(let e of[1,-1]){let t=0;for(;t<o&&c(s(f+e*u*(t+1)),s(p+e*d*(t+1)));)t+=1;m+=t*cm+cm/2}a[l]=m}return a}var pm=16384,mm=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,hm=[`#version 300 es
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
}`],$=null;function gm(){return typeof document<`u`?document.createElement(`canvas`):typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):null}var _m=(e,t)=>`${e}\u0000${t}`;function vm(e,t,n){let r=_m(t,n),i=e.gl,a=Dt(i)?ym(e,t,n):Ft(i,t,n,e=>i.linkProgram(e)),o=e.started.get(r);return o?o.push(a):e.started.set(r,[a]),a}function ym(e,t,n){let r=e.gl,i=e.stepVs.get(t);if(!i){let n=r.createShader(r.VERTEX_SHADER);if(!n)return null;r.shaderSource(n,t),r.compileShader(n),e.stepVs.set(t,n),i=n}let a=r.createShader(r.FRAGMENT_SHADER);if(!a)return null;r.shaderSource(a,n),r.compileShader(a);let o=r.createProgram();return o?(r.attachShader(o,i),r.attachShader(o,a),r.linkProgram(o),{program:o,shaders:[a]}):(r.deleteShader(a),null)}function bm(e,t,n){let r=e.gl,i=_m(t,n),a=e.started.get(i),o;if(a&&a.length>0){let t=a.shift();if(a.length===0&&e.started.delete(i),!t)return null;o=Lt(r,t).program}else a&&e.started.delete(i),o=e.sharedVs?Cm(e,e.sharedVs,t,n):xm(r,Ft(r,t,n,e=>r.linkProgram(e)));if(!o)return null;let s=new Map;return{program:o,loc:e=>(s.has(e)||s.set(e,r.getUniformLocation(o,e)),s.get(e)??null)}}function xm(e,t){return t?Lt(e,t).program:null}function Sm(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function Cm(e,t,n,r){let i=e.gl,a=t.get(n);if(a===void 0&&(a=Sm(i,i.VERTEX_SHADER,n),t.set(n,a)),!a)return null;let o=Sm(i,i.FRAGMENT_SHADER,r);if(!o)return null;let s=i.createProgram();return s?(i.attachShader(s,a),i.attachShader(s,o),i.linkProgram(s),i.deleteShader(o),i.getProgramParameter(s,i.LINK_STATUS)?s:(i.deleteProgram(s),null)):(i.deleteShader(o),null)}function wm(e,t){if(e.sharedVs)return t();let n=new Map;e.sharedVs=n;try{return t()}finally{e.sharedVs=null;for(let t of n.values())t&&e.gl.deleteShader(t)}}function Tm(e){e.getExtension(`WEBGL_lose_context`)?.loseContext()}function Em(){let e=gm();if(!e)return`canvas が作れない`;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!t)return`WebGL2 の context が作れない`;if(!t.getExtension(`EXT_color_buffer_float`))return Tm(t),`EXT_color_buffer_float が無い`;let n=t.createFramebuffer(),r=t.createVertexArray();if(!n||!r)return Tm(t),`向きの場の shader が作れない`;let i={gl:t,lost:!1,flow:null,framebuffer:n,vao:r,skel:null,stroke:null,stack:null,fit:null,across:null,started:new Map,startedGroups:new Map,sharedVs:null,stepVs:new Map};return e.addEventListener(`webglcontextlost`,()=>{i.lost=!0,$===i&&($=null)}),i}function Dm(e){let t=hm.map(t=>bm(e,mm,t));if(t.some(e=>e===null)){for(let n of t)n&&e.gl.deleteProgram(n.program);return null}let[n,r,i,a,o]=t;return{seed:n,jfa:r,angle:i,blurH:a,blurV:o}}function Om(e,t,n,r,i,a,o){let s=e.createTexture();return s?(e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,i,a,o),Wf(s,t),s):null}function km(e,t){let n=e=>e.map(e=>[mm,e]);switch(t){case`flow`:return e.flow?[]:n(hm);case`skeleton`:return e.skel?[]:n(Um);case`stroke`:return e.stroke?[]:[...n(bh),[$m,eh]];case`hidden`:return e.stroke&&e.stroke.hidden!==void 0?[]:Sp.map(([,e,t])=>[e??mm,t]);case`stack`:return e.stack?[]:n(kh);case`fit`:return e.fit?[]:n(qp);case`across`:return e.across?[]:n([zh])}}function Am(){return new Promise(e=>{let t=globalThis.requestAnimationFrame,n=typeof document>`u`||document.visibilityState!==`hidden`;typeof t==`function`&&n?t.call(globalThis,()=>e()):setTimeout(e,16)})}async function jm(e){let t;try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Em();if(typeof e==`string`)return;$=e}if(t=$,Et(t.gl),!Ct(t.gl))return}catch{return}let n=[];try{let r=!1;for(let i of e){let e=t.startedGroups.get(i);if(!e){e=[];for(let[n,a]of km(t,i)){let i=vm(t,n,a);i&&e.push(i),r=!0}t.startedGroups.set(i,e)}n.push(...e)}if(n.length===0)return;r&&t.gl.flush()}catch{return}for(;;){if(t.lost||t.gl.isContextLost())return;let e=new Set;for(let n of t.started.values())for(let t of n)e.add(t);if(n.every(n=>!e.has(n)||It(t.gl,n)))return;await Am()}}function Mm(e,t,n){return Hf(()=>zf(Nm(e,t),n),n)}function*Nm(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,field:{width:n,height:r,scale:e.scale,dir:new Float32Array,coherence:new Float32Array}};if(n>pm||r>pm)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Em();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let n=$;if(!n.flow&&(n.flow=wm(n,()=>Dm(n)),!n.flow))return{ok:!1,reason:`向きの場の shader が作れない`};let r=yield*Pm(n,n.flow,e,t);return n.gl.isContextLost()?(n.lost=!0,$===n&&($=null),{ok:!1,reason:`向きの場の WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}function*Pm(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=Xd(r.sigma,n.scale),l=Zd(c,a,o),u=new Float32Array(l+1);for(let e=0;e<=l;e+=1)u[e]=Qd(e,c);let d=[],f=e=>{if(!e)throw Error(`texture が作れない`);return d.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=f(Om(i,i.R8,a,o,i.RED,i.UNSIGNED_BYTE,Fm(n))),c=f(Om(i,i.R32F,l+1,1,i.RED,i.FLOAT,u)),d=f(Om(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),p=f(Om(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),m=f(Om(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),h=f(Om(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),g=f(Om(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.viewport(0,0,a,o),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let _=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=Kf(i,e);return t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},v=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},y=()=>i.drawArrays(i.TRIANGLES,0,3),b=_(d);if(b)return{ok:!1,reason:b};i.useProgram(t.seed.program),v(t.seed,0,`uMask`,s),y();let x=d,S=p,C=1;for(;C*2<Math.max(a,o);)C*=2;let w=[];for(let e=C;e>=1;e=Math.floor(e/2))w.push(e);w.push(1),i.useProgram(t.jfa.program),i.uniform2i(t.jfa.loc(`uSize`),a,o);for(let e of w){if(b=_(S),b)return{ok:!1,reason:b};v(t.jfa,0,`uSeed`,x),i.uniform1i(t.jfa.loc(`uStep`),e),y();let n=x;x=S,S=n}if(b=_(m),b||(i.useProgram(t.angle.program),v(t.angle,0,`uMask`,s),v(t.angle,1,`uSeed`,x),i.uniform2i(t.angle.loc(`uSize`),a,o),y(),b=_(h),b)||(i.useProgram(t.blurH.program),v(t.blurH,0,`uSrc`,m),v(t.blurH,1,`uWeights`,c),i.uniform1i(t.blurH.loc(`uRadius`),l),i.uniform2i(t.blurH.loc(`uSize`),a,o),y(),b=_(g),b))return{ok:!1,reason:b};let T=$d(r.angle);i.useProgram(t.blurV.program),v(t.blurV,0,`uSrc`,h),v(t.blurV,1,`uWeights`,c),v(t.blurV,2,`uMask`,s),i.uniform1i(t.blurV.loc(`uRadius`),l),i.uniform2i(t.blurV.loc(`uSize`),a,o),i.uniform1f(t.blurV.loc(`uEpsilon`),ef(r.epsilon)),i.uniform1f(t.blurV.loc(`uZero`),Yd),i.uniform2f(t.blurV.loc(`uFallback`),T.x,T.y),y();let E=new Float32Array(a*o*4);if(yield Sf(i,0,0,a,o,i.RGBA,i.FLOAT,E),i.isContextLost())return{ok:!1,reason:`向きの場の WebGL の context を失った`};let D=yield wf(i);if(D!==i.NO_ERROR)return{ok:!1,reason:`向きの場の WebGL の誤り(0x${D.toString(16)})`};let O=a*o,k=new Float32Array(2*O),A=new Float32Array(O);for(let e=0;e<O;e+=1){let t=E[4*e],n=E[4*e+1],r=E[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r))return{ok:!1,reason:`向きの場に有限でない値がある`};k[2*e]=t,k[2*e+1]=n,A[e]=r}return{ok:!0,field:{width:a,height:o,scale:n.scale,dir:k,coherence:A}}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of d)i.deleteTexture(e)}}}function Fm(e){let t=new Uint8Array(e.width*e.height),{data:n}=e;for(let e=0;e<t.length;e+=1)t[e]=n[e]===0?0:255;return t}var Im=8,Lm=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uMask;
uniform ivec2 uSize;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = texelFetch(uMask, p, 0).r != 0u ? ivec2(-1, uSize.y) : ivec2(p.y, p.y);
}`,Rm=`#version 300 es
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
}`,zm=`#version 300 es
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
}`,Bm=`#version 300 es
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
}`,Vm=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uA;
uniform usampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Im};
  int m = 0;
  for (int j = 0; j < ${Im}; j++) {
    for (int i = 0; i < ${Im}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0).r != texelFetch(uB, q, 0).r) m = 1;
    }
  }
  o = m;
}`,Hm=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uSrc;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Im};
  int m = 0;
  for (int j = 0; j < ${Im}; j++) {
    for (int i = 0; i < ${Im}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y) m = max(m, texelFetch(uSrc, q, 0).r);
    }
  }
  o = m;
}`,Um=[Lm,Rm,zm,Bm,Vm,Hm,`#version 300 es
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
}`];function Wm(e){let t=e.gl,n=Um.map(t=>bm(e,mm,t));if(n.some(e=>e===null)){for(let e of n)e&&t.deleteProgram(e.program);return null}let[r,i,a,o,s,c,l]=n;return{colInit:r,colScan:i,row:a,zs:o,diff:s,reduce:c,pack:l}}function Gm(e,t){return Hf(()=>zf(Km(e),t),t)}function*Km(e){let{width:t,height:n}=e;if(t<=0||n<=0)return{ok:!0,field:{width:Math.max(0,t),height:Math.max(0,n),skeleton:new Uint8Array,d2:new Int32Array}};if(t>pm||n>pm)return{ok:!1,reason:`mask が大きすぎる(${t}×${n})`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Em();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let t=$;if(!t.skel&&(t.skel=wm(t,()=>Wm(t)),!t.skel))return{ok:!1,reason:`骨格の shader が作れない`};let n=yield*qm(t,t.skel,e);return t.gl.isContextLost()?(t.lost=!0,$===t&&($=null),{ok:!1,reason:`骨格の WebGL の context を失った`}):n}catch(e){return{ok:!1,reason:`骨格の計算に失敗した: ${String(e)}`}}}function*qm(e,t,n){let{gl:r}=e,{width:i,height:a}=n,o=r.getParameter(r.MAX_TEXTURE_SIZE);if(i>o||a>o)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${o})を越える`};let s=[],c=e=>{if(!e)throw Error(`texture が作れない`);return s.push(e),e},l=`骨格の WebGL の context を失った`;r.pixelStorei(r.UNPACK_ALIGNMENT,1);try{let o=new Uint8Array(i*a);for(let e=0;e<o.length;e+=1)o[e]=n.data[e]===0?0:1;let s=c(Om(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,o)),u=c(Om(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),d=c(Om(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),f=c(Om(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),p=c(Om(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),m=c(Om(r,r.R32I,i,a,r.RED_INTEGER,r.INT,null));r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.bindVertexArray(e.vao),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.disable(r.SCISSOR_TEST);let h=(e,t,n)=>{r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=Kf(r,e);return r.viewport(0,0,t,n),i===r.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},g=(e,t,n,i)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,i),r.uniform1i(e.loc(n),t)},_=()=>r.drawArrays(r.TRIANGLES,0,3),v=function*(e){let n=Math.ceil(i/Im),o=Math.ceil(a/Im),s=c(Om(r,r.R32I,n,o,r.RED_INTEGER,r.INT,null)),u=e(s,n,o);if(u)return u;for(;n>1||o>1;){let e=Math.ceil(n/Im),i=Math.ceil(o/Im),a=c(Om(r,r.R32I,e,i,r.RED_INTEGER,r.INT,null)),l=h(a,e,i);if(l)return l;r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,s),r.uniform2i(t.reduce.loc(`uSize`),n,o),_(),s=a,n=e,o=i}let d=h(s,1,1);if(d)return d;let f=new Int32Array(4);return yield Sf(r,0,0,1,1,r.RGBA_INTEGER,r.INT,f),r.isContextLost()?l:f[0]},y=h(f,i,a);if(y)return{ok:!1,reason:y};r.useProgram(t.colInit.program),g(t.colInit,0,`uMask`,s),r.uniform2i(t.colInit.loc(`uSize`),i,a),_();let b=f,x=p;r.useProgram(t.colScan.program),r.uniform2i(t.colScan.loc(`uSize`),i,a);for(let e=1;e<a;e*=2){if(y=h(x,i,a),y)return{ok:!1,reason:y};g(t.colScan,0,`uSrc`,b),r.uniform1i(t.colScan.loc(`uStep`),e),_();let n=b;b=x,x=n}if(y=h(m,i,a),y)return{ok:!1,reason:y};r.useProgram(t.row.program),g(t.row,0,`uCol`,b),r.uniform2i(t.row.loc(`uSize`),i,a),_();let S=yield*v((e,n,o)=>h(e,n,o)||(r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,m),r.uniform2i(t.reduce.loc(`uSize`),i,a),_(),null));if(typeof S==`string`)return{ok:!1,reason:S};let C=s,w=d,T=()=>{for(let e=0;e<2;e+=1){let n=h(e===0?u:w,i,a);if(n)return n;r.useProgram(t.zs.program),g(t.zs,0,`uSrc`,e===0?C:u),r.uniform1i(t.zs.loc(`uStep`),e),r.uniform2i(t.zs.loc(`uSize`),i,a),_()}return null},E=Math.ceil(Math.sqrt(S))+1,D=0,O=!0;for(;;){for(let e=0;e<E;e+=1){if(!O){let e=C;C=w,w=e}if(O=!1,y=T(),y)return{ok:!1,reason:y}}D+=E;let e=C,n=w,o=yield*v((o,s,c)=>h(o,s,c)||(r.useProgram(t.diff.program),g(t.diff,0,`uA`,e),g(t.diff,1,`uB`,n),r.uniform2i(t.diff.loc(`uSize`),i,a),_(),null));if(typeof o==`string`)return{ok:!1,reason:o};if(o===0)break;E=D}if(y=h(c(Om(r,r.RGBA32I,i,a,r.RGBA_INTEGER,r.INT,null)),i,a),y)return{ok:!1,reason:y};r.useProgram(t.pack.program),g(t.pack,0,`uD2`,m),g(t.pack,1,`uSkel`,w),_();let k=i*a,A=new Int32Array(4*k);if(yield Sf(r,0,0,i,a,r.RGBA_INTEGER,r.INT,A),r.isContextLost())return{ok:!1,reason:l};let j=yield wf(r);if(j!==r.NO_ERROR)return{ok:!1,reason:`骨格の WebGL の誤り(0x${j.toString(16)})`};let M=new Uint8Array(k),N=new Int32Array(k);for(let e=0;e<k;e+=1)N[e]=A[4*e],M[e]=A[4*e+1];return{ok:!0,field:{width:i,height:a,skeleton:M,d2:N}}}finally{if(!r.isContextLost()){r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindVertexArray(null);for(let e of s)r.deleteTexture(e)}}}var Jm=1024,Ym=`
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,Xm=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ym}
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
}`,Zm=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ym}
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
}`,Qm=`
uniform highp isampler2D uForbid;
uniform int uCut;
bool forbidden(ivec2 p, int k) {
  if (uCut == 0) return false;
  ivec4 f = texelFetch(uForbid, p, 0);
  return f.x == k || f.y == k || f.z == k || f.w == k;
}
`,$m=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ym}
${Qm}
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
}`,eh=`#version 300 es
precision highp float;
precision highp int;
flat in ivec4 vSeed;
out ivec4 o;
void main() {
  o = vSeed;
}`,th=`
${Ym}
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
`,nh=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${th}
out int o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = 0;
  if (texelFetch(uMask, p, 0).r <= 0.5) return;
  gS = ivec4(-1);
  gOver = false;
  for (int c = 0; c < uCutN; c++) cutApply(c, p);
  o = gOver ? 1 : 0;
}`,rh=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${th}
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
}`,ih=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${th}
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
}`,ah=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Qm}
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
}`,oh=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uA;
uniform isampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Im};
  int m = 0;
  for (int j = 0; j < ${Im}; j++) {
    for (int i = 0; i < ${Im}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0) != texelFetch(uB, q, 0)) m = 1;
    }
  }
  o = m;
}`,sh=`#version 300 es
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
}`,ch=`#version 300 es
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
}`,lh=`#version 300 es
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
}`,uh=`#version 300 es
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
}`;function dh(e){let t=new Float32Array([e]);if(t[0]>e){let e=new Uint32Array(t.buffer);t[0]>0?--e[0]:t[0]<0?e[0]+=1:t[0]=-14e-46}return t[0]}var fh=`#version 300 es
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
}`,ph=`#version 300 es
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
}`,mh=`#version 300 es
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
}`;function hh(e){return{strokeOverlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,strokeOverTrim:e.strokeOverTrim===!0,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN,strokeOverlapBack:typeof e.strokeOverlapBack==`number`?e.strokeOverlapBack:NaN}}var gh=e=>e.strokeTCut===!0;function _h(e){return{strokeTBack:e.strokeTBack===void 0?2.5:e.strokeTBack,strokeCornerMinSep:e.strokeCornerMinSep===void 0?15:e.strokeCornerMinSep,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN}}var vh=e=>e.strokeOverlap===`stack`||e.strokeOverTrim===!0;function yh(e,t,n,r,i){let a=e.label.length,o=new Float32Array(r.buffer,r.byteOffset,r.length),s=new Int32Array(i).fill(-1);for(let t=0;t<a;t+=1){let n=e.label[t];n>=0&&n<i&&s[n]<0&&(s[n]=t)}let c=Array.from({length:i},(t,n)=>s[n]>=0?[e.dir[2*s[n]],e.dir[2*s[n]+1]]:null),l=n.bands.map(e=>xf(e.c,c)),u=n.bands.map(e=>e.c.repUnder),d=new Int32Array(a),f=new Int32Array(a),p=new Int32Array(a).fill(-1),m=new Float32Array(2*a),h=Float32Array.from(e.dir),g=Float32Array.from(e.coherence);for(let t=0;t<a;t+=1){let n=r[4*t],i=(n&65535)-1,a=(n>>>16)-1;if(d[t]=i,f[t]=r[4*t+2],a>=0){let{angA:e,delta:n}=l[a],r=e+n*o[4*t+3];p[t]=u[a],m[2*t]=Math.cos(r),m[2*t+1]=Math.sin(r)}i<0||i===e.label[t]||s[i]<0||(h[2*t]=e.dir[2*s[i]],h[2*t+1]=e.dir[2*s[i]+1],g[t]=e.coherence[s[i]])}return{width:e.width,height:e.height,scale:e.scale,label:f,dir:h,coherence:g,strokeCoherence:e.strokeCoherence,strokeDir:e.strokeDir,strokeOf:d,hidden:p,hiddenDir:m,crosses:t.crosses.map(e=>({junction:e.junction,fallback:e.fallback,trim:e.trim,repOver:e.repOver,repUnder:e.repUnder}))}}var bh=[Xm,Zm,ah,oh,Hm,sh,ch,lh,uh,fh,ph,mh,nh,rh,ih];function xh(e){let t=e.gl,n=bh.map(t=>bm(e,mm,t)),r=bm(e,$m,eh),i=t.createFramebuffer();if(n.some(e=>e===null)||!r||!i){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteProgram(r.program),i&&t.deleteFramebuffer(i),null}let[a,o,s,c,l,u,d,f,p,m,h,g,_,v,y]=n;return{inside:a,tangent:o,seed:r,prop:s,diff:c,reduce:l,sumTile:u,sumAll:d,dirK:f,momTile:p,vec:m,blurH:h,blurV:g,cutOver:_,cutFlag:v,cutForbid:y,framebuffer:i}}function Sh(e,t,n){let r=Math.max(0,e.width|0),i=Math.max(0,e.height|0),a=r*i,o=$d(n),s=new Float32Array(2*a);for(let e=0;e<a;e+=1)s[2*e]=o.x,s[2*e+1]=o.y;let c=new Float32Array(2*t);for(let e=0;e<t;e+=1)c[2*e]=o.x,c[2*e+1]=o.y;return{width:r,height:i,scale:e.scale,label:new Int32Array(a).fill(-1),dir:s,coherence:new Float32Array(a),strokeCoherence:new Float32Array(t),strokeDir:c}}function Ch(e){let t=typeof e.strokePhaseAngle==`number`&&Number.isFinite(e.strokePhaseAngle)?e.strokePhaseAngle:20;return Math.cos(t*Math.PI/180)}function wh(e,t,n,r,i){return Hf(()=>zf(Th(e,t,n,r),i),i)}function*Th(e,t,n,r){let{width:i,height:a}=e,o=t.length,s=0;for(let e of t)s+=e.x.length;if(i<=0||a<=0||s===0){let t=Sh(e,o,n.angle);if(t.strokeMoments=new Float32Array(7*o),vh(n)){let e=t.label.length;t.strokeOf=new Int32Array(e).fill(-1),t.hidden=new Int32Array(e).fill(-1),t.hiddenDir=new Float32Array(2*e),t.crosses=[]}return gh(n)&&(t.cuts=(r??[]).flatMap((e,t)=>e.kind===`T`?[{junction:t,kind:e.over.length>0?`T`:`corner`,fallback:`section`}]:[])),{ok:!0,field:t}}if(i>pm||a>pm)return{ok:!1,reason:`mask が大きすぎる(${i}×${a})`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Em();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let i=$;if(!i.stroke&&(i.stroke=wm(i,()=>xh(i)),!i.stroke))return{ok:!1,reason:`画の場の shader が作れない`};let a=null;if(vh(n)&&(i.stroke.hidden===void 0&&(i.stroke.hidden=wm(i,()=>Cp((e,t)=>bm(i,e??mm,t)))),a=i.stroke.hidden,!a))return{ok:!1,reason:`隠れた層の段の shader が作れない`};let o=yield*Eh(i,i.stroke,e,t,s,n,a,r??[]);return i.gl.isContextLost()?(i.lost=!0,$===i&&($=null),{ok:!1,reason:`画の場の WebGL の context を失った`}):o}catch(e){return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}function*Eh(e,t,n,r,i,a,o,s){let{gl:c}=e,{width:l,height:u}=n,d=r.length,f=c.getParameter(c.MAX_TEXTURE_SIZE);if(l>f||u>f)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${f})を越える`};let p=Math.min(Jm,f),m=Math.ceil(i/p);if(m>f||d>f)return{ok:!1,reason:`画の点が多すぎる(${d} 画・${i} 点)`};let h=32,g=Math.min(f,4096);for(;Math.ceil(l/h)*Math.ceil(u/h)>g;)h*=2;let _=Math.ceil(l/h),v=_*Math.ceil(u/h),y=nf(a.strokeReach),b=new Float32Array(p*m*4),x=new Int32Array(p*m*4),S=new Int32Array(p*m*4),C=new Int32Array(p*m*2),w=new Int32Array(d),T=0,E=0;for(let e=0;e<d;e+=1){let t=r[e],n=t.x.length,i=tf(t),{rc2:a}=rf(t,i,y),o=E;w[e]=o;for(let r=0;r<n;r+=1,E+=1){let s=t.r[r];s>T&&(T=s),b[4*E]=t.x[r],b[4*E+1]=t.y[r],b[4*E+2]=s,b[4*E+3]=i[r],x[4*E]=t.x[r],x[4*E+1]=t.y[r],x[4*E+2]=a[r],x[4*E+3]=e,S[4*E]=r,S[4*E+1]=o,S[4*E+2]=n;let c=3*s,l=r;for(;l>0&&Math.abs(i[l-1]-i[r])<=c;)--l;let u=r;for(;u<n-1&&Math.abs(i[u+1]-i[r])<=c;)u+=1;C[2*E]=l,C[2*E+1]=u}}let D=[],O=e=>{if(!e)throw Error(`texture が作れない`);return D.push(e),e},k=null,A=[],j=`画の場の WebGL の context を失った`;c.pixelStorei(c.UNPACK_ALIGNMENT,1);try{let g=O(Om(c,c.R8,l,u,c.RED,c.UNSIGNED_BYTE,Fm(n))),y=O(Om(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,b)),E=O(Om(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,x)),D=O(Om(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,S)),M=O(Om(c,c.RG32I,p,m,c.RG_INTEGER,c.INT,C)),N=O(Om(c,c.R32I,p,m,c.RED_INTEGER,c.INT,null)),P=O(Om(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,null)),F=O(Om(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),I=O(Om(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),L=O(Om(c,c.RGBA32F,v,d,c.RGBA,c.FLOAT,null)),R=O(Om(c,c.RGBA32F,1,d,c.RGBA,c.FLOAT,null)),z=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=r[e],i=t.x.length-1>>1;z[2*e]=(t.x[i]+.5)/n.scale,z[2*e+1]=(t.y[i]+.5)/n.scale}let ee=O(Om(c,c.RG32F,1,d,c.RG,c.FLOAT,z));c.bindFramebuffer(c.FRAMEBUFFER,t.framebuffer),c.bindVertexArray(e.vao),c.disable(c.BLEND),c.disable(c.DEPTH_TEST),c.disable(c.SCISSOR_TEST);let B=(e,t,n,r=``)=>{c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,e,0);let i=Kf(c,e,r);return c.viewport(0,0,t,n),i===c.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},V=(e,t,n,r)=>{c.activeTexture(c.TEXTURE0+t),c.bindTexture(c.TEXTURE_2D,r),c.uniform1i(e.loc(n),t)},H=()=>c.drawArrays(c.TRIANGLES,0,3),te=(e,n,i)=>{let a=e.raster,o=new Int32Array(4*n*4),s=(e,t)=>4*(t*n+e),h=0;for(let e of a)h+=e.kind===`T`?e.verts.length/2+e.ends.length:0;let _=Math.min(Jm,f),v=Math.max(1,Math.ceil(h/_));if(v>f)return`切りの表が大きすぎる`;let y=new Int32Array(4*_*v),b=0;a.forEach((e,t)=>{if(o.set([e.kind===`T`?0:1,e.x0,e.y0,e.x1],s(t,0)),e.kind===`T`){let n=e.verts.length/2;o.set([e.y1,e.q,b,n],s(t,1));for(let t=0;t<n;t+=1,b+=1)y[4*b]=e.verts[2*t],y[4*b+1]=e.verts[2*t+1];o.set([b,e.ends.length,0,0],s(t,2));for(let t of e.ends)y[4*b++]=t}else o.set([e.y1,e.q,e.k0,e.k1],s(t,1)),o.set([e.jx,e.jy,e.nx,e.ny],s(t,2)),o.set([w[e.k0],r[e.k0].x.length,w[e.k1],r[e.k1].x.length],s(t,3))});let x=new Int32Array(p*m);kp(r).forEach((e,t)=>x.set(e,w[t]));let S=O(Om(c,c.RGBA32I,n,4,c.RGBA_INTEGER,c.INT,o)),C=O(Om(c,c.RGBA32I,_,v,c.RGBA_INTEGER,c.INT,y)),T=O(Om(c,c.R32I,p,m,c.RED_INTEGER,c.INT,x)),D=O(Om(c,c.R32I,l,u,c.RED_INTEGER,c.INT,null)),k=O(Om(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),A=e=>{c.useProgram(e.program),V(e,0,`uPtI`,E),V(e,1,`uCutH`,S),V(e,2,`uCutL`,C),V(e,3,`uPtR2`,T),V(e,4,`uMask`,g),c.uniform1i(e.loc(`uPW`),p),c.uniform1i(e.loc(`uCutN`),n),c.uniform1i(e.loc(`uLW`),_)},j=B(D,l,u);return j||(A(t.cutOver),H(),j=B(i,4,d+n),j)||(c.viewport(0,d,1,n),A(t.cutFlag),V(t.cutFlag,5,`uOver`,D),c.uniform1i(t.cutFlag.loc(`uFlagRow`),d),H(),j=B(k,l,u),j)?j:(A(t.cutForbid),V(t.cutForbid,5,`uFlags`,i),c.uniform1i(t.cutForbid.loc(`uFlagRow`),d),H(),k)},U=B(N,p,m);if(U||(c.useProgram(t.inside.program),V(t.inside,0,`uPtI`,E),V(t.inside,1,`uPtJ`,D),c.uniform1i(t.inside.loc(`uPW`),p),c.uniform1i(t.inside.loc(`uP`),i),H(),U=B(P,p,m),U))return{ok:!1,reason:U};c.useProgram(t.tangent.program),V(t.tangent,0,`uPtI`,E),V(t.tangent,1,`uPtF`,y),V(t.tangent,2,`uPtJ`,D),V(t.tangent,3,`uInside`,N),V(t.tangent,4,`uPtW`,M),c.uniform1i(t.tangent.loc(`uPW`),p),c.uniform1i(t.tangent.loc(`uP`),i),H();let ne=null;if(o||gh(a)){let e=new Float32Array(4*p*m);if(yield Sf(c,0,0,p,m,c.RGBA,c.FLOAT,e),c.isContextLost())return{ok:!1,reason:j};ne=r.map((t,n)=>{let r=t.x.length,i=new Float64Array(r),a=new Float64Array(r),o=-1,s=0;for(let t=0;t<r;t+=1){let r=4*(w[n]+t);i[t]=e[r],a[t]=e[r+1],e[r+2]>.5&&(o<0&&(o=t),s=t+1)}return{tx:i,ty:a,lo:Math.max(0,o),hi:s}})}let re=null,ie=null;gh(a)&&ne&&(re=jp({mask:n,strokes:r,junctions:s,points:ne},_h(a)));let ae=re?re.raster.length:0;if(d+ae>f)return{ok:!1,reason:`画と切りの節が多すぎる(${d} 画・${ae} 節)`};let oe=O(Om(c,c.RGBA32F,4,d+ae,c.RGBA,c.FLOAT,null));if(re&&ae>0){let e=te(re,ae,oe);if(typeof e==`string`)return{ok:!1,reason:e};ie=e}let W=(e,t)=>{V(e,t,`uForbid`,ie??E),c.uniform1i(e.loc(`uCut`),+!!ie)};if(k=c.createRenderbuffer(),!k)throw Error(`renderbuffer が作れない`);if(c.bindRenderbuffer(c.RENDERBUFFER,k),c.renderbufferStorage(c.RENDERBUFFER,c.DEPTH_COMPONENT32F,l,u),c.bindRenderbuffer(c.RENDERBUFFER,null),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,k),U=B(F,l,u,`depth32f`),U)return c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null),{ok:!1,reason:U};c.clearBufferiv(c.COLOR,0,new Int32Array([-1,-1,-1,-1])),c.depthMask(!0),c.clearBufferfv(c.DEPTH,0,new Float32Array([1])),c.enable(c.DEPTH_TEST),c.depthFunc(c.LESS),c.useProgram(t.seed.program),V(t.seed,0,`uPtI`,E),V(t.seed,1,`uTan`,P),V(t.seed,2,`uMask`,g),c.uniform1i(t.seed.loc(`uPW`),p),c.uniform2i(t.seed.loc(`uSize`),l,u),c.uniform1f(t.seed.loc(`uK`),d),W(t.seed,3),c.drawArrays(c.POINTS,0,i),c.disable(c.DEPTH_TEST),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null);let se=function*(e){let n=Math.ceil(l/Im),r=Math.ceil(u/Im),i=O(Om(c,c.R32I,n,r,c.RED_INTEGER,c.INT,null)),a=e(i,n,r);if(a)return a;for(;n>1||r>1;){let e=Math.ceil(n/Im),a=Math.ceil(r/Im),o=O(Om(c,c.R32I,e,a,c.RED_INTEGER,c.INT,null)),s=B(o,e,a);if(s)return s;c.useProgram(t.reduce.program),V(t.reduce,0,`uSrc`,i),c.uniform2i(t.reduce.loc(`uSize`),n,r),H(),i=o,n=e,r=a}let o=B(i,1,1);if(o)return o;let s=new Int32Array(4);return yield Sf(c,0,0,1,1,c.RGBA_INTEGER,c.INT,s),c.isContextLost()?j:s[0]},G=F,K=I,ce=()=>B(K,l,u)||(c.useProgram(t.prop.program),V(t.prop,0,`uSrc`,G),V(t.prop,1,`uMask`,g),c.uniform2i(t.prop.loc(`uSize`),l,u),W(t.prop,2),H(),null),le=Math.ceil(T*1.5)+2,q=0,ue=!0;for(;;){for(let e=0;e<le;e+=1){if(!ue){let e=G;G=K,K=e}if(ue=!1,U=ce(),U)return{ok:!1,reason:U}}q+=le;let e=G,n=K,r=yield*se((r,i,a)=>B(r,i,a)||(c.useProgram(t.diff.program),V(t.diff,0,`uA`,e),V(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),H(),null));if(typeof r==`string`)return{ok:!1,reason:r};if(r===0)break;le=q}let de=K;if(U=B(L,v,d),U||(c.useProgram(t.sumTile.program),V(t.sumTile,0,`uProp`,de),V(t.sumTile,1,`uTan`,P),c.uniform2i(t.sumTile.loc(`uSize`),l,u),c.uniform1i(t.sumTile.loc(`uTile`),h),c.uniform1i(t.sumTile.loc(`uTilesX`),_),c.uniform1i(t.sumTile.loc(`uPW`),p),H(),U=B(R,1,d),U)||(c.useProgram(t.sumAll.program),V(t.sumAll,0,`uSrc`,L),c.uniform1i(t.sumAll.loc(`uTiles`),v),H(),U=B(oe,2,d),U))return{ok:!1,reason:U};c.useProgram(t.dirK.program),V(t.dirK,0,`uSum`,R),c.uniform1f(t.dirK.loc(`uFc`),ef(a.flowCoherence)),c.uniform1f(t.dirK.loc(`uZero`),dh(Yd)),H();let fe=null,J=null,pe=de;if(o&&ne){fe=bf({mask:n,graph:{strokes:r,junctions:s},points:ne},hh(a));let e=yield*Ep({gl:c,passes:o,sumAll:t.sumAll,W:l,H:u,K:d,P:i,PW:p,maxTex:f,tile:h,tilesX:_,nTiles:v,starts:w,counts:Int32Array.from(r,e=>e.x.length),maskTex:g,propTex:de,tanTex:P,ptITex:E,tileTex:L,texture:(e,t,n,r,i,a)=>O(Om(c,e,t,n,r,i,a)),target:B,bind:V,changed:(e,n)=>se((r,i,a)=>B(r,i,a)||(c.useProgram(t.diff.program),V(t.diff,0,`uA`,e),V(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),H(),null)),lostReason:j,framebuffer:t.framebuffer,onRelease:e=>A.push(e)},fe);if(typeof e==`string`)return{ok:!1,reason:e};J=e,pe=e.tex}let Y=$d(a.angle),me=Ch(a);for(let[e,r]of[[-1,2],[1,3]]){if(U=B(L,v,d),U||(c.useProgram(t.momTile.program),V(t.momTile,0,`uLab`,pe),V(t.momTile,1,`uMask`,g),V(t.momTile,2,`uDirK`,oe),V(t.momTile,3,`uMid`,ee),c.uniform1i(t.momTile.loc(`uLabCh`),J?2:1),c.uniform1i(t.momTile.loc(`uK`),d),c.uniform2i(t.momTile.loc(`uSize`),l,u),c.uniform1i(t.momTile.loc(`uTile`),h),c.uniform1i(t.momTile.loc(`uTilesX`),_),c.uniform1f(t.momTile.loc(`uScale`),n.scale),c.uniform1f(t.momTile.loc(`uCosT`),me),c.uniform1f(t.momTile.loc(`uSide`),e),c.uniform2f(t.momTile.loc(`uFb`),Y.x,Y.y),H(),U=B(oe,4,d),U))return{ok:!1,reason:U};c.viewport(r,0,1,d),c.useProgram(t.sumAll.program),V(t.sumAll,0,`uSrc`,L),c.uniform1i(t.sumAll.loc(`uTiles`),v),H()}let he=new Float32Array(16*(d+ae));if(yield Sf(c,0,0,4,d+ae,c.RGBA,c.FLOAT,he),c.isContextLost())return{ok:!1,reason:j};if(U=B(pe,l,u),U)return{ok:!1,reason:U};let ge=l*u,_e=new Int32Array(4*ge);if(yield Sf(c,0,0,l,u,c.RGBA_INTEGER,c.INT,_e),c.isContextLost())return{ok:!1,reason:j};let ve=yield wf(c);if(ve!==c.NO_ERROR)return{ok:!1,reason:`画の場の WebGL の誤り(0x${ve.toString(16)})`};let ye=$d(a.angle),be=new Float32Array(d),X=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=16*e;if(!Number.isFinite(he[t])||!Number.isFinite(he[t+1])||!Number.isFinite(he[t+2]))return{ok:!1,reason:`画の場に有限でない値がある`};let n=he[t+4];if(!Number.isFinite(n)||!Number.isFinite(he[t+5])||!Number.isFinite(he[t+6]))return{ok:!1,reason:`画の場に有限でない値がある`};be[e]=n,he[t+7]>.5?(X[2*e]=ye.x,X[2*e+1]=ye.y):(X[2*e]=he[t+5],X[2*e+1]=he[t+6])}let xe=new Int32Array(ge),Se=new Float32Array(2*ge),Ce=new Float32Array(ge);for(let e=0;e<ge;e+=1){let t=_e[4*e+1];t>=0&&t<d?(xe[e]=t,Se[2*e]=X[2*t],Se[2*e+1]=X[2*t+1],Ce[e]=be[t]):(xe[e]=-1,Se[2*e]=ye.x,Se[2*e+1]=ye.y)}if(a.strokeSigma!==1/0){let r=yield*Dh(c,t,e.vao,l,u,d,xe,de,P,p,Xd(a.strokeSigma,n.scale),O);if(typeof r==`string`)return{ok:!1,reason:r};for(let e=0;e<ge;e+=1){if(xe[e]<0)continue;let t=r[4*e],n=r[4*e+1],i=r[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))return{ok:!1,reason:`画の場に有限でない値がある`};let o=Math.hypot(t,n),s=Math.fround(i>0&&Number.isFinite(o/i)?Math.min(1,o/i):0);if(Ce[e]=s,cf(s,a.flowCoherence))Se[2*e]=ye.x,Se[2*e+1]=ye.y;else{let r=Math.atan2(n,t)/2;Se[2*e]=Math.cos(r),Se[2*e+1]=Math.sin(r)}}}let we=new Float32Array(7*d);for(let e=0;e<d;e+=1){let t=16*e,n=X[2*e],r=X[2*e+1],i=Math.hypot(n,r),a=i>0?-r/i:0,o=i>0?n/i:0,s=z[2*e]*a+z[2*e+1]*o,c=Math.fround(s),l=s-c;we[7*e]=c;for(let[n,r]of[[1,t+8],[4,t+12]]){let t=he[r],i=he[r+1],a=he[r+2];if(!Number.isFinite(t)||!Number.isFinite(i)||!Number.isFinite(a))return{ok:!1,reason:`画の場に有限でない値がある`};we[7*e+n]=t,we[7*e+n+1]=i+t*l,we[7*e+n+2]=a+2*l*i+t*l*l}}let Te={width:l,height:u,scale:n.scale,label:xe,dir:Se,coherence:Ce,strokeCoherence:be,strokeDir:X},Ee={...fe&&J?yh(Te,fe,J,_e,d):Te,strokeMoments:we};if(re){let e=re.cuts.map(e=>({...e}));re.raster.forEach((t,n)=>{he[16*(d+n)]>.5&&(e[t.ci].fallback=`crowded`)}),Ee.cuts=e}if(re&&ne&&a.strokeTCutProbe===!0){let e=new Int32Array(4*ge).fill(-1);if(ie){if(U=B(ie,l,u),U)return{ok:!1,reason:U};if(yield Sf(c,0,0,l,u,c.RGBA_INTEGER,c.INT,e),c.isContextLost())return{ok:!1,reason:j}}Ee.cutForbid=e,Ee.cutPoints=ne.map(e=>({tx:Array.from(e.tx),ty:Array.from(e.ty),lo:e.lo,hi:e.hi}))}return{ok:!0,field:Ee}}finally{if(!c.isContextLost()){c.disable(c.DEPTH_TEST),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindVertexArray(null);for(let e of D)c.deleteTexture(e);k&&c.deleteRenderbuffer(k);for(let e of A)e()}}}function*Dh(e,t,n,r,i,a,o,s,c,l,u,d){let f=Zd(u,r,i),p=new Float32Array(f+1);for(let e=0;e<=f;e+=1)p[e]=Qd(e,u);let m=new Int32Array(a).fill(r),h=new Int32Array(a).fill(i),g=new Int32Array(a).fill(-1),_=new Int32Array(a).fill(-1);for(let e=0;e<r*i;e+=1){let t=o[e];if(t<0)continue;let n=e%r,i=(e-n)/r;n<m[t]&&(m[t]=n),n>g[t]&&(g[t]=n),i<h[t]&&(h[t]=i),i>_[t]&&(_[t]=i)}let v=d(Om(e,e.R32F,f+1,1,e.RED,e.FLOAT,p)),y=d(Om(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),b=d(Om(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),x=d(Om(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null));e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.bindVertexArray(n);let S=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let n=Kf(e,t);return n===e.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${n.toString(16)})`},C=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},w=()=>e.drawArrays(e.TRIANGLES,0,3),T=S(y);if(T||(e.viewport(0,0,r,i),e.useProgram(t.vec.program),C(t.vec,0,`uProp`,s),C(t.vec,1,`uTan`,c),e.uniform1i(t.vec.loc(`uPW`),l),w(),T=S(x),T))return T;e.clearBufferfv(e.COLOR,0,new Float32Array([0,0,0,0]));for(let n=0;n<a;n+=1){let a=m[n],o=g[n],s=h[n],c=_[n];if(o<0)continue;let l=Math.max(0,a-f),u=Math.min(r-1,o+f);if(T=S(b),T||(e.viewport(l,s,u-l+1,c-s+1),e.useProgram(t.blurH.program),C(t.blurH,0,`uVec`,y),C(t.blurH,1,`uWeights`,v),e.uniform1i(t.blurH.loc(`uRadius`),f),e.uniform2i(t.blurH.loc(`uSize`),r,i),e.uniform1f(t.blurH.loc(`uK`),n),w(),T=S(x),T))return T;e.viewport(a,s,o-a+1,c-s+1),e.useProgram(t.blurV.program),C(t.blurV,0,`uVec`,y),C(t.blurV,1,`uH`,b),C(t.blurV,2,`uWeights`,v),e.uniform1i(t.blurV.loc(`uRadius`),f),e.uniform2i(t.blurV.loc(`uRows`),s,c),e.uniform1f(t.blurV.loc(`uK`),n),w()}e.viewport(0,0,r,i);let E=new Float32Array(4*r*i);if(yield Sf(e,0,0,r,i,e.RGBA,e.FLOAT,E),e.isContextLost())return`画の場の WebGL の context を失った`;let D=yield wf(e);return D===e.NO_ERROR?E:`画の場の WebGL の誤り(0x${D.toString(16)})`}var Oh=`
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,kh=[`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Oh}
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
${Oh}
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
${Oh}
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
}`];function Ah(e){let t=e.gl,n=kh.map(t=>bm(e,mm,t)),r=t.createFramebuffer();if(n.some(e=>e===null)||!r){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteFramebuffer(r),null}let[i,a,o]=n;return{squash:i,sample:a,hull:o,framebuffer:r}}function jh(e){return kf(Nh(e))}function Mh(e,t){let n={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return Hf(()=>zf(Nh(n),t),t)}function*Nh(e){try{let t=e.count>0?e.start[e.count]:0;if(t===0)return{ok:!0,s:new Float32Array,lift:new Float32Array,layer:new Int32Array(Math.max(0,e.count)),undetermined:0};let{width:n,height:r}=e.candidates;if(!(n>0&&r>0)||n>pm||r>pm)return{ok:!1,reason:`候補の場の大きさが扱えない(${n}×${r})`};if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Em();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let i=$;if(!i.stack&&(i.stack=wm(i,()=>Ah(i)),!i.stack))return{ok:!1,reason:`積みの shader が作れない`};let a=yield*Ph(i,i.stack,e,t);return i.gl.isContextLost()?(i.lost=!0,$===i&&($=null),{ok:!1,reason:`積みの WebGL の context を失った`}):a}catch(e){return{ok:!1,reason:`積みの計算に失敗した: ${String(e)}`}}}function*Ph(e,t,n,r){let{gl:i}=e,a=n.candidates,{width:o,height:s}=a,c=i.getParameter(i.MAX_TEXTURE_SIZE);if(o>c||s>c)return{ok:!1,reason:`候補の場が MAX_TEXTURE_SIZE(${c})を越える`};let l=Pp(n),u=Math.min(Jm,c),d=Math.ceil(r/u),f=l.nbr.length,p=Math.max(1,Math.ceil(f/u));if(d>c||p>c)return{ok:!1,reason:`積みの点が多すぎる(${r} 点・近い点 ${f})`};let m=new Float32Array(u*d*4),h=new Int32Array(u*d*4),g=new Int32Array(u*d*4);for(let e=0;e<n.count;e+=1){let t=n.start[e],r=n.start[e+1]-t,i=l.layer[e];for(let e=t;e<t+r;e+=1){let a=n.center[e*3+2],o=Number.isFinite(a);m[4*e]=n.center[e*3],m[4*e+1]=n.center[e*3+1],m[4*e+2]=o?a:0,m[4*e+3]=+!!o,h[4*e]=l.candPair[e],h[4*e+1]=l.candPx[e],h[4*e+2]=l.candPy[e],h[4*e+3]=i,g[4*e]=t,g[4*e+1]=r,g[4*e+2]=l.nbrStart[e],g[4*e+3]=l.nbrStart[e+1]-l.nbrStart[e]}}let _=new Int32Array(u*p);_.set(l.nbr);let v=[],y=e=>{if(!e)throw Error(`texture が作れない`);return v.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let c=y(Om(i,i.R32I,o,s,i.RED_INTEGER,i.INT,a.pair)),f=y(Om(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,m)),v=y(Om(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,h)),b=y(Om(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,g)),x=y(Om(i,i.R32I,u,p,i.RED_INTEGER,i.INT,_)),S=y(Om(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),C=y(Om(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),w=y(Om(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,t.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let T=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=Kf(i,e);return i.viewport(0,0,u,d),t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},E=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},D=()=>i.drawArrays(i.TRIANGLES,0,3),O=T(S);if(O)return{ok:!1,reason:O};if(i.useProgram(t.squash.program),E(t.squash,0,`uPtF`,f),E(t.squash,1,`uPtI`,v),E(t.squash,2,`uPair`,c),i.uniform1i(t.squash.loc(`uPW`),u),i.uniform1i(t.squash.loc(`uP`),r),i.uniform2i(t.squash.loc(`uSize`),o,s),i.uniform1f(t.squash.loc(`uScale`),a.scale),i.uniform1f(t.squash.loc(`uTwoR`),Number.isFinite(l.twoR)?l.twoR:0),i.uniform1f(t.squash.loc(`uQ`),l.q),i.uniform1i(t.squash.loc(`uWin`),Ip(l.twoR,a.scale)),D(),Number.isFinite(n.clearance))for(let e=1;e<=l.maxLayer;e+=1){if(O=T(w),O||(i.useProgram(t.sample.program),E(t.sample,0,`uPtF`,f),E(t.sample,1,`uPtI`,v),E(t.sample,2,`uPtJ`,b),E(t.sample,3,`uNbr`,x),E(t.sample,4,`uSL`,S),i.uniform1i(t.sample.loc(`uPW`),u),i.uniform1i(t.sample.loc(`uP`),r),i.uniform1i(t.sample.loc(`uLayer`),e),i.uniform1f(t.sample.loc(`uClear`),n.clearance),D(),O=T(C),O))return{ok:!1,reason:O};i.useProgram(t.hull.program),E(t.hull,0,`uPtI`,v),E(t.hull,1,`uPtJ`,b),E(t.hull,2,`uSL`,S),E(t.hull,3,`uSample`,w),i.uniform1i(t.hull.loc(`uPW`),u),i.uniform1i(t.hull.loc(`uP`),r),i.uniform1i(t.hull.loc(`uLayer`),e),D();let a=S;S=C,C=a}if(O=T(S),O)return{ok:!1,reason:O};let k=new Float32Array(u*d*4);if(yield Sf(i,0,0,u,d,i.RGBA,i.FLOAT,k),i.isContextLost())return{ok:!1,reason:`積みの WebGL の context を失った`};let A=yield wf(i);if(A!==i.NO_ERROR)return{ok:!1,reason:`積みの WebGL の誤り(0x${A.toString(16)})`};let j=new Float32Array(r),M=new Float32Array(r);for(let e=0;e<r;e+=1){let t=k[4*e],n=k[4*e+1];j[e]=Number.isFinite(t)?t:1,M[e]=Number.isFinite(n)&&n>0?n:0}for(let e=0;e<n.count;e+=1)n.start[e+1]<=n.start[e]||(M[n.start[e]]=0,M[n.start[e+1]-1]=0);return{ok:!0,s:j,lift:M,layer:l.layer,undetermined:l.undetermined}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of v)i.deleteTexture(e)}}}var Fh=null;async function Ih(e){let t=[];try{for(let n of e){if(n.signal?.aborted){n.reject(new Ef);continue}let e=Math.max(0,Math.floor(n.input.width)||0),r=Math.max(0,Math.floor(n.input.height)||0);if(e>pm||r>pm){n.resolve({ok:!1,reason:`raster が大きすぎる(${e}×${r})`});continue}let i=Rh();i.ok?t.push({e:n,made:i}):n.resolve({ok:!1,reason:i.reason})}let n=await Bf(t.map(({e,made:t})=>({job:Fl(e.input,e.opts,t.steps),signal:e.signal})));t.forEach(({e,made:t},r)=>{let i=n[r];i.ok?t.lost()?e.resolve({ok:!1,reason:`当てはめの WebGL の context を失った`}):e.resolve(i.value):e.reject(i.error)})}catch(e){for(let{e:n}of t)n.reject(e)}finally{for(let{made:e}of t)e.dispose()}}function Lh(e,t,n){return new Promise((r,i)=>{let a=Fh;if(!a){let e=[];a=e,Fh=e,Hf(async()=>{Fh===e&&(Fh=null),await Ih(e)}).catch(t=>{Fh===e&&(Fh=null);for(let n of e)n.reject(t)})}a.push({input:e,opts:t,signal:n,resolve:r,reject:i})})}function Rh(){let e;try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Em();if(typeof e==`string`)return{ok:!1,reason:e};$=e}if(e=$,!e.fit){let t=e;if(e.fit=wm(t,()=>Jp(t.gl,e=>bm(t,mm,e))),!e.fit)return{ok:!1,reason:`当てはめの shader が作れない`}}}catch(e){return{ok:!1,reason:`当てはめの WebGL の用意に失敗した: ${String(e)}`}}let t=e,n=t.fit;if(!n)return{ok:!1,reason:`当てはめの shader が無い`};let r;try{r=am(t.gl,n,t.vao)}catch(e){return{ok:!1,reason:`当てはめの kernels が作れない: ${String(e)}`}}return{ok:!0,kernels:r.kernels,steps:r.steps,dispose:r.dispose,lost:()=>t.gl.isContextLost()?(t.lost=!0,$===t&&($=null),!0):!1,work:r.work}}var zh=`#version 300 es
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
  ivec2 i = v / ${um};
  return i.x < uSize.x && i.y < uSize.y && texelFetch(uMask, i, 0).r != 0u;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 k = texelFetch(uDirQ, p, 0).xy;
  if (texelFetch(uMask, p, 0).r == 0u || (k.x == 0 && k.y == 0)) { o = vec4(-1.0, 0.0, 0.0, 1.0); return; }
  ivec2 c = p * ${um} + ${um/2};
  float sum = 0.0;
  for (int side = 0; side < 2; side++) {
    int sg = side == 0 ? 1 : -1;
    int n = 0;
    for (int m = 0; m < uMaxSteps; m++) {
      if (!inCell(c + sg * k * (n + 1))) break;
      n++;
    }
    sum += float(n) * ${cm.toFixed(2)} + ${(cm/2).toFixed(3)};
  }
  o = vec4(sum, 0.0, 0.0, 1.0);
}`;function Bh(e,t,n){return Hf(()=>zf(Vh(e,t),n),n)}function*Vh(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,across:new Float32Array};if(n>pm||r>pm)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};if(t.length<2*n*r)return{ok:!1,reason:`向きの場の大きさが mask と合わない`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Em();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let n=$;if(!n.across&&(n.across=bm(n,mm,zh),!n.across))return{ok:!1,reason:`横切る長さの shader が作れない`};let r=yield*Hh(n,n.across,e,t);return n.gl.isContextLost()?(n.lost=!0,$===n&&($=null),{ok:!1,reason:`横切る長さの WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`横切る長さの計算に失敗した: ${String(e)}`}}}function*Hh(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=[],l=e=>{if(!e)throw Error(`texture が作れない`);return c.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=a*o,c=new Uint8Array(s);for(let e=0;e<s;e+=1)c[e]=n.data[e]===0?0:1;let u=dm(n,r),d=l(Om(i,i.R8UI,a,o,i.RED_INTEGER,i.UNSIGNED_BYTE,c)),f=l(Om(i,i.RG32I,a,o,i.RG_INTEGER,i.INT,u)),p=l(Om(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,p,0);let m=Kf(i,p);if(m!==i.FRAMEBUFFER_COMPLETE)return{ok:!1,reason:`framebuffer が COMPLETE でない(0x${m.toString(16)})`};i.viewport(0,0,a,o),i.useProgram(t.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,d),i.uniform1i(t.loc(`uMask`),0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,f),i.uniform1i(t.loc(`uDirQ`),1),i.uniform2i(t.loc(`uSize`),a,o),i.uniform1i(t.loc(`uMaxSteps`),lm(a,o)),i.drawArrays(i.TRIANGLES,0,3);let h=new Float32Array(4*s);if(yield Sf(i,0,0,a,o,i.RGBA,i.FLOAT,h),i.isContextLost())return{ok:!1,reason:`横切る長さの WebGL の context を失った`};let g=yield wf(i);if(g!==i.NO_ERROR)return{ok:!1,reason:`横切る長さの WebGL の誤り(0x${g.toString(16)})`};let _=new Float32Array(s);for(let e=0;e<s;e+=1)_[e]=h[4*e];return{ok:!0,across:_}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of c)i.deleteTexture(e)}}}var Uh=/^[0-9a-f]{5}$/,Wh=/modif/i,Gh=e=>({ok:!1,reason:e}),Kh=e=>typeof e==`object`&&!!e&&!Array.isArray(e),qh=e=>{if(!Kh(e))return Gh(`not an object`);if(e.v!==1)return Gh(`v is not 1`);if(typeof e.cp!=`string`||!Uh.test(e.cp))return Gh(`cp is not 5 lowercase hex digits`);if(e.form!==`base`&&e.form!==`Insatsu`)return Gh(`bad form`);if(!Array.isArray(e.s)||e.s.length===0)return Gh(`s is not a non-empty array`);if(e.n!==e.s.length)return Gh(`n does not match s.length`);if(typeof e.license!=`string`)return Gh(`license is not a string`);if(!e.license.includes(`https://creativecommons.org/licenses/by-sa/3.0/`))return Gh(`license lacks the CC BY-SA 3.0 URI`);if(!e.license.includes(`KanjiVG, © Ulrich Apel, http://kanjivg.tagaini.net`))return Gh(`license lacks the KanjiVG attribution`);if(!Wh.test(e.license))return Gh(`license lacks the notice of modification`);let t=[];for(let n=0;n<e.s.length;n++){let r=e.s[n];if(!Kh(r))return Gh(`s[${n}] is not an object`);if(typeof r.t!=`string`)return Gh(`s[${n}].t is not a string`);let i=r.c;if(!Array.isArray(i))return Gh(`s[${n}].c is not an array`);if(i.length<8||(i.length-2)%6!=0)return Gh(`s[${n}].c length ${i.length} is not 2+6k (k>=1)`);if(!i.every(e=>typeof e==`number`&&Number.isInteger(e)))return Gh(`s[${n}].c has a non-integer`);t.push({t:r.t,c:[...i]})}return{ok:!0,char:{v:1,cp:e.cp,form:e.form,n:t.length,s:t,license:e.license}}},Jh=e=>{let t=[];for(let[n,r]of e)for(let e=n;e<=r;e++)t.push(e);return t},Yh=`r20260714`,Xh=e=>e>=65024&&e<=65039||e>=917760&&e<=917999,Zh;function Qh(e){Zh??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of Zh.segment(e)){let e=[...n].map(e=>e.codePointAt(0)).filter(e=>!Xh(e));e.length!==0&&t.push(e.length===1?e[0]:null)}return t}var $h=e=>e.toString(16).padStart(5,`0`),eg=(e,t)=>{try{return Promise.resolve(e(t))}catch(e){return Promise.reject(e)}};async function tg(e,t){try{let n=await eg(e,`${t}index.json`);if(!n.ok)return null;let r=await n.json();if(typeof r!=`object`||!r)return null;let i=r.ranges;if(!Array.isArray(i))return null;for(let e of i)if(!Array.isArray(e)||e.length!==2||!e.every(e=>Number.isSafeInteger(e)))return null;return new Set(Jh(i))}catch{return null}}async function ng(e,t,n){try{let r=await eg(e,`${t}${$h(n)}.json`);if(!r.ok)return`load-failed`;let i=qh(await r.json());return i.ok&&i.char.cp===$h(n)?i.char:`load-failed`}catch{return`load-failed`}}function rg(e,t=`./kanjivg/`){let n,r=new Map;return async i=>{let a=new Map;try{let o=[...new Set(i)],s=n??=tg(e,t),c=await s;c===null&&n===s&&(n=void 0),await Promise.all(o.map(async n=>{if(c===null){a.set(n,`load-failed`);return}if(!c.has(n)){a.set(n,`no-data`);return}let i=r.get(n);if(!i){let a=ng(e,t,n);i=a,r.set(n,a),a.then(e=>{e===`load-failed`&&r.get(n)===a&&r.delete(n)})}a.set(n,await i)}))}catch{}for(let e of i)a.has(e)||a.set(e,`load-failed`);return a}}var ig=127;function ag(e){return{inside:()=>!1,bounds:{x:0,y:0,w:0,h:0},mask:{width:0,height:0,scale:e,data:new Uint8Array},alphaGrid:{width:0,height:0,scale:e,alpha:new Uint8Array}}}function og(e,t){let n=e.canvas.width,r=e.canvas.height;if(n===0||r===0)return ag(t);let i=e.getImageData(0,0,n,r).data,a=new Uint8Array(n*r),o=new Uint8Array(n*r),s=n,c=r,l=-1,u=-1;for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;o[r]=i[r*4+3],o[r]<=ig||(a[r]=1,s=Math.min(s,t),c=Math.min(c,e),l=Math.max(l,t),u=Math.max(u,e))}let d=(e,a)=>{let o=Math.floor(e*t),s=Math.floor(a*t);return o<0||o>=n||s<0||s>=r?!1:i[(s*n+o)*4+3]>ig},f={width:n,height:r,scale:t,data:a},p={width:n,height:r,scale:t,alpha:o};return l<s||u<c?{inside:d,bounds:{x:0,y:0,w:0,h:0},mask:f,alphaGrid:p}:{inside:d,mask:f,alphaGrid:p,bounds:{x:s/t,y:c/t,w:(l-s+1)/t,h:(u-c+1)/t}}}function sg(){let e=document.createElement(`canvas`),t=document.documentElement?.lang;return t&&(e.lang=t),e}var cg;async function lg(e,t,n,r,i){cg??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let a=e.canvas.width,o=e.canvas.height,s=[],c=``;for(let{segment:l}of cg.segment(t)){await Af();let t=new Uint8Array(a*o),u=e.measureText(c).width;e.save(),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,a,o),e.restore(),e.fillText(l,n+u,r);let d=e.getImageData(0,0,a,o).data;for(let e=0;e<t.length;e+=1)d[e*4+3]>ig&&(t[e]=1);s.push({text:l,mask:{width:a,height:o,scale:i,data:t}}),c+=l}return s}async function ug(e,t,n,r){await document.fonts.load(t);let i=sg(),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)throw Error(`2D canvas context is unavailable`);a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`;let o=a.measureText(e),s=o.actualBoundingBoxLeft,c=o.actualBoundingBoxAscent,l=s+o.actualBoundingBoxRight,u=c+o.actualBoundingBoxDescent;if(l===0||u===0){let t=ag(n);return r?.glyphs===!0&&(cg??=new Intl.Segmenter(void 0,{granularity:`grapheme`}),t.glyphs=[...cg.segment(e)].map(({segment:e})=>({text:e,mask:{width:0,height:0,scale:n,data:new Uint8Array}}))),t}i.width=Math.ceil(l*n),i.height=Math.ceil(u*n),a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`,a.scale(n,n),a.fillText(e,s,c);let d=og(a,n);return r?.glyphs===!0&&(d.glyphs=await lg(a,e,s,c,n)),d}function dg(e,t,n,r=`machine`){let i=e.length,a=()=>({order:Int32Array.from({length:i},(e,t)=>t),starts:Int32Array.from({length:i+1},(e,t)=>t)});if(i<=1||!Number.isFinite(t)||!Number.isFinite(n)||!(n>0))return a();let o=Math.sin(t),s=Math.cos(t),c=Math.cos(t),l=-Math.sin(t),u=new Float64Array(i),d=1/0;for(let t=0;t<i;t+=1){let{a:n}=e[t];u[t]=o*n.x+s*n.y,u[t]<d&&(d=u[t])}if(!Number.isFinite(d))return a();let f=new Float64Array(i),p=new Float64Array(i),m=new Map,h=new Int32Array(i);for(let t=0;t<i;t+=1){let{a:r,b:i}=e[t],a=c*r.x+l*r.y,o=c*i.x+l*i.y;f[t]=Math.min(a,o),p[t]=Math.max(a,o);let s=Math.round((u[t]-d)/n);h[t]=s;let g=m.get(s);g?g.push(t):m.set(s,[t])}let g=Int32Array.from({length:i},(e,t)=>t),_=e=>{for(;g[e]!==e;)g[e]=g[g[e]],e=g[e];return e},v=Array.from({length:i},()=>[]),y=Array.from({length:i},()=>[]);for(let[e,t]of m){let n=m.get(e+1);if(n){for(let e of t)for(let t of n)if(f[e]<p[t]&&f[t]<p[e]){v[e].push(t),y[t].push(e);let n=_(e),r=_(t);n!==r&&(g[n]=r)}}}let b=new Map,x=[];for(let t=0;t<i;t+=1){let n=_(t),r=b.get(n);r||(r={members:[],x0:1/0,x1:-1/0,y0:1/0},b.set(n,r),x.push(r));let{a:i,b:a}=e[t];r.members.push(t),r.x0=Math.min(r.x0,i.x,a.x),r.x1=Math.max(r.x1,i.x,a.x),r.y0=Math.min(r.y0,i.y,a.y)}let S=x.length,C=Int32Array.from({length:S},(e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e};for(let e=0;e<S;e+=1)for(let t=e+1;t<S;t+=1){let n=x[e],r=x[t],[i,a]=n.x1-n.x0<=r.x1-r.x0?[n,r]:[r,n],o=(i.x0+i.x1)/2;if(o>=a.x0&&o<=a.x1){let n=w(e),r=w(t);n!==r&&(C[n]=r)}}let T=new Map;for(let e=0;e<S;e+=1){let t=w(e);T.set(t,Math.min(T.get(t)??1/0,x[e].x0))}let E=x.map((e,t)=>({c:e,p:t,g:w(t)}));E.sort((e,t)=>{if(e.g!==t.g){let n=T.get(e.g)-T.get(t.g);return n===0?e.g-t.g:n}return e.c.y0-t.c.y0||e.c.x0-t.c.x0||e.p-t.p});let D=pg(i,v,y),O=new Int32Array(i),k=[0],A=0;for(let{c:e}of E)for(let t of mg(e.members,D,h,v,y))A=fg(t,r,O,A),k.push(A);return{order:O,starts:Int32Array.from(k)}}function fg(e,t,n,r){let i=e.length;if(t===`hand`){let t=Math.floor((i-1)/2);for(let i=t;i>=0;--i)n[r++]=e[i];for(let a=t+1;a<i;a+=1)n[r++]=e[a]}else for(let t of e)n[r++]=t;return r}function pg(e,t,n){let r=new Int32Array(e).fill(-1),i=[],a=e=>n[e].length===1&&t[n[e][0]].length===1;for(let o=0;o<e;o+=1){if(r[o]>=0)continue;let e=o;for(;a(e);)e=n[e][0];let s=i.length,c=[],l=e;for(;r[l]=s,c.push(l),t[l].length===1;){let e=t[l][0];if(n[e].length!==1)break;l=e}i.push(c)}return{of:r,lines:i}}function mg(e,t,n,r,i){let a=[],o=new Set,s=[...new Set(e.map(e=>t.of[e]))],c=(e,n)=>i[e].some(e=>t.of[e]===n)||r[e].some(e=>t.of[e]===n),l=(e,n)=>{let r=t.lines[e];a.push(n===r[0]?r:[...r].reverse()),o.add(e)},u=e=>{let n=t.lines[e];return n.length===1?[n[0]]:[n[0],n[n.length-1]]},d=(e,t)=>{let r=e[0];for(let i of e){let e=Math.abs(n[i]-n[t]),a=Math.abs(n[r]-n[t]);(e<a||e===a&&i<r)&&(r=i)}return r},f=t.of[e[0]];for(l(f,e[0]);o.size<s.length;){let e=a[a.length-1],p=e[e.length-1],m=-1,h=-1;for(let e of t.lines[f])for(let n of[...i[e],...r[e]]){let e=t.of[n];if(e===f||o.has(e))continue;let r=d(u(e).filter(e=>c(e,f)),p);(m<0||r<h)&&(m=e,h=r)}if(m<0)for(let e of s){if(o.has(e))continue;let t=d(u(e),p);if(m<0){m=e,h=t;continue}let r=Math.abs(n[t]-n[p]),i=Math.abs(n[h]-n[p]);(r<i||r===i&&t<h)&&(m=e,h=t)}l(m,h),f=m}return a}var hg=1.5,gg=1-1e-9,_g=.5,vg=.05,yg=.02,bg=.1,xg=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);function Sg(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(n+l*o),t-(r+l*s))}function Cg(e,t){let n=(e,t)=>e.x===t.x&&e.y===t.y;if(n(e.a,t.a)||n(e.a,t.b)||n(e.b,t.a)||n(e.b,t.b))return!1;let r=xg(t.a.x,t.a.y,t.b.x,t.b.y,e.a.x,e.a.y),i=xg(t.a.x,t.a.y,t.b.x,t.b.y,e.b.x,e.b.y),a=xg(e.a.x,e.a.y,e.b.x,e.b.y,t.a.x,t.a.y),o=xg(e.a.x,e.a.y,e.b.x,e.b.y,t.b.x,t.b.y);if((r>0&&i<0||r<0&&i>0)&&(a>0&&o<0||a<0&&o>0))return!0;let s=1e-9,c=(e,t,n,r)=>Math.abs(r)<=s&&Math.min(t.x,n.x)-s<=e.x&&e.x<=Math.max(t.x,n.x)+s&&Math.min(t.y,n.y)-s<=e.y&&e.y<=Math.max(t.y,n.y)+s;return c(e.a,t.a,t.b,r)||c(e.b,t.a,t.b,i)||c(t.a,e.a,e.b,a)||c(t.b,e.a,e.b,o)}function wg(e,t){return Cg(e,t)?0:Math.min(Sg(e.a.x,e.a.y,t.a.x,t.a.y,t.b.x,t.b.y),Sg(e.b.x,e.b.y,t.a.x,t.a.y,t.b.x,t.b.y),Sg(t.a.x,t.a.y,e.a.x,e.a.y,e.b.x,e.b.y),Sg(t.b.x,t.b.y,e.a.x,e.a.y,e.b.x,e.b.y))}var Tg=class{cell;gw;gh;cells;mark=[];stamp=0;constructor(e,t,n){this.cell=e,this.gw=t,this.gh=n,this.cells=Array.from({length:t*n},()=>[])}ix(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gw?this.gw-1:t}iy(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gh?this.gh-1:t}add(e,t,n,r,i){let a=this.ix(t),o=this.ix(r),s=this.iy(n),c=this.iy(i);for(let t=s;t<=c;t+=1)for(let n=a;n<=o;n+=1)this.cells[t*this.gw+n].push(e)}some(e,t,n,r,i){this.stamp+=1;let a=this.ix(e),o=this.ix(n),s=this.iy(t),c=this.iy(r);for(let e=s;e<=c;e+=1)for(let t=a;t<=o;t+=1)for(let n of this.cells[e*this.gw+t])if(this.mark[n]!==this.stamp&&(this.mark[n]=this.stamp,i(n)))return!0;return!1}};function Eg(e,t){let n=e.length,r=new Uint8Array(n);r[0]=1,r[n-1]=1;let i=[[0,n-1]];for(;i.length>0;){let[n,a]=i.pop(),o=-1,s=-1;for(let t=n+1;t<a;t+=1){let r=Sg(e[t].x,e[t].y,e[n].x,e[n].y,e[a].x,e[a].y);r>s&&(s=r,o=t)}o>=0&&s>t&&(r[o]=1,i.push([o,a],[n,o]))}let a=[];for(let e=0;e<n;e+=1)r[e]&&a.push(e);return a}var Dg=()=>({stitches:[],order:new Int32Array,starts:Int32Array.of(0)});function Og(e,t,n){let{width:r,height:i,scale:a,data:o}=e,s=n.pitch;if(!(s>0)||!Number.isFinite(s)||!(r>0)||!(i>0)||!(a>0)||!Number.isFinite(a))return Dg();let c=n.strokes;return c===void 0?Pg(e,t,n,e=>o[e]===1,{x0:0,y0:0,x1:r-1,y1:i-1},null,!1,null):jg((n.only?[n.only]:kg(e,n)).map(r=>Ag(e,t,n,c,r)),n.strokePhase!==void 0)}function kg(e,t){let{width:n,height:r,data:i}=e,a=t.strokes;if(a===void 0)return[];let o=t.hidden,s=new Map,c=(e,t,n)=>{let r=s.get(e);r===void 0?s.set(e,{x0:t,y0:n,x1:t,y1:n}):(t<r.x0&&(r.x0=t),t>r.x1&&(r.x1=t),r.y1=n)};for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;if(i[r]!==1)continue;let s=a[r];if(s>=0&&c(s,t,e),o!==void 0){let n=o[r];n>=0&&n!==s&&c(n,t,e)}}return[...s.keys()].sort((e,t)=>e-t).map(e=>({stroke:e,box:s.get(e)}))}function Ag(e,t,n,r,i){let{data:a}=e,o=n.hidden,s=n.hiddenDir,c=n.strokePhase,l=i.stroke,u=i.box,d=o===void 0?e=>a[e]===1&&r[e]===l:e=>a[e]===1&&(r[e]===l||o[e]===l),f=o!==void 0&&s!==void 0?e=>a[e]===1&&o[e]===l:null,p=c&&n.strokeDir?Ng(e,t,n,c,n.strokeDir,r,o,l,u):null,m=Pg(e,t,n,d,u,f===null?null:{dir:s,at:f},!0,p),h={...m,strokeOf:new Int32Array(m.stitches.length).fill(l)};return c&&(h.stitchKind=m.stitchKind??new Uint8Array(m.stitches.length),h.lattices=p?[p.lattice]:[]),h}function jg(e,t){if(e.length===0)return{...Dg(),strokeOf:new Int32Array,...t?{stitchKind:new Uint8Array,lattices:[]}:{}};let n=[],r=[],i=[0],a=[],o=[],s=[];for(let c of e){let e=n.length;for(let e=0;e<c.stitches.length;e+=1)n.push(c.stitches[e]),a.push(c.strokeOf?c.strokeOf[e]:-1);if(t){for(let e=0;e<c.stitches.length;e+=1)o.push(c.stitchKind?c.stitchKind[e]:0);c.lattices&&s.push(...c.lattices)}for(let t=0;t<c.order.length;t+=1)r.push(c.order[t]+e);for(let t=1;t<c.starts.length;t+=1)i.push(c.starts[t]+e)}let c={stitches:n,order:Int32Array.from(r),starts:Int32Array.from(i),strokeOf:Int32Array.from(a)};return t&&(c.stitchKind=Uint8Array.from(o),c.lattices=s),c}var Mg=e=>Number.isFinite(e)?e:NaN;function Ng(e,t,n,r,i,a,o,s,c){let{width:l,scale:u,data:d}=e;if(2*s+1>=i.length)return null;let f=i[2*s],p=i[2*s+1],m=Math.hypot(f,p);if(!(m>0)||!Number.isFinite(m))return null;let h={x:f/m,y:p/m},g={x:-h.y,y:h.x},_=-1,v=NaN,y=NaN;for(let e=c.y0;e<=c.y1;e+=1)for(let n=c.x0;n<=c.x1;n+=1){let r=e*l+n;if(d[r]!==1)continue;if(o!==void 0&&o[r]===s)return null;if(a[r]!==s)continue;if(n>=t.width||e>=t.height)return null;let i=2*(e*t.width+n),c=t.dir[i],u=t.dir[i+1];if(_<0){_=r,v=c,y=u;let e=Math.hypot(c,u);if(!(e>0)||!Number.isFinite(e)||Math.abs(c/e*g.x+u/e*g.y)>1e-6)return null}else if(!Object.is(c,v)||!Object.is(u,y))return null}if(_<0)return null;let b=n.pitch,x=r.edgeInset,S=r.spread,C=r.moments,w=7*s,T=e=>{if(w+6>=C.length)return null;let t=Mg(C[w]),n=w+(e>0?4:1),r=Mg(C[n]),i=Mg(C[n+1]),a=Mg(C[n+2]);if(!(r>0))return null;let o=i/r;if(!(Math.sqrt(Math.max(0,a/r-o*o))<=S*b))return null;let s=t+o-e*.5/u+e*x*b;return Number.isFinite(s)?{N:r,c:s}:null},E=T(1),D=T(-1),O=NaN,k=b;if(E&&D){let e=D.c-E.c;if(e>0){let t=e/Math.ceil(e/b);t>0&&Number.isFinite(t)&&1-t/b<=r.stretch&&(O=E.c,k=t)}}if(!Number.isFinite(O)&&(E||D)&&(O=(E&&D?E.N>=D.N?E:D:E??D).c),!Number.isFinite(O)){let e=_%l,t=(_-e)/l;O=(e+.5)/u*g.x+(t+.5)/u*g.y}return{lattice:{stroke:s,nx:g.x,ny:g.y,c0:O,pitch:k},d:h,phase:r}}function Pg(e,t,n,r,i,a,o,s){let{width:c,height:l,scale:u}=e,d=n.pitch,f=s?s.lattice.pitch:d,p=n.style??`machine`,m=n.step>0&&Number.isFinite(n.step)?n.step:.5,h=n.tol>0?n.tol:0,g=n.stop*d>0?n.stop*d:0,_=n.turn,v=n.split>=0?n.split*d:n.split<0?0:1/0,y=Number.isFinite(n.angle)?{x:Math.cos(n.angle),y:-Math.sin(n.angle)}:{x:1,y:0},b=(e,t)=>{let n=Math.floor(e*u),i=Math.floor(t*u);return n>=0&&n<c&&i>=0&&i<l&&r(i*c+n)},x=s?s.d:null,S=(e,n,i)=>{if(x!==null)return x;let s=Math.floor(e*u),d=Math.floor(n*u);if(o&&!(s>=0&&s<c&&d>=0&&d<l&&s<t.width&&d<t.height&&r(d*c+s)))return i;if(s>=0&&s<t.width&&d>=0&&d<t.height){let e=2*(d*t.width+s),n=a!==null&&s<c&&d<l&&a.at(d*c+s)?a.dir:t.dir,r=n[e],i=n[e+1],o=Math.hypot(r,i);if(o>0&&Number.isFinite(o))return{x:r/o,y:i/o}}return y},C=(e,t)=>e.x*t.x+e.y*t.y<0?{x:-e.x,y:-e.y}:e,w=c/u,T=l/u,E=f,D=Math.max(1,Math.min(4096,Math.ceil(w/E)+1)),O=Math.max(1,Math.min(4096,Math.ceil(T/E)+1)),k=new Tg(Math.max(E,w/D,T/O),D,O),A=[],j=[],M=[],N=+!!s,P=e=>{let t=A.length;return A.push(e),j.push(-1),M.push(N),k.add(t,Math.min(e.a.x,e.b.x),Math.min(e.a.y,e.b.y),Math.max(e.a.x,e.b.x),Math.max(e.a.y,e.b.y)),t},F=(e,t,n)=>k.some(e-n,t-n,e+n,t+n,r=>{let{a:i,b:a}=A[r];return Sg(e,t,i.x,i.y,a.x,a.y)<n}),I=(e,t)=>{let n=Math.hypot(t.x-e.x,t.y-e.y);if(!(n>0))return!1;let r=Math.ceil(n/m);for(let n=1;n<r;n+=1){let i=n/r;if(!b(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i))return!1}let i={a:e,b:t},a=1e-9;return!k.some(Math.min(e.x,t.x)-a,Math.min(e.y,t.y)-a,Math.max(e.x,t.x)+a,Math.max(e.y,t.y)+a,e=>Cg(i,A[e]))},L=Math.ceil(4*(w+T)/m)+16,R=Math.PI/2*g+2*m,z=new Tg(k.cell,D,O),ee=[],B=[],V=[],H=(e,t)=>{let n=B.length;B.push(e),V.push(t);let r=Math.min(D-1,Math.max(0,Math.floor(e.x/z.cell))),i=Math.min(O-1,Math.max(0,Math.floor(e.y/z.cell)));z.cells[i*D+r].push(n),ee.push(i*D+r)},te=()=>{for(let e of ee)z.cells[e].length=0;ee.length=0,B.length=0,V.length=0},U=(e,t)=>z.some(e.x-g,e.y-g,e.x+g,e.y+g,n=>{if(Math.abs(V[n]-t)<=R)return!1;let r=B[n];return Math.hypot(r.x-e.x,r.y-e.y)<g}),ne=(e,t,n)=>{let r={x:n*t.x,y:n*t.y},i=[],a=e,o=r;for(let e=0;e<L;e+=1){let t=C(S(a.x,a.y,o),o),s=a.x+.5*m*t.x,c=a.y+.5*m*t.y,l=C(S(s,c,t),t),u=Math.max(-1,Math.min(1,l.x*r.x+l.y*r.y));if(Math.acos(u)>_)break;let d={x:a.x+m*l.x,y:a.y+m*l.y};if(!b(d.x,d.y)){let e=0,t=1;for(let n=0;n<64&&(t-e)*m>h;n+=1){let n=(e+t)/2;b(a.x+m*l.x*n,a.y+m*l.y*n)?e=n:t=n}e>0&&i.push({x:a.x+m*l.x*e,y:a.y+m*l.y*e});break}let f=n*(e+1)*m;if(g>0&&(F(d.x,d.y,g)||U(d,f)))break;i.push(d),H(d,f),a=d,o=l}return i},re=[],ie=(e,t)=>{let n=A[e],r=hg*f;return k.some(Math.min(n.a.x,n.b.x)-r,Math.min(n.a.y,n.b.y)-r,Math.max(n.a.x,n.b.x)+r,Math.max(n.a.y,n.b.y)+r,i=>i!==e&&j[i]===t&&wg(n,A[i])<=r)},ae=(e,t)=>{let n=re.length-1,r=e;t||n<0?n=-1:ie(e[0],n)||(ie(e[e.length-1],n)?r=[...e].reverse():n=-1),n<0&&(re.push([]),n=re.length-1);for(let e of r)j[e]=n,re[n].push(e)},oe=(e,t)=>{let r=S(e.x,e.y,y);H(e,0);let i=ne(e,r,1),a=ne(e,r,-1);te();let o=[...a.reverse(),e,...i];if(o.length<2)return[];let s=o.length,c,l=I(o[0],o[s-1]);if(l)c=[[0,s-1]];else if(Number.isFinite(v)){let e=Eg(o,v);c=e.slice(1).map((t,n)=>[e[n],t])}else c=[];let u=[],d=[],f=t,p=()=>{d.length!==0&&(ae(d,f),f=!1,d=[])};for(let[e,t]of c){let r=o[e],i=o[t];if(Math.hypot(i.x-r.x,i.y-r.y)<n.minLen||!(l||I(r,i))){p();continue}let a=P({a:r,b:i});u.push(a),d.push(a)}return p(),u};function*W(e,t,n){let r=(e.length-1)/2,i=[...e.keys()].sort((e,t)=>Math.abs(e-r)-Math.abs(t-r)||e-t);for(let r of i){let{a:i,b:a}=A[e[r]],o=Math.hypot(a.x-i.x,a.y-i.y),s=-(a.y-i.y)/o,c=(a.x-i.x)/o,l=n?s*n.x+c*n.y<0?-1:1:t;s*=l,c*=l;let u=Math.max(m,o/64),d=Math.floor(o/2/u);for(let e=0;e<=2*d;e+=1){let t=.5+(e%2==1?1:-1)*Math.ceil(e/2)*u/o,n={x:i.x+(a.x-i.x)*t,y:i.y+(a.y-i.y)*t};yield{c:K({x:n.x+f*s,y:n.y+f*c}),base:n}}}}let se=e=>b(e.x,e.y)&&!F(e.x,e.y,f*gg),G=s?s.lattice:null,K=e=>{if(G===null)return e;let t=e.x*G.nx+e.y*G.ny,n=G.c0+Math.round((t-G.c0)/G.pitch)*G.pitch-t;return{x:e.x+n*G.nx,y:e.y+n*G.ny}},ce=(e,t,n)=>{let r=e,i=null,a=0,o=n;for(;;){let e=[],n=null;for(let{c:a,base:s}of W(r,t,i))if(se(a)&&(e=oe(a,o),e.length>0)){n={x:a.x-s.x,y:a.y-s.y};break}if(e.length===0)return a;o=!1,a+=e.length,r=e,i=n}};function le(t){let n=t.lattice,a=n.nx,o=n.ny,s=1/0,f=-1/0;for(let e=0;e<A.length;e+=1){if(M[e]!==1)continue;let{a:t,b:n}=A[e],r=t.x*a+t.y*o,i=n.x*a+n.y*o;s=Math.min(s,r,i),f=Math.max(f,r,i)}if(!(f>=s))return;let p=t.phase.tipGap*d,m=t.phase.edgeInset*d,_=t.phase.tipStop*d;if(!(p>=0)||!Number.isFinite(m))return;let v=.5*d,y=Math.min(3*d,w+T),x=(t,n)=>{let r=Math.floor(t*u),i=Math.floor(n*u);return!(r>=0&&r<c&&i>=0&&i<l&&e.data[i*c+r]===1)},S=g;N=3;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=(t+.5)/u,i=(e+.5)/u,l=n*a+i*o,d=l>f+v?1:l<s-v?-1:0;if(d===0||F(n,i,p))continue;let C=NaN;for(let e=vg;e<=y;e+=vg){let t=n+d*e*a,r=i+d*e*o;if(!b(t,r)){x(t,r)&&(C=e);break}}if(!Number.isFinite(C))continue;let w=C-vg,T=C;for(let e=0;e<64&&T-w>Math.max(h,1e-9);e+=1){let e=(w+T)/2;b(n+d*e*a,i+d*e*o)?w=e:T=e}let E=!1;for(let e=vg;e<=y;e+=vg){let t=n-d*e*a,r=i-d*e*o;if(!b(t,r))break;if(F(t,r,yg)){E=!0;break}}if(!E)continue;let D=d>0?f:s,O=l+d*T;g=_>0?_:0;for(let e=0;;e+=1){let t=O-d*(m+e*bg);if(!(d*(t-D)>=v))break;let r={x:n+(t-l)*a,y:i+(t-l)*o};if(b(r.x,r.y)&&oe(r,!0).length>0)break}g=S}}let q=s?_g:gg;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=K({x:(t+.5)/u,y:(e+.5)/u});if(s&&!b(n.x,n.y)||F(n.x,n.y,f*q))continue;let i=oe(n,!0);i.length!==0&&ce(i,-1,ce(i,1,!1)>0)}if(s){N=2;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n={x:(t+.5)/u,y:(e+.5)/u};F(n.x,n.y,d*gg)||oe(n,!0)}s.phase.tipFill&&le(s)}let ue=new Int32Array(A.length),de=[0],fe=0;for(let e of re)fe=fg(e,p,ue,fe),de.push(fe);let J={stitches:A,order:ue,starts:Int32Array.from(de)};return s&&(J.stitchKind=Uint8Array.from(M)),J}function Fg(e,t,n,r,i,a,o){let s={x:e*n.x,y:e*n.y},c=-1/0,l=1/0;for(let[e,n,u,d]of[[s.x,t.x,r,a],[s.y,t.y,i,o]]){if(Math.abs(n)<1e-15){if(e<u||e>d)return;continue}let t=(u-e)/n,r=(d-e)/n;c=Math.max(c,Math.min(t,r)),l=Math.min(l,Math.max(t,r))}return l>c?{lo:c,hi:l}:void 0}function Ig(e,t){let{bounds:n}=e;if(!(n.w>0)||!(n.h>0))return[];let r=t.angle,i=t.pitch,a=t.phase,o=t.step>0?t.step:.5,s=Math.max(0,t.tol),c={x:Math.cos(r),y:-Math.sin(r)},l={x:Math.sin(r),y:Math.cos(r)},u=n.x,d=n.y,f=u+n.w,p=d+n.h;if(!(i>0)||!Number.isFinite(i))return[];let m=[l.x*u+l.y*d,l.x*f+l.y*d,l.x*u+l.y*p,l.x*f+l.y*p],h=Math.min(...m),g=Math.max(...m),_=Math.ceil((h-a)/i),v=Math.floor((g-a)/i),y=[],b=(e,t)=>({x:e*l.x+t*c.x,y:e*l.y+t*c.y});for(let n=_;n<=v;n++){let r=a+n*i,m=Fg(r,c,l,u,d,f,p);if(!m)continue;let h=m.hi-m.lo,g=Math.max(1,Math.ceil(h/o)),_=h/g,v=[],x=m.lo,S=b(r,x),C=e.inside(S.x,S.y),w=C?m.lo:void 0;for(let t=1;t<=g;t++){let n=t===g?m.hi:m.lo+t*_,i=b(r,n),a=e.inside(i.x,i.y);if(a!==C){let t=x,i=n,o=C,c=s>0?2*s:2**-52*Math.max(1,Math.abs(t),Math.abs(i));for(;i-t>c;){let n=(t+i)/2;if(n===t||n===i)break;let a=b(r,n);e.inside(a.x,a.y)===o?t=n:i=n}let l=(t+i)/2;a?w=l:w!==void 0&&(l>w&&v.push({lo:w,hi:l}),w=void 0)}x=n,C=a}w!==void 0&&m.hi>w&&v.push({lo:w,hi:m.hi});let T=[];for(let e of v){let n=T[T.length-1];n&&e.lo-n.hi<t.mergeGap?n.hi=e.hi:T.push({...e})}for(let e of T)e.hi-e.lo<t.minLen||y.push({a:b(r,e.lo),b:b(r,e.hi)})}return y}var Lg=32768;function Rg(e){return Math.floor(e.points.length/2)}function zg(e,t){let n=[];for(let t=0;t+1<e.length;t+=2){let r=e[t],i=e[t+1],a=n.length;a>=2&&n[a-2]===r&&n[a-1]===i||n.push(r,i)}if(t&&n.length>=4){let e=n.length;n[e-2]===n[0]&&n[e-1]===n[1]&&(n.length-=2)}if(!t||n.length===0)return n;let r=0,i=n.length/2;for(let e=0;e<i;e++){let t=(e+1)%i;r+=n[2*e]*n[2*t+1]-n[2*t]*n[2*e+1]}if(r<0){let e=[];for(let t=i-1;t>=0;t--)e.push(n[2*t],n[2*t+1]);n.splice(0,n.length,...e)}let a=0;for(let e=1;e<i;e++){let t=n[2*e+1],r=n[2*a+1];(t<r||t===r&&n[2*e]<n[2*a])&&(a=e)}if(a===0)return n;let o=[];for(let e=0;e<i;e++){let t=(a+e)%i;o.push(n[2*t],n[2*t+1])}return o}function Bg(e){let t=1/0,n=1/0;for(let r=0;r+1<e.length;r+=2)t=Math.min(t,e[r]),n=Math.min(n,e[r+1]);return[t,n,e.length>=2?e[1]:1/0,e.length>=2?e[0]:1/0]}function Vg(e,t){for(let n=0;n<e.key.length;n++){let r=e.key[n]-t.key[n];if(r!==0&&!Number.isNaN(r))return r}return e.inputIndex-t.inputIndex}function Hg(e,t){let n=e.map((e,t)=>{let n=zg(e.points,e.closed);return{line:{points:n,closed:e.closed},inputIndex:t,hole:e.hole===!0,parent:e.parent,key:Bg(n)}});if(t===`document`)return n.map(e=>e.line);let r=n.filter(e=>!e.hole).sort(Vg),i=[],a=new Set;for(let e of r){i.push(e.line);let t=n.filter(t=>t.hole&&t.parent===e.inputIndex).sort(Vg);for(let e of t)a.add(e.inputIndex),i.push(e.line)}let o=n.filter(e=>e.hole&&!a.has(e.inputIndex)).sort(Vg);for(let e of o)i.push(e.line);return i}function Ug(e){let t=[],n=[];for(let r=0;r+1<e.points.length;r+=2)t.push(e.points[r]),n.push(e.points[r+1]);e.closed&&t.length>0&&(t.push(t[0]),n.push(n[0]));let r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e]-t[e-1],n[e]-n[e-1]));return{xs:t,ys:n,cumulative:r,length:r[r.length-1]??0}}function Wg(e,t,n){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let r=n.segment;for(;r<e.cumulative.length-1&&e.cumulative[r]<t;)r++;n.segment=r;let i=e.cumulative[r]-e.cumulative[r-1],a=i>0?(t-e.cumulative[r-1])/i:0;return{x:e.xs[r-1]+a*(e.xs[r]-e.xs[r-1]),y:e.ys[r-1]+a*(e.ys[r]-e.ys[r-1])}}function Gg(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<t?r=n+1:i=n}return r}function Kg(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<=t?r=n+1:i=n}return r}function qg(e,t){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let n=Math.max(1,Gg(e.cumulative,t)),r=e.cumulative[n]-e.cumulative[n-1],i=r>0?(t-e.cumulative[n-1])/r:0;return{x:e.xs[n-1]+i*(e.xs[n]-e.xs[n-1]),y:e.ys[n-1]+i*(e.ys[n]-e.ys[n-1])}}function Jg(e,t,n,r){let i=Rg(e),a={x:t.xs[n],y:t.ys[n]},o,s;if(r===0){let r=e.closed?(n-1+i)%i:n-1,a=e.closed?(n+1)%i:n+1;o={x:t.xs[r],y:t.ys[r]},s={x:t.xs[a],y:t.ys[a]}}else if(e.closed){let e=e=>(e%t.length+t.length)%t.length,i=t.cumulative[n];o=qg(t,e(i-r)),s=qg(t,e(i+r))}else{let e=t.cumulative[n];o=qg(t,Math.max(0,e-r)),s=qg(t,Math.min(t.length,e+r))}let c=a.x-o.x,l=a.y-o.y,u=s.x-a.x,d=s.y-a.y;return c===0&&l===0||u===0&&d===0?0:Math.atan2(Math.abs(c*d-l*u),c*u+l*d)*180/Math.PI}function Yg(e,t,n){if(Number.isNaN(t)||t>=180)return[];let r=Ug(e),i=Rg(e),a=Number.isNaN(n)||n<0?0:n,o=+!e.closed,s=e.closed?i:Math.max(1,i-1),c=[];for(let n=o;n<s;n++){let i=Jg(e,r,n,a);i>t&&c.push({vertex:n,angle:i})}c.sort((e,t)=>t.angle-e.angle||e.vertex-t.vertex);let l=new Int32Array(i+1),u=e=>{for(let t=e+1;t<l.length;t+=t&-t)l[t]++},d=e=>{let t=0;for(let n=e;n>0;n-=n&-n)t+=l[n];return t},f=(e,t)=>e<t&&d(t)>d(e),p=r.cumulative,m=[];for(let t of c){let n=p[t.vertex],o=f(Kg(p,n-a,i),Gg(p,n+a,i));if(!o&&e.closed){let e=r.length-a,t=Gg(p,n-e,i),s=Kg(p,n+e,i);o=f(0,t)||f(s,i)}o||(m.push(t.vertex),u(t.vertex))}return m.sort((e,t)=>e-t)}function Xg(e,t,n,r,i,a){if(a.left<=0){a.capped=!0;return}--a.left;let o=Wg(t,r,n),s=Wg(t,i,n);(s.x!==o.x||s.y!==o.y)&&[o.x,o.y,s.x,s.y].every(Number.isFinite)&&e.push({a:o,b:s})}function Zg(e,t,n,r){let i=Rg(e),a=[t.xs[n]],o=[t.ys[n]],s=n;do s=e.closed?(s+1)%i:s+1,a.push(t.xs[s]),o.push(t.ys[s]);while(s!==r);let c=[0];for(let e=1;e<a.length;e++)c.push(c[e-1]+Math.hypot(a[e]-a[e-1],o[e]-o[e-1]));return{xs:a,ys:o,cumulative:c,length:c[c.length-1]??0}}function Qg(e){let t=e.length;for(let n=0;n<e.xs.length;n+=1)t=Math.max(t,Math.abs(e.xs[n]),Math.abs(e.ys[n]));return Number.isFinite(t)?t*2**-40:0}function $g(e,t,n,r,i,a){if(!(n>0))return;let o={segment:1},s=t.length,c=n<1/0?Qg(t):0;n<c&&s>0&&(a.widened=!0);let l=Math.max(n,c);if(l!==1/0||r!==1/0){if(l===1/0){if(!i)Xg(e,t,o,0,s,a);else if(r===0)for(let n=0;n<3&&!a.capped;n++)Xg(e,t,o,n*s/3,n===2?s:(n+1)*s/3,a)}else if(r===1/0)i||Xg(e,t,o,0,s,a);else if(i){let n=Math.max(r===0?3:1,Math.round(s/(l+r)));for(let i=0;i<n&&!a.capped;i++){let c=i*s/n;Xg(e,t,o,c,r===0?i===n-1?s:(i+1)*s/n:c+l*s/(n*(l+r)),a)}}else{let n=Math.max(1,Math.round((s+r)/(l+r)));if(r===0)for(let r=0;r<n&&!a.capped;r++)Xg(e,t,o,r*s/n,r===n-1?s:(r+1)*s/n,a);else{let i=s/(n*l+(n-1)*r);for(let c=0;c<n&&!a.capped;c++){let u=c===0?0:c*(l+r)*i;Xg(e,t,o,u,c===n-1?s:u+l*i,a)}}}}}function e_(e,t,n,r,i){let a=[],o=[0],s=Number.isNaN(n)||n<0?0:n,c=Number.isNaN(r)||r<0?0:r,l={left:Lg,capped:!1,widened:!1};for(let n of e){if(l.capped)break;let e=Ug(n),r=e.length,u=a.length;if(i!==void 0&&r>0&&r>=c&&t>0){let r=Yg(n,i.threshold,i.window);if(n.closed&&r.length===0)$g(a,e,t,s,!0,l);else if(n.closed&&r.length===1){let i=r[0];$g(a,Zg(n,e,i,i),t,s,!0,l)}else{let i=n.closed?[...r,r[0]]:[0,...r,Rg(n)-1];for(let r=0;r+1<i.length;r++)$g(a,Zg(n,e,i[r],i[r+1]),t,s,!1,l)}}else r>0&&r>=c&&t>0&&$g(a,e,t,s,n.closed,l);a.length>u&&o.push(a.length)}let u={stitches:a,order:Array.from({length:a.length},(e,t)=>t),starts:o};return l.capped&&(u.capped=!0),l.widened&&(u.widened=!0),u}var t_=127.5;function n_(e){try{return r_(e)}catch{return[]}}function r_(e){let t=e.width,n=e.height,r=e.scale,i=e.alpha;if(!Number.isSafeInteger(t)||!Number.isSafeInteger(n)||t<=0||n<=0||!Number.isFinite(r)||r<=0||!(i instanceof Uint8Array)||i.length!==t*n)return[];let a=(e,r)=>e<0||r<0||e>=t||r>=n?0:i[r*t+e],o=t+1,s=o*(n+2),c=t+2,l=s+c*(n+1),u=new Int32Array(l),d=new Float64Array(l),f=new Float64Array(l);u.fill(-1);let p=(e,t)=>(t+1)*o+e+1,m=(e,t)=>s+(t+1)*c+e+1,h=(e,t,n,i,a)=>{let o=(t_-i)/(a-i);d[e]=(t+o+.5)/r,f[e]=(n+.5)/r},g=(e,t,n,i,a)=>{let o=(t_-i)/(a-i);d[e]=(t+.5)/r,f[e]=(n+o+.5)/r};for(let e=-1;e<n;e+=1)for(let n=-1;n<t;n+=1){let t=a(n,e),r=a(n+1,e),i=a(n+1,e+1),o=a(n,e+1),s=(t>=128?8:0)|(r>=128?4:0)|(i>=128?2:0)|o>=128;if(s===0||s===15)continue;let c=p(n,e),l=m(n+1,e),d=p(n,e+1),f=m(n,e);t>=128!=r>=128&&h(c,n,e,t,r),r>=128!=i>=128&&g(l,n+1,e,r,i),o>=128!=i>=128&&h(d,n,e+1,o,i),t>=128!=o>=128&&g(f,n,e,t,o);let _=(e,t)=>{u[e]=t};switch(s){case 1:_(f,d);break;case 2:_(d,l);break;case 3:_(f,l);break;case 4:_(l,c);break;case 5:t+r+i+o>=510?(_(f,c),_(l,d)):(_(f,d),_(l,c));break;case 6:_(d,c);break;case 7:_(f,c);break;case 8:_(c,f);break;case 9:_(c,d);break;case 10:t+r+i+o>=510?(_(c,l),_(d,f)):(_(c,f),_(d,l));break;case 11:_(c,l);break;case 12:_(l,f);break;case 13:_(l,d);break;case 14:_(d,f)}}let _=new Uint8Array(l),v=[];for(let e=0;e<l;e+=1){if(u[e]<0||_[e]!==0)continue;let t=[],n=e;for(;n>=0&&_[n]===0;)_[n]=1,t.push(n),n=u[n];if(n!==e||t.length<3)continue;let r=new Float64Array(t.length*2),i=0;for(let e=0;e<t.length;e+=1){let n=t[e],a=t[(e+1)%t.length];r[e*2]=d[n],r[e*2+1]=f[n],i+=d[n]*f[a]-d[a]*f[n]}let a=i/2;a!==0&&Number.isFinite(a)&&v.push({points:r,closed:!0,hole:a<0,parent:-1,area:a})}for(let e=0;e<v.length;e+=1){let t=v[e];if(!t.hole)continue;let n=t.points[0],r=t.points[1],i=-1;for(let e=0;e<v.length;e+=1){let t=v[e];!t.hole&&i_(t.points,n,r)&&(i<0||Math.abs(t.area)<Math.abs(v[i].area))&&(i=e)}t.parent=i}return v.map(({points:e,closed:t,hole:n,parent:r})=>({points:e,closed:t,hole:n,parent:r}))}function i_(e,t,n){let r=!1,i=e.length/2;for(let a=0,o=i-1;a<i;o=a,a+=1){let i=e[a*2],s=e[a*2+1],c=e[o*2],l=e[o*2+1];s>n!=l>n&&t<(c-i)*(n-s)/(l-s)+i&&(r=!r)}return r}var a_=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];function o_(e,t){let n=Math.max(0,Math.floor(e.width)||0),r=Math.max(0,Math.floor(e.height)||0),i=n*r,a=e.r,o=e.skeleton;if(i===0)return{strokes:[],junctions:[]};let s=new Uint8Array(i),c=[];for(let e=0;e<i;e+=1)o[e]!==0&&a[e]>0&&(s[e]=1,c.push(e));if(c.length===0)return{strokes:[],junctions:[]};let l=(e,t)=>e>=0&&t>=0&&e<n&&t<r&&s[t*n+e]===1,u=new Map;for(let e of c){let t=e%n,r=(e-t)/n,i=[];for(let[e,a]of a_)l(t+a,r+e)&&(e===0||a===0||!l(t,r+e)&&!l(t+a,r))&&i.push((r+e)*n+t+a);u.set(e,i)}let d=e=>u.get(e).length,f=new Map,p=[];for(let e of c){if(d(e)===2||f.has(e))continue;let t=p.length,n=[],r=[e];for(f.set(e,t);r.length;){let e=r.pop();if(n.push(e),d(e)>=3)for(let n of u.get(e))d(n)>=3&&!f.has(n)&&(f.set(n,t),r.push(n))}p.push(n)}let m=[],h=new Uint8Array(i),g=new Set;for(let e=0;e<p.length;e+=1)for(let t of p[e])for(let n of u.get(t)){if(f.get(n)===e||g.has(`${t},${n}`))continue;let r=[t,n],i=t,a=n,o=!0;for(;!f.has(a);){let e=u.get(a).filter(e=>e!==i);if(e.length===0){o=!1;break}i=a,a=e[0],r.push(a)}if(g.add(`${t},${n}`),g.add(`${r[r.length-1]},${r[r.length-2]}`),o){for(let e of r)h[e]=1;m.push({a:e,b:f.get(a),path:r})}}let _=e=>{let t=0;for(let r=0;r+1<e.length;r+=1){let i=e[r]%n,a=e[r+1]%n,o=(e[r]-i)/n,s=(e[r+1]-a)/n;t+=Math.hypot(a-i,s-o)}return t},v=p.map(e=>{let t=0;for(let n of e)a[n]>t&&(t=a[n]);return t}),y=m.map(e=>_(e.path)),b=m.map(()=>!0),x=Array(p.length).fill(0);for(let e of m)x[e.a]+=1,x[e.b]+=1;let S=t.strokePrune;for(;;){let e=-1,t=1/0;for(let n=0;n<m.length;n+=1){let r=m[n];if(!b[n]||r.a===r.b)continue;let i=y[n];for(let[a,o]of[[r.a,r.b],[r.b,r.a]])x[a]===1&&x[o]>=3&&i<S*v[o]&&(e<0||i<t)&&(e=n,t=i)}if(e<0)break;b[e]=!1,--x[m[e].a],--x[m[e].b]}let C=p.map((e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e},T=t.strokeMerge;for(let e=0;e<m.length;e+=1){let t=m[e];!b[e]||t.a===t.b||x[t.a]<3||x[t.b]<3||y[e]<T*(v[t.a]+v[t.b])&&(b[e]=!1,--x[t.a],--x[t.b],C[w(t.a)]=w(t.b))}let E=[];for(let e=0;e<m.length;e+=1)b[e]&&E.push({a:w(m[e].a),b:w(m[e].b),path:m[e].path});let D=new Map,O=new Map;for(let e=0;e<p.length;e+=1){let t=w(e);D.set(t,Math.max(D.get(t)??0,v[e]));let n=O.get(t)??[];for(let t of p[e])n.push(t);O.set(t,n)}let k=new Map;E.forEach((e,t)=>{k.has(e.a)||k.set(e.a,[]),k.get(e.a).push([t,0]),k.has(e.b)||k.set(e.b,[]),k.get(e.b).push([t,1])});let A=t.strokeReach,j=t.strokeJoin,M=(e,t)=>{let r=e[0]%n,i=(e[0]-r)/n,a=0,o=1;for(;o<e.length;o+=1){let r=e[o-1]%n,i=e[o]%n;if(a+=Math.hypot(i-r,(e[o]-i)/n-(e[o-1]-r)/n),a>=A*t)break}o>=e.length&&(o=e.length-1);let s=e[o]%n,c=s-r,l=(e[o]-s)/n-i,u=Math.hypot(c,l);return u>0?[c/u,l/u]:[0,0]},N=(e,t)=>t===0?E[e].path:E[e].path.slice().reverse(),P=(e,t)=>e*2+t,F=new Map,I=new Set,L=new Map;for(let[e,n]of k){if(n.length<2)continue;let r=D.get(e)??0,i=n.map(([e,t])=>M(N(e,t),r)),a=[];for(let e=0;e<n.length;e+=1)for(let t=e+1;t<n.length;t+=1){if(n[e][0]===n[t][0])continue;let r=i[e][0]*i[t][0]+i[e][1]*i[t][1],o=Math.acos(Math.max(-1,Math.min(1,-r)))*180/Math.PI;a.push([o,e,t])}a.sort((e,t)=>e[0]-t[0]||e[1]-t[1]||e[2]-t[2]);let o=new Set,s=[];for(let e of a){let[t,n,r]=e;t<j&&!o.has(n)&&!o.has(r)&&(o.add(n),o.add(r),s.push(e))}if(s.length>=2){I.add(e);let r=t.strokeOver?s[s.length-1]:s[0];if(s.length===2){let[,t,i]=s[0]===r?s[1]:s[0];L.set(e,{arms:[P(n[t][0],n[t][1]),P(n[i][0],n[i][1])],many:!1})}else L.set(e,{arms:null,many:!0});s=[r]}for(let[,e,t]of s)F.set(P(n[e][0],n[e][1]),n[t]),F.set(P(n[t][0],n[t][1]),n[e])}let R=(e,t)=>t===0?E[e].a:E[e].b,z=(e,t)=>{let n=R(e,t);return(k.get(n)?.length??0)<2?`tip`:I.has(n)?`cross`:`joint`},ee=[],B=new Uint8Array(E.length),V=(e,t)=>{if(e.length===0){for(let n of t)e.push(n);return}let r=e[e.length-1],i=0;if(t[0]===r)i=1;else if(!s_(r,t[0],n))for(let n of H(r,t[0]))e.push(n);for(let n=i;n<t.length;n+=1)e.push(t[n])},H=(e,t)=>{let r=e%n,i=(e-r)/n,o=t%n,c=(t-o)/n,l=Math.max(Math.abs(o-r),Math.abs(c-i)),u=[],d=!0;for(let e=1;e<l;e+=1){let t=Math.round(r+(o-r)*e/l),s=Math.round(i+(c-i)*e/l)*n+t;a[s]>0||(d=!1),u.push(s)}return d?u:te(e,t,e=>a[e]>0)??te(e,t,e=>s[e]===1)??u},te=(e,t,i)=>{let a=new Map;a.set(e,-1);let o=[e];for(let e=0;e<o.length;e+=1){let s=o[e];if(s===t)break;let c=s%n,l=(s-c)/n;for(let[e,t]of a_){let u=c+t,d=l+e;if(u<0||d<0||u>=n||d>=r)continue;let f=d*n+u;!a.has(f)&&i(f)&&(a.set(f,s),o.push(f))}}if(!a.has(t))return null;let s=[];for(let n=a.get(t);n!==e&&n!==-1;n=a.get(n))s.push(n);return s.reverse()};for(let e=0;e<E.length;e+=1){if(B[e])continue;let t=e,n=0,r=!1;for(let i=0;i<=E.length;i+=1){let i=F.get(P(t,n));if(!i)break;if(i[0]===e){r=!0;break}t=i[0],n=1-i[1]}r&&(t=e,n=0);let i=[],a=[],o=[],s=[],c=r?`closed`:z(t,n);!r&&c!==`tip`&&(a.push([R(t,n),0]),s.push([P(t,n),0]));let l=`closed`;for(;;){B[t]=1,V(i,N(t,n));let e=1-n,r=F.get(P(t,e));if(!r){l=z(t,e),l!==`tip`&&(a.push([R(t,e),1]),s.push([P(t,e),1]));break}if(o.push(R(t,e)),B[r[0]]){V(i,[i[0]]);break}t=r[0],n=r[1]}ee.push({seq:i,ends:[c,r?`closed`:l],endAt:a,passes:o,endKey:s})}let U=new Uint8Array(i);for(let e of c){if(h[e]||f.has(e)||U[e])continue;let t=[e];U[e]=1;let n=e,r=u.get(e)[0];for(;r!==void 0&&r!==e&&!U[r];){U[r]=1,t.push(r);let e=u.get(r).filter(e=>e!==n);n=r,r=e[0]}ee.push({seq:t,ends:[`closed`,`closed`],endAt:[],passes:[],endKey:[]})}let ne=[];for(let e of ee){let t=c_(e.seq,n),r=e.ends;if(t.length<2)continue;r[0]===`closed`&&!s_(t[0],t[t.length-1],n)&&(r=[`tip`,`tip`]);let i=e.endAt,a=e.endKey;if(r[0]!==`closed`){let e=t[0],o=t[t.length-1],s=e%n,c=o%n;c+(o-c)/n<s+(e-s)/n&&(t=t.slice().reverse(),r=[r[1],r[0]],i=i.map(([e,t])=>[e,1-t]),a=a.map(([e,t])=>[e,1-t]))}ne.push({seq:t,ends:r,endAt:i,passes:e.passes,endKey:a})}let re=t.strokeRow,ie=e=>{let t=1/0,r=1/0;for(let i of e){let e=i%n,a=(i-e)/n;a<t&&(t=a),e<r&&(r=e)}return[re>0?Math.floor(t/re):t,r]},ae=ne.map(e=>ie(e.seq)),oe=[],W=new Map,se=e=>{let t=W.get(e);return t||(t={cls:e,over:[],ending:[]},W.set(e,t)),t};ne.forEach((e,t)=>{for(let[n]of e.endAt)se(n).ending.push(t)}),ne.forEach((e,t)=>{for(let n of e.passes){let e=W.get(n);e&&!e.over.includes(t)&&e.over.push(t)}});for(let e of[...W.keys()].sort((e,t)=>e-t)){let t=W.get(e);t.ending.length>0&&oe.push(t)}let G=e=>I.has(e.cls)&&e.over.length===1?`X`:`T`,K=ne.length,ce=l_(K,ae,oe.filter(e=>G(e)===`X`)),le=Array(K);ce.forEach((e,t)=>{le[e]=t});let q=ce.map(e=>{let t=ne[e],r=t.seq.length,i=new Int32Array(r),o=new Int32Array(r),s=new Float32Array(r);for(let e=0;e<r;e+=1){let r=t.seq[e];i[e]=r%n,o[e]=(r-i[e])/n,s[e]=a[r]}return{x:i,y:o,r:s,ends:[t.ends[0],t.ends[1]]}}),ue=new Map;return ne.forEach((e,t)=>{for(let[n,r]of e.endKey)ue.set(n,[t,r])}),{strokes:q,junctions:oe.map(e=>{let t=O.get(e.cls)??[],r=0,i=0;for(let e of t){let t=e%n;r+=t,i+=(e-t)/n}let a=G(e),o=(a===`T`&&e.over.length>1?e.over.slice(0,1):e.over).map(e=>le[e]),s=[],c=!1,l=!1,u=a===`X`?L.get(e.cls):void 0;if(u){l=u.many;let e=u.arms?ue.get(u.arms[0]):void 0,t=u.arms?ue.get(u.arms[1]):void 0;e&&t&&(s=[[le[e[0]],e[1]],[le[t[0]],t[1]]],c=s[0][0]===o[0]||s[1][0]===o[0]||s[0][0]===s[1][0])}return{x:t.length?r/t.length:0,y:t.length?i/t.length:0,kind:a,over:o,ending:e.ending.map(e=>le[e]),under:s,underSelf:c,underMany:l}})}}function s_(e,t,n){let r=e%n,i=t%n;return Math.max(Math.abs(r-i),Math.abs((e-r)/n-(t-i)/n))===1}function c_(e,t){let n=e.slice();for(;;){if(n.length<2)return n;let e=n[n.length-1];if(n.indexOf(e)<n.length-1)n.pop();else break}for(;;){if(n.length<2)return n;if(n.lastIndexOf(n[0])>0)n.shift();else break}for(let t=0;t<e.length+2;t+=1){let e=new Map,t=null;for(let r=0;r<n.length;r+=1){let i=e.get(n[r]);if(i!==void 0){t=[i,r];break}e.set(n[r],r)}if(!t)break;n=n.slice(0,t[0]+1).concat(n.slice(t[1]+1))}for(let r=0;r<e.length+2;r+=1){let e=new Map,r=null;for(let i=0;i+1<n.length;i+=1){let a=n[i]%t,o=(n[i]-a)/t,s=n[i+1]%t,c=(n[i+1]-s)/t,l=s-a,u=c-o;if(Math.abs(l)!==1||Math.abs(u)!==1)continue;let d=l===u?0:1,f=`${Math.min(a,s)},${Math.min(o,c)}`,p=e.get(`${f},${1-d}`);if(p!==void 0){r=[p,i];break}e.set(`${f},${d}`,i)}if(!r)break;n=n.slice(0,r[0]+1).concat(n.slice(r[1]+1))}return n}function l_(e,t,n){let r=r=>{let i=Array.from({length:e},()=>[]),a=Array(e).fill(0);for(let e of n){let t=e.over[0];for(let n of new Set(e.ending))n!==t&&(i[n].push(t),a[t]+=1)}let o=(e,n)=>t[e][0]===t[n][0]?t[e][1]===t[n][1]?r[e]<r[n]:t[e][1]<t[n][1]:t[e][0]<t[n][0],s=[];for(let t=0;t<e;t+=1)a[t]===0&&s.push(t);let c=[];for(;s.length;){let e=0;for(let t=1;t<s.length;t+=1)o(s[t],s[e])&&(e=t);let t=s.splice(e,1)[0];c.push(t);for(let e of i[t])--a[e],a[e]===0&&s.push(e)}return c.length===e?c:null},i=Array.from({length:e},(e,t)=>t).sort((e,n)=>t[e][0]-t[n][0]||t[e][1]-t[n][1]||e-n),a=Array(e);i.forEach((e,t)=>{a[e]=t});let o=r(a);if(!o)return i;for(let t=0;t<8;t+=1){let t=Array(e);o.forEach((e,n)=>{t[e]=n});let n=r(t);if(!n)return i;if(n.every((e,t)=>e===o[t]))break;a=t,o=n}return o}var u_=2;function d_(e){if(e.line)return[];let t=e.stroke;if(t){let e=[`skeleton`,`stroke`];return(t.overlap===`stack`||t.trim)&&e.push(`hidden`),t.runLen>0&&e.push(`across`),t.source===`kanjivg`&&e.push(`fit`),t.overlap===`stack`&&e.push(`stack`),e}return e.flow?[`flow`]:[]}var f_=Object.keys(Tl),p_=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split),m_=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:200,h_=e=>typeof e==`number`&&e>0?e:0,g_=(e,t)=>{if(e===t)return!0;if(e===null||t===null||!Object.is(e.width,t.width)||!Object.is(e.height,t.height)||e.lines.length!==t.lines.length)return!1;for(let n=0;n<e.lines.length;n+=1){let r=e.lines[n],i=t.lines[n];if(r!==i){if(r.closed!==i.closed||r.ops!==i.ops||r.pts.length!==i.pts.length)return!1;for(let e=0;e<r.pts.length;e+=1)if(!Object.is(r.pts[e],i.pts[e]))return!1}}return!0},__=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.size,t.size)&&Object.is(e.flatten,t.flatten)&&Object.is(e.closeGap,t.closeGap)&&g_(e.q,t.q),v_=(e,t)=>e===void 0||t===void 0?e===t:e.source===t.source&&__(e.svg,t.svg)&&Object.is(e.stitch,t.stitch)&&Object.is(e.gap,t.gap)&&Object.is(e.minLength,t.minLength)&&e.place===t.place&&(e.place===`even`||Object.is(e.cornerAngle,t.cornerAngle)&&Object.is(e.cornerWindow,t.cornerWindow)),y_=(e,t)=>e===void 0||t===void 0?e===t:f_.every(n=>Object.is(e[n],t[n]));function b_(e){let t={...Tl};for(let n of f_){let r=e[n];typeof r==`number`&&!Number.isNaN(r)&&(t[n]=r)}return t}var x_=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.prune,t.prune)&&Object.is(e.merge,t.merge)&&Object.is(e.join,t.join)&&Object.is(e.reach,t.reach)&&e.over===t.over&&Object.is(e.row,t.row)&&Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split)&&e.overlap===t.overlap&&e.trim===t.trim&&Object.is(e.bend,t.bend)&&Object.is(e.back,t.back)&&e.phase===t.phase&&Object.is(e.phaseAngle,t.phaseAngle)&&Object.is(e.edgeInset,t.edgeInset)&&Object.is(e.spread,t.spread)&&Object.is(e.stretch,t.stretch)&&e.tipFill===t.tipFill&&Object.is(e.tipGap,t.tipGap)&&Object.is(e.tipStop,t.tipStop)&&e.tCut===t.tCut&&Object.is(e.tBack,t.tBack)&&Object.is(e.cornerMinSep,t.cornerMinSep)&&Object.is(e.runLen,t.runLen)&&e.source===t.source&&e.dataVersion===t.dataVersion&&y_(e.fit,t.fit),S_=(e,t)=>e.text===t.text&&e.font===t.font&&v_(e.line,t.line)&&e.options.angle===t.options.angle&&e.options.pitch===t.options.pitch&&e.options.phase===t.options.phase&&e.options.step===t.options.step&&e.options.tol===t.options.tol&&e.options.mergeGap===t.options.mergeGap&&e.options.minLen===t.options.minLen&&p_(e.flow,t.flow)&&x_(e.stroke,t.stroke),C_=e=>({text:e.text,font:e.font,options:{angle:e.stitchLayout===`line`?0:e.angle,pitch:e.stitchLayout===`line`?0:e.pitch,phase:0,step:e.stitchLayout===`line`?0:Math.min(e.step,1/u_),tol:.05,mergeGap:e.stitchLayout===`line`?0:e.mergeGap,minLen:e.stitchLayout===`line`?0:e.minLen},...e.stitchLayout===`line`?{line:{...e.lineSource===`svg`?{source:`svg`,svg:{q:e.lineSvg??null,size:m_(e.lineSvgSize),flatten:e.lineFlatten??NaN,closeGap:h_(e.lineCloseGap)}}:{source:`text`},stitch:e.lineStitch,gap:e.lineGap,minLength:e.lineMinLength,...e.linePlace===`corner`?{place:`corner`,cornerAngle:e.lineCornerAngle,cornerWindow:e.lineCornerWindow}:{place:`even`}}}:{},...e.stitchLayout===`flow`?{flow:{sigma:e.flowSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit}}:{},...e.stitchLayout===`stroke`?{stroke:{prune:e.strokePrune,merge:e.strokeMerge,join:e.strokeJoin,reach:e.strokeReach,over:e.strokeOver===`on`,row:e.strokeRow,sigma:e.strokeSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit,overlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,trim:e.strokeOverTrim!==`off`,bend:e.strokeOverlapBend,back:e.strokeOverlapBack,phase:e.strokePhase!==`off`,phaseAngle:e.strokePhaseAngle,edgeInset:e.strokeEdgeInset,spread:e.strokePhaseSpread,stretch:e.strokePhaseStretch,tipFill:e.strokeTipFill!==`off`,tipGap:e.strokeTipGap,tipStop:e.strokeTipStop,tCut:e.strokeTCut===`on`,tBack:e.strokeTBack,cornerMinSep:e.strokeCornerMinSep,runLen:e.strokeRunLen,...e.strokeSource===`kanjivg`?{source:`kanjivg`,dataVersion:e.strokeDataVersion,fit:b_(e)}:{source:`outline`}}}:{}}),w_=e=>e.stitchStyle===`hand`?`hand`:`machine`,T_=e=>e.map(({a:e,b:t})=>({a:{...e},b:{...t}}));function E_(e,t){return Ig(e,t).filter(({a:e,b:t})=>Math.hypot(t.x-e.x,t.y-e.y)>0)}function D_(e,t,n,r,i,a,o,s,c){return Og(n,r,k_(e,t,i,a,o,s,c))}async function O_(e,t,n,r,i,a,o,s,c,l){let u=k_(e,t,i,a,o,s,c),d=u.pitch>0&&Number.isFinite(u.pitch)&&n.width>0&&n.height>0&&n.scale>0&&Number.isFinite(n.scale);if(!a||!d)return Og(n,r,u);let f=kg(n,u),p=[];for(let e of f)await Af(),Of(l),p.push(Og(n,r,{...u,only:e}));return jg(p,u.strokePhase!==void 0)}function k_(e,t,n,r,i,a,o){return{angle:e.options.angle,pitch:e.options.pitch,step:e.options.step,tol:e.options.tol,minLen:e.options.minLen,stop:t.stop,turn:t.turn,split:t.split,style:n,...r?{strokes:r}:{},...r&&i?{hidden:i.hidden,hiddenDir:i.hiddenDir}:{},...r&&a?{strokeDir:a}:{},...r&&a&&o?{strokePhase:o}:{}}}function A_(e,t){if(e.phase&&e.overlap!==`stack`&&e.sigma===1/0&&t.strokeMoments&&t.strokeDir)return{moments:t.strokeMoments,edgeInset:e.edgeInset,spread:e.spread,stretch:e.stretch,tipFill:e.tipFill,tipGap:e.tipGap,tipStop:e.tipStop}}async function j_(e,t,n,r,i){if(!r)return{ok:!1,reason:`向きの場を計算できない`};let a=e.mask;if(!a)return{ok:!1,reason:`字の mask が無い`};try{let e=await r(a,{sigma:n.sigma,epsilon:n.epsilon,angle:t.options.angle},i);return e.ok?{ok:!0,mask:a,field:e.field}:{ok:!1,reason:e.reason}}catch(e){if(Df(e))throw e;return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}var M_=e=>`向きの場を作れないので平行で敷いた(${e||`理由は不明`})`,N_=e=>({strokePrune:e.prune,strokeMerge:e.merge,strokeJoin:e.join,strokeReach:e.reach,strokeOver:e.over,strokeRow:e.row*u_}),P_=(e,t)=>({strokeReach:t.reach,strokeSigma:t.sigma,flowCoherence:t.epsilon,angle:e.options.angle,strokeOverlap:t.overlap,strokeOverTrim:t.trim,strokeOverlapBend:t.bend,strokeOverlapBack:t.back,strokePhaseAngle:t.phaseAngle,strokeTCut:t.tCut,strokeTBack:t.tBack,strokeCornerMinSep:t.cornerMinSep});async function F_(e,t,n,r,i){if(!r)return{ok:!1,reason:`画の場を計算できない`};let a=e.mask;if(!a)return{ok:!1,reason:`字の mask が無い`};try{let e=await r.skeleton(a,i);if(Of(i),!e.ok)return{ok:!1,reason:e.reason};let{width:o,height:s,skeleton:c,d2:l}=e.field,u=new Float32Array(l.length);for(let e=0;e<u.length;e+=1)u[e]=Math.sqrt(l[e]);let d=o_({width:o,height:s,skeleton:c,r:u},N_(n));if(d.strokes.length===0)return{ok:!1,reason:`画が 0 本`};let f=await r.field(a,d.strokes,P_(t,n),d.junctions,i);return Of(i),f.ok?{ok:!0,mask:a,field:f.field,strokes:f.field.label,graph:d.strokes}:{ok:!1,reason:f.reason}}catch(e){if(Df(e))throw e;return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}var I_=e=>`画に分けられないので平行で敷いた(${e||`理由は不明`})`,L_=/^\s+$/u,R_;function z_(e){R_??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of R_.segment(e)){let e=Qh(n);if(e.length===0)t.push({cp:null,blank:!0});else{let n=e[0];t.push({cp:n,blank:n!==null&&L_.test(String.fromCodePoint(n))})}}return t}async function B_(e,t){let n=[...new Set(e.filter(e=>!e.blank&&e.cp!==null).map(e=>e.cp))],r;if(t&&n.length>0)try{r=await t(n)}catch{r=void 0}return e.map(e=>{if(e.blank)return null;if(e.cp===null)return{reason:`noData`};let t=r?.get(e.cp);return t===`no-data`?{reason:`noData`}:t===void 0||t===`load-failed`?{reason:`loadFailed`}:{char:t}})}var V_=e=>{let t={};for(let n of e)n!==void 0&&(t[n]=(t[n]??0)+1);return t};function H_(e,t,n){let r=new Uint8Array(t*n),i=new Map,a=[];for(let o=0;o<t*n;o+=1){let s=e[o];if(!(s<0||r[o]))for(i.set(s,(i.get(s)??0)+1),r[o]=1,a.push(o);a.length;){let i=a.pop(),o=i%t,c=(i-o)/t;for(let i=-1;i<=1;i+=1){let l=c+i;if(!(l<0||l>=n))for(let n=-1;n<=1;n+=1){let i=o+n;if(i<0||i>=t)continue;let c=l*t+i;e[c]===s&&!r[c]&&(r[c]=1,a.push(c))}}}}return i}var U_=(e,t)=>sf(e,t).reduce((t,n,r)=>t+e[r].x.length-(n.hi-n.lo),0),W_=(e,t)=>({...e,over:e.over.map(e=>e+t),ending:e.ending.map(e=>e+t),under:e.under.map(([e,n])=>[e+t,n])}),G_=16,K_=(e,t,n)=>t===0&&n===0?e:{strokes:e.strokes.map(e=>({x:Int32Array.from(e.x,e=>e+t),y:Int32Array.from(e.y,e=>e+n),r:e.r,ends:e.ends})),junctions:e.junctions.map(e=>({...e,x:e.x+t,y:e.y+n}))},q_=(e,t)=>t(),J_=e=>e?(t,n)=>e.measure(t,n):q_,Y_=e=>(t,n)=>e?e.measureAsync(t,n):n();function X_(e,t){return t.place===`corner`?e_(e,t.stitch,t.gap,t.minLength,{threshold:t.cornerAngle,window:t.cornerWindow}):e_(e,t.stitch,t.gap,t.minLength)}var Z_=`縫い目の数が上限 ${Lg} を越えたので、先の線を縫わない`,Q_=`縫い目の長さが座標の細かさより短いので、表せる最短の長さで縫う`;function $_(e){return[...e.widened?[Q_]:[],...e.capped?[Z_]:[]]}function ev(e,t,n=q_){let r=t.q;if(!r)return{ok:!1,note:`SVG が無いので、字の輪郭で縫う`};let i=r.height>0?t.size/r.height:t.size/r.width;if(r.lines.length===0||!Number.isFinite(i)||!(i>0))return{ok:!1,note:`SVG に縫える線が無いので、字の輪郭で縫う`};if(!Number.isFinite(r.width*i)||!Number.isFinite(r.height*i))return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let a=n(`source`,()=>{let e=Iu(r,i,t.flatten);return e.lines.every(e=>e.points.every(Number.isFinite))?{flattened:e,lines:Hg(e.lines.map(e=>{let n=e.points.length/2;return e.closed||!(t.closeGap>0)||n<3?e:Math.hypot(e.points[2*n-2]-e.points[0],e.points[2*n-1]-e.points[1])<=t.closeGap?{points:e.points,closed:!0}:e}),`document`)}:null});if(a===null)return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let{flattened:o,lines:s}=a,c=n(`place`,()=>X_(s,e));if(c.stitches.length===0)return{ok:!1,note:`SVG の線から縫い目ができないので、字の輪郭で縫う`};let l=[...o.note===null?[]:[o.note],...$_(c)];return{ok:!0,built:{stitches:c.stitches,bounds:{x:0,y:0,w:r.width*i,h:r.height*i},line:{order:Int32Array.from(c.order),starts:Int32Array.from(c.starts)},printLines:s,...l.length>0?{lineSvgNote:l.join(`。`)}:{}}}}async function tv(e,t,n){let r=t.flow??t.stroke;if(e.line||!e.flow||!r||e.flow.sections[n])return;let i=e.flow,{hidden:a,hiddenDir:o,strokeDir:s,strokePhase:c}=i,l=await O_(t,r,i.mask,i.field,n,i.strokes,a&&o?{hidden:a,hiddenDir:o}:void 0,s,c);if(i.sections[n])return;let{order:u,starts:d}=i.run?sm(l,i.run):l;i.sections[n]={order:u,starts:d}}function nv(e,t,n,r){let i={build:t,stitches:T_(e.stitches),bounds:{...e.bounds}};e.fallback!==void 0&&(i.fallback=e.fallback),e.lineSourceFallback!==void 0&&(i.lineSourceFallback=e.lineSourceFallback),e.lineSvgNote!==void 0&&(i.lineSvgNote=e.lineSvgNote),e.lineStitchNote!==void 0&&(i.lineStitchNote=e.lineStitchNote),e.printLines&&(i.printLines=e.printLines),e.line&&(i.flow={order:Int32Array.from(e.line.order),starts:Int32Array.from(e.line.starts)});let a=n.flow??n.stroke;if(!e.line&&e.flow&&a){let t=e.flow.sections[r];if(!t){let{hidden:i,hiddenDir:o,strokeDir:s,strokePhase:c}=e.flow,l=D_(n,a,e.flow.mask,e.flow.field,r,e.flow.strokes,i&&o?{hidden:i,hiddenDir:o}:void 0,s,c),{order:u,starts:d}=e.flow.run?sm(l,e.flow.run):l;t={order:u,starts:d},e.flow.sections[r]=t}i.flow={order:Int32Array.from(t.order),starts:Int32Array.from(t.starts)}}if(e.stack){let t=e.stack;i.stack={strokeOf:Int32Array.from(t.strokeOf),over:Int32Array.from(t.over),under:Int32Array.from(t.under),width:t.width,height:t.height,scale:t.scale,pair:Int32Array.from(t.pair)}}return e.crossFallbacks&&(i.crossFallbacks={...e.crossFallbacks}),e.dataFallbacks&&(i.dataFallbacks={...e.dataFallbacks}),e.dataGlyphs&&(i.dataGlyphs=e.dataGlyphs.map(e=>({...e,strokes:[e.strokes[0],e.strokes[1]]}))),e.dataObs&&(i.dataObs={...e.dataObs}),i}async function rv(e,t,n,r){if(n?.across)try{let i=await n.across(e,t,r);if(Of(r),i.ok&&i.across.length===e.width*e.height)return i.across}catch(e){if(Df(e))throw e}return fm(e,t)}async function iv(e,t,n,r,i,a,o,s,c){let l=a.label,u=a.hidden&&a.hiddenDir?{hidden:a.hidden,hiddenDir:a.hiddenDir}:void 0,d=A_(t,a),f=await O_(e,t,i,a,n,l,u,a.strokeDir,d,c),p=om(i,o,f.stitches,t.runLen,t.runLen>0?await rv(i,a.dir,s,c):[]),m=p.runs.length>0||p.remove.some(e=>e===1),h=m?sm(f,p):f,g={stitches:h.stitches,bounds:r,flow:{mask:i,field:a,strokes:l,sections:{[n]:{order:h.order,starts:h.starts}},...u??{},...a.strokeDir?{strokeDir:a.strokeDir}:{},...d?{strokePhase:d}:{},...m?{run:p}:{}}};if(t.overlap===`stack`&&a.hidden&&a.crosses){g.stack=Mp({width:a.width,height:a.height,label:a.label,hidden:a.hidden,crosses:a.crosses},i.scale,h.strokeOf??new Int32Array(h.stitches.length).fill(-1));let e={};for(let t of a.crosses)t.fallback!==null&&(e[t.fallback]=(e[t.fallback]??0)+1);g.crossFallbacks=e}return g}async function av(e,t,n,r,i,a,o){let s={...e.bounds},c=z_(t.text),l=await B_(c,a),u=e.mask,d=e.glyphs;if(!(u&&d&&d.length===c.length&&d.every(e=>e.mask.width===u.width&&e.mask.height===u.height&&e.mask.data.length===u.data.length))||!i||!u){let a=V_(l.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason)),c=await F_(e,t,n,i,o);return c.ok?{...await iv(t,n,r,s,c.mask,c.field,c.graph,i,o),dataFallbacks:a}:{stitches:E_(e,t.options),bounds:s,fallback:I_(c.reason),dataFallbacks:a}}let f=u.width,p=u.height,m=f*p,h=i.fit??Nl,g={...n.fit??Tl},_=new Uint8Array(m);for(let e of d){await Af(),Of(o);let t=e.mask.data;for(let e=0;e<m;e+=1)t[e]&&(_[e]=1)}let v=0;for(let e=0;e<m;e+=1)_[e]!==+!!u.data[e]&&(v+=1);let y=[],b=(n,r={})=>({stitches:E_(e,t.options),bounds:s,fallback:I_(n),...r}),x=(e,t)=>{let n=0,r=y.map(e=>{let t=e.graph.strokes.length,r={cp:e.cp,source:e.source,strokes:[n,n+t]};return e.reason!==void 0&&(r.reason=e.reason),e.detail!==void 0&&(r.detail=e.detail),n+=t,r});return{dataFallbacks:V_(y.map(e=>e.reason)),dataGlyphs:r,dataObs:{maskMismatch:v,crossTrim:t,finalSplit:e}}};try{let e=await i.skeleton(u,o);if(Of(o),!e.ok)return b(e.reason,{dataFallbacks:V_(l.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason))});let{skeleton:a,d2:_}=e.field,v=new Float32Array(_.length);for(let e=0;e<v.length;e+=1)v[e]=Math.sqrt(_[e]);let S=N_(n),C=e=>{let t=new Uint8Array(m);for(let n=0;n<m;n+=1)a[n]&&e[n]&&(t[n]=1);return t},w=e=>o_({width:f,height:p,skeleton:C(e),r:v},S),T=[];for(let e=0;e<c.length;e+=1){let t=c[e],r=l[e];if(r===null)continue;await Af(),Of(o);let i=d[e].mask.data;if(!(`char`in r)){T.push({kind:`plan`,plan:{at:e,cp:t.cp,source:`outline`,reason:r.reason,graph:w(i)}});continue}let s=f,u=p,m=-1,_=-1;for(let e=0;e<p;e+=1){let t=e*f,n=!1;for(let e=0;e<f;e+=1)i[t+e]&&(n=!0,e<s&&(s=e),e>m&&(m=e));n&&(e<u&&(u=e),_=e)}let y=0,b=0,x=f,S=p;m>=0&&(y=Math.max(0,Math.floor((s-G_)/8)*8),b=Math.max(0,Math.floor((u-G_)/8)*8),x=Math.min(f,m+1+G_)-y,S=Math.min(p,_+1+G_)-b);let C=m<0?{x0:0,y0:0,x1:0,y1:0}:{x0:s-y,y0:u-b,x1:m+1-y,y1:_+1-b},E=new Uint8Array(x*S),D=new Uint8Array(x*S),O=new Float32Array(x*S);for(let e=0;e<S;e+=1){let t=(e+b)*f+y,n=e*x;E.set(i.subarray(t,t+x),n),O.set(v.subarray(t,t+x),n);for(let e=0;e<x;e+=1)a[t+e]&&i[t+e]&&(D[n+e]=1)}let k={width:x,height:S,mask:E,skeleton:D,r:O,char:r.char,box:C,origin:{x:y,y:b},whole:{width:f,height:p}};n.over&&(k.strokeOver=!0);let A;try{A=Promise.resolve(h(k,g,o)).then(e=>({ok:!0,res:e}),e=>({ok:!1,error:e}))}catch(e){A=Promise.resolve({ok:!1,error:e})}T.push({kind:`fit`,at:e,cp:t.cp,gm:i,ox:y,oy:b,got:A})}y=[];let E=null;for(let e of T){if(e.kind===`plan`){y.push(e.plan);continue}let t=await e.got;if(E)continue;let n;if(t.ok)n=t.res;else if(Df(t.error)){E=t.error;continue}else{let e=t.error;n={ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}n.ok?y.push({at:e.at,cp:e.cp,source:`kanjivg`,graph:K_(n.graph,e.ox,e.oy)}):(await Af(),Of(o),y.push({at:e.at,cp:e.cp,source:`outline`,reason:`fitFailed`,detail:n.reason,graph:w(e.gm)}))}if(E)throw E;Of(o);let D=P_(t,n);for(;;){let e=[],a=[],c=[];for(let t of y){let n=e.length;e.push(...t.graph.strokes);for(let e of t.graph.junctions)a.push(W_(e,n));c.push([n,e.length])}if(e.length===0)return b(`画が 0 本`,x(0,0));let l=await i.field(u,e,D,a,o);if(Of(o),!l.ok)return b(l.reason,x(0,0));let f=l.field,p=H_(f.strokeOf??f.label,f.width,f.height),m=0,h=[];if(y.forEach((e,t)=>{if(e.source!==`kanjivg`)return;let n=0;for(let e=c[t][0];e<c[t][1];e+=1)(p.get(e)??0)>=2&&(n+=1);n>0&&(m+=n,h.push(t))}),h.length>0){for(let e of h){await Af(),Of(o);let t=y[e];y[e]={at:t.at,cp:t.cp,source:`outline`,reason:`fieldSplit`,graph:w(d[t.at].mask.data)}}continue}let g=0;for(let[t,r]of c)g+=U_(e.slice(t,r),n.reach);let _=U_(e,n.reach)-g;return{...await iv(t,n,r,s,u,f,e,i,o),...x(m,_)}}}catch(e){if(Df(e))throw e;return b(`画の場の計算に失敗した: ${String(e)}`,x(0,0))}}function ov(e,t,n,r,i){let a=0,o=0,s,c,l=[],u=[],d=(t,n)=>{let r=u.findIndex(e=>e.text===t&&e.font===n);if(r>=0){let[e]=u.splice(r,1);return u.push(e),e.promise}o+=1;let i,a=Promise.resolve().then(()=>e(t,n,u_)).then(e=>({contours:n_(e.alphaGrid),bounds:{...e.bounds}})).catch(e=>{let t=u.indexOf(i);throw t>=0&&u.splice(t,1),e});return i={text:t,font:n,promise:a},u.push(i),u.length>4&&u.shift(),a};return{get builds(){return a},get outlineBuilds(){return o},outline:d,async get(o,u){let f=C_(o),p=w_(o);s=f;let m=J_(u),h=Y_(u);for(let e of l)S_(e.key,f)||e.controller.abort();if(c&&S_(c.key,f)){let e=c;return h(`place`,async()=>(await tv(e.built,e.key,p),nv(e.built,e.build,e.key,p)))}let g=l.find(e=>S_(e.key,f)&&!e.controller.signal.aborted);if(g){let e=await g.promise;return h(`place`,async()=>(await tv(e,g.key,p),nv(e,g.build,g.key,p)))}a+=1;let _=a,v=new AbortController,y=v.signal,b=(async()=>{let a=f.line;if(a){let e;if(a.svg){let t=ev(a,a.svg,m);if(t.ok)return t.built;e=t.note}let{contours:t,bounds:n}=await h(`source`,()=>d(f.text,f.font)),r=m(`source`,()=>Hg(t,`outline`)),i=m(`place`,()=>X_(r,a));return{stitches:i.stitches,bounds:{...n},line:{order:Int32Array.from(i.order),starts:Int32Array.from(i.starts)},...e===void 0?{}:{lineSourceFallback:e},...$_(i).length>0?{lineStitchNote:$_(i).join(`。`)}:{}}}let o=d_(f);i&&o.length>0&&await i(o),Of(o.length>0?y:void 0);let s=f.stroke;if(s&&s.source===`kanjivg`){let t=await h(`source`,()=>e(f.text,f.font,u_,{glyphs:!0}));return h(`place`,()=>av(t,f,s,p,n,r,y))}let c=await h(`source`,()=>e(f.text,f.font,u_));if(s)return h(`place`,async()=>{let e={...c.bounds},t=await F_(c,f,s,n,y);return t.ok?iv(f,s,p,e,t.mask,t.field,t.graph,n,y):{stitches:E_(c,f.options),bounds:e,fallback:I_(t.reason)}});let l=f.flow;return l?h(`place`,async()=>{let e={...c.bounds},n=await j_(c,f,l,t,y);if(!n.ok)return{stitches:E_(c,f.options),bounds:e,fallback:M_(n.reason)};let r=D_(f,l,n.mask,n.field,p);return{stitches:r.stitches,bounds:e,flow:{mask:n.mask,field:n.field,sections:{[p]:{order:r.order,starts:r.starts}}}}}):m(`place`,()=>({stitches:E_(c,f.options),bounds:{...c.bounds}}))})(),x={key:f,promise:b,controller:v,build:_};l.push(x);try{let e=await b;return s&&S_(s,f)&&(c={key:f,built:e,build:_}),h(`place`,async()=>(await tv(e,f,p),nv(e,_,f,p)))}finally{let e=l.indexOf(x);e>=0&&l.splice(e,1)}}}}var sv=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),cv=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),lv=12,uv=2e-14;function dv(e,t,n,r){let i=0,a=0,o=1/n;for(let r=0;r<sv.length;r++){let s=sv[r],c=cv[r]*.5;for(let r=-1;r<=1;r+=2){let l=.5*(1+r*s),u=l**+o,d=.5*u,f=.5*o*u/l,p=4*d*(1-d),m=t*n*p**(n-1)*4*(1-2*d)*f,h=e*f,g=Math.hypot(h,m);i+=c*g,a+=c*(e*f*f/g)}}return r&&(r.quad+=16),[2*i,2*a]}function fv(e,t,n){if(n===0)return e;let[r,i]=dv(e,t.H,t.p,t.work),a=t.L0===void 0?r:t.L0,o=a*(1+n),s=Math.max(e+n*a/i,o-2*t.H);for(let n=0;n<lv;n++){let[n,r]=dv(s,t.H,t.p,t.work);t.work&&(t.work.newton+=1);let i=n-o;if(Math.abs(i)<=uv*o)break;let a=s-i/r;s=Number.isFinite(a)&&a>=e?a:(s+e)*.5}return s}function pv(e,t){let n=e-1;if(n<=1e-15)return Math.sqrt(Math.max(0,6*n));let r;if(e<1.5)r=Math.sqrt(6*n)*(1-3*n/20);else{let t=Math.log(2*e);r=t+Math.log(t)}for(let n=0;n<lv;n++){let n=Math.sinh(r),i=n/r-e;if(Math.abs(i)<=uv*e)break;let a=(r*Math.cosh(r)-n)/(r*r),o=r-i/a;r=Number.isFinite(o)&&o>0?o:r*.5,t&&(t.newton+=1)}return r}function mv(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=e.b.x-e.a.x,i=e.b.y-e.a.y,a=Math.hypot(r,i),o=fv(a,t,n),s=t.n-1,c=Array(t.n),l=Math.abs(r),u=n===0||l===0?0:Math.sqrt(Math.max(0,o*o-i*i)),d=n===0||l===0?0:pv(u/l,t.work);if(n===0||l!==0&&!(d>0)){for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let a=n*2<=s?n/s:1-(s-n)/s;c[n]={x:e.a.x+r*a,y:e.a.y+i*a,z:t.H*Ro(a,t.p)}}return gv(e,c,t.tau)}if(l===0){let n=(o+i)/(2*o),r=e.a.y+(o+i)*.5;for(let i=0;i<t.n;i++)if(i===0)c[i]={x:e.a.x,y:e.a.y,z:0};else if(i===s)c[i]={x:e.b.x,y:e.b.y,z:0};else{let a=i*2<=s?i/s:1-(s-i)/s,l=a<=n?e.a.y+o*a:r-o*(a-n);c[i]={x:e.a.x,y:l,z:t.H*Ro(a,t.p)}}return gv(e,c,t.tau)}let f=Math.asinh(i/u)+d,p=Math.sinh(f),m=2*d*o/l,h=l/(2*d),g=Math.cosh(f);for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let o=n*2<=s?n/s:1-(s-n)/s,l,u,_;if(d>6||Math.abs(i)>.49*a){u=o;let e=p-m*u;l=(f-Math.asinh(e))/(2*d),_=Math.hypot(1,e)}else{l=o;let e=f-2*d*l,t=Math.exp(e),n=1/t,r=(t-n)*.5;_=(t+n)*.5,u=(p-r)/m}c[n]={x:e.a.x+r*l,y:e.a.y+h*(g-_),z:t.H*Ro(u,t.p)}}return gv(e,c,t.tau)}function hv(e,t,n,r,i,a,o){if(n===void 0||n>=0||n===0)return;let s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=Math.hypot(s,c);if(!(l>0))return;let u=s/l,d=c/l,f=-d,p=u;p<0&&(f=-f,p=-p);let m=Math.PI/2;for(let n=1;n<t-1;n++){let t=(r(n)-e.a.x)*f+(i(n)-e.a.y)*p;t>0&&(m=Math.min(m,Math.atan2(a(n),t)))}let h=Math.min(-n,m);if(!(h>0))return;let g=Math.sin(h),_=Math.cos(h);for(let n=1;n<t-1;n++){let t=r(n),s=i(n),c=a(n),l=t-e.a.x,m=s-e.a.y,h=l*u+m*d,v=l*f+m*p,y=v*_+c*g,b=c*_-v*g;o(n,e.a.x+h*u+y*f,e.a.y+h*d+y*p,Math.max(0,b))}}function gv(e,t,n){return hv(e,t.length,n,e=>t[e].x,e=>t[e].y,e=>t[e].z,(e,n,r,i)=>{t[e]={x:n,y:r,z:i}}),t}function _v(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=e.b.x-e.a.x,o=e.b.y-e.a.y,s=Math.hypot(a,o),c=fv(s,t,i),l=t.n-1,u=(e,t,i,a)=>{let o=r+e*3;n[o]=t,n[o+1]=i,n[o+2]=a},d=()=>{hv(e,t.n,t.tau,e=>n[r+e*3],e=>n[r+e*3+1],e=>n[r+e*3+2],u)},f=Math.abs(a),p=i===0||f===0?0:Math.sqrt(Math.max(0,c*c-o*o)),m=i===0||f===0?0:pv(p/f,t.work);if(i===0||f!==0&&!(m>0)){for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l;u(n,e.a.x+a*r,e.a.y+o*r,t.H*Ro(r,t.p))}d();return}if(f===0){let n=(c+o)/(2*c),r=e.a.y+(c+o)*.5;for(let i=0;i<t.n;i++)if(i===0)u(i,e.a.x,e.a.y,0);else if(i===l)u(i,e.b.x,e.b.y,0);else{let a=i*2<=l?i/l:1-(l-i)/l,o=a<=n?e.a.y+c*a:r-c*(a-n);u(i,e.a.x,o,t.H*Ro(a,t.p))}d();return}let h=Math.asinh(o/p)+m,g=Math.sinh(h),_=2*m*c/f,v=f/(2*m),y=Math.cosh(h);for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l,i,c,d;if(m>6||Math.abs(o)>.49*s){c=r;let e=g-_*c;i=(h-Math.asinh(e))/(2*m),d=Math.hypot(1,e)}else{i=r;let e=h-2*m*i,t=Math.exp(e),n=1/t,a=(t-n)*.5;d=(t+n)*.5,c=(g-a)/_}u(n,e.a.x+a*i,e.a.y+v*(y-d),t.H*Ro(c,t.p))}d()}var vv={shape:N,shapeInto:P},yv=new Map([[`bezier`,vv],[`catenary`,{shape:mv,shapeInto:_v}],[`arch`,{shape:as,shapeInto:os}],[`wire`,{shape:ot,shapeInto:st,boundInto:_t,reserve:re}]]);function bv(e){return yv.get(e)??vv}function xv(e){let t=Math.round(e.a.x*10),n=Math.round(e.a.y*10),r=Math.round(e.b.x*10),i=Math.round(e.b.y*10),a=Math.sin(t*12.9898+n*78.233+r*37.719+i*19.913)*43758.5453123;return 2*(a-Math.floor(a))-1}var Sv=1e-12;function Cv(e,t,n,r,i,a){let o=r.b.x-r.a.x,s=r.b.y-r.a.y,c=Math.hypot(o,s),l=c>0?-s/c:0,u=c>0?o/c:1,d=l,f=u,p=0;for(let r=0;r<n;r+=1){let a=t+(r===0?0:r-1),o=t+(r===n-1?r:r+1),s=e[o*3]-e[a*3],c=e[o*3+1]-e[a*3+1],m=Math.hypot(s,c),h=d,g=f;m>Sv*Math.max(1,Math.abs(e[o*3+2]-e[a*3+2]))&&(h=-c/m,g=s/m,r>0&&h*d+g*f<0&&(h=-h,g=-g)),d=h,f=g,p+=h*l+g*u;let _=(t+r)*3;i[_]=h,i[_+1]=g,i[_+2]=0}let m=p<0?-1:1;for(let r=0;r<n;r+=1){let o=t+(r===0?0:r-1),s=t+(r===n-1?r:r+1),c=e[s*3]-e[o*3],l=e[s*3+1]-e[o*3+1],u=e[s*3+2]-e[o*3+2],d=(t+r)*3,f=m*i[d],p=m*i[d+1];i[d]=f,i[d+1]=p;let h=-u*p,g=u*f,_=c*p-l*f,v=Math.hypot(h,g,_);v>0?(h/=v,g/=v,_/=v):(h=0,g=0,_=1),a[d]=h,a[d+1]=g,a[d+2]=_}}var wv=[`source`,`place`,`items`,`upload`,`draw`],Tv=e=>wv.includes(e),Ev=()=>performance.now();function Dv(e=Ev){let t=NaN,n=null,r=[],i=t=>{if(!Tv(t))throw Error(`段の名が無い: ${String(t)}`);if(n!==null)throw Error(`段 ${n} の中で段 ${t} を始めた(区間は重ならない)`);n=t;let i=e(),a=!1;return()=>{a||(a=!0,r.push({stage:t,start:i,end:e()}),n=null)}};return{begin(){t=e(),r.length=0,n=null},measure:(e,t)=>{let n=i(e);try{return t()}finally{n()}},measureAsync:(e,t)=>{let n=i(e),r;try{r=t()}catch(e){return n(),Promise.reject(e)}return Promise.resolve(r).finally(n)},enter:i,finish(n){let i=e(),a=Number.isFinite(t)?t:i,o=Object.fromEntries(wv.map(e=>[e,0]));for(let e of r)o[e.stage]+=e.end-e.start;return{start:a,end:i,total:i-a,stages:o,spans:r.map(e=>({...e})),stitches:n}}}}function Ov(e){let t=e.threadPoints;return typeof t==`number`&&Number.isInteger(t)&&t>=2?t:33}var kv=.02,Av=ov(ug,Mm,{skeleton:Gm,field:wh,fit:Lh,across:Bh},rg(e=>fetch(e)),jm),jv=null,Mv=0,Nv=null;function Pv(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function Fv(e,t){return e.width===t.width&&e.height===t.height&&Object.is(e.scale,t.scale)&&Pv(e.strokeOf,t.strokeOf)&&Pv(e.over,t.over)&&Pv(e.under,t.under)&&Pv(e.pair,t.pair)}function Iv(e,t){return e===null||t===null?e===t:Object.is(e[1],t[1])&&(e[0]===t[0]||Fv(e[0],t[0]))}var Lv={"no-pair":`下の対が無い`,many:`下の対が多い`,self:`同じ画の交わり`,section:`断面が取れない`,bend:`折れが上限以上`,band:`帯が取れない`,transitive:`併せが自身と交わる`,component:`併せの成分が割れる`};function Rv(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(Lv)){let i=e[r]??0;i>0&&(t+=i,n.push(`${Lv[r]} ${i}`))}return t>0?`重ねられず、重ねないで縫った交わりが ${t} 個(${n.join(`・`)})`:null}var zv={noData:`データが無い`,loadFailed:`データを読めない`,fitFailed:`当てはめられない`,fieldSplit:`場で画が割れる`};function Bv(e,t){let n=[...e===void 0?[]:[e],...t];return n.length>0?n.join(`。`):null}function Vv(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(zv)){let i=e[r]??0;i>0&&(t+=i,n.push(`${zv[r]} ${i}`))}return t>0?`書き順のデータを使えず、字の輪郭で分けた字が ${t} 個(${n.join(`・`)})`:null}function Hv(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1){let r=e[n],i=t[n];if(!Object.is(r.a.x,i.a.x)||!Object.is(r.a.y,i.a.y)||!Object.is(r.b.x,i.b.x)||!Object.is(r.b.y,i.b.y))return!1}return!0}function Uv(e,t){if(e===void 0||t===void 0)return e===t;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}function Wv(e){return Q}function Gv(e,t){let n=e.view?{...t,view:e.view}:t;if(!e.mesh)return n;let{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}=e.resolved;return{...n,...e.printLines?{print:{contours:Kv,lines:e.printLines,width:e.resolved.printWidth,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:e.printContours?{print:{contours:e.printContours,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:{},mesh:{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}}}var Kv=Object.freeze([]),qv=null;function Jv(e){qv=e}function Yv(e,t){return t===`off`?{count:0,start:new Uint32Array(1),center:new Float64Array,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,...e.band===void 0?{}:{band:new Float64Array,bandNormal:new Float64Array}}:e}var Xv=new WeakMap,Zv;function Qv(){return Zv??=new Promise(e=>{let t=globalThis.requestAnimationFrame;typeof t==`function`?t.call(globalThis,()=>e()):e()}),Zv}function $v(){return new Promise(e=>{if(typeof MessageChannel==`function`){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(null)}else typeof setTimeout==`function`?setTimeout(e,0):e()})}function ey(e,t){let n=t/2,r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let t of e)for(let e of[...t.center,...t.shadow])r.minX=Math.min(r.minX,e.x-n),r.minY=Math.min(r.minY,e.y-n),r.maxX=Math.max(r.maxX,e.x+n),r.maxY=Math.max(r.maxY,e.y+n);if(Number.isFinite(r.minX+r.minY+r.maxX+r.maxY))return{x:(r.minX+r.maxX)/2,y:(r.minY+r.maxY)/2}}function ty(e){let t=e.getContext(`webgl2`);if(t){let e=t.getParameter(t.READ_FRAMEBUFFER_BINDING);t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.bindFramebuffer(t.READ_FRAMEBUFFER,e)}else e.getContext(`2d`)?.getImageData(0,0,1,1)}var ny;function ry(e){ny=e,window.__textweaving&&(window.__textweaving.setCamera=e)}var iy=(e,t,n)=>({x:e.x+t,y:e.y+n});function ay(e){return Number.isFinite(e)&&e>0?Math.min(e,2):1}function oy(e,t){return typeof e!=`number`||Number.isNaN(e)?0:Math.min(t,Math.max(0,e))}function sy(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?1:Math.min(e,2)}function cy(e,t){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:t}function ly(e,t,n){return typeof e!=`number`||!Number.isFinite(e)?n:Math.min(t,Math.max(0,e))}function uy(e){return{smax:ly(e.wireSmax,1,F),lref:cy(e.wireLref,80),alignScale:cy(e.alignScale,60)}}var dy=/^#[0-9a-f]{6}$/i;function fy(e){return cy(e.bandWidth,Q.bandWidth)}function py(e){return e.section===`band`}function my(e){return py(e)?0:e.width}function hy(e){return py(e)?fy(e):e.width}function gy(e){return e.stretchMode!==`absolute`}function _y(e){return typeof e.stretchUnit==`number`&&Number.isFinite(e.stretchUnit)?e.stretchUnit:Q.stretchUnit}function vy(e,t,n,r){if(gy(r)||e===0)return e;let i=A(t,n),a=e*_y(r)/i;return Number.isFinite(a)&&a>0?a:0}function yy(e,t,n){return Math.max(2,vy(2,e,t,n))}function by(e){return Math.max(0,a(e.pitch,my(e),e.elevation,e.shadowRatio))}function xy(e,t,n){if(t.stitchLayout!==`line`&&t.heightMode!==`free`)return Bo(e,n,t.k);let r=t.k*e;if(!Number.isFinite(r)||!(r>0))return 0;let i=t.heightMax;return typeof i!=`number`||Number.isNaN(i)?r:Math.max(0,Math.min(r,i))}function Sy(e,t){let n=new Float64Array(e.length);if(!gy(t)){let e=_y(t);return n.fill(e>0?e:0)}let r=by(t);for(let i=0;i<e.length;i+=1){let a=e[i],o=Math.hypot(a.b.x-a.a.x,a.b.y-a.a.y);n[i]=A(a,xy(o,t,r))}return n}function Cy(e){return e.stretchTiming===`section`?{...e,stretchTiming:`smooth`,stretchGroup:`section`,stretchOrder:`together`}:e}function wy(e){let t=bv(e.model)===bv(`bezier`)?`bezier`:e.model,n=Number.isFinite(e.gravityAlpha)?e.gravityAlpha:Q.gravityAlpha,r=Number.isFinite(e.gravityBeta)?e.gravityBeta:Q.gravityBeta,i=2*Math.PI,a=uy(e);return{...e,linePlace:e.linePlace===`corner`?`corner`:`even`,printShow:e.printShow===`on`?`on`:`off`,threadShow:e.threadShow===`off`?`off`:`on`,printColor:dy.test(e.printColor)?e.printColor:Q.printColor,printOpacity:Number.isFinite(e.printOpacity)?e.printOpacity:Q.printOpacity,printWidth:Number.isFinite(e.printWidth)?e.printWidth:Q.printWidth,stretch:oy(e.stretch,2),stretchMode:gy(e)?`ratio`:`absolute`,stretchUnit:_y(e),twist:oy(e.twist,f),cameraTilt:oy(e.cameraTilt,f),cameraTurn:Number.isFinite(e.cameraTurn)?e.cameraTurn:Q.cameraTurn,cameraZoom:cy(e.cameraZoom,Q.cameraZoom),cameraDragTilt:Number.isFinite(e.cameraDragTilt)?e.cameraDragTilt:Q.cameraDragTilt,cameraDragTurn:Number.isFinite(e.cameraDragTurn)?e.cameraDragTurn:Q.cameraDragTurn,cameraWheelZoom:Number.isFinite(e.cameraWheelZoom)?e.cameraWheelZoom:Q.cameraWheelZoom,cameraPanX:Number.isFinite(e.cameraPanX)?e.cameraPanX:Q.cameraPanX,cameraPanY:Number.isFinite(e.cameraPanY)?e.cameraPanY:Q.cameraPanY,cameraFov:Number.isFinite(e.cameraFov)?e.cameraFov:Q.cameraFov,threadWiden:Number.isFinite(e.threadWiden)?e.threadWiden:Q.threadWiden,threadMinRadius:Number.isFinite(e.threadMinRadius)?e.threadMinRadius:Q.threadMinRadius,tuckRatio:Number.isFinite(e.tuckRatio)?e.tuckRatio:Q.tuckRatio,gravityAlpha:(n%i+i)%i,gravityBeta:Math.min(Math.PI/2,Math.max(0,r)),align:oy(e.align,1),phiMax:oy(e.phiMax,p),phiRef:sy(e.phiRef),model:t,lightAzimuth:Number.isFinite(e.lightAzimuth)?e.lightAzimuth:Q.lightAzimuth,stretchDuration:cy(e.stretchDuration,Q.stretchDuration),stretchTiming:e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,stretchGroup:e.stretchGroup===`section`?`section`:`all`,stretchSpeed:cy(e.stretchSpeed,Q.stretchSpeed),stretchSmoothAccel:Number.isFinite(e.stretchSmoothAccel)?e.stretchSmoothAccel:Q.stretchSmoothAccel,stretchSmoothDecay:Number.isFinite(e.stretchSmoothDecay)?e.stretchSmoothDecay:Q.stretchSmoothDecay,stretchSmoothSnap:Number.isFinite(e.stretchSmoothSnap)?e.stretchSmoothSnap:Q.stretchSmoothSnap,stretchSectionLag:Number.isFinite(e.stretchSectionLag)?e.stretchSectionLag:Q.stretchSectionLag,stretchOrder:e.stretchOrder===`together`?`together`:`sequence`,stretchLineDuration:cy(e.stretchLineDuration,Q.stretchLineDuration),stitchStyle:e.stitchStyle===`hand`?`hand`:`machine`,stretchPull:Number.isFinite(e.stretchPull)?e.stretchPull:Q.stretchPull,stretchPullDelay:Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:Q.stretchPullDelay,wireSmax:a.smax,wireLref:a.lref,alignScale:a.alignScale,section:py(e)?`band`:`round`,bandWidth:fy(e),bandFront:dy.test(e.bandFront)?e.bandFront:Q.bandFront,bandBack:dy.test(e.bandBack)?e.bandBack:Q.bandBack,bandThickness:Number.isFinite(e.bandThickness)?e.bandThickness:Q.bandThickness,material:e.material===`silk`||e.material===`rubber`||e.material===`glass`?e.material:`standard`,silkGloss:Number.isFinite(e.silkGloss)?e.silkGloss:Q.silkGloss,silkSharpness:Number.isFinite(e.silkSharpness)?e.silkSharpness:Q.silkSharpness,silkShift:Number.isFinite(e.silkShift)?e.silkShift:Q.silkShift,silkStreak:Number.isFinite(e.silkStreak)?Math.max(0,e.silkStreak):Q.silkStreak,silkDim:Number.isFinite(e.silkDim)?Math.min(1,Math.max(0,e.silkDim)):Q.silkDim,rubberGloss:Number.isFinite(e.rubberGloss)?e.rubberGloss:Q.rubberGloss,rubberSharpness:Number.isFinite(e.rubberSharpness)?e.rubberSharpness:Q.rubberSharpness,rubberRim:Number.isFinite(e.rubberRim)?e.rubberRim:Q.rubberRim,glassColor:dy.test(e.glassColor)?e.glassColor:Q.glassColor,glassTint:Number.isFinite(e.glassTint)?e.glassTint:Q.glassTint,glassMode:e.glassMode===`scatter`?`scatter`:`absorb`,glassHaze:Number.isFinite(e.glassHaze)?Math.max(0,e.glassHaze):Q.glassHaze,glassEdge:Number.isFinite(e.glassEdge)?e.glassEdge:Q.glassEdge,glassMirror:Number.isFinite(e.glassMirror)?e.glassMirror:Q.glassMirror,glassGloss:Number.isFinite(e.glassGloss)?e.glassGloss:Q.glassGloss,glassSharpness:Number.isFinite(e.glassSharpness)?e.glassSharpness:Q.glassSharpness,glassEta:Number.isFinite(e.glassEta)?e.glassEta:Q.glassEta,glassDispersion:Number.isFinite(e.glassDispersion)?e.glassDispersion:Q.glassDispersion,glassSecondGloss:Number.isFinite(e.glassSecondGloss)?e.glassSecondGloss:Q.glassSecondGloss,glassSecondWidth:Number.isFinite(e.glassSecondWidth)?e.glassSecondWidth:Q.glassSecondWidth,glassDispersionMode:e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,glassSecondShift:Number.isFinite(e.glassSecondShift)?e.glassSecondShift:Q.glassSecondShift,glassShadowClear:Number.isFinite(e.glassShadowClear)?e.glassShadowClear:Q.glassShadowClear,glassCausticGain:Number.isFinite(e.glassCausticGain)?e.glassCausticGain:Q.glassCausticGain,glassCausticSamples:Number.isFinite(e.glassCausticSamples)?Math.max(1,Math.round(e.glassCausticSamples)):Q.glassCausticSamples,glassCausticBend:Number.isFinite(e.glassCausticBend)?e.glassCausticBend:Q.glassCausticBend,fuzzAmount:Number.isFinite(e.fuzzAmount)?e.fuzzAmount:Q.fuzzAmount,fuzzLength:Number.isFinite(e.fuzzLength)?e.fuzzLength:Q.fuzzLength,fuzzCurl:Number.isFinite(e.fuzzCurl)?e.fuzzCurl:Q.fuzzCurl,fuzzLean:Number.isFinite(e.fuzzLean)?e.fuzzLean:Q.fuzzLean,fuzzWidth:Number.isFinite(e.fuzzWidth)?e.fuzzWidth:Q.fuzzWidth,fuzzOpacity:Number.isFinite(e.fuzzOpacity)?e.fuzzOpacity:Q.fuzzOpacity,fuzzRootDark:Number.isFinite(e.fuzzRootDark)?e.fuzzRootDark:Q.fuzzRootDark,fuzzTolerance:Number.isFinite(e.fuzzTolerance)?e.fuzzTolerance:Q.fuzzTolerance,shadowPenumbraDownscale:Number.isFinite(e.shadowPenumbraDownscale)?e.shadowPenumbraDownscale:Q.shadowPenumbraDownscale,shadowCoreDownscale:Number.isFinite(e.shadowCoreDownscale)?e.shadowCoreDownscale:Q.shadowCoreDownscale,fuzzShadow:Number.isFinite(e.fuzzShadow)?e.fuzzShadow:Q.fuzzShadow,fuzzShadowDownscale:Number.isFinite(e.fuzzShadowDownscale)?e.fuzzShadowDownscale:Q.fuzzShadowDownscale,fuzzShadowTolerance:Number.isFinite(e.fuzzShadowTolerance)?e.fuzzShadowTolerance:Q.fuzzShadowTolerance,fuzzShadowTaps:Number.isFinite(e.fuzzShadowTaps)?e.fuzzShadowTaps:Q.fuzzShadowTaps,fuzzFlowReach:Number.isFinite(e.fuzzFlowReach)?e.fuzzFlowReach:Q.fuzzFlowReach,fuzzHoleWindow:Number.isFinite(e.fuzzHoleWindow)?e.fuzzHoleWindow:Q.fuzzHoleWindow,plyMode:e.plyMode===`normal`?`normal`:`shade`,plyProfile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,plyGain:Number.isFinite(e.plyGain)?e.plyGain:Q.plyGain,plyNotch:Number.isFinite(e.plyNotch)?e.plyNotch:Q.plyNotch,light:{dir:s(e.lightAzimuth),elevation:e.elevation}}}function Ty(e,t,n,r,i,a,o,s=0,c=1/0){let l={dir:n.light.dir,elevation:n.elevation},u=by(n),d=oy(n.phiMax,p),m=oy(n.twist,f),h=oy(n.align,1),g=uy(n),_=2*Math.PI,v={alpha:(n.gravityAlpha%_+_)%_,beta:Math.min(Math.PI/2,Math.max(0,n.gravityBeta))};s===0&&r.reserve?.(t.length);let y=0;for(let f=s;f<t.length;f+=1){let s=t[f],p=oy(i===void 0?n.stretch:i[f],2);if(o){let e=f*4;if(o.valid[f]===1&&Object.is(o.e[f],p)&&Object.is(o.ends[e],s.a.x)&&Object.is(o.ends[e+1],s.a.y)&&Object.is(o.ends[e+2],s.b.x)&&Object.is(o.ends[e+3],s.b.y))continue}if(y>=c)return f;if(y+=1,o){let e=f*4;o.valid[f]=1,o.e[f]=p,o.ends[e]=s.a.x,o.ends[e+1]=s.a.y,o.ends[e+2]=s.b.x,o.ends[e+3]=s.b.y}let _=Math.hypot(s.b.x-s.a.x,s.b.y-s.a.y),b=e.start[f],x=e.start[f+1]-b,S=xy(_,n,u),C=vy(p,s,S,n),w=gy(n)?void 0:yy(s,S,n);r.shapeInto(s,{e:C,H:S,p:n.p,n:x,phiMax:d,eRef:sy(n.phiRef),tau:a===void 0?m*xv(s):a,twist:m,gravity:v,align:h,...g,...w===void 0?{}:{eMax:w}},e.center,b*3);let T=Math.tan(l.elevation);for(let t=0;t<x;t+=1){let n=b+t,r=b+(t===0?0:t-1),i=b+(t===x-1?t:t+1),a=e.center[i*3]-e.center[r*3],o=e.center[i*3+1]-e.center[r*3+1],s=Math.hypot(a,o),c=-o/s,u=a/s;e.normal[n*2]=c,e.normal[n*2+1]=u,Oy(e,n,l.dir,T),e.lightSide[n]=l.dir.x*c+l.dir.y*u}e.band&&e.bandNormal&&Cv(e.center,b,x,s,e.band,e.bandNormal)}return t.length}var Ey=32;async function Dy(e,t,n,r,i,a,o,s=()=>!0){let c=0;for(;;){if(c=Ty(e,t,n,r,i,a,o,c,Ey),c>=t.length)return!0;if(await $v(),!s())return!1}}function Oy(e,t,n,r){let i=e.center[t*3],a=e.center[t*3+1],o=e.center[t*3+2];if(o===0)e.shadow[t*2]=i,e.shadow[t*2+1]=a;else{let s=o/r;e.shadow[t*2]=i-n.x*s,e.shadow[t*2+1]=a-n.y*s}}function ky(e,t,n){let r=py(t),i=(r?fy(t):t.width)/2,a=r?Math.max(0,Number.isFinite(t.bandThickness)?t.bandThickness:0)+kv:2*i;return{center:e.center,start:e.start,count:e.count,candidates:n.candidates,press:n.press,radius:i,clearance:a}}function Ay(e,t,n,r,i,a){let o=a(ky(e,r,i));if(!o.ok)return;let s=e.start[e.count];if(o.s.length<s||o.lift.length<s)return;let{s:c,lift:l}=o,u=Math.tan(r.elevation),d=r.light.dir;for(let n=0;n<s;n+=1){let r=c[n],i=l[n];if(r===1&&i===0)continue;let a=e.center[n*3+2]*r+i;t.center[n*3+2]=a,Oy(t,n,d,u)}if(t.band&&t.bandNormal)for(let e=0;e<t.count;e+=1){let r=t.start[e];Cv(t.center,r,t.start[e+1]-r,n[e],t.band,t.bandNormal)}}function jy(e,t,n){let r=e.start[e.count];for(let i=0;i<r;i+=1)e.center[i*3]+=t,e.center[i*3+1]+=n,e.shadow[i*2]+=t,e.shadow[i*2+1]+=n;e.offsetX=t,e.offsetY=n}function My(e){return[Ov(e),e.model,e.section,e.bandWidth,e.light.dir.x,e.light.dir.y,e.lightAzimuth,e.elevation,e.pitch,my(e),e.shadowRatio,e.k,e.stitchLayout,e.heightMode,e.heightMax,e.p,e.phiMax,e.phiRef,e.twist,e.align,e.wireSmax,e.wireLref,e.alignScale,e.gravityAlpha,e.gravityBeta,e.stretchMode,e.stretchUnit]}function Ny(e,t){if(!e||e.length!==t.length)return!1;for(let n=0;n<t.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}var Py=6,Fy=[],Iy=[];function Ly(e,t){if(e.candidates!==t.candidates||!Object.is(e.press,t.press)||!Object.is(e.radius,t.radius)||!Object.is(e.clearance,t.clearance)||e.count!==t.count)return!1;let n=e.count>0?e.start[e.count]:0;if((t.count>0?t.start[t.count]:0)!==n)return!1;for(let n=0;n<=e.count;n+=1)if(e.start[n]!==t.start[n])return!1;for(let r=0;r<n*3;r+=1)if(!Object.is(e.center[r],t.center[r]))return!1;return!0}function Ry(e,t){if(!t.ok)return;let n=Fy.findIndex(t=>Ly(t.job,e));n>=0&&Fy.splice(n,1),Fy.push({job:e,result:t}),Fy.length>Py&&Fy.shift()}function zy(e){for(let t=Fy.length-1;t>=0;--t)if(Ly(Fy[t].job,e))return Fy[t].result}function By(e){let t=e.count>0?e.start[e.count]:0;for(let n=Fy.length-1;n>=0;--n){let{job:r,result:i}=Fy[n];if(r.candidates===e.candidates&&r.count===e.count&&!((r.count>0?r.start[r.count]:0)!==t||i.s.length<t||i.lift.length<t))return i}}function Vy(e=jh,t=e===jh?e=>Mh(e):async t=>e(t)){let n={},r={},i=0,a=(e,t)=>{let n=e*t;return i+=5,{count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)}},o=(e,t)=>{t?e.band&&e.bandNormal&&e.band.length===e.center.length||(e.band=new Float64Array(e.center.length),e.bandNormal=new Float64Array(e.center.length),i+=2):(e.band=void 0,e.bandNormal=void 0)},s=(e,t,n)=>e!==void 0&&e.count===t&&e.lightSide.length===t*n,c=(e,t,n,r,c=!0)=>{c&&!s(e.out,t,n)&&(e.out=a(t,n)),s(e.base,t,n)&&e.memo||(e.base=a(t,n),e.memo={e:new Float64Array(t),ends:new Float64Array(t*4),valid:new Uint8Array(t)},e.key=void 0);let{base:l,memo:u}=e;r?l.band&&l.bandNormal&&l.band.length===l.center.length||(l.band=new Float64Array(l.center.length),l.bandNormal=new Float64Array(l.center.length),i+=2,u.valid.fill(0)):(l.band=void 0,l.bandNormal=void 0),c&&o(e.out,r)},l=(e,t,n)=>{let r=Ov(n);c(e,t.length,r,py(n));let i=e.base,a=e.out,o=e.memo,s=My(n);Ny(e.key,s)||o.valid.fill(0),e.key=s;for(let e=0;e<=t.length;e+=1)i.start[e]=e*r;return{base:i,out:a,memo:o}},u=(e,t,n,r,i,a)=>(t.start.set(e.start),t.center.set(e.center),t.shadow.set(e.shadow),t.normal.set(e.normal),t.lightSide.set(e.lightSide),t.band&&t.bandNormal&&e.band&&e.bandNormal&&(t.band.set(e.band),t.bandNormal.set(e.bandNormal)),i&&i.overlap===`stack`&&Ay(e,t,n,r,i,a),t),d=(e,t,r,i,a)=>{let o=l(n,e,t);return Ty(o.base,e,t,bv(t.model),r,void 0,o.memo),u(o.base,o.out,e,t,i,a)},f=(e,t,i)=>{let a=n.base,o=n.memo;if(!s(a,e,t)||!o||a.band!==void 0!==i)return;c(r,e,t,i,!1);let l=r.base,u=r.memo;l.start.set(a.start),l.center.set(a.center),l.shadow.set(a.shadow),l.normal.set(a.normal),l.lightSide.set(a.lightSide),i&&a.band&&a.bandNormal&&l.band&&l.bandNormal&&(l.band.set(a.band),l.bandNormal.set(a.bandNormal)),u.e.set(o.e),u.ends.set(o.ends),u.valid.set(o.valid),r.key=n.key},p=async(e,t,n)=>{f(e.length,Ov(t),py(t));let i=l(r,e,t);return await Dy(i.base,e,t,bv(t.model),n,void 0,i.memo),i},m=(e,t,i)=>{let l=n;n=r,r=l,c(r,e,t,i,!1),s(r.out,e,t)||(r.out=a(e,t),o(r.out,i))},h=Promise.resolve(),g=0,_=async(n,r,i,a)=>{let o=await p(n,r,i),s=e;if(a&&a.overlap===`stack`){let e;if(u(o.base,o.out,n,r,a,t=>(e=t,{ok:!1,reason:`積みは後で求める`})),e){let n=e,r=Float64Array.from(n.center),i=await t(n);Ry({...n,center:r,start:Uint32Array.from(n.start)},i),s=()=>i}}let c=u(o.base,o.out,n,r,a,s);return m(n.length,Ov(r),py(r)),c};return{build(t,n,r,i){return d(t,n,r,i,e)},buildAsync(e,t,n,r){let i=g>0;g+=1;let a=h.then(async()=>(i&&await $v(),_(e,t,n,r)));return h=a.then(()=>{--g},()=>{--g}),a},buildCached(n,r,i,a,o){return!a||a.overlap!==`stack`?d(n,r,i,a,e):d(n,r,i,a,e=>{let n=zy(e);if(n)return n;let r={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return Iy.some(e=>Ly(e,r))||(Iy.push(r),Promise.resolve().then(()=>t(r)).then(e=>{Ry(r,e),o?.()}).catch(e=>console.error(e)).finally(()=>{let e=Iy.indexOf(r);e>=0&&Iy.splice(e,1)})),By(e)??{ok:!1,reason:`積みの持ち上げはまだ求まっていない`}})},get allocations(){return i}}}function Hy(e){return e.map(e=>({center:e.center.map(e=>({x:e.x,y:e.y,z:e.z})),shadow:e.shadow.map(e=>({x:e.x,y:e.y})),normal:e.normal.map(e=>({x:e.x,y:e.y})),lightSide:e.lightSide.slice()}))}function Uy(e){let t=[];for(let n=0;n<e.count;n+=1){let r=[],i=[],a=[],o=[];for(let t=e.start[n];t<e.start[n+1];t+=1)r.push({x:e.center[t*3],y:e.center[t*3+1],z:e.center[t*3+2]}),i.push({x:e.shadow[t*2],y:e.shadow[t*2+1]}),a.push({x:e.normal[t*2],y:e.normal[t*2+1]}),o.push(e.lightSide[t]);t.push({center:r,shadow:i,normal:a,lightSide:o})}return t}function Wy(e,t){let n=e*t,r={count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)};for(let n=0;n<=e;n+=1)r.start[n]=n*t;return r}async function Gy(e,t,n,r,i){let a=Wy(e.length,Ov(t));return await Dy(a,e,t,n,r,i),Uy(a)}var Ky=0,qy,Jy=new WeakMap;function Yy(e,t){let n=Jy.get(t);return n&&n.seq!==e?n.promise:void 0}function Xy(e,t,n){Ky+=1;let r=Ky,i=t??(typeof document<`u`?document.querySelector(`canvas`):null),a=Zy(r,e,t,n);return qy={seq:r,promise:a},i&&Jy.set(i,{seq:r,promise:a}),a}async function Zy(e,t,n,r){if(typeof document>`u`||typeof window>`u`)throw Error(`drawTextWeaving requires a browser DOM`);let i=n??document.querySelector(`canvas`);if(!i)throw Error(`The page needs a canvas element`);let a=!Xv.has(i);a&&await Qv();let o=Dv();o.begin();let s=wy(t),{light:c,...l}=s,d;try{d=await Av.get({...s,strokeDataVersion:Yh,lineSvg:qv?.q??null},o)}catch(t){let n=qy;if(Df(t)&&n&&n.seq!==e)return n.promise;throw t}let f=Yy(e,i);if(f)return f;let{build:p,stitches:m,bounds:h,flow:g,fallback:_,stack:v,crossFallbacks:y,dataFallbacks:b,lineSourceFallback:x,lineSvgNote:S,lineStitchNote:C,printLines:w}=d;a&&await $v();let T=s.printShow===`on`?w:void 0,E=s.printShow===`on`&&!w?await o.measureAsync(`source`,()=>Av.outline(s.text,s.font)):void 0,D=E?Yy(e,i):void 0;if(D)return D;let O=s.stitchLayout===`line`&&s.lineSource===`svg`,k=v;k&&(Nv&&Fv(Nv,k)?k=Nv:Nv=k);let A=k&&s.strokeOverlap===`stack`?{overlap:`stack`,press:s.strokeOverlapPress,candidates:k}:void 0,j=A?[A.candidates,A.press]:null,M=g;if(!M){jv?.builds!==p&&(jv={builds:p,orders:{}});let e=s.stitchStyle===`hand`?`hand`:`machine`;M=jv.orders[e],M||(M=o.measure(`items`,()=>dg(m,s.angle,s.pitch,e)),jv.orders[e]=M,Mv+=1)}let N=M.order,P=Xv.get(i),F=P?.itemsStage??Vy(),I=r!==void 0&&r.length===m.length?Float64Array.from(r,e=>oy(e,2)):void 0,L=My(s),R=hy(s),z=[...L,R],ee=P?.zeroCache,B;if(ee&&Hv(ee.stitches,m)&&Ny(ee.key,z))B=ee;else{B=await o.measureAsync(`items`,async()=>{let e=await Gy(m,s,bv(s.model),m.map(()=>0),0);return{stitches:m,key:z,center:ey(e,R)}});let t=Yy(e,i);if(t)return t;P=Xv.get(i)}a&&await $v();let V=ay(window.devicePixelRatio),H=window.innerWidth,te=window.innerHeight,U={cssW:H,cssH:te,dpr:V,scale:1},ne=s.cameraTilt,re=s.cameraTurn,ie=s.cameraZoom,ae=B.center,{offsetX:oe,offsetY:W,center:se}=jd({zeroCenter:ae,viewportWidth:H,viewportHeight:te,panX:s.cameraPanX,panY:s.cameraPanY,devicePixelRatio:window.devicePixelRatio}),G=P?.itemsCache,K;if(G&&Hv(G.stitches,m)&&Ny(G.key,L)&&Object.is(G.stretch,s.stretch)&&Uv(G.stretches,I)&&Object.is(G.offsetX,oe)&&Object.is(G.offsetY,W)&&Iv(G.stackKey,j))K=G;else{let t=await o.measureAsync(`items`,async()=>{let e=await F.buildAsync(m,s,I,A);return jy(e,oe,W),e}),n=Yy(e,i);if(n){let e=Xv.get(i);return e&&e.itemsStage===F&&e.itemsCache&&e.itemsCache.typed!==t&&(e.itemsCache=void 0),n}P=Xv.get(i),K={stitches:m,key:L,stretch:s.stretch,stretches:I,offsetX:oe,offsetY:W,stackKey:j,typed:t,items:o.measure(`items`,()=>Uy(t))}}let ce=K.typed,le=K.items,q=P;!q&&a&&(await $v(),q=Xv.get(i));let ue=!1;if(!q){ue=!0;let e,t=!0,n=!1;try{let t=i;e=wl(i,{...U,nonBlockingPrograms:!0,onProgramsRedrawn:()=>t.dispatchEvent(new Event(ib)),inputPending:Jb}),n=!0}catch{e=Jd(i,U),t=!1}q={renderer:e,webgl:t,viewportWidth:H,viewportHeight:te,dpr:V,rendererBuilds:1,stretchFrameSeq:0,itemsStage:F,localStitches:m,resolved:s,typedItems:ce,offsetX:0,offsetY:0,printContours:E?.contours,printLines:T,...n?{mesh:!0}:{}},Xv.set(i,q)}ue&&await $v();let de=q.webgl?ne:0,fe=q.webgl?re:0,J=q.webgl?ie:1,pe=de!==0||fe!==0||J!==1,Y=q.mesh!==void 0;q.renderer.resize(U),P&&(q.viewportWidth=H,q.viewportHeight=te,q.dpr=V);let me=pe||Y?{tilt:de,turn:fe,zoom:J,center:se}:void 0,he={x:h.x+oe,y:h.y+W,w:h.w,h:h.h},ge=q.stitchesCache,_e=ge&&ge.local===K.stitches&&Object.is(ge.offsetX,oe)&&Object.is(ge.offsetY,W)?ge.stitches:o.measure(`items`,()=>m.map(({a:e,b:t})=>({a:iy(e,oe,W),b:iy(t,oe,W)})));q.stitchesCache={local:K.stitches,offsetX:oe,offsetY:W,stitches:_e},i.style.position=`fixed`,i.style.left=`0px`,i.style.top=`0px`,i.style.transform=`none`;let ve={bounds:he,offsetX:oe,offsetY:W,params:l,stitches:_e,items:le,display:{scale:1,dpr:V,cssW:H,cssH:te},view:{tilt:de,turn:fe,zoom:J,center:se},stitchBuilds:p,printShow:s.printShow,threadShow:s.threadShow,outlineBuilds:Av.outlineBuilds,stitchOrder:N,stitchSectionStarts:M.starts,stitchOrderBuilds:Mv,stitchLayout:g?s.stitchLayout===`stroke`?`stroke`:s.stitchLayout===`line`?`line`:`flow`:`flat`,stitchLayoutNote:_??null,lineSource:g&&s.stitchLayout===`line`&&w?`svg`:`text`,lineSourceNote:s.stitchLayout===`line`?Bv(O?x:void 0,[...S===void 0?[]:[S],...C===void 0?[]:[C],...O?qv?.notes??[]:[]]):null,strokeOverlapNote:A?Rv(y):null,strokeSourceNote:g&&s.stitchLayout===`stroke`&&s.strokeSource===`kanjivg`?Vv(b):null,rendererBuilds:q.rendererBuilds,animFrames:window.__textweaving?.animFrames??0,playing:window.__textweaving?.playing??!1,typedAllocations:F.allocations,wireClamps:Ee().clamps,wireUnconverged:Ee().unconverged,peek:()=>Hy(le),stretches:()=>Bb(q),...ny?{setCamera:ny}:{},stageTimes:void 0};q.stretches=I,q.stretchFrameSeq+=1,q.stack=A,q.localStitches=m,q.resolved=s,q.typedItems=ce,q.zeroCache=B,q.itemsCache=K,q.offsetX=oe,q.offsetY=W,q.printContours=E?.contours,q.printLines=T,q.view=me,q.snapshot=ve;let ye=Gv(q,u(s));if(!(db(q,ve.stitchLayout)&&q.renderer.drawCamera?.(ce,ye,K,o)===!0)){let e=Rb(q,ce,I,N,M.starts);q.renderer.drawTyped(Yv(e,s.threadShow),ye,o)}if(window.__textweavingStageSync===!0&&o.measure(`draw`,()=>ty(i)),ve.stageTimes=o.finish(_e.length),window.__textweaving=ve,Hb(q)){let e=_b(q);e.gpu&&bb(q,e)}return Zb(q),ve}function Qy(e){let t=e??document.querySelector(`canvas`);if(t)return Xv.get(t)?.webgl}function $y(e){let t=e??document.querySelector(`canvas`);return t?Xv.get(t)?.snapshot?.strokeOverlapNote??null:null}function eb(e){let t=e??document.querySelector(`canvas`);return t?Xv.get(t)?.snapshot?.strokeSourceNote??null:null}function tb(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));if(t)return Xv.get(t)?.snapshot?.lineSource}function nb(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));return t?Xv.get(t)?.snapshot?.lineSourceNote??null:null}function rb(e){let t=e??document.querySelector(`canvas`);return t?Xv.get(t)?.snapshot?.stitchLayoutNote??null:null}var ib=`textweaving:programs-redrawn`;function ab(e){let t=e??document.querySelector(`canvas`);return t?Xv.get(t)?.renderer.hairNote?.()??null:null}function ob(e){let t=e??document.querySelector(`canvas`);return t?Xv.get(t)?.renderer.materialNote?.()??null:null}function sb(e,t){let n=t??document.querySelector(`canvas`);if(!n)return;let r=Xv.get(n);r?.snapshot&&(r.snapshot.playing=e)}var cb=Float64Array.from({length:9},(e,t)=>t===8?2:2*(t/8)**2);function lb(e){if(!gy(e))return cb;let t=sy(e.phiRef);return!(t>0&&t<2)||cb.some(e=>Math.abs(e-t)<=1e-9)?cb:Float64Array.from([...cb,t].sort((e,t)=>e-t))}function ub(e){return e.mesh===!0&&e.renderer.drawStretch!==void 0&&e.snapshot!==void 0&&e.resolved.threadShow!==`off`}function db(e,t){return e.mesh===!0&&e.renderer.drawCamera!==void 0&&t===`line`&&e.stack===void 0&&e.resolved.threadShow!==`off`}var fb=64,pb=0;function mb(e){if(e.stack!==void 0)return!1;let t=hb(e.resolved);return t!==void 0&&e.renderer.stretchGpuUsable?.(t)===!0}function hb(e){let t=e.model;return t===`wire`||t===`bezier`||t===`catenary`||t===`arch`?t:void 0}function gb(e){return Number.isFinite(e.p)&&e.p>0?e.p:1}function _b(e){let t=e.stack,n=[...My(e.resolved),t?.candidates??null,t?.press??null,mb(e)],r=e.stretchJob;if(r&&Ny(r.key,n)&&Object.is(r.offsetX,e.offsetX)&&Object.is(r.offsetY,e.offsetY)&&Hv(r.stitches,e.localStitches))return r.stitches=e.localStitches,r;r?.controller.abort();let i={stitches:e.localStitches,key:n,offsetX:e.offsetX,offsetY:e.offsetY,steps:(function*(){})(),controller:new AbortController};if(n[n.length-1]===!0)for(i.steps=xb(i,e.resolved);!i.steps.next().done;);else i.steps=Sb(i,e.resolved,t);return e.stretchJob=i,i}var vb=8;function yb(e,t){let n=e.stitches,r=n.length,i=by(t),a=oy(t.align,1),{alignScale:o}=uy(t),s=t.model===`wire`,c=oy(t.twist,f),l=new Float32Array(r*vb);for(let u=0;u<r;u+=1){let r=n[u],d=xy(Math.hypot(r.b.x-r.a.x,r.b.y-r.a.y),t,i),f=u*vb;l[f]=r.a.x+e.offsetX,l[f+1]=r.a.y+e.offsetY,l[f+2]=r.b.x-r.a.x,l[f+3]=r.b.y-r.a.y,l[f+4]=s?Ne(r,{align:a,alignScale:o}):c*xv(r),l[f+5]=s&&Oe(r)?1:0,l[f+6]=d,l[f+7]=A(r,d)}return l}function bb(e,t){t.gpu&&t.inputsSent!==e.renderer&&e.renderer.stretchInputs?.(t.gpu.inputs,yb(t,e.resolved),t.stitches.length)===!0&&(t.inputsSent=e.renderer)}function*xb(e,t){let n=e.stitches,r=n.length,i=Ov(t),a=lb(t),o=new Float64Array(r*i*3);for(let t=0;t<r;t+=1){let{a:r,b:a}=n[t];o[t*i*3]=r.x+e.offsetX,o[t*i*3+1]=r.y+e.offsetY,o[(t*i+i-1)*3]=a.x+e.offsetX,o[(t*i+i-1)*3+1]=a.y+e.offsetY}let s={count:r,start:Uint32Array.from({length:r+1},(e,t)=>t*i),center:o,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,offsetX:e.offsetX,offsetY:e.offsetY},c=2*Math.PI,l=uy(t),u=hb(t)??`wire`,d={model:u,inputs:e,count:r,wire:{model:u,phiMax:oy(t.phiMax,p),p:u===`arch`?gb(t):t.p,...u===`arch`?{archTable:Float32Array.from(ts(gb(t)))}:{},eRef:sy(t.phiRef),twist:oy(t.twist,f),alpha:(t.gravityAlpha%c+c)%c,beta:Math.min(Math.PI/2,Math.max(0,t.gravityBeta)),smax:l.smax,lref:l.lref,ratio:gy(t),unit:_y(t),points:i},light:{x:t.light.dir.x,y:t.light.dir.y,tanElevation:Math.tan(t.elevation)},knots:!0};e.gpu=d;let m=Array.from(a,()=>s);e.grid=a,e.levels={levels:m,stretches:a,gpu:{...d,knots:!1}},e.table={levels:m,stretches:a,gpu:d}}function*Sb(e,t,n){let r=e.stitches,i=r.length,a=lb(t),o=a.length,s=Ov(t),{reserve:c,...l}=bv(t.model),u=Array.from(a,()=>({count:i,start:Uint32Array.from({length:i+1},(e,t)=>t*s),center:new Float64Array(i*s*3),shadow:new Float64Array(i*s*2),normal:new Float64Array(i*s*2),lightSide:new Float64Array(i*s),offsetX:e.offsetX,offsetY:e.offsetY})),d=Math.min(fb,Math.max(1,i)),f={count:d,start:Uint32Array.from({length:d+1},(e,t)=>t*s),center:new Float64Array(d*s*3),shadow:new Float64Array(d*s*2),normal:new Float64Array(d*s*2),lightSide:new Float64Array(d*s)};for(let n=0;n<o;n+=1){let o={...t,stretch:a[n]},c=u[n];for(let t=0;t<i;t+=d){let n=Math.min(d,i-t),a={...f,count:n,start:f.start.subarray(0,n+1)};Ty(a,r.slice(t,t+n),o,l),pb+=n,jy(a,e.offsetX,e.offsetY),c.center.set(a.center.subarray(0,n*s*3),t*s*3),c.shadow.set(a.shadow.subarray(0,n*s*2),t*s*2),c.normal.set(a.normal.subarray(0,n*s*2),t*s*2),c.lightSide.set(a.lightSide.subarray(0,n*s),t*s),yield}}let p=n?yield*wb(e,t,n,u):void 0;p||(e.grid=a,e.tops=yield*Cb(u,i),e.levels={levels:u,stretches:a},yield);let m=yield*jb(e,t,u,a);if(p){for(let e=0;e<o;e+=1)yield*Db(u[e],t,p,()=>[e,e,0]);if(m){let e=m.items.length;for(let n=0;n<e;n+=1)yield*Db(m.items[n],t,p,t=>Eb(a,m.knots[t*e+n]))}e.grid=a,e.tops=yield*Cb(u,i),e.levels={levels:u,stretches:a},yield}if(m){let t=m.items.length,n=new Float64Array(t*i);for(let e=0;e<t;e+=1){let t=m.items[e];for(let r=0;r<i;r+=1){let a=0;for(let e=t.start[r];e<t.start[r+1];e+=1)t.center[e*3+2]>a&&(a=t.center[e*3+2]);n[e*i+r]=a,(r+1)%fb===0&&(yield)}yield}e.layerTops=n}e.table=m?{levels:u,stretches:a,layers:m}:e.levels,p?.fix&&e.table&&(e.table.stackLift=p.fix)}function*Cb(e,t){let n=new Float64Array(e.length*t);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<t;e+=1){let a=0;for(let t=i.start[e];t<i.start[e+1];t+=1)i.center[t*3+2]>a&&(a=i.center[t*3+2]);n[r*t+e]=a,(e+1)%fb===0&&(yield)}}return n}function*wb(e,t,n,r){let i=[];for(let a of r){let r=a.start[a.count],o=Float64Array.from(a.center.subarray(0,r*3));for(let t=0;t<r;t+=1)o[t*3]-=e.offsetX,o[t*3+1]-=e.offsetY;let s={...a,center:o},c,l=!1,u=e.controller.signal;for(Mh(ky(s,t,n),u).then(e=>{c=e},e=>{Df(e)||console.error(e),l=!0}),yield;c===void 0&&!l;)yield`wait`;let d=c;i.push(d&&d.ok&&d.s.length>=r&&d.lift.length>=r?{s:d.s,lift:d.lift}:void 0)}return i.fix=yield*Tb(e,t,n,r,i),i}function*Tb(e,t,n,r,i){let a=r.length;if(a<2)return;let o=Math.floor(a/2),s=r[o],c=s.start[s.count],l=Float64Array.from(s.center.subarray(0,c*3));for(let t=0;t<c;t+=1)l[t*3]-=e.offsetX,l[t*3+1]-=e.offsetY;let u=Pp(ky({...s,center:l},t,n));yield;let d=i[o],f=new Int32Array(c).fill(-1);for(let e=0;e<c;e+=1){let t=-1/0;for(let n=u.nbrStart[e];n<u.nbrStart[e+1];n+=1){let r=u.nbr[n],i=l[r*3+2]*(d?d.s[r]:1)+(d?d.lift[r]:0);i>t&&(t=i,f[e]=u.stitchOf[r])}}yield;let p=new Int32Array(c).fill(-1),m=new Int32Array(c).fill(-1),h=new Float32Array(c);for(let e=0;e<s.count;e+=1){let t=s.start[e],n=s.start[e+1],r=new Int32Array(n-t).fill(-1),i=-1;for(let e=t;e<n;e+=1)f[e]>=0&&(i=e),r[e-t]=i;i=-1;for(let e=n-1;e>=t;--e){f[e]>=0&&(i=e);let n=r[e-t],a=i;n>=0&&a>=0?(p[e]=f[n],m[e]=f[a],h[e]=a>n?(e-n)/(a-n):0):(n>=0||a>=0)&&(p[e]=m[e]=f[n>=0?n:a])}(e+1)%fb===0&&(yield)}let g=new Float32Array(c*a);for(let e=0;e<a;e+=1){let t=i[e];if(t)for(let n=0;n<c;n+=1)g[n*a+e]=t.lift[n]}let _=Math.tan(t.elevation),v=t.light.dir,y=_!==0&&Number.isFinite(_)?[-v.x/_,-v.y/_]:[0,0],b=new Float64Array(s.count);for(let e=0;e<s.count;e+=1){let t=0;for(let n=s.start[e];n<s.start[e+1];n+=1){let e=1/0,r=-1/0;for(let t=0;t<a;t+=1){let i=g[n*a+t];i<e&&(e=i),i>r&&(r=i)}p[n]>=0&&r-e>t&&(t=r-e)}b[e]=t}return{depL:p,depR:m,weight:h,lift:g,grid:Float64Array.from(lb(t)),shadowShift:y,range:b}}function Eb(e,t){let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=Math.min(n-1,i+1),o=e[a]-e[i];return[i,a,o>0?Math.min(1,Math.max(0,(r-e[i])/o)):0]}function*Db(e,t,n,r){let i=Math.tan(t.elevation),a=t.light.dir;for(let t=0;t<e.count;t+=1){let[o,s,c]=r(t),l=n[o],u=n[s];for(let n=e.start[t];n<e.start[t+1];n+=1){let t=l?l.s[n]:1,r=l?l.lift[n]:0,o=t+((u?u.s[n]:1)-t)*c,s=r+((u?u.lift[n]:0)-r)*c;(o!==1||s!==0)&&(e.center[n*3+2]=e.center[n*3+2]*o+s,Oy(e,n,a,i))}(t+1)%fb===0&&(yield)}}var Ob=32,kb=.1;function Ab(e,t){return e<=0?t/4:(e+t)/2}function*jb(e,t,n,r){let i=e.stitches,a=i.length,o=r.length;if(a===0||o<2||o>Ob||py(t)||n.some(e=>e.count!==a))return;let s=Ov(t);if(n.some(e=>e.start[a]!==a*s))return;let c,{reserve:l,...u}=bv(t.model),d=(n,r)=>{let a=n.length;if(a===0)return[];(!c||c.count<a)&&(c={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*s),center:new Float64Array(a*s*3),shadow:new Float64Array(a*s*2),normal:new Float64Array(a*s*2),lightSide:new Float64Array(a*s)});let o={...c,count:a,start:c.start.subarray(0,a+1)};if(Ty(o,n.map(e=>i[e]),t,u,r),pb+=a,o.start[a]!==a*s)throw Error(`stretchLayersSteps: 線の点の数が threadPoints でない`);return jy(o,e.offsetX,e.offsetY),n.map((e,t)=>({e:r[t],center:o.center.slice(t*s*3,(t+1)*s*3),shadow:o.shadow.slice(t*s*2,(t+1)*s*2),normal:o.normal.slice(t*s*2,(t+1)*s*2),lightSide:o.lightSide.slice(t*s,(t+1)*s)}))},f=(e,t)=>{let i=n[e],a=t*s;return{e:r[e],center:i.center.slice(a*3,(a+s)*3),shadow:i.shadow.slice(a*2,(a+s)*2),normal:i.normal.slice(a*2,(a+s)*2),lightSide:i.lightSide.slice(a,a+s)}},p=(e,t,n)=>{let r=0;for(let i=0;i<e.center.length;i+=1){let a=Math.abs((e.center[i]+t.center[i])/2-n.center[i]);a<=r||(r=Number.isFinite(a)?a:1/0)}return r},m=[],h=[];for(let e=0;e<a;e+=1){m.push(Array.from({length:o},(t,n)=>f(n,e)));for(let t=0;t+1<o;t+=1)h.push({line:e,left:m[e][t],right:m[e][t+1]});(e+1)%fb===0&&(yield)}for(;h.length>0;){let e=new Map;for(let t=0;t<h.length;t+=fb){let n=h.slice(t,t+fb),r=d(n.map(e=>e.line),n.map(e=>Ab(e.left.e,e.right.e)));n.forEach((t,n)=>{let i=p(t.left,t.right,r[n]);if(!(i>kb))return;let a=e.get(t.line)??[];a.push({q:t,mid:r[n],error:i}),e.set(t.line,a)}),yield}let t=[],n=0;for(let[r,i]of e){let e=m[r];i.sort((e,t)=>t.error-e.error);for(let{q:n,mid:a}of i){if(e.length>=Ob)break;e.splice(e.indexOf(n.left)+1,0,a),t.push({line:r,left:n.left,right:a},{line:r,left:a,right:n.right})}n+=1,n%fb===0&&(yield)}h=t}let g=o;for(let e of m)e.length>g&&(g=e.length);let _=g,v=new Float32Array(a*_),y=[];for(let t=0;t<_;t+=1){let r={count:a,start:n[0].start.slice(),center:new Float64Array(a*s*3),shadow:new Float64Array(a*s*2),normal:new Float64Array(a*s*2),lightSide:new Float64Array(a*s),offsetX:e.offsetX,offsetY:e.offsetY};for(let e=0;e<a;e+=1){let n=m[e],i=n[Math.min(t,n.length-1)],a=e*s;r.center.set(i.center,a*3),r.shadow.set(i.shadow,a*2),r.normal.set(i.normal,a*2),r.lightSide.set(i.lightSide,a),v[e*_+t]=i.e,(e+1)%fb===0&&(yield)}y.push(r),yield}return{items:y,knots:v}}var Mb=4,Nb;function Pb(e,t,n){let r=e.stretchJob,i=e.localStitches,a=i.length;if(!r||r.stitches!==i||a===0||n===r.levels&&r.table!==r.levels)return;if(n.gpu)return e.renderer.stretchTop?.(n,t,oy(e.resolved.stretch,2));let o=n.layers;if(o&&n===r.table&&r.layerTops)return Fb(o,r.layerTops,a,t,oy(e.resolved.stretch,2),n.stackLift);let s=r.grid,c=r.tops;if(!s||!c||c.length!==s.length*a)return;let l=s.length,u=oy(e.resolved.stretch,2),d=Math.min(Mb,a),f=new Int32Array(d).fill(-1),p=new Float64Array(d).fill(-1/0);for(let e=0;e<a;e+=1){let n=t!==void 0&&t.length===a?t[e]:u,r=Math.min(s[l-1],Math.max(s[0],Number.isFinite(n)?n:s[0])),i=0;for(let e=1;e<l-1;e+=1)r>=s[e]&&(i=e);let o=s[i+1]-s[i],m=o>0?Math.min(1,Math.max(0,(r-s[i])/o)):0,h=c[i*a+e],g=h+(c[(i+1)*a+e]-h)*m;if(!(g>p[d-1]))continue;let _=d-1;for(;_>0&&g>p[_-1];)p[_]=p[_-1],f[_]=f[_-1],--_;p[_]=g,f[_]=e}let m=Ov(e.resolved);Nb&&Nb.start[1]===m||(Nb={count:1,start:Uint32Array.from([0,m]),center:new Float64Array(m*3),shadow:new Float64Array(m*2),normal:new Float64Array(m*2),lightSide:new Float64Array(m)});let h=Nb,{reserve:g,..._}=bv(e.resolved.model),v=0;for(let n of f){if(n<0)continue;let r=t!==void 0&&t.length===a?t[n]:u;Ty(h,[i[n]],e.resolved,_,[r]);for(let e=0;e<m;e+=1)h.center[e*3+2]>v&&(v=h.center[e*3+2])}return v}function Fb(e,t,n,r,i,a){let o=e.items.length,s=e.knots,c=r!==void 0&&r.length===n,l=a&&c?(e,t)=>Ib(a,r,e,r[t]):void 0,u=Math.min(Mb,n),d=new Int32Array(u).fill(-1),f=new Float64Array(u).fill(-1/0),p=new Int32Array(u),m=new Float64Array(u);for(let e=0;e<n;e+=1){let c=r!==void 0&&r.length===n?r[e]:i,h=e*o,g=Math.min(s[h+o-1],Math.max(s[h],Number.isFinite(c)?c:s[h])),_=0;for(let e=1;e<o-1;e+=1)g>=s[h+e]&&s[h+e+1]>s[h+e]&&(_=e);let v=s[h+_],y=s[h+_+1],b=v<=0,x=b?Math.sqrt(Math.max(g,0)):g-v,S=b?Math.sqrt(Math.max(y,0)):y-v,C=S>0?Math.min(1,Math.max(0,x/S)):0,w=t[_*n+e],T=w+(t[(_+1)*n+e]-w)*C+(l&&a?.range?a.range[e]:0);if(!(T>f[u-1]))continue;let E=u-1;for(;E>0&&T>f[E-1];)f[E]=f[E-1],d[E]=d[E-1],p[E]=p[E-1],m[E]=m[E-1],--E;f[E]=T,d[E]=e,p[E]=_,m[E]=C}let h=0;for(let t=0;t<u;t+=1){let n=d[t];if(n<0)continue;let r=e.items[p[t]],i=e.items[p[t]+1],a=m[t];for(let e=r.start[n];e<r.start[n+1];e+=1){let t=r.center[e*3+2]+(i.center[e*3+2]-r.center[e*3+2])*a+(l?l(e,n):0);t>h&&(h=t)}}return h}function Ib(e,t,n,r){let i=e.grid.length,a=t=>{let[r,a,o]=Eb(e.grid,t),s=e.lift[n*i+r];return s+(e.lift[n*i+a]-s)*o},o=e.depL[n];if(o<0)return 0;let s=a(r),c=a(t[o])-s,l=e.depR[n];return c+((l<0?c:a(t[l])-s)-c)*e.weight[n]}function Lb(e){let t=e.resolved,n=by(t),r=[n,t.k,t.heightMode,t.heightMax,t.stitchLayout],i=e.flowL0;if(i&&Hv(i.stitches,e.localStitches)&&Ny(i.key,r))return i.l0;let a=Float64Array.from(e.localStitches,e=>A(e,xy(Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y),t,n)));return e.flowL0={stitches:e.localStitches,key:r,l0:a},a}function Rb(e,t,n,r,i){if(t.count!==e.localStitches.length)return t;let a=zb(e,n,r,i);return a?{...t,flow:a}:t}function zb(e,t,n,r){let i=e.resolved;if(!(Number.isFinite(i.fuzzAmount)&&i.fuzzAmount>0))return;let a=e.localStitches.length;return{stretches:t!==void 0&&t.length===a?t:new Float64Array(a).fill(oy(i.stretch,2)),l0:Lb(e),mode:gy(i)?`ratio`:`absolute`,unit:_y(i),order:n,starts:r}}function Bb(e){return e.stretches?Array.from(e.stretches):e.localStitches.map(()=>e.resolved.stretch)}function Vb(e){let t=e.resolved.fuzzAmount;return e.snapshot?.stitchLayout===`line`&&!(Number.isFinite(t)&&t>0)}function Hb(e){if(!ub(e)||py(e.resolved)||e.renderer.prepareStretch===void 0)return!1;let t=e.renderer.stretchStyleUsable;return t===void 0||t(Gv(e,u(e.resolved)))}function Ub(e){if(!Hb(e))return!1;let t=_b(e);return t.table!==void 0&&e.renderer.stretchReady?.(t.table,Gv(e,u(e.resolved)))===!0}function Wb(e,t){let n=e.renderer;if(!Hb(e)||!n.prepareStretch)return`refused`;let r=_b(e),i=Gv(e,u(e.resolved)),a=Vb(e);if(bb(e,r),r.gpu&&r.table)return n.prepareStretch(r.table,i,t);for(;!r.table&&t();){if(a&&r.levels&&n.stretchReady?.(r.levels,i)!==!0){if(n.prepareStretch(r.levels,i,t)===`refused`)return`refused`;continue}let e=r.steps.next();if(e.done&&!r.table)return`refused`;if(e.value===`wait`)break}return r.table?n.prepareStretch(r.table,i,t):`pending`}var Gb=!1,Kb=!1;function qb(){if(Kb||typeof window>`u`||typeof window.addEventListener!=`function`)return;Kb=!0;let e=()=>{Gb=!0};for(let t of[`pointerdown`,`keydown`,`input`])window.addEventListener(t,e,{capture:!0,passive:!0})}function Jb(){let e=globalThis.navigator?.scheduling;return typeof e?.isInputPending==`function`&&e.isInputPending()===!0}var Yb=12,Xb=4;function Zb(e){if(e.stretchIdle||!Hb(e))return;e.stretchIdle=!0,qb();let t=t=>{if(e.stretchIdle=!1,Gb){Gb=!1,Zb(e);return}let n=performance.now(),r=pb,i=t&&!t.didTimeout?Yb:Xb,a=()=>{if(Gb||Jb()||pb-r+fb>512)return!1;let e=performance.now()-n;return e>=i?!1:!t||t.didTimeout||t.timeRemaining()>1||e===0},o;try{o=Wb(e,a)}catch(e){console.error(e),o=`refused`}if(o===`pending`){Zb(e);return}let s=e.stretchWaiters;e.stretchWaiters=void 0;for(let t of s??[])t(o===`ready`&&Ub(e))},n=globalThis.requestIdleCallback;typeof n==`function`?n.call(globalThis,t,{timeout:200}):setTimeout(()=>t(),16)}var Qb=new WeakMap,$b=new WeakMap;function ex(e,t,n,r){let i=n??document.querySelector(`canvas`);if(!i)return;let a=Xv.get(i);if(!a?.snapshot)return;a.stretchFrameSeq+=1,a.resolved={...a.resolved,stretch:oy(e,2)},a.stretches=!t&&r!==void 0&&r.length===a.localStitches.length?Float64Array.from(r,e=>oy(e,2)):void 0,a.itemsCache=void 0;let o=Gv(a,u(a.resolved)),s=a.snapshot,c=!1,l;if(!t&&ub(a)&&Hb(a)){let e=_b(a);if(e.table&&a.renderer.stretchReady?.(e.table,o)===!0)l=e.table;else if(Vb(a)&&!e.gpu&&!a.stack){for(;!e.levels&&!e.steps.next().done;);e.levels&&a.renderer.prepareStretch?.(e.levels,o,()=>!0,!0)===`ready`&&(l=e.levels)}(l===void 0||l!==e.table)&&Zb(a)}if(Qb.get(i)===`cpu`&&(l=void 0),l){let e=a.stretches?Float32Array.from(a.stretches):void 0,t=zb(a,a.stretches,s.stitchOrder,s.stitchSectionStarts),n=Pb(a,a.stretches,l);c=a.renderer.drawStretch?.(l,{e:a.resolved.stretch,lines:e,...t?{flow:t}:{},...n===void 0?{}:{zLimit:n}},o)===!0}if(c){let e=a.resolved,t=a.stretches,n=a.localStitches,r=a.stack,i=a.offsetX,o=a.offsetY;s.peek=()=>{let s=(a.levelStage??=Vy()).buildCached(n,e,t,r);return jy(s,i,o),Uy(s)}}else{let e=a.stretchFrameSeq,n=()=>{a.typedItems=a.itemsStage.buildCached(a.localStitches,a.resolved,a.stretches,a.stack,()=>{a.stretchFrameSeq===e&&Xv.get(i)===a&&a.snapshot===s&&n()}),jy(a.typedItems,a.offsetX,a.offsetY);let r=Rb(a,a.typedItems,a.stretches,s.stitchOrder,s.stitchSectionStarts);a.renderer.drawTyped(Yv(r,a.resolved.threadShow),Gv(a,u(a.resolved)));let o=a.localStitches,c=a.resolved,l=a.stretches,d=a.stack,f=a.offsetX,p=a.offsetY;s.peek=()=>{let e=(a.levelStage??=Vy()).buildCached(o,c,l,d);return jy(e,f,p),Uy(e)},t&&(s.items=Uy(a.typedItems))};n()}return $b.set(i,c?`table`:`cpu`),s.params.stretch=a.resolved.stretch,s.animFrames+=1,s.playing=!t,s.typedAllocations=a.itemsStage.allocations,s}function tx(e){let t={};for(let n of Array.from(e.attributes))t[n.name]=n.value;return{tag:e.localName,attrs:t,children:Array.from(e.children,tx)}}function nx(e){if(typeof e!=`string`||e.trim()===``)return null;let t;try{t=new DOMParser().parseFromString(e,`image/svg+xml`)}catch{return null}if(t.getElementsByTagName(`parsererror`).length>0)return null;let n=t.documentElement;return!n||n.localName!==`svg`?null:tx(n)}function rx(e){let t=nx(e);return t?{q:Mu(t),notes:Nu(t)}:{q:null,notes:[`SVG として読めなかった`]}}var ix=1,ax=2,ox=class{bytes=[];unsigned(e){let t=e;for(;t>=128;)this.bytes.push(t%128|128),t=Math.floor(t/128);this.bytes.push(t)}signed(e){let t=e<0,n=Math.abs(e),r=n%64;n=Math.floor(n/64),this.bytes.push(r|(t?64:0)|(n>0?128:0)),n>0&&this.unsigned(n)}byte(e){this.bytes.push(e)}result(){return Uint8Array.from(this.bytes)}},sx=class extends Error{},cx=class{bytes;at=0;constructor(e){this.bytes=e}get remaining(){return this.bytes.length-this.at}byte(){if(this.at>=this.bytes.length)throw new sx;return this.bytes[this.at++]}more(e,t){let n=e,r=t;for(;;){let e=this.byte();if(n+=(e&127)*r,!Number.isSafeInteger(n))throw new sx;if(!(e&128))return n;if(r*=128,r>2**53-1)throw new sx}}unsigned(){return this.more(0,1)}signed(){let e=this.byte(),t=e&128?this.more(e&63,64):e&63;return e&64?t===0?0:-t:t}done(){return this.at===this.bytes.length}};function lx(e,t){let n=new ox;n.byte(t.length>0?ax:ix),n.unsigned(e.width),n.unsigned(e.height),n.unsigned(e.lines.length);for(let t of e.lines){n.byte(+!!t.closed),n.unsigned(t.ops.length);for(let e of t.ops)n.byte(+(e===`C`));for(let e=0;e<t.pts.length;e+=1)n.signed(t.pts[e])}if(t.length>0){n.unsigned(t.length);for(let e of t)n.byte(e)}return n.result()}function ux(e){let t=new cx(e),n=t.byte();if(n!==ix&&n!==ax)throw new sx;let r=t.unsigned(),i=t.unsigned(),a=t.unsigned();if(a*4>t.remaining)throw new sx;let o=[];for(let e=0;e<a;e+=1){let e=t.byte();if(e!==0&&e!==1)throw new sx;let n=t.unsigned();if(n>t.remaining)throw new sx;let r=``,i=2;for(let e=0;e<n;e+=1){let e=t.byte();if(e===0)r+=`L`,i+=2;else if(e===1)r+=`C`,i+=6;else throw new sx}if(i>t.remaining)throw new sx;let a=Array(i);for(let e=0;e<i;e+=1)a[e]=t.signed();o.push({closed:e===1,ops:r,pts:a})}let s=[];if(n===ax){let e=t.unsigned();if(e===0||e>ku.length)throw new sx;let n=new Set;for(let r=0;r<e;r+=1){let e=t.byte();if(e>=ku.length||n.has(e))throw new sx;n.add(e),s.push(ku[e])}}if(!t.done())throw new sx;return{q:{width:r,height:i,lines:o},notes:s}}var dx=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,fx=new Map(Array.from(dx,(e,t)=>[e,t]));function px(e){let t=``;for(let n=0;n<e.length;n+=3){let r=e[n],i=n+1<e.length?e[n+1]:0,a=n+2<e.length?e[n+2]:0,o=r<<16|i<<8|a;t+=dx[o>>18&63]+dx[o>>12&63],n+1<e.length&&(t+=dx[o>>6&63]),n+2<e.length&&(t+=dx[o&63])}return t}function mx(e){if(e.length%4==1)return null;let t=new Uint8Array(Math.floor(e.length*3/4)),n=0,r=0,i=0;for(let a of e){let e=fx.get(a);if(e===void 0)return null;r=(r<<6|e)&16777215,n+=6,n>=8&&(n-=8,t[i++]=r>>n&255)}return i===t.length?t:null}async function hx(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}async function gx(e,t=[]){let n=[];for(let e of t){let t=ku.indexOf(e);t>=0&&!n.includes(t)&&n.push(t)}return px(await hx(lx(e,n),new CompressionStream(`deflate-raw`)))}async function _x(e){try{if(typeof e!=`string`||e===``)return null;let t=mx(e);return!t||t.length===0?null:ux(await hx(t,new DecompressionStream(`deflate-raw`)))}catch{return null}}var vx=[[`bezier`,`ベジェ`],[`catenary`,`懸垂線`],[`arch`,`倒れるアーチ`],[`wire`,`張り`]],yx=[[`する`,`し`],[`切る`,`切り`],[`足す`,`足し`],[`揃える`,`揃え`],[`削る`,`削り`],[`見せる`,`見せ`]];function bx(e){for(let[t,n]of yx)if(e.endsWith(t))return e.slice(0,e.length-t.length)+n;throw Error(`連用形の表に無い終わりの節: ${e}`)}var xx=(e,t,n,r=[])=>({kind:e,end:t,joint:bx(t),text:``,holds:n,selects:r}),Sx=(e,t,n=[])=>xx(`config`,e,t,n),Cx=(e,t,n=[])=>xx(`amount`,e,t,n),wx=(e,t)=>({kind:`dim`,end:``,joint:``,text:e,holds:t,selects:[]}),Tx=e=>Number.isFinite(e)&&e>0;function Ex(e){let t=bv(e.model);return vx.find(([e])=>bv(e)===t)?.[0]??`bezier`}var Dx=e=>e.printShow===`on`?`on`:`off`,Ox=e=>e.threadShow===`off`?`off`:`on`,kx=e=>e.section===`band`,Ax=e=>e.material===`silk`,jx=e=>e.material===`rubber`,Mx=e=>e.material===`glass`,Nx=e=>Ax(e)?`silk`:jx(e)?`rubber`:Mx(e)?`glass`:`standard`,Px=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,Fx=e=>e.glassMode===`scatter`?`scatter`:`absorb`,Ix=e=>e.stitchLayout===`flow`?`flow`:e.stitchLayout===`stroke`?`stroke`:e.stitchLayout===`line`?`line`:`flat`,Lx=e=>e.linePlace===`corner`?`corner`:`even`,Rx=e=>e.lineSource===`svg`?`svg`:`text`,zx=e=>e.strokeOver===`on`?`on`:`off`,Bx=e=>e.strokeOverlap===`stack`?`stack`:`exclusive`,Vx=e=>e.strokeOverTrim===`off`?`off`:`on`,Hx=e=>e.strokePhase===`off`?`off`:`on`,Ux=e=>e.strokeTipFill===`off`?`off`:`on`,Wx=e=>e.strokeTCut===`on`?`on`:`off`,Gx=e=>e.strokeSource===`kanjivg`?`kanjivg`:`outline`,Kx=e=>e.heightMode===`free`?`free`:`gap`,qx=e=>e.stretchOrder!==`together`,Jx=e=>Number.isFinite(e.stretchPull)?e.stretchPull:Q.stretchPull,Yx=e=>Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:Q.stretchPullDelay,Xx=e=>e.stretchMode!==`absolute`,Zx=e=>e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,Qx=e=>Zx(e)===`speed`,$x=e=>Zx(e)===`smooth`,eS=e=>e.stretchGroup===`section`,tS=[wx(`WebGL で描くときだけ効く`,({webgl:e})=>e!==!1)],nS=Sx(`断面を帯にする`,({params:e})=>kx(e),[`section`]),rS=Sx(`断面を丸にする`,({params:e})=>!kx(e),[`section`]),iS=Sx(`素材をガラス以外にする`,({params:e})=>!Mx(e),[`material`]),aS={kind:`config`,end:``,joint:``,text:`標準の素材には照りが無いので効かない(シルク・ゴムは素材の鋭さのつまみが効く)`,holds:()=>!1,selects:[]},oS=Cx(`伸びを 0 より大きくする`,({params:e})=>Tx(e.stretch)),sS=[Sx(`形を張りにする`,({params:e})=>Ex(e)===`wire`,[`model`]),oS],cS=Cx(`たわみの上限を 0 より大きくする`,({params:e})=>Tx(e.wireSmax)),lS=[...sS,cS],uS=[...sS,Cx(`輪の傾きか重力と布の角を 0 より大きくする`,({params:e})=>Tx(e.twist)||Tx(e.gravityBeta)),Cx(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>Tx(e.twist)||Tx(e.wireSmax))],dS=[...sS,Cx(`重力と布の角を 90° より小さくする`,({params:e})=>e.gravityBeta<Math.PI/2-1e-9),cS],fS=[...tS,Sx(`下絵を見せる`,({params:e})=>Dx(e)===`on`,[`printShow`])],pS=[Sx(`縫い目の敷き方を線に沿う以外にする`,({params:e})=>Ix(e)!==`line`,[`stitchLayout`])],mS=[Sx(`縫い目の敷き方を線に沿うにする`,({params:e})=>Ix(e)===`line`,[`stitchLayout`])],hS=[...mS,Sx(`線の出どころを SVG の線にする`,({params:e})=>Rx(e)===`svg`,[`lineSource`])],gS=[...fS,...hS,wx(`SVG の線で縫えたときだけ効く。今は字の輪郭で縫っている`,e=>e.lineSourceDrawn!==`text`)],_S=[...mS,Sx(`針の落とし方を角に合わせるにする`,({params:e})=>Lx(e)===`corner`,[`linePlace`])],vS=[Sx(`縫い目の敷き方を流れにする`,({params:e})=>Ix(e)===`flow`,[`stitchLayout`])],yS=[Sx(`縫い目の敷き方を流れか画にする`,({params:e})=>{let t=Ix(e);return t===`flow`||t===`stroke`},[`stitchLayout`])],bS=[Sx(`縫い目の敷き方を画にする`,({params:e})=>Ix(e)===`stroke`,[`stitchLayout`])],xS=[...bS,Sx(`交わりの重ねを重ねるにする`,({params:e})=>Bx(e)===`stack`,[`strokeOverlap`])],SS=[...bS,Sx(`交わりの重ねを重ねるにするか交わりの上の画を削る`,({params:e})=>Bx(e)===`stack`||Vx(e)===`on`,[`strokeOverlap`,`strokeOverTrim`])],CS=[...bS,Sx(`交わりの重ねを重ねないにする`,({params:e})=>Bx(e)!==`stack`,[`strokeOverlap`]),Cx(`画の向きのぼかしを Infinity にする`,({params:e})=>e.strokeSigma===1/0)],wS=[...CS,Sx(`画の糸の並びを揃える`,({params:e})=>Hx(e)===`on`,[`strokePhase`])],TS=[...wS,Sx(`先端に糸を足す`,({params:e})=>Ux(e)===`on`,[`strokeTipFill`])],ES=[...bS,Sx(`T 字・角で画の受け持ちを切る`,({params:e})=>Wx(e)===`on`,[`strokeTCut`])],DS=[...bS,Sx(`画の出どころを書き順のデータにする`,({params:e})=>Gx(e)===`kanjivg`,[`strokeSource`])],OS=e=>Ix(e.params)===`stroke`&&Gx(e.params)===`kanjivg`?`書き順のデータの無い字にだけ効く`:null,kS=[Sx(`時間の決め方をなめらかにする`,({params:e})=>$x(e),[`stretchTiming`])],AS=[rS,...tS],jS=[...AS,Cx(`撚りの濃さを 0 より大きくする`,({params:e})=>Tx(e.ply))],MS=[...jS,Sx(`撚りの表し方を溝の凹凸にする`,({params:e})=>e.plyMode===`normal`,[`plyMode`])],NS=[...MS,Sx(`溝の形を切れ込みにする`,({params:e})=>e.plyProfile===`notch`,[`plyProfile`])],PS=[...tS,Sx(`素材をゴムにする`,({params:e})=>jx(e),[`material`])],FS=[...tS,Sx(`素材をガラスにする`,({params:e})=>Mx(e),[`material`])],IS=[...FS,Sx(`ガラスの分光の作り方を照りのずらしにする`,({params:e})=>Px(e)===`shift`,[`glassDispersionMode`])],LS=[...FS,nS],RS=[...LS,Sx(`ガラスの透け方を散乱にする`,({params:e})=>Fx(e)===`scatter`,[`glassMode`])],zS=[nS,Sx(`素材をガラス以外にする`,e=>!(e.webgl!==!1&&Mx(e.params)),[`material`])],BS=[...FS,rS],VS=[...tS,nS],HS=[...tS,Sx(`素材をシルクにする`,({params:e})=>Ax(e),[`material`])],US=Cx(`ガラスの影の透けを 1 より小さくする`,({params:e})=>!Mx(e)||!(Number.isFinite(e.glassShadowClear)&&e.glassShadowClear>=1),[`material`]),WS=[...tS,US],GS=Cx(`毛羽の量を 0 より大きくする`,({params:e})=>Tx(e.fuzzAmount)),KS=[...tS,GS,US],qS=KS,JS=Cx(`影の強さを 0 より大きくする`,({params:e})=>Tx(e.shadowStrength)),YS=Cx(`光源の大きさを 0 より大きくする`,({params:e})=>Tx(e.lightSize)),XS=[rS,...tS,iS,JS],ZS=[...XS,YS],QS=[...qS,Cx(`毛の影の強さを 0 より大きくする`,({params:e})=>Tx(e.fuzzShadow)),JS],$S=[...QS,YS],eC=tS,tC=`伸びの順を順番にする`,nC=Sx(tC,({params:e})=>qx(e),[`stretchOrder`]),rC=Sx(`時間の決め方を一定の時間にする`,({params:e})=>Zx(e)===`duration`,[`stretchTiming`]),iC={printShow:tS,printColor:fS,printOpacity:fS,angle:pS,pitch:pS,step:pS,minLen:pS,gravityBeta:lS,twist:[Cx(`伸びを 0 より大きくする`,({params:e})=>Ex(e)!==`wire`||Tx(e.stretch),[`model`])],align:uS,gravityAlpha:dS,wireSmax:sS,wireLref:lS,alignScale:[...uS,Cx(`向きの揃いを 0 より大きくする`,({params:e})=>Tx(e.align))],phiMax:[Sx(`形をベジェか倒れるアーチにする`,({params:e})=>{let t=Ex(e);return t===`bezier`||t===`arch`},[`model`]),oS],p:[Sx(`形を懸垂線か倒れるアーチにする`,({params:e})=>{let t=Ex(e);return t===`catenary`||t===`arch`},[`model`])],phiRef:[Sx(`形を懸垂線以外にする`,({params:e})=>Ex(e)!==`catenary`,[`model`]),oS,Cx(`倒れの上限を 0 より大きくする`,({params:e})=>Ex(e)===`wire`||Tx(e.phiMax),[`model`]),Cx(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>Ex(e)!==`wire`||Tx(e.twist)||Tx(e.wireSmax),[`model`])],ply:AS,lightSize:tS,lightAzimuth:[Cx(`光の高さを 90° より小さくする`,({params:e})=>e.elevation<Math.PI/2-1e-9)],shadowCoreDownscale:XS,shadowPenumbraDownscale:ZS,plyPitch:jS,plySlope:jS,plyContrast:jS,plyMode:jS,plyProfile:MS,plyGain:MS,plyNotch:NS,shininess:[...tS,aS],material:tS,heightMode:pS,heightMax:[Sx(`縫い目の敷き方を線に沿うにするか高さの決め方を上限で抑えるにする`,({params:e})=>Ix(e)===`line`||Kx(e)===`free`,[`stitchLayout`,`heightMode`])],flowSigma:vS,flowCoherence:yS,flowStop:yS,flowTurn:yS,flowSplit:yS,strokePrune:bS,strokeMerge:bS,strokeJoin:bS,strokeReach:bS,strokeOver:bS,strokeRow:bS,strokeSigma:bS,strokeOverlap:bS,strokeOverlapBend:SS,strokeOverlapBack:SS,strokeOverlapPress:xS,strokeOverTrim:bS,strokePhase:CS,strokePhaseAngle:wS,strokeEdgeInset:wS,strokePhaseSpread:wS,strokePhaseStretch:wS,strokeTipFill:wS,strokeTipGap:TS,strokeTipStop:TS,strokeTCut:bS,strokeTBack:ES,strokeCornerMinSep:ES,strokeRunLen:bS,lineStitch:mS,lineGap:mS,lineMinLength:mS,linePlace:mS,lineCornerAngle:_S,lineCornerWindow:_S,lineSource:mS,lineSvgSize:hS,lineFlatten:hS,lineCloseGap:hS,printWidth:gS,strokeSource:bS,strokeFoldBend:DS,strokeTurnMax:DS,strokeFoldWindow:DS,strokeFoldMinBox:DS,strokeFitGlobalIter:DS,strokeFitGlobalReach:DS,strokeFitSearch:DS,strokeFitSearchCost:DS,strokeFitStrokeIter:DS,strokeFitStrokeReach:DS,strokeFitAngle:DS,strokeFitSnapIter:DS,strokeFitSnapReach:DS,strokeFitSmooth:DS,strokeFitTip:DS,strokeFitJoinReach:DS,strokeFitJoinBand:DS,strokeFitCrossTol:DS,mergeGap:[Sx(`縫い目の敷き方を平行にする`,({params:e})=>Ix(e)===`flat`,[`stitchLayout`])],shadowRatio:[...pS,Sx(`高さの決め方を隙間で抑えるにする`,({params:e})=>Kx(e)===`gap`,[`heightMode`])],silkGloss:HS,silkSharpness:HS,silkShift:HS,silkStreak:HS,silkDim:HS,rubberGloss:PS,rubberSharpness:PS,rubberRim:PS,glassColor:LS,bandFront:zS,bandBack:zS,glassTint:FS,glassMode:LS,glassHaze:RS,glassEdge:FS,glassMirror:FS,glassGloss:FS,glassSharpness:FS,glassEta:FS,glassDispersion:FS,glassSecondGloss:FS,glassSecondWidth:FS,glassDispersionMode:FS,glassSecondShift:IS,glassShadowClear:FS,glassCausticGain:BS,glassCausticSamples:BS,glassCausticBend:BS,fuzzAmount:WS,fuzzLength:KS,fuzzCurl:KS,fuzzLean:KS,fuzzWidth:KS,fuzzOpacity:KS,fuzzRootDark:KS,fuzzTolerance:KS,fuzzShadow:qS,fuzzShadowDownscale:QS,fuzzShadowTolerance:QS,fuzzShadowTaps:$S,fuzzFlowReach:KS,fuzzHoleWindow:KS,bandThickness:VS,width:[Cx(`毛羽の量を 0 より大きくする`,({params:e})=>!kx(e)||Tx(e.fuzzAmount),[`section`,`material`])],threadColor:[rS],bandWidth:[nS],cameraDragTilt:eC,cameraDragTurn:eC,cameraWheelZoom:eC,cameraFov:tS,threadWiden:tS,threadMinRadius:tS,tuckRatio:tS,stretchDuration:[rC,Sx(`伸びの順を同時にする`,({params:e})=>!qx(e),[`stretchOrder`])],stretchLineDuration:[rC,nC],stretchSpeed:[Sx(`時間の決め方を同じ速さにする`,({params:e})=>Zx(e)!==`duration`,[`stretchTiming`]),Sx(tC,({params:e})=>!$x(e)||qx(e),[`stretchTiming`,`stretchOrder`]),Cx(`引かれの強さを 0 より大きくする`,({params:e})=>!$x(e)||Jx(e)>0),Cx(`引かれの遅れを 0 より大きくする`,({params:e})=>!$x(e)||Yx(e)>0)],stitchStyle:[...pS,nC],stretchPull:[nC],stretchPullDelay:[nC,Cx(`引かれの強さを 0 より大きくする`,({params:e})=>Jx(e)>0)],stretchSmoothAccel:kS,stretchSmoothDecay:kS,stretchSmoothSnap:kS,stretchSectionLag:[Sx(`再生の区切りを区画ごとにする`,({params:e})=>eS(e),[`stretchGroup`])],stretchUnit:[Sx(`伸びの測り方を絶対値にする`,({params:e})=>!Xx(e),[`stretchMode`])]};function aC(e,t){return iC[e]?.find(e=>!e.holds(t))??null}function oC(e){if(e.length===0)return``;let t=e[e.length-1];return[...e.slice(0,-1).map(e=>`${e.joint}、`),`${t.end}と`].join(``)}function sC(e,t){let n=aC(e,t);if(n===null)return null;if(n.kind===`dim`)return n.text;let r=iC[e].filter(e=>e.kind!==`dim`&&!e.holds(t)),i=r.find(e=>e.end===``);return i?i.text:`${oC(r)}効く`}var cC=new Set([`shininess`]),lC=Object.keys(iC);function uC(e,t){let n={params:t,webgl:void 0};return(iC[e]??[]).filter(e=>e.kind!==`dim`&&!e.holds(n))}function dC(e,t,n){let r=new Set;for(let i of lC){let a=uC(i,e);a.length!==0&&(a.some(e=>e.kind===`config`)||n.kind===`all`||n.kind===`select`&&iC[i].some(e=>e.selects.includes(n.key))||t.has(i))&&r.add(i)}return r}function fC(e,t){let n=new Map;for(let r of lC){if(!t.has(r)||cC.has(r))continue;let i=uC(r,e),a=i.map(e=>e.end).join(`\0`),o=n.get(a)??{missing:i,keys:[]};o.keys.push(r),n.set(a,o)}return[...n.values()].map(({missing:e,keys:t})=>({text:`${oC(e)}、${t.length} 個出る`,keys:t}))}var pC={shade:e=>e.webgl!==!1&&Mx(e.params)?`ガラスでは影にだけ効く`:null,material:e=>e.materialNote??null,fuzzAmount:e=>Tx(e.params.fuzzAmount)?e.hairNote??null:null,stitchLayout:e=>Ix(e.params)===`flat`?null:e.stitchLayoutNote??null,lineSource:e=>Ix(e.params)===`line`?e.lineSourceNote??null:null,strokeOverlap:e=>Ix(e.params)===`stroke`?e.strokeOverlapNote??null:null,strokeSource:e=>Ix(e.params)===`stroke`&&Gx(e.params)===`kanjivg`?e.strokeSourceNote??null:null,strokePrune:OS,strokeMerge:OS,strokeJoin:OS,strokeRow:OS,glassDispersionMode:e=>e.webgl!==!1&&Mx(e.params)&&!kx(e.params)&&Px(e.params)===`plate`?`平行な板は断面が帯のときだけ効く。断面が丸のときは跳ね返りの屈折で描く`:null,stretchSpeed:e=>$x(e.params)?`なめらかでは、縫い目の動きの重なりにだけ効く`:null},mC=`lineSvg`,hC=`text.font.background.pitch.width.angle.stitchLayout.flowSigma.flowCoherence.flowStop.flowTurn.flowSplit.strokePrune.strokeMerge.strokeJoin.strokeReach.strokeOver.strokeRow.strokeSigma.strokeOverlap.strokeOverlapBend.strokeOverlapBack.strokeOverlapPress.strokeOverTrim.strokePhase.strokePhaseAngle.strokeEdgeInset.strokePhaseSpread.strokePhaseStretch.strokeTipFill.strokeTipGap.strokeTipStop.strokeTCut.strokeTBack.strokeCornerMinSep.strokeRunLen.lineStitch.lineGap.lineMinLength.linePlace.lineCornerAngle.lineCornerWindow.lineSource.lineSvgSize.lineFlatten.lineCloseGap.threadShow.printShow.printColor.printOpacity.printWidth.strokeSource.strokeFoldBend.strokeTurnMax.strokeFoldWindow.strokeFoldMinBox.strokeFitGlobalIter.strokeFitGlobalReach.strokeFitSearch.strokeFitSearchCost.strokeFitStrokeIter.strokeFitStrokeReach.strokeFitAngle.strokeFitSnapIter.strokeFitSnapReach.strokeFitSmooth.strokeFitTip.strokeFitJoinReach.strokeFitJoinBand.strokeFitCrossTol.threadColor.model.stretch.stretchMode.stretchUnit.stretchTiming.stretchSpeed.stretchSmoothAccel.stretchSmoothDecay.stretchSmoothSnap.stretchGroup.stretchSectionLag.stretchDuration.stretchOrder.stretchLineDuration.stitchStyle.stretchPull.stretchPullDelay.twist.align.p.phiMax.phiRef.gravityBeta.gravityAlpha.wireSmax.wireLref.lightAzimuth.elevation.shadowStrength.lightSize.shadowPenumbraDownscale.shadowCoreDownscale.heightMode.shadowRatio.k.heightMax.shade.ply.plyPitch.plySlope.shininess.plyContrast.plyMode.plyProfile.plyGain.plyNotch.step.mergeGap.minLen.alignScale.section.bandWidth.bandFront.bandBack.bandThickness.material.silkGloss.silkSharpness.silkShift.silkStreak.silkDim.rubberGloss.rubberSharpness.rubberRim.glassColor.glassTint.glassMode.glassHaze.glassEdge.glassMirror.glassGloss.glassSharpness.glassEta.glassDispersionMode.glassDispersion.glassSecondGloss.glassSecondWidth.glassSecondShift.glassShadowClear.glassCausticGain.glassCausticSamples.glassCausticBend.fuzzAmount.fuzzLength.fuzzCurl.fuzzLean.fuzzWidth.fuzzOpacity.fuzzRootDark.fuzzTolerance.fuzzShadow.fuzzShadowDownscale.fuzzShadowTolerance.fuzzShadowTaps.fuzzFlowReach.fuzzHoleWindow.cameraDragTilt.cameraDragTurn.cameraWheelZoom.cameraFov.threadWiden.threadMinRadius.tuckRatio.threadPoints`.split(`.`),gC=[[`together`,`同時`],[`sequence`,`順番`]],_C=[[`on`,`見せる`],[`off`,`隠す`]],vC=[[`absolute`,`絶対値`],[`ratio`,`割合`]],yC=[[`speed`,`同じ速さ`],[`duration`,`一定の時間`],[`smooth`,`なめらか`]],bC=[[`all`,`全体`],[`section`,`区画ごと`]],xC=[[`machine`,`端から`],[`hand`,`中ほどから`]],SC=[[`flat`,`平行`],[`flow`,`流れ`],[`stroke`,`画`],[`line`,`線に沿う`]],CC=[[`even`,`等間隔`],[`corner`,`角に合わせる`]],wC=[[`text`,`字の輪郭`],[`svg`,`SVG の線`]],TC=[[`off`,`折れの小さい方が上`],[`on`,`折れの大きい方が上`]],EC=[[`exclusive`,`重ねない`],[`stack`,`重ねる`]],DC=[[`on`,`削る`],[`off`,`削らない`]],OC=[[`on`,`揃える`],[`off`,`揃えない`]],kC=[[`on`,`足す`],[`off`,`足さない`]],AC=[[`on`,`切る`],[`off`,`切らない`]],jC=[[`outline`,`字の輪郭`],[`kanjivg`,`書き順のデータ`]],MC=[[`gap`,`隙間で抑える`],[`free`,`上限で抑える`]],NC=[[`round`,`丸`],[`band`,`帯`]],PC=[[`standard`,`標準`],[`silk`,`シルク`],[`rubber`,`ゴム`],[`glass`,`ガラス`]],FC=[[`shade`,`明るさの縞`],[`normal`,`溝の凹凸`]],IC=[[`trt`,`跳ね返りの屈折`],[`shift`,`照りのずらし`],[`plate`,`平行な板`]],LC=[[`absorb`,`吸収`],[`scatter`,`散乱`]],RC=[[`wave`,`なだらか`],[`notch`,`切れ込み`],[`scallop`,`丸い膨らみ`]],zC=new Set([`gravityBeta`,`angle`,`lightAzimuth`,`elevation`,`phiMax`,`gravityAlpha`,`twist`,`cameraDragTilt`,`cameraDragTurn`,`lightSize`,`fuzzLean`,`flowTurn`,`glassSecondWidth`,`glassSecondShift`]),BC={width:`px`,bandWidth:`px`,bandThickness:`px`,threadWiden:`画素`,threadMinRadius:`画素`,tuckRatio:`× 糸の半径`,threadPoints:`個`,pitch:`px`,angle:`度`,step:`px`,mergeGap:`px`,minLen:`px`,flowSigma:`px`,flowStop:`× 糸の間隔`,flowTurn:`度`,flowSplit:`× 糸の間隔`,strokePrune:`× 画の半幅`,strokeMerge:`× 画の半幅`,strokeJoin:`度`,strokeReach:`× 画の半幅`,strokeRow:`px`,strokeSigma:`px`,strokeOverlapBend:`度`,strokeOverlapBack:`× 画の半幅`,strokeOverlapPress:`倍`,strokeTBack:`× 画の半幅`,strokeCornerMinSep:`度`,strokePhaseAngle:`度`,strokeEdgeInset:`× 糸の間隔`,strokePhaseSpread:`× 糸の間隔`,strokePhaseStretch:`割合`,strokeTipGap:`× 糸の間隔`,strokeTipStop:`× 糸の間隔`,strokeRunLen:`px`,strokeFoldBend:`度`,strokeTurnMax:`度`,strokeFoldWindow:`データの単位`,strokeFoldMinBox:`データの単位`,strokeFitGlobalIter:`回`,strokeFitGlobalReach:`× 半幅の中央値`,strokeFitSearch:`× 半幅の中央値`,strokeFitStrokeIter:`回`,strokeFitStrokeReach:`× 半幅の中央値`,strokeFitAngle:`度`,strokeFitSnapIter:`回`,strokeFitSnapReach:`× 半幅の中央値`,strokeFitSmooth:`× 半幅の中央値`,strokeFitTip:`× 半幅の中央値`,strokeFitJoinReach:`× 画の半幅`,strokeFitJoinBand:`× 相手の画の半幅`,strokeFitCrossTol:`個`,lineStitch:`px`,lineGap:`px`,lineMinLength:`px`,lineCornerAngle:`度`,lineCornerWindow:`px`,lineSvgSize:`px`,lineFlatten:`px`,lineCloseGap:`px`,printOpacity:`割合`,printWidth:`px`,silkDim:`割合`,glassSecondWidth:`度`,glassSecondShift:`度`,glassShadowClear:`割合`,glassCausticGain:`倍`,glassCausticSamples:`個`,lightAzimuth:`度`,elevation:`度`,lightSize:`度`,shadowPenumbraDownscale:`分の 1`,shadowCoreDownscale:`分の 1`,plyPitch:`× 糸の太さ`,plyNotch:`割合`,fuzzAmount:`本 / 糸の太さ`,fuzzLength:`× 糸の太さ`,fuzzLean:`度`,fuzzWidth:`× 糸の太さ`,fuzzOpacity:`割合`,fuzzRootDark:`割合`,fuzzTolerance:`画素`,fuzzShadow:`× 糸の影`,fuzzShadowDownscale:`分の 1`,fuzzShadowTolerance:`影の画素`,fuzzShadowTaps:`個`,fuzzFlowReach:`縫い目`,fuzzHoleWindow:`× 糸の太さ`,stretchUnit:`px`,stretchPullDelay:`ms`,stretchSpeed:`px/秒`,stretchDuration:`ms`,stretchLineDuration:`ms`,stretchSmoothAccel:`px/コマ²`,stretchSmoothDecay:`割合/コマ`,stretchSmoothSnap:`px`,stretchSectionLag:`ms`,shadowRatio:`倍`,k:`× 縫い目の長さ`,heightMax:`px`,phiMax:`度`,twist:`度`,gravityBeta:`度`,gravityAlpha:`度`,wireLref:`px`,alignScale:`px`,phiRef:`伸びと同じ`,cameraDragTilt:`度/px`,cameraDragTurn:`度/px`,cameraWheelZoom:`1/px`,cameraFov:`度`},VC={glassDispersion:e=>e.glassDispersionMode===`shift`?`rad`:``,stretch:e=>e.stretchMode===`absolute`?`× 伸びの単位`:`割合`},HC=2*Math.PI,UC=5,WC=1e3,GC=e=>Math.min(Math.PI/2,Math.max(0,e)),KC=e=>{let t=(e%HC+HC)%HC;return t<HC?t:0};function qC(e,t){return zC.has(e)?String(Math.round(t*180/Math.PI*1e9)/1e9):String(t)}function JC(e,t){if(typeof Q[e]!=`number`)return t;if(t.trim()===``)return;let n=Number(t),i=zC.has(e)?n*Math.PI/180:n;return r(e,i)?i:void 0}function YC(e){let t=e.trim(),n=/e-(\d+)$/i.exec(t);if(n)return Number(n[1]);let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function XC(e,t=e.value){return Number(t).toFixed(YC(e.step))}function ZC(e,t){let n=Math.max(XC(e,e.min).length,XC(e,e.max).length);t.style.setProperty(`--output-characters`,String(n))}function QC(e,t,n=e.value){t&&(t.textContent=XC(e,n))}function $C(){return i(``,Wv(window.location.search))}function ew(e){return e.trim()?`${e} を糸で刺繍した図`:`糸で刺繍した図(空)`}function tw(e){document.documentElement.style.backgroundColor=e,document.body.style.backgroundColor=`transparent`}function nw(e,t){let n=null,r=!1,i=()=>{n&&=(typeof n.removeEventListener==`function`?n.removeEventListener(`change`,o):n.removeListener(o),null)},a=()=>{n=e.matchMedia(`(resolution: ${e.devicePixelRatio}dppx)`),typeof n.addEventListener==`function`?n.addEventListener(`change`,o):n.addListener(o)},o=()=>{i(),r||(t(e.devicePixelRatio),r||a())};return a(),()=>{r=!0,i()}}function rw(){for(let e of document.querySelectorAll(`form fieldset > legend > button[aria-expanded]`)){let t=e.closest(`fieldset`);if(!t)continue;let n=n=>{e.setAttribute(`aria-expanded`,String(n)),t.toggleAttribute(`data-collapsed`,!n)};n(e.getAttribute(`aria-expanded`)!==`false`),e.addEventListener(`click`,()=>n(e.getAttribute(`aria-expanded`)!==`true`))}}function iw(){for(let e of document.querySelectorAll(`[data-build-version]`))e.textContent=`版 93a5b70 2026-12-07 00:46`}async function aw(e){rw(),iw();let t=e??document.querySelector(`canvas`)??void 0,n=Wv(window.location.search),r=i(window.location.search,n),a=Cy(r),o=a!==r,s=null,c=new URLSearchParams(window.location.search).get(mC);if(c!==null){let e=await _x(c);e&&(Jv({q:e.q,notes:e.notes}),s=await gx(e.q,e.notes).catch(()=>null))}let l=null,u=!1,f=!1,p=document.querySelector(`select[data-param="model"]`);if(!p)throw Error(`Missing control for model`);let m=bv(``);for(let[e,t]of vx)(e===`bezier`||bv(e)!==m)&&p.add(new Option(t,e));let h=document.querySelector(`select[data-param="section"]`);if(!h)throw Error(`Missing control for section`);for(let[e,t]of NC)h.add(new Option(t,e));let g=document.querySelector(`select[data-param="material"]`);if(!g)throw Error(`Missing control for material`);for(let[e,t]of PC)g.add(new Option(t,e));let _=document.querySelector(`select[data-param="plyMode"]`);if(!_)throw Error(`Missing control for plyMode`);for(let[e,t]of FC)_.add(new Option(t,e));let v=document.querySelector(`select[data-param="plyProfile"]`);if(!v)throw Error(`Missing control for plyProfile`);for(let[e,t]of RC)v.add(new Option(t,e));let y=document.querySelector(`select[data-param="glassDispersionMode"]`);if(!y)throw Error(`Missing control for glassDispersionMode`);for(let[e,t]of IC)y.add(new Option(t,e));let b=document.querySelector(`select[data-param="glassMode"]`);if(!b)throw Error(`Missing control for glassMode`);for(let[e,t]of LC)b.add(new Option(t,e));let x=document.querySelector(`select[data-param="stretchOrder"]`);if(!x)throw Error(`Missing control for stretchOrder`);for(let[e,t]of gC)x.add(new Option(t,e));let S=document.querySelector(`select[data-param="stretchMode"]`);if(!S)throw Error(`Missing control for stretchMode`);for(let[e,t]of vC)S.add(new Option(t,e));let C=document.querySelector(`select[data-param="stretchTiming"]`);if(!C)throw Error(`Missing control for stretchTiming`);for(let[e,t]of yC)C.add(new Option(t,e));let w=document.querySelector(`select[data-param="stretchGroup"]`);if(!w)throw Error(`Missing control for stretchGroup`);for(let[e,t]of bC)w.add(new Option(t,e));let T=document.querySelector(`select[data-param="stitchLayout"]`);if(!T)throw Error(`Missing control for stitchLayout`);for(let[e,t]of SC)T.add(new Option(t,e));let E=document.querySelector(`select[data-param="linePlace"]`);if(!E)throw Error(`Missing control for linePlace`);for(let[e,t]of CC)E.add(new Option(t,e));let D=document.querySelector(`select[data-param="lineSource"]`);if(!D)throw Error(`Missing control for lineSource`);for(let[e,t]of wC)D.add(new Option(t,e));for(let e of[`threadShow`,`printShow`]){let t=document.querySelector(`select[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);for(let[e,n]of _C)t.add(new Option(n,e))}let O=document.querySelector(`select[data-param="strokeOver"]`);if(!O)throw Error(`Missing control for strokeOver`);for(let[e,t]of TC)O.add(new Option(t,e));let k=document.querySelector(`select[data-param="strokeOverlap"]`);if(!k)throw Error(`Missing control for strokeOverlap`);for(let[e,t]of EC)k.add(new Option(t,e));let A=document.querySelector(`select[data-param="strokeOverTrim"]`);if(!A)throw Error(`Missing control for strokeOverTrim`);for(let[e,t]of DC)A.add(new Option(t,e));let j=document.querySelector(`select[data-param="strokePhase"]`);if(!j)throw Error(`Missing control for strokePhase`);for(let[e,t]of OC)j.add(new Option(t,e));let M=document.querySelector(`select[data-param="strokeTipFill"]`);if(!M)throw Error(`Missing control for strokeTipFill`);for(let[e,t]of kC)M.add(new Option(t,e));let N=document.querySelector(`select[data-param="strokeTCut"]`);if(!N)throw Error(`Missing control for strokeTCut`);for(let[e,t]of AC)N.add(new Option(t,e));let P=document.querySelector(`select[data-param="strokeSource"]`);if(!P)throw Error(`Missing control for strokeSource`);for(let[e,t]of jC)P.add(new Option(t,e));let F=document.querySelector(`select[data-param="heightMode"]`);if(!F)throw Error(`Missing control for heightMode`);for(let[e,t]of MC)F.add(new Option(t,e));let I=document.querySelector(`select[data-param="stitchStyle"]`);if(!I)throw Error(`Missing control for stitchStyle`);for(let[e,t]of xC)I.add(new Option(t,e));let L=document.querySelector(`input[data-param="stretch"]`);if(!L)throw Error(`Missing control for stretch`);L.max=`2`;let R=document.querySelector(`input[data-param="cameraFov"]`);if(!R)throw Error(`Missing control for cameraFov`);R.max=`60`;let z=new Map,ee=new Map;for(let e of hC){let t=document.querySelector(`[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);z.set(e,t);let n=document.querySelector(`output[for~="${t.id}"]`);n&&(ee.set(e,n),t instanceof HTMLInputElement&&t.type===`range`&&ZC(t,n))}let B=new Map;for(let e of hC){let t=BC[e],n=VC[e];if(t===void 0&&!n)continue;let r=z.get(e),i=document.createElement(`span`);i.className=`unit`,i.id=`${r.id}-unit`,t!==void 0&&(i.textContent=t),(ee.get(e)??r).after(i),r.setAttribute(`aria-describedby`,i.id),n&&B.set(e,i)}let V=()=>{for(let[e,t]of B){let n=VC[e](a);t.textContent!==n&&(t.textContent=n),t.hidden=n===``}},H=new Map;for(let e of hC){if(!iC[e]&&!pC[e])continue;let t=z.get(e),n=document.createElement(`button`);n.type=`button`,n.className=`note`,n.id=`${t.id}-note`,n.hidden=!0,n.setAttribute(`aria-expanded`,`false`),(pC[e]||(iC[e]??[]).some(e=>e.kind!==`config`))&&(n.dataset.reserve=``),n.addEventListener(`click`,()=>{n.setAttribute(`aria-expanded`,n.getAttribute(`aria-expanded`)===`true`?`false`:`true`)}),(t.closest(`.control`)??t.parentElement)?.append(n),t.setAttribute(`aria-describedby`,[t.getAttribute(`aria-describedby`),n.id].filter(Boolean).join(` `)),H.set(e,n)}let te=new Map;for(let e of hC){if(!(iC[e]??[]).some(e=>e.kind!==`dim`))continue;let t=z.get(e);te.set(e,t.closest(`.control`)??t.parentElement)}let U=new Map,ne=e=>{let t=e.summary.getAttribute(`aria-expanded`)===`true`,n=t?JSON.stringify(e.bundles):``;n!==e.shown&&(e.shown=n,t?e.list.replaceChildren(...e.bundles.map(e=>{let t=document.createElement(`div`);t.className=`hidden-bundle`;let n=document.createElement(`p`);n.className=`hidden-bundle-text`,n.textContent=e.text;let r=document.createElement(`ul`);for(let t of e.keys){let e=document.createElement(`li`);e.textContent=W(t),r.append(e)}return t.append(n,r),t})):e.list.replaceChildren())};for(let e of te.values()){let t=e.closest(`fieldset`);if(!t||U.has(t))continue;let n=document.createElement(`div`);n.className=`hidden-controls`,n.hidden=!0;let r=document.createElement(`button`);r.type=`button`,r.className=`hidden-summary`,r.setAttribute(`aria-expanded`,`false`);let i=document.createElement(`div`);i.className=`hidden-list`,i.id=`hidden-list-${U.size}`,i.hidden=!0,r.setAttribute(`aria-controls`,i.id);let a={row:n,summary:r,list:i,bundles:[],shown:``};r.addEventListener(`click`,()=>{let e=r.getAttribute(`aria-expanded`)!==`true`;r.setAttribute(`aria-expanded`,e?`true`:`false`),i.hidden=!e,ne(a)}),n.append(r,i),t.append(n),U.set(t,a)}let re=new Map([...te].map(([e,t])=>[e,t.closest(`fieldset`)])),ie=new Map;for(let e of U.keys())for(let t of e.querySelectorAll(`:scope > h3.group-heading`)){let e=[];for(let n=t.nextElementSibling;n&&!n.matches(`h3.group-heading`);n=n.nextElementSibling)n.matches(`.control`)&&e.push(n);ie.set(t,e)}let ae=document.querySelector(`[data-stroke-source-credit]`),oe=[`#line-svg-file-control`,`#line-svg-paste-control`].map(e=>{let t=document.querySelector(e);return t.closest(`.control`)??t.parentElement}),W=e=>{let t=z.get(e);return(document.querySelector(`label[for="${t.id}"]`)?.textContent??e).trim()},se=new Set,G=e=>{se=dC(a,se,e);for(let[e,t]of te)t.hidden=se.has(e);for(let e of oe)e.hidden=se.has(`lineSvgSize`);for(let[e,t]of ie)e.hidden=t.length>0&&t.every(e=>e.hidden);ae&&(ae.hidden=se.has(`strokeSource`));for(let[e,t]of U){let n=fC(a,new Set([...se].filter(t=>re.get(t)===e))),r=n.reduce((e,t)=>e+t.keys.length,0);t.bundles=n,t.row.hidden=r===0,r===0&&(t.summary.setAttribute(`aria-expanded`,`false`),t.list.hidden=!0);let i=`隠れているつまみ ${r} 個`;t.summary.textContent!==i&&(t.summary.textContent=i),ne(t)}},K=(e={kind:`input`})=>{G(e),V();let n={params:a,webgl:Qy(t),materialNote:ob(t),stitchLayoutNote:rb(t),strokeOverlapNote:$y(t),strokeSourceNote:eb(t),hairNote:ab(t),lineSourceNote:nb(t),lineSourceDrawn:tb(t)};for(let[e,t]of H){let r=sC(e,n),i=z.get(e);i.disabled=r!==null,i.closest(`.control`)?.classList.toggle(`is-off`,r!==null);let a=r??pC[e]?.(n)??null;t.hidden=a===null,a===null&&t.setAttribute(`aria-expanded`,`false`),t.textContent!==(a??``)&&(t.textContent=a??``)}},ce=()=>{for(let e of hC){let t=e===`threadShow`?Ox(a):e===`printShow`?Dx(a):e===`stretchOrder`?qx(a)?`sequence`:`together`:e===`stretchMode`?Xx(a)?`ratio`:`absolute`:e===`stretchTiming`?Zx(a):e===`stretchGroup`?eS(a)?`section`:`all`:e===`material`?Nx(a):e===`glassDispersionMode`?Px(a):e===`glassMode`?Fx(a):e===`heightMode`?Kx(a):e===`stitchLayout`?Ix(a):e===`linePlace`?Lx(a):e===`lineSource`?Rx(a):e===`strokeOver`?zx(a):e===`strokeOverlap`?Bx(a):e===`strokeOverTrim`?Vx(a):e===`strokePhase`?Hx(a):e===`strokeTipFill`?Ux(a):e===`strokeTCut`?Wx(a):e===`strokeSource`?Gx(a):qC(e,a[e]),n=z.get(e);n.value=t;let r=ee.get(e);n instanceof HTMLInputElement&&n.type===`range`?QC(n,r):r&&(r.textContent=n.value)}},le=null,q=[],ue=null,de=()=>{let e=d(a,n),t=s===null?``:`${mC}=${s}`,r=e&&t?`${e}&${t}`:e||t,i=`${location.pathname}${r?`?${r}`:``}${location.hash}`;if(i===ue)return;let o=performance.now(),c=q.length<UC?o:q[0]+WC;if(c>o)le===null&&(le=setTimeout(()=>{le=null,de()},c-o));else{le!==null&&(clearTimeout(le),le=null),q.push(o),q.length>UC&&q.shift();try{history.replaceState(null,``,i),ue=i}catch{}}},fe=e=>{L.value=String(e),QC(L,ee.get(`stretch`),e)},J=null,pe=Uu({value:()=>a.stretch,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>sb(e,t),duration:()=>a.stretchDuration,draw:(e,n)=>{a={...a,stretch:e},fe(e),K(),ex(e,n,t)},finish:e=>{a={...a,stretch:e},de()}}),Y=Zu({value:()=>a.stretch,order:()=>window.__textweaving?.stitchOrder??[],lineDuration:()=>Number.isFinite(a.stretchLineDuration)&&a.stretchLineDuration>0?a.stretchLineDuration:Q.stretchLineDuration,pull:()=>Jx(a),pullDelay:()=>Number.isFinite(a.stretchPullDelay)?a.stretchPullDelay:Q.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(J=null),sb(e,t)},draw:(e,n,r)=>{J=r?null:e,a={...a,stretch:n},fe(n),K(),ex(n,r,t,r?void 0:e)},finish:e=>{J=null,a={...a,stretch:e},de()}}),me=od({value:()=>a.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?Sy(e,wy(a)):[]},speed:()=>wy(a).stretchSpeed,together:()=>!qx(a),pull:()=>Jx(a),pullDelay:()=>Number.isFinite(a.stretchPullDelay)?a.stretchPullDelay:Q.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(J=null),sb(e,t)},draw:(e,n,r)=>{J=r?null:e,a={...a,stretch:n},fe(n),K(),ex(n,r,t,r?void 0:e)},finish:e=>{J=null,a={...a,stretch:e},de()}}),he=_d({value:()=>a.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?Sy(e,wy(a)):[]},accel:()=>wy(a).stretchSmoothAccel,decay:()=>wy(a).stretchSmoothDecay,snap:()=>wy(a).stretchSmoothSnap,pull:()=>Jx(a),pullDelay:()=>Yx(a),speed:()=>wy(a).stretchSpeed,together:()=>!qx(a),reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(J=null),sb(e,t)},draw:(e,n,r)=>{J=r?null:e,a={...a,stretch:n},fe(n),K(),ex(n,r,t,r?void 0:e)},finish:e=>{J=null,a={...a,stretch:e},de()}}),ge=kd({value:()=>a.stretch,sections:()=>{let e=window.__textweaving;return{order:e?.stitchOrder??[],starts:e?.stitchSectionStarts??[0]}},rates:()=>{let e=window.__textweaving?.stitches;return e?Sy(e,wy(a)):[]},timing:()=>Zx(a),together:()=>!qx(a),speed:()=>wy(a).stretchSpeed,duration:()=>a.stretchDuration,lineDuration:()=>Number.isFinite(a.stretchLineDuration)&&a.stretchLineDuration>0?a.stretchLineDuration:Q.stretchLineDuration,pull:()=>Jx(a),pullDelay:()=>Yx(a),accel:()=>wy(a).stretchSmoothAccel,decay:()=>wy(a).stretchSmoothDecay,snap:()=>wy(a).stretchSmoothSnap,lag:()=>wy(a).stretchSectionLag,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(J=null),sb(e,t)},draw:(e,n,r)=>{J=r?null:e,a={...a,stretch:n},fe(n),K(),ex(n,r,t,r?void 0:e)},finish:e=>{J=null,a={...a,stretch:e},de()}}),_e={play(e){eS(a)?ge.play(e):$x(a)?he.play(e):Qx(a)?me.play(e):qx(a)?Y.play(e):pe.play(e)},stop(){pe.stop(),Y.stop(),me.stop(),he.stop(),ge.stop(),J=null}},ve=e=>{_e.stop(),a={...a,...e},we(!1)},ye=[];ry(e=>new Promise(t=>{let n={};for(let t of[`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`])e[t]!==void 0&&(n[t]=e[t]);ye.push(t),ve(n)}));let be=()=>{let e=Qy(t);return e===!0&&aC(`cameraDragTilt`,{params:a,webgl:e})===null},X=e=>{Number.isFinite(e)&&e>0&&ve({cameraZoom:e})},xe=e=>{let t=new Map,n=null,r=null,i=null,o=()=>{let[e,n]=[...t.values()];return Math.hypot(n.x-e.x,n.y-e.y)},s=()=>{let[e,n]=[...t.values()];return{x:(e.x+n.x)/2,y:(e.y+n.y)/2}},c=t=>{try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>{let l=e.pointerType===`mouse`;if(l&&(e.button===2||e.button===0&&e.shiftKey)){if(i||t.size>0)return;i={id:e.pointerId,x:e.clientX,y:e.clientY,panX:a.cameraPanX,panY:a.cameraPanY},c(e)}else(!l||e.button===0&&be())&&(i||t.size>=2||(t.set(e.pointerId,{x:e.clientX,y:e.clientY}),c(e),t.size===1?(n=be()?{x:e.clientX,y:e.clientY,tilt:a.cameraTilt,turn:a.cameraTurn}:null,r=null):(n=null,r={distance:o(),zoom:a.cameraZoom,mid:s(),panX:a.cameraPanX,panY:a.cameraPanY})))}),e.addEventListener(`pointermove`,e=>{if(i&&e.pointerId===i.id){ve({cameraPanX:i.panX+(e.clientX-i.x),cameraPanY:i.panY+(e.clientY-i.y)});return}let c=t.get(e.pointerId);if(c){if(c.x=e.clientX,c.y=e.clientY,n&&t.size===1){if(!be())return;ve({cameraTilt:GC(n.tilt+a.cameraDragTilt*(e.clientY-n.y)),cameraTurn:KC(n.turn+a.cameraDragTurn*(e.clientX-n.x))})}else if(r&&t.size===2){let e=s(),t={cameraPanX:r.panX+(e.x-r.mid.x),cameraPanY:r.panY+(e.y-r.mid.y)};if(be()){let e=r.zoom*Math.exp(a.cameraWheelZoom*(o()-r.distance));Number.isFinite(e)&&e>0&&(t.cameraZoom=e)}ve(t)}}});let l=e=>{i&&e.pointerId===i.id?i=null:t.delete(e.pointerId)&&(t.size<2&&(r=null),t.size===0&&(n=null))};e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),e.addEventListener(`wheel`,e=>{if(!be())return;e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:e.deltaMode===WheelEvent.DOM_DELTA_PAGE?window.innerHeight:1;X(a.cameraZoom*Math.exp(-a.cameraWheelZoom*e.deltaY*t))},{passive:!1})},Se=!1,Ce=async e=>{f=!1,Se=!1,u=!0;let n=a,r=ye;ye=[];try{e&&de(),await Xy(n,t,J??void 0),t?.setAttribute(`aria-label`,ew(n.text)),K()}finally{u=!1;for(let e of r)e();f&&we(Se)}},we=(e=!0)=>{f=!0,e&&(Se=!0),l!==null||u||(l=requestAnimationFrame(async()=>{l=null,await Ce(Se)}))};for(let e of hC)z.get(e).addEventListener(`input`,t=>{_e.stop();let n=t.currentTarget,r=JC(e,n.value);if(r===void 0)return;a={...a,[e]:r},e===`background`&&tw(a.background);let i=ee.get(e);n instanceof HTMLInputElement&&n.type===`range`?QC(n,i):i&&(i.textContent=n.value),K(),we()}),z.get(e).addEventListener(`change`,t=>{let n=t.currentTarget;if(JC(e,n.value)===void 0){n.value=qC(e,a[e]);let t=ee.get(e);n instanceof HTMLInputElement&&n.type===`range`?QC(n,t):t&&(t.textContent=n.value)}n instanceof HTMLSelectElement&&K({kind:`select`,key:e}),de()});let Te=0,Ee=e=>{_e.stop();let t=rx(e);Jv(t),s=null;let n=Te+=1;t.q&&gx(t.q,t.notes).then(e=>{n===Te&&(s=e,de())},()=>void 0),a={...a,stitchLayout:`line`,lineSource:`svg`},ce(),K({kind:`select`,key:`stitchLayout`}),we()},De=document.querySelector(`#line-svg-file-control`),Oe=document.querySelector(`#line-svg-paste-control`);if(!De||!Oe)throw Error(`Missing SVG controls`);De.addEventListener(`change`,()=>{let e=De.files?.[0];e&&e.text().then(e=>Ee(e),()=>Ee(``))}),Oe.addEventListener(`input`,()=>Ee(Oe.value));let ke=document.querySelector(`[data-stretch-to="max"]`),Ae=document.querySelector(`[data-stretch-to="min"]`);if(!ke||!Ae)throw Error(`Missing stretch animation buttons`);ke.addEventListener(`click`,()=>_e.play(2)),Ae.addEventListener(`click`,()=>_e.play(0));let je=document.querySelector(`[data-reset]`);if(!je)throw Error(`Missing reset button`);je.addEventListener(`click`,()=>{_e.stop(),a=$C(),tw(a.background),ce(),K({kind:`all`}),we()}),t?.addEventListener(ib,()=>K()),t&&xe(t),window.addEventListener(`resize`,()=>we()),nw(window,()=>we()),tw(a.background),ce(),K({kind:`all`});try{await Ce(o)}finally{let e=document.querySelector(`details`);e&&(e.open=window.innerWidth>=640)}}await aw();